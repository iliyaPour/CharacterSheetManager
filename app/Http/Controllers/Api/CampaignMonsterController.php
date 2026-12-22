<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignCombatant;
use App\Models\CampaignMonster;
use App\Services\DamageTraitService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class CampaignMonsterController extends Controller
{
    private const ACTION_TYPES = ['action', 'reaction', 'bonus'];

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
        if (! $campaign->isMember($request->user())) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        return response()->json($campaign->monsters()->latest()->get());
    }

    public function store(Request $request, Campaign $campaign)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can create campaign monsters.'], 403);
        }

        $validated = $this->validateMonster($request);
        $monster = $campaign->monsters()->create($validated);

        return response()->json($monster, 201);
    }

    public function update(Request $request, Campaign $campaign, CampaignMonster $monster)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can update campaign monsters.'], 403);
        }

        abort_unless($monster->campaign_id === $campaign->id, 404);

        $validated = $this->validateMonster($request);
        $monster->update($validated);

        return response()->json($monster);
    }

    public function destroy(Request $request, Campaign $campaign, CampaignMonster $monster)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can delete campaign monsters.'], 403);
        }

        abort_unless($monster->campaign_id === $campaign->id, 404);

        if (! empty($monster->image_path)) {
            Storage::disk('public')->delete($monster->image_path);
        }

        $monster->delete();

        return response()->json(['message' => 'Campaign monster deleted.']);
    }

    public function uploadImage(Request $request, Campaign $campaign, CampaignMonster $monster)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can upload monster images.'], 403);
        }

        abort_unless($monster->campaign_id === $campaign->id, 404);

        $request->validate([
            'image' => ['required', 'file', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        if (! empty($monster->image_path)) {
            Storage::disk('public')->delete($monster->image_path);
        }

        $path = $request->file('image')->store("monsters/{$campaign->id}", 'public');
        $monster->update(['image_path' => $path]);
        $monster->refresh();

        $this->syncImageToActiveCombat($campaign, $monster);

        return response()->json([
            'monster' => $monster,
            'image_url' => $monster->image_url,
        ]);
    }

    public function deleteImage(Request $request, Campaign $campaign, CampaignMonster $monster)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can remove monster images.'], 403);
        }

        abort_unless($monster->campaign_id === $campaign->id, 404);

        if (! empty($monster->image_path)) {
            Storage::disk('public')->delete($monster->image_path);
        }

        $monster->update(['image_path' => null]);
        $monster->refresh();

        $this->syncImageToActiveCombat($campaign, $monster);

        return response()->json([
            'monster' => $monster,
            'image_url' => null,
        ]);
    }

    private function syncImageToActiveCombat(Campaign $campaign, CampaignMonster $monster): void
    {
        $activeCombat = CampaignCombat::where('campaign_id', $campaign->id)
            ->where('status', 'active')
            ->latest('id')
            ->first();

        if ($activeCombat) {
            CampaignCombatant::where('combat_id', $activeCombat->id)
                ->where('monster_id', $monster->id)
                ->update(['avatar_url' => $monster->image_url]);
        }
    }

    private function validateMonster(Request $request): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'name_fa' => ['nullable', 'string', 'max:255'],
            'hp_max' => ['required', 'integer', 'min:1', 'max:9999'],
            'ac' => ['required', 'integer', 'min:1', 'max:50'],
            'initiative_bonus' => ['nullable', 'integer', 'min:-20', 'max:30'],
            'is_boss' => ['sometimes', 'boolean'],
            'actions' => ['nullable', 'array', 'max:20'],
            'actions.*.name' => ['required', 'string', 'max:150'],
            'actions.*.name_fa' => ['nullable', 'string', 'max:150'],
            'actions.*.type' => ['required', Rule::in(self::ACTION_TYPES)],
            'actions.*.hit_bonus' => ['nullable', 'integer', 'min:-20', 'max:40'],
            'actions.*.roll_type' => ['nullable', Rule::in(['attack', 'save', 'damage', 'heal', 'utility'])],
            'actions.*.damage_dice' => ['nullable', 'string', 'max:60', 'regex:/^\s*(\d+\s*d\s*\d+|\d+)(\s*[+-]\s*\d+)?\s*$/i'],
            'actions.*.damage_type' => ['nullable', Rule::in(self::DAMAGE_TYPES)],
            'actions.*.save_ability' => ['nullable', Rule::in(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA', 'str', 'dex', 'con', 'int', 'wis', 'cha'])],
            'actions.*.save_dc' => ['nullable', 'integer', 'min:1', 'max:35'],
            'actions.*.save_half_on_success' => ['nullable', 'boolean'],
            'actions.*.description' => ['nullable', 'string', 'max:1000'],
            'resistances' => ['sometimes', 'nullable', 'array', 'max:25'],
            'resistances.*' => ['string', 'max:40'],
            'immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'immunities.*' => ['string', 'max:40'],
            'vulnerabilities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'vulnerabilities.*' => ['string', 'max:40'],
            'condition_immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'condition_immunities.*' => ['string', 'max:40'],
            'notes' => ['nullable', 'string', 'max:3000'],
        ]);

        $validated['initiative_bonus'] = (int) ($validated['initiative_bonus'] ?? 0);
        $validated['is_boss'] = (bool) ($validated['is_boss'] ?? false);
        $validated['resistances'] = DamageTraitService::normalizeDamageTraits($validated['resistances'] ?? []);
        $validated['immunities'] = DamageTraitService::normalizeDamageTraits($validated['immunities'] ?? []);
        $validated['vulnerabilities'] = DamageTraitService::normalizeDamageTraits($validated['vulnerabilities'] ?? []);
        $validated['condition_immunities'] = DamageTraitService::normalizeConditionImmunities($validated['condition_immunities'] ?? []);
        $validated['actions'] = array_values(array_map(function ($action) {
            $saveAbility = isset($action['save_ability']) && trim((string) $action['save_ability']) !== ''
                ? strtoupper(trim((string) $action['save_ability']))
                : null;
            $saveDc = array_key_exists('save_dc', $action) && $action['save_dc'] !== null && $action['save_dc'] !== ''
                ? (int) $action['save_dc']
                : null;
            $damageType = ! empty($action['damage_type']) ? $action['damage_type'] : null;
            $hasHit = array_key_exists('hit_bonus', $action) && $action['hit_bonus'] !== null && $action['hit_bonus'] !== '';
            $damageDice = isset($action['damage_dice']) && trim((string) $action['damage_dice']) !== ''
                ? trim((string) $action['damage_dice'])
                : null;

            $rollType = $action['roll_type'] ?? null;
            if (! in_array($rollType, ['attack', 'save', 'damage', 'heal', 'utility'], true)) {
                $rollType = $saveDc !== null
                    ? 'save'
                    : ($damageType === 'healing' ? 'heal' : ($hasHit ? 'attack' : ($damageDice ? 'damage' : 'utility')));
            }

            return [
                'name' => trim((string) ($action['name'] ?? '')),
                'name_fa' => isset($action['name_fa']) && trim((string) $action['name_fa']) !== ''
                    ? trim((string) $action['name_fa'])
                    : null,
                'type' => $action['type'] ?? 'action',
                'roll_type' => $rollType,
                'hit_bonus' => $hasHit ? (int) $action['hit_bonus'] : null,
                'damage_dice' => $damageDice,
                'damage_type' => $rollType === 'heal' ? 'healing' : $damageType,
                'save_ability' => $rollType === 'save' ? $saveAbility : null,
                'save_dc' => $rollType === 'save' ? $saveDc : null,
                'save_half_on_success' => $rollType === 'save' ? (bool) ($action['save_half_on_success'] ?? false) : false,
                'description' => isset($action['description']) && trim((string) $action['description']) !== ''
                    ? trim((string) $action['description'])
                    : null,
            ];
        }, $validated['actions'] ?? []));

        return $validated;
    }
}
