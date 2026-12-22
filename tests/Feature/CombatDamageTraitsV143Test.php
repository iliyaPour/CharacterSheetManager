<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignMonster;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CombatDamageTraitsV143Test extends TestCase
{
    use RefreshDatabase;

    private function seedArena(array $monsterOverrides = [], array $sheetOverrides = []): array
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Traits Arena',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach($player->id);

        $sheet = CharacterSheet::create(array_merge([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Aria',
            'race' => 'Tiefling',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 40, 'max' => 40],
                'ac' => 15,
                'stats' => ['dex' => 14, 'con' => 14],
            ],
        ], $sheetOverrides));

        $monster = CampaignMonster::create(array_merge([
            'campaign_id' => $campaign->id,
            'name' => 'Abyssal Warden',
            'hp_max' => 100,
            'ac' => 14,
            'initiative_bonus' => 0,
            'is_boss' => true,
            'immunities' => ['poison'],
            'resistances' => ['fire', 'slashing_nonmagical'],
            'vulnerabilities' => ['radiant'],
            'condition_immunities' => ['poisoned', 'frightened'],
        ], $monsterOverrides));

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$sheet->id => 20],
            'monsters' => [['monster_id' => $monster->id, 'count' => 1, 'initiative' => 10]],
        ])->assertCreated()->json();

        $heroUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $sheet->id);
        $bossUnit = collect($started['combatants'])->firstWhere('is_monster', true);

        return compact('dm', 'player', 'campaign', 'sheet', 'monster', 'heroUnit', 'bossUnit');
    }

    public function test_immune_resistant_vulnerable_and_save_half_rounding(): void
    {
        $ctx = $this->seedArena();
        $cid = $ctx['campaign']->id;
        $bossId = $ctx['bossUnit']['id'];

        // 1. Tiefling player automatically got fire resistance synced
        $this->assertContains('fire', $ctx['heroUnit']['resistances']);

        // 2. Anti-metagaming: non-DM player does NOT receive monster trait arrays
        Sanctum::actingAs($ctx['player']);
        $playerView = $this->getJson("/api/campaigns/{$cid}/combat")->assertOk()->json('combatants');
        $bossForPlayer = collect($playerView)->firstWhere('id', $bossId);
        $this->assertArrayNotHasKey('immunities', $bossForPlayer);
        $this->assertArrayNotHasKey('resistances', $bossForPlayer);
        $this->assertArrayNotHasKey('vulnerabilities', $bossForPlayer);
        $this->assertArrayNotHasKey('condition_immunities', $bossForPlayer);

        // 3. Boss immune to poison takes 0 damage even on Critical Hit (Nat 20)
        $immuneDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $bossId,
            'action_name' => 'Poison Dart',
            'roll_type' => 'attack',
            'attack_natural_d20' => 20,
            'attack_bonus' => 5,
            'attack_total' => 25,
            'damage_total' => 12,
            'crit_damage_total' => 20,
            'damage_type' => 'poison',
            'ignore_resistances' => ['poison'], // Poisoner does NOT bypass Immunity!
        ])->assertOk()->json();

        $this->assertSame('immune', $immuneDraft['combat']['pending_action']['trait_applied']);
        $this->assertSame(0, $immuneDraft['combat']['pending_action']['resolved_damage']);

        // Allow reroll for next assertions
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();

        // 4. Fireball (28 fire) -> Save Half (14) -> Fire Resistance (floor(14/2) = 7)
        Sanctum::actingAs($ctx['player']);
        $saveDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $bossId,
            'action_name' => 'Fireball',
            'roll_type' => 'save',
            'save_ability' => 'DEX',
            'save_dc' => 15,
            'save_half_on_success' => true,
            'damage_total' => 28,
            'damage_type' => 'fire',
            'is_magical' => true,
        ])->assertOk()->json();

        $this->assertSame('resist', $saveDraft['combat']['pending_action']['trait_applied']);
        $this->assertSame(14, $saveDraft['combat']['pending_action']['resolved_damage']);

        Sanctum::actingAs($ctx['dm']);
        $savedHalf = $this->postJson("/api/campaigns/{$cid}/combat/resolve-save", [
            'save_outcome' => 'half',
        ])->assertOk()->json();

        $this->assertSame(7, $savedHalf['combat']['pending_action']['resolved_damage']);

        // 5. Elemental Adept (fire) ignores fire resistance -> full 15 damage
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();
        Sanctum::actingAs($ctx['player']);
        $adeptDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $bossId,
            'action_name' => 'Fire Bolt',
            'roll_type' => 'attack',
            'attack_natural_d20' => 12,
            'attack_bonus' => 6,
            'attack_total' => 18,
            'damage_total' => 15,
            'crit_damage_total' => 25,
            'damage_type' => 'fire',
            'is_magical' => true,
            'ignore_resistances' => ['fire'],
        ])->assertOk()->json();

        $this->assertTrue($adeptDraft['combat']['pending_action']['ignored_resistance']);
        $this->assertSame(15, $adeptDraft['combat']['pending_action']['resolved_damage']);

        // 6. Vulnerable to radiant -> doubles damage (9 * 2 = 18)
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();
        Sanctum::actingAs($ctx['player']);
        $vulnDraft = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $bossId,
            'action_name' => 'Guiding Bolt',
            'roll_type' => 'attack',
            'attack_natural_d20' => 11,
            'attack_bonus' => 6,
            'attack_total' => 17,
            'damage_total' => 9,
            'crit_damage_total' => 16,
            'damage_type' => 'radiant',
            'is_magical' => true,
        ])->assertOk()->json();

        $this->assertSame('vulnerable', $vulnDraft['combat']['pending_action']['trait_applied']);
        $this->assertSame(18, $vulnDraft['combat']['pending_action']['resolved_damage']);

        // 7. DM manual pending-modifier override works over auto-selected multiplier
        Sanctum::actingAs($ctx['dm']);
        $overridden = $this->patchJson("/api/campaigns/{$cid}/combat/pending-modifier", [
            'damage_multiplier' => 0.5,
        ])->assertOk()->json();
        $this->assertSame(4, $overridden['combat']['pending_action']['resolved_damage']);
    }

    public function test_nonmagical_and_nonsilvered_physical_bypasses_and_condition_immunity_warning(): void
    {
        $ctx = $this->seedArena([
            'name' => 'Werewolf',
            'immunities' => ['bludgeoning_nonsilvered', 'piercing_nonsilvered', 'slashing_nonsilvered'],
            'resistances' => [],
            'vulnerabilities' => [],
            'condition_immunities' => ['frightened'],
        ]);
        $cid = $ctx['campaign']->id;
        $wolfId = $ctx['bossUnit']['id'];

        // Nonmagical, nonsilvered slashing -> IMMUNE (0 dmg)
        Sanctum::actingAs($ctx['player']);
        $nonSilver = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $wolfId,
            'action_name' => 'Iron Longsword',
            'roll_type' => 'attack',
            'attack_natural_d20' => 12,
            'attack_bonus' => 5,
            'attack_total' => 17,
            'damage_total' => 11,
            'crit_damage_total' => 18,
            'damage_type' => 'slashing',
            'is_magical' => false,
            'is_silvered' => false,
        ])->assertOk()->json();
        $this->assertSame('immune', $nonSilver['combat']['pending_action']['trait_applied']);
        $this->assertSame(0, $nonSilver['combat']['pending_action']['resolved_damage']);

        // Silvered slashing -> bypasses nonsilvered immunity (full 11 dmg)
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();
        Sanctum::actingAs($ctx['player']);
        $silver = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $wolfId,
            'action_name' => 'Silvered Longsword',
            'roll_type' => 'attack',
            'attack_natural_d20' => 12,
            'attack_bonus' => 5,
            'attack_total' => 17,
            'damage_total' => 11,
            'crit_damage_total' => 18,
            'damage_type' => 'slashing',
            'is_magical' => false,
            'is_silvered' => true,
        ])->assertOk()->json();
        $this->assertNull($silver['combat']['pending_action']['trait_applied']);
        $this->assertSame(11, $silver['combat']['pending_action']['resolved_damage']);

        // Magical slashing -> also bypasses nonsilvered immunity
        Sanctum::actingAs($ctx['dm']);
        $this->postJson("/api/campaigns/{$cid}/combat/allow-reroll")->assertOk();
        Sanctum::actingAs($ctx['player']);
        $magic = $this->postJson("/api/campaigns/{$cid}/combat/draft-action", [
            'target_id' => $wolfId,
            'action_name' => 'Longsword +1',
            'roll_type' => 'attack',
            'attack_natural_d20' => 12,
            'attack_bonus' => 6,
            'attack_total' => 18,
            'damage_total' => 12,
            'crit_damage_total' => 19,
            'damage_type' => 'slashing',
            'is_magical' => true,
            'is_silvered' => false,
        ])->assertOk()->json();
        $this->assertNull($magic['combat']['pending_action']['trait_applied']);
        $this->assertSame(12, $magic['combat']['pending_action']['resolved_damage']);

        // Condition immunity warning on updateCombatant (422 unless force: true)
        Sanctum::actingAs($ctx['dm']);
        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$wolfId}", [
            'conditions' => ['frightened'],
        ])->assertStatus(422)->assertJsonPath('error_code', 'CONDITION_IMMUNE');

        $this->patchJson("/api/campaigns/{$cid}/combat/combatants/{$wolfId}", [
            'conditions' => ['frightened'],
            'force' => true,
        ])->assertOk();
    }
}
