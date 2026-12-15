<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use Illuminate\Http\Request;

class CampaignRollController extends Controller
{
    private const FEED_LIMIT = 40;

    private const MAX_STORED_ROLLS = 50;

    public function index(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $query = $campaign->rolls()
            ->with('user:id,name')
            ->latest('id');

        if ($campaign->dm_id !== $user->id) {
            $query->where(function ($subQuery) use ($user) {
                $subQuery->where('is_private', false)
                    ->orWhere('user_id', $user->id);
            });
        }

        return response()->json($query->limit(self::FEED_LIMIT)->get());
    }

    public function store(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $validated = $request->validate([
            'character_name' => ['nullable', 'string', 'max:120'],
            'roll_label' => ['required', 'string', 'max:150'],
            'formula' => ['required', 'string', 'max:150'],
            'total' => ['required', 'integer', 'min:-999', 'max:9999'],
            'is_crit' => ['sometimes', 'boolean'],
            'is_fumble' => ['sometimes', 'boolean'],
            'is_private' => ['sometimes', 'boolean'],
        ]);

        $fallbackName = $campaign->dm_id === $user->id ? 'DM' : $user->name;

        $roll = $campaign->rolls()->create([
            'user_id' => $user->id,
            'character_name' => trim((string) ($validated['character_name'] ?? '')) ?: $fallbackName,
            'roll_label' => trim($validated['roll_label']),
            'formula' => trim($validated['formula']),
            'total' => (int) $validated['total'],
            'is_crit' => (bool) ($validated['is_crit'] ?? false),
            'is_fumble' => (bool) ($validated['is_fumble'] ?? false),
            'is_private' => (bool) ($validated['is_private'] ?? false),
        ]);

        // Keep DB lightweight by pruning rows beyond the latest 50 rolls per campaign
        $cutoffId = $campaign->rolls()
            ->orderByDesc('id')
            ->skip(self::MAX_STORED_ROLLS)
            ->value('id');

        if ($cutoffId !== null) {
            $campaign->rolls()->where('id', '<=', $cutoffId)->delete();
        }

        return response()->json($roll->load('user:id,name'), 201);
    }
}
