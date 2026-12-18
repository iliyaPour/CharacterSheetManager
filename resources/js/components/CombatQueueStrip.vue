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

                        <p class="text-xs font-bold text-white truncate flex items-center gap-1.5">
                            <AppIcon
                                :name="unit.is_monster ? 'skull' : 'sword'"
                                :icon-class="unit.is_monster ? 'w-3.5 h-3.5 text-rose-400 shrink-0' : 'w-3.5 h-3.5 text-emerald-400 shrink-0'"
                            />
                            <span class="truncate">{{ displayName(unit) }}</span>
                        </p>
                    </div>

                    <!-- HP / Condition & AC Footer -->
                    <div class="pt-1.5 border-t border-slate-800/80 space-y-1">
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
    </section>
</template>

<script setup>
import { ref, computed, watch, inject, onMounted, onBeforeUnmount } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import HpBar from './HpBar.vue';
import { useI18n } from '../composables/useI18n';
import { randomDie, rollDiceExpression } from '../utils/rollHelpers';

const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const { t, localizeItemName, translateApiMessage } = useI18n();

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
