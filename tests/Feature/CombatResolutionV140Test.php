<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombatant;
use App\Models\CampaignMonster;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CombatResolutionV140Test extends TestCase
{
    use RefreshDatabase;

    private function seedCombat(): array
    {
        $dm = User::factory()->create();
        $heroUser = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Shadow Keep',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach($heroUser->id);

        $sheet = CharacterSheet::create([
            'user_id' => $heroUser->id,
            'campaign_id' => $campaign->id,
            'name' => 'Lyra',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 30, 'max' => 35],
                'ac' => 16,
                'stats' => ['dex' => 14, 'con' => 14],
                'concentration_spell' => ['name' => 'Bless'],
            ],
        ]);

        $knight = CampaignMonster::create([
            'campaign_id' => $campaign->id,
            'name' => 'Dark Knight',
            'hp_max' => 50,
            'ac' => 15,
            'initiative_bonus' => 0,
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$sheet->id => 20],
            'monsters' => [['monster_id' => $knight->id, 'count' => 1, 'initiative' => 10]],
        ])->assertCreated()->json();

        $heroUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $sheet->id);
        $knightUnit = collect($started['combatants'])->firstWhere('is_monster', true);

        return compact('dm', 'heroUser', 'campaign', 'sheet', 'heroUnit', 'knightUnit');
    }

    public function test_hit_miss_crit_fumble_and_hidden_monster_ac(): void
    {
        $ctx = $this->seedCombat();
        $cid = $ctx['campaign']->id;
        $knightId = $ctx['knightUnit']['id'];

        // Player cannot see monster AC when show_monster_ac is false
        Sanctum::actingAs($ctx['heroUser']);
        $view = $this->getJson("/api/campaigns/{$cid}/combat")->assertOk()->json('combatants');
        $this->assertNull(collect($view)->firstWhere('id', $knightId)['ac']);

        // 1. Regular HIT (15 vs AC 15), AC snapshots stripped from player payload
        $hitDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Longsword',
            'roll_type' => 'attack',
            'attack_natural_d20' => 10,
            'attack_bonus' => 5,
            'attack_total' => 15,
            'damage_total' => 9,
            'crit_damage_total' => 15,
            'damage_type' => 'Slashing',
        ])->assertOk()->json('combat.pending_action');

        $this->assertSame('hit', $hitDraft['outcome']);
        $this->assertSame(9, $hitDraft['resolved_damage']);
        $this->assertArrayNotHasKey('target_ac_snapshot', $hitDraft);
        $this->assertArrayNotHasKey('effective_ac_snapshot', $hitDraft);

        // DM unlocks reroll -> test Nat 1 Fumble auto-miss even if total >= AC
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();

        Sanctum::actingAs($ctx['heroUser']);
        $fumbleDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Longsword',
            'roll_type' => 'attack',
            'attack_natural_d20' => 1,
            'attack_bonus' => 20,
            'attack_total' => 21,
            'damage_total' => 9,
            'crit_damage_total' => 15,
        ])->assertOk()->json('combat.pending_action');

        $this->assertSame('fumble_miss', $fumbleDraft['outcome']);
        $this->assertSame(0, $fumbleDraft['resolved_damage']);

        // End turn on fumble miss -> 0 damage dealt to Dark Knight
        $this->postJson("/api/campaigns/{$cid}/combat/end-turn")->assertOk();
        $this->assertSame(50, CampaignCombatant::find($knightId)->hp_current);

        // Skip back to Lyra's turn -> test Nat 20 CRIT (uses crit_damage_total, not double modifier)
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/skip-turn")->assertOk();

        Sanctum::actingAs($ctx['heroUser']);
        $critDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Radiant Blade',
            'roll_type' => 'attack',
            'attack_natural_d20' => 20,
            'attack_bonus' => 0,
            'attack_total' => 20,
            'damage_total' => 9,
            'crit_damage_total' => 15,
            'damage_type' => 'Radiant',
        ])->assertOk()->json('combat.pending_action');

        $this->assertSame('crit', $critDraft['outcome']);
        $this->assertSame(15, $critDraft['resolved_damage']);

        // DM applies Resistance (0.5x) -> floor(15 * 0.5) = 7
        Sanctum::actingAs($ctx['dm']);
        $resisted = $this->patchJson("/api/campaigns/{$cid}/combat/pending-modifier", [
            'damage_multiplier' => 0.5,
        ])->assertOk()->json('combat.pending_action');
        $this->assertSame(7, $resisted['resolved_damage']);

        // End turn commits 7 damage (50 - 7 = 43)
        $this->postJson("/api/campaigns/{$cid}/combat/end-turn")->assertOk();
        $this->assertSame(43, CampaignCombatant::find($knightId)->hp_current);
    }

    public function test_cover_mechanics_and_full_cover_block_and_end_reset(): void
    {
        $ctx = $this->seedCombat();
        $cid = $ctx['campaign']->id;
        $knightId = $ctx['knightUnit']['id'];
        $heroId = $ctx['heroUnit']['id'];

        // Owner player can update ONLY active_cover on their own combatant
        Sanctum::actingAs($ctx['heroUser']);
        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$heroId}", [
            'active_cover' => 'half',
        ])->assertOk();
        $this->assertSame('half', data_get($ctx['sheet']->fresh()->data, 'active_cover'));

        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$heroId}", [
            'hp_current' => 99,
        ])->assertForbidden();

        // DM gives Dark Knight Half Cover (+2 -> Effective AC 17); attack total 16 becomes MISS
        Sanctum::actingAs($ctx['dm']);
        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$knightId}", [
            'active_cover' => 'half',
        ])->assertOk();

        Sanctum::actingAs($ctx['heroUser']);
        $missHalf = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Longbow',
            'roll_type' => 'attack',
            'attack_natural_d20' => 11,
            'attack_bonus' => 5,
            'attack_total' => 16,
            'damage_total' => 8,
        ])->assertOk()->json('combat.pending_action');
        $this->assertSame('miss', $missHalf['outcome']);

        // Three-quarters cover (+5 -> Effective AC 20); attack total 19 is MISS
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();
        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$knightId}", [
            'active_cover' => 'three-quarters',
        ])->assertOk();

        Sanctum::actingAs($ctx['heroUser']);
        $miss3Q = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Longbow',
            'roll_type' => 'attack',
            'attack_natural_d20' => 14,
            'attack_bonus' => 5,
            'attack_total' => 19,
            'damage_total' => 8,
        ])->assertOk()->json('combat.pending_action');
        $this->assertSame('miss', $miss3Q['outcome']);

        // Full cover blocks direct targeting (422)
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();
        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$knightId}", [
            'active_cover' => 'full',
        ])->assertOk();

        Sanctum::actingAs($ctx['heroUser']);
        $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Longbow',
            'roll_type' => 'attack',
            'attack_natural_d20' => 18,
            'attack_bonus' => 5,
            'attack_total' => 23,
            'damage_total' => 8,
        ])
            ->assertStatus(422)
            ->assertJsonPath('error_code', 'FULL_COVER_BLOCKED');

        // Ending combat resets active_cover back to 'none' on player's sheet
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/end")->assertOk();
        $this->assertSame('none', data_get($ctx['sheet']->fresh()->data, 'active_cover'));
    }

    public function test_save_dc_override_heal_cap_and_concentration_check_payload(): void
    {
        $ctx = $this->seedCombat();
        $cid = $ctx['campaign']->id;
        $knightId = $ctx['knightUnit']['id'];
        $heroId = $ctx['heroUnit']['id'];

        // 1. Fireball Save DC 15 (half on success), base damage 27 -> half is floor(27/2) = 13
        Sanctum::actingAs($ctx['heroUser']);
        $saveDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $knightId,
            'action_name' => 'Fireball',
            'roll_type' => 'save',
            'save_ability' => 'DEX',
            'save_dc' => 15,
            'save_half_on_success' => true,
            'damage_total' => 27,
            'damage_type' => 'Fire',
        ])->assertOk()->json('combat.pending_action');

        $this->assertSame('pending_save', $saveDraft['outcome']);

        Sanctum::actingAs($ctx['dm']);
        $resolvedSave = $this->postJson("/api/campaigns/{$cid}/combat/resolve-save", [
            'save_total' => 15, // meets DC -> saved (half)
        ])->assertOk()->json('combat.pending_action');
        $this->assertSame('save_half', $resolvedSave['outcome']);
        $this->assertSame(13, $resolvedSave['resolved_damage']);

        // Commit Fireball -> Dark Knight takes 13 (50 - 13 = 37)
        $this->postJson("/api/campaigns/{$cid}/combat/end-turn")->assertOk();
        $this->assertSame(37, CampaignCombatant::find($knightId)->hp_current);

        // 2. Monster turn hits concentrating Lyra for 24 DMG -> concentration_check DC max(10, floor(24/2)) = 12
        $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $heroId,
            'action_name' => 'Greatsword',
            'roll_type' => 'attack',
            'attack_natural_d20' => 15,
            'attack_bonus' => 6,
            'attack_total' => 21,
            'damage_total' => 24,
        ])->assertOk();

        $afterHit = $this->postJson("/api/campaigns/{$cid}/combat/end-turn")->assertOk()->json();
        $this->assertSame(6, CampaignCombatant::find($heroId)->hp_current);
        $this->assertSame(12, $afterHit['concentration_check']['dc']);
        $this->assertSame($ctx['sheet']->id, $afterHit['concentration_check']['character_sheet_id']);

        // 3. Lyra heals self for 50 -> clamped at hp_max (35)
        Sanctum::actingAs($ctx['heroUser']);
        $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $heroId,
            'action_name' => 'Heal',
            'roll_type' => 'heal',
            'damage_total' => 50,
        ])->assertOk();
        $this->postJson("/api/campaigns/{$cid}/combat/end-turn")->assertOk();
        $this->assertSame(35, CampaignCombatant::find($heroId)->hp_current);
        $this->assertSame(35, data_get($ctx['sheet']->fresh()->data, 'hp.current'));
    }
}
