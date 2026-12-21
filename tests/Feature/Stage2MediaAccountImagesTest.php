<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombatant;
use App\Models\CampaignMedia;
use App\Models\CampaignMonster;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class Stage2MediaAccountImagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_media_download_requires_campaign_membership_and_serves_attachment(): void
    {
        Storage::fake('public');

        $dm = User::factory()->create();
        $player = User::factory()->create();
        $outsider = User::factory()->create();

        $campaign = Campaign::create(['dm_id' => $dm->id, 'name' => 'Map Room']);
        $campaign->players()->attach($player->id);

        $filePath = "session-media/{$campaign->id}/dungeon.png";
        Storage::disk('public')->put($filePath, 'fake-png-bytes');

        $media = CampaignMedia::create([
            'campaign_id' => $campaign->id,
            'media_type' => 'image',
            'title' => 'Secret Dungeon Map',
            'file_path' => $filePath,
            'expires_at' => now()->addHours(24),
        ]);

        // Outsider blocked
        Sanctum::actingAs($outsider);
        $this->getJson("/api/campaigns/{$campaign->id}/media/{$media->id}/download")->assertForbidden();

        // Player allowed with Content-Disposition: attachment
        Sanctum::actingAs($player);
        $res = $this->get("/api/campaigns/{$campaign->id}/media/{$media->id}/download");
        $res->assertOk();
        $res->assertHeader('content-disposition');
        $this->assertStringContainsString('attachment', strtolower($res->headers->get('content-disposition')));
        $this->assertStringContainsString('secret-dungeon-map.png', strtolower($res->headers->get('content-disposition')));
    }

    public function test_character_avatar_and_monster_image_upload_snapshot_and_cleanup(): void
    {
        Storage::fake('public');

        $dm = User::factory()->create();
        $player = User::factory()->create();
        $otherPlayer = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Token Arena',
            'players_can_view_sheets' => false,
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'status',
                'initiative_mode' => 'manual',
            ],
        ]);
        $campaign->players()->attach([$player->id, $otherPlayer->id]);

        $sheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Vaelen',
            'class' => 'Rogue',
            'level' => 3,
            'data' => ['hp' => ['current' => 24, 'max' => 24], 'ac' => 15, 'stats' => ['dex' => 16]],
        ]);

        $monster = CampaignMonster::create([
            'campaign_id' => $campaign->id,
            'name' => 'Lich',
            'hp_max' => 99,
            'ac' => 17,
            'is_boss' => true,
        ]);

        $pngBytes = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==');

        // Unrelated player cannot upload portrait
        Sanctum::actingAs($otherPlayer);
        $this->post("/api/sheets/{$sheet->id}/avatar", [
            'avatar' => UploadedFile::fake()->createWithContent('bad.png', $pngBytes, 'image/png'),
        ])->assertForbidden();

        // Owner uploads portrait
        Sanctum::actingAs($player);
        $avatarRes = $this->post("/api/sheets/{$sheet->id}/avatar", [
            'avatar' => UploadedFile::fake()->createWithContent('vaelen.png', $pngBytes, 'image/png'),
        ])->assertOk()->json();

        $firstAvatarPath = $sheet->fresh()->avatar_path;
        $this->assertNotNull($firstAvatarPath);
        Storage::disk('public')->assertExists($firstAvatarPath);
        $this->assertStringStartsWith('/storage/avatars/', $avatarRes['avatar_url']);

        // Fellow player still sees avatar_url on campaign show even when players_can_view_sheets is false
        Sanctum::actingAs($otherPlayer);
        $campShow = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk()->json('campaign.character_sheets');
        $shownSheet = collect($campShow)->firstWhere('id', $sheet->id);
        $this->assertSame($avatarRes['avatar_url'], $shownSheet['avatar_url']);
        $this->assertNull($shownSheet['data']);

        // DM uploads monster image (player forbidden)
        Sanctum::actingAs($player);
        $this->post("/api/campaigns/{$campaign->id}/monsters/{$monster->id}/image", [
            'image' => UploadedFile::fake()->createWithContent('nope.png', $pngBytes, 'image/png'),
        ])->assertForbidden();

        Sanctum::actingAs($dm);
        $monImgRes = $this->post("/api/campaigns/{$campaign->id}/monsters/{$monster->id}/image", [
            'image' => UploadedFile::fake()->createWithContent('lich.png', $pngBytes, 'image/png'),
        ])->assertOk()->json();

        $monsterPath = $monster->fresh()->image_path;
        $this->assertNotNull($monsterPath);
        Storage::disk('public')->assertExists($monsterPath);
        $this->assertStringStartsWith("/storage/monsters/{$campaign->id}/", $monImgRes['image_url']);

        // Start combat with visible Lich and hidden Shadow -> avatar_url snapshotted on combatants
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'monsters' => [
                ['monster_id' => $monster->id, 'count' => 1, 'initiative' => 10, 'is_hidden' => false],
                ['monster_id' => $monster->id, 'count' => 1, 'initiative' => 8, 'is_hidden' => true],
            ],
        ])->assertCreated()->json();

        $heroUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $sheet->id);
        $lichUnit = collect($started['combatants'])->firstWhere('is_hidden', false);
        $this->assertSame($avatarRes['avatar_url'], $heroUnit['avatar_url']);
        $this->assertSame($monImgRes['image_url'], $lichUnit['avatar_url']);

        // Player does not receive hidden monster at all
        Sanctum::actingAs($player);
        $playerUnits = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json('combatants');
        $this->assertCount(2, $playerUnits); // hero + visible Lich only (hidden monster excluded)

        // Removing avatar deletes physical file & nulls active combatant avatar_url
        $this->deleteJson("/api/sheets/{$sheet->id}/avatar")->assertOk();
        Storage::disk('public')->assertMissing($firstAvatarPath);
        $this->assertNull(CampaignCombatant::find($heroUnit['id'])->avatar_url);

        // Deleting monster deletes its image file
        Sanctum::actingAs($dm);
        $this->deleteJson("/api/campaigns/{$campaign->id}/monsters/{$monster->id}")->assertOk();
        Storage::disk('public')->assertMissing($monsterPath);
    }

    public function test_account_profile_password_and_delete_cleanup(): void
    {
        Storage::fake('public');

        $user = User::factory()->create(['password' => 'secret123']);
        $otherDeviceToken = $user->createToken('other-device')->plainTextToken;
        $activeTokenObj = $user->createToken('active-device');

        // Seed avatar + hosted campaign media & monster dirs
        $campaign = Campaign::create(['dm_id' => $user->id, 'name' => 'Owned Realm']);
        Storage::disk('public')->put('avatars/u1.png', 'avatar-bytes');
        Storage::disk('public')->put("session-media/{$campaign->id}/map.png", 'map-bytes');
        Storage::disk('public')->put("monsters/{$campaign->id}/dragon.png", 'dragon-bytes');

        $sheet = CharacterSheet::create([
            'user_id' => $user->id,
            'name' => 'Hero',
            'level' => 1,
            'avatar_path' => 'avatars/u1.png',
            'data' => ['hp' => ['current' => 10, 'max' => 10]],
        ]);

        // Use real bearer token so currentAccessToken() matches
        $headers = ['Authorization' => "Bearer {$activeTokenObj->plainTextToken}"];

        // Update profile
        $this->withHeaders($headers)->patchJson('/api/auth/profile', [
            'name' => 'Renamed Hero',
            'email' => 'renamed@example.com',
        ])
            ->assertOk()
            ->assertJsonPath('user.name', 'Renamed Hero')
            ->assertJsonPath('user.email', 'renamed@example.com');

        // Wrong current password rejected
        $this->withHeaders($headers)->putJson('/api/auth/password', [
            'current_password' => 'wrongpass',
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ])->assertStatus(422);

        // Correct password change revokes other tokens and keeps active token valid
        $this->withHeaders($headers)->putJson('/api/auth/password', [
            'current_password' => 'secret123',
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ])->assertOk();

        $this->assertTrue(Hash::check('newpass123', $user->fresh()->password));
        $this->assertSame(1, $user->tokens()->count());
        $this->assertSame($activeTokenObj->accessToken->id, $user->tokens()->first()->id);

        // Delete account with wrong password rejected
        $this->withHeaders($headers)->deleteJson('/api/auth/account', [
            'password' => 'secret123',
        ])->assertStatus(422);

        // Delete account with correct password cleans up storage and deletes user
        $this->withHeaders($headers)->deleteJson('/api/auth/account', [
            'password' => 'newpass123',
        ])->assertOk();

        $this->assertNull(User::find($user->id));
        $this->assertNull(CharacterSheet::find($sheet->id));
        Storage::disk('public')->assertMissing('avatars/u1.png');
        Storage::disk('public')->assertMissing("session-media/{$campaign->id}/map.png");
        Storage::disk('public')->assertMissing("monsters/{$campaign->id}/dragon.png");
    }
}
