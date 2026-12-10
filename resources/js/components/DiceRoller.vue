<template>
    <div class="fixed bottom-4 end-4 z-30 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]">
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
                class="fantasy-card w-[min(calc(100vw-2rem),23.5rem)] rounded-2xl border border-amber-500/30 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden"
            >
                <!-- Header -->
                <div class="px-4 py-3 border-b border-slate-800/80 flex items-center justify-between gap-2 bg-slate-900/60">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                            <AppIcon name="d20" icon-class="w-4 h-4" />
                        </span>
                        <span class="font-display text-sm font-bold text-amber-300 truncate">
                            {{ t('dice.trayTitle') }}
                        </span>
                    </div>

                    <div class="flex items-center gap-1.5 shrink-0">
                        <div class="inline-flex rounded-lg bg-slate-950/90 border border-slate-800 p-0.5 text-[11px] font-semibold">
                            <button
                                v-for="mode in modes"
                                :key="mode.key"
                                type="button"
                                @click="$emit('update:rollMode', mode.key)"
                                class="px-2 py-0.5 rounded-md transition cursor-pointer whitespace-nowrap"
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
                            class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                            :title="t('dice.minimizeTitle')"
                        >
                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <!-- Latest Roll Showcase -->
                <div class="p-4 space-y-3">
                    <div
                        v-if="lastRoll"
                        :key="lastRoll.id"
                        class="animate-dice-pop rounded-xl p-3.5 border text-start transition"
                        :class="rollCardClass"
                    >
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-semibold uppercase tracking-wider text-slate-300 truncate">
                                {{ rollTitle(lastRoll) }}
                            </span>
                            <span
                                v-if="lastRoll.isCrit"
                                class="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 shrink-0"
                            >
                                {{ t('dice.natural20') }}
                            </span>
                            <span
                                v-else-if="lastRoll.isFumble"
                                class="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-rose-500 text-white shrink-0"
                            >
                                {{ t('dice.natural1') }}
                            </span>
                            <span
                                v-else-if="lastRoll.kind !== 'weapon_damage' && lastRoll.mode !== 'normal' && lastRoll.sides === 20"
                                class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 shrink-0"
                            >
                                {{ lastRoll.mode === 'adv' ? t('dice.advantageLabel') : t('dice.disadvantageLabel') }}
                            </span>
                        </div>

                        <div class="mt-2 flex items-baseline justify-between gap-3">
                            <div dir="ltr" class="font-mono text-xs text-slate-300 leading-relaxed tabular-nums inline-block">
                                <span v-if="lastRoll.kind === 'weapon_damage'">
                                    {{ lastRoll.rolls.length }}d{{ lastRoll.sides }} [
                                    <span class="text-white font-bold">{{ lastRoll.rolls.join(', ') }}</span>
                                    ]
                                </span>
                                <span v-else-if="lastRoll.rolls.length > 1">
                                    2d{{ lastRoll.sides }} [
                                    <span
                                        v-for="(die, idx) in lastRoll.rolls"
                                        :key="idx"
                                        :class="
                                            idx === lastRoll.chosenIndex
                                                ? 'text-white font-bold underline decoration-amber-400'
                                                : 'text-slate-500 line-through'
                                        "
                                    >{{ die }}<template v-if="idx === 0">, </template></span>
                                    ]
                                </span>
                                <span v-else>
                                    1d{{ lastRoll.sides }} (<strong class="text-white">{{ lastRoll.natural }}</strong>)
                                </span>
                                <span v-if="lastRoll.modifier !== 0" class="text-amber-300 font-semibold">
                                    {{ lastRoll.modifier >= 0 ? ` + ${lastRoll.modifier}` : ` - ${Math.abs(lastRoll.modifier)}` }}
                                </span>
                            </div>

                            <div
                                dir="ltr"
                                class="font-mono text-3xl font-extrabold tracking-tight tabular-nums inline-block shrink-0"
                                :class="
                                    lastRoll.isCrit
                                        ? 'text-amber-300'
                                        : lastRoll.isFumble
                                          ? 'text-rose-400'
                                          : lastRoll.kind === 'weapon_damage'
                                            ? 'text-rose-300'
                                            : 'text-white'
                                "
                            >
                                {{ lastRoll.total }}
                            </div>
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
                    <div dir="ltr" class="grid grid-cols-7 gap-1.5">
                        <button
                            v-for="sides in quickDice"
                            :key="sides"
                            type="button"
                            @click="$emit('rollDie', sides)"
                            class="py-1.5 rounded-lg bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-500/50 text-xs font-mono font-bold tabular-nums text-slate-300 hover:text-amber-300 transition cursor-pointer"
                        >
                            d{{ sides }}
                        </button>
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
            class="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-900/95 hover:bg-slate-800 border border-amber-500/40 hover:border-amber-400 text-amber-300 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85)] backdrop-blur-xl transition cursor-pointer"
        >
            <AppIcon name="d20" icon-class="w-5 h-5 text-amber-400" />
            <span class="font-display text-xs font-bold tracking-wider uppercase">
                {{ open ? t('dice.hideTrayBtn') : t('dice.rollerBtn') }}
            </span>
            <span
                v-if="!open && lastRoll"
                dir="ltr"
                class="px-2 py-0.5 rounded-full font-mono text-xs font-extrabold tabular-nums inline-block"
                :class="
                    lastRoll.isCrit
                        ? 'bg-amber-400 text-slate-950'
                        : lastRoll.isFumble
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-800 text-white'
                "
            >
                {{ lastRoll.total }}
            </span>
        </button>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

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

const quickDice = [4, 6, 8, 10, 12, 20, 100];

const modes = computed(() => [
    { key: 'normal', label: t('dice.modeNormal') },
    { key: 'adv', label: t('dice.modeAdv') },
    { key: 'dis', label: t('dice.modeDis') },
]);

const rollTitle = (entry) => {
    if (!entry) return '';
    if (entry.kind === 'ability') {
        return t('dice.checkTitle', { label: abilityLabel(entry.key) });
    }
    if (entry.kind === 'skill') {
        return t('dice.checkTitle', { label: skillLabel(entry.key) });
    }
    if (entry.kind === 'initiative') {
        return t('dice.initiativeTitle');
    }
    if (entry.kind === 'weapon_attack') {
        return `${localizeItemName(entry.item)} — ${t('dice.attackSuffix')}`;
    }
    if (entry.kind === 'weapon_damage') {
        const dmgLabel = entry.damageType ? ` (${localizeDamageType(entry.damageType)})` : '';
        return `${localizeItemName(entry.item)} — ${t('dice.damageSuffix')}${dmgLabel}`;
    }
    if (entry.kind === 'die') {
        return t('dice.quickDieTitle', { sides: entry.sides });
    }
    return entry.label || '';
};

const rollCardClass = computed(() => {
    if (!props.lastRoll) return 'bg-slate-950 border-slate-800';
    if (props.lastRoll.isCrit) {
        return 'bg-gradient-to-br from-amber-500/20 via-slate-900 to-emerald-500/10 border-amber-400/70 shadow-[0_0_24px_-6px_rgba(245,158,11,0.45)]';
    }
    if (props.lastRoll.isFumble) {
        return 'bg-gradient-to-br from-rose-500/20 via-slate-900 to-slate-950 border-rose-500/70 shadow-[0_0_24px_-6px_rgba(244,63,94,0.45)]';
    }
    if (props.lastRoll.kind === 'weapon_damage') {
        return 'bg-gradient-to-br from-rose-500/10 via-slate-900 to-slate-950 border-rose-500/40';
    }
    return 'bg-slate-950/90 border-slate-800';
});
</script>
