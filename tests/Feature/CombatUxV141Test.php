<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CombatUxV141Test extends TestCase
{
    use RefreshDatabase;

    public function test_inline_monsters_save_default_actions_on_combat_start(): void
    {
        $dm = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Quick Add Arena',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'monsters' => [
                [
                    'name' => 'Bandit Captain',
                    'hp_max' => 45,
                    'ac' => 15,
                    'initiative_bonus' => 3,
                    'actions' => [
                        [
                            'name' => 'Scimitar',
                            'type' => 'action',
                            'hit_bonus' => 5,
                            'damage_dice' => '1d6+3',
                            'damage_type' => 'slashing',
                        ],
                    ],
                ],
                [
                    'name' => 'Bystander Thug',
                    'hp_max' => 16,
                    'ac' => 11,
                    'initiative_bonus' => 0,
                ],
            ],
        ])->assertCreated()->json();

        $captain = collect($started['combatants'])->firstWhere('name', 'Bandit Captain');
        $thug = collect($started['combatants'])->firstWhere('name', 'Bystander Thug');

        $this->assertNotNull($captain);
        $this->assertCount(1, $captain['actions']);
        $this->assertSame('Scimitar', $captain['actions'][0]['name']);
        $this->assertSame(5, $captain['actions'][0]['hit_bonus']);
        $this->assertSame('1d6+3', $captain['actions'][0]['damage_dice']);
        $this->assertSame('slashing', $captain['actions'][0]['damage_type']);

        $this->assertNotNull($thug);
        $this->assertSame([], $thug['actions']);
    }

    public function test_dm_can_save_adhoc_attack_and_monster_can_target_another_monster_with_flat_damage(): void
    {
        $dm = User::factory()->create();
        $heroUser = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Chaos Chamber',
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
            'name' => 'Bram',
            'level' => 3,
            'data' => [
                'hp' => ['current' => 24, 'max' => 24],
                'ac' => 15,
                'stats' => ['dex' => 12, 'con' => 14],
            ],
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$sheet->id => 5],
            'monsters' => [
                ['name' => 'Confused Ogre', 'hp_max' => 59, 'ac' => 11, 'initiative' => 20],
                ['name' => 'Goblin Minion', 'hp_max' => 12, 'ac' => 13, 'initiative' => 10],
            ],
        ])->assertCreated()->json();

        $ogre = collect($started['combatants'])->firstWhere('name', 'Confused Ogre');
        $goblin = collect($started['combatants'])->firstWhere('name', 'Goblin Minion');

        // Save ad-hoc attack to the monster
        $updated = $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$ogre['id']}", [
            'actions' => [
                [
                    'name' => 'Greatclub Slam',
                    'type' => 'action',
                    'hit_bonus' => 6,
                    'damage_dice' => '5',
                    'damage_type' => 'bludgeoning',
                ],
            ],
        ])->assertOk()->json();

        $updatedOgre = collect($updated['combatants'])->firstWhere('id', $ogre['id']);
        $this->assertCount(1, $updatedOgre['actions']);
        $this->assertSame('Greatclub Slam', $updatedOgre['actions'][0]['name']);

        // Draft attack from Confused Ogre targeting Goblin Minion with flat damage 5
        $draft = $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Confused Ogre',
            'target_id' => $goblin['id'],
            'action_name' => 'Greatclub Slam',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'attack_natural_d20' => 12,
            'attack_bonus' => 6,
            'attack_total' => 18,
            'damage_total' => 5,
            'crit_damage_total' => 5,
            'damage_dice' => '5',
            'damage_type' => 'bludgeoning',
        ])->assertOk()->json();

        $this->assertSame('hit', $draft['combat']['pending_action']['outcome']);
        $this->assertSame($goblin['id'], $draft['combat']['pending_action']['target_id']);
        $this->assertSame(5, $draft['combat']['pending_action']['resolved_damage']);

        // End turn commits damage to the targeted monster
        $afterEnd = $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")->assertOk()->json();
        $goblinAfter = collect($afterEnd['combatants'])->firstWhere('id', $goblin['id']);
        $this->assertSame(7, $goblinAfter['hp_current']);
    }
}
