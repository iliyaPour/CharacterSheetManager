<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignCombatant;
use App\Models\CampaignMonster;
use App\Models\CharacterSheet;
use App\Models\User;
use App\Services\DamageTraitService;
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

        $validated = $request->validate(array_merge([
            'auto_roll' => ['sometimes', 'boolean'],
            'monsters' => ['nullable', 'array', 'max:30'],
            'monsters.*.monster_id' => ['nullable', 'integer'],
            'monsters.*.count' => ['nullable', 'integer', 'min:1', 'max:20'],
            'monsters.*.is_hidden' => ['sometimes', 'boolean'],
            'monsters.*.save_to_bestiary' => ['sometimes', 'boolean'],
            'monsters.*.role' => ['sometimes', Rule::in(['monster', 'ally'])],
            'monsters.*.owner_sheet_id' => ['nullable', 'integer'],
            'monsters.*.follow_owner_turn' => ['sometimes', 'boolean'],
            'monsters.*.skip_turn' => ['sometimes', 'boolean'],
            'monsters.*.name' => ['nullable', 'string', 'max:255'],
            'monsters.*.hp_max' => ['nullable', 'integer', 'min:1', 'max:9999'],
            'monsters.*.ac' => ['nullable', 'integer', 'min:1', 'max:50'],
            'monsters.*.initiative_bonus' => ['nullable', 'integer', 'min:-20', 'max:30'],
            'monsters.*.is_boss' => ['sometimes', 'boolean'],
            'monsters.*.initiative' => ['nullable', 'integer', 'min:-20', 'max:50'],
            'monsters.*.notes' => ['nullable', 'string', 'max:2000'],
            'monsters.*.resistances' => ['sometimes', 'nullable', 'array', 'max:25'],
            'monsters.*.resistances.*' => ['string', 'max:40'],
            'monsters.*.immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'monsters.*.immunities.*' => ['string', 'max:40'],
            'monsters.*.vulnerabilities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'monsters.*.vulnerabilities.*' => ['string', 'max:40'],
            'monsters.*.condition_immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'monsters.*.condition_immunities.*' => ['string', 'max:40'],
            'player_initiatives' => ['nullable', 'array'],
        ], $this->monsterActionRules('monsters.*.actions')));

        $autoRoll = array_key_exists('auto_roll', $validated)
            ? (bool) $validated['auto_roll']
            : (($combatSettings['initiative_mode'] ?? 'manual') === 'auto');

        $playerInitiatives = $validated['player_initiatives'] ?? [];
        $createdMonsters = [];

        $combat = DB::transaction(function () use ($campaign, $validated, $autoRoll, $playerInitiatives, &$createdMonsters) {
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
                $rawCover = (string) data_get($data, 'active_cover', 'none');
                $activeCover = in_array($rawCover, ['none', 'half', 'three-quarters', 'full'], true) ? $rawCover : 'none';

                $initiative = $autoRoll
                    ? (random_int(1, 20) + $dexMod)
                    : (int) ($playerInitiatives[$sheet->id] ?? 0);

                $traits = DamageTraitService::extractSheetTraits($sheet);

                $combat->combatants()->create([
                    'character_sheet_id' => $sheet->id,
                    'monster_id' => null,
                    'role' => 'player',
                    'owner_sheet_id' => null,
                    'name' => $sheet->name,
                    'is_monster' => false,
                    'is_boss' => false,
                    'initiative' => $initiative,
                    'hp_current' => $hpCurrent,
                    'hp_max' => $hpMax,
                    'ac' => $ac,
                    'actions' => null,
                    'resistances' => $traits['resistances'],
                    'immunities' => $traits['immunities'],
                    'vulnerabilities' => $traits['vulnerabilities'],
                    'condition_immunities' => $traits['condition_immunities'],
                    'avatar_url' => $sheet->avatar_url,
                    'is_hidden' => false,
                    'follow_owner_turn' => false,
                    'skip_turn' => false,
                    'active_cover' => $activeCover,
                ]);
            }

            // Add selected bestiary monsters & inline enemies
            foreach ($validated['monsters'] ?? [] as $entry) {
                $count = max(1, min(20, (int) ($entry['count'] ?? 1)));
                $isHidden = (bool) ($entry['is_hidden'] ?? false);
                $hasActionOverride = array_key_exists('actions', $entry) && is_array($entry['actions']);

                if (! empty($entry['monster_id'])) {
                    $monster = CampaignMonster::where('campaign_id', $campaign->id)
                        ->findOrFail($entry['monster_id']);

                    $baseName = $monster->name;
                    $hpMax = max(1, (int) $monster->hp_max);
                    $ac = (int) $monster->ac;
                    $initBonus = (int) $monster->initiative_bonus;
                    $isBoss = (bool) $monster->is_boss;
                    $actions = $hasActionOverride
                        ? $this->normalizeMonsterActions($entry['actions'])
                        : (is_array($monster->actions) ? $this->normalizeMonsterActions($monster->actions) : []);
                    $resistances = array_key_exists('resistances', $entry) && is_array($entry['resistances'])
                        ? DamageTraitService::normalizeDamageTraits($entry['resistances'])
                        : DamageTraitService::normalizeDamageTraits($monster->resistances ?? []);
                    $immunities = array_key_exists('immunities', $entry) && is_array($entry['immunities'])
                        ? DamageTraitService::normalizeDamageTraits($entry['immunities'])
                        : DamageTraitService::normalizeDamageTraits($monster->immunities ?? []);
                    $vulnerabilities = array_key_exists('vulnerabilities', $entry) && is_array($entry['vulnerabilities'])
                        ? DamageTraitService::normalizeDamageTraits($entry['vulnerabilities'])
                        : DamageTraitService::normalizeDamageTraits($monster->vulnerabilities ?? []);
                    $conditionImmunities = array_key_exists('condition_immunities', $entry) && is_array($entry['condition_immunities'])
                        ? DamageTraitService::normalizeConditionImmunities($entry['condition_immunities'])
                        : DamageTraitService::normalizeConditionImmunities($monster->condition_immunities ?? []);
                    $notes = $monster->notes;
                    $avatarUrl = $monster->image_url;
                    $monsterId = $monster->id;
                } elseif (! empty($entry['name'])) {
                    $baseName = trim((string) $entry['name']);
                    $hpMax = max(1, (int) ($entry['hp_max'] ?? 10));
                    $ac = (int) ($entry['ac'] ?? 10);
                    $initBonus = (int) ($entry['initiative_bonus'] ?? 0);
                    $isBoss = (bool) ($entry['is_boss'] ?? false);
                    $actions = $hasActionOverride ? $this->normalizeMonsterActions($entry['actions']) : [];
                    $resistances = DamageTraitService::normalizeDamageTraits($entry['resistances'] ?? []);
                    $immunities = DamageTraitService::normalizeDamageTraits($entry['immunities'] ?? []);
                    $vulnerabilities = DamageTraitService::normalizeDamageTraits($entry['vulnerabilities'] ?? []);
                    $conditionImmunities = DamageTraitService::normalizeConditionImmunities($entry['condition_immunities'] ?? []);
                    $notes = isset($entry['notes']) ? trim((string) $entry['notes']) : null;
                    $avatarUrl = null;
                    $monsterId = null;

                    if (! empty($entry['save_to_bestiary'])) {
                        $savedMonster = $campaign->monsters()->create([
                            'name' => $baseName,
                            'hp_max' => $hpMax,
                            'ac' => $ac,
                            'initiative_bonus' => $initBonus,
                            'is_boss' => $isBoss,
                            'actions' => $this->deepCloneArray($actions),
                            'resistances' => $resistances,
                            'immunities' => $immunities,
                            'vulnerabilities' => $vulnerabilities,
                            'condition_immunities' => $conditionImmunities,
                            'notes' => $notes,
                        ]);
                        $monsterId = $savedMonster->id;
                        $createdMonsters[] = $savedMonster;
                    }
                } else {
                    continue;
                }

                $entryRole = ($entry['role'] ?? 'monster') === 'ally' ? 'ally' : 'monster';
                $entryIsMonster = $entryRole !== 'ally';
                $entryOwnerSheetId = $entryRole === 'ally' && ! empty($entry['owner_sheet_id'])
                    ? (int) $entry['owner_sheet_id']
                    : null;
                $entryFollowOwner = $entryRole === 'ally' && ! empty($entry['follow_owner_turn']);
                $entrySkipTurn = (bool) ($entry['skip_turn'] ?? false);

                $ownerInitiative = null;
                if ($entryFollowOwner && $entryOwnerSheetId !== null) {
                    $ownerRow = $combat->combatants()->where('character_sheet_id', $entryOwnerSheetId)->first();
                    if ($ownerRow) {
                        $ownerInitiative = (int) $ownerRow->initiative;
                    }
                }

                for ($i = 1; $i <= $count; $i++) {
                    $displayName = $count > 1 ? "{$baseName} #{$i}" : $baseName;
                    $initiative = $ownerInitiative !== null
                        ? $ownerInitiative
                        : ($autoRoll
                            ? (random_int(1, 20) + $initBonus)
                            : (array_key_exists('initiative', $entry) && $entry['initiative'] !== null
                                ? (int) $entry['initiative']
                                : $initBonus));

                    $combat->combatants()->create([
                        'character_sheet_id' => null,
                        'monster_id' => $monsterId,
                        'role' => $entryRole,
                        'owner_sheet_id' => $entryOwnerSheetId,
                        'name' => $displayName,
                        'is_monster' => $entryIsMonster,
                        'is_boss' => $entryIsMonster ? $isBoss : false,
                        'initiative' => $initiative,
                        'hp_current' => $hpMax,
                        'hp_max' => $hpMax,
                        'ac' => $ac,
                        'actions' => $this->deepCloneArray($actions),
                        'resistances' => $resistances,
                        'immunities' => $immunities,
                        'vulnerabilities' => $vulnerabilities,
                        'condition_immunities' => $conditionImmunities,
                        'notes' => $notes,
                        'avatar_url' => $avatarUrl,
                        'is_hidden' => $isHidden,
                        'follow_owner_turn' => $entryFollowOwner,
                        'skip_turn' => $entrySkipTurn,
                    ]);
                }
            }

            return $combat->fresh();
        });

        $payload = $this->buildPayload($campaign, $combat, $user);
        $payload['created_monsters'] = $createdMonsters;

        return response()->json($payload, 201);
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
            'attack_natural_d20' => ['nullable', 'integer', 'min:1', 'max:20'],
            'attack_bonus' => ['nullable', 'integer', 'min:-50', 'max:100'],
            'attack_total' => ['nullable', 'integer', 'min:-50', 'max:999'],
            'damage_total' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'crit_damage_total' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'damage_components' => ['sometimes', 'nullable', 'array', 'max:12'],
            'damage_components.*.damage_total' => ['required_with:damage_components', 'integer', 'min:0', 'max:9999'],
            'damage_components.*.crit_damage_total' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'damage_components.*.damage_type' => ['nullable', 'string', 'max:60'],
            'damage_components.*.is_magical' => ['sometimes', 'boolean'],
            'damage_components.*.is_silvered' => ['sometimes', 'boolean'],
            'damage_components.*.label' => ['nullable', 'string', 'max:100'],
            'damage_dice' => ['nullable', 'string', 'max:60'],
            'damage_type' => ['nullable', 'string', 'max:60'],
            'advantage_state' => ['sometimes', 'nullable', Rule::in(['normal', 'advantage', 'disadvantage'])],
            'save_ability' => ['nullable', 'string', 'max:10'],
            'save_dc' => ['nullable', 'integer', 'min:1', 'max:50'],
            'save_half_on_success' => ['sometimes', 'boolean'],
            'ignore_cover' => ['sometimes', 'boolean'],
            'is_magical' => ['sometimes', 'boolean'],
            'is_silvered' => ['sometimes', 'boolean'],
            'ignore_resistances' => ['sometimes', 'nullable', 'array', 'max:20'],
            'ignore_resistances.*' => ['string', 'max:40'],
            'formula' => ['nullable', 'string', 'max:240'],
            'is_crit' => ['sometimes', 'boolean'],
            'is_fumble' => ['sometimes', 'boolean'],
            'is_weapon_attack' => ['sometimes', 'boolean'],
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

        $attacksMax = $this->computeAttacksPerAction($activeCombatant?->characterSheet);
        $economyType = $validated['action_type'] ?? 'action';
        $isWeaponAttack = $economyType === 'action'
            && ($validated['roll_type'] ?? '') === 'attack'
            && (bool) ($validated['is_weapon_attack'] ?? true);

        $existingWasWeaponAttack = is_array($existingPending) && (
            array_key_exists('is_weapon_attack', $existingPending)
                ? (bool) $existingPending['is_weapon_attack']
                : (($existingPending['action_type'] ?? 'action') === 'action' && ($existingPending['roll_type'] ?? '') === 'attack')
        );
        $existingAttacksUsed = is_array($existingPending)
            ? (int) ($existingPending['attacks_used_this_turn'] ?? ($existingWasWeaponAttack ? 1 : 0))
            : 0;

        $isReroll = $existingPending !== null && (bool) $combat->reroll_allowed;
        $canChainExtraAttack = $existingPending !== null
            && ! $isReroll
            && $isWeaponAttack
            && $existingWasWeaponAttack
            && $existingAttacksUsed > 0
            && $existingAttacksUsed < $attacksMax;

        // Anti-cheat lock: block overwriting an existing draft unless DM approved reroll or Extra Attack remains
        if ($existingPending !== null && ! $isReroll && ! $canChainExtraAttack) {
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
        if ($isReroll) {
            $combat->reroll_allowed = false;
        }

        $targetId = $validated['target_id'] ?? null;
        $targetCombatant = null;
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

        $isDm = $campaign->dm_id === $user->id;
        $resolution = $this->resolveDraftAction($campaign, $targetCombatant, $validated, $isDm);
        if (isset($resolution['blocked_message'])) {
            return response()->json([
                'message' => $resolution['blocked_message'],
                'error_code' => 'FULL_COVER_BLOCKED',
            ], 422);
        }

        $actorName = trim((string) ($validated['actor_name'] ?? '')) ?: ($activeCombatant?->name ?? $user->name);

        if ($canChainExtraAttack) {
            $nextAttacksUsed = $existingAttacksUsed + 1;
        } elseif ($isReroll) {
            $nextAttacksUsed = $isWeaponAttack ? max(1, $existingAttacksUsed) : $existingAttacksUsed;
        } elseif ($isWeaponAttack) {
            $nextAttacksUsed = 1;
        } else {
            $nextAttacksUsed = 0;
        }

        $newDraft = array_merge([
            'actor_name' => $actorName,
            'target_id' => $targetId,
            'target_name' => $targetName,
            'action_name' => trim((string) $validated['action_name']),
            'roll_type' => $validated['roll_type'],
            'action_type' => $economyType,
            'is_weapon_attack' => $isWeaponAttack,
            'advantage_state' => $validated['advantage_state'] ?? 'normal',
            'attack_natural_d20' => isset($validated['attack_natural_d20']) ? (int) $validated['attack_natural_d20'] : null,
            'attack_bonus' => isset($validated['attack_bonus']) ? (int) $validated['attack_bonus'] : null,
            'attack_total' => array_key_exists('attack_total', $validated) && $validated['attack_total'] !== null
                ? (int) $validated['attack_total']
                : null,
            'damage_total' => (int) ($resolution['resolved_damage'] ?? 0),
            'damage_type' => ! empty($validated['damage_type']) ? trim((string) $validated['damage_type']) : null,
            'formula' => ! empty($validated['formula']) ? trim((string) $validated['formula']) : null,
            'status' => 'draft',
            'attacks_used_this_turn' => $nextAttacksUsed,
            'attacks_max_this_turn' => $attacksMax,
        ], $resolution);

        $attackLog = [];
        if ($isWeaponAttack) {
            $entry = $this->extractAttackLogEntry($newDraft);
            if ($canChainExtraAttack) {
                $existingLog = is_array($existingPending['attack_log'] ?? null) && count($existingPending['attack_log']) > 0
                    ? $existingPending['attack_log']
                    : [$this->extractAttackLogEntry($existingPending)];
                $existingLog[] = $entry;
                $attackLog = array_values($existingLog);
            } elseif ($isReroll && is_array($existingPending['attack_log'] ?? null) && count($existingPending['attack_log']) > 0) {
                $existingLog = array_values($existingPending['attack_log']);
                $existingLog[count($existingLog) - 1] = $entry;
                $attackLog = $existingLog;
            } else {
                $attackLog = [$entry];
            }
        }
        $newDraft['attack_log'] = $attackLog;

        $combat->pending_action = $newDraft;
        $combat->save();

        // Auto-mark matching turn action economy flag on the acting combatant
        if ($activeCombatant) {
            if ($economyType === 'bonus') {
                $activeCombatant->update(['bonus_used' => true]);
            } elseif ($economyType === 'reaction') {
                $activeCombatant->update(['reaction_used' => true]);
            } elseif (! $isWeaponAttack || $nextAttacksUsed >= $attacksMax) {
                $activeCombatant->update(['action_used' => true]);
            }
        }

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function resolveSave(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat || ! is_array($combat->pending_action)) {
            return response()->json(['message' => 'No pending save action found.'], 404);
        }

        $pending = $combat->pending_action;
        if (($pending['roll_type'] ?? '') !== 'save') {
            return response()->json(['message' => 'The pending action is not a saving throw.'], 422);
        }

        $target = ! empty($pending['target_id'])
            ? $combat->combatants()->with('characterSheet:id,user_id')->find($pending['target_id'])
            : null;

        $isDm = $campaign->dm_id === $user->id;
        $isTargetOwner = $target && $target->characterSheet && (int) $target->characterSheet->user_id === (int) $user->id;
        if (! $isDm && ! $isTargetOwner) {
            return response()->json(['message' => 'Only the DM or targeted player can resolve this saving throw.'], 403);
        }

        $validated = $request->validate([
            'save_outcome' => ['nullable', Rule::in(['fail', 'half', 'zero'])],
            'save_natural_d20' => ['nullable', 'integer', 'min:1', 'max:20'],
            'save_total' => ['nullable', 'integer', 'min:-50', 'max:100'],
        ]);

        $saveDc = (int) ($pending['save_dc'] ?? 10);
        $halfOnSuccess = (bool) ($pending['save_half_on_success'] ?? false);
        $baseDamage = max(0, (int) ($pending['base_damage'] ?? $pending['damage_total'] ?? 0));
        $multiplier = (float) ($pending['damage_multiplier'] ?? 1);

        if (! empty($validated['save_outcome'])) {
            $saveOutcome = $validated['save_outcome'];
        } elseif (array_key_exists('save_total', $validated) && $validated['save_total'] !== null) {
            $saved = (int) $validated['save_total'] >= $saveDc;
            $saveOutcome = $saved ? ($halfOnSuccess ? 'half' : 'zero') : 'fail';
        } else {
            return response()->json(['message' => 'Provide save_outcome or save_total.'], 422);
        }

        $afterSave = match ($saveOutcome) {
            'half' => (int) floor($baseDamage / 2),
            'zero' => 0,
            default => $baseDamage,
        };
        $resolvedDamage = (int) max(0, floor($afterSave * $multiplier));

        $pending['save_result'] = $saveOutcome;
        $pending['save_natural_d20'] = isset($validated['save_natural_d20']) ? (int) $validated['save_natural_d20'] : null;
        $pending['save_total'] = isset($validated['save_total']) ? (int) $validated['save_total'] : null;
        $pending['outcome'] = $saveOutcome === 'fail' ? 'save_fail' : ($saveOutcome === 'half' ? 'save_half' : 'save_zero');
        $pending['resolved_damage'] = $resolvedDamage;
        $pending['damage_total'] = $resolvedDamage;

        $combat->pending_action = $pending;
        $combat->save();

        return response()->json($this->buildPayload($campaign, $combat->fresh(), $user));
    }

    public function updatePendingModifier(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        if ($campaign->dm_id !== $user->id) {
            return response()->json(['message' => 'Only the DM can modify pending damage multipliers or override hits.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat || ! is_array($combat->pending_action)) {
            return response()->json(['message' => 'No pending action found.'], 404);
        }

        $validated = $request->validate([
            'damage_multiplier' => ['sometimes', 'required', 'numeric', Rule::in([0, 0.5, 1, 2])],
            'override_outcome' => ['sometimes', 'nullable', Rule::in(['hit', 'miss', 'crit'])],
        ]);

        $pending = $combat->pending_action;

        if (array_key_exists('damage_multiplier', $validated)) {
            $pending['damage_multiplier'] = (float) $validated['damage_multiplier'];
        }

        if (! empty($validated['override_outcome'])) {
            $override = $validated['override_outcome'];
            $pending['outcome'] = $override;
            $pending['is_crit'] = $override === 'crit';
            $pending['is_fumble'] = false;

            if ($override === 'crit' && isset($pending['crit_damage_total'])) {
                $pending['base_damage'] = max(0, (int) $pending['crit_damage_total']);
            } elseif ($override === 'hit' && isset($pending['normal_damage_total'])) {
                $pending['base_damage'] = max(0, (int) $pending['normal_damage_total']);
            }
        }

        $outcome = (string) ($pending['outcome'] ?? '');
        $multiplier = (float) ($pending['damage_multiplier'] ?? 1);
        $base = max(0, (int) ($pending['base_damage'] ?? 0));

        if (in_array($outcome, ['miss', 'fumble_miss', 'save_zero'], true)) {
            $resolved = 0;
        } elseif ($outcome === 'save_half') {
            $resolved = (int) max(0, floor(floor($base / 2) * $multiplier));
        } else {
            $resolved = (int) max(0, floor($base * $multiplier));
        }

        $pending['resolved_damage'] = $resolved;
        $pending['damage_total'] = $resolved;

        if (is_array($pending['attack_log'] ?? null) && count($pending['attack_log']) > 0) {
            $log = array_values($pending['attack_log']);
            $lastIdx = count($log) - 1;
            $log[$lastIdx]['outcome'] = $pending['outcome'] ?? ($log[$lastIdx]['outcome'] ?? null);
            $log[$lastIdx]['is_crit'] = (bool) ($pending['is_crit'] ?? false);
            $log[$lastIdx]['is_fumble'] = (bool) ($pending['is_fumble'] ?? false);
            $log[$lastIdx]['resolved_damage'] = $resolved;
            $log[$lastIdx]['damage_total'] = $resolved;
            $pending['attack_log'] = $log;
        }

        $combat->pending_action = $pending;
        $combat->save();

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

        $concentrationCheck = null;

        DB::transaction(function () use ($campaign, $combat, $user, $activeCombatant, &$concentrationCheck) {
            $pending = is_array($combat->pending_action) ? $combat->pending_action : null;

            if ($pending) {
                $attackEntries = is_array($pending['attack_log'] ?? null) && count($pending['attack_log']) > 0
                    ? array_values($pending['attack_log'])
                    : [$pending];
                $totalEntries = count($attackEntries);
                $actorName = $pending['actor_name'] ?? ($activeCombatant?->name ?? $user->name);

                foreach ($attackEntries as $idx => $entry) {
                    $outcome = (string) ($entry['outcome'] ?? '');
                    $isMiss = in_array($outcome, ['miss', 'fumble_miss', 'save_zero'], true);
                    $rawAmount = array_key_exists('resolved_damage', $entry)
                        ? max(0, (int) $entry['resolved_damage'])
                        : max(0, (int) ($entry['damage_total'] ?? 0));
                    $amount = $isMiss ? 0 : $rawAmount;
                    $isHeal = ($entry['roll_type'] ?? $pending['roll_type'] ?? '') === 'heal';
                    $targetName = $entry['target_name'] ?? null;

                    if (! empty($entry['target_id'])) {
                        /** @var CampaignCombatant|null $target */
                        $target = $combat->combatants()->with('characterSheet')->find($entry['target_id']);
                        if ($target) {
                            $targetName = $target->name;
                            if (! $isMiss) {
                                $nextHp = $isHeal
                                    ? min($target->hp_max, $target->hp_current + $amount)
                                    : max(0, $target->hp_current - $amount);

                                $target->update(['hp_current' => $nextHp]);

                                if ($target->characterSheet) {
                                    $this->syncSheetHp($target->characterSheet, $nextHp, $target->hp_max);

                                    // Flag Concentration Save check if concentrating player took > 0 damage
                                    if (! $isHeal && $amount > 0) {
                                        $sheetData = is_array($target->characterSheet->data) ? $target->characterSheet->data : [];
                                        if (! empty($sheetData['concentration_spell'])) {
                                            $dc = max(10, (int) floor($amount / 2));
                                            if ($concentrationCheck === null || $dc > $concentrationCheck['dc']) {
                                                $concentrationCheck = [
                                                    'target_combatant_id' => $target->id,
                                                    'character_sheet_id' => $target->character_sheet_id,
                                                    'damage_taken' => $amount,
                                                    'dc' => $dc,
                                                ];
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }

                    $actionName = $entry['action_name'] ?? ($pending['action_name'] ?? 'Action');
                    $suffix = $totalEntries > 1 ? ' (' . ($idx + 1) . "/{$totalEntries})" : '';
                    $label = $targetName ? "{$actionName}{$suffix} → {$targetName}" : "{$actionName}{$suffix}";
                    $dmgType = ! empty($entry['damage_type']) ? " {$entry['damage_type']}" : '';
                    $traitTag = match ($entry['trait_applied'] ?? null) {
                        'immune' => ' (IMMUNE)',
                        'resist' => ' (RESISTED ×½)',
                        'vulnerable' => ' (VULNERABLE ×2)',
                        'resist_and_vuln' => ' (RESIST+VULN ×1)',
                        default => ! empty($entry['ignored_resistance']) ? ' (RESIST IGNORED)' : '',
                    };

                    $formula = match ($outcome) {
                        'crit' => "CRIT! Nat 20 → {$amount}{$dmgType}{$traitTag}",
                        'fumble_miss' => 'MISS! Nat 1 (Auto-Miss)',
                        'miss' => isset($entry['attack_total']) ? "MISS! {$entry['attack_total']} vs AC" : 'MISS!',
                        'hit' => isset($entry['attack_total']) ? "HIT! {$entry['attack_total']} vs AC → {$amount}{$dmgType}{$traitTag}" : "HIT! → {$amount}{$dmgType}{$traitTag}",
                        'save_half' => strtoupper((string) ($entry['save_ability'] ?? $pending['save_ability'] ?? 'SAVE')) . ' DC ' . ($entry['save_dc'] ?? $pending['save_dc'] ?? '') . " — Saved (Half: {$amount}{$dmgType}{$traitTag})",
                        'save_zero' => strtoupper((string) ($entry['save_ability'] ?? $pending['save_ability'] ?? 'SAVE')) . ' DC ' . ($entry['save_dc'] ?? $pending['save_dc'] ?? '') . ' — Saved (0 DMG)',
                        'save_fail' => strtoupper((string) ($entry['save_ability'] ?? $pending['save_ability'] ?? 'SAVE')) . ' DC ' . ($entry['save_dc'] ?? $pending['save_dc'] ?? '') . " — Failed ({$amount}{$dmgType}{$traitTag})",
                        'heal' => "HEAL → +{$amount} HP",
                        default => $entry['formula'] ?? (
                            isset($entry['attack_total'])
                                ? "Hit {$entry['attack_total']} | Dmg {$amount}{$traitTag}"
                                : "Dmg {$amount}{$traitTag}"
                        ),
                    };

                    $total = $isMiss ? 0 : ($amount > 0 ? $amount : (int) ($entry['attack_total'] ?? 0));

                    $this->recordCampaignRoll(
                        $campaign,
                        $user,
                        $actorName,
                        $label,
                        $formula,
                        $total,
                        (bool) ($entry['is_crit'] ?? false),
                        (bool) ($entry['is_fumble'] ?? false)
                    );
                }
            }

            $this->advanceCombatCursor($combat);
        });

        $payload = $this->buildPayload($campaign, $combat->fresh(), $user);
        if ($concentrationCheck !== null) {
            $payload['concentration_check'] = $concentrationCheck;
        }

        return response()->json($payload);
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
        $isDm = $campaign->dm_id === $user->id;

        if (! $campaign->isMember($user)) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        $validated = $request->validate(array_merge([
            'monster_id' => ['nullable', 'integer'],
            'role' => ['sometimes', Rule::in(['monster', 'ally'])],
            'owner_sheet_id' => ['nullable', 'integer'],
            'follow_owner_turn' => ['sometimes', 'boolean'],
            'skip_turn' => ['sometimes', 'boolean'],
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
            'resistances' => ['sometimes', 'nullable', 'array', 'max:25'],
            'resistances.*' => ['string', 'max:40'],
            'immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'immunities.*' => ['string', 'max:40'],
            'vulnerabilities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'vulnerabilities.*' => ['string', 'max:40'],
            'condition_immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'condition_immunities.*' => ['string', 'max:40'],
        ], $this->monsterActionRules('actions')));

        $role = ($validated['role'] ?? 'monster') === 'ally' ? 'ally' : 'monster';
        $ownerSheetId = ! empty($validated['owner_sheet_id']) ? (int) $validated['owner_sheet_id'] : null;

        if (! $isDm) {
            if ($role !== 'ally' || $ownerSheetId === null) {
                return response()->json(['message' => 'Players may only add ally summons linked to their own character sheet.'], 403);
            }
            $ownsSheet = $campaign->characterSheets()
                ->where('id', $ownerSheetId)
                ->where('user_id', $user->id)
                ->exists();
            if (! $ownsSheet) {
                return response()->json(['message' => 'You can only attach summons to your own character sheet.'], 403);
            }
        } elseif ($ownerSheetId !== null) {
            $sheetInCampaign = $campaign->characterSheets()->where('id', $ownerSheetId)->exists();
            if (! $sheetInCampaign) {
                $ownerSheetId = null;
            }
        }

        $autoRoll = array_key_exists('auto_roll', $validated)
            ? (bool) $validated['auto_roll']
            : (($campaign->combat_settings['initiative_mode'] ?? 'manual') === 'auto');

        $activeId = $this->resolveActiveCombatant($combat)?->id;

        DB::transaction(function () use ($campaign, $combat, $validated, $autoRoll, $activeId, $role, $ownerSheetId) {
            $count = max(1, min(20, (int) ($validated['count'] ?? 1)));
            $isHidden = (bool) ($validated['is_hidden'] ?? false);
            $isMonster = $role !== 'ally';
            $followOwner = $role === 'ally' && ! empty($validated['follow_owner_turn']);
            $skipTurn = (bool) ($validated['skip_turn'] ?? false);

            $ownerInitiative = null;
            if ($followOwner && $ownerSheetId !== null) {
                $ownerRow = $combat->combatants()->where('character_sheet_id', $ownerSheetId)->first();
                if ($ownerRow) {
                    $ownerInitiative = (int) $ownerRow->initiative;
                }
            }

            if (! empty($validated['monster_id'])) {
                $monster = CampaignMonster::where('campaign_id', $campaign->id)
                    ->findOrFail($validated['monster_id']);

                $baseName = $monster->name;
                $hpMax = max(1, (int) $monster->hp_max);
                $ac = (int) $monster->ac;
                $initBonus = (int) $monster->initiative_bonus;
                $isBoss = $isMonster ? (bool) $monster->is_boss : false;
                $actions = is_array($monster->actions) ? $monster->actions : [];
                $resistances = DamageTraitService::normalizeDamageTraits($monster->resistances ?? []);
                $immunities = DamageTraitService::normalizeDamageTraits($monster->immunities ?? []);
                $vulnerabilities = DamageTraitService::normalizeDamageTraits($monster->vulnerabilities ?? []);
                $conditionImmunities = DamageTraitService::normalizeConditionImmunities($monster->condition_immunities ?? []);
                $notes = $monster->notes;
                $avatarUrl = $monster->image_url;
                $monsterId = $monster->id;
            } else {
                $baseName = trim((string) $validated['name']);
                $hpMax = max(1, (int) ($validated['hp_max'] ?? 10));
                $ac = (int) ($validated['ac'] ?? 10);
                $initBonus = (int) ($validated['initiative_bonus'] ?? 0);
                $isBoss = $isMonster ? (bool) ($validated['is_boss'] ?? false) : false;
                $actions = is_array($validated['actions'] ?? null)
                    ? $this->normalizeMonsterActions($validated['actions'])
                    : [];
                $resistances = DamageTraitService::normalizeDamageTraits($validated['resistances'] ?? []);
                $immunities = DamageTraitService::normalizeDamageTraits($validated['immunities'] ?? []);
                $vulnerabilities = DamageTraitService::normalizeDamageTraits($validated['vulnerabilities'] ?? []);
                $conditionImmunities = DamageTraitService::normalizeConditionImmunities($validated['condition_immunities'] ?? []);
                $notes = isset($validated['notes']) ? trim((string) $validated['notes']) : null;
                $avatarUrl = null;
                $monsterId = null;
            }

            for ($i = 1; $i <= $count; $i++) {
                $displayName = $count > 1 ? "{$baseName} #{$i}" : $baseName;
                $initiative = $ownerInitiative !== null
                    ? $ownerInitiative
                    : (array_key_exists('initiative', $validated) && $validated['initiative'] !== null
                        ? (int) $validated['initiative']
                        : ($autoRoll ? (random_int(1, 20) + $initBonus) : $initBonus));

                $combat->combatants()->create([
                    'character_sheet_id' => null,
                    'monster_id' => $monsterId,
                    'role' => $role,
                    'owner_sheet_id' => $role === 'ally' ? $ownerSheetId : null,
                    'name' => $displayName,
                    'is_monster' => $isMonster,
                    'is_boss' => $isBoss,
                    'initiative' => $initiative,
                    'hp_current' => $hpMax,
                    'hp_max' => $hpMax,
                    'ac' => $ac,
                    'actions' => $this->deepCloneArray($actions),
                    'resistances' => $resistances,
                    'immunities' => $immunities,
                    'vulnerabilities' => $vulnerabilities,
                    'condition_immunities' => $conditionImmunities,
                    'notes' => $notes,
                    'avatar_url' => $avatarUrl,
                    'is_hidden' => $isHidden,
                    'follow_owner_turn' => $followOwner,
                    'skip_turn' => $skipTurn,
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

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        abort_unless((int) $combatant->combat_id === (int) $combat->id, 404);

        $combatant->loadMissing(['characterSheet', 'ownerSheet:id,user_id']);
        $isDm = $campaign->dm_id === $user->id;
        $isAllyOwner = $combatant->role === 'ally' && $combatant->ownerSheet && (int) $combatant->ownerSheet->user_id === (int) $user->id;
        $isOwner = $isAllyOwner || ($combatant->characterSheet && (int) $combatant->characterSheet->user_id === (int) $user->id);
        $requestKeys = array_keys($request->all());
        $isCoverOnlyRequest = count($requestKeys) === 1 && $requestKeys[0] === 'active_cover';

        if (! $isDm && ! $isAllyOwner && ! ($isOwner && $isCoverOnlyRequest)) {
            return response()->json(['message' => 'Only the DM or ally owner can edit combatants in combat.'], 403);
        }

        $validated = $request->validate(array_merge([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'notes' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'ac' => ['sometimes', 'required', 'integer', 'min:1', 'max:50'],
            'hp_max' => ['sometimes', 'required', 'integer', 'min:1', 'max:9999'],
            'hp_current' => ['sometimes', 'required', 'integer', 'min:0', 'max:9999'],
            'hp_delta' => ['sometimes', 'required', 'integer', 'min:-9999', 'max:9999'],
            'initiative' => ['sometimes', 'required', 'integer', 'min:-20', 'max:50'],
            'is_boss' => ['sometimes', 'required', 'boolean'],
            'is_hidden' => ['sometimes', 'required', 'boolean'],
            'follow_owner_turn' => ['sometimes', 'required', 'boolean'],
            'skip_turn' => ['sometimes', 'required', 'boolean'],
            'active_cover' => ['sometimes', 'required', Rule::in(['none', 'half', 'three-quarters', 'full'])],
            'resistances' => ['sometimes', 'nullable', 'array', 'max:25'],
            'resistances.*' => ['string', 'max:40'],
            'immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'immunities.*' => ['string', 'max:40'],
            'vulnerabilities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'vulnerabilities.*' => ['string', 'max:40'],
            'condition_immunities' => ['sometimes', 'nullable', 'array', 'max:25'],
            'condition_immunities.*' => ['string', 'max:40'],
            'conditions' => ['sometimes', 'nullable', 'array', 'max:20'],
            'conditions.*' => ['string', 'max:40'],
            'force' => ['sometimes', 'boolean'],
        ], $this->monsterActionRules('actions')));

        // Warn when applying a condition the combatant is immune to (unless force: true)
        if (array_key_exists('conditions', $validated) && is_array($validated['conditions']) && empty($validated['force'])) {
            $effConditionImm = array_key_exists('condition_immunities', $validated)
                ? DamageTraitService::normalizeConditionImmunities($validated['condition_immunities'])
                : ($combatant->condition_immunities ?? []);
            $blockedConditions = DamageTraitService::findBlockedConditions($effConditionImm, $validated['conditions']);
            if (! empty($blockedConditions)) {
                return response()->json([
                    'message' => 'This combatant is immune to one or more selected conditions: ' . implode(', ', $blockedConditions) . '.',
                    'error_code' => 'CONDITION_IMMUNE',
                    'blocked_conditions' => $blockedConditions,
                ], 422);
            }
        }

        $activeId = $this->resolveActiveCombatant($combat)?->id;

        DB::transaction(function () use ($combat, $combatant, $validated, $activeId) {
            $nextMax = array_key_exists('hp_max', $validated)
                ? max(1, (int) $validated['hp_max'])
                : max(1, (int) $combatant->hp_max);

            $updates = [];

            foreach (['name', 'notes', 'ac', 'initiative', 'is_boss', 'is_hidden', 'follow_owner_turn', 'skip_turn', 'active_cover'] as $field) {
                if (array_key_exists($field, $validated)) {
                    $updates[$field] = $validated[$field];
                }
            }

            foreach (['resistances', 'immunities', 'vulnerabilities'] as $traitField) {
                if (array_key_exists($traitField, $validated)) {
                    $updates[$traitField] = DamageTraitService::normalizeDamageTraits($validated[$traitField] ?? []);
                }
            }
            if (array_key_exists('condition_immunities', $validated)) {
                $updates['condition_immunities'] = DamageTraitService::normalizeConditionImmunities($validated['condition_immunities'] ?? []);
            }

            if (array_key_exists('actions', $validated)) {
                $updates['actions'] = is_array($validated['actions'])
                    ? $this->normalizeMonsterActions($validated['actions'])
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

            if ($combatant->characterSheet) {
                if ($hpChanged) {
                    $this->syncSheetHp(
                        $combatant->characterSheet,
                        $nextCurrent,
                        $nextMax,
                        array_key_exists('hp_max', $validated) ? $nextMax : null
                    );
                }
                if (array_key_exists('active_cover', $validated)) {
                    $sheetData = is_array($combatant->characterSheet->data) ? $combatant->characterSheet->data : [];
                    $sheetData['active_cover'] = $validated['active_cover'];
                    $combatant->characterSheet->data = $sheetData;
                    $combatant->characterSheet->save();
                }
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

        $combatant->loadMissing(['characterSheet:id,user_id', 'ownerSheet:id,user_id']);
        $isDm = $campaign->dm_id === $user->id;
        $isOwner = $this->isOwnerOfCombatant($combatant, $user);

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
        $isDm = $campaign->dm_id === $user->id;

        $combat = $campaign->combats()->where('status', 'active')->latest('id')->first();
        if (! $combat) {
            return response()->json(['message' => 'No active combat encounter found.'], 404);
        }

        abort_unless((int) $combatant->combat_id === (int) $combat->id, 404);

        $isAllyOwner = $combatant->role === 'ally' && $this->isOwnerOfCombatant($combatant, $user);
        if (! $isDm && ! $isAllyOwner) {
            return response()->json(['message' => 'Only the DM or ally owner can remove combatants from combat.'], 403);
        }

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
            // Reset active_cover on all linked character sheets when combat ends
            $sheetCombatants = $combat->combatants()
                ->whereNotNull('character_sheet_id')
                ->with('characterSheet')
                ->get();
            foreach ($sheetCombatants as $sc) {
                if ($sc->characterSheet) {
                    $sheetData = is_array($sc->characterSheet->data) ? $sc->characterSheet->data : [];
                    if (($sheetData['active_cover'] ?? 'none') !== 'none') {
                        $sheetData['active_cover'] = 'none';
                        $sc->characterSheet->data = $sheetData;
                        $sc->characterSheet->save();
                    }
                }
            }

            $combat->combatants()->update(['active_cover' => 'none']);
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

        $allRaw = $combat->combatants()
            ->with(['characterSheet:id,user_id,class,level,data', 'ownerSheet:id,user_id', 'monster:id,name_fa'])
            ->get();
        $allSorted = $this->sortCombatants($allRaw);

        $activeCombatant = null;
        if ($allSorted->isNotEmpty()) {
            $safeIndex = min($combat->current_turn_index, $allSorted->count() - 1);
            $activeCombatant = $allSorted->get($safeIndex);
        }

        $hpVisibility = $combatSettings['monster_hp_visibility'] ?? 'status';
        $playerHpVisibility = $combatSettings['player_hp_visibility'] ?? 'exact';
        $showMonsterAc = (bool) ($combatSettings['show_monster_ac'] ?? false);

        $visibleList = $allSorted
            ->filter(fn (CampaignCombatant $c) => $isDm || ! $c->is_hidden)
            ->values()
            ->map(function (CampaignCombatant $c) use ($isDm, $user, $campaign, $hpVisibility, $playerHpVisibility, $showMonsterAc) {
                $healthStatus = $this->resolveHealthStatus($c->hp_current, $c->hp_max);
                $role = $c->role ?: ($c->is_monster ? 'monster' : 'player');
                $ownerUserId = $c->characterSheet?->user_id ?? ($role === 'ally' ? $c->ownerSheet?->user_id : null);
                $isOwner = $ownerUserId !== null && (int) $ownerUserId === (int) $user->id;

                $payload = [
                    'id' => $c->id,
                    'combat_id' => $c->combat_id,
                    'character_sheet_id' => $c->character_sheet_id,
                    'owner_sheet_id' => $c->owner_sheet_id,
                    'owner_user_id' => $ownerUserId,
                    'monster_id' => $c->monster_id,
                    'role' => $role,
                    'name' => $c->name,
                    'name_fa' => $c->monster?->name_fa,
                    'is_monster' => $c->is_monster,
                    'is_boss' => $c->is_boss,
                    'initiative' => $c->initiative,
                    'is_hidden' => $c->is_hidden,
                    'follow_owner_turn' => (bool) $c->follow_owner_turn,
                    'skip_turn' => (bool) $c->skip_turn,
                    'action_used' => (bool) $c->action_used,
                    'bonus_used' => (bool) $c->bonus_used,
                    'reaction_used' => (bool) $c->reaction_used,
                    'movement_used' => (bool) $c->movement_used,
                    'active_cover' => $c->active_cover ?? 'none',
                    'health_status' => $healthStatus,
                    'hp_current' => $c->hp_current,
                    'hp_max' => $c->hp_max,
                    'ac' => $c->ac,
                    'actions' => ($isDm || ($role === 'ally' && $isOwner)) ? ($c->actions ?? []) : [],
                    'notes' => ($isDm || ($role === 'ally' && $isOwner)) ? $c->notes : null,
                    'avatar_url' => $c->avatar_url,
                ];

                // Anti-metagaming: only DM or the owning player can inspect damage/condition trait arrays
                if ($isDm || (! $c->is_monster && $isOwner)) {
                    $payload['resistances'] = $c->resistances ?? [];
                    $payload['immunities'] = $c->immunities ?? [];
                    $payload['vulnerabilities'] = $c->vulnerabilities ?? [];
                    $payload['condition_immunities'] = $c->condition_immunities ?? [];
                }

                if (! $isDm) {
                    if ($c->is_monster) {
                        if (! $showMonsterAc) {
                            $payload['ac'] = null;
                        }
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

        // Strip monster AC snapshots from pending_action for non-DM viewers when show_monster_ac is false
        $combatData = $combat->toArray();
        $combatData['attacks_max_this_turn'] = $activeCombatant
            ? $this->computeAttacksPerAction($activeCombatant->characterSheet)
            : 1;
        $combatData['attacks_used_this_turn'] = (int) ($combatData['pending_action']['attacks_used_this_turn'] ?? 0);

        if (! $isDm && ! $showMonsterAc && is_array($combatData['pending_action'] ?? null)) {
            $targetId = $combatData['pending_action']['target_id'] ?? null;
            $targetRow = $targetId ? $allSorted->firstWhere('id', (int) $targetId) : null;
            if ($targetRow && $targetRow->is_monster) {
                unset($combatData['pending_action']['target_ac_snapshot']);
                unset($combatData['pending_action']['effective_ac_snapshot']);
            }
        }

        return [
            'combat' => $combatData,
            'combatants' => $visibleList,
            'active_combatant_id' => $activeCombatant?->id,
            'combat_settings' => $combatSettings,
            'is_dm' => $isDm,
        ];
    }

    private function coverBonus(string $cover): int
    {
        return match ($cover) {
            'half' => 2,
            'three-quarters' => 5,
            default => 0,
        };
    }

    private function resolveDraftAction(
        Campaign $campaign,
        ?CampaignCombatant $target,
        array $validated,
        bool $isDm
    ): array {
        $rollType = (string) ($validated['roll_type'] ?? 'utility');
        $resolutionMode = (string) ($campaign->combat_settings['resolution_mode'] ?? 'semi_auto');
        $cover = (string) ($target?->active_cover ?? 'none');
        $coverBonus = $this->coverBonus($cover);

        // Full cover blocks direct attacks and single-target offensive/save actions unless DM overrides
        if (
            $target
            && $cover === 'full'
            && ! in_array($rollType, ['heal', 'utility'], true)
            && ! ($isDm && ! empty($validated['ignore_cover']))
        ) {
            return [
                'blocked_message' => 'Target is behind full cover and cannot be directly targeted.',
            ];
        }

        $normalDamage = max(0, (int) ($validated['damage_total'] ?? 0));
        $critDamage = array_key_exists('crit_damage_total', $validated) && $validated['crit_damage_total'] !== null
            ? max(0, (int) $validated['crit_damage_total'])
            : $normalDamage;

        $damageType = isset($validated['damage_type']) ? strtolower(trim((string) $validated['damage_type'])) : null;
        $isMagical = array_key_exists('is_magical', $validated)
            ? (bool) $validated['is_magical']
            : ($rollType === 'save');
        $isSilvered = (bool) ($validated['is_silvered'] ?? false);
        $ignoreResistances = is_array($validated['ignore_resistances'] ?? null)
            ? array_values(array_map(fn ($t) => strtolower(trim((string) $t)), $validated['ignore_resistances']))
            : [];
        $rawComponents = is_array($validated['damage_components'] ?? null) && count($validated['damage_components']) > 0
            ? $validated['damage_components']
            : null;
        $targetTraits = [
            'resistances' => $target ? ($target->resistances ?? []) : [],
            'immunities' => $target ? ($target->immunities ?? []) : [],
            'vulnerabilities' => $target ? ($target->vulnerabilities ?? []) : [],
        ];

        $traitEval = [
            'multiplier' => 1.0,
            'trait_applied' => null,
            'ignored_resistance' => false,
            'auto_trait_reason' => null,
        ];
        if ($target !== null && ! in_array($rollType, ['heal', 'utility'], true)) {
            $traitEval = DamageTraitService::resolveDamageMultiplier($targetTraits, $damageType, [
                'is_magical' => $isMagical,
                'is_silvered' => $isSilvered,
                'ignore_resistances' => $ignoreResistances,
            ]);
        }

        if ($rollType === 'attack') {
            $naturalD20 = isset($validated['attack_natural_d20']) ? (int) $validated['attack_natural_d20'] : null;
            $attackTotal = array_key_exists('attack_total', $validated) && $validated['attack_total'] !== null
                ? (int) $validated['attack_total']
                : null;
            $isCrit = $naturalD20 === 20 || ($naturalD20 === null && ! empty($validated['is_crit']));
            $isFumble = $naturalD20 === 1 || ($naturalD20 === null && ! empty($validated['is_fumble']));

            $targetAc = $target ? (int) $target->ac : null;
            $effectiveAc = $targetAc !== null ? $targetAc + $coverBonus : null;

            $damageBreakdown = null;
            $resolveAttackDmg = function (bool $useCrit) use (
                $rawComponents,
                $target,
                $targetTraits,
                $isMagical,
                $isSilvered,
                $ignoreResistances,
                $normalDamage,
                $critDamage,
                $traitEval
            ) {
                if ($rawComponents !== null) {
                    $multi = DamageTraitService::resolveMultiComponentDamage(
                        $target ? $targetTraits : [],
                        $rawComponents,
                        [
                            'use_crit' => $useCrit,
                            'default_is_magical' => $isMagical,
                            'default_is_silvered' => $isSilvered,
                            'ignore_resistances' => $ignoreResistances,
                        ]
                    );
                    return [
                        'base' => $multi['base_total'],
                        'resolved' => $multi['resolved_total'],
                        'breakdown' => $multi['breakdown'],
                    ];
                }
                $base = $useCrit ? $critDamage : $normalDamage;
                return [
                    'base' => $base,
                    'resolved' => (int) max(0, floor($base * $traitEval['multiplier'])),
                    'breakdown' => null,
                ];
            };

            if ($resolutionMode === 'semi_auto' && $target !== null) {
                if ($isCrit) {
                    $outcome = 'crit';
                    $calc = $resolveAttackDmg(true);
                    $baseDamage = $calc['base'];
                    $resolvedDamage = $calc['resolved'];
                    $damageBreakdown = $calc['breakdown'];
                } elseif ($isFumble) {
                    $outcome = 'fumble_miss';
                    $baseDamage = 0;
                    $resolvedDamage = 0;
                } elseif ($attackTotal !== null && $effectiveAc !== null && $attackTotal >= $effectiveAc) {
                    $outcome = 'hit';
                    $calc = $resolveAttackDmg(false);
                    $baseDamage = $calc['base'];
                    $resolvedDamage = $calc['resolved'];
                    $damageBreakdown = $calc['breakdown'];
                } else {
                    $outcome = 'miss';
                    $baseDamage = $normalDamage;
                    $resolvedDamage = 0;
                }
            } else {
                $outcome = $isCrit ? 'crit' : ($isFumble ? 'fumble_miss' : 'pending');
                $calc = $resolveAttackDmg($isCrit);
                $baseDamage = $calc['base'];
                $resolvedDamage = $isFumble ? 0 : $calc['resolved'];
                $damageBreakdown = $isFumble ? null : $calc['breakdown'];
            }

            return [
                'outcome' => $outcome,
                'is_crit' => $isCrit,
                'is_fumble' => $isFumble,
                'normal_damage_total' => $normalDamage,
                'crit_damage_total' => $critDamage,
                'base_damage' => $baseDamage,
                'resolved_damage' => $resolvedDamage,
                'damage_breakdown' => $damageBreakdown,
                'damage_multiplier' => $traitEval['multiplier'],
                'trait_applied' => in_array($outcome, ['miss', 'fumble_miss'], true) ? null : $traitEval['trait_applied'],
                'ignored_resistance' => in_array($outcome, ['miss', 'fumble_miss'], true) ? false : $traitEval['ignored_resistance'],
                'auto_trait_reason' => in_array($outcome, ['miss', 'fumble_miss'], true) ? null : $traitEval['auto_trait_reason'],
                'is_magical' => $isMagical,
                'is_silvered' => $isSilvered,
                'ignore_resistances' => $ignoreResistances,
                'cover_applied' => $cover,
                'cover_bonus' => $coverBonus,
                'target_ac_snapshot' => $targetAc,
                'effective_ac_snapshot' => $effectiveAc,
            ];
        }

        if ($rollType === 'save') {
            $saveAbility = strtoupper(trim((string) ($validated['save_ability'] ?? '')));
            $saveDc = isset($validated['save_dc']) ? (int) $validated['save_dc'] : null;
            $saveHalf = (bool) ($validated['save_half_on_success'] ?? false);

            return [
                'outcome' => 'pending_save',
                'is_crit' => false,
                'is_fumble' => false,
                'save_ability' => $saveAbility ?: null,
                'save_dc' => $saveDc,
                'save_half_on_success' => $saveHalf,
                'save_result' => 'pending',
                'save_cover_bonus' => $saveAbility === 'DEX' ? $coverBonus : 0,
                'base_damage' => $normalDamage,
                'resolved_damage' => (int) max(0, floor($normalDamage * $traitEval['multiplier'])),
                'damage_multiplier' => $traitEval['multiplier'],
                'trait_applied' => $traitEval['trait_applied'],
                'ignored_resistance' => $traitEval['ignored_resistance'],
                'auto_trait_reason' => $traitEval['auto_trait_reason'],
                'is_magical' => $isMagical,
                'is_silvered' => $isSilvered,
                'ignore_resistances' => $ignoreResistances,
                'cover_applied' => $cover,
                'cover_bonus' => $coverBonus,
            ];
        }

        if ($rollType === 'damage') {
            return [
                'outcome' => 'auto_hit',
                'is_crit' => false,
                'is_fumble' => false,
                'base_damage' => $normalDamage,
                'resolved_damage' => (int) max(0, floor($normalDamage * $traitEval['multiplier'])),
                'damage_multiplier' => $traitEval['multiplier'],
                'trait_applied' => $traitEval['trait_applied'],
                'ignored_resistance' => $traitEval['ignored_resistance'],
                'auto_trait_reason' => $traitEval['auto_trait_reason'],
                'is_magical' => $isMagical,
                'is_silvered' => $isSilvered,
                'ignore_resistances' => $ignoreResistances,
                'cover_applied' => $cover,
                'cover_bonus' => $coverBonus,
            ];
        }

        if ($rollType === 'heal') {
            return [
                'outcome' => 'heal',
                'is_crit' => false,
                'is_fumble' => false,
                'base_damage' => $normalDamage,
                'resolved_damage' => $normalDamage,
                'damage_multiplier' => 1,
                'cover_applied' => $cover,
                'cover_bonus' => 0,
            ];
        }

        return [
            'outcome' => 'applied',
            'is_crit' => false,
            'is_fumble' => false,
            'base_damage' => 0,
            'resolved_damage' => 0,
            'damage_multiplier' => 1,
            'cover_applied' => $cover,
            'cover_bonus' => 0,
        ];
    }

    private function monsterActionRules(string $prefix): array
    {
        return [
            $prefix => ['sometimes', 'nullable', 'array', 'max:20'],
            "{$prefix}.*.name" => ['required', 'string', 'max:150'],
            "{$prefix}.*.name_fa" => ['nullable', 'string', 'max:150'],
            "{$prefix}.*.type" => ['nullable', Rule::in(['action', 'reaction', 'bonus'])],
            "{$prefix}.*.action_type" => ['nullable', Rule::in(['action', 'reaction', 'bonus'])],
            "{$prefix}.*.roll_type" => ['nullable', Rule::in(['attack', 'save', 'damage', 'heal', 'utility'])],
            "{$prefix}.*.hit_bonus" => ['nullable', 'integer', 'min:-20', 'max:40'],
            "{$prefix}.*.attack_bonus" => ['nullable', 'integer', 'min:-20', 'max:40'],
            "{$prefix}.*.damage_dice" => ['nullable', 'string', 'max:60', 'regex:/^\s*(\d+\s*d\s*\d+|\d+)(\s*[+-]\s*\d+)?\s*$/i'],
            "{$prefix}.*.damage_type" => ['nullable', 'string', 'max:60'],
            "{$prefix}.*.save_ability" => ['nullable', Rule::in(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA', 'str', 'dex', 'con', 'int', 'wis', 'cha'])],
            "{$prefix}.*.save_dc" => ['nullable', 'integer', 'min:1', 'max:35'],
            "{$prefix}.*.save_half_on_success" => ['nullable', 'boolean'],
            "{$prefix}.*.description" => ['nullable', 'string', 'max:1000'],
        ];
    }

    private function normalizeMonsterActions(array $actions): array
    {
        return array_values(array_map(function ($raw) {
            $action = is_array($raw) ? $raw : [];
            $economyType = $action['type'] ?? $action['action_type'] ?? 'action';
            if (! in_array($economyType, ['action', 'bonus', 'reaction'], true)) {
                $economyType = 'action';
            }

            $hitRaw = array_key_exists('hit_bonus', $action) ? $action['hit_bonus'] : ($action['attack_bonus'] ?? null);
            $hasHit = $hitRaw !== null && $hitRaw !== '';
            $damageDice = isset($action['damage_dice']) && trim((string) $action['damage_dice']) !== ''
                ? trim((string) $action['damage_dice'])
                : null;
            $damageType = isset($action['damage_type']) && trim((string) $action['damage_type']) !== ''
                ? strtolower(trim((string) $action['damage_type']))
                : null;
            $saveAbility = isset($action['save_ability']) && trim((string) $action['save_ability']) !== ''
                ? strtoupper(trim((string) $action['save_ability']))
                : null;
            $saveDc = isset($action['save_dc']) && $action['save_dc'] !== '' && $action['save_dc'] !== null
                ? (int) $action['save_dc']
                : null;
            $saveHalf = (bool) ($action['save_half_on_success'] ?? false);

            $rollType = $action['roll_type'] ?? null;
            if (! in_array($rollType, ['attack', 'save', 'damage', 'heal', 'utility'], true)) {
                if ($saveDc !== null) {
                    $rollType = 'save';
                } elseif ($damageType === 'healing') {
                    $rollType = 'heal';
                } elseif ($hasHit) {
                    $rollType = 'attack';
                } elseif ($damageDice !== null) {
                    $rollType = 'damage';
                } else {
                    $rollType = 'utility';
                }
            }

            if ($rollType === 'heal') {
                $damageType = 'healing';
            }

            return [
                'name' => trim((string) ($action['name'] ?? '')),
                'name_fa' => isset($action['name_fa']) && trim((string) $action['name_fa']) !== ''
                    ? trim((string) $action['name_fa'])
                    : null,
                'type' => $economyType,
                'roll_type' => $rollType,
                'hit_bonus' => $rollType === 'attack' ? ($hasHit ? (int) $hitRaw : 0) : null,
                'damage_dice' => $rollType === 'utility' ? null : $damageDice,
                'damage_type' => $rollType === 'utility' ? null : $damageType,
                'save_ability' => $rollType === 'save' ? ($saveAbility ?: 'DEX') : null,
                'save_dc' => $rollType === 'save' ? ($saveDc ?: 12) : null,
                'save_half_on_success' => $rollType === 'save' ? $saveHalf : false,
                'description' => isset($action['description']) && trim((string) $action['description']) !== ''
                    ? trim((string) $action['description'])
                    : null,
            ];
        }, $actions));
    }

    private function deepCloneArray(array $value): array
    {
        return json_decode(json_encode($value), true) ?: [];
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

    private function sortCombatants($rows)
    {
        $base = collect($rows)->sort(function ($a, $b) {
            if ((int) $a->initiative !== (int) $b->initiative) {
                return (int) $b->initiative <=> (int) $a->initiative;
            }
            if ((bool) $a->is_monster !== (bool) $b->is_monster) {
                return ((int) $a->is_monster) <=> ((int) $b->is_monster);
            }

            return (int) $a->id <=> (int) $b->id;
        })->values();

        $followers = $base->filter(
            fn (CampaignCombatant $c) => $c->role === 'ally' && $c->follow_owner_turn && $c->owner_sheet_id
        );
        if ($followers->isEmpty()) {
            return $base;
        }

        $followerIds = $followers->pluck('id')->all();
        $main = $base->reject(fn (CampaignCombatant $c) => in_array($c->id, $followerIds, true))->values();
        $result = collect();
        $placed = [];

        foreach ($main as $unit) {
            $result->push($unit);
            if ($unit->character_sheet_id) {
                foreach ($followers->where('owner_sheet_id', $unit->character_sheet_id) as $follower) {
                    $result->push($follower);
                    $placed[] = $follower->id;
                }
            }
        }

        foreach ($followers as $follower) {
            if (! in_array($follower->id, $placed, true)) {
                $result->push($follower);
            }
        }

        return $result->values();
    }

    private function isOwnerOfCombatant(CampaignCombatant $combatant, User $user): bool
    {
        $combatant->loadMissing(['characterSheet:id,user_id', 'ownerSheet:id,user_id']);
        if ($combatant->characterSheet && (int) $combatant->characterSheet->user_id === (int) $user->id) {
            return true;
        }

        if ($combatant->role === 'ally') {
            if ($combatant->ownerSheet && (int) $combatant->ownerSheet->user_id === (int) $user->id) {
                return true;
            }
            // Legacy fallback: allow any campaign member to control an unowned ally row
            if ($combatant->owner_sheet_id === null && $combatant->character_sheet_id === null) {
                $combatant->loadMissing('combat.campaign');
                return (bool) $combatant->combat?->campaign?->isMember($user);
            }
        }

        return false;
    }

    private function resolveActiveCombatant(CampaignCombat $combat): ?CampaignCombatant
    {
        $allSorted = $this->sortCombatants(
            $combat->combatants()->with(['characterSheet:id,user_id,class,level,data', 'ownerSheet:id,user_id'])->get()
        );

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

        return $activeCombatant !== null && $this->isOwnerOfCombatant($activeCombatant, $user);
    }

    private function advanceCombatCursor(CampaignCombat $combat): void
    {
        $allSorted = $this->sortCombatants(
            $combat->combatants()->with(['characterSheet:id,user_id,class,level,data', 'ownerSheet:id,user_id'])->get()
        );
        $count = $allSorted->count();

        if ($count > 0) {
            $cursor = $combat->current_turn_index;
            $round = $combat->round;
            for ($step = 0; $step < $count; $step++) {
                $cursor++;
                if ($cursor >= $count) {
                    $cursor = 0;
                    $round++;
                }
                if (! (bool) $allSorted->get($cursor)?->skip_turn) {
                    break;
                }
            }
            $combat->current_turn_index = $cursor;
            $combat->round = $round;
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

    private function extractAttackLogEntry(array $draft): array
    {
        return [
            'actor_name' => $draft['actor_name'] ?? null,
            'target_id' => $draft['target_id'] ?? null,
            'target_name' => $draft['target_name'] ?? null,
            'action_name' => $draft['action_name'] ?? 'Attack',
            'roll_type' => $draft['roll_type'] ?? 'attack',
            'attack_total' => $draft['attack_total'] ?? null,
            'outcome' => $draft['outcome'] ?? null,
            'resolved_damage' => (int) ($draft['resolved_damage'] ?? $draft['damage_total'] ?? 0),
            'damage_total' => (int) ($draft['damage_total'] ?? $draft['resolved_damage'] ?? 0),
            'damage_type' => $draft['damage_type'] ?? null,
            'trait_applied' => $draft['trait_applied'] ?? null,
            'ignored_resistance' => (bool) ($draft['ignored_resistance'] ?? false),
            'formula' => $draft['formula'] ?? null,
            'is_crit' => (bool) ($draft['is_crit'] ?? false),
            'is_fumble' => (bool) ($draft['is_fumble'] ?? false),
        ];
    }

    private function computeAttacksPerAction(?CharacterSheet $sheet): int
    {
        if (! $sheet) {
            return 1;
        }

        $data = is_array($sheet->data) ? $sheet->data : [];
        $entries = [];

        if (is_array($data['classes'] ?? null) && count($data['classes']) > 0) {
            foreach ($data['classes'] as $entry) {
                if (! is_array($entry)) {
                    continue;
                }
                $clsId = strtolower(trim((string) ($entry['classId'] ?? $entry['class'] ?? $entry['name'] ?? '')));
                $lvl = max(1, min(20, (int) ($entry['level'] ?? 1)));
                $subId = strtolower(trim((string) ($entry['subclassId'] ?? '')));
                if ($clsId !== '') {
                    $entries[] = ['classId' => $clsId, 'level' => $lvl, 'subclassId' => $subId];
                }
            }
        } elseif (! empty($sheet->class)) {
            $raw = trim((string) $sheet->class);
            $parts = preg_split('/[\/,&+]+/', $raw) ?: [];
            $parts = array_values(array_filter(array_map('trim', $parts)));
            foreach ($parts as $part) {
                if (preg_match('/^(.+?)(?:\s+(\d+))?$/', $part, $m)) {
                    $namePart = strtolower(trim($m[1]));
                    $lvl = isset($m[2]) && $m[2] !== '' ? max(1, min(20, (int) $m[2])) : max(1, min(20, (int) ($sheet->level ?? 1)));
                    $entries[] = ['classId' => $namePart, 'level' => $lvl, 'subclassId' => ''];
                }
            }
        }

        $maxAttacks = 1;

        foreach ($entries as $e) {
            $clsId = $e['classId'];
            $lvl = $e['level'];
            $subId = $e['subclassId'];

            if ($clsId === 'fighter') {
                if ($lvl >= 20) {
                    $maxAttacks = max($maxAttacks, 4);
                } elseif ($lvl >= 11) {
                    $maxAttacks = max($maxAttacks, 3);
                } elseif ($lvl >= 5) {
                    $maxAttacks = max($maxAttacks, 2);
                }
            } elseif (in_array($clsId, ['paladin', 'barbarian', 'monk', 'ranger'], true)) {
                if ($lvl >= 5) {
                    $maxAttacks = max($maxAttacks, 2);
                }
            } elseif ($clsId === 'artificer') {
                if ($lvl >= 5 && in_array($subId, ['battle-smith', 'armorer'], true)) {
                    $maxAttacks = max($maxAttacks, 2);
                }
            } elseif ($clsId === 'bard') {
                if ($lvl >= 6 && in_array($subId, ['valor', 'swords'], true)) {
                    $maxAttacks = max($maxAttacks, 2);
                }
            } elseif ($clsId === 'wizard') {
                if ($lvl >= 6 && $subId === 'bladesinging') {
                    $maxAttacks = max($maxAttacks, 2);
                }
            }
        }

        $invocations = is_array($data['invocations'] ?? null) ? $data['invocations'] : [];
        foreach ($invocations as $inv) {
            $key = is_string($inv)
                ? strtolower(trim($inv))
                : strtolower(trim((string) ($inv['id'] ?? $inv['name'] ?? '')));
            if ($key === 'thirsting-blade' || $key === 'thirsting blade') {
                $maxAttacks = max($maxAttacks, 2);
                break;
            }
        }

        return $maxAttacks;
    }

    private function preserveActiveTurnIndex(CampaignCombat $combat, int $activeCombatantId): void
    {
        $allSorted = $this->sortCombatants(
            $combat->combatants()->get()
        )->pluck('id')->values();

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
