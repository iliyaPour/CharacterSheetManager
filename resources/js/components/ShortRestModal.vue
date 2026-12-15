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
                    class="fantasy-card w-full max-w-md max-h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="px-5 py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0">
                        <div class="flex items-center gap-2.5 text-start">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="d20" icon-class="w-5 h-5" />
                            </span>
                            <div>
                                <h3 class="font-display text-base sm:text-lg font-bold text-white">
                                    {{ t('rest.shortRestTitle') }}
                                </h3>
                                <p class="text-[11px] text-slate-400">
                                    {{ t('rest.shortRestSubtitle') }}
                                </p>
                            </div>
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

                    <form @submit.prevent="submit" class="p-5 space-y-4 text-start overflow-y-auto">
                        <div class="grid grid-cols-2 gap-3.5">
                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('rest.hitDieTypeLabel') }}
                                </label>
                                <select v-model.number="dieSides" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold">
                                    <option :value="6">d6</option>
                                    <option :value="8">d8</option>
                                    <option :value="10">d10</option>
                                    <option :value="12">d12</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('rest.hitDiceCountLabel') }}
                                </label>
                                <input
                                    v-model.number="dieCount"
                                    type="number"
                                    dir="ltr"
                                    min="1"
                                    max="20"
                                    class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                />
                            </div>
                        </div>

                        <div class="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3 flex items-center justify-between gap-2 text-xs">
                            <span class="text-slate-400">{{ t('rest.expectedRollLabel') }}</span>
                            <span dir="ltr" class="font-mono font-bold text-emerald-300 inline-block tabular-nums">
                                {{ previewFormula }}
                            </span>
                        </div>

                        <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 pt-2 border-t border-slate-800/80">
                            <button
                                type="button"
                                @click="$emit('close')"
                                class="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium transition cursor-pointer"
                            >
                                {{ t('common.cancel') }}
                            </button>
                            <button
                                type="submit"
                                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold transition cursor-pointer"
                            >
                                <AppIcon name="heart" icon-class="w-4 h-4" />
                                <span>{{ t('rest.rollRecoverBtn') }}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    defaultSides: {
        type: Number,
        default: 8,
    },
    conMod: {
        type: Number,
        default: 0,
    },
});

const emit = defineEmits(['close', 'confirm']);

const dieSides = ref(8);
const dieCount = ref(1);

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) {
            dieSides.value = props.defaultSides || 8;
            dieCount.value = 1;
        }
    }
);

const previewFormula = computed(() => {
    const count = Math.max(1, Math.min(20, Number(dieCount.value) || 1));
    const totalMod = count * (Number(props.conMod) || 0);
    if (totalMod === 0) return `${count}d${dieSides.value}`;
    return totalMod > 0
        ? `${count}d${dieSides.value} + ${totalMod}`
        : `${count}d${dieSides.value} - ${Math.abs(totalMod)}`;
});

const submit = () => {
    emit('confirm', {
        count: Math.max(1, Math.min(20, Number(dieCount.value) || 1)),
        sides: dieSides.value,
    });
    emit('close');
};
</script>
