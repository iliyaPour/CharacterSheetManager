<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignCombatant;
use App\Models\CampaignMonster;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class CampaignCombatController extends Controller
{
    public function show(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combatSettings = $campaign->combat_settings;
        $isDm = $campaign->dm_id === $user->id;

        if (! ($combatSettings['enabled'] ?? true)) {
            return response()->json([
                'combat' => null,
                'combatants' => [],
                'active_combatant_id' => null,
                'combat_settings' => $combatSettings,
                'is_dm' => $isDm,
            ]);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();

        return response()->json($this->buildPayload($campaign, $combat, $user));
    }

    public function start(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can start a combat encounter.'], 403);
        }

        $combatSettings = $campaign->combat_settings;
        if (! ($combatSettings['enabled'] ?? true)) {
            return response()->json(['message' => 'Combat mode is currently disabled for this campaign.'], 422);
        }

        if ($campaign->combats()->where('status', 'active')->exists()) {
            return response()->json(['message' => 'A combat encounter is already active in this campaign.'], 422);
        }

        $validated = $request->validate([
            'auto_roll' => ['sometimes', 'boolean'],
            'monsters' => ['nullable', 'array', 'max:30'],
            'monsters.*.monster_id' => ['nullable', 'integer'],
            'monsters.*.count' => ['nullable', 'integer', 'min:1', 'max:20'],
            'monsters.*.is_hidden' => ['sometimes', 'boolean'],
            'monsters.*.name' => ['nullable', 'string', 'max:255'],
            'monsters.*.hp_max' => ['nullable', 'integer', 'min:1', 'max:9999'],
            'monsters.*.ac' => ['nullable', 'integer', 'min:1', 'max:50'],
            'monsters.*.initiative_bonus' => ['nullable', 'integer', 'min:-20', 'max:30'],
            'monsters.*.is_boss' => ['sometimes', 'boolean'],
            'monsters.*.initiative' => ['nullable', 'integer', 'min:-20', 'max:50'],
            'monsters.*.notes' => ['nullable', 'string', 'max:2000'],
            'player_initiatives' => ['nullable', 'array'],
        ]);

        $autoRoll = array_key_exists('auto_roll', $validated)
            ? (bool) $validated['auto_roll']
            : (($combatSettings['initiative_mode'] ?? 'manual') === 'auto');

        $playerInitiatives = $validated['player_initiatives'] ?? [];

        $combat = DB::transaction(function () use ($campaign, $validated, $autoRoll, $playerInitiatives) {
            $combat = $campaign->combats()->create([
                'status' => 'active',
                'round' => 1,
                'current_turn_index' => 0,
                'pending_action' => null,
                'reroll_allowed' => false,
            ]);

            // Add all campaign character sheets
            $sheets = $campaign->characterSheets()->get();
            foreach ($sheets as $sheet) {
                $data = is_array($sheet->data) ? $sheet->data : [];
                $dex = (int) data_get($data, 'stats.dex', 10);
                $dexMod = (int) floor(($dex - 10) / 2);
                $hpCurrent = max(0, (int) data_get($data, 'hp.current', 10));
                $hpMax = max(1, (int) data_get($data, 'hp.max', 10));
                $ac = (int) data_get($data, 'ac', 10);

                $initiative = $autoRoll
                    ? (random_int(1, 20) + $dexMod)
                    : (int) ($playerInitiatives[$sheet->id] ?? 0);

                $combat->combatants()->create([
                    'character_sheet_id' => $sheet->id,
                    'monster_id' => null,
                    'name' => $sheet->name,
                    'is_monster' => false,
                    'is_boss' => false,
                    'initiative' => $initiative,
                    'hp_current' => $hpCurrent,
                    'hp_max' => $hpMax,
                    'ac' => $ac,
                    'actions' => null,
                    'avatar_url' => $sheet->avatar_url,
                    'is_hidden' => false,
                ]);
            }

            // Add selected bestiary monsters & inline enemies
            foreach ($validated['monsters'] ?? [] as $entry) {
                $count = max(1, min(20, (int) ($entry['count'] ?? 1)));
                $isHidden = (bool) ($entry['is_hidden'] ?? false);

                if (! empty($entry['monster_id'])) {
                    $monster = CampaignMonster::where('campaign_id', $campaign->id)
                        ->findOrFail($entry['monster_id']);

                    $baseName = $monster->name;
                    $hpMax = max(1, (int) $monster->hp_max);
                    $ac = (int) $monster->ac;
                    $initBonus = (int) $monster->initiative_bonus;
                    $isBoss = (bool) $monster->is_boss;
                    $actions = is_array($monster->actions) ? $monster->actions : [];
                    $notes = $monster->notes;
                    $avatarUrl = $monster->image_url;
                    $monsterId = $monster->id;
                } elseif (! empty($entry['name'])) {
                    $baseName = trim((string) $entry['name']);
                    $hpMax = max(1, (int) ($entry['hp_max'] ?? 10));
                    $ac = (int) ($entry['ac'] ?? 10);
                    $initBonus = (int) ($entry['initiative_bonus'] ?? 0);
                    $isBoss = (bool) ($entry['is_boss'] ?? false);
                    $actions = [];
                    $notes = isset($entry['notes']) ? trim((string) $entry['notes']) : null;
                    $avatarUrl = null;
                    $monsterId = null;
                } else {
                    continue;
                }

                for ($i = 1; $i <= $count; $i++) {
                    $displayName = $count > 1 ? "{$baseName} #{$i}" : $baseName;
                    $initiative = $autoRoll
                        ? (random_int(1, 20) + $initBonus)
                        : (array_key_exists('initiative', $entry) && $entry['initiative'] !== null
                            ? (int) $entry['initiative']
                            : $initBonus);

                    $combat->combatants()->create([
                        'character_sheet_id' => null,
                        'monster_id' => $monsterId,
                        'name' => $displayName,
                        'is_monster' => true,
                        'is_boss' => $isBoss,
                        'initiative' => $initiative,
                        'hp_current' => $hpMax,
                        'hp_max' => $hpMax,
                        'ac' => $ac,
                        'actions' => $actions,
                        'notes' => $notes,
                        'avatar_url' => $avatarUrl,
                        'is_hidden' => $isHidden,
                    ]);
                }
            }

            return $combat->fresh();
        });

        return response()->json($this->buildPayload($campaign, $combat, $user), 201);
    }

    public function nextTurn(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can advance combat turns.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $this->advanceCombatCursor($combat);

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function draftAction(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $activeCombatant = $this->resolveActiveCombatant($combat);
        if (! $this->canControlActiveTurn($user, $campaign, $activeCombatant)) {
            return response()->json(['message' => 'It is not your active combat turn.'], 403);
        }

        $validated = $request->validate([
            'actor_name' => ['nullable', 'string', 'max:120'],
            'target_id' => ['nullable', 'integer'],
            'target_name' => ['nullable', 'string', 'max:120'],
            'action_name' => ['required_without:status', 'string', 'max:150'],
            'roll_type' => ['required_without:status', Rule::in(['attack', 'save', 'heal', 'utility', 'damage'])],
            'attack_total' => ['nullable', 'integer', 'min:-50', 'max:999'],
            'damage_total' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'damage_type' => ['nullable', 'string', 'max:60'],
            'formula' => ['nullable', 'string', 'max:180'],
            'is_crit' => ['sometimes', 'boolean'],
            'is_fumble' => ['sometimes', 'boolean'],
            'action_type' => ['sometimes', 'nullable', Rule::in(['action', 'bonus', 'reaction'])],
            'status' => ['sometimes', Rule::in(['draft', 'reroll_requested'])],
        ]);

        $requestedStatus = $validated['status'] ?? 'draft';
        $existingPending = is_array($combat->pending_action) ? $combat->pending_action : null;

        // Player requesting DM approval for a reroll on existing draft
        if ($requestedStatus === 'reroll_requested') {
            if (! $existingPending) {
                return response()->json(['message' => 'No pending action to reroll.'], 422);
            }

            $existingPending['status'] = 'reroll_requested';
            $combat->pending_action = $existingPending;
            $combat->save();

            return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
        }

        // Anti-cheat lock: block overwriting an existing draft unless DM approved reroll
        if ($existingPending !== null) {
            if (! $combat->reroll_allowed) {
                $actorLabel = trim((string) ($validated['actor_name'] ?? '')) ?: ($activeCombatant?->name ?? $user->name);
                $attemptedAction = trim((string) ($validated['action_name'] ?? $existingPending['action_name'] ?? 'Action'));
                $this->recordCampaignRoll(
                    $campaign,
                    $user,
                    $actorLabel,
                    "[Flagged] Unauthorized reroll attempt: {$attemptedAction}",
                    'LOCKED',
                    0
                );

                return response()->json([
                    'message' => 'Action roll is already locked. Request DM approval to reroll.',
                ], 403);
            }

            // Consume single-use DM reroll approval
            $combat->reroll_allowed = false;
        }

        $targetId = $validated['target_id'] ?? null;
        $targetName = isset($validated['target_name']) && trim((string) $validated['target_name']) !== ''
            ? trim((string) $validated['target_name'])
            : null;

        if ($targetId !== null) {
            $targetCombatant = $combat->combatants()->find($targetId);
            if ($targetCombatant) {
                $targetName = $targetCombatant->name;
            } else {
                $targetId = null;
            }
        }

        $actorName = trim((string) ($validated['actor_name'] ?? '')) ?: ($activeCombatant?->name ?? $user->name);

        $combat->pending_action = [
            'actor_name' => $actorName,
            'target_id' => $targetId,
            'target_name' => $targetName,
            'action_name' => trim((string) $validated['action_name']),
            'roll_type' => $validated['roll_type'],
            'attack_total' => array_key_exists('attack_total', $validated) && $validated['attack_total'] !== null
                ? (int) $validated['attack_total']
                : null,
            'damage_total' => array_key_exists('damage_total', $validated) && $validated['damage_total'] !== null
                ? max(0, (int) $validated['damage_total'])
                : 0,
            'damage_type' => ! empty($validated['damage_type']) ? trim((string) $validated['damage_type']) : null,
            'formula' => ! empty($validated['formula']) ? trim((string) $validated['formula']) : null,
            'is_crit' => (bool) ($validated['is_crit'] ?? false),
            'is_fumble' => (bool) ($validated['is_fumble'] ?? false),
            'status' => 'draft',
        ];

        $combat->save();

        // Auto-mark matching turn action economy flag on the acting combatant
        if ($activeCombatant) {
            $economyType = $validated['action_type'] ?? 'action';
            $economyColumn = match ($economyType) {
                'bonus' => 'bonus_used',
                'reaction' => 'reaction_used',
                default => 'action_used',
            };
            $activeCombatant->update([$economyColumn => true]);
        }

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function allowReroll(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can approve a reroll.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $combat->reroll_allowed = true;
        if (is_array($combat->pending_action)) {
            $pending = $combat->pending_action;
            $pending['status'] = 'draft';
            $combat->pending_action = $pending;
        }
        $combat->save();

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function endTurn(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $activeCombatant = $this->resolveActiveCombatant($combat);
        if (! $this->canControlActiveTurn($user, $campaign, $activeCombatant)) {
            return response()->json(['message' => 'It is not your active combat turn.'], 403);
        }

        DB::transaction(function () use ($campaign, $combat, $user, $activeCombatant) {
            $pending = is_array($combat->pending_action) ? $combat->pending_action : null;

            if ($pending) {
                $amount = max(0, (int) ($pending['damage_total'] ?? 0));
                $isHeal = ($pending['roll_type'] ?? '') === 'heal';
                $targetName = $pending['target_name'] ?? null;

                if (! empty($pending['target_id'])) {
                    /** @var CampaignCombatant|null $target */
                    $target = $combat->combatants()->with('characterSheet')->find($pending['target_id']);
                    if ($target) {
                        $targetName = $target->name;
                        $nextHp = $isHeal
                            ? min($target->hp_max, $target->hp_current + $amount)
                            : max(0, $target->hp_current - $amount);

                        $target->update(['hp_current' => $nextHp]);

                        if ($target->characterSheet) {
                            $this->syncSheetHp($target->characterSheet, $nextHp, $target->hp_max);
                        }
                    }
                }

                $actorName = $pending['actor_name'] ?? ($activeCombatant?->name ?? $user->name);
                $actionName = $pending['action_name'] ?? 'Action';
                $label = $targetName ? "{$actionName} → {$targetName}" : $actionName;
                $formula = $pending['formula'] ?? (
                    isset($pending['attack_total'])
                        ? "Hit {$pending['attack_total']} | Dmg {$amount}"
                        : "Dmg {$amount}"
                );
                $total = $amount > 0 ? $amount : (int) ($pending['attack_total'] ?? 0);

                $this->recordCampaignRoll(
                    $campaign,
                    $user,
                    $actorName,
                    $label,
                    $formula,
                    $total,
                    (bool) ($pending['is_crit'] ?? false),
                    (bool) ($pending['is_fumble'] ?? false)
                );
            }

            $this->advanceCombatCursor($combat);
        });

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function skipTurn(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $activeCombatant = $this->resolveActiveCombatant($combat);
        if (! $this->canControlActiveTurn($user, $campaign, $activeCombatant)) {
            return response()->json(['message' => 'It is not your active combat turn.'], 403);
        }

        $this->advanceCombatCursor($combat);

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function applyDamage(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can apply combat damage.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $validated = $request->validate([
            'target_combatant_id' => ['required', 'integer'],
            'damage' => ['required', 'integer', 'min:0', 'max:9999'],
            'attack_name' => ['nullable', 'string', 'max:150'],
        ]);

        /** @var CampaignCombatant|null $target */
        $target = $combat->combatants()
            ->with('characterSheet')
            ->find($validated['target_combatant_id']);

        if (! $target) {
            return response()->json(['message' => 'Target combatant not found in this combat.'], 404);
        }

        DB::transaction(function () use ($target, $validated) {
            $nextHp = max(0, $target->hp_current - (int) $validated['damage']);
            $target->update(['hp_current' => $nextHp]);

            if ($target->characterSheet) {
                $this->syncSheetHp($target->characterSheet, $nextHp, $target->hp_max);
            }
        });

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function storeCombatant(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can add combatants to combat.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $validated = $request->validate([
            'monster_id' => ['nullable', 'integer'],
            'count' => ['nullable', 'integer', 'min:1', 'max:20'],
            'auto_roll' => ['sometimes', 'boolean'],
            'name' => ['required_without:monster_id', 'nullable', 'string', 'max:255'],
            'hp_max' => ['nullable', 'integer', 'min:1', 'max:9999'],
            'ac' => ['nullable', 'integer', 'min:1', 'max:50'],
            'initiative_bonus' => ['nullable', 'integer', 'min:-20', 'max:30'],
            'initiative' => ['nullable', 'integer', 'min:-20', 'max:50'],
            'is_boss' => ['sometimes', 'boolean'],
            'is_hidden' => ['sometimes', 'boolean'],
            'notes' => ['nullable', 'string', 'max:2000'],
            'actions' => ['nullable', 'array', 'max:20'],
            'actions.*.name' => ['required_with:actions', 'string', 'max:150'],
            'actions.*.name_fa' => ['nullable', 'string', 'max:150'],
            'actions.*.type' => ['nullable', Rule::in(['action', 'reaction', 'bonus'])],
            'actions.*.hit_bonus' => ['nullable', 'integer', 'min:-20', 'max:40'],
            'actions.*.damage_dice' => ['nullable', 'string', 'max:60'],
            'actions.*.damage_type' => ['nullable', 'string', 'max:60'],
            'actions.*.description' => ['nullable', 'string', 'max:1000'],
        ]);

        $autoRoll = array_key_exists('auto_roll', $validated)
            ? (bool) $validated['auto_roll']
            : (($campaign->combat_settings['initiative_mode'] ?? 'manual') === 'auto');

        $activeId = $this->resolveActiveCombatant($combat)?->id;

        DB::transaction(function () use ($campaign, $combat, $validated, $autoRoll, $activeId) {
            $count = max(1, min(20, (int) ($validated['count'] ?? 1)));
            $isHidden = (bool) ($validated['is_hidden'] ?? false);

            if (! empty($validated['monster_id'])) {
                $monster = CampaignMonster::where('campaign_id', $campaign->id)
                    ->findOrFail($validated['monster_id']);

                $baseName = $monster->name;
                $hpMax = max(1, (int) $monster->hp_max);
                $ac = (int) $monster->ac;
                $initBonus = (int) $monster->initiative_bonus;
                $isBoss = (bool) $monster->is_boss;
                $actions = is_array($monster->actions) ? $monster->actions : [];
                $notes = $monster->notes;
                $avatarUrl = $monster->image_url;
                $monsterId = $monster->id;
            } else {
                $baseName = trim((string) $validated['name']);
                $hpMax = max(1, (int) ($validated['hp_max'] ?? 10));
                $ac = (int) ($validated['ac'] ?? 10);
                $initBonus = (int) ($validated['initiative_bonus'] ?? 0);
                $isBoss = (bool) ($validated['is_boss'] ?? false);
                $actions = is_array($validated['actions'] ?? null) ? array_values($validated['actions']) : [];
                $notes = isset($validated['notes']) ? trim((string) $validated['notes']) : null;
                $avatarUrl = null;
                $monsterId = null;
            }

            for ($i = 1; $i <= $count; $i++) {
                $displayName = $count > 1 ? "{$baseName} #{$i}" : $baseName;
                $initiative = array_key_exists('initiative', $validated) && $validated['initiative'] !== null
                    ? (int) $validated['initiative']
                    : ($autoRoll ? (random_int(1, 20) + $initBonus) : $initBonus);

                $combat->combatants()->create([
                    'character_sheet_id' => null,
                    'monster_id' => $monsterId,
                    'name' => $displayName,
                    'is_monster' => true,
                    'is_boss' => $isBoss,
                    'initiative' => $initiative,
                    'hp_current' => $hpMax,
                    'hp_max' => $hpMax,
                    'ac' => $ac,
                    'actions' => $actions,
                    'notes' => $notes,
                    'avatar_url' => $avatarUrl,
                    'is_hidden' => $isHidden,
                ]);
            }

            if ($activeId !== null) {
                $this->preserveActiveTurnIndex($combat, $activeId);
            }
        });

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user), 201);
    }

    public function updateCombatant(Request $request, Campaign $campaign, CampaignCombatant $combatant)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can edit combatants in combat.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        abort_unless((int) $combatant->combat_id === (int) $combat->id, 404);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'notes' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'ac' => ['sometimes', 'required', 'integer', 'min:1', 'max:50'],
            'hp_max' => ['sometimes', 'required', 'integer', 'min:1', 'max:9999'],
            'hp_current' => ['sometimes', 'required', 'integer', 'min:0', 'max:9999'],
            'hp_delta' => ['sometimes', 'required', 'integer', 'min:-9999', 'max:9999'],
            'initiative' => ['sometimes', 'required', 'integer', 'min:-20', 'max:50'],
            'is_boss' => ['sometimes', 'required', 'boolean'],
            'is_hidden' => ['sometimes', 'required', 'boolean'],
            'actions' => ['sometimes', 'nullable', 'array', 'max:20'],
            'actions.*.name' => ['required_with:actions', 'string', 'max:150'],
            'actions.*.name_fa' => ['nullable', 'string', 'max:150'],
            'actions.*.type' => ['nullable', Rule::in(['action', 'reaction', 'bonus'])],
            'actions.*.hit_bonus' => ['nullable', 'integer', 'min:-20', 'max:40'],
            'actions.*.damage_dice' => ['nullable', 'string', 'max:60'],
            'actions.*.damage_type' => ['nullable', 'string', 'max:60'],
            'actions.*.description' => ['nullable', 'string', 'max:1000'],
        ]);

        $activeId = $this->resolveActiveCombatant($combat)?->id;

        DB::transaction(function () use ($combat, $combatant, $validated, $activeId) {
            $combatant->loadMissing('characterSheet');
            $nextMax = array_key_exists('hp_max', $validated)
                ? max(1, (int) $validated['hp_max'])
                : max(1, (int) $combatant->hp_max);

            $updates = [];

            foreach (['name', 'notes', 'ac', 'initiative', 'is_boss', 'is_hidden'] as $field) {
                if (array_key_exists($field, $validated)) {
                    $updates[$field] = $validated[$field];
                }
            }

            if (array_key_exists('actions', $validated)) {
                $updates['actions'] = is_array($validated['actions'])
                    ? array_values($validated['actions'])
                    : [];
            }

            $hpChanged = false;
            $nextCurrent = (int) $combatant->hp_current;

            if (array_key_exists('hp_max', $validated)) {
                $updates['hp_max'] = $nextMax;
                $hpChanged = true;
            }

            if (array_key_exists('hp_current', $validated)) {
                $nextCurrent = max(0, min($nextMax, (int) $validated['hp_current']));
                $updates['hp_current'] = $nextCurrent;
                $hpChanged = true;
            } elseif (array_key_exists('hp_delta', $validated)) {
                $nextCurrent = max(0, min($nextMax, (int) $combatant->hp_current + (int) $validated['hp_delta']));
                $updates['hp_current'] = $nextCurrent;
                $hpChanged = true;
            } elseif (array_key_exists('hp_max', $validated) && $nextCurrent > $nextMax) {
                $nextCurrent = $nextMax;
                $updates['hp_current'] = $nextCurrent;
                $hpChanged = true;
            }

            if (! empty($updates)) {
                $combatant->update($updates);
            }

            if ($hpChanged && $combatant->characterSheet) {
                $this->syncSheetHp(
                    $combatant->characterSheet,
                    $nextCurrent,
                    $nextMax,
                    array_key_exists('hp_max', $validated) ? $nextMax : null
                );
            }

            if (array_key_exists('initiative', $validated) && $activeId !== null) {
                $this->preserveActiveTurnIndex($combat, $activeId);
            }
        });

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function updateEconomy(Request $request, Campaign $campaign, CampaignCombatant $combatant)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        abort_unless((int) $combatant->combat_id === (int) $combat->id, 404);

        $combatant->loadMissing('characterSheet:id,user_id');
        $isDm = $campaign->dm_id === $user->id;
        $isOwner = $combatant->characterSheet && (int) $combatant->characterSheet->user_id === (int) $user->id;

        if (! $isDm && ! $isOwner) {
            return response()->json(['message' => 'Only the DM or combatant owner can toggle turn economy.'], 403);
        }

        $validated = $request->validate([
            'action_used' => ['sometimes', 'boolean'],
            'bonus_used' => ['sometimes', 'boolean'],
            'reaction_used' => ['sometimes', 'boolean'],
            'movement_used' => ['sometimes', 'boolean'],
        ]);

        if (! empty($validated)) {
            $combatant->update($validated);
        }

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function destroyCombatant(Request $request, Campaign $campaign, CampaignCombatant $combatant)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can remove combatants from combat.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        abort_unless((int) $combatant->combat_id === (int) $combat->id, 404);

        $activeId = $this->resolveActiveCombatant($combat)?->id;
        $removingActive = $activeId !== null && (int) $activeId === (int) $combatant->id;

        DB::transaction(function () use ($combat, $combatant, $activeId, $removingActive) {
            $combatant->delete();

            $remaining = $combat->combatants()->count();
            if ($remaining <= 0) {
                $combat->current_turn_index = 0;
                $combat->pending_action = null;
                $combat->reroll_allowed = false;
                $combat->save();

                return;
            }

            if ($removingActive) {
                $combat->current_turn_index = min($combat->current_turn_index, $remaining - 1);
                $combat->pending_action = null;
                $combat->reroll_allowed = false;
                $combat->save();
            } elseif ($activeId !== null) {
                $this->preserveActiveTurnIndex($combat, $activeId);
            }
        });

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function end(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can end a combat encounter.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        DB::transaction(function () use ($combat) {
            $combat->combatants()->delete();
            $combat->update([
                'status' => 'ended',
                'pending_action' => null,
                'reroll_allowed' => false,
            ]);
        });

        return response()->json(['message' => 'Combat encounter ended.']);
    }

    private function buildPayload(Campaign $campaign, ?CampaignCombat $combat, User $user): array
    {
        $combatSettings = $campaign->combat_settings;
        $isDm = $campaign->dm_id === $user->id;

        if (! $combat) {
            return [
                'combat' => null,
                'combatants' => [],
                'active_combatant_id' => null,
                'combat_settings' => $combatSettings,
                'is_dm' => $isDm,
            ];
        }

        $allSorted = $combat->combatants()
            ->with(['characterSheet:id,user_id', 'monster:id,name_fa'])
            ->orderByDesc('initiative')
            ->orderBy('is_monster')
            ->orderBy('id')
            ->get();

        $activeCombatant = null;
        if ($allSorted->isNotEmpty()) {
            $safeIndex = min($combat->current_turn_index, $allSorted->count() - 1);
            $activeCombatant = $allSorted->values()->get($safeIndex);
        }

        $hpVisibility = $combatSettings['monster_hp_visibility'] ?? 'status';
        $playerHpVisibility = $combatSettings['player_hp_visibility'] ?? 'exact';

        $visibleList = $allSorted
            ->filter(fn (CampaignCombatant $c) => $isDm || ! $c->is_hidden)
            ->values()
            ->map(function (CampaignCombatant $c) use ($isDm, $user, $campaign, $hpVisibility, $playerHpVisibility) {
                $healthStatus = $this->resolveHealthStatus($c->hp_current, $c->hp_max);
                $isOwner = $c->characterSheet && $c->characterSheet->user_id === $user->id;

                $payload = [
                    'id' => $c->id,
                    'combat_id' => $c->combat_id,
                    'character_sheet_id' => $c->character_sheet_id,
                    'owner_user_id' => $c->characterSheet?->user_id,
                    'monster_id' => $c->monster_id,
                    'name' => $c->name,
                    'name_fa' => $c->monster?->name_fa,
                    'is_monster' => $c->is_monster,
                    'is_boss' => $c->is_boss,
                    'initiative' => $c->initiative,
                    'is_hidden' => $c->is_hidden,
                    'action_used' => (bool) $c->action_used,
                    'bonus_used' => (bool) $c->bonus_used,
                    'reaction_used' => (bool) $c->reaction_used,
                    'movement_used' => (bool) $c->movement_used,
                    'health_status' => $healthStatus,
                    'hp_current' => $c->hp_current,
                    'hp_max' => $c->hp_max,
                    'ac' => $c->ac,
                    'actions' => $isDm ? ($c->actions ?? []) : [],
                    'notes' => $isDm ? $c->notes : null,
                    'avatar_url' => $c->avatar_url,
                ];

                if (! $isDm) {
                    if ($c->is_monster) {
                        $payload['ac'] = null;
                        if ($hpVisibility === 'hidden') {
                            $payload['hp_current'] = null;
                            $payload['hp_max'] = null;
                            $payload['health_status'] = 'hidden';
                        } elseif ($hpVisibility === 'status') {
                            $payload['hp_current'] = null;
                            $payload['hp_max'] = null;
                        }
                    } elseif (! $isOwner) {
                        if ($playerHpVisibility === 'hidden') {
                            $payload['hp_current'] = null;
                            $payload['hp_max'] = null;
                            $payload['health_status'] = 'hidden';
                        } elseif ($playerHpVisibility === 'status') {
                            $payload['hp_current'] = null;
                            $payload['hp_max'] = null;
                        }

                        if (! $campaign->players_can_view_sheets) {
                            $payload['ac'] = null;
                        }
                    }
                }

                return $payload;
            })
            ->all();

        return [
            'combat' => $combat,
            'combatants' => $visibleList,
            'active_combatant_id' => $activeCombatant?->id,
            'combat_settings' => $combatSettings,
            'is_dm' => $isDm,
        ];
    }

    private function resolveHealthStatus(int $current, int $max): string
    {
        $safeMax = max(1, $max);
        if ($current <= 0) {
            return 'unconscious';
        }
        $pct = ($current / $safeMax) * 100;
        if ($pct <= 25) {
            return 'critical';
        }
        if ($pct <= 50) {
            return 'bloodied';
        }

        return 'healthy';
    }

    private function resolveActiveCombatant(CampaignCombat $combat): ?CampaignCombatant
    {
        $allSorted = $combat->combatants()
            ->with('characterSheet:id,user_id')
            ->orderByDesc('initiative')
            ->orderBy('is_monster')
            ->orderBy('id')
            ->get()
            ->values();

        if ($allSorted->isEmpty()) {
            return null;
        }

        $safeIndex = min($combat->current_turn_index, $allSorted->count() - 1);

        return $allSorted->get($safeIndex);
    }

    private function canControlActiveTurn(User $user, Campaign $campaign, ?CampaignCombatant $activeCombatant): bool
    {
        if ($campaign->dm_id === $user->id) {
            return true;
        }

        return $activeCombatant !== null
            && $activeCombatant->characterSheet !== null
            && $activeCombatant->characterSheet->user_id === $user->id;
    }

    private function advanceCombatCursor(CampaignCombat $combat): void
    {
        $count = $combat->combatants()->count();
        if ($count > 0) {
            $nextIndex = $combat->current_turn_index + 1;
            if ($nextIndex >= $count) {
                $combat->current_turn_index = 0;
                $combat->round = $combat->round + 1;
            } else {
                $combat->current_turn_index = $nextIndex;
            }
        } else {
            $combat->current_turn_index = 0;
        }

        $combat->pending_action = null;
        $combat->reroll_allowed = false;
        $combat->save();

        // Reset all 4 turn economy flags (including Reaction) for the newly active combatant
        $nextActive = $this->resolveActiveCombatant($combat);
        if ($nextActive) {
            $nextActive->update([
                'action_used' => false,
                'bonus_used' => false,
                'reaction_used' => false,
                'movement_used' => false,
            ]);
        }
    }

    private function preserveActiveTurnIndex(CampaignCombat $combat, int $activeCombatantId): void
    {
        $allSorted = $combat->combatants()
            ->orderByDesc('initiative')
            ->orderBy('is_monster')
            ->orderBy('id')
            ->pluck('id')
            ->values();

        $idx = $allSorted->search(fn ($id) => (int) $id === $activeCombatantId);
        if ($idx !== false) {
            $combat->current_turn_index = (int) $idx;
            $combat->save();
        }
    }

    private function syncSheetHp($sheet, int $nextHp, int $fallbackMax, ?int $explicitMax = null): void
    {
        $data = is_array($sheet->data) ? $sheet->data : [];
        if (! isset($data['hp']) || ! is_array($data['hp'])) {
            $data['hp'] = ['current' => $nextHp, 'max' => max(1, $explicitMax ?? $fallbackMax)];
        } else {
            $data['hp']['current'] = $nextHp;
            if ($explicitMax !== null) {
                $data['hp']['max'] = max(1, $explicitMax);
            }
        }
        $sheet->data = $data;
        $sheet->save();
    }

    private function recordCampaignRoll(
        Campaign $campaign,
        User $user,
        string $actorName,
        string $rollLabel,
        string $formula,
        int $total,
        bool $isCrit = false,
        bool $isFumble = false
    ): void {
        $campaign->rolls()->create([
            'user_id' => $user->id,
            'character_name' => $actorName,
            'roll_label' => mb_substr($rollLabel, 0, 150),
            'formula' => mb_substr($formula, 0, 150),
            'total' => $total,
            'is_crit' => $isCrit,
            'is_fumble' => $isFumble,
            'is_private' => false,
        ]);

        $cutoffId = $campaign->rolls()
            ->orderByDesc('id')
            ->skip(50)
            ->value('id');

        if ($cutoffId !== null) {
            $campaign->rolls()->where('id', '<=', $cutoffId)->delete();
        }
    }
}
