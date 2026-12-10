<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignItem;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CampaignItemController extends Controller
{
    private const ITEM_TYPES = ['weapon', 'armor', 'consumable', 'wondrous'];

    private const ATTACK_STATS = ['str', 'dex', 'finesse', 'spell', 'none'];

    private const DAMAGE_TYPES = [
        'slashing',
        'piercing',
        'bludgeoning',
        'fire',
        'radiant',
        'necrotic',
        'force',
        'lightning',
        'cold',
        'poison',
        'psychic',
        'thunder',
        'acid',
        'healing',
    ];

    public function index(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        $isMember = $campaign->dm_id === $user->id
            || $campaign->players()->where('user_id', $user->id)->exists();

        if (! $isMember) {
            return response()->json(['message' => 'you are not a member of this campaign.'], 403);
        }

        return response()->json($campaign->items()->latest()->get());
    }

    public function store(Request $request, Campaign $campaign)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can create campaign items.'], 403);
        }

        $validated = $this->validateItem($request);

        $item = $campaign->items()->create($validated);

        return response()->json($item, 201);
    }

    public function update(Request $request, Campaign $campaign, CampaignItem $item)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can update campaign items.'], 403);
        }

        abort_unless($item->campaign_id === $campaign->id, 404);

        $validated = $this->validateItem($request);

        $item->update($validated);

        return response()->json($item);
    }

    public function destroy(Request $request, Campaign $campaign, CampaignItem $item)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can delete campaign items.'], 403);
        }

        abort_unless($item->campaign_id === $campaign->id, 404);

        $item->delete();

        return response()->json(['message' => 'Campaign item deleted.']);
    }

    private function validateItem(Request $request): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'name_fa' => ['nullable', 'string', 'max:255'],
            'type' => ['required', Rule::in(self::ITEM_TYPES)],
            'damage_dice' => ['nullable', 'string', 'max:50', 'regex:/^\d+d\d+(\s*[+-]\s*\d+)?$/i'],
            'damage_type' => ['nullable', Rule::in(self::DAMAGE_TYPES)],
            'attack_stat' => ['required', Rule::in(self::ATTACK_STATS)],
            'magic_bonus' => ['nullable', 'integer', 'min:-5', 'max:10'],
            'ac_bonus' => ['nullable', 'integer', 'min:-5', 'max:15'],
            'properties' => ['nullable', 'array'],
            'properties.*' => ['string', 'max:60'],
            'description' => ['nullable', 'string', 'max:2000'],
            'description_fa' => ['nullable', 'string', 'max:2000'],
        ]);

        $validated['magic_bonus'] = $validated['magic_bonus'] ?? 0;
        $validated['ac_bonus'] = $validated['ac_bonus'] ?? 0;
        $validated['properties'] = array_values($validated['properties'] ?? []);

        return $validated;
    }
}
