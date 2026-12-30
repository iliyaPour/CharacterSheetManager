<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CharacterSheet;
use App\Models\User;
use App\Services\SessionLifecycleService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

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

        if ($campaign->is_locked) {
            return response()->json([
                'message' => 'This campaign table is currently locked by the DM.',
            ], 403);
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

        $isDm = $campaign->isDmOrAdmin($user);

        $relations = [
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
        ];

        if ($isDm) {
            $relations['monsters'] = fn ($query) => $query->latest();
        }

        $campaign->load($relations);

        $playerHpVisibility = (string) ($campaign->combat_settings['player_hp_visibility'] ?? 'exact');

        $campaign->setRelation(
            'characterSheets',
            $campaign->characterSheets->map(function ($sheet) use ($isDm, $user, $campaign, $playerHpVisibility) {
                $isOwner = $sheet->user_id === $user->id;
                $canView = $isDm
                    || $isOwner
                    || (bool) $campaign->players_can_view_sheets;

                $rawData = is_array($sheet->data) ? $sheet->data : [];
                $hpCurrent = max(0, (int) data_get($rawData, 'hp.current', 10));
                $hpMax = max(1, (int) data_get($rawData, 'hp.max', 10));
                $status = $this->resolveHealthStatus($rawData);

                $sheet->setAttribute('can_view', $canView);

                if ($isDm || $isOwner) {
                    $sheet->setAttribute('health_status', $status);
                    $sheet->setAttribute('hp_visibility', 'exact');
                    $sheet->setAttribute('hp_current', $hpCurrent);
                    $sheet->setAttribute('hp_max', $hpMax);
                } else {
                    $sheet->setAttribute('hp_visibility', $playerHpVisibility);
                    if ($playerHpVisibility === 'exact') {
                        $sheet->setAttribute('health_status', $status);
                        $sheet->setAttribute('hp_current', $hpCurrent);
                        $sheet->setAttribute('hp_max', $hpMax);
                    } elseif ($playerHpVisibility === 'status') {
                        $sheet->setAttribute('health_status', $status);
                        $sheet->setAttribute('hp_current', null);
                        $sheet->setAttribute('hp_max', null);
                    } else {
                        $sheet->setAttribute('health_status', 'hidden');
                        $sheet->setAttribute('hp_current', null);
                        $sheet->setAttribute('hp_max', null);
                    }
                }

                if (! $canView) {
                    $sheet->setAttribute('data', null);
                } elseif (! $isDm && ! $isOwner && $playerHpVisibility !== 'exact' && is_array($rawData)) {
                    $masked = $rawData;
                    if (isset($masked['hp']) && is_array($masked['hp'])) {
                        $masked['hp']['current'] = null;
                        $masked['hp']['max'] = null;
                    }
                    $sheet->setAttribute('data', $masked);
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
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only the DM can update campaign settings.'], 403);
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'table_rules' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'theme_color' => ['sometimes', 'required', Rule::in(['amber', 'crimson', 'emerald', 'violet'])],
            'players_can_view_sheets' => ['sometimes', 'required', 'boolean'],
            'is_locked' => ['sometimes', 'required', 'boolean'],
            'lock_sheet_stats' => ['sometimes', 'required', 'boolean'],
            'min_level' => ['sometimes', 'required', 'integer', 'min:1', 'max:20'],
            'max_level' => ['sometimes', 'required', 'integer', 'min:1', 'max:20'],
            'combat_settings' => ['sometimes', 'array'],
            'combat_settings.enabled' => ['sometimes', 'required', 'boolean'],
            'combat_settings.monster_hp_visibility' => ['sometimes', 'required', Rule::in(['hidden', 'status', 'exact'])],
            'combat_settings.player_hp_visibility' => ['sometimes', 'required', Rule::in(['hidden', 'status', 'exact'])],
            'combat_settings.initiative_mode' => ['sometimes', 'required', Rule::in(['auto', 'manual'])],
            'combat_settings.resolution_mode' => ['sometimes', 'required', Rule::in(['semi_auto', 'manual'])],
            'combat_settings.show_monster_ac' => ['sometimes', 'required', 'boolean'],
        ]);

        if (isset($validated['combat_settings'])) {
            $validated['combat_settings'] = array_merge(
                $campaign->combat_settings,
                $validated['combat_settings']
            );
        }

        $effectiveMin = array_key_exists('min_level', $validated)
            ? (int) $validated['min_level']
            : (int) ($campaign->min_level ?? 1);
        $effectiveMax = array_key_exists('max_level', $validated)
            ? (int) $validated['max_level']
            : (int) ($campaign->max_level ?? 20);

        if ($effectiveMin > $effectiveMax) {
            return response()->json([
                'message' => 'Maximum level must be greater than or equal to minimum level.',
            ], 422);
        }

        $campaign->update($validated);
        $campaign->refresh();

        return response()->json([
            'campaign' => $campaign,
            'players_can_view_sheets' => $campaign->players_can_view_sheets,
            'is_locked' => $campaign->is_locked,
            'lock_sheet_stats' => $campaign->lock_sheet_stats,
            'combat_settings' => $campaign->combat_settings,
        ]);
    }

    public function regenerateCode(Request $request, Campaign $campaign)
    {
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only the DM can regenerate the campaign invite code.'], 403);
        }

        $campaign->invite_code = Campaign::generateUniqueInviteCode();
        $campaign->save();

        return response()->json([
            'campaign' => $campaign,
            'invite_code' => $campaign->invite_code,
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

    public function kickPlayer(Request $request, Campaign $campaign, User $user)
    {
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only the DM can kick players from this campaign.'], 403);
        }

        if ($user->id === $campaign->dm_id) {
            return response()->json(['message' => 'You cannot kick yourself as the DM.'], 422);
        }

        $campaign->players()->detach($user->id);

        CharacterSheet::where('campaign_id', $campaign->id)
            ->where('user_id', $user->id)
            ->update(['campaign_id' => null]);

        return response()->json(['message' => 'Player removed from campaign.']);
    }

    public function unlinkSheet(Request $request, Campaign $campaign, CharacterSheet $sheet)
    {
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only the DM can unlink character sheets from this campaign.'], 403);
        }

        abort_unless($sheet->campaign_id === $campaign->id, 404);

        $sheet->campaign_id = null;
        $sheet->save();

        return response()->json(['message' => 'Character sheet removed from campaign.']);
    }

    public function partyLongRest(Request $request, Campaign $campaign)
    {
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only the DM can grant a party long rest.'], 403);
        }

        $restoredCount = DB::transaction(function () use ($campaign) {
            $sheets = $campaign->characterSheets()->get();

            foreach ($sheets as $sheet) {
                $data = is_array($sheet->data) ? $sheet->data : [];

                if (isset($data['hp']) && is_array($data['hp']) && array_key_exists('max', $data['hp'])) {
                    $data['hp']['current'] = $data['hp']['max'];
                }

                $data['death_saves'] = [
                    'successes' => 0,
                    'failures' => 0,
                ];

                if (isset($data['spellbook']['slots']) && is_array($data['spellbook']['slots'])) {
                    foreach ($data['spellbook']['slots'] as $lvl => $slot) {
                        if (is_array($slot)) {
                            $data['spellbook']['slots'][$lvl]['used'] = 0;
                        }
                    }
                }

                $sheet->data = $data;
                $sheet->save();
            }

            return $sheets->count();
        });

        return response()->json([
            'message' => 'Party long rest granted.',
            'restored_count' => $restoredCount,
        ]);
    }

    public function clearRolls(Request $request, Campaign $campaign)
    {
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only the DM can clear the campaign roll log.'], 403);
        }

        $deletedCount = $campaign->rolls()->delete();

        return response()->json([
            'message' => 'Campaign roll log cleared.',
            'deleted_count' => $deletedCount,
        ]);
    }

    public function destroy(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        if (! $campaign->isDmOrAdmin($request->user())) {
            return response()->json(['message' => 'Only DM can delete the campaign.'], 403);
        }

        $lifecycle->purgeCampaignMedia($campaign->id);
        Storage::disk('public')->deleteDirectory("session-media/{$campaign->id}");
        Storage::disk('public')->deleteDirectory("monsters/{$campaign->id}");

        $campaign->characterSheets()->update(['campaign_id' => null]);
        $campaign->delete();

        return response()->json(['message' => 'Campaign deleted successfully.']);
    }
}
