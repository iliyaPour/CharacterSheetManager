<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignMonster;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CampaignCombatSetupTest extends TestCase
{
    use RefreshDatabase;

    public function test_combat_settings_defaults_and_partial_dm_updates(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Avernus',
        ]);
        $campaign->players()->attach($player->id);

        // Simulate legacy row with NULL combat_settings in DB
        DB::table('campaigns')->where('id', $campaign->id)->update(['combat_settings' => null]);

        $this->assertSame(
            [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'initiative_mode' => 'manual',
            ],
            $campaign->fresh()->combat_settings
        );

        // Player cannot update combat_settings
        Sanctum::actingAs($player);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'combat_settings' => ['enabled' => false],
        ])->assertForbidden();

        // DM partial update merges cleanly and validates enum values
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'combat_settings' => ['monster_hp_visibility' => 'invalid_mode'],
        ])->assertStatus(422);

        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'combat_settings' => [
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'auto',
            ],
        ])
            ->assertOk()
            ->assertJsonPath('combat_settings.enabled', true)
            ->assertJsonPath('combat_settings.monster_hp_visibility', 'exact')
            ->assertJsonPath('combat_settings.initiative_mode', 'auto');
    }

    public function test_campaign_bestiary_crud_and_authorization(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();
        $outsider = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Dragon Mountain',
        ]);
        $otherCampaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Other Realm',
        ]);
        $campaign->players()->attach($player->id);

        $otherMonster = CampaignMonster::create([
            'campaign_id' => $otherCampaign->id,
            'name' => 'Mimic',
            'hp_max' => 58,
            'ac' => 12,
        ]);

        // Outsider blocked from reading
        Sanctum::actingAs($outsider);
        $this->getJson("/api/campaigns/{$campaign->id}/monsters")->assertForbidden();

        // Player cannot create monsters
        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/monsters", [
            'name' => 'Goblin',
            'hp_max' => 7,
            'ac' => 15,
        ])->assertForbidden();

        // DM creates a Boss monster with actions
        Sanctum::actingAs($dm);
        $created = $this->postJson("/api/campaigns/{$campaign->id}/monsters", [
            'name' => 'Adult Red Dragon',
            'name_fa' => 'اژدهای سرخ بالغ',
            'hp_max' => 256,
            'ac' => 19,
            'initiative_bonus' => 2,
            'is_boss' => true,
            'actions' => [
                [
                    'name' => 'Bite',
                    'name_fa' => 'گاز گرفتن',
                    'type' => 'action',
                    'hit_bonus' => 14,
                    'damage_dice' => '2d10+8',
                    'damage_type' => 'piercing',
                    'description' => 'Plus 2d6 fire damage.',
                ],
                [
                    'name' => 'Wing Attack',
                    'type' => 'reaction',
                    'damage_dice' => '2d6+8',
                    'damage_type' => 'bludgeoning',
                ],
            ],
            'notes' => 'Immune to fire.',
        ])
            ->assertCreated()
            ->assertJsonPath('is_boss', true)
            ->assertJsonPath('actions.0.hit_bonus', 14)
            ->json();

        // Player can read list, cannot mutate
        Sanctum::actingAs($player);
        $this->getJson("/api/campaigns/{$campaign->id}/monsters")
            ->assertOk()
            ->assertJsonCount(1);
        $this->putJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}", [
            'name' => 'Nerd Dragon',
            'hp_max' => 1,
            'ac' => 5,
        ])->assertForbidden();
        $this->deleteJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}")->assertForbidden();

        // Player campaign show does not expose monsters spoiler list
        $playerShow = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk()->json('campaign');
        $this->assertArrayNotHasKey('monsters', $playerShow);

        // DM campaign show eager-loads monsters
        Sanctum::actingAs($dm);
        $this->getJson("/api/campaigns/{$campaign->id}")
            ->assertOk()
            ->assertJsonCount(1, 'campaign.monsters');

        // Cross-campaign monster mutation returns 404
        $this->putJson("/api/campaigns/{$campaign->id}/monsters/{$otherMonster->id}", [
            'name' => 'Wrong Table',
            'hp_max' => 10,
            'ac' => 10,
        ])->assertNotFound();

        // DM updates and deletes monster cleanly
        $this->putJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}", [
            'name' => 'Ancient Red Dragon',
            'hp_max' => 546,
            'ac' => 22,
            'initiative_bonus' => 3,
            'is_boss' => true,
            'actions' => [],
        ])
            ->assertOk()
            ->assertJsonPath('name', 'Ancient Red Dragon')
            ->assertJsonPath('hp_max', 546);

        $this->deleteJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}")->assertOk();
        $this->assertSame(0, CampaignMonster::where('campaign_id', $campaign->id)->count());
    }
}
