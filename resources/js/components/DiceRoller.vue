<template>
    <div class="fixed bottom-3 end-3 sm:bottom-4 sm:end-4 z-30 flex flex-col items-end gap-2 max-w-[calc(100vw-1.5rem)]">
        <!-- Lazy-Loaded 3D WebGL Polyhedral Dice Overlay -->
        <Dice3DOverlay
            v-if="use3DDice && hasTriggered3D"
            :roll-event="active3DEvent"
            @landed="handleDiceLanded"
        />

        <!-- Expanded Dice Tray -->
        <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-3 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-2 scale-95"
        >
            <div
                v-if="open"
                class="fantasy-card w-[min(calc(100vw-1.5rem),24rem)] max-h-[calc(100dvh-5.5rem)] flex flex-col rounded-2xl border border-amber-500/30 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden"
            >
                <!-- Header -->
                <div class="px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-900/60 shrink-0">
                    <div class="flex items-center justify-between gap-2 min-w-0 sm:flex-1">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                                <AppIcon name="d20" icon-class="w-4 h-4" />
                            </span>
                            <span class="font-display text-sm font-bold text-amber-300 truncate">
                                {{ t('dice.trayTitle') }}
                            </span>
                        </div>

                        <button
                            type="button"
                            @click="$emit('update:open', false)"
                            class="sm:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :title="t('dice.minimizeTitle')"
                        >
                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>

                    <div class="flex items-center justify-between sm:justify-end gap-1.5 w-full sm:w-auto shrink-0">
                        <div class="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-lg bg-slate-950/90 border border-slate-800 p-0.5 text-[11px] font-semibold">
                            <button
                                v-for="mode in modes"
                                :key="mode.key"
                                type="button"
                                @click="$emit('update:rollMode', mode.key)"
                                class="px-2 py-1 sm:py-0.5 rounded-md transition cursor-pointer truncate text-center"
                                :class="
                                    rollMode === mode.key
                                        ? mode.key === 'adv'
                                            ? 'bg-emerald-500/20 text-emerald-300'
                                            : mode.key === 'dis'
                                              ? 'bg-rose-500/20 text-rose-300'
                                              : 'bg-amber-500/20 text-amber-300'
                                        : 'text-slate-400 hover:text-slate-200'
                                "
                            >
                                {{ mode.label }}
                            </button>
                        </div>

                        <button
                            type="button"
                            @click="$emit('update:open', false)"
                            class="hidden sm:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                            :title="t('dice.minimizeTitle')"
                        >
                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <!-- Latest Roll Showcase -->
                <div class="p-3.5 sm:p-4 space-y-3 overflow-y-auto">
                    <!-- Rolling State (Synced with 3D Dice Flight) -->
                    <div
                        v-if="lastRoll && isRolling3D"
                        class="rounded-xl p-4 border border-amber-500/35 bg-slate-950/90 flex items-center justify-between gap-3"
                    >
                        <div class="flex items-center gap-2.5 min-w-0 text-start">
                            <AppIcon name="d20" icon-class="w-5 h-5 text-amber-400 animate-spin shrink-0" />
                            <div class="min-w-0">
                                <p class="text-xs font-semibold text-amber-200 truncate">
                                    {{ rollTitle(lastRoll) }}
                                </p>
                                <p class="text-[11px] text-slate-400">
                                    {{ t('dice.rolling3d') }}
                                </p>
                            </div>
                        </div>
                        <span
                            dir="ltr"
                            class="font-mono text-sm font-bold text-amber-400/70 tabular-nums shrink-0 inline-block"
                        >
                            d{{ lastRoll.sides }}
                        </span>
                    </div>

                    <!-- Landed Roll Result -->
                    <div
                        v-else-if="displayedRoll"
                        :key="displayedRoll.id"
                        class="animate-dice-pop rounded-xl p-3.5 border text-start transition"
                        :class="rollCardClass"
                    >
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-semibold uppercase tracking-wider text-slate-300 truncate">
                                {{ rollTitle(displayedRoll) }}
                            </span>
                            <div class="flex items-center gap-1 shrink-0">
                                <span
                                    v-if="displayedRoll.isPrivate"
                                    class="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-200"
                                >
                                    <AppIcon name="eye-off" icon-class="w-2.5 h-2.5" />
                                    <span>{{ t('dice.privateBadge') }}</span>
                                </span>
                                <span
                                    v-if="displayedRoll.isCrit"
                                    class="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 shrink-0"
                                >
                                    {{ t('dice.natural20') }}
                                </span>
                                <span
                                    v-else-if="displayedRoll.isFumble"
                                    class="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-rose-500 text-white shrink-0"
                                >
                                    {{ t('dice.natural1') }}
                                </span>
                                <span
                                    v-else-if="!isMultiDieRollKind(displayedRoll.kind) && displayedRoll.mode !== 'normal' && displayedRoll.sides === 20"
                                    class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 shrink-0"
                                >
                                    {{ displayedRoll.mode === 'adv' ? t('dice.advantageLabel') : t('dice.disadvantageLabel') }}
                                </span>
                            </div>
                        </div>

                        <div class="mt-2 flex items-baseline justify-between gap-3">
                            <div dir="ltr" class="font-mono text-xs text-slate-300 leading-relaxed tabular-nums inline-block">
                                <span v-if="isMultiDieRollKind(displayedRoll.kind)">
                                    {{ displayedRoll.rolls.length }}d{{ displayedRoll.sides }} [
                                    <span class="text-white font-bold">{{ displayedRoll.rolls.join(', ') }}</span>
                                    ]
                                </span>
                                <span v-else-if="displayedRoll.rolls.length > 1">
                                    2d{{ displayedRoll.sides }} [
                                    <span
                                        v-for="(die, idx) in displayedRoll.rolls"
                                        :key="idx"
                                        :class="
                                            idx === displayedRoll.chosenIndex
                                                ? 'text-white font-bold underline decoration-amber-400'
                                                : 'text-slate-500 line-through'
                                        "
                                    >{{ die }}<template v-if="idx === 0">, </template></span>
                                    ]
                                </span>
                                <span v-else>
                                    1d{{ displayedRoll.sides }} (<strong class="text-white">{{ displayedRoll.natural }}</strong>)
                                </span>
                                <span v-if="displayedRoll.modifier !== 0" class="text-amber-300 font-semibold">
                                    {{ displayedRoll.modifier >= 0 ? ` + ${displayedRoll.modifier}` : ` - ${Math.abs(displayedRoll.modifier)}` }}
                                </span>
                            </div>

                            <div
                                dir="ltr"
                                class="font-mono text-3xl font-extrabold tracking-tight tabular-nums inline-block shrink-0"
                                :class="
                                    displayedRoll.isCrit
                                        ? 'text-amber-300'
                                        : displayedRoll.isFumble
                                          ? 'text-rose-400'
                                          : displayedRoll.kind === 'spell_heal' || displayedRoll.kind === 'hit_die'
                                            ? 'text-emerald-300'
                                            : displayedRoll.kind === 'weapon_damage' || displayedRoll.kind === 'spell_damage'
                                              ? 'text-rose-300'
                                              : 'text-white'
                                "
                            >
                                {{ displayedRoll.total }}
                            </div>
                        </div>

                        <!-- Unified Paired Damage / Heal Summary -->
                        <div
                            v-if="displayedRoll.pairedDamage"
                            class="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                        >
                            <div dir="ltr" class="font-mono text-[11px] text-slate-300 truncate inline-block">
                                <span
                                    class="font-bold me-1"
                                    :class="displayedRoll.pairedDamage.isHealing ? 'text-emerald-300' : 'text-rose-300'"
                                >
                                    {{ displayedRoll.pairedDamage.isHealing ? t('spells.healingLabel') : t('equipment.damageLabel') }}:
                                </span>
                                <span>{{ displayedRoll.pairedDamage.formula }}</span>
                                <span v-if="displayedRoll.pairedDamage.damageType" class="text-slate-400 ms-1">
                                    {{ displayedRoll.pairedDamage.damageType }}
                                </span>
                            </div>
                            <strong
                                dir="ltr"
                                class="font-mono text-base font-extrabold tabular-nums shrink-0 inline-block"
                                :class="displayedRoll.pairedDamage.isHealing ? 'text-emerald-300' : 'text-rose-300'"
                            >
                                {{ displayedRoll.pairedDamage.total }}
                            </strong>
                        </div>
                    </div>

                    <div
                        v-else
                        class="rounded-xl border border-dashed border-slate-800 bg-slate-950/60 p-3.5 text-center text-xs text-slate-400 leading-relaxed"
                    >
                        {{ t('dice.emptyHintPrefix') }}
                        <span class="text-amber-300 font-medium">{{ t('dice.emptyHintAbility') }}</span>{{ t('dice.emptyHintComma') }}
                        <span class="text-amber-300 font-medium">{{ t('dice.emptyHintInit') }}</span>
                        {{ t('dice.emptyHintOr') }}
                        <span class="text-amber-300 font-medium">{{ t('dice.emptyHintSkill') }}</span>
                        {{ t('dice.emptyHintSuffix') }}
                    </div>

                    <!-- Quick Polyhedral Buttons -->
                    <div dir="ltr" class="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                        <button
                            v-for="sides in quickDice"
                            :key="sides"
                            type="button"
                            @click="$emit('rollDie', sides)"
                            class="py-2 sm:py-1.5 rounded-lg bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-500/50 text-xs font-mono font-bold tabular-nums text-slate-300 hover:text-amber-300 transition cursor-pointer"
                        >
                            d{{ sides }}
                        </button>
                    </div>

                    <!-- Dice Tray Settings (3D & Private Mode) -->
                    <div class="pt-1 space-y-2 border-t border-slate-800/60">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] text-slate-400 font-medium">
                                {{ t('dice.dice3dLabel') }}
                            </span>
                            <button
                                type="button"
                                @click="toggle3DDice"
                                :aria-pressed="use3DDice"
                                :title="t('dice.toggle3dTitle')"
                                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer shrink-0"
                                :class="
                                    use3DDice
                                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 hover:bg-amber-500/25'
                                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                                "
                            >
                                <AppIcon :name="use3DDice ? 'd20' : 'zap'" icon-class="w-3.5 h-3.5" />
                                <span>{{ use3DDice ? t('dice.dice3dOn') : t('dice.dice3dOff') }}</span>
                            </button>
                        </div>

                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] text-slate-400 font-medium inline-flex items-center gap-1.5">
                                <AppIcon name="eye-off" icon-class="w-3.5 h-3.5 text-violet-400 shrink-0" />
                                <span>{{ t('dice.privateRollLabel') }}</span>
                            </span>
                            <button
                                type="button"
                                @click="setPrivateRoll(!isPrivateRoll)"
                                :aria-pressed="isPrivateRoll"
                                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer shrink-0"
                                :class="
                                    isPrivateRoll
                                        ? 'bg-violet-500/20 border-violet-400/50 text-violet-200 hover:bg-violet-500/30'
                                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                                "
                            >
                                <AppIcon :name="isPrivateRoll ? 'eye-off' : 'eye'" icon-class="w-3.5 h-3.5" />
                                <span>{{ isPrivateRoll ? t('dice.privateOn') : t('dice.privateOff') }}</span>
                            </button>
                        </div>
                    </div>

                    <!-- Compact History -->
                    <div v-if="history.length > 1" class="pt-2 border-t border-slate-800/70 space-y-1.5">
                        <div class="flex items-center justify-between text-[11px] text-slate-500">
                            <span class="uppercase tracking-wider font-semibold">{{ t('dice.recentRolls') }}</span>
                            <button
                                type="button"
                                @click="$emit('clearHistory')"
                                class="hover:text-slate-300 transition cursor-pointer"
                            >
                                {{ t('dice.clearHistory') }}
                            </button>
                        </div>

                        <div class="space-y-1 max-h-28 overflow-y-auto pe-1">
                            <div
                                v-for="entry in history.slice(1, 5)"
                                :key="entry.id"
                                class="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-slate-950/60 border border-slate-800/50"
                            >
                                <span class="text-slate-400 truncate me-2">{{ rollTitle(entry) }}</span>
                                <span
                                    dir="ltr"
                                    class="font-mono font-bold tabular-nums inline-block shrink-0"
                                    :class="
                                        entry.isCrit
                                            ? 'text-amber-400'
                                            : entry.isFumble
                                              ? 'text-rose-400'
                                              : 'text-slate-200'
                                    "
                                >
                                    {{ entry.total }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>

        <!-- Floating Trigger Pill -->
        <button
            type="button"
            @click="$emit('update:open', !open)"
            class="flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-slate-900/95 hover:bg-slate-800 border border-amber-500/40 hover:border-amber-400 text-amber-300 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85)] backdrop-blur-xl transition cursor-pointer"
        >
            <AppIcon name="d20" icon-class="w-5 h-5 text-amber-400" />
            <span class="font-display text-xs font-bold tracking-wider uppercase">
                {{ open ? t('dice.hideTrayBtn') : t('dice.rollerBtn') }}
            </span>
            <AppIcon
                v-if="isPrivateRoll"
                name="eye-off"
                icon-class="w-3.5 h-3.5 text-violet-300 shrink-0"
                :title="t('dice.privateRollLabel')"
            />
            <span
                v-if="!open && displayedRoll && !isRolling3D"
                dir="ltr"
                class="px-2 py-0.5 rounded-full font-mono text-xs font-extrabold tabular-nums inline-block"
                :class="
                    displayedRoll.isCrit
                        ? 'bg-amber-400 text-slate-950'
                        : displayedRoll.isFumble
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-800 text-white'
                "
            >
                {{ displayedRoll.total }}
            </span>
        </button>
    </div>
</template>

<script setup>
import { ref, computed, watch, defineAsyncComponent, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { buildRollTitle, isMultiDieRollKind, isPrivateRoll, setPrivateRoll } from '../utils/rollHelpers';

const Dice3DOverlay = defineAsyncComponent(() => import('./Dice3DOverlay.vue'));

const STORAGE_3D_KEY = 'dnd_dice_3d';

const readInitial3D = () => {
    try {
        const stored = localStorage.getItem(STORAGE_3D_KEY);
        return stored === null ? true : stored !== 'false';
    } catch (_) {
        return true;
    }
};

const { t, abilityLabel, skillLabel, localizeItemName, localizeDamageType } = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    lastRoll: {
        type: Object,
        default: null,
    },
    history: {
        type: Array,
        default: () => [],
    },
    rollMode: {
        type: String,
        default: 'normal',
    },
});

defineEmits(['update:open', 'update:rollMode', 'rollDie', 'clearHistory']);

const use3DDice = ref(readInitial3D());
const hasTriggered3D = ref(false);
const active3DEvent = ref(null);
const isRolling3D = ref(false);
const revealedRollId = ref(null);
let landingFallbackTimer = null;

const clearFallbackTimer = () => {
    if (landingFallbackTimer) {
        clearTimeout(landingFallbackTimer);
        landingFallbackTimer = null;
    }
};

const toAdvantageMode = (mode) => {
    if (mode === 'adv') return 'advantage';
    if (mode === 'dis') return 'disadvantage';
    return 'normal';
};

const handleDiceLanded = (rollId) => {
    clearFallbackTimer();
    if (!props.lastRoll || props.lastRoll.id === rollId) {
        isRolling3D.value = false;
        revealedRollId.value = rollId;
    }
};

const toggle3DDice = () => {
    use3DDice.value = !use3DDice.value;
    try {
        localStorage.setItem(STORAGE_3D_KEY, String(use3DDice.value));
    } catch (_) {
        // Ignore storage restrictions
    }
    if (!use3DDice.value) {
        clearFallbackTimer();
        isRolling3D.value = false;
        if (props.lastRoll) {
            revealedRollId.value = props.lastRoll.id;
        }
    }
};

watch(
    () => props.lastRoll?.id,
    (newId) => {
        const roll = props.lastRoll;
        if (!roll || !newId) {
            isRolling3D.value = false;
            revealedRollId.value = null;
            return;
        }

        if (!use3DDice.value) {
            clearFallbackTimer();
            isRolling3D.value = false;
            revealedRollId.value = roll.id;
            return;
        }

        clearFallbackTimer();
        hasTriggered3D.value = true;
        isRolling3D.value = true;
        active3DEvent.value = {
            id: roll.id,
            sides: roll.sides,
            rolls: [...(roll.rolls || [roll.natural])],
            chosenIndex: roll.chosenIndex ?? 0,
            kind: roll.kind,
            advantageMode: toAdvantageMode(roll.mode),
            isCrit: !!roll.isCrit,
            isFumble: !!roll.isFumble,
        };

        // Safety fallback in case async chunk takes longer or WebGL is disabled
        landingFallbackTimer = setTimeout(() => {
            handleDiceLanded(roll.id);
        }, 2500);
    }
);

onBeforeUnmount(clearFallbackTimer);

const displayedRoll = computed(() => {
    if (!props.lastRoll) return null;
    if (isRolling3D.value && revealedRollId.value !== props.lastRoll.id) {
        return null;
    }
    return props.lastRoll;
});

const quickDice = [4, 6, 8, 10, 12, 20, 100];

const modes = computed(() => [
    { key: 'normal', label: t('dice.modeNormal') },
    { key: 'adv', label: t('dice.modeAdv') },
    { key: 'dis', label: t('dice.modeDis') },
]);

const rollTitle = (entry) =>
    buildRollTitle(entry, {
        t,
        abilityLabel,
        skillLabel,
        localizeItemName,
        localizeDamageType,
    });

const rollCardClass = computed(() => {
    if (!displayedRoll.value) return 'bg-slate-950 border-slate-800';
    if (displayedRoll.value.isCrit) {
        return 'bg-gradient-to-br from-amber-500/20 via-slate-900 to-emerald-500/10 border-amber-400/70 shadow-[0_0_24px_-6px_rgba(245,158,11,0.45)]';
    }
    if (displayedRoll.value.isFumble) {
        return 'bg-gradient-to-br from-rose-500/20 via-slate-900 to-slate-950 border-rose-500/70 shadow-[0_0_24px_-6px_rgba(244,63,94,0.45)]';
    }
    if (displayedRoll.value.kind === 'weapon_damage') {
        return 'bg-gradient-to-br from-rose-500/10 via-slate-900 to-slate-950 border-rose-500/40';
    }
    return 'bg-slate-950/90 border-slate-800';
});
</script>
