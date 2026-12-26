<template>
    <Teleport to="body">
        <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
        >
            <div
                v-if="open"
                class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <div
                    class="fantasy-card w-full max-w-lg max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-5 py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="d20" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                {{ t('rulesSystem.restModalTitle') }}
                            </h3>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Mode Tabs -->
                    <div class="grid grid-cols-2 border-b border-slate-800/90 bg-slate-950/70 p-2 gap-2 shrink-0">
                        <button
                            type="button"
                            @click="activeTab = 'short'"
                            class="py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer"
                            :class="
                                activeTab === 'short'
                                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ t('rulesSystem.tabShortRest') }}
                        </button>
                        <button
                            type="button"
                            @click="activeTab = 'long'"
                            class="py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer"
                            :class="
                                activeTab === 'long'
                                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ t('rulesSystem.tabLongRest') }}
                        </button>
                    </div>

                    <!-- Body -->
                    <div class="p-5 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- SHORT REST -->
                        <div v-if="activeTab === 'short'" class="space-y-4">
                            <p class="text-xs text-slate-300 leading-relaxed">
                                {{ t('rulesSystem.shortRestRulesNote') }}
                            </p>

                            <div
                                v-if="hasDurable"
                                class="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-300"
                            >
                                {{ t('rulesSystem.durableFeatBadge', { min: durableMin }) }}
                            </div>

                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span class="font-semibold text-slate-300">
                                        {{ t('rulesSystem.hitDiceAvailLabel') }}:
                                    </span>
                                    <span dir="ltr" class="font-mono text-sm font-extrabold text-amber-300 inline-block tabular-nums">
                                        {{ remainingHitDice }} / {{ totalHitDice }}
                                    </span>
                                </div>

                                <div class="flex flex-col sm:flex-row sm:items-center gap-2.5">
                                    <select
                                        v-model.number="dieSides"
                                        class="fantasy-input sm:w-28 px-3 py-2 rounded-xl text-sm font-mono font-bold"
                                    >
                                        <option :value="6">d6</option>
                                        <option :value="8">d8</option>
                                        <option :value="10">d10</option>
                                        <option :value="12">d12</option>
                                    </select>

                                    <button
                                        type="button"
                                        :disabled="remainingHitDice <= 0"
                                        @click="rollSingleHitDie"
                                        class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/50 text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                    >
                                        <AppIcon name="d20" icon-class="w-4 h-4" />
                                        <span>{{ t('rulesSystem.rollOneHitDieBtn') }}</span>
                                    </button>
                                </div>

                                <p v-if="remainingHitDice <= 0" class="text-[11px] text-amber-300">
                                    {{ t('rulesSystem.noHitDiceLeftWarning') }}
                                </p>

                                <div v-if="lastHealRoll" class="rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 flex items-center justify-between text-xs">
                                    <span class="text-slate-400">
                                        {{ t('sheet.currentHpAria') }}: <strong dir="ltr" class="font-mono text-white inline-block">{{ currentHp }} / {{ maxHp }}</strong>
                                    </span>
                                    <span dir="ltr" class="font-mono font-bold text-emerald-300 inline-block">
                                        d{{ lastHealRoll.sides }} ({{ lastHealRoll.rolled }}) {{ conMod >= 0 ? `+ ${conMod}` : `- ${Math.abs(conMod)}` }} = +{{ lastHealRoll.gain }} HP
                                    </span>
                                </div>
                            </div>

                            <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 pt-2 border-t border-slate-800/80">
                                <button
                                    type="button"
                                    @click="$emit('close')"
                                    class="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition cursor-pointer"
                                >
                                    {{ t('common.cancel') }}
                                </button>
                                <button
                                    type="button"
                                    @click="completeShortRest"
                                    class="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition cursor-pointer"
                                >
                                    {{ t('rulesSystem.finishShortRestBtn') }}
                                </button>
                            </div>
                        </div>

                        <!-- LONG REST -->
                        <div v-else class="space-y-4">
                            <p class="text-xs text-slate-300 leading-relaxed">
                                {{ t('rulesSystem.longRestRulesNote') }}
                            </p>

                            <div
                                v-if="!longRestPreview.canBenefit"
                                class="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs font-semibold text-rose-200"
                            >
                                {{ t('rulesSystem.longRestZeroHpWarning') }}
                            </div>

                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <label class="flex items-center gap-2 text-xs font-semibold text-slate-200 cursor-pointer">
                                    <input
                                        v-model="fedAndHydrated"
                                        type="checkbox"
                                        class="rounded border-slate-600 bg-slate-900 text-emerald-500"
                                    />
                                    <span>{{ t('rulesSystem.fedHydratedLabel') }}</span>
                                </label>

                                <label class="flex items-center gap-2 text-xs font-semibold text-sky-200 cursor-pointer">
                                    <input
                                        v-model="rechargeDawnItems"
                                        type="checkbox"
                                        class="rounded border-slate-600 bg-slate-900 text-sky-500"
                                    />
                                    <span>{{ t('charges.longRestDawnToggle') }}</span>
                                </label>

                                <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-3 text-xs text-emerald-300 font-semibold">
                                    {{
                                        t('rulesSystem.longRestPreviewRecovery', {
                                            recovered: longRestPreview.hitDiceRecovered,
                                            exhaustion: longRestPreview.newExhaustionLevel,
                                        })
                                    }}
                                </div>
                            </div>

                            <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 pt-2 border-t border-slate-800/80">
                                <button
                                    type="button"
                                    @click="$emit('close')"
                                    class="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition cursor-pointer"
                                >
                                    {{ t('common.cancel') }}
                                </button>
                                <button
                                    type="button"
                                    :disabled="!longRestPreview.canBenefit"
                                    @click="completeLongRest"
                                    class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                                >
                                    {{ t('rulesSystem.completeLongRestBtn') }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { calculateLongRestRecovery } from '../data/yadollahRules';
import { randomDie } from '../utils/rollHelpers';

const { t } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
    initialTab: { type: String, default: 'short' },
    defaultSides: { type: Number, default: 8 },
    conMod: { type: Number, default: 0 },
    totalHitDice: { type: Number, default: 1 },
    spentHitDice: { type: Number, default: 0 },
    currentHp: { type: Number, default: 1 },
    maxHp: { type: Number, default: 1 },
    exhaustionLevel: { type: Number, default: 0 },
    hasDurable: { type: Boolean, default: false },
});

const emit = defineEmits(['close', 'rollOneHitDie', 'finishShortRest', 'confirmLongRest']);

const activeTab = ref('short');
const dieSides = ref(8);
const fedAndHydrated = ref(true);
const rechargeDawnItems = ref(true);
const lastHealRoll = ref(null);

watch(
    () => props.open,
    (isOpen) => {
        if (!isOpen) return;
        activeTab.value = props.initialTab === 'long' ? 'long' : 'short';
        dieSides.value = props.defaultSides || 8;
        fedAndHydrated.value = true;
        rechargeDawnItems.value = true;
        lastHealRoll.value = null;
    }
);

const remainingHitDice = computed(() =>
    Math.max(0, (Number(props.totalHitDice) || 1) - (Number(props.spentHitDice) || 0))
);

const durableMin = computed(() => Math.max(2, 2 * (Number(props.conMod) || 0)));

const rollSingleHitDie = () => {
    if (remainingHitDice.value <= 0) return;
    const sides = Number(dieSides.value) || 8;
    const rolled = randomDie(sides);
    const rawTotal = rolled + (Number(props.conMod) || 0);
    const gain = props.hasDurable ? Math.max(durableMin.value, rawTotal) : Math.max(0, rawTotal);
    lastHealRoll.value = { sides, rolled, gain };
    emit('rollOneHitDie', { sides, rolled, gain });
};

const completeShortRest = () => {
    emit('finishShortRest');
    emit('close');
};

const longRestPreview = computed(() =>
    calculateLongRestRecovery({
        totalHitDice: props.totalHitDice,
        spentHitDice: props.spentHitDice,
        exhaustionLevel: props.exhaustionLevel,
        currentHp: props.currentHp,
        fedAndHydrated: fedAndHydrated.value,
    })
);

const completeLongRest = () => {
    if (!longRestPreview.value.canBenefit) return;
    emit('confirmLongRest', {
        fedAndHydrated: fedAndHydrated.value,
        rechargeDawnItems: rechargeDawnItems.value,
    });
    emit('close');
};

const onKeyDown = (e) => {
    if (props.open && e.key === 'Escape') emit('close');
};

onMounted(() => window.addEventListener('keydown', onKeyDown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown));
</script>
