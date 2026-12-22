<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignMonster;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CombatStartV142Test extends TestCase
{
    use RefreshDatabase;

    private function createCampaignWithDmAndPlayer(): array
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Multi-Action Keep',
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

        return compact('dm', 'player', 'campaign');
    }

    public function test_quick_add_multiple_actions_cloning_and_save_to_bestiary(): void
    {
        $ctx = $this->createCampaignWithDmAndPlayer();
        $campaign = $ctx['campaign'];

        Sanctum::actingAs($ctx['dm']);
        $response = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'monsters' => [
                [
                    'name' => 'Ash Drake',
                    'hp_max' => 80,
                    'ac' => 16,
                    'initiative_bonus' => 2,
                    'is_boss' => true,
                    'count' => 2,
                    'save_to_bestiary' => true,
                    'actions' => [
                        [
                            'name' => 'Bite',
                            'type' => 'action',
                            'roll_type' => 'attack',
                            'hit_bonus' => 7,
                            'damage_dice' => '2d6+4',
                            'damage_type' => 'piercing',
                        ],
                        [
                            'name' => 'Fire Breath',
                            'type' => 'action',
                            'roll_type' => 'save',
                            'save_ability' => 'DEX',
                            'save_dc' => 15,
                            'save_half_on_success' => true,
                            'damage_dice' => '4d6',
                            'damage_type' => 'fire',
                        ],
                        [
                            'name' => 'Cinder Mend',
                            'type' => 'bonus',
                            'roll_type' => 'heal',
                            'damage_dice' => '2d4+2',
                            'damage_type' => 'healing',
                        ],
                    ],
                ],
                [
                    'name' => 'Hidden Assassin',
                    'hp_max' => 35,
                    'ac' => 14,
                    'is_hidden' => true,
                    'actions' => [
                        [
                            'name' => 'Shadow Dagger',
                            'type' => 'action',
                            'roll_type' => 'attack',
                            'hit_bonus' => 6,
                            'damage_dice' => '1d4+4',
                            'damage_type' => 'piercing',
                        ],
                    ],
                ],
            ],
        ])->assertCreated()->json();

        // Both cloned instances spawned with all 3 actions
        $drake1 = collect($response['combatants'])->firstWhere('name', 'Ash Drake #1');
        $drake2 = collect($response['combatants'])->firstWhere('name', 'Ash Drake #2');
        $this->assertNotNull($drake1);
        $this->assertNotNull($drake2);
        $this->assertCount(3, $drake1['actions']);
        $this->assertCount(3, $drake2['actions']);
        $this->assertSame('save', $drake1['actions'][1]['roll_type']);
        $this->assertSame('DEX', $drake1['actions'][1]['save_ability']);
        $this->assertSame(15, $drake1['actions'][1]['save_dc']);
        $this->assertTrue($drake1['actions'][1]['save_half_on_success']);
        $this->assertSame('bonus', $drake1['actions'][2]['type']);
        $this->assertSame('heal', $drake1['actions'][2]['roll_type']);
        $this->assertSame('healing', $drake1['actions'][2]['damage_type']);

        // save_to_bestiary created a linked CampaignMonster
        $this->assertCount(1, $response['created_monsters']);
        $savedMonster = CampaignMonster::where('campaign_id', $campaign->id)->first();
        $this->assertNotNull($savedMonster);
        $this->assertSame('Ash Drake', $savedMonster->name);
        $this->assertTrue($savedMonster->is_boss);
        $this->assertCount(3, $savedMonster->actions);
        $this->assertSame($savedMonster->id, $drake1['monster_id']);

        // Editing Drake #1 actions in combat does NOT mutate Drake #2 or the Bestiary monster
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$drake1['id']}", [
            'actions' => [
                [
                    'name' => 'Tail Swipe',
                    'type' => 'reaction',
                    'roll_type' => 'attack',
                    'hit_bonus' => 6,
                    'damage_dice' => '1d8+3',
                    'damage_type' => 'bludgeoning',
                ],
            ],
        ])->assertOk();

        $dmView = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json('combatants');
        $this->assertCount(1, collect($dmView)->firstWhere('id', $drake1['id'])['actions']);
        $this->assertCount(3, collect($dmView)->firstWhere('id', $drake2['id'])['actions']);
        $this->assertCount(3, $savedMonster->fresh()->actions);

        // Hidden enemy and its actions are never exposed to non-DM players
        Sanctum::actingAs($ctx['player']);
        $playerView = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json('combatants');
        $this->assertNull(collect($playerView)->firstWhere('name', 'Hidden Assassin'));
    }

    public function test_bestiary_action_override_does_not_mutate_template_and_invalid_dice_returns_422(): void
    {
        $ctx = $this->createCampaignWithDmAndPlayer();
        $campaign = $ctx['campaign'];

        $goblin = CampaignMonster::create([
            'campaign_id' => $campaign->id,
            'name' => 'Goblin',
            'hp_max' => 7,
            'ac' => 15,
            'initiative_bonus' => 2,
            'actions' => [
                [
                    'name' => 'Scimitar',
                    'type' => 'action',
                    'hit_bonus' => 4,
                    'damage_dice' => '1d6+2',
                    'damage_type' => 'slashing',
                ],
            ],
        ]);

        Sanctum::actingAs($ctx['dm']);

        // Invalid dice format rejected with 422
        $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'monsters' => [
                [
                    'monster_id' => $goblin->id,
                    'count' => 1,
                    'actions' => [
                        [
                            'name' => 'Bad Strike',
                            'type' => 'action',
                            'roll_type' => 'attack',
                            'hit_bonus' => 4,
                            'damage_dice' => 'not-a-die!!',
                            'damage_type' => 'slashing',
                        ],
                    ],
                ],
            ],
        ])->assertStatus(422);

        // Valid encounter-only override leaves CampaignMonster untouched
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'monsters' => [
                [
                    'monster_id' => $goblin->id,
                    'count' => 1,
                    'actions' => [
                        [
                            'name' => 'Poisoned Dart',
                            'type' => 'action',
                            'roll_type' => 'attack',
                            'hit_bonus' => 5,
                            'damage_dice' => '1d4+2',
                            'damage_type' => 'poison',
                        ],
                    ],
                ],
            ],
        ])->assertCreated()->json();

        $spawned = collect($started['combatants'])->firstWhere('name', 'Goblin');
        $this->assertNotNull($spawned);
        $this->assertSame('Poisoned Dart', $spawned['actions'][0]['name']);

        // Original Bestiary entry remains intact
        $this->assertSame('Scimitar', $goblin->fresh()->actions[0]['name']);
    }
}
