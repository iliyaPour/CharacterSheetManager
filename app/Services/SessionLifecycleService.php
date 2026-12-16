<?php

namespace App\Services;

use App\Models\Campaign;
use App\Models\CampaignMedia;
use App\Models\CampaignSession;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class SessionLifecycleService
{
    private const HEARTBEAT_TIMEOUT_MINUTES = 45;

    /**
     * Lazy auto-close abandoned active sessions whose last heartbeat is >= 45 minutes old.
     */
    public function reconcileCampaignSessions(?int $campaignId = null): void
    {
        $cutoff = now()->subMinutes(self::HEARTBEAT_TIMEOUT_MINUTES);

        DB::transaction(function () use ($campaignId, $cutoff) {
            $query = CampaignSession::where('status', 'active');

            if ($campaignId !== null) {
                $query->where('campaign_id', $campaignId);
            }

            $activeSessions = $query->get();

            foreach ($activeSessions as $session) {
                $heartbeat = $session->last_heartbeat_at ?? $session->started_at ?? $session->created_at;

                if (! $heartbeat || $heartbeat->gt($cutoff)) {
                    continue;
                }

                $endedAt = $heartbeat->copy();
                if ($session->started_at && $endedAt->lt($session->started_at)) {
                    $endedAt = $session->started_at->copy();
                }

                $duration = $session->started_at
                    ? max(1, (int) floor(abs($session->started_at->diffInMinutes($endedAt))))
                    : 1;

                $session->update([
                    'status' => 'completed',
                    'ended_at' => $endedAt,
                    'duration_minutes' => $duration,
                ]);

                Campaign::where('id', $session->campaign_id)
                    ->increment('total_play_minutes', $duration);

                $this->purgeCampaignMedia($session->campaign_id);
            }
        });
    }

    /**
     * Explicitly end an active session, record playtime, and delete temporary session media.
     */
    public function completeSession(CampaignSession $session): CampaignSession
    {
        return DB::transaction(function () use ($session) {
            $endedAt = now();
            $duration = $session->started_at
                ? max(1, (int) floor(abs($session->started_at->diffInMinutes($endedAt))))
                : 1;

            $session->update([
                'status' => 'completed',
                'ended_at' => $endedAt,
                'duration_minutes' => $duration,
            ]);

            Campaign::where('id', $session->campaign_id)
                ->increment('total_play_minutes', $duration);

            $this->purgeCampaignMedia($session->campaign_id);

            return $session->fresh();
        });
    }

    /**
     * Lazy auto-prune expired temporary media rows and delete physical files from disk.
     */
    public function purgeExpiredMedia(?int $campaignId = null): void
    {
        $query = CampaignMedia::where('expires_at', '<=', now());

        if ($campaignId !== null) {
            $query->where('campaign_id', $campaignId);
        }

        $expired = $query->get();

        if ($expired->isEmpty()) {
            return;
        }

        foreach ($expired as $item) {
            if (! empty($item->file_path)) {
                Storage::disk('public')->delete($item->file_path);
            }
        }

        CampaignMedia::whereIn('id', $expired->pluck('id'))->delete();
    }

    /**
     * Delete all temporary media files and DB rows for a given campaign.
     */
    public function purgeCampaignMedia(int $campaignId): void
    {
        $items = CampaignMedia::where('campaign_id', $campaignId)->get();

        if ($items->isEmpty()) {
            return;
        }

        foreach ($items as $item) {
            if (! empty($item->file_path)) {
                Storage::disk('public')->delete($item->file_path);
            }
        }

        CampaignMedia::where('campaign_id', $campaignId)->delete();
    }
}
