<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombatant;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AllyTurnControlV166Test extends TestCase
{
    use RefreshDatabase;

    public function test_player_owner_can_control_their_ally_turn_and_non_owner_is_forbidden(): void
    {
        $dm = User::factory()->create();
        $owner = User::factory()->create();
        $otherPlayer = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Ally Test Campaign',
            'invite_code' => 'ALY166',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach([$owner->id, $otherPlayer->id]);

        $ownerSheet = CharacterSheet::create([
            'user_id' => $owner->id,
            'campaign_id' => $campaign->id,
            'name' => 'Artificer',
            'race' => 'Human',
            'class' => 'Artificer',
            'level' => 5,
            'data' => ['hp' => ['current' => 35, 'max' => 35, 'temp' => 0], 'ac' => 16],
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$ownerSheet->id => 12],
            'monsters' => [
                ['name' => 'Goblin', 'hp_max' => 20, 'ac' => 13, 'initiative' => 5],
            ],
        ])->assertCreated()->json();

        $monsterId = collect($started['combatants'])->firstWhere('is_monster', true)['id'];

        // Owner player adds Steel Defender with higher initiative so its turn is active
        Sanctum::actingAs($owner);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/combatants", [
            'role' => 'ally',
            'owner_sheet_id' => $ownerSheet->id,
            'name' => 'Steel Defender',
            'hp_max' => 30,
            'ac' => 15,
            'initiative' => 20,
            'auto_roll' => false,
            'actions' => [
                [
                    'name' => 'Force-Empowered Rend',
                    'type' => 'action',
                    'roll_type' => 'attack',
                    'hit_bonus' => 6,
                    'damage_dice' => '1d8+3',
                    'damage_type' => 'force',
                ],
            ],
        ])->assertCreated();

        // Advance past Artificer to Steel Defender? Check active unit directly
        $combatRes = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json();
        $ally = collect($combatRes['combatants'])->firstWhere('name', 'Steel Defender');
        $this->assertNotNull($ally);
        $this->assertSame('ally', $ally['role']);
        $this->assertSame($owner->id, $ally['owner_user_id']);

        // Force active turn onto Steel Defender via DB for deterministic check
        $combatModel = $campaign->combats()->first();
        $sorted = collect($combatRes['combatants'])->values();
        $allyIndex = $sorted->search(fn ($u) => $u['id'] === $ally['id']);
        $combatModel->update(['current_turn_index' => $allyIndex]);

        // Another player cannot draft action on someone else's ally
        Sanctum::actingAs($otherPlayer);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Steel Defender',
            'target_id' => $monsterId,
            'action_name' => 'Force-Empowered Rend',
            'roll_type' => 'attack',
            'attack_natural_d20' => 15,
            'attack_bonus' => 6,
            'attack_total' => 21,
            'damage_total' => 8,
            'damage_type' => 'force',
        ])->assertForbidden();

        // Owner CAN draft Force-Empowered Rend and End Turn
        Sanctum::actingAs($owner);
        $draft = $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Steel Defender',
            'target_id' => $monsterId,
            'action_name' => 'Force-Empowered Rend',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'attack_natural_d20' => 15,
            'attack_bonus' => 6,
            'attack_total' => 21,
            'damage_total' => 8,
            'damage_type' => 'force',
        ])->assertOk()->json();

        $this->assertSame('hit', $draft['combat']['pending_action']['outcome']);
        $this->assertSame(8, $draft['combat']['pending_action']['resolved_damage']);

        $afterEnd = $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")->assertOk()->json();
        $goblinAfter = collect($afterEnd['combatants'])->firstWhere('id', $monsterId);
        $this->assertSame(12, $goblinAfter['hp_current']);
    }

    public function test_legacy_unowned_ally_can_be_controlled_by_party_member(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Legacy Ally Table',
            'invite_code' => 'LEG166',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
            ],
        ]);
        $campaign->players()->attach($player->id);

        $combat = $campaign->combats()->create(['status' => 'active', 'round' => 1, 'current_turn_index' => 0]);
        $ally = CampaignCombatant::create([
            'combat_id' => $combat->id,
            'role' => 'ally',
            'owner_sheet_id' => null,
            'character_sheet_id' => null,
            'name' => 'Legacy Wolf',
            'is_monster' => false,
            'initiative' => 20,
            'hp_current' => 15,
            'hp_max' => 15,
            'ac' => 13,
        ]);

        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")->assertOk();
        $this->assertNotNull($ally->fresh());
    }
}
