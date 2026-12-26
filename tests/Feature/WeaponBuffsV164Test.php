<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CharacterSheet;
use App\Models\User;
use App\Services\DamageTraitService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class WeaponBuffsV164Test extends TestCase
{
    use RefreshDatabase;

    public function test_multi_component_damage_applies_fire_immunity_only_to_fire_buff(): void
    {
        $traits = [
            'immunities' => ['fire'],
            'resistances' => [],
            'vulnerabilities' => [],
        ];

        $result = DamageTraitService::resolveMultiComponentDamage($traits, [
            [
                'label' => 'Longsword',
                'damage_total' => 9,
                'crit_damage_total' => 15,
                'damage_type' => 'slashing',
                'is_magical' => false,
            ],
            [
                'label' => 'Fire Buff',
                'damage_total' => 4,
                'crit_damage_total' => 8,
                'damage_type' => 'fire',
                'is_magical' => true,
            ],
        ]);

        $this->assertSame(13, $result['base_total']);
        $this->assertSame(9, $result['resolved_total']);
        $this->assertSame(9, $result['breakdown'][0]['resolved_damage']);
        $this->assertSame(0, $result['breakdown'][1]['resolved_damage']);
        $this->assertSame('immune', $result['breakdown'][1]['trait_applied']);
    }

    public function test_multi_component_damage_handles_nonmagical_resistance_and_crit(): void
    {
        $traits = [
            'immunities' => [],
            'resistances' => ['slashing_nonmagical'],
            'vulnerabilities' => [],
        ];

        $result = DamageTraitService::resolveMultiComponentDamage($traits, [
            [
                'label' => 'Longsword',
                'damage_total' => 9,
                'crit_damage_total' => 15,
                'damage_type' => 'slashing',
                'is_magical' => false,
            ],
            [
                'label' => 'Divine Favor',
                'damage_total' => 3,
                'crit_damage_total' => 6,
                'damage_type' => 'radiant',
                'is_magical' => true,
            ],
        ], ['use_crit' => true]);

        // floor(15 * 0.5) = 7 slashing + 6 radiant = 13
        $this->assertSame(21, $result['base_total']);
        $this->assertSame(13, $result['resolved_total']);
    }

    public function test_combat_draft_action_resolves_buffed_weapon_against_fire_immune_monster(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Buff Test Table',
            'invite_code' => 'BUF164',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach($player->id);

        $sheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Paladin Hero',
            'race' => 'Human',
            'class' => 'Paladin',
            'level' => 5,
            'data' => ['hp' => ['current' => 40, 'max' => 40, 'temp' => 0], 'ac' => 18],
        ]);

        Sanctum::actingAs($dm);
        $startRes = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$sheet->id => 20],
            'monsters' => [
                [
                    'name' => 'Fire Elemental',
                    'hp_max' => 50,
                    'ac' => 13,
                    'initiative' => 10,
                    'immunities' => ['fire'],
                ],
            ],
        ])->assertCreated();

        $monsterId = collect($startRes->json('combatants'))->firstWhere('is_monster', true)['id'];

        Sanctum::actingAs($player);
        $draftRes = $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Paladin Hero',
            'target_id' => $monsterId,
            'action_name' => 'Longsword',
            'roll_type' => 'attack',
            'attack_natural_d20' => 14,
            'attack_bonus' => 7,
            'attack_total' => 21,
            'damage_total' => 13,
            'crit_damage_total' => 23,
            'damage_type' => 'slashing',
            'damage_components' => [
                [
                    'label' => 'Longsword',
                    'damage_total' => 9,
                    'crit_damage_total' => 15,
                    'damage_type' => 'slashing',
                    'is_magical' => false,
                ],
                [
                    'label' => 'Fire Buff',
                    'damage_total' => 4,
                    'crit_damage_total' => 8,
                    'damage_type' => 'fire',
                    'is_magical' => true,
                ],
            ],
        ])->assertOk();

        $pending = $draftRes->json('combat.pending_action');
        $this->assertSame('hit', $pending['outcome']);
        $this->assertSame(9, $pending['resolved_damage']);
        $this->assertSame(0, $pending['damage_breakdown'][1]['resolved_damage']);
    }
}
