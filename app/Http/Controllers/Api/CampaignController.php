<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Services\SessionLifecycleService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CampaignController extends Controller
{
    public function index(Request $request, SessionLifecycleService $lifecycle)
    {
        $lifecycle->reconcileCampaignSessions();

        $user = $request->user();

        return response()->json([
            'hosted' => $user->hostedCampaigns()->withCount('players')->latest()->get(),
            'joined' => $user->joinedCampaigns()->with('dm:id,name')->withCount('players')->latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $campaign = $request->user()->hostedCampaigns()->create($validated);
        return response()->json($campaign, 201);
    }

    public function join(Request $request)
    {
        $validated = $request->validate([
            'invite_code' => ['required', 'string'],
        ]);

        $code = strtoupper(trim($validated['invite_code']));
        $campaign = Campaign::where('invite_code', $code)->first();

        if (! $campaign) {
            return response()->json(['message' => 'Invalid invite code.'], 404);
        }

        $user = $request->user();
        if ($campaign->dm_id === $user->id) {
            return response()->json([
                'message' => 'You are dm of this campaign',
                'campaign' => $campaign,
                ]);
        }

    $campaign->players()->syncWithoutDetaching([$user->id]); 
    
    return response()->json([
        'message' => 'Successfully joined the campaign.',
        'campaign' => $campaign,
    ]);
    }

   public function show(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'you are not a member of this campaign.'], 403);
        }

        $lifecycle->reconcileCampaignSessions($campaign->id);
        $lifecycle->purgeExpiredMedia($campaign->id);
        $campaign->refresh();

        $isDm = $campaign->dm_id === $user->id;

        $campaign->load([
            'dm:id,name',
            'players:id,name',
            'characterSheets.user:id,name',
            'items' => fn ($query) => $query->latest(),
            'sessions' => fn ($query) => $query
                ->whereIn('status', ['active', 'scheduled', 'completed'])
                ->orderByRaw("CASE status WHEN 'active' THEN 0 WHEN 'scheduled' THEN 1 ELSE 2 END")
                ->orderBy('scheduled_at')
                ->limit(25),
            'media' => fn ($query) => $query->latest(),
        ]);

        $campaign->setRelation(
            'characterSheets',
            $campaign->characterSheets->map(function ($sheet) use ($isDm, $user, $campaign) {
                $canView = $isDm
                    || $sheet->user_id === $user->id
                    || (bool) $campaign->players_can_view_sheets;

                $rawData = is_array($sheet->data) ? $sheet->data : [];
                $sheet->setAttribute('health_status', $this->resolveHealthStatus($rawData));
                $sheet->setAttribute('can_view', $canView);

                if (! $canView) {
                    $sheet->setAttribute('data', null);
                }

                return $sheet;
            })
        );

        $activeSession = $campaign->sessions->firstWhere('status', 'active');

        return response()->json([
            'campaign' => $campaign,
            'is_dm' => $isDm,
            'requires_force_close' => (bool) ($activeSession?->requires_force_close ?? false),
        ]);
    }

    public function updateSettings(Request $request, Campaign $campaign)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can update campaign settings.'], 403);
        }

        $validated = $request->validate([
            'players_can_view_sheets' => ['required', 'boolean'],
        ]);

        $campaign->update($validated);

        return response()->json([
            'campaign' => $campaign,
            'players_can_view_sheets' => $campaign->players_can_view_sheets,
        ]);
    }

    private function resolveHealthStatus(array $data): string
    {
        $current = max(0, (int) data_get($data, 'hp.current', 10));
        $max = max(1, (int) data_get($data, 'hp.max', 10));
        $percentage = min(100, (int) round(($current / $max) * 100));

        if ($current <= 0) {
            return 'unconscious';
        }
        if ($percentage <= 25) {
            return 'critical';
        }
        if ($percentage <= 50) {
            return 'bloodied';
        }

        return 'healthy';
    }

    public function destroy(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only DM can delete the campaign.'], 403);
        }

        $lifecycle->purgeCampaignMedia($campaign->id);
        Storage::disk('public')->deleteDirectory("session-media/{$campaign->id}");

        $campaign->characterSheets()->update(['campaign_id' => null]);
        $campaign->delete();

        return response()->json(['message' => 'Campaign deleted successfully.']);
    }
}
