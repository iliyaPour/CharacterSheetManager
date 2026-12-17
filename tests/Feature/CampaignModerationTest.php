<?php

namespace Tests\Feature;

use App\Models\Campaign;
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
}
