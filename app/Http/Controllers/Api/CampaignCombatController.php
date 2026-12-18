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
                    $monsterId = $monster->id;
                } elseif (! empty($entry['name'])) {
                    $baseName = trim((string) $entry['name']);
                    $hpMax = max(1, (int) ($entry['hp_max'] ?? 10));
                    $ac = (int) ($entry['ac'] ?? 10);
                    $initBonus = (int) ($entry['initiative_bonus'] ?? 0);
                    $isBoss = (bool) ($entry['is_boss'] ?? false);
                    $actions = [];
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
                $sheet = $target->characterSheet;
                $data = is_array($sheet->data) ? $sheet->data : [];
                if (! isset($data['hp']) || ! is_array($data['hp'])) {
                    $data['hp'] = ['current' => $nextHp, 'max' => max(1, $target->hp_max)];
                } else {
                    $data['hp']['current'] = $nextHp;
                }
                $sheet->data = $data;
                $sheet->save();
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

        $visibleList = $allSorted
            ->filter(fn (CampaignCombatant $c) => $isDm || ! $c->is_hidden)
            ->values()
            ->map(function (CampaignCombatant $c) use ($isDm, $user, $campaign, $hpVisibility) {
                $healthStatus = $this->resolveHealthStatus($c->hp_current, $c->hp_max);
                $isOwner = $c->characterSheet && $c->characterSheet->user_id === $user->id;

                $payload = [
                    'id' => $c->id,
                    'combat_id' => $c->combat_id,
                    'character_sheet_id' => $c->character_sheet_id,
                    'monster_id' => $c->monster_id,
                    'name' => $c->name,
                    'name_fa' => $c->monster?->name_fa,
                    'is_monster' => $c->is_monster,
                    'is_boss' => $c->is_boss,
                    'initiative' => $c->initiative,
                    'is_hidden' => $c->is_hidden,
                    'health_status' => $healthStatus,
                    'hp_current' => $c->hp_current,
                    'hp_max' => $c->hp_max,
                    'ac' => $c->ac,
                    'actions' => $isDm ? ($c->actions ?? []) : [],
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
                    } elseif (! $isOwner && ! $campaign->players_can_view_sheets) {
                        $payload['hp_current'] = null;
                        $payload['hp_max'] = null;
                        $payload['ac'] = null;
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
}
