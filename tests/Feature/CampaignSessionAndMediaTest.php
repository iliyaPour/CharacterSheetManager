<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignMedia;
use App\Models\CampaignSession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CampaignSessionAndMediaTest extends TestCase
{
    use RefreshDatabase;

    private function fakePng(string $name = 'map.png'): UploadedFile
    {
        // Valid 1x1 transparent PNG bytes so MIME validation passes even without ext-gd
        $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==');

        return UploadedFile::fake()->createWithContent($name, $png);
    }

    public function test_session_scheduler_reminders_heartbeat_and_end_cleanup(): void
    {
        Storage::fake('public');

        $dm = User::factory()->create();
        $player = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Tomb of Annihilation',
        ]);
        $campaign->players()->attach($player->id);

        // Player cannot schedule or start
        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/sessions", [
            'title' => 'Session 1',
            'scheduled_at' => now()->addDay()->toIso8601String(),
        ])->assertForbidden();

        // DM schedules upcoming session
        Sanctum::actingAs($dm);
        $sched = $this->postJson("/api/campaigns/{$campaign->id}/sessions", [
            'title' => 'Session 1',
            'scheduled_at' => now()->addHours(2)->toIso8601String(),
        ])->assertCreated()->json();

        // Both DM and Player see upcoming reminder
        Sanctum::actingAs($player);
        $this->getJson('/api/reminders')
            ->assertOk()
            ->assertJsonCount(1, 'upcoming')
            ->assertJsonPath('upcoming.0.id', $sched['id']);

        // DM starts scheduled session
        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/sessions/start", [
            'session_id' => $sched['id'],
        ])
            ->assertOk()
            ->assertJsonPath('status', 'active')
            ->json();

        // Cannot start another active session simultaneously
        $this->postJson("/api/campaigns/{$campaign->id}/sessions/start", [
            'title' => 'Duplicate',
        ])->assertStatus(422);

        // Player can send heartbeat
        Sanctum::actingAs($player);
        $this->postJson("/api/sessions/{$started['id']}/heartbeat")->assertOk();

        // DM uploads temporary image & audio URL
        Sanctum::actingAs($dm);
        $imgFile = $this->fakePng('dungeon.png');
        $mediaImg = $this->post("/api/campaigns/{$campaign->id}/media", [
            'media_type' => 'image',
            'title' => 'Dungeon Map',
            'file' => $imgFile,
        ])->assertCreated()->json();

        Storage::disk('public')->assertExists($mediaImg['file_path']);

        $this->postJson("/api/campaigns/{$campaign->id}/media", [
            'media_type' => 'audio',
            'title' => 'Tavern Stream',
            'external_url' => 'https://example.com/ambience.mp3',
        ])->assertCreated();

        // DM ends session -> records playtime and deletes all temporary media + disk files
        $this->postJson("/api/campaigns/{$campaign->id}/sessions/{$started['id']}/end")
            ->assertOk()
            ->assertJsonPath('session.status', 'completed');

        Storage::disk('public')->assertMissing($mediaImg['file_path']);
        $this->assertSame(0, CampaignMedia::where('campaign_id', $campaign->id)->count());
        $this->assertGreaterThanOrEqual(1, $campaign->fresh()->total_play_minutes);
    }

    public function test_stale_session_auto_closes_after_45_min_and_5h_force_close_flag(): void
    {
        Storage::fake('public');

        $dm = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Icewind Dale',
        ]);

        // Stale session started 120m ago, last heartbeat 50m ago -> duration should be 70m
        $staleSession = CampaignSession::create([
            'campaign_id' => $campaign->id,
            'title' => 'Forgotten Session',
            'scheduled_at' => now()->subMinutes(120),
            'status' => 'active',
            'started_at' => now()->subMinutes(120),
            'last_heartbeat_at' => now()->subMinutes(50),
        ]);

        $path = $this->fakePng('handout.png')->store("session-media/{$campaign->id}", 'public');
        CampaignMedia::create([
            'campaign_id' => $campaign->id,
            'media_type' => 'image',
            'title' => 'Stale Handout',
            'file_path' => $path,
            'expires_at' => now()->addHours(20),
        ]);

        Sanctum::actingAs($dm);
        $res = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk();

        $staleSession->refresh();
        $this->assertSame('completed', $staleSession->status);
        $this->assertSame(70, $staleSession->duration_minutes);
        $this->assertSame(70, $res->json('campaign.total_play_minutes'));
        Storage::disk('public')->assertMissing($path);
        $this->assertSame(0, CampaignMedia::where('campaign_id', $campaign->id)->count());

        // Now test >5h active session with fresh heartbeat -> requires_force_close = true
        CampaignSession::create([
            'campaign_id' => $campaign->id,
            'title' => 'Marathon Session',
            'scheduled_at' => now()->subHours(6),
            'status' => 'active',
            'started_at' => now()->subHours(6),
            'last_heartbeat_at' => now(),
        ]);

        $this->getJson('/api/reminders')
            ->assertOk()
            ->assertJsonPath('requires_force_close', true)
            ->assertJsonPath('active.0.requires_force_close', true);

        $this->getJson("/api/campaigns/{$campaign->id}")
            ->assertOk()
            ->assertJsonPath('requires_force_close', true);
    }

    public function test_expired_media_lazy_cleanup_and_manual_clear(): void
    {
        Storage::fake('public');

        $dm = User::factory()->create();
        $player = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Waterdeep Heist',
        ]);
        $campaign->players()->attach($player->id);

        $expiredPath = $this->fakePng('old.png')->store("session-media/{$campaign->id}", 'public');
        $activePath = $this->fakePng('fresh.png')->store("session-media/{$campaign->id}", 'public');

        CampaignMedia::create([
            'campaign_id' => $campaign->id,
            'media_type' => 'image',
            'title' => 'Expired',
            'file_path' => $expiredPath,
            'expires_at' => now()->subMinute(),
        ]);
        $freshMedia = CampaignMedia::create([
            'campaign_id' => $campaign->id,
            'media_type' => 'image',
            'title' => 'Fresh',
            'file_path' => $activePath,
            'expires_at' => now()->addHours(23),
        ]);

        // Player cannot upload or delete
        Sanctum::actingAs($player);
        $this->deleteJson("/api/campaigns/{$campaign->id}/media/{$freshMedia->id}")->assertForbidden();

        // Visiting campaign media triggers lazy prune of expired item while keeping fresh item
        $items = $this->getJson("/api/campaigns/{$campaign->id}/media")->assertOk()->json();
        $this->assertCount(1, $items);
        $this->assertSame($freshMedia->id, $items[0]['id']);
        Storage::disk('public')->assertMissing($expiredPath);
        Storage::disk('public')->assertExists($activePath);

        // DM manual clear deletes remaining physical file and DB row
        Sanctum::actingAs($dm);
        $this->deleteJson("/api/campaigns/{$campaign->id}/media")->assertOk();
        Storage::disk('public')->assertMissing($activePath);
        $this->assertSame(0, CampaignMedia::where('campaign_id', $campaign->id)->count());
    }
}
