<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombatant;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class Stage3ActionEconomyTest extends TestCase
{
    use RefreshDatabase;

    public function test_action_economy_auto_mark_toggle_auth_and_reset_on_turn_start(): void
    {
        $dm = User::factory()->create();
        $alice = User::factory()->create();
        $bob = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Tactical Grid',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
            ],
        ]);
        $campaign->players()->attach([$alice->id, $bob->id]);

        $aliceSheet = CharacterSheet::create([
            'user_id' => $alice->id,
            'campaign_id' => $campaign->id,
            'name' => 'Alice',
            'level' => 3,
            'data' => ['hp' => ['current' => 25, 'max' => 25], 'ac' => 15, 'stats' => ['dex' => 14]],
        ]);

        $bobSheet = CharacterSheet::create([
            'user_id' => $bob->id,
            'campaign_id' => $campaign->id,
            'name' => 'Bob',
            'level' => 3,
            'data' => ['hp' => ['current' => 30, 'max' => 30], 'ac' => 17, 'stats' => ['dex' => 12]],
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [
                $aliceSheet->id => 20,
                $bobSheet->id => 10,
            ],
            'monsters' => [
                ['name' => 'Bandit', 'hp_max' => 15, 'ac' => 12, 'initiative' => 15, 'count' => 1],
            ],
        ])->assertCreated()->json();

        $aliceUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $aliceSheet->id);
        $banditUnit = collect($started['combatants'])->firstWhere('name', 'Bandit');
        $bobUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $bobSheet->id);

        $this->assertFalse($aliceUnit['action_used']);
        $this->assertFalse($aliceUnit['bonus_used']);
        $this->assertFalse($aliceUnit['reaction_used']);
        $this->assertFalse($aliceUnit['movement_used']);
        $this->assertSame($alice->id, $aliceUnit['owner_user_id']);

        // Bob cannot toggle Alice's economy
        Sanctum::actingAs($bob);
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$aliceUnit['id']}/economy", [
            'movement_used' => true,
        ])->assertForbidden();

        // Alice can toggle her own economy flags
        Sanctum::actingAs($alice);
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$aliceUnit['id']}/economy", [
            'movement_used' => true,
            'reaction_used' => true,
        ])
            ->assertOk()
            ->assertJsonPath('combatants.0.movement_used', true)
            ->assertJsonPath('combatants.0.reaction_used', true);

        // Drafting an action with action_type = 'action' auto-marks action_used
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Alice',
            'target_id' => $banditUnit['id'],
            'action_name' => 'Rapier',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'attack_total' => 18,
            'damage_total' => 7,
        ])
            ->assertOk()
            ->assertJsonPath('combatants.0.action_used', true);

        // DM can mark bonus_used on Bandit (next turn) and verify it resets when Bandit's turn starts!
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$banditUnit['id']}/economy", [
            'bonus_used' => true,
            'reaction_used' => true,
            'movement_used' => true,
        ])->assertOk();

        // Advance turn to Bandit -> Bandit's 4 flags reset to false
        $afterNext = $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")
            ->assertOk()
            ->json();

        $this->assertSame($banditUnit['id'], $afterNext['active_combatant_id']);
        $freshBandit = CampaignCombatant::find($banditUnit['id']);
        $this->assertFalse($freshBandit->action_used);
        $this->assertFalse($freshBandit->bonus_used);
        $this->assertFalse($freshBandit->reaction_used);
        $this->assertFalse($freshBandit->movement_used);

        // Alice's flags stay marked until Alice's next turn starts
        $freshAlice = CampaignCombatant::find($aliceUnit['id']);
        $this->assertTrue($freshAlice->action_used);
        $this->assertTrue($freshAlice->reaction_used);

        // Skip Bandit -> Bob's turn; skip Bob -> Alice's turn resets all 4 flags (including Reaction)
        $this->postJson("/api/campaigns/{$campaign->id}/combat/skip-turn")->assertOk();
        $backToAlice = $this->postJson("/api/campaigns/{$campaign->id}/combat/skip-turn")->assertOk()->json();
        $this->assertSame($aliceUnit['id'], $backToAlice['active_combatant_id']);

        $resetAlice = CampaignCombatant::find($aliceUnit['id']);
        $this->assertFalse($resetAlice->action_used);
        $this->assertFalse($resetAlice->bonus_used);
        $this->assertFalse($resetAlice->reaction_used);
        $this->assertFalse($resetAlice->movement_used);
    }
}
