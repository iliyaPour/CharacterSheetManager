<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignCombatant;
use App\Models\CharacterSheet;
use App\Services\DamageTraitService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;

class CharacterSheetController extends Controller
{
    public function index(Request $request)
    {
        $sheets = $request->user()
            ->characterSheets()
            ->with('campaign:id,name,invite_code')
            ->latest()
            ->get();

        return response()->json($sheets);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'race' => ['nullable', 'string', 'max:100'],
            'class' => ['nullable', 'string', 'max:100'],
            'level' => ['nullable', 'integer', 'min:1', 'max:20'],
            'campaign_id' => ['nullable', 'exists:campaigns,id'],
            'data' => ['required', 'array'],
        ]);

        if (! empty($validated['campaign_id'])) {
            $user = $request->user();
            if (! $user->is_admin) {
                $isMember = $user->hostedCampaigns()->where('id', $validated['campaign_id'])->exists()
                    || $user->joinedCampaigns()->where('campaigns.id', $validated['campaign_id'])->exists();

                if (! $isMember) {
                    return response()->json(['message' => 'You are not part of this campaign.'], 403);
                }

                $campaign = Campaign::find($validated['campaign_id']);
                if ($campaign && $user->id !== $campaign->dm_id) {
                    $level = (int) ($validated['level'] ?? 1);
                    if ($level < $campaign->min_level || $level > $campaign->max_level) {
                        return response()->json([
                            'message' => "Character level for this campaign must be between {$campaign->min_level} and {$campaign->max_level}.",
                        ], 422);
                    }
                }
            }
        }

        $sheet = $request->user()->characterSheets()->create($validated);

        return response()->json($sheet->load('campaign:id,name,dm_id,lock_sheet_stats,min_level,max_level,combat_settings'), 201);
    }

    public function show(Request $request, CharacterSheet $sheet)
    {
        Gate::authorize('view', $sheet);

        $sheet->load(['user:id,name', 'campaign:id,name,dm_id,lock_sheet_stats,min_level,max_level,combat_settings']);

        return response()->json([
            'sheet' => $sheet,
            'can_edit' => $sheet->user_id === $request->user()->id || (bool) $request->user()->is_admin,
        ]);
    }

    public function update(Request $request, CharacterSheet $sheet)
    {
        Gate::authorize('update', $sheet);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'race' => ['nullable', 'string', 'max:100'],
            'class' => ['nullable', 'string', 'max:100'],
            'level' => ['nullable', 'integer', 'min:1', 'max:20'],
            'campaign_id' => ['nullable', 'exists:campaigns,id'],
            'data' => ['sometimes', 'required', 'array'],
        ]);

        $user = $request->user();

        if (! empty($validated['campaign_id']) && ! $user->is_admin) {
            $isMember = $user->hostedCampaigns()->where('id', $validated['campaign_id'])->exists()
                || $user->joinedCampaigns()->where('campaigns.id', $validated['campaign_id'])->exists();

            if (! $isMember) {
                return response()->json(['message' => 'You are not part of this campaign.'], 403);
            }
        }

        $existingCampaign = $sheet->campaign;
        if ($existingCampaign && $existingCampaign->lock_sheet_stats && ! $existingCampaign->isDmOrAdmin($user)) {
            if (array_key_exists('level', $validated)) {
                $validated['level'] = $sheet->level;
            }
            if (isset($validated['data']) && is_array($validated['data'])) {
                $existingStats = is_array($sheet->data) ? ($sheet->data['stats'] ?? null) : null;
                if (is_array($existingStats)) {
                    $validated['data']['stats'] = $existingStats;
                }
            }
        }

        $targetCampaignId = array_key_exists('campaign_id', $validated)
            ? $validated['campaign_id']
            : $sheet->campaign_id;

        if (! empty($targetCampaignId) && ! $user->is_admin) {
            $targetCampaign = Campaign::find($targetCampaignId);
            if ($targetCampaign && $user->id !== $targetCampaign->dm_id) {
                $effectiveLevel = (int) ($validated['level'] ?? $sheet->level ?? 1);
                if ($effectiveLevel < $targetCampaign->min_level || $effectiveLevel > $targetCampaign->max_level) {
                    return response()->json([
                        'message' => "Character level for this campaign must be between {$targetCampaign->min_level} and {$targetCampaign->max_level}.",
                    ], 422);
                }
            }
        }

        $sheet->update($validated);

        // Sync sheet HP / Max HP / AC to active combatant row(s) in the campaign
        if (! empty($sheet->campaign_id)) {
            $activeCombat = CampaignCombat::where('campaign_id', $sheet->campaign_id)
                ->where('status', 'active')
                ->latest('id')
                ->first();

            if ($activeCombat) {
                $sheetData = is_array($sheet->data) ? $sheet->data : [];
                $hpMax = max(1, (int) data_get($sheetData, 'hp.max', 10));
                $hpCurrent = max(0, min($hpMax, (int) data_get($sheetData, 'hp.current', $hpMax)));
                $ac = (int) data_get($sheetData, 'ac', 10);
                $rawCover = (string) data_get($sheetData, 'active_cover', 'none');
                $cover = in_array($rawCover, ['none', 'half', 'three-quarters', 'full'], true) ? $rawCover : 'none';
                $traits = DamageTraitService::extractSheetTraits($sheet);

                CampaignCombatant::where('combat_id', $activeCombat->id)
                    ->where('character_sheet_id', $sheet->id)
                    ->update([
                        'hp_max' => $hpMax,
                        'hp_current' => $hpCurrent,
                        'ac' => $ac,
                        'active_cover' => $cover,
                        'resistances' => $traits['resistances'],
                        'immunities' => $traits['immunities'],
                        'vulnerabilities' => $traits['vulnerabilities'],
                        'condition_immunities' => $traits['condition_immunities'],
                    ]);
            }
        }

        return response()->json($sheet->load('campaign:id,name,dm_id,lock_sheet_stats,min_level,max_level,combat_settings'));
    }

    public function destroy(CharacterSheet $sheet)
    {
        Gate::authorize('delete', $sheet);

        if (! empty($sheet->avatar_path)) {
            Storage::disk('public')->delete($sheet->avatar_path);
        }

        $sheet->delete();

        return response()->json(['message' => 'Character sheet deleted.']);
    }

    public function uploadAvatar(Request $request, CharacterSheet $sheet)
    {
        $user = $request->user();
        $isOwner = $sheet->user_id === $user->id;
        $isCampaignDm = $sheet->campaign_id !== null
            && $sheet->campaign
            && $sheet->campaign->dm_id === $user->id;

        if (! $user->is_admin && ! $isOwner && ! $isCampaignDm) {
            return response()->json(['message' => 'You are not authorized to update this portrait.'], 403);
        }

        $request->validate([
            'avatar' => ['required', 'file', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        if (! empty($sheet->avatar_path)) {
            Storage::disk('public')->delete($sheet->avatar_path);
        }

        $path = $request->file('avatar')->store('avatars', 'public');
        $sheet->update(['avatar_path' => $path]);
        $sheet->refresh();

        $this->syncAvatarToActiveCombat($sheet);

        return response()->json([
            'sheet' => $sheet,
            'avatar_url' => $sheet->avatar_url,
        ]);
    }

    public function deleteAvatar(Request $request, CharacterSheet $sheet)
    {
        $user = $request->user();
        $isOwner = $sheet->user_id === $user->id;
        $isCampaignDm = $sheet->campaign_id !== null
            && $sheet->campaign
            && $sheet->campaign->dm_id === $user->id;

        if (! $user->is_admin && ! $isOwner && ! $isCampaignDm) {
            return response()->json(['message' => 'You are not authorized to remove this portrait.'], 403);
        }

        if (! empty($sheet->avatar_path)) {
            Storage::disk('public')->delete($sheet->avatar_path);
        }

        $sheet->update(['avatar_path' => null]);
        $sheet->refresh();

        $this->syncAvatarToActiveCombat($sheet);

        return response()->json([
            'sheet' => $sheet,
            'avatar_url' => null,
        ]);
    }

    private function syncAvatarToActiveCombat(CharacterSheet $sheet): void
    {
        if (empty($sheet->campaign_id)) {
            return;
        }

        $activeCombat = CampaignCombat::where('campaign_id', $sheet->campaign_id)
            ->where('status', 'active')
            ->latest('id')
            ->first();

        if ($activeCombat) {
            CampaignCombatant::where('combat_id', $activeCombat->id)
                ->where('character_sheet_id', $sheet->id)
                ->update(['avatar_url' => $sheet->avatar_url]);
        }
    }
}