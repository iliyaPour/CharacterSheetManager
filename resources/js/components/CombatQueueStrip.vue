<template>
    <section
        v-if="combatEnabled && combat && combat.status === 'active'"
        class="fantasy-card rounded-2xl border border-amber-500/45 bg-gradient-to-br from-rose-950/25 via-slate-950/90 to-amber-950/20 overflow-hidden shadow-[0_12px_36px_-14px_rgba(245,158,11,0.35)] text-start"
    >
        <!-- Top Combat Bar -->
        <div class="px-4 py-3 border-b border-slate-800/90 bg-slate-950/75 flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap items-center gap-2 min-w-0">
                <span class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500 text-white shrink-0">
                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    <span>{{ t('combat.fightActiveBadge') }}</span>
                </span>

                <span
                    dir="ltr"
                    class="font-mono text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 tabular-nums inline-block shrink-0"
                >
                    {{ t('combat.roundBadge', { round: combat.round || 1 }) }}
                </span>

                <span v-if="activeCombatant" class="text-xs text-slate-300 truncate">
                    <span class="text-slate-500 me-1">{{ t('combat.activeTurnLabel') }}:</span>
                    <strong class="text-amber-300 font-bold">{{ displayName(activeCombatant) }}</strong>
                </span>
            </div>

            <!-- DM Turn & End Controls -->
            <div v-if="isDm" class="flex flex-wrap items-center gap-2 shrink-0 ms-auto">
                <button
                    type="button"
                    @click="openAddEnemyModal"
                    class="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 font-bold text-xs transition cursor-pointer"
                >
                    <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('combat.dmAddEnemyBtn') }}</span>
                </button>

                <button
                    type="button"
                    :disabled="advancing"
                    @click="advanceTurn"
                    class="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                >
                    <AppIcon name="arrow-right" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('combat.nextTurnBtn') }}</span>
                </button>

                <button
                    type="button"
                    :disabled="ending"
                    @click="endCombat"
                    class="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/45 text-rose-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                >
                    <AppIcon name="stop" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('combat.endFightBtn') }}</span>
                </button>
            </div>
        </div>

        <!-- Horizontal Scrollable Turn Queue -->
        <div class="p-3 sm:p-4 overflow-x-auto">
            <div class="flex items-stretch gap-2.5 min-w-max">
                <div
                    v-for="unit in combatants"
                    :key="unit.id"
                    class="w-44 sm:w-48 rounded-xl border p-2.5 flex flex-col justify-between gap-2 transition shrink-0"
                    :class="
                        unit.id === activeCombatantId
                            ? 'border-amber-400 bg-amber-500/15 ring-2 ring-amber-400/35 shadow-[0_0_20px_-6px_rgba(251,191,36,0.55)]'
                            : unit.is_monster
                              ? 'border-rose-500/25 bg-slate-950/75'
                              : 'border-slate-800 bg-slate-950/75'
                    "
                >
                    <div class="space-y-1.5">
                        <div class="flex items-center justify-between gap-1.5">
                            <span
                                dir="ltr"
                                class="inline-flex items-center justify-center min-w-[26px] h-6 px-1.5 rounded-lg font-mono text-xs font-extrabold tabular-nums border"
                                :class="
                                    unit.id === activeCombatantId
                                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                                        : 'bg-slate-900 text-amber-300 border-slate-700'
                                "
                            >
                                {{ unit.initiative }}
                            </span>

                            <div class="flex items-center gap-1">
                                <span
                                    v-if="unit.is_boss"
                                    class="inline-flex items-center gap-0.5 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-rose-500/25 border border-rose-500/50 text-rose-200"
                                >
                                    <AppIcon name="crown" icon-class="w-2.5 h-2.5 text-amber-300" />
                                    <span>{{ t('bestiary.bossBadge') }}</span>
                                </span>
                                <span
                                    v-if="unit.is_hidden"
                                    class="inline-flex items-center gap-0.5 text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/40 text-violet-200"
                                    :title="t('combat.hiddenBadge')"
                                >
                                    <AppIcon name="eye-off" icon-class="w-2.5 h-2.5" />
                                </span>
                            </div>
                        </div>

                        <!-- Turn Action Economy Dots (A / BA / R / M) -->
                        <div
                            dir="ltr"
                            class="flex items-center justify-between gap-1 pt-0.5"
                        >
                            <button
                                v-for="eco in ECONOMY_SLOTS"
                                :key="`${unit.id}-${eco.key}`"
                                type="button"
                                :disabled="!canToggleEconomy(unit)"
                                @click="toggleEconomy(unit, eco.key)"
                                class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[9px] font-mono font-bold transition shrink-0"
                                :class="[
                                    unit[eco.key]
                                        ? 'bg-slate-900/70 border-slate-800 text-slate-500 line-through opacity-60'
                                        : eco.activeClass,
                                    canToggleEconomy(unit) ? 'cursor-pointer hover:brightness-115' : 'cursor-default',
                                ]"
                                :title="t(eco.tooltipKey) + (unit[eco.key] ? ` (${t('combat.economyUsed')})` : ` (${t('combat.economyReady')})`)"
                                :aria-pressed="Boolean(unit[eco.key])"
                                :aria-label="t(eco.tooltipKey)"
                            >
                                <span
                                    class="w-2 h-2 rounded-full transition"
                                    :class="unit[eco.key] ? 'bg-slate-600' : eco.dotClass"
                                ></span>
                                <span>{{ eco.short }}</span>
                            </button>
                        </div>

                        <div class="flex items-center gap-2 min-w-0">
                            <div
                                class="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center shrink-0 border-2 shadow-sm"
                                :class="
                                    unit.is_boss
                                        ? 'border-rose-400 bg-rose-950/60 text-rose-200'
                                        : unit.is_monster
                                          ? 'border-rose-500/50 bg-slate-900 text-rose-300'
                                          : 'border-emerald-500/55 bg-emerald-950/50 text-emerald-200'
                                "
                            >
                                <img
                                    v-if="unit.avatar_url"
                                    :src="unit.avatar_url"
                                    :alt="displayName(unit)"
                                    class="w-full h-full object-cover"
                                />
                                <AppIcon
                                    v-else-if="unit.is_monster"
                                    name="skull"
                                    icon-class="w-4 h-4 text-rose-400"
                                />
                                <span v-else class="text-xs font-bold uppercase">
                                    {{ displayName(unit).charAt(0) || 'H' }}
                                </span>
                            </div>
                            <p class="text-xs font-bold text-white truncate min-w-0">
                                {{ displayName(unit) }}
                            </p>
                        </div>

                        <p
                            v-if="isDm && unit.is_monster && unit.notes"
                            class="text-[10px] text-slate-400 line-clamp-2 leading-snug"
                            :title="unit.notes"
                        >
                            {{ unit.notes }}
                        </p>
                    </div>

                    <!-- HP / Condition & AC Footer -->
                    <div class="pt-1.5 border-t border-slate-800/80 space-y-1.5">
                        <div v-if="unit.hp_current !== null" class="space-y-1">
                            <div class="flex items-center justify-between text-[10px]">
                                <span dir="ltr" class="font-mono font-bold tabular-nums text-slate-200 inline-block">
                                    {{ unit.hp_current }} / {{ unit.hp_max }} HP
                                </span>
                                <span
                                    v-if="unit.ac !== null"
                                    dir="ltr"
                                    class="font-mono font-semibold text-sky-300 tabular-nums inline-block"
                                >
                                    AC {{ unit.ac }}
                                </span>
                            </div>
                            <HpBar :current="unit.hp_current" :max="unit.hp_max" compact />
                        </div>

                        <div v-else class="flex items-center justify-between gap-1 text-[10px]">
                            <span
                                class="px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border"
                                :class="statusBadgeClass(unit.health_status)"
                            >
                                {{ statusLabel(unit.health_status) }}
                            </span>
                            <span
                                v-if="unit.ac !== null"
                                dir="ltr"
                                class="font-mono font-semibold text-sky-300 tabular-nums inline-block"
                            >
                                AC {{ unit.ac }}
                            </span>
                        </div>

                        <!-- DM Manual HP & Monster Edit Controls -->
                        <div v-if="isDm" class="pt-1.5 border-t border-slate-800/60 space-y-1.5">
                            <div class="flex items-center gap-1" dir="ltr">
                                <button
                                    type="button"
                                    :disabled="updatingCombatantId === unit.id"
                                    @click="adjustCombatantHp(unit, -(getHpStep(unit.id)))"
                                    class="w-7 h-7 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 font-bold flex items-center justify-center transition cursor-pointer shrink-0 disabled:opacity-45"
                                    :title="t('combat.dmHpEditBtn')"
                                >
                                    <AppIcon name="minus" icon-class="w-3 h-3" />
                                </button>
                                <input
                                    :value="getHpStep(unit.id)"
                                    @input="setHpStep(unit.id, $event.target.value)"
                                    type="number"
                                    min="0"
                                    max="9999"
                                    class="w-full min-w-0 h-7 text-center bg-slate-900 border border-slate-700/80 rounded-lg text-[11px] font-mono font-bold tabular-nums text-white focus:outline-none focus:border-amber-400"
                                    :aria-label="t('combat.dmHpEditBtn')"
                                />
                                <button
                                    type="button"
                                    :disabled="updatingCombatantId === unit.id"
                                    @click="adjustCombatantHp(unit, getHpStep(unit.id))"
                                    class="w-7 h-7 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 font-bold flex items-center justify-center transition cursor-pointer shrink-0 disabled:opacity-45"
                                    :title="t('combat.dmHpEditBtn')"
                                >
                                    <AppIcon name="plus" icon-class="w-3 h-3" />
                                </button>
                                <button
                                    type="button"
                                    :disabled="updatingCombatantId === unit.id"
                                    @click="setExactCombatantHp(unit, getHpStep(unit.id))"
                                    class="h-7 px-1.5 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400/50 text-[10px] font-bold text-amber-300 transition cursor-pointer shrink-0 disabled:opacity-45"
                                    :title="t('combat.dmHpSetBtn')"
                                >
                                    {{ t('combat.dmHpSetBtn') }}
                                </button>
                            </div>

                            <button
                                v-if="unit.is_monster"
                                type="button"
                                @click="openEditCombatant(unit)"
                                class="w-full inline-flex items-center justify-center gap-1 h-6 rounded-lg bg-slate-900/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-500/40 text-[10px] font-bold text-slate-300 hover:text-amber-300 transition cursor-pointer"
                            >
                                <AppIcon name="edit" icon-class="w-2.5 h-2.5" />
                                <span>{{ t('combat.dmEditMonsterBtn') }}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Live Pending Action Banner -->
        <div
            v-if="combat.pending_action"
            class="px-4 py-3 border-t border-amber-500/30 bg-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
        >
            <div class="flex flex-wrap items-center gap-2 text-xs min-w-0">
                <span class="inline-flex items-center gap-1 font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 shrink-0">
                    <AppIcon name="d20" icon-class="w-3 h-3" />
                    <span>{{ t('combat.pendingBannerPrefix') }}</span>
                </span>

                <span class="font-bold text-white">
                    {{ combat.pending_action.actor_name }}
                </span>
                <span class="text-slate-400">→</span>
                <span class="font-semibold text-amber-200">
                    {{ combat.pending_action.action_name }}
                </span>
                <span v-if="combat.pending_action.target_name" class="text-slate-300">
                    {{ t('combat.pendingTargetOn', { target: combat.pending_action.target_name }) }}
                </span>

                <span
                    v-if="combat.pending_action.attack_total !== null && combat.pending_action.attack_total !== undefined"
                    dir="ltr"
                    class="px-2 py-0.5 rounded-md bg-slate-950/90 border border-slate-700 font-mono font-bold text-amber-300 tabular-nums inline-block"
                >
                    {{ t('combat.pendingHit', { total: combat.pending_action.attack_total }) }}
                </span>

                <span
                    v-if="(combat.pending_action.damage_total ?? 0) > 0"
                    dir="ltr"
                    class="px-2 py-0.5 rounded-md border font-mono font-bold tabular-nums inline-block"
                    :class="
                        combat.pending_action.roll_type === 'heal'
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                    "
                >
                    {{
                        combat.pending_action.roll_type === 'heal'
                            ? t('combat.pendingHeal', { total: combat.pending_action.damage_total })
                            : t('combat.pendingDamage', { total: combat.pending_action.damage_total })
                    }}
                </span>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <span
                    v-if="combat.pending_action.status === 'reroll_requested'"
                    class="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/60 text-amber-200 animate-pulse"
                >
                    <AppIcon name="alert" icon-class="w-3.5 h-3.5 text-amber-400" />
                    <span>{{ t('combat.rerollRequestedBadge') }}</span>
                </span>

                <span
                    v-else-if="combat.reroll_allowed"
                    class="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/60 text-emerald-200"
                >
                    <AppIcon name="check" icon-class="w-3.5 h-3.5 text-emerald-400" />
                    <span>{{ t('combat.rerollApprovedBadge') }}</span>
                </span>

                <button
                    v-if="isDm && combat.pending_action.status === 'reroll_requested' && !combat.reroll_allowed"
                    type="button"
                    :disabled="approvingReroll"
                    @click="approveReroll"
                    class="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 shadow-sm"
                >
                    <AppIcon name="refresh" icon-class="w-3.5 h-3.5 shrink-0" />
                    <span>{{ t('combat.allowRerollBtn') }}</span>
                </button>
            </div>
        </div>

        <!-- DM Quick Actions Drawer (Monster Turn) -->
        <div
            v-if="isDm && activeCombatant && activeCombatant.is_monster"
            class="px-4 py-3 border-t border-rose-500/30 bg-rose-950/20 space-y-3"
        >
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span class="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                    <AppIcon name="skull" icon-class="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{{ t('combat.dmQuickActionsTitle', { name: displayName(activeCombatant) }) }}</span>
                </span>

                <div class="flex items-center gap-2">
                    <label class="text-[11px] font-semibold text-slate-400 shrink-0">
                        {{ t('combat.selectTargetLabel') }}:
                    </label>
                    <select
                        v-model="selectedTargetId"
                        class="fantasy-input px-3 py-1.5 rounded-xl text-xs min-w-[170px]"
                    >
                        <option :value="null" disabled>{{ t('combat.noTargetOption') }}</option>
                        <option
                            v-for="hero in heroTargets"
                            :key="hero.id"
                            :value="hero.id"
                        >
                            {{ hero.name }} (HP {{ hero.hp_current }}/{{ hero.hp_max }} • AC {{ hero.ac }})
                        </option>
                    </select>
                </div>
            </div>

            <div
                v-if="!activeCombatant.actions || activeCombatant.actions.length === 0"
                class="text-xs text-slate-400 italic"
            >
                {{ t('combat.noAttackActions') }}
            </div>

            <div v-else class="flex flex-wrap gap-2">
                <button
                    v-for="(act, idx) in activeCombatant.actions"
                    :key="idx"
                    type="button"
                    :disabled="applyingDamage || !selectedTargetId"
                    @click="executeMonsterAttack(activeCombatant, act)"
                    class="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-950/90 hover:bg-rose-500/20 border border-rose-500/35 hover:border-rose-400/70 text-xs transition cursor-pointer disabled:opacity-45"
                >
                    <AppIcon name="sword" icon-class="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span class="font-bold text-white">{{ localizeItemName(act) }}</span>
                    <span
                        v-if="act.hit_bonus !== null && act.hit_bonus !== undefined"
                        dir="ltr"
                        class="font-mono text-[11px] font-bold text-amber-300 inline-block"
                    >
                        {{ act.hit_bonus >= 0 ? `+${act.hit_bonus}` : act.hit_bonus }}
                    </span>
                    <span
                        v-if="act.damage_dice"
                        dir="ltr"
                        class="font-mono text-[11px] text-rose-300 inline-block"
                    >
                        {{ act.damage_dice }}
                    </span>
                    <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-rose-500 text-slate-950">
                        {{ t('combat.rollApplyBtn') }}
                    </span>
                </button>
            </div>
        </div>

        <!-- DM Edit Combatant Modal -->
        <Teleport to="body">
            <div
                v-if="editModalOpen && isDm"
                class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-sm"
                @click.self="closeEditCombatant"
            >
                <div class="w-full max-w-xl max-h-[90dvh] overflow-y-auto fantasy-card rounded-2xl border border-amber-500/40 bg-slate-950 p-4 sm:p-5 space-y-4 text-start shadow-2xl">
                    <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                        <h3 class="font-display text-base font-bold text-amber-300">
                            {{ t('combat.dmEditModalTitle') }}
                        </h3>
                        <button
                            type="button"
                            @click="closeEditCombatant"
                            class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <form @submit.prevent="saveEditCombatant" class="space-y-3.5">
                        <div class="space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmNameLabel') }}</label>
                            <input v-model.trim="editForm.name" type="text" required class="fantasy-input w-full px-3 py-2 rounded-xl text-xs" />
                        </div>

                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmHpCurrentLabel') }}</label>
                                <input v-model.number="editForm.hp_current" type="number" dir="ltr" min="0" max="9999" required class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs font-mono text-center" />
                            </div>
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmHpMaxLabel') }}</label>
                                <input v-model.number="editForm.hp_max" type="number" dir="ltr" min="1" max="9999" required class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs font-mono text-center" />
                            </div>
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmAcLabel') }}</label>
                                <input v-model.number="editForm.ac" type="number" dir="ltr" min="1" max="50" required class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs font-mono text-center" />
                            </div>
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmInitLabel') }}</label>
                                <input v-model.number="editForm.initiative" type="number" dir="ltr" min="-20" max="50" required class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs font-mono text-center" />
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-4 text-xs">
                            <label class="inline-flex items-center gap-2 cursor-pointer text-rose-200 font-semibold">
                                <input v-model="editForm.is_boss" type="checkbox" class="w-4 h-4 accent-rose-500" />
                                <span>{{ t('combat.dmBossToggle') }}</span>
                            </label>
                            <label class="inline-flex items-center gap-2 cursor-pointer text-violet-200 font-semibold">
                                <input v-model="editForm.is_hidden" type="checkbox" class="w-4 h-4 accent-violet-500" />
                                <span>{{ t('combat.dmHiddenToggle') }}</span>
                            </label>
                        </div>

                        <div class="space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmNotesLabel') }}</label>
                            <textarea v-model="editForm.notes" rows="2" dir="auto" :placeholder="t('combat.dmNotesPlaceholder')" class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"></textarea>
                        </div>

                        <div class="space-y-2 pt-2 border-t border-slate-800/80">
                            <div class="flex items-center justify-between">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-300">{{ t('combat.dmActionsTitle') }}</span>
                                <button
                                    type="button"
                                    @click="addEditAction"
                                    class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 transition cursor-pointer"
                                >
                                    {{ t('combat.dmAddActionBtn') }}
                                </button>
                            </div>
                            <div
                                v-for="(act, idx) in editForm.actions"
                                :key="'edit-act-' + idx"
                                class="grid grid-cols-12 gap-1.5 items-center bg-slate-900/70 border border-slate-800 p-2 rounded-xl"
                            >
                                <input v-model="act.name" type="text" required placeholder="Name" class="col-span-5 fantasy-input px-2 py-1 rounded-lg text-xs" />
                                <input v-model.number="act.hit_bonus" type="number" dir="ltr" placeholder="+4" class="col-span-2 fantasy-input px-1.5 py-1 rounded-lg text-xs font-mono text-center" />
                                <input v-model="act.damage_dice" type="text" dir="ltr" placeholder="1d8+2" class="col-span-4 fantasy-input px-2 py-1 rounded-lg text-xs font-mono text-center" />
                                <button
                                    type="button"
                                    @click="editForm.actions.splice(idx, 1)"
                                    class="col-span-1 flex items-center justify-center p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                                    :aria-label="t('common.delete')"
                                >
                                    <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        <div class="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                            <button
                                type="button"
                                :disabled="savingEdit"
                                @click="removeCombatant"
                                class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/40 text-rose-300 hover:text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                            >
                                <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                <span>{{ t('combat.dmRemoveCombatantBtn') }}</span>
                            </button>

                            <div class="flex items-center gap-2">
                                <button
                                    type="button"
                                    @click="closeEditCombatant"
                                    class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
                                >
                                    {{ t('common.cancel') }}
                                </button>
                                <button
                                    type="submit"
                                    :disabled="savingEdit"
                                    class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                                >
                                    {{ t('combat.dmSaveCombatantBtn') }}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </Teleport>

        <!-- DM Add Mid-Fight Enemy Modal -->
        <Teleport to="body">
            <div
                v-if="addEnemyOpen && isDm"
                class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-sm"
                @click.self="addEnemyOpen = false"
            >
                <div class="w-full max-w-md max-h-[90dvh] overflow-y-auto fantasy-card rounded-2xl border border-emerald-500/40 bg-slate-950 p-4 sm:p-5 space-y-4 text-start shadow-2xl">
                    <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                        <h3 class="font-display text-base font-bold text-emerald-300">
                            {{ t('combat.dmAddEnemyModalTitle') }}
                        </h3>
                        <button
                            type="button"
                            @click="addEnemyOpen = false"
                            class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
                        <button
                            type="button"
                            @click="addEnemyForm.mode = 'bestiary'"
                            class="py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
                            :class="addEnemyForm.mode === 'bestiary' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'"
                        >
                            {{ t('combat.dmAddFromBestiary') }}
                        </button>
                        <button
                            type="button"
                            @click="addEnemyForm.mode = 'inline'"
                            class="py-1.5 rounded-lg text-xs font-bold transition cursor-pointer"
                            :class="addEnemyForm.mode === 'inline' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'"
                        >
                            {{ t('combat.dmAddInline') }}
                        </button>
                    </div>

                    <form @submit.prevent="submitAddEnemy" class="space-y-3">
                        <template v-if="addEnemyForm.mode === 'bestiary'">
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('bestiary.title') }}</label>
                                <select v-model="addEnemyForm.monster_id" required class="fantasy-input w-full px-3 py-2 rounded-xl text-xs">
                                    <option v-for="m in monsters" :key="m.id" :value="m.id">
                                        {{ localizeItemName(m) }} (HP {{ m.hp_max }} • AC {{ m.ac }})
                                    </option>
                                </select>
                            </div>
                        </template>

                        <template v-else>
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmNameLabel') }}</label>
                                <input v-model.trim="addEnemyForm.name" type="text" required class="fantasy-input w-full px-3 py-2 rounded-xl text-xs" />
                            </div>
                            <div class="grid grid-cols-3 gap-2">
                                <div class="space-y-1">
                                    <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmHpMaxLabel') }}</label>
                                    <input v-model.number="addEnemyForm.hp_max" type="number" dir="ltr" min="1" max="9999" required class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center" />
                                </div>
                                <div class="space-y-1">
                                    <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmAcLabel') }}</label>
                                    <input v-model.number="addEnemyForm.ac" type="number" dir="ltr" min="1" max="50" required class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center" />
                                </div>
                                <div class="space-y-1">
                                    <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmInitLabel') }}</label>
                                    <input v-model.number="addEnemyForm.initiative_bonus" type="number" dir="ltr" min="-20" max="30" class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center" />
                                </div>
                            </div>
                            <label class="inline-flex items-center gap-2 cursor-pointer text-xs text-rose-200 font-semibold">
                                <input v-model="addEnemyForm.is_boss" type="checkbox" class="w-4 h-4 accent-rose-500" />
                                <span>{{ t('combat.dmBossToggle') }}</span>
                            </label>
                        </template>

                        <div class="grid grid-cols-2 gap-2.5">
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmCountLabel') }}</label>
                                <input v-model.number="addEnemyForm.count" type="number" dir="ltr" min="1" max="20" required class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs font-mono text-center" />
                            </div>
                            <div class="space-y-1">
                                <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmInitLabel') }} (opt.)</label>
                                <input v-model="addEnemyForm.initiative" type="number" dir="ltr" min="-20" max="50" class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs font-mono text-center" />
                            </div>
                        </div>

                        <label class="inline-flex items-center gap-2 cursor-pointer text-xs text-violet-200 font-semibold">
                            <input v-model="addEnemyForm.is_hidden" type="checkbox" class="w-4 h-4 accent-violet-500" />
                            <span>{{ t('combat.dmHiddenToggle') }}</span>
                        </label>

                        <div class="pt-3 border-t border-slate-800 flex justify-end gap-2">
                            <button
                                type="button"
                                @click="addEnemyOpen = false"
                                class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
                            >
                                {{ t('common.cancel') }}
                            </button>
                            <button
                                type="submit"
                                :disabled="addingEnemy"
                                class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-50"
                            >
                                {{ t('combat.dmAddEnemyBtn') }}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, reactive, computed, watch, inject, onMounted, onBeforeUnmount } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import HpBar from './HpBar.vue';
import { useI18n } from '../composables/useI18n';
import { randomDie, rollDiceExpression } from '../utils/rollHelpers';

const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const currentUser = inject('currentUser', ref(null));
const { t, localizeItemName, translateApiMessage } = useI18n();

const ECONOMY_SLOTS = [
    {
        key: 'action_used',
        short: 'A',
        tooltipKey: 'combat.economyAction',
        activeClass: 'bg-amber-500/15 border-amber-400/55 text-amber-200',
        dotClass: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]',
    },
    {
        key: 'bonus_used',
        short: 'BA',
        tooltipKey: 'combat.economyBonus',
        activeClass: 'bg-violet-500/15 border-violet-400/55 text-violet-200',
        dotClass: 'bg-violet-400 shadow-[0_0_6px_rgba(167,139,250,0.7)]',
    },
    {
        key: 'reaction_used',
        short: 'R',
        tooltipKey: 'combat.economyReaction',
        activeClass: 'bg-sky-500/15 border-sky-400/55 text-sky-200',
        dotClass: 'bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.7)]',
    },
    {
        key: 'movement_used',
        short: 'M',
        tooltipKey: 'combat.economyMovement',
        activeClass: 'bg-emerald-500/15 border-emerald-400/55 text-emerald-200',
        dotClass: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]',
    },
];

const canToggleEconomy = (unit) =>
    props.isDm ||
    (unit?.owner_user_id != null &&
        currentUser.value?.id != null &&
        Number(unit.owner_user_id) === Number(currentUser.value.id));

const toggleEconomy = async (unit, field) => {
    if (!canToggleEconomy(unit)) return;
    const prevValue = Boolean(unit[field]);
    const nextValue = !prevValue;
    // Optimistic UI update
    unit[field] = nextValue;
    try {
        const { data } = await api.patch(
            `/campaigns/${props.campaignId}/combat/combatants/${unit.id}/economy`,
            { [field]: nextValue }
        );
        applyPayload(data);
    } catch (err) {
        unit[field] = prevValue;
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.economyError'));
    }
};

const props = defineProps({
    campaignId: {
        type: [Number, String],
        required: true,
    },
    combatEnabled: {
        type: Boolean,
        default: true,
    },
    isDm: {
        type: Boolean,
        default: false,
    },
    monsters: {
        type: Array,
        default: () => [],
    },
    refreshNonce: {
        type: Number,
        default: 0,
    },
});

const emit = defineEmits(['combat-state-change', 'hp-updated']);

const combat = ref(null);
const combatants = ref([]);
const activeCombatantId = ref(null);
const advancing = ref(false);
const ending = ref(false);
const approvingReroll = ref(false);
const applyingDamage = ref(false);
const selectedTargetId = ref(null);
const updatingCombatantId = ref(null);
const hpStepMap = reactive({});

const editModalOpen = ref(false);
const savingEdit = ref(false);
const editingCombatantId = ref(null);
const editForm = reactive({
    name: '',
    hp_current: 10,
    hp_max: 10,
    ac: 10,
    initiative: 0,
    is_boss: false,
    is_hidden: false,
    notes: '',
    actions: [],
});

const addEnemyOpen = ref(false);
const addingEnemy = ref(false);
const addEnemyForm = reactive({
    mode: 'bestiary',
    monster_id: null,
    name: '',
    hp_max: 12,
    ac: 12,
    initiative_bonus: 0,
    initiative: '',
    count: 1,
    is_boss: false,
    is_hidden: false,
});

const getHpStep = (unitId) => {
    const val = hpStepMap[unitId];
    return val === undefined ? 5 : val;
};

const setHpStep = (unitId, raw) => {
    const parsed = parseInt(raw, 10);
    hpStepMap[unitId] = Number.isFinite(parsed) ? Math.max(0, Math.min(9999, parsed)) : 0;
};

const adjustCombatantHp = async (unit, delta) => {
    if (!props.isDm || !delta || updatingCombatantId.value === unit.id) return;
    updatingCombatantId.value = unit.id;
    try {
        const { data } = await api.patch(
            `/campaigns/${props.campaignId}/combat/combatants/${unit.id}`,
            { hp_delta: delta }
        );
        applyPayload(data);
        emit('hp-updated');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        updatingCombatantId.value = null;
    }
};

const setExactCombatantHp = async (unit, exactValue) => {
    if (!props.isDm || updatingCombatantId.value === unit.id) return;
    const safeVal = Math.max(0, Math.min(9999, parseInt(exactValue, 10) || 0));
    updatingCombatantId.value = unit.id;
    try {
        const { data } = await api.patch(
            `/campaigns/${props.campaignId}/combat/combatants/${unit.id}`,
            { hp_current: safeVal }
        );
        applyPayload(data);
        emit('hp-updated');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        updatingCombatantId.value = null;
    }
};

const openEditCombatant = (unit) => {
    editingCombatantId.value = unit.id;
    editForm.name = unit.name || '';
    editForm.hp_current = Number(unit.hp_current) || 0;
    editForm.hp_max = Math.max(1, Number(unit.hp_max) || 1);
    editForm.ac = Number(unit.ac) || 10;
    editForm.initiative = Number(unit.initiative) || 0;
    editForm.is_boss = Boolean(unit.is_boss);
    editForm.is_hidden = Boolean(unit.is_hidden);
    editForm.notes = unit.notes || '';
    editForm.actions = Array.isArray(unit.actions)
        ? unit.actions.map((a) => ({
              name: a.name || '',
              name_fa: a.name_fa || '',
              type: a.type || 'action',
              hit_bonus: a.hit_bonus ?? null,
              damage_dice: a.damage_dice || '',
              damage_type: a.damage_type || '',
              description: a.description || '',
          }))
        : [];
    editModalOpen.value = true;
};

const closeEditCombatant = () => {
    editModalOpen.value = false;
    editingCombatantId.value = null;
};

const addEditAction = () => {
    editForm.actions.push({
        name: '',
        name_fa: '',
        type: 'action',
        hit_bonus: 4,
        damage_dice: '1d6+2',
        damage_type: 'slashing',
        description: '',
    });
};

const saveEditCombatant = async () => {
    if (!props.isDm || !editingCombatantId.value || savingEdit.value) return;
    savingEdit.value = true;
    try {
        const cleanActions = editForm.actions
            .filter((a) => String(a.name || '').trim() !== '')
            .map((a) => ({
                name: String(a.name).trim(),
                name_fa: a.name_fa ? String(a.name_fa).trim() : null,
                type: ['action', 'reaction', 'bonus'].includes(a.type) ? a.type : 'action',
                hit_bonus:
                    a.hit_bonus === '' || a.hit_bonus === null || a.hit_bonus === undefined
                        ? null
                        : Number(a.hit_bonus),
                damage_dice: a.damage_dice ? String(a.damage_dice).trim() : null,
                damage_type: a.damage_type ? String(a.damage_type).trim() : null,
                description: a.description ? String(a.description).trim() : null,
            }));

        const { data } = await api.patch(
            `/campaigns/${props.campaignId}/combat/combatants/${editingCombatantId.value}`,
            {
                name: editForm.name,
                hp_current: Number(editForm.hp_current) || 0,
                hp_max: Math.max(1, Number(editForm.hp_max) || 1),
                ac: Number(editForm.ac) || 10,
                initiative: Number(editForm.initiative) || 0,
                is_boss: Boolean(editForm.is_boss),
                is_hidden: Boolean(editForm.is_hidden),
                notes: editForm.notes ? editForm.notes.trim() : null,
                actions: cleanActions,
            }
        );
        applyPayload(data);
        closeEditCombatant();
        toast?.success(t('combat.dmCombatantUpdatedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        savingEdit.value = false;
    }
};

const removeCombatant = async () => {
    if (!props.isDm || !editingCombatantId.value || savingEdit.value) return;
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('combat.dmRemoveConfirmTitle'),
              message: t('combat.dmRemoveConfirmMsg', { name: editForm.name }),
              confirmLabel: t('common.delete'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;
    if (!confirmed) return;

    savingEdit.value = true;
    try {
        const { data } = await api.delete(
            `/campaigns/${props.campaignId}/combat/combatants/${editingCombatantId.value}`
        );
        applyPayload(data);
        closeEditCombatant();
        toast?.success(t('combat.dmCombatantRemovedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        savingEdit.value = false;
    }
};

const openAddEnemyModal = () => {
    addEnemyForm.mode = props.monsters.length > 0 ? 'bestiary' : 'inline';
    addEnemyForm.monster_id = props.monsters[0]?.id ?? null;
    addEnemyForm.name = '';
    addEnemyForm.hp_max = 12;
    addEnemyForm.ac = 12;
    addEnemyForm.initiative_bonus = 0;
    addEnemyForm.initiative = '';
    addEnemyForm.count = 1;
    addEnemyForm.is_boss = false;
    addEnemyForm.is_hidden = false;
    addEnemyOpen.value = true;
};

const submitAddEnemy = async () => {
    if (!props.isDm || addingEnemy.value) return;
    addingEnemy.value = true;
    try {
        const payload = {
            count: Math.max(1, Math.min(20, Number(addEnemyForm.count) || 1)),
            is_hidden: Boolean(addEnemyForm.is_hidden),
        };
        if (addEnemyForm.initiative !== '' && addEnemyForm.initiative !== null) {
            payload.initiative = Number(addEnemyForm.initiative);
        }
        if (addEnemyForm.mode === 'bestiary' && addEnemyForm.monster_id) {
            payload.monster_id = Number(addEnemyForm.monster_id);
        } else {
            payload.name = addEnemyForm.name;
            payload.hp_max = Math.max(1, Number(addEnemyForm.hp_max) || 1);
            payload.ac = Math.max(1, Number(addEnemyForm.ac) || 10);
            payload.initiative_bonus = Number(addEnemyForm.initiative_bonus) || 0;
            payload.is_boss = Boolean(addEnemyForm.is_boss);
        }

        const { data } = await api.post(
            `/campaigns/${props.campaignId}/combat/combatants`,
            payload
        );
        applyPayload(data);
        addEnemyOpen.value = false;
        toast?.success(t('combat.dmCombatantAddedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        addingEnemy.value = false;
    }
};

let pollTimer = null;
let isFetching = false;

const activeCombatant = computed(() =>
    combatants.value.find((c) => c.id === activeCombatantId.value) || null
);

const heroTargets = computed(() =>
    combatants.value.filter((c) => !c.is_monster)
);

watch(
    heroTargets,
    (targets) => {
        if (targets.length === 0) {
            selectedTargetId.value = null;
            return;
        }
        const stillExists = targets.some((h) => h.id === selectedTargetId.value);
        if (!stillExists) {
            const standing = targets.find((h) => (h.hp_current ?? 1) > 0) || targets[0];
            selectedTargetId.value = standing.id;
        }
    },
    { immediate: true }
);

const displayName = (unit) => {
    if (!unit) return '';
    return unit.name_fa ? localizeItemName(unit) : unit.name;
};

const statusLabel = (status) => {
    if (status === 'hidden') return t('combat.hpHiddenLabel');
    if (['healthy', 'bloodied', 'critical', 'unconscious'].includes(status)) {
        return t(`hp.${status}`);
    }
    return t('combat.hpHiddenLabel');
};

const statusBadgeClass = (status) => {
    switch (status) {
        case 'unconscious':
            return 'bg-rose-500/20 border-rose-500/50 text-rose-300';
        case 'critical':
            return 'bg-rose-500/15 border-rose-500/40 text-rose-300';
        case 'bloodied':
            return 'bg-amber-500/15 border-amber-500/40 text-amber-300';
        case 'healthy':
            return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300';
        default:
            return 'bg-slate-900 border-slate-700 text-slate-400';
    }
};

const applyPayload = (data) => {
    combat.value = data?.combat || null;
    combatants.value = Array.isArray(data?.combatants) ? data.combatants : [];
    activeCombatantId.value = data?.active_combatant_id || null;
    emit('combat-state-change', {
        active: Boolean(combat.value && combat.value.status === 'active'),
        combat: combat.value,
        combatants: combatants.value,
        activeCombatantId: activeCombatantId.value,
    });
    scheduleNextPoll();
};

const fetchCombat = async () => {
    if (!props.campaignId || !props.combatEnabled || isFetching) return;
    isFetching = true;
    try {
        const { data } = await api.get(`/campaigns/${props.campaignId}/combat`);
        applyPayload(data);
    } catch (_) {
        // Silent fallback on background polling
        scheduleNextPoll();
    } finally {
        isFetching = false;
    }
};

const stopPolling = () => {
    if (pollTimer) {
        clearTimeout(pollTimer);
        pollTimer = null;
    }
};

const scheduleNextPoll = () => {
    stopPolling();
    if (!props.campaignId || !props.combatEnabled) return;
    const delay = combat.value && combat.value.status === 'active' ? 3500 : 8000;
    pollTimer = setTimeout(() => {
        if (typeof document === 'undefined' || document.visibilityState === 'visible') {
            fetchCombat();
        } else {
            scheduleNextPoll();
        }
    }, delay);
};

const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible' && props.combatEnabled) {
        fetchCombat();
    }
};

const approveReroll = async () => {
    if (!props.isDm || approvingReroll.value) return;
    approvingReroll.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/allow-reroll`);
        applyPayload(data);
        toast?.success(t('combat.rerollApprovedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.rerollApproveError'));
    } finally {
        approvingReroll.value = false;
    }
};

const advanceTurn = async () => {
    if (!props.isDm || advancing.value) return;
    advancing.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/next-turn`);
        applyPayload(data);
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.nextTurnError'));
    } finally {
        advancing.value = false;
    }
};

const endCombat = async () => {
    if (!props.isDm || ending.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('combat.endConfirmTitle'),
              message: t('combat.endConfirmMsg'),
              confirmLabel: t('combat.endConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    ending.value = true;
    try {
        await api.post(`/campaigns/${props.campaignId}/combat/end`);
        applyPayload({ combat: null, combatants: [], active_combatant_id: null });
        toast?.success(t('combat.endedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.endError'));
    } finally {
        ending.value = false;
    }
};

const executeMonsterAttack = async (attacker, action) => {
    if (!props.isDm || applyingDamage.value || !selectedTargetId.value) return;
    const target = heroTargets.value.find((h) => h.id === selectedTargetId.value);
    if (!target) return;

    const attackName = localizeItemName(action) || action.name;
    const attackerName = displayName(attacker);
    const hasHitBonus = action.hit_bonus !== null && action.hit_bonus !== undefined && action.hit_bonus !== '';

    let isHit = true;
    let isCrit = false;
    let isFumble = false;
    let hitTotal = null;

    if (hasHitBonus) {
        const bonus = Number(action.hit_bonus) || 0;
        const natural = randomDie(20);
        hitTotal = natural + bonus;
        isCrit = natural === 20;
        isFumble = natural === 1;
        isHit = isCrit || (!isFumble && hitTotal >= (Number(target.ac) || 10));

        // Log monster attack roll into campaign roll feed
        const modStr = bonus === 0 ? '' : bonus > 0 ? ` + ${bonus}` : ` - ${Math.abs(bonus)}`;
        api.post(`/campaigns/${props.campaignId}/rolls`, {
            character_name: attackerName,
            roll_label: `${attackName} → ${target.name}`,
            formula: `1d20 (${natural})${modStr}`,
            total: hitTotal,
            is_crit: isCrit,
            is_fumble: isFumble,
            is_private: false,
        }).catch(() => {});
    }

    if (!isHit) {
        toast?.info(
            t('combat.attackMissToast', {
                attacker: attackerName,
                target: target.name,
                attack: attackName,
                hit: hitTotal,
                ac: target.ac,
            })
        );
        return;
    }

    const dmgRoll = action.damage_dice
        ? rollDiceExpression(action.damage_dice, { isCrit })
        : null;
    const damage = dmgRoll ? dmgRoll.total : 0;

    applyingDamage.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/apply-damage`, {
            target_combatant_id: target.id,
            damage,
            attack_name: attackName,
        });
        applyPayload(data);
        emit('hp-updated');

        if (dmgRoll) {
            api.post(`/campaigns/${props.campaignId}/rolls`, {
                character_name: attackerName,
                roll_label: `${attackName} (${t('dice.damageSuffix')}) → ${target.name}`,
                formula: dmgRoll.formula,
                total: damage,
                is_crit: isCrit,
                is_fumble: false,
                is_private: false,
            }).catch(() => {});
        }

        if (hasHitBonus) {
            toast?.success(
                t('combat.attackResultToast', {
                    attacker: attackerName,
                    target: target.name,
                    attack: attackName,
                    hit: hitTotal,
                    ac: target.ac,
                    damage,
                })
            );
        } else {
            toast?.success(t('combat.damageAppliedToast', { damage, target: target.name }));
        }
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.applyDamageError'));
    } finally {
        applyingDamage.value = false;
    }
};

watch(
    () => [props.campaignId, props.combatEnabled, props.refreshNonce],
    () => {
        if (!props.combatEnabled) {
            stopPolling();
            applyPayload({ combat: null, combatants: [], active_combatant_id: null });
        } else {
            fetchCombat();
        }
    },
    { immediate: true }
);

onMounted(() => {
    if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', handleVisibilityChange);
    }
});

onBeforeUnmount(() => {
    stopPolling();
    if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
    }
});
</script>
