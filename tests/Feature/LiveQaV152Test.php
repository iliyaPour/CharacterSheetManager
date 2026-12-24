<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class LiveQaV152Test extends TestCase
{
    use RefreshDatabase;

    public function test_campaign_show_respects_player_hp_visibility_separately_from_sheet_privacy(): void
    {
        $dm = User::factory()->create();
        $alice = User::factory()->create();
        $bob = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Privacy Table',
            'players_can_view_sheets' => false,
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach([$alice->id, $bob->id]);

        $aliceSheet = CharacterSheet::create([
            'user_id' => $alice->id,
            'campaign_id' => $campaign->id,
            'name' => 'Alice',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 27, 'max' => 42],
                'ac' => 18,
                'stats' => ['str' => 16],
            ],
        ]);

        // 1. player_hp_visibility = 'exact' -> Bob sees exact HP, NOT AC/data/can_view
        Sanctum::actingAs($bob);
        $resExact = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk()->json('campaign.character_sheets');
        $aliceExact = collect($resExact)->firstWhere('id', $aliceSheet->id);
        $this->assertFalse($aliceExact['can_view']);
        $this->assertNull($aliceExact['data']);
        $this->assertSame('exact', $aliceExact['hp_visibility']);
        $this->assertSame(27, $aliceExact['hp_current']);
        $this->assertSame(42, $aliceExact['hp_max']);

        // 2. player_hp_visibility = 'status' -> Bob sees status badge only, HP nulled
        $campaign->update(['combat_settings' => array_merge($campaign->combat_settings, ['player_hp_visibility' => 'status'])]);
        $resStatus = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk()->json('campaign.character_sheets');
        $aliceStatus = collect($resStatus)->firstWhere('id', $aliceSheet->id);
        $this->assertSame('status', $aliceStatus['hp_visibility']);
        $this->assertNull($aliceStatus['hp_current']);
        $this->assertNull($aliceStatus['hp_max']);
        $this->assertSame('healthy', $aliceStatus['health_status']);

        // 3. player_hp_visibility = 'hidden' -> Bob sees neither numeric HP nor status
        $campaign->update(['combat_settings' => array_merge($campaign->combat_settings, ['player_hp_visibility' => 'hidden'])]);
        $resHidden = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk()->json('campaign.character_sheets');
        $aliceHidden = collect($resHidden)->firstWhere('id', $aliceSheet->id);
        $this->assertSame('hidden', $aliceHidden['hp_visibility']);
        $this->assertNull($aliceHidden['hp_current']);
        $this->assertSame('hidden', $aliceHidden['health_status']);
    }

    public function test_ally_companion_authorization_turn_order_skip_and_hp_visibility(): void
    {
        $dm = User::factory()->create();
        $artificerUser = User::factory()->create();
        $otherPlayer = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Foundry Encounter',
            'players_can_view_sheets' => false,
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'hidden',
                'player_hp_visibility' => 'status',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach([$artificerUser->id, $otherPlayer->id]);

        $artSheet = CharacterSheet::create([
            'user_id' => $artificerUser->id,
            'campaign_id' => $campaign->id,
            'name' => 'Cogsworth',
            'class' => 'Artificer',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 38, 'max' => 38],
                'ac' => 16,
                'stats' => ['dex' => 12, 'int' => 18],
            ],
        ]);

        Sanctum::actingAs($dm);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$artSheet->id => 15],
            'monsters' => [
                ['name' => 'Ogre', 'hp_max' => 59, 'ac' => 11, 'initiative' => 10],
            ],
        ])->assertCreated();

        // Owner player can add Steel Defender with follow_owner_turn
        Sanctum::actingAs($artificerUser);
        $added = $this->postJson("/api/campaigns/{$campaign->id}/combat/combatants", [
            'role' => 'ally',
            'owner_sheet_id' => $artSheet->id,
            'name' => 'Steel Defender',
            'hp_max' => 31,
            'ac' => 15,
            'follow_owner_turn' => true,
            'skip_turn' => false,
            'actions' => [
                [
                    'name' => 'Force-Empowered Rend',
                    'type' => 'action',
                    'roll_type' => 'attack',
                    'hit_bonus' => 7,
                    'damage_dice' => '1d8+3',
                    'damage_type' => 'force',
                ],
            ],
        ])->assertCreated()->json();

        // Turn order: Cogsworth -> Steel Defender -> Ogre
        $order = collect($added['combatants'])->pluck('name')->all();
        $this->assertSame(['Cogsworth', 'Steel Defender', 'Ogre'], $order);

        $defender = collect($added['combatants'])->firstWhere('name', 'Steel Defender');
        $this->assertSame('ally', $defender['role']);
        $this->assertFalse($defender['is_monster']);
        $this->assertSame(31, $defender['hp_current']); // owner sees exact HP

        // Another player cannot edit or remove someone else's ally, AND sees player_hp_visibility ('status'), NOT 'hidden'
        Sanctum::actingAs($otherPlayer);
        $otherView = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json('combatants');
        $defForOther = collect($otherView)->firstWhere('id', $defender['id']);
        $this->assertNull($defForOther['hp_current']);
        $this->assertSame('healthy', $defForOther['health_status']); // uses player_hp_visibility ('status'), NOT monster ('hidden')

        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$defender['id']}", [
            'hp_current' => 1,
        ])->assertStatus(403);
        $this->deleteJson("/api/campaigns/{$campaign->id}/combat/combatants/{$defender['id']}")->assertStatus(403);

        // Owner CAN edit & delete their ally
        Sanctum::actingAs($artificerUser);
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$defender['id']}", [
            'hp_current' => 20,
            'skip_turn' => true,
        ])->assertOk();

        // Advancing turn skips Steel Defender (skip_turn = true) and lands directly on Ogre
        Sanctum::actingAs($dm);
        $afterNext = $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")->assertOk()->json();
        $activeAfter = collect($afterNext['combatants'])->firstWhere('id', $afterNext['active_combatant_id']);
        $this->assertSame('Ogre', $activeAfter['name']);

        Sanctum::actingAs($artificerUser);
        $this->deleteJson("/api/campaigns/{$campaign->id}/combat/combatants/{$defender['id']}")->assertOk();
    }
}
