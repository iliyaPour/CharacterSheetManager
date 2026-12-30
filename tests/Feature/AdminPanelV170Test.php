<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignMedia;
use App\Models\CharacterSheet;
use App\Models\User;
use Database\Seeders\AdminUserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminPanelV170Test extends TestCase
{
    use RefreshDatabase;

    public function test_admin_seeder_and_login_by_name_or_email(): void
    {
        $this->seed(AdminUserSeeder::class);

        $admin = User::where('email', 'admin@rollforge.local')->first();
        $this->assertNotNull($admin);
        $this->assertSame('Admin', $admin->name);
        $this->assertTrue($admin->is_admin);
        $this->assertFalse($admin->is_banned);

        // Login with name "Admin" + "1234"
        $respByName = $this->postJson('/api/login', [
            'email' => 'Admin',
            'password' => '1234',
        ])->assertOk()->json();

        $this->assertTrue($respByName['user']['is_admin']);
        $this->assertNotEmpty($respByName['token']);

        // Verify /api/user exposes is_admin
        $this->withHeader('Authorization', 'Bearer ' . $respByName['token'])
            ->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('is_admin', true);

        // Login with email also works
        $this->postJson('/api/login', [
            'email' => 'admin@rollforge.local',
            'password' => '1234',
        ])->assertOk()->assertJsonPath('user.is_admin', true);
    }

    public function test_non_admin_is_blocked_from_admin_endpoints(): void
    {
        $player = User::factory()->create(['is_admin' => false]);
        Sanctum::actingAs($player);

        $this->getJson('/api/admin/overview')->assertForbidden();
        $this->getJson('/api/admin/users')->assertForbidden();
        $this->getJson('/api/admin/campaigns')->assertForbidden();
        $this->getJson('/api/admin/sheets')->assertForbidden();
        $this->postJson('/api/admin/maintenance/purge-media')->assertForbidden();
    }

    public function test_ban_revokes_tokens_and_blocks_login_plus_force_password_reset(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $player = User::factory()->create([
            'name' => 'RoguePlayer',
            'email' => 'rogue@example.com',
            'password' => Hash::make('oldpass'),
        ]);

        // Player gets an active Sanctum token
        $playerToken = $player->createToken('dnd-spa')->plainTextToken;
        $this->assertSame(1, $player->tokens()->count());

        Sanctum::actingAs($admin);

        // Admin cannot ban or delete self
        $this->putJson("/api/admin/users/{$admin->id}", ['is_banned' => true])->assertStatus(422);
        $this->deleteJson("/api/admin/users/{$admin->id}")->assertStatus(422);

        // Admin bans player -> tokens immediately revoked
        $this->putJson("/api/admin/users/{$player->id}", ['is_banned' => true])
            ->assertOk()
            ->assertJsonPath('user.is_banned', true);

        $this->assertSame(0, $player->tokens()->count());

        // Banned user cannot log in (403 Account suspended)
        $this->postJson('/api/login', [
            'email' => 'rogue@example.com',
            'password' => 'oldpass',
        ])->assertForbidden()->assertJsonPath('message', 'Account suspended.');

        // Admin unbans and force-resets password
        $this->putJson("/api/admin/users/{$player->id}", [
            'is_banned' => false,
            'password' => 'newpass123',
        ])->assertOk();

        // Old password fails; new password works
        $this->postJson('/api/login', [
            'email' => 'rogue@example.com',
            'password' => 'oldpass',
        ])->assertStatus(422);

        $this->postJson('/api/login', [
            'email' => 'rogue@example.com',
            'password' => 'newpass123',
        ])->assertOk()->assertJsonPath('user.id', $player->id);
    }

    public function test_dm_transfer_media_purge_and_god_mode_bypass(): void
    {
        Storage::fake('public');

        $admin = User::factory()->create(['is_admin' => true]);
        $dm = User::factory()->create(['name' => 'OldDM']);
        $newDm = User::factory()->create(['name' => 'NewDM']);
        $player = User::factory()->create(['name' => 'SecretPlayer']);

        // Campaign locked with strict sheet privacy & stat locks
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Private Table',
            'players_can_view_sheets' => false,
            'is_locked' => true,
            'lock_sheet_stats' => true,
            'min_level' => 1,
            'max_level' => 5,
        ]);
        $campaign->players()->attach([$player->id, $newDm->id]);

        $sheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Shadowblade',
            'class' => 'Rogue',
            'level' => 3,
            'data' => [
                'stats' => ['str' => 10, 'dex' => 16],
                'hp' => ['current' => 24, 'max' => 24],
                'equipment_items' => [['name' => 'Dagger'], ['name' => 'Cloak']],
                'spellbook' => ['prepared_spells' => [['name' => 'Light']]],
            ],
        ]);

        CampaignCombat::create([
            'campaign_id' => $campaign->id,
            'status' => 'active',
            'round' => 2,
            'current_turn_index' => 0,
        ]);

        // Seed 1 expired & 1 active media file
        Storage::disk('public')->put("session-media/{$campaign->id}/expired.png", str_repeat('A', 2048));
        Storage::disk('public')->put("session-media/{$campaign->id}/active.png", str_repeat('B', 1024));

        $expiredMedia = CampaignMedia::create([
            'campaign_id' => $campaign->id,
            'media_type' => 'image',
            'title' => 'Old Handout',
            'file_path' => "session-media/{$campaign->id}/expired.png",
            'expires_at' => now()->subHour(),
        ]);

        $activeMedia = CampaignMedia::create([
            'campaign_id' => $campaign->id,
            'media_type' => 'image',
            'title' => 'Current Map',
            'file_path' => "session-media/{$campaign->id}/active.png",
            'expires_at' => now()->addHours(12),
        ]);

        // God-Mode bypass: Admin is NOT a member, yet can inspect/edit campaign, sheet, and combat!
        Sanctum::actingAs($admin);

        // Overview counts & expired media detection (check BEFORE CampaignController@show lazily purges expired media)
        $this->getJson('/api/admin/overview')
            ->assertOk()
            ->assertJsonPath('users', 4)
            ->assertJsonPath('dms', 1)
            ->assertJsonPath('campaigns', 1)
            ->assertJsonPath('sheets', 1)
            ->assertJsonPath('active_combats', 1)
            ->assertJsonPath('media_files', 2)
            ->assertJsonPath('expired_media_count', 1);

        // Purge expired media only
        $purge = $this->postJson('/api/admin/maintenance/purge-media')
            ->assertOk()
            ->json();

        $this->assertSame(1, $purge['purged_count']);
        $this->assertSame(2048, $purge['freed_bytes']);
        $this->assertSame(1, $purge['remaining_media_count']);
        $this->assertDatabaseMissing('campaign_media', ['id' => $expiredMedia->id]);
        $this->assertDatabaseHas('campaign_media', ['id' => $activeMedia->id]);
        Storage::disk('public')->assertMissing("session-media/{$campaign->id}/expired.png");
        Storage::disk('public')->assertExists("session-media/{$campaign->id}/active.png");

        $this->getJson("/api/campaigns/{$campaign->id}")
            ->assertOk()
            ->assertJsonPath('is_dm', true)
            ->assertJsonPath('campaign.character_sheets.0.can_view', true);

        $this->getJson("/api/campaigns/{$campaign->id}/combat")
            ->assertOk()
            ->assertJsonPath('is_dm', true);

        $this->getJson("/api/sheets/{$sheet->id}")
            ->assertOk()
            ->assertJsonPath('can_edit', true);

        // God-Mode edit bypasses lock_sheet_stats and max_level (level 10 > max_level 5)
        $this->putJson("/api/sheets/{$sheet->id}", [
            'level' => 10,
            'data' => array_merge($sheet->data, ['stats' => ['str' => 18, 'dex' => 20]]),
        ])
            ->assertOk()
            ->assertJsonPath('level', 10)
            ->assertJsonPath('data.stats.dex', 20);

        // Users & Sheets listing counts
        $usersResp = $this->getJson('/api/admin/users?role=player')->assertOk()->json('users');
        $playerRow = collect($usersResp)->firstWhere('id', $player->id);
        $this->assertSame(2, $playerRow['total_items_count']);

        $sheetsResp = $this->getJson('/api/admin/sheets?search=Shadowblade')->assertOk()->json('sheets');
        $this->assertCount(1, $sheetsResp);
        $this->assertSame(2, $sheetsResp[0]['items_count']);
        $this->assertSame(1, $sheetsResp[0]['spells_count']);

        // Transfer DM ownership without losing campaign or sheets
        $this->putJson("/api/admin/campaigns/{$campaign->id}", [
            'dm_id' => $newDm->id,
        ])
            ->assertOk()
            ->assertJsonPath('campaign.dm_id', $newDm->id);

        $this->assertSame($campaign->id, $sheet->fresh()->campaign_id);
        $this->assertTrue($campaign->fresh()->players()->where('users.id', $dm->id)->exists());

        // Admin delete sheet & campaign
        $this->deleteJson("/api/admin/sheets/{$sheet->id}")->assertOk();
        $this->assertDatabaseMissing('character_sheets', ['id' => $sheet->id]);

        $this->deleteJson("/api/admin/campaigns/{$campaign->id}")->assertOk();
        $this->assertDatabaseMissing('campaigns', ['id' => $campaign->id]);
        $this->assertDatabaseMissing('campaign_media', ['id' => $activeMedia->id]);
    }
}
