<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignRoll;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CampaignModerationTest extends TestCase
{
    use RefreshDatabase;

    public function test_dm_can_kick_player_unlink_sheet_and_delete_party_sheet(): void
    {
        $dm = User::factory()->create();
        $playerA = User::factory()->create();
        $playerB = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Storm King Thunder',
        ]);
        $otherCampaign = Campaign::create([
            'dm_id' => $playerB->id,
            'name' => 'Other Table',
        ]);
        $campaign->players()->attach([$playerA->id, $playerB->id]);

        $sheetA = CharacterSheet::create([
            'user_id' => $playerA->id,
            'campaign_id' => $campaign->id,
            'name' => 'Grog Strongjaw',
            'race' => 'Human',
            'class' => 'Barbarian',
            'level' => 5,
            'data' => ['hp' => ['current' => 55, 'max' => 55]],
        ]);

        $sheetB = CharacterSheet::create([
            'user_id' => $playerB->id,
            'campaign_id' => $campaign->id,
            'name' => 'Vexahlia',
            'race' => 'Half-Elf',
            'class' => 'Ranger',
            'level' => 5,
            'data' => ['hp' => ['current' => 38, 'max' => 38]],
        ]);

        $otherSheet = CharacterSheet::create([
            'user_id' => $playerB->id,
            'campaign_id' => $otherCampaign->id,
            'name' => 'Unrelated Hero',
            'race' => 'Elf',
            'class' => 'Wizard',
            'level' => 2,
            'data' => ['hp' => ['current' => 12, 'max' => 12]],
        ]);

        // Player A cannot kick, unlink, or delete another player's sheet
        Sanctum::actingAs($playerA);
        $this->deleteJson("/api/campaigns/{$campaign->id}/players/{$playerB->id}")->assertForbidden();
        $this->postJson("/api/campaigns/{$campaign->id}/sheets/{$sheetB->id}/unlink")->assertForbidden();
        $this->deleteJson("/api/sheets/{$sheetB->id}")->assertForbidden();

        // DM cannot kick themselves
        Sanctum::actingAs($dm);
        $this->deleteJson("/api/campaigns/{$campaign->id}/players/{$dm->id}")->assertStatus(422);

        // DM cannot unlink a sheet from a different campaign
        $this->postJson("/api/campaigns/{$campaign->id}/sheets/{$otherSheet->id}/unlink")->assertNotFound();

        // DM kicks Player A -> detached from campaign_user, sheetA preserved & unlinked
        $this->deleteJson("/api/campaigns/{$campaign->id}/players/{$playerA->id}")->assertOk();
        $this->assertFalse($campaign->players()->where('users.id', $playerA->id)->exists());
        $this->assertNull($sheetA->fresh()->campaign_id);
        $this->assertDatabaseHas('character_sheets', ['id' => $sheetA->id]);

        // DM unlinks Player B's sheet -> campaign_id becomes null while sheet remains
        $this->postJson("/api/campaigns/{$campaign->id}/sheets/{$sheetB->id}/unlink")->assertOk();
        $this->assertNull($sheetB->fresh()->campaign_id);

        // Re-link sheetB so DM can permanently delete it via CharacterSheetPolicy@delete
        $sheetB->refresh();
        $sheetB->update(['campaign_id' => $campaign->id]);
        $this->deleteJson("/api/sheets/{$sheetB->id}")->assertOk();
        $this->assertDatabaseMissing('character_sheets', ['id' => $sheetB->id]);
    }

    public function test_dm_campaign_identity_theme_lock_and_regenerate_invite_code(): void
    {
        $dm = User::factory()->create();
        $outsider = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Lost Mine',
        ]);

        $originalCode = $campaign->invite_code;

        // Outsider cannot update settings or regenerate code
        Sanctum::actingAs($outsider);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'name' => 'Hijacked',
        ])->assertForbidden();
        $this->postJson("/api/campaigns/{$campaign->id}/regenerate-code")->assertForbidden();

        // DM updates details, theme color, house rules, and locks table
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'theme_color' => 'neon-invalid',
        ])->assertStatus(422);

        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'name' => 'Curse of Strahd',
            'description' => 'Gothic horror in Barovia.',
            'table_rules' => 'Potions take a Bonus Action.',
            'theme_color' => 'crimson',
            'is_locked' => true,
        ])
            ->assertOk()
            ->assertJsonPath('campaign.name', 'Curse of Strahd')
            ->assertJsonPath('campaign.theme_color', 'crimson')
            ->assertJsonPath('campaign.table_rules', 'Potions take a Bonus Action.')
            ->assertJsonPath('is_locked', true);

        // Locked table blocks new player joins
        Sanctum::actingAs($outsider);
        $this->postJson('/api/campaigns/join', [
            'invite_code' => $originalCode,
        ])
            ->assertForbidden()
            ->assertJsonPath('message', 'This campaign table is currently locked by the DM.');

        // DM unlocks table and regenerates invite code
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'is_locked' => false,
        ])->assertOk();

        $regen = $this->postJson("/api/campaigns/{$campaign->id}/regenerate-code")
            ->assertOk()
            ->json();

        $newCode = $regen['invite_code'];
        $this->assertSame(6, strlen($newCode));
        $this->assertNotSame($originalCode, $newCode);

        // Old code stops working, new code lets outsider join
        Sanctum::actingAs($outsider);
        $this->postJson('/api/campaigns/join', [
            'invite_code' => $originalCode,
        ])->assertNotFound();

        $this->postJson('/api/campaigns/join', [
            'invite_code' => $newCode,
        ])->assertOk();

        $this->assertTrue($campaign->players()->where('users.id', $outsider->id)->exists());
    }

    public function test_dm_can_grant_party_long_rest_and_clear_campaign_roll_log(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Tomb of Horrors',
        ]);
        $otherCampaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Side Quest',
        ]);
        $campaign->players()->attach($player->id);

        $casterSheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Lyra',
            'race' => 'Elf',
            'class' => 'Wizard',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 3, 'max' => 28],
                'death_saves' => ['successes' => 2, 'failures' => 1],
                'spellbook' => [
                    'casting_ability' => 'int',
                    'slots' => [
                        '1' => ['max' => 4, 'used' => 3],
                        '2' => ['max' => 3, 'used' => 2],
                    ],
                ],
            ],
        ]);

        // Legacy sheet without spellbook or death_saves initialized
        $legacySheet = CharacterSheet::create([
            'user_id' => $dm->id,
            'campaign_id' => $campaign->id,
            'name' => 'Bram',
            'race' => 'Dwarf',
            'class' => 'Fighter',
            'level' => 4,
            'data' => [
                'hp' => ['current' => 11, 'max' => 36],
            ],
        ]);

        $otherSheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $otherCampaign->id,
            'name' => 'Untouched Hero',
            'race' => 'Human',
            'class' => 'Rogue',
            'level' => 2,
            'data' => [
                'hp' => ['current' => 5, 'max' => 16],
            ],
        ]);

        CampaignRoll::create([
            'campaign_id' => $campaign->id,
            'user_id' => $player->id,
            'character_name' => 'Lyra',
            'roll_label' => 'Fireball',
            'formula' => '8d6',
            'total' => 31,
        ]);

        CampaignRoll::create([
            'campaign_id' => $otherCampaign->id,
            'user_id' => $player->id,
            'character_name' => 'Untouched Hero',
            'roll_label' => 'Stealth',
            'formula' => '1d20 + 5',
            'total' => 19,
        ]);

        // Player cannot trigger party long rest or clear rolls
        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/party-long-rest")->assertForbidden();
        $this->deleteJson("/api/campaigns/{$campaign->id}/rolls")->assertForbidden();

        // DM grants party long rest
        Sanctum::actingAs($dm);
        $this->postJson("/api/campaigns/{$campaign->id}/party-long-rest")
            ->assertOk()
            ->assertJsonPath('restored_count', 2);

        $casterData = $casterSheet->fresh()->data;
        $this->assertSame(28, $casterData['hp']['current']);
        $this->assertSame(['successes' => 0, 'failures' => 0], $casterData['death_saves']);
        $this->assertSame(4, $casterData['spellbook']['slots']['1']['max']);
        $this->assertSame(0, $casterData['spellbook']['slots']['1']['used']);
        $this->assertSame(0, $casterData['spellbook']['slots']['2']['used']);

        $legacyData = $legacySheet->fresh()->data;
        $this->assertSame(36, $legacyData['hp']['current']);
        $this->assertSame(['successes' => 0, 'failures' => 0], $legacyData['death_saves']);

        // Other campaign sheet remains untouched
        $this->assertSame(5, $otherSheet->fresh()->data['hp']['current']);

        // DM clears campaign roll log -> only this campaign's rolls deleted
        $this->deleteJson("/api/campaigns/{$campaign->id}/rolls")
            ->assertOk()
            ->assertJsonPath('deleted_count', 1);

        $this->assertSame(0, CampaignRoll::where('campaign_id', $campaign->id)->count());
        $this->assertSame(1, CampaignRoll::where('campaign_id', $otherCampaign->id)->count());
    }

    public function test_dm_stat_level_lock_and_allowed_level_range_enforcement(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Dragon Heist',
        ]);
        $campaign->players()->attach($player->id);

        // DM sets level range 3..5 and enables lock_sheet_stats
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'min_level' => 6,
            'max_level' => 3,
        ])->assertStatus(422);

        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'min_level' => 3,
            'max_level' => 5,
            'lock_sheet_stats' => true,
        ])
            ->assertOk()
            ->assertJsonPath('campaign.min_level', 3)
            ->assertJsonPath('campaign.max_level', 5)
            ->assertJsonPath('lock_sheet_stats', true);

        // Player cannot create sheet outside 3..5
        Sanctum::actingAs($player);
        $this->postJson('/api/sheets', [
            'name' => 'Too Weak',
            'level' => 1,
            'campaign_id' => $campaign->id,
            'data' => ['stats' => ['str' => 10, 'dex' => 12, 'con' => 10, 'int' => 10, 'wis' => 10, 'cha' => 10]],
        ])->assertStatus(422);

        // Player creates sheet at level 4 inside allowed range
        $created = $this->postJson('/api/sheets', [
            'name' => 'Kaelen',
            'level' => 4,
            'campaign_id' => $campaign->id,
            'data' => [
                'stats' => ['str' => 16, 'dex' => 14, 'con' => 15, 'int' => 10, 'wis' => 12, 'cha' => 8],
                'hp' => ['current' => 32, 'max' => 32],
                'notes' => 'Session 1',
            ],
        ])->assertCreated()->json();

        // Show includes lock_sheet_stats, min_level, max_level
        $this->getJson("/api/sheets/{$created['id']}")
            ->assertOk()
            ->assertJsonPath('sheet.campaign.lock_sheet_stats', true)
            ->assertJsonPath('sheet.campaign.min_level', 3)
            ->assertJsonPath('sheet.campaign.max_level', 5);

        // When lock_sheet_stats is true, player update preserves level & stats while allowing HP & notes edits
        $updated = $this->putJson("/api/sheets/{$created['id']}", [
            'level' => 20,
            'data' => [
                'stats' => ['str' => 30, 'dex' => 30, 'con' => 30, 'int' => 30, 'wis' => 30, 'cha' => 30],
                'hp' => ['current' => 18, 'max' => 32],
                'notes' => 'Took trap damage',
            ],
        ])->assertOk()->json();

        $this->assertSame(4, $updated['level']);
        $this->assertSame(16, $updated['data']['stats']['str']);
        $this->assertSame(14, $updated['data']['stats']['dex']);
        $this->assertSame(18, $updated['data']['hp']['current']);
        $this->assertSame('Took trap damage', $updated['data']['notes']);

        // DM's own sheet bypasses level range and stat locks
        Sanctum::actingAs($dm);
        $dmSheet = $this->postJson('/api/sheets', [
            'name' => 'DMPC Mentor',
            'level' => 12,
            'campaign_id' => $campaign->id,
            'data' => [
                'stats' => ['str' => 10, 'dex' => 12, 'con' => 14, 'int' => 20, 'wis' => 16, 'cha' => 14],
            ],
        ])->assertCreated()->json();

        $dmUpdated = $this->putJson("/api/sheets/{$dmSheet['id']}", [
            'level' => 15,
            'data' => [
                'stats' => ['str' => 10, 'dex' => 12, 'con' => 14, 'int' => 22, 'wis' => 16, 'cha' => 14],
            ],
        ])->assertOk()->json();

        $this->assertSame(15, $dmUpdated['level']);
        $this->assertSame(22, $dmUpdated['data']['stats']['int']);
    }
}
