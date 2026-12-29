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

            <!-- DM Turn & End Controls + Ally/Summon Button -->
            <div class="flex flex-wrap items-center gap-2 shrink-0 ms-auto">
                <button
                    v-if="isDm || myOwnedPlayerSheets.length > 0"
                    type="button"
                    @click="addAllyOpen = true"
                    class="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-400/45 text-teal-200 font-bold text-xs transition cursor-pointer"
                >
                    <AppIcon name="shield" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('allies.addAllyBtn') }}</span>
                </button>

                <template v-if="isDm">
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
                </template>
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
                                    v-if="unit.role === 'ally'"
                                    class="inline-flex items-center gap-0.5 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-teal-200"
                                >
                                    {{ t('allies.badge') }}
                                </span>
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
                            <button
                                type="button"
                                @click.stop="unit.avatar_url ? openTokenLightbox(unit.avatar_url, displayName(unit)) : null"
                                class="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center shrink-0 border-2 shadow-sm"
                                :class="[
                                    unit.avatar_url ? 'cursor-zoom-in' : 'cursor-default',
                                    unit.is_boss
                                        ? 'border-rose-400 bg-rose-950/60 text-rose-200'
                                        : unit.role === 'ally'
                                          ? 'border-teal-400/75 bg-teal-950/60 text-teal-200'
                                          : unit.is_monster
                                            ? 'border-rose-500/50 bg-slate-900 text-rose-300'
                                            : 'border-emerald-500/55 bg-emerald-950/50 text-emerald-200',
                                ]"
                            >
                                <img
                                    v-if="unit.avatar_url"
                                    :src="unit.avatar_url"
                                    :alt="displayName(unit)"
                                    class="w-full h-full object-cover"
                                />
                                <AppIcon
                                    v-else-if="unit.role === 'ally'"
                                    name="shield"
                                    icon-class="w-4 h-4 text-teal-300"
                                />
                                <AppIcon
                                    v-else-if="unit.is_monster"
                                    name="skull"
                                    icon-class="w-4 h-4 text-rose-400"
                                />
                                <span v-else class="text-xs font-bold uppercase">
                                    {{ displayName(unit).charAt(0) || 'H' }}
                                </span>
                            </button>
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

                        <!-- Cover Quick Selector -->
                        <div class="flex items-center justify-between gap-1.5 text-[10px]">
                            <span class="text-slate-400 font-semibold shrink-0">
                                {{ t('combat.coverQuickLabel') }}
                            </span>
                            <select
                                :value="unit.active_cover || 'none'"
                                :disabled="!canToggleEconomy(unit)"
                                @change="updateCombatantCover(unit, $event.target.value)"
                                class="fantasy-input h-6 px-1.5 rounded-lg text-[10px] font-semibold min-w-0 max-w-[110px] disabled:opacity-70"
                                :class="
                                    (unit.active_cover || 'none') !== 'none'
                                        ? 'border-sky-500/50 text-sky-300 bg-sky-950/30'
                                        : 'text-slate-300 bg-slate-900 border-slate-700/80'
                                "
                            >
                                <option value="none">{{ t('combat.coverNoneShort') }}</option>
                                <option value="half">{{ t('combat.coverHalfShort') }}</option>
                                <option value="three-quarters">{{ t('combat.coverThreeQShort') }}</option>
                                <option value="full">{{ t('combat.coverFullShort') }}</option>
                            </select>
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
            class="px-4 py-3 border-t border-amber-500/30 bg-amber-500/10 space-y-2.5"
        >
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div class="flex flex-wrap items-center gap-2 text-xs min-w-0">
                    <span class="inline-flex items-center gap-1 font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 shrink-0">
                        <AppIcon name="d20" icon-class="w-3 h-3" />
                        <span>{{ t('combat.pendingBannerPrefix') }}</span>
                    </span>

                    <span class="font-bold text-white">
                        {{ combat.pending_action.actor_name }}
                    </span>
                    <span
                        v-if="(combat.pending_action.attacks_max_this_turn ?? 1) > 1 && (combat.pending_action.attacks_used_this_turn ?? 0) > 0"
                        class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0"
                        :class="
                            combat.pending_action.attacks_used_this_turn >= combat.pending_action.attacks_max_this_turn
                                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                                : 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                        "
                    >
                        <span>{{ t('combat.attacksCounterLabel') }}:</span>
                        <span dir="ltr" class="font-mono tabular-nums inline-block">
                            {{ combat.pending_action.attacks_used_this_turn }} / {{ combat.pending_action.attacks_max_this_turn }}
                        </span>
                    </span>
                    <span class="text-slate-400">→</span>
                    <span class="font-semibold text-amber-200">
                        {{ combat.pending_action.action_name }}
                    </span>
                    <span v-if="combat.pending_action.target_name" class="text-slate-300">
                        {{ t('combat.pendingTargetOn', { target: combat.pending_action.target_name }) }}
                    </span>

                    <!-- Outcome Resolution Badge -->
                    <span
                        v-if="combat.pending_action.outcome && outcomeBadgeInfo(combat.pending_action.outcome)"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border"
                        :class="outcomeBadgeInfo(combat.pending_action.outcome).cls"
                    >
                        {{ outcomeBadgeInfo(combat.pending_action.outcome).label }}
                    </span>

                    <!-- Auto Trait Result Badge (Resist / Immune / Vulnerable / Ignored) -->
                    <span
                        v-if="combat.pending_action.trait_applied === 'immune'"
                        dir="ltr"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 border border-cyan-400/55 text-cyan-200"
                    >
                        {{ t('traits.autoImmuneBadge') }}
                    </span>
                    <span
                        v-else-if="combat.pending_action.trait_applied === 'resist'"
                        dir="ltr"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 border border-amber-400/55 text-amber-200"
                    >
                        {{ t('traits.autoResistBadge') }}
                    </span>
                    <span
                        v-else-if="combat.pending_action.trait_applied === 'vulnerable'"
                        dir="ltr"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-rose-500/20 border border-rose-400/55 text-rose-200"
                    >
                        {{ t('traits.autoVulnBadge') }}
                    </span>
                    <span
                        v-else-if="combat.pending_action.trait_applied === 'resist_and_vuln'"
                        dir="ltr"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-slate-800 border border-slate-500 text-slate-200"
                    >
                        {{ t('traits.autoCancelBadge') }}
                    </span>
                    <span
                        v-if="combat.pending_action.ignored_resistance"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-violet-500/20 border border-violet-400/55 text-violet-200"
                    >
                        {{ t('traits.resistIgnoredBadge') }}
                    </span>

                    <!-- Save DC Badge -->
                    <span
                        v-if="combat.pending_action.roll_type === 'save' && combat.pending_action.save_dc"
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md bg-violet-500/15 border border-violet-400/40 font-mono font-bold text-violet-200 inline-block"
                    >
                        {{ t('combat.saveDcBadge', { ability: combat.pending_action.save_ability || 'SAVE', dc: combat.pending_action.save_dc }) }}
                    </span>

                    <!-- Cover Bonus Note -->
                    <span
                        v-if="(combat.pending_action.cover_bonus ?? 0) > 0"
                        dir="ltr"
                        class="px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-400/35 font-mono text-[10px] font-bold text-sky-300 inline-block"
                    >
                        +{{ combat.pending_action.cover_bonus }} {{ t('combat.coverQuickLabel') }}
                    </span>

                    <span
                        v-if="combat.pending_action.attack_total !== null && combat.pending_action.attack_total !== undefined"
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md bg-slate-950/90 border border-slate-700 font-mono font-bold text-amber-300 tabular-nums inline-block"
                    >
                        {{ t('combat.pendingHit', { total: combat.pending_action.attack_total }) }}
                        <template v-if="isDm && combat.pending_action.effective_ac_snapshot">
                            / AC {{ combat.pending_action.effective_ac_snapshot }}
                        </template>
                    </span>

                    <span
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md border font-mono font-bold tabular-nums inline-block"
                        :class="
                            combat.pending_action.roll_type === 'heal'
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : ['miss', 'fumble_miss', 'save_zero'].includes(combat.pending_action.outcome)
                                  ? 'bg-slate-900 border-slate-700 text-slate-400 line-through'
                                  : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                        "
                    >
                        {{
                            combat.pending_action.roll_type === 'heal'
                                ? t('combat.pendingHeal', { total: pendingResolvedAmount })
                                : t('combat.pendingDamage', { total: pendingResolvedAmount })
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

                    <button
                        v-if="isDm && activeCombatant && activeCombatant.is_monster"
                        type="button"
                        :disabled="applyingDamage"
                        @click="commitMonsterTurn"
                        class="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer disabled:opacity-50 shadow-sm"
                        :class="
                            ['miss', 'fumble_miss', 'save_zero'].includes(combat.pending_action.outcome)
                                ? 'bg-slate-700 hover:bg-slate-600 text-slate-100'
                                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                        "
                    >
                        <AppIcon name="check" icon-class="w-3.5 h-3.5" />
                        <span>{{ ['miss', 'fumble_miss', 'save_zero'].includes(combat.pending_action.outcome) ? t('combat.endTurnMissBtn') : t('combat.applyDraftBtn') }}</span>
                    </button>
                </div>
            </div>

            <!-- Save Resolution Controls (DM or Targeted Player) -->
            <div
                v-if="combat.pending_action.roll_type === 'save' && canResolvePendingSave"
                class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/70"
            >
                <button
                    type="button"
                    :disabled="resolvingMod"
                    @click="rollTargetSave"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-500/20 hover:bg-violet-500 border border-violet-400/50 text-violet-200 hover:text-white text-[11px] font-bold transition cursor-pointer disabled:opacity-45"
                >
                    <AppIcon name="d20" icon-class="w-3 h-3" />
                    <span>{{ t('combat.saveRollTargetBtn') }}</span>
                </button>
                <button
                    type="button"
                    :disabled="resolvingMod"
                    @click="resolvePendingSave('fail')"
                    class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer disabled:opacity-45"
                    :class="combat.pending_action.save_result === 'fail' ? 'bg-rose-500 border-rose-400 text-white' : 'bg-slate-900 border-rose-500/35 text-rose-300 hover:bg-rose-500/20'"
                >
                    {{ t('combat.saveFailBtn') }}
                </button>
                <button
                    type="button"
                    :disabled="resolvingMod"
                    @click="resolvePendingSave('half')"
                    class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer disabled:opacity-45"
                    :class="combat.pending_action.save_result === 'half' ? 'bg-amber-500 border-amber-400 text-slate-950' : 'bg-slate-900 border-amber-500/35 text-amber-300 hover:bg-amber-500/20'"
                >
                    {{ t('combat.saveHalfBtn') }}
                </button>
                <button
                    type="button"
                    :disabled="resolvingMod"
                    @click="resolvePendingSave('zero')"
                    class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer disabled:opacity-45"
                    :class="combat.pending_action.save_result === 'zero' ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'bg-slate-900 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/20'"
                >
                    {{ t('combat.saveZeroBtn') }}
                </button>
            </div>

            <!-- DM Damage Multipliers & Hit/Miss Override -->
            <div
                v-if="isDm && combat.pending_action.roll_type !== 'utility'"
                class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/70"
            >
                <div class="flex flex-wrap items-center gap-1" dir="ltr">
                    <span class="text-[10px] font-bold text-slate-400 uppercase me-1">
                        {{ t('combat.multLabel') }}:
                    </span>
                    <button
                        v-for="m in MULTIPLIER_OPTIONS"
                        :key="m.val"
                        type="button"
                        :disabled="resolvingMod"
                        @click="applyPendingModifier({ damage_multiplier: m.val })"
                        class="px-2 py-0.5 rounded-lg border text-[10px] font-bold transition cursor-pointer disabled:opacity-45"
                        :class="
                            Number(combat.pending_action.damage_multiplier ?? 1) === m.val
                                ? 'bg-amber-400 border-amber-300 text-slate-950'
                                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-500/45'
                        "
                    >
                        {{ t(m.labelKey) }}
                    </button>
                </div>

                <div
                    v-if="combat.pending_action.roll_type === 'attack'"
                    class="flex flex-wrap items-center gap-1"
                >
                    <button
                        type="button"
                        :disabled="resolvingMod"
                        @click="applyPendingModifier({ override_outcome: 'hit' })"
                        class="px-2 py-0.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 border border-emerald-500/40 text-emerald-300 hover:text-slate-950 text-[10px] font-bold transition cursor-pointer disabled:opacity-45"
                    >
                        {{ t('combat.overrideHitBtn') }}
                    </button>
                    <button
                        type="button"
                        :disabled="resolvingMod"
                        @click="applyPendingModifier({ override_outcome: 'crit' })"
                        class="px-2 py-0.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-[10px] font-bold transition cursor-pointer disabled:opacity-45"
                    >
                        {{ t('combat.overrideCritBtn') }}
                    </button>
                    <button
                        type="button"
                        :disabled="resolvingMod"
                        @click="applyPendingModifier({ override_outcome: 'miss' })"
                        class="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-rose-500/25 border border-slate-600 hover:border-rose-400/50 text-slate-200 hover:text-rose-200 text-[10px] font-bold transition cursor-pointer disabled:opacity-45"
                    >
                        {{ t('combat.overrideMissBtn') }}
                    </button>
                </div>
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

                <div class="flex flex-wrap items-center gap-2">
                    <div dir="ltr" class="inline-flex rounded-lg bg-slate-950 border border-slate-800 p-0.5 text-[10px] font-bold">
                        <button
                            v-for="m in ['normal', 'advantage', 'disadvantage']"
                            :key="m"
                            type="button"
                            @click="monsterRollMode = m"
                            class="px-2 py-1 rounded-md transition cursor-pointer"
                            :class="
                                monsterRollMode === m
                                    ? m === 'advantage'
                                        ? 'bg-emerald-500/25 text-emerald-300'
                                        : m === 'disadvantage'
                                          ? 'bg-rose-500/25 text-rose-300'
                                          : 'bg-amber-500/25 text-amber-300'
                                    : 'text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ m === 'normal' ? t('dice.modeNormal') : m === 'advantage' ? t('dice.modeAdv') : t('dice.modeDis') }}
                        </button>
                    </div>
                    <label class="text-[11px] font-semibold text-slate-400 shrink-0">
                        {{ t('combat.selectTargetLabel') }}:
                    </label>
                    <select
                        v-model="selectedTargetId"
                        class="fantasy-input px-3 py-1.5 rounded-xl text-xs min-w-[170px]"
                    >
                        <option :value="null" disabled>{{ t('combat.noTargetOption') }}</option>
                        <optgroup
                            v-if="heroTargets.length > 0"
                            :label="t('combat.dmTargetGroupHeroes')"
                        >
                            <option
                                v-for="hero in heroTargets"
                                :key="hero.id"
                                :value="hero.id"
                            >
                                {{ hero.name }} (HP {{ hero.hp_current }}/{{ hero.hp_max }} • AC {{ hero.ac }})
                            </option>
                        </optgroup>
                        <optgroup
                            v-if="otherMonsterTargets.length > 0"
                            :label="t('combat.dmTargetGroupMonsters')"
                        >
                            <option
                                v-for="foe in otherMonsterTargets"
                                :key="foe.id"
                                :value="foe.id"
                            >
                                {{ displayName(foe) }} (HP {{ foe.hp_current }}/{{ foe.hp_max }} • AC {{ foe.ac }})
                            </option>
                        </optgroup>
                    </select>
                </div>
            </div>

            <div
                v-if="activeCombatant.actions && activeCombatant.actions.length > 0"
                class="flex flex-wrap items-center gap-2"
            >
                <button
                    v-for="(act, idx) in activeCombatant.actions"
                    :key="idx"
                    type="button"
                    :disabled="applyingDamage || !selectedTargetId"
                    @click="executeMonsterAttack(activeCombatant, act)"
                    class="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl text-xs transition cursor-pointer disabled:opacity-45 border"
                    :class="
                        inferActionRollType(act) === 'heal'
                            ? 'bg-slate-950/90 hover:bg-emerald-500/20 border-emerald-500/35 hover:border-emerald-400/70'
                            : inferActionRollType(act) === 'save'
                              ? 'bg-slate-950/90 hover:bg-violet-500/20 border-violet-500/35 hover:border-violet-400/70'
                              : 'bg-slate-950/90 hover:bg-rose-500/20 border-rose-500/35 hover:border-rose-400/70'
                    "
                >
                    <AppIcon
                        :name="
                            inferActionRollType(act) === 'heal'
                                ? 'heart'
                                : inferActionRollType(act) === 'save'
                                  ? 'sparkles'
                                  : inferActionRollType(act) === 'utility'
                                    ? 'scroll'
                                    : 'sword'
                        "
                        :icon-class="
                            inferActionRollType(act) === 'heal'
                                ? 'w-3.5 h-3.5 text-emerald-400 shrink-0'
                                : inferActionRollType(act) === 'save'
                                  ? 'w-3.5 h-3.5 text-violet-400 shrink-0'
                                  : 'w-3.5 h-3.5 text-rose-400 shrink-0'
                        "
                    />
                    <span class="font-bold text-white">{{ localizeItemName(act) }}</span>
                    <span
                        v-if="act.type === 'bonus' || act.type === 'reaction'"
                        dir="ltr"
                        class="text-[9px] font-extrabold uppercase px-1 py-0.5 rounded bg-slate-800 text-amber-300"
                    >
                        {{ act.type === 'bonus' ? 'BA' : 'R' }}
                    </span>
                    <span
                        v-if="inferActionRollType(act) === 'attack' && act.hit_bonus !== null && act.hit_bonus !== undefined"
                        dir="ltr"
                        class="font-mono text-[11px] font-bold text-amber-300 inline-block"
                    >
                        {{ act.hit_bonus >= 0 ? `+${act.hit_bonus}` : act.hit_bonus }}
                    </span>
                    <span
                        v-else-if="inferActionRollType(act) === 'save' && act.save_dc"
                        dir="ltr"
                        class="font-mono text-[11px] font-bold text-violet-300 inline-block"
                    >
                        {{ (act.save_ability || 'DEX').toUpperCase() }} DC {{ act.save_dc }}
                    </span>
                    <span
                        v-if="act.damage_dice"
                        dir="ltr"
                        class="font-mono text-[11px] inline-block"
                        :class="inferActionRollType(act) === 'heal' ? 'text-emerald-300' : 'text-rose-300'"
                    >
                        {{ act.damage_dice }}
                    </span>
                    <span
                        class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded text-slate-950"
                        :class="
                            inferActionRollType(act) === 'heal'
                                ? 'bg-emerald-400'
                                : inferActionRollType(act) === 'save'
                                  ? 'bg-violet-400'
                                  : 'bg-rose-500'
                        "
                    >
                        {{
                            inferActionRollType(act) === 'heal'
                                ? t('combat.actionRollHealBtn')
                                : inferActionRollType(act) === 'save'
                                  ? t('combat.actionRollSaveBtn')
                                  : inferActionRollType(act) === 'damage'
                                    ? t('combat.actionRollDmgBtn')
                                    : inferActionRollType(act) === 'utility'
                                      ? t('combat.actionRollUtilBtn')
                                      : t('combat.rollApplyBtn')
                        }}
                    </span>
                </button>
                <button
                    type="button"
                    @click="adHocOpen = !adHocOpen"
                    class="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                    :class="
                        adHocOpen
                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                            : 'bg-slate-950/75 hover:bg-slate-900 border-slate-700 hover:border-amber-400/50 text-amber-300'
                    "
                >
                    <AppIcon :name="adHocOpen ? 'x' : 'plus'" icon-class="w-3.5 h-3.5" />
                    <span>{{ adHocOpen ? t('combat.adHocHideBtn') : t('combat.adHocToggleBtn') }}</span>
                </button>
            </div>

            <!-- Inline Quick / Ad-Hoc Attack Form -->
            <form
                v-if="!activeCombatant.actions || activeCombatant.actions.length === 0 || adHocOpen"
                @submit.prevent="rollAdHocAttack(activeCombatant)"
                class="rounded-xl bg-slate-950/75 border border-amber-500/25 p-2.5 sm:p-3 space-y-2"
            >
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-amber-200 flex items-center gap-1.5">
                        <AppIcon name="d20" icon-class="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{{ t('combat.adHocTitle') }}</span>
                    </span>
                    <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer select-none">
                        <input
                            v-model="adHocForm.save_to_monster"
                            type="checkbox"
                            class="w-3.5 h-3.5 accent-amber-500"
                        />
                        <span>{{ t('combat.adHocSaveToMonster') }}</span>
                    </label>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end">
                    <div class="col-span-2 sm:col-span-4 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocNameLabel') }}</label>
                        <input
                            v-model.trim="adHocForm.name"
                            type="text"
                            dir="auto"
                            :placeholder="t('combat.adHocNamePlaceholder')"
                            class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-2 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocAtkBonusLabel') }}</label>
                        <input
                            v-model.number="adHocForm.hit_bonus"
                            type="number"
                            dir="ltr"
                            min="-20"
                            max="40"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center tabular-nums"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-2 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocDamageLabel') }}</label>
                        <input
                            v-model.trim="adHocForm.damage_dice"
                            type="text"
                            dir="ltr"
                            :placeholder="t('combat.adHocDamagePlaceholder')"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-2 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocTypeLabel') }}</label>
                        <select
                            v-model="adHocForm.damage_type"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                        >
                            <option value="">{{ t('combat.adHocTypeNone') }}</option>
                            <option
                                v-for="dtype in MONSTER_DAMAGE_TYPES"
                                :key="dtype"
                                :value="dtype"
                            >
                                {{ localizeDamageType(dtype) }}
                            </option>
                        </select>
                    </div>
                    <div class="col-span-1 sm:col-span-2">
                        <button
                            type="submit"
                            :disabled="applyingDamage || !selectedTargetId"
                            class="w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                        >
                            <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('combat.adHocRollBtn') }}</span>
                        </button>
                    </div>
                </div>
            </form>
        </div>

        <!-- Active Ally / Summon Action & Turn Control Bar (Works on Campaign View & Sheet View) -->
        <div
            v-if="canControlActiveAlly && activeCombatant"
            class="px-4 py-3 border-t border-emerald-500/35 bg-emerald-950/20 space-y-3 text-start"
        >
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div class="flex flex-wrap items-center gap-2 min-w-0">
                    <AppIcon name="shield" icon-class="w-4 h-4 text-emerald-400 shrink-0" />
                    <span class="text-xs font-bold text-emerald-200 truncate">
                        {{ t('allies.controlBarTitle', { name: displayName(activeCombatant) }) }}
                    </span>
                    <span class="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/45 text-emerald-300">
                        {{ t('allies.badge') }}
                    </span>
                    <!-- Interactive Action / Bonus / Reaction dots -->
                    <div class="inline-flex items-center gap-1" dir="ltr">
                        <button
                            v-for="dot in [
                                { key: 'action_used', label: 'A', cls: 'bg-emerald-400 border-emerald-300' },
                                { key: 'bonus_used', label: 'B', cls: 'bg-amber-400 border-amber-300' },
                                { key: 'reaction_used', label: 'R', cls: 'bg-sky-400 border-sky-300' },
                            ]"
                            :key="dot.key"
                            type="button"
                            @click="toggleEconomy(activeCombatant, dot.key)"
                            class="w-5 h-5 rounded-full text-[9px] font-mono font-extrabold border flex items-center justify-center transition cursor-pointer"
                            :class="
                                activeCombatant[dot.key]
                                    ? 'bg-slate-900 border-slate-700 text-slate-500 line-through'
                                    : `${dot.cls} text-slate-950`
                            "
                        >
                            {{ dot.label }}
                        </button>
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <!-- Roll mode -->
                    <div dir="ltr" class="inline-flex rounded-lg bg-slate-950 border border-slate-800 p-0.5 text-[10px] font-bold">
                        <button
                            v-for="m in ['normal', 'advantage', 'disadvantage']"
                            :key="'ally-mode-' + m"
                            type="button"
                            @click="monsterRollMode = m"
                            class="px-2 py-1 rounded-md transition cursor-pointer"
                            :class="
                                monsterRollMode === m
                                    ? m === 'advantage'
                                        ? 'bg-emerald-500/25 text-emerald-300'
                                        : m === 'disadvantage'
                                          ? 'bg-rose-500/25 text-rose-300'
                                          : 'bg-amber-500/25 text-amber-300'
                                    : 'text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ m === 'normal' ? t('dice.modeNormal') : m === 'advantage' ? t('dice.modeAdv') : t('dice.modeDis') }}
                        </button>
                    </div>

                    <button
                        type="button"
                        :disabled="advancing"
                        @click="endActiveAllyTurn"
                        class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                    >
                        <span>{{ t('combat.endTurnBtn') }}</span>
                    </button>
                    <button
                        type="button"
                        :disabled="advancing"
                        @click="skipActiveAllyTurn"
                        class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold transition cursor-pointer disabled:opacity-45"
                    >
                        <span>{{ t('combat.skipTurnBtn') }}</span>
                    </button>
                </div>
            </div>

            <!-- Target Selector -->
            <div class="flex flex-wrap items-center gap-2">
                <label class="text-[11px] font-semibold text-slate-300 shrink-0">
                    {{ t('combat.selectTargetLabel') }}:
                </label>
                <select
                    v-model="allyTargetId"
                    class="fantasy-input px-3 py-1.5 rounded-xl text-xs min-w-[180px]"
                >
                    <option :value="null" disabled>{{ t('combat.noTargetOption') }}</option>
                    <optgroup v-if="allyEnemyTargets.length > 0" :label="t('combat.dmTargetGroupMonsters')">
                        <option
                            v-for="foe in allyEnemyTargets"
                            :key="'af-' + foe.id"
                            :value="foe.id"
                        >
                            {{ displayName(foe) }} ({{ statusLabel(foe.hp_status) }}{{ foe.hp_current !== null ? ` • ${foe.hp_current}/${foe.hp_max}` : '' }})
                        </option>
                    </optgroup>
                    <optgroup v-if="allyFriendlyTargets.length > 0" :label="t('allies.targetGroupAllies')">
                        <option
                            v-for="fr in allyFriendlyTargets"
                            :key="'al-' + fr.id"
                            :value="fr.id"
                        >
                            {{ displayName(fr) }}{{ fr.hp_current !== null ? ` (${fr.hp_current}/${fr.hp_max})` : '' }}
                        </option>
                    </optgroup>
                </select>
            </div>

            <!-- Ally Action Buttons + Ad-Hoc Toggle -->
            <div class="flex flex-wrap items-center gap-2">
                <button
                    v-for="(act, aIdx) in activeCombatant.actions || []"
                    :key="`ally-act-${aIdx}`"
                    type="button"
                    :disabled="applyingDamage || !allyTargetId"
                    @click="executeAllyAction(activeCombatant, act)"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer disabled:opacity-45"
                    :class="
                        inferActionRollType(act) === 'heal'
                            ? 'bg-emerald-500/15 hover:bg-emerald-500 border-emerald-400/50 text-emerald-200 hover:text-slate-950'
                            : 'bg-teal-500/15 hover:bg-teal-500 border-teal-400/50 text-teal-200 hover:text-slate-950'
                    "
                >
                    <AppIcon :name="inferActionRollType(act) === 'heal' ? 'heart' : 'sword'" icon-class="w-3.5 h-3.5" />
                    <span>{{ localizeItemName(act) || act.name }}</span>
                    <span dir="ltr" class="font-mono text-[10px] opacity-90 inline-block">
                        {{ act.hit_bonus !== null && act.hit_bonus !== undefined ? `(${Number(act.hit_bonus) >= 0 ? '+' : ''}${act.hit_bonus}${act.damage_dice ? ` · ${act.damage_dice}` : ''})` : act.damage_dice ? `(${act.damage_dice})` : '' }}
                    </span>
                </button>

                <button
                    type="button"
                    @click="allyAdHocOpen = !allyAdHocOpen"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                    :class="
                        allyAdHocOpen
                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-400/50 hover:text-emerald-200'
                    "
                >
                    <AppIcon :name="allyAdHocOpen ? 'x' : 'plus'" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('allies.adHocBtn') }}</span>
                </button>
            </div>

            <!-- Inline Ad-Hoc Ally Action Form -->
            <form
                v-if="!activeCombatant.actions || activeCombatant.actions.length === 0 || allyAdHocOpen"
                @submit.prevent="rollAllyAdHoc(activeCombatant)"
                class="rounded-xl bg-slate-950/75 border border-emerald-500/30 p-3 grid grid-cols-2 sm:grid-cols-6 gap-2 items-end"
            >
                <div class="col-span-2 sm:col-span-2 space-y-1">
                    <label class="block text-[10px] text-slate-400">{{ t('combat.adHocNameLabel') }}</label>
                    <input
                        v-model.trim="allyAdHocForm.name"
                        type="text"
                        dir="auto"
                        :placeholder="t('combat.adHocNamePlaceholder')"
                        class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                    />
                </div>
                <div class="space-y-1">
                    <label class="block text-[10px] text-slate-400">{{ t('allies.rollTypeLabel') }}</label>
                    <select v-model="allyAdHocForm.roll_type" class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs">
                        <option value="attack">{{ t('combat.outcomeHit') }}</option>
                        <option value="heal">{{ t('combat.outcomeHeal') }}</option>
                        <option value="damage">{{ t('equipment.damageLabel') }}</option>
                    </select>
                </div>
                <div class="space-y-1">
                    <label class="block text-[10px] text-slate-400">{{ t('combat.adHocAtkBonusLabel') }}</label>
                    <input
                        v-model.number="allyAdHocForm.hit_bonus"
                        type="number"
                        dir="ltr"
                        :disabled="allyAdHocForm.roll_type !== 'attack'"
                        class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center disabled:opacity-45"
                    />
                </div>
                <div class="space-y-1">
                    <label class="block text-[10px] text-slate-400">{{ t('combat.adHocDamageLabel') }}</label>
                    <input
                        v-model.trim="allyAdHocForm.damage_dice"
                        type="text"
                        dir="ltr"
                        :placeholder="t('combat.adHocDamagePlaceholder')"
                        class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono"
                    />
                </div>
                <button
                    type="submit"
                    :disabled="applyingDamage || !allyTargetId"
                    class="col-span-2 sm:col-span-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                >
                    {{ t('combat.adHocRollBtn') }}
                </button>
            </form>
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

                        <!-- Damage & Condition Traits (Live Edit) -->
                        <TraitPicker
                            v-model:resistances="editForm.resistances"
                            v-model:immunities="editForm.immunities"
                            v-model:vulnerabilities="editForm.vulnerabilities"
                            v-model:condition-immunities="editForm.condition_immunities"
                            :default-open="
                                editForm.resistances.length > 0 ||
                                editForm.immunities.length > 0 ||
                                editForm.vulnerabilities.length > 0 ||
                                editForm.condition_immunities.length > 0
                            "
                        />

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
                            <div class="rounded-xl bg-slate-900/70 border border-slate-800 p-2.5 space-y-2">
                                <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    {{ t('combat.defaultAttackOptionalTitle') }}
                                </p>
                                <div class="grid grid-cols-2 gap-2">
                                    <div class="col-span-2 space-y-0.5">
                                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocNameLabel') }}</label>
                                        <input
                                            v-model.trim="addEnemyForm.attack_name"
                                            type="text"
                                            dir="auto"
                                            :placeholder="t('combat.defaultAttackNamePlaceholder')"
                                            class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                                        />
                                    </div>
                                    <div class="space-y-0.5">
                                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocAtkBonusLabel') }}</label>
                                        <input
                                            v-model.number="addEnemyForm.attack_hit_bonus"
                                            type="number"
                                            dir="ltr"
                                            min="-20"
                                            max="40"
                                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                                        />
                                    </div>
                                    <div class="space-y-0.5">
                                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocDamageLabel') }}</label>
                                        <input
                                            v-model.trim="addEnemyForm.attack_damage_dice"
                                            type="text"
                                            dir="ltr"
                                            :placeholder="t('combat.adHocDamagePlaceholder')"
                                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                                        />
                                    </div>
                                    <div class="col-span-2 space-y-0.5">
                                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocTypeLabel') }}</label>
                                        <select
                                            v-model="addEnemyForm.attack_damage_type"
                                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                                        >
                                            <option value="">{{ t('combat.adHocTypeNone') }}</option>
                                            <option
                                                v-for="dtype in MONSTER_DAMAGE_TYPES"
                                                :key="dtype"
                                                :value="dtype"
                                            >
                                                {{ localizeDamageType(dtype) }}
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </div>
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

        <AddAllyModal
            :open="addAllyOpen"
            :owner-options="allyOwnerOptions"
            :default-owner-sheet-id="myOwnedPlayerSheets[0]?.character_sheet_id || null"
            :submitting="addingAlly"
            @close="addAllyOpen = false"
            @submit="submitAddAlly"
        />

        <ImageLightboxModal
            :open="tokenLightbox.open"
            :src="tokenLightbox.src"
            :title="tokenLightbox.title"
            @close="tokenLightbox.open = false"
        />
    </section>
</template>

<script setup>
import { ref, reactive, computed, watch, inject, onMounted, onBeforeUnmount } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import HpBar from './HpBar.vue';
import TraitPicker from './TraitPicker.vue';
import AddAllyModal from './AddAllyModal.vue';
import ImageLightboxModal from './ImageLightboxModal.vue';
import { useI18n } from '../composables/useI18n';
import { randomDie, rollDiceExpression } from '../utils/rollHelpers';
import { DAMAGE_TYPES, inferActionRollType } from '../utils/combatCalc';

const MONSTER_DAMAGE_TYPES = DAMAGE_TYPES.filter((d) => d !== 'healing');

const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const currentUser = inject('currentUser', ref(null));
const { t, localizeItemName, localizeDamageType, translateApiMessage } = useI18n();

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

const emit = defineEmits(['combat-state-change', 'hp-updated', 'concentration-check']);

const MULTIPLIER_OPTIONS = [
    { val: 1, labelKey: 'combat.multNormal' },
    { val: 0.5, labelKey: 'combat.multResist' },
    { val: 2, labelKey: 'combat.multVuln' },
    { val: 0, labelKey: 'combat.multImmune' },
];

const combat = ref(null);
const combatSettings = ref({
    enabled: true,
    monster_hp_visibility: 'status',
    player_hp_visibility: 'exact',
    initiative_mode: 'manual',
    resolution_mode: 'semi_auto',
    show_monster_ac: false,
});
const combatants = ref([]);
const activeCombatantId = ref(null);
const advancing = ref(false);
const ending = ref(false);
const approvingReroll = ref(false);
const applyingDamage = ref(false);
const resolvingMod = ref(false);
const monsterRollMode = ref('normal');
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
    resistances: [],
    immunities: [],
    vulnerabilities: [],
    condition_immunities: [],
});

const addEnemyOpen = ref(false);
const addingEnemy = ref(false);
const addAllyOpen = ref(false);
const addingAlly = ref(false);
const tokenLightbox = reactive({ open: false, src: '', title: '' });

const openTokenLightbox = (src, title) => {
    if (!src) return;
    tokenLightbox.src = src;
    tokenLightbox.title = title || '';
    tokenLightbox.open = true;
};

const myOwnedPlayerSheets = computed(() =>
    combatants.value.filter(
        (c) =>
            c.role === 'player' &&
            c.character_sheet_id &&
            c.owner_user_id != null &&
            currentUser.value?.id != null &&
            Number(c.owner_user_id) === Number(currentUser.value.id)
    )
);

const allyOwnerOptions = computed(() => {
    const source = props.isDm
        ? combatants.value.filter((c) => c.character_sheet_id && !c.is_monster)
        : myOwnedPlayerSheets.value;
    return source.map((c) => ({
        id: c.character_sheet_id,
        name: c.name,
        level: 1,
    }));
});

const submitAddAlly = async (payload) => {
    if (addingAlly.value) return;
    addingAlly.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/combatants`, payload);
        applyPayload(data);
        addAllyOpen.value = false;
        toast?.success(t('allies.addedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        addingAlly.value = false;
    }
};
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
    attack_name: '',
    attack_hit_bonus: 0,
    attack_damage_dice: '',
    attack_damage_type: '',
});

const adHocOpen = ref(false);
const adHocForm = reactive({
    name: '',
    hit_bonus: 0,
    damage_dice: '',
    damage_type: '',
    save_to_monster: false,
});

const allyTargetId = ref(null);
const allyAdHocOpen = ref(false);
const allyAdHocForm = reactive({
    name: '',
    roll_type: 'attack',
    hit_bonus: 0,
    damage_dice: '1d8+2',
    damage_type: '',
});

const isActiveAlly = computed(() =>
    Boolean(activeCombatant.value && activeCombatant.value.role === 'ally')
);

const canControlActiveAlly = computed(() => {
    if (!isActiveAlly.value) return false;
    if (props.isDm) return true;
    const ownerUserId = activeCombatant.value?.owner_user_id;
    if (ownerUserId != null && currentUser.value?.id != null) {
        return Number(ownerUserId) === Number(currentUser.value.id);
    }
    // Legacy unowned ally fallback
    return ownerUserId == null && activeCombatant.value?.owner_sheet_id == null;
});

const allyEnemyTargets = computed(() => combatants.value.filter((c) => c.is_monster));
const allyFriendlyTargets = computed(() => combatants.value.filter((c) => !c.is_monster));

watch(
    () => [activeCombatantId.value, allyEnemyTargets.value.length, allyFriendlyTargets.value.length],
    () => {
        allyAdHocOpen.value = false;
        const all = [...allyEnemyTargets.value, ...allyFriendlyTargets.value];
        if (!all.some((u) => u.id === allyTargetId.value)) {
            const standingFoe = allyEnemyTargets.value.find((u) => (u.hp_current ?? 1) > 0);
            allyTargetId.value = (standingFoe || allyEnemyTargets.value[0] || allyFriendlyTargets.value[0])?.id ?? null;
        }
    },
    { immediate: true }
);

const executeAllyAction = async (attacker, action) => {
    if (!canControlActiveAlly.value || applyingDamage.value || !allyTargetId.value) return;
    const target = combatants.value.find((u) => u.id === allyTargetId.value);
    if (!target) return;

    const actionName = localizeItemName(action) || action.name;
    const actorName = displayName(attacker);
    const rollType = inferActionRollType(action);
    const isAttackRoll = rollType === 'attack';

    let natural = null;
    let rolls = [];
    let hitTotal = null;
    let bonus = 0;

    if (isAttackRoll) {
        bonus = Number(action.hit_bonus) || 0;
        const use2 = monsterRollMode.value !== 'normal';
        rolls = use2 ? [randomDie(20), randomDie(20)] : [randomDie(20)];
        natural =
            monsterRollMode.value === 'advantage'
                ? Math.max(...rolls)
                : monsterRollMode.value === 'disadvantage'
                  ? Math.min(...rolls)
                  : rolls[0];
        hitTotal = natural + bonus;
    }

    const normalDmg =
        rollType !== 'utility' && action.damage_dice ? rollDamageOrFlat(action.damage_dice) : null;
    const critExtra =
        isAttackRoll && normalDmg && !normalDmg.isFlat
            ? rollDiceExpression(action.damage_dice, { isCrit: false })
            : null;
    const critTotal =
        normalDmg && critExtra
            ? Math.max(0, normalDmg.total + critExtra.rolls.reduce((s, v) => s + v, 0))
            : normalDmg
              ? normalDmg.total
              : 0;

    const actionType = ['action', 'bonus', 'reaction'].includes(action.type) ? action.type : 'action';
    applyingDamage.value = true;
    try {
        const payload = {
            actor_name: actorName,
            target_id: target.id,
            action_name: actionName,
            action_type: actionType,
            roll_type: rollType,
            advantage_state: monsterRollMode.value,
            attack_natural_d20: natural,
            attack_bonus: isAttackRoll ? bonus : null,
            attack_total: hitTotal,
            damage_total: normalDmg ? normalDmg.total : 0,
            crit_damage_total: critTotal,
            damage_dice: rollType !== 'utility' ? action.damage_dice || null : null,
            damage_type: rollType === 'heal' ? 'healing' : action.damage_type || null,
            formula: isAttackRoll
                ? `1d20 [${rolls.join(', ')}]${bonus >= 0 ? ` + ${bonus}` : ` - ${Math.abs(bonus)}`}${normalDmg ? ` | ${normalDmg.formula}` : ''}`
                : normalDmg?.formula || action.description || '',
        };
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/draft-action`, payload);
        applyPayload(data);
        toast?.success(t('combat.actionDraftedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.draftError'));
    } finally {
        applyingDamage.value = false;
    }
};

const rollAllyAdHoc = async (attacker) => {
    const actionName = String(allyAdHocForm.name || '').trim() || t('combat.adHocNamePlaceholder');
    await executeAllyAction(attacker, {
        name: actionName,
        type: 'action',
        roll_type: allyAdHocForm.roll_type,
        hit_bonus: allyAdHocForm.roll_type === 'attack' ? Number(allyAdHocForm.hit_bonus) || 0 : null,
        damage_dice: String(allyAdHocForm.damage_dice || '').trim() || null,
        damage_type: allyAdHocForm.roll_type === 'heal' ? 'healing' : allyAdHocForm.damage_type || null,
    });
};

const endActiveAllyTurn = async () => {
    if (advancing.value || !canControlActiveAlly.value) return;
    advancing.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/end-turn`);
        applyPayload(data);
        emit('hp-updated');
        toast?.success(t('combat.turnCommittedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.endTurnError'));
    } finally {
        advancing.value = false;
    }
};

const skipActiveAllyTurn = async () => {
    if (advancing.value || !canControlActiveAlly.value) return;
    advancing.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/skip-turn`);
        applyPayload(data);
        toast?.info(t('combat.turnSkippedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.skipTurnError'));
    } finally {
        advancing.value = false;
    }
};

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
    editForm.resistances = Array.isArray(unit.resistances) ? [...unit.resistances] : [];
    editForm.immunities = Array.isArray(unit.immunities) ? [...unit.immunities] : [];
    editForm.vulnerabilities = Array.isArray(unit.vulnerabilities) ? [...unit.vulnerabilities] : [];
    editForm.condition_immunities = Array.isArray(unit.condition_immunities) ? [...unit.condition_immunities] : [];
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
                resistances: editForm.resistances,
                immunities: editForm.immunities,
                vulnerabilities: editForm.vulnerabilities,
                condition_immunities: editForm.condition_immunities,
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
    addEnemyForm.attack_name = '';
    addEnemyForm.attack_hit_bonus = 0;
    addEnemyForm.attack_damage_dice = '';
    addEnemyForm.attack_damage_type = '';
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
            if (addEnemyForm.attack_name || addEnemyForm.attack_damage_dice) {
                payload.actions = [
                    {
                        name: addEnemyForm.attack_name || t('combat.adHocNamePlaceholder'),
                        type: 'action',
                        hit_bonus: Number(addEnemyForm.attack_hit_bonus) || 0,
                        damage_dice: addEnemyForm.attack_damage_dice || null,
                        damage_type: addEnemyForm.attack_damage_type || null,
                    },
                ];
            }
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

const otherMonsterTargets = computed(() =>
    combatants.value.filter((c) => c.is_monster && c.id !== activeCombatantId.value)
);

const allMonsterAttackTargets = computed(() => [
    ...heroTargets.value,
    ...otherMonsterTargets.value,
]);

watch(activeCombatantId, () => {
    adHocOpen.value = false;
});

watch(
    allMonsterAttackTargets,
    (targets) => {
        if (targets.length === 0) {
            selectedTargetId.value = null;
            return;
        }
        const stillExists = targets.some((tItem) => tItem.id === selectedTargetId.value);
        if (!stillExists) {
            const standingHero = heroTargets.value.find((h) => (h.hp_current ?? 1) > 0);
            const standingAny = targets.find((tItem) => (tItem.hp_current ?? 1) > 0);
            selectedTargetId.value = (standingHero || standingAny || targets[0]).id;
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

const pendingResolvedAmount = computed(() => {
    const p = combat.value?.pending_action;
    if (!p) return 0;
    return p.resolved_damage !== undefined ? Number(p.resolved_damage) : Number(p.damage_total) || 0;
});

const canResolvePendingSave = computed(() => {
    if (props.isDm) return true;
    const targetId = combat.value?.pending_action?.target_id;
    const target = targetId ? combatants.value.find((u) => Number(u.id) === Number(targetId)) : null;
    return Boolean(
        target &&
            target.owner_user_id != null &&
            currentUser.value?.id != null &&
            Number(target.owner_user_id) === Number(currentUser.value.id)
    );
});

const outcomeBadgeInfo = (outcome) => {
    switch (outcome) {
        case 'crit':
            return { label: t('combat.outcomeCrit'), cls: 'bg-amber-400 text-slate-950 border-amber-300' };
        case 'hit':
            return { label: t('combat.outcomeHit'), cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50' };
        case 'miss':
            return { label: t('combat.outcomeMiss'), cls: 'bg-slate-800 text-slate-300 border-slate-600' };
        case 'fumble_miss':
            return { label: t('combat.outcomeFumble'), cls: 'bg-rose-600/25 text-rose-200 border-rose-500/50' };
        case 'auto_hit':
            return { label: t('combat.outcomeAutoHit'), cls: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/50' };
        case 'heal':
            return { label: t('combat.outcomeHeal'), cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50' };
        case 'pending_save':
            return { label: t('combat.outcomePendingSave'), cls: 'bg-violet-500/20 text-violet-200 border-violet-400/50' };
        case 'save_fail':
            return { label: t('combat.outcomeSaveFail'), cls: 'bg-rose-500/20 text-rose-200 border-rose-400/50' };
        case 'save_half':
            return { label: t('combat.outcomeSaveHalf'), cls: 'bg-amber-500/20 text-amber-200 border-amber-400/50' };
        case 'save_zero':
            return { label: t('combat.outcomeSaveZero'), cls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50' };
        default:
            return null;
    }
};

const updateCombatantCover = async (unit, nextCover) => {
    if (!canToggleEconomy(unit)) return;
    const prev = unit.active_cover || 'none';
    unit.active_cover = nextCover;
    try {
        const { data } = await api.patch(
            `/campaigns/${props.campaignId}/combat/combatants/${unit.id}`,
            { active_cover: nextCover }
        );
        applyPayload(data);
    } catch (err) {
        unit.active_cover = prev;
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    }
};

const applyPendingModifier = async (payload) => {
    if (!props.isDm || resolvingMod.value) return;
    resolvingMod.value = true;
    try {
        const { data } = await api.patch(
            `/campaigns/${props.campaignId}/combat/pending-modifier`,
            payload
        );
        applyPayload(data);
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        resolvingMod.value = false;
    }
};

const resolvePendingSave = async (saveOutcome) => {
    if (resolvingMod.value) return;
    resolvingMod.value = true;
    try {
        const { data } = await api.post(
            `/campaigns/${props.campaignId}/combat/resolve-save`,
            { save_outcome: saveOutcome }
        );
        applyPayload(data);
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        resolvingMod.value = false;
    }
};

const rollTargetSave = async () => {
    if (resolvingMod.value || !combat.value?.pending_action) return;
    const pending = combat.value.pending_action;
    const natural = randomDie(20);
    const coverBonus = String(pending.save_ability || '').toUpperCase() === 'DEX'
        ? Number(pending.save_cover_bonus) || 0
        : 0;
    const total = natural + coverBonus;
    resolvingMod.value = true;
    try {
        const { data } = await api.post(
            `/campaigns/${props.campaignId}/combat/resolve-save`,
            { save_natural_d20: natural, save_total: total }
        );
        applyPayload(data);
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
    } finally {
        resolvingMod.value = false;
    }
};

const commitMonsterTurn = async () => {
    if (!props.isDm || applyingDamage.value) return;
    applyingDamage.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/end-turn`);
        applyPayload(data);
        emit('hp-updated');
        if (data?.concentration_check) {
            emit('concentration-check', data.concentration_check);
        }
        toast?.success(t('combat.turnCommittedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combat.endTurnError'));
    } finally {
        applyingDamage.value = false;
    }
};

const applyPayload = (data) => {
    combat.value = data?.combat || null;
    if (data?.combat_settings) {
        combatSettings.value = data.combat_settings;
    }
    combatants.value = Array.isArray(data?.combatants) ? data.combatants : [];
    activeCombatantId.value = data?.active_combatant_id || null;
    emit('combat-state-change', {
        active: Boolean(combat.value && combat.value.status === 'active'),
        combat: combat.value,
        combatants: combatants.value,
        activeCombatantId: activeCombatantId.value,
        combatSettings: combatSettings.value,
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

const rollDamageOrFlat = (expr) => {
    const trimmed = String(expr || '').trim();
    if (!trimmed) return null;
    if (/^\d+$/.test(trimmed)) {
        const flat = Math.max(0, parseInt(trimmed, 10));
        return {
            total: flat,
            rolls: [],
            sides: 0,
            bonus: flat,
            formula: String(flat),
            isFlat: true,
        };
    }
    const rolled = rollDiceExpression(trimmed, { isCrit: false });
    return rolled ? { ...rolled, isFlat: false } : null;
};

const rollAdHocAttack = async (attacker) => {
    if (!props.isDm || applyingDamage.value || !selectedTargetId.value || !attacker) return;

    const actionName = String(adHocForm.name || '').trim() || t('combat.adHocNamePlaceholder');
    const hitBonus = Number.isFinite(Number(adHocForm.hit_bonus)) ? Number(adHocForm.hit_bonus) : 0;
    const damageDice = String(adHocForm.damage_dice || '').trim() || null;
    const damageType = adHocForm.damage_type || null;

    const newAction = {
        name: actionName,
        type: 'action',
        hit_bonus: hitBonus,
        damage_dice: damageDice,
        damage_type: damageType,
    };

    if (adHocForm.save_to_monster) {
        applyingDamage.value = true;
        try {
            const existingActions = Array.isArray(attacker.actions) ? attacker.actions : [];
            const { data } = await api.patch(
                `/campaigns/${props.campaignId}/combat/combatants/${attacker.id}`,
                { actions: [...existingActions, newAction] }
            );
            applyPayload(data);
            adHocForm.save_to_monster = false;
            adHocOpen.value = false;
            toast?.success(t('combat.adHocSavedToast', { name: displayName(attacker) }));
        } catch (err) {
            toast?.error(translateApiMessage(err.response?.data?.message, 'combat.dmCombatantError'));
            applyingDamage.value = false;
            return;
        } finally {
            applyingDamage.value = false;
        }
    }

    await executeMonsterAttack(attacker, newAction);
};

const executeMonsterAttack = async (attacker, action) => {
    if (!props.isDm || applyingDamage.value || !selectedTargetId.value) return;
    const target = allMonsterAttackTargets.value.find((h) => h.id === selectedTargetId.value);
    if (!target) return;

    const attackName = localizeItemName(action) || action.name;
    const attackerName = displayName(attacker);
    const rollType = inferActionRollType(action);
    const isAttackRoll = rollType === 'attack';
    const resMode = combatSettings.value?.resolution_mode || 'semi_auto';

    let natural = null;
    let rolls = [];
    let hitTotal = null;
    let bonus = 0;

    if (isAttackRoll) {
        bonus = Number(action.hit_bonus) || 0;
        const use2 = monsterRollMode.value !== 'normal';
        rolls = use2 ? [randomDie(20), randomDie(20)] : [randomDie(20)];
        natural = monsterRollMode.value === 'advantage'
            ? Math.max(...rolls)
            : monsterRollMode.value === 'disadvantage'
              ? Math.min(...rolls)
              : rolls[0];
        hitTotal = natural + bonus;
    }

    const normalDmg =
        rollType !== 'utility' && action.damage_dice ? rollDamageOrFlat(action.damage_dice) : null;
    const critExtra =
        isAttackRoll && normalDmg && !normalDmg.isFlat
            ? rollDiceExpression(action.damage_dice, { isCrit: false })
            : null;
    // Double damage dice only (never flat modifier or flat integer) on crit
    const critTotal = normalDmg && critExtra
        ? Math.max(0, normalDmg.total + critExtra.rolls.reduce((s, v) => s + v, 0))
        : (normalDmg ? normalDmg.total : 0);

    if (resMode === 'semi_auto') {
        const actionType = ['action', 'bonus', 'reaction'].includes(action.type) ? action.type : 'action';
        applyingDamage.value = true;
        try {
            const payload = {
                actor_name: attackerName,
                target_id: target.id,
                action_name: attackName,
                action_type: actionType,
                roll_type: rollType,
                advantage_state: monsterRollMode.value,
                attack_natural_d20: natural,
                attack_bonus: isAttackRoll ? bonus : null,
                attack_total: hitTotal,
                damage_total: normalDmg ? normalDmg.total : 0,
                crit_damage_total: critTotal,
                damage_dice: rollType !== 'utility' ? action.damage_dice || null : null,
                damage_type: rollType === 'heal' ? 'healing' : action.damage_type || null,
                formula: isAttackRoll
                    ? `1d20 [${rolls.join(', ')}]${bonus >= 0 ? ` + ${bonus}` : ` - ${Math.abs(bonus)}`}${normalDmg ? ` | ${normalDmg.formula}` : ''}`
                    : (normalDmg?.formula || action.description || ''),
            };
            if (rollType === 'save') {
                payload.save_ability = (action.save_ability || 'DEX').toUpperCase();
                payload.save_dc = Number(action.save_dc) || 12;
                payload.save_half_on_success = Boolean(action.save_half_on_success);
            }
            const { data } = await api.post(`/campaigns/${props.campaignId}/combat/draft-action`, payload);
            applyPayload(data);
            toast?.info(t('combat.monsterDraftModeHint'));
        } catch (err) {
            toast?.error(translateApiMessage(err.response?.data?.message, 'combat.fullCoverBlockedToast'));
        } finally {
            applyingDamage.value = false;
        }
        return;
    }

    // Legacy manual fallback when resolution_mode === 'manual'
    const isCrit = natural === 20;
    const isFumble = natural === 1;
    const damage = isCrit ? critTotal : (normalDmg ? normalDmg.total : 0);
    applyingDamage.value = true;
    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/apply-damage`, {
            target_combatant_id: target.id,
            damage: isFumble ? 0 : damage,
            attack_name: attackName,
        });
        applyPayload(data);
        emit('hp-updated');
        toast?.success(t('combat.damageAppliedToast', { damage: isFumble ? 0 : damage, target: target.name }));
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
