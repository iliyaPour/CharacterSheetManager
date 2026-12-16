<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignSession;
use App\Services\SessionLifecycleService;
use Carbon\Carbon;
use Illuminate\Http\Request;

class CampaignSessionController extends Controller
{
    public function reminders(Request $request, SessionLifecycleService $lifecycle)
    {
        $lifecycle->reconcileCampaignSessions();

        $user = $request->user();
        $campaignIds = $user->hostedCampaigns()
            ->pluck('id')
            ->merge($user->joinedCampaigns()->pluck('campaigns.id'))
            ->unique()
            ->values();

        if ($campaignIds->isEmpty()) {
            return response()->json([
                'active' => [],
                'upcoming' => [],
                'requires_force_close' => false,
            ]);
        }

        $annotate = function (CampaignSession $session) use ($user) {
            $session->setAttribute('is_dm', $session->campaign && $session->campaign->dm_id === $user->id);
            return $session;
        };

        $active = CampaignSession::with('campaign:id,name,dm_id')
            ->whereIn('campaign_id', $campaignIds)
            ->where('status', 'active')
            ->orderByDesc('started_at')
            ->get()
            ->map($annotate);

        $upcoming = CampaignSession::with('campaign:id,name,dm_id')
            ->whereIn('campaign_id', $campaignIds)
            ->where('status', 'scheduled')
            ->orderBy('scheduled_at')
            ->limit(25)
            ->get()
            ->map($annotate);

        return response()->json([
            'active' => $active,
            'upcoming' => $upcoming,
            'requires_force_close' => $active->contains(fn ($s) => $s->requires_force_close),
        ]);
    }

    public function store(Request $request, Campaign $campaign)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can manage campaign sessions.'], 403);
        }

        $validated = $request->validate([
            'title' => ['nullable', 'string', 'max:255'],
            'scheduled_at' => ['required', 'date'],
        ]);

        $session = $campaign->sessions()->create([
            'title' => trim((string) ($validated['title'] ?? '')) ?: null,
            'scheduled_at' => Carbon::parse($validated['scheduled_at'])->utc(),
            'status' => 'scheduled',
        ]);

        return response()->json($session, 201);
    }

    public function start(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can manage campaign sessions.'], 403);
        }

        $lifecycle->reconcileCampaignSessions($campaign->id);

        $existingActive = $campaign->sessions()->where('status', 'active')->first();
        if ($existingActive) {
            return response()->json([
                'message' => 'A session is already active in this campaign.',
                'active_session' => $existingActive,
                'requires_force_close' => $existingActive->requires_force_close,
            ], 422);
        }

        $validated = $request->validate([
            'session_id' => ['nullable', 'integer'],
            'title' => ['nullable', 'string', 'max:255'],
        ]);

        $now = now();

        if (! empty($validated['session_id'])) {
            $session = $campaign->sessions()->where('id', $validated['session_id'])->firstOrFail();
            if ($session->status !== 'scheduled') {
                return response()->json(['message' => 'Only scheduled sessions can be started.'], 422);
            }

            $session->update([
                'status' => 'active',
                'started_at' => $now,
                'last_heartbeat_at' => $now,
            ]);

            $session->load('campaign:id,name,dm_id');
            $session->setAttribute('is_dm', true);

            return response()->json($session);
        }

        $session = $campaign->sessions()->create([
            'title' => trim((string) ($validated['title'] ?? '')) ?: null,
            'scheduled_at' => $now,
            'status' => 'active',
            'started_at' => $now,
            'last_heartbeat_at' => $now,
        ]);

        $session->load('campaign:id,name,dm_id');
        $session->setAttribute('is_dm', true);

        return response()->json($session, 201);
    }

    public function heartbeat(Request $request, CampaignSession $session)
    {
        $campaign = $session->campaign;
        if (! $campaign || ! $campaign->isMember($request->user())) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        if ($session->status !== 'active') {
            return response()->json(['session' => $session], 409);
        }

        $session->update(['last_heartbeat_at' => now()]);
        $fresh = $session->fresh('campaign:id,name,dm_id');
        $fresh->setAttribute('is_dm', $campaign->dm_id === $request->user()->id);

        return response()->json([
            'session' => $fresh,
            'requires_force_close' => $fresh->requires_force_close,
        ]);
    }

    public function end(
        Request $request,
        Campaign $campaign,
        CampaignSession $session,
        SessionLifecycleService $lifecycle
    ) {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can manage campaign sessions.'], 403);
        }

        abort_unless($session->campaign_id === $campaign->id, 404);

        if ($session->status !== 'active') {
            return response()->json(['message' => 'This session is not currently active.'], 422);
        }

        $completed = $lifecycle->completeSession($session);
        $campaign->refresh();

        return response()->json([
            'session' => $completed,
            'total_play_minutes' => $campaign->total_play_minutes,
        ]);
    }

    public function destroy(Request $request, Campaign $campaign, CampaignSession $session)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can manage campaign sessions.'], 403);
        }

        abort_unless($session->campaign_id === $campaign->id, 404);

        if ($session->status === 'active') {
            return response()->json(['message' => 'End an active session before deleting it.'], 422);
        }

        $session->delete();

        return response()->json(['message' => 'Session deleted.']);
    }
}
