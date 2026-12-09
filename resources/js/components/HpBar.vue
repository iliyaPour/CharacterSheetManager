<template>
    <div class="space-y-1.5">
        <div v-if="showLabel" class="flex items-center justify-between text-xs">
            <span class="font-medium text-slate-400">{{ t('hp.vitality') }}</span>
            <span
                dir="ltr"
                class="font-mono font-semibold tabular-nums inline-block"
                :class="isDown ? 'text-rose-400' : isCritical ? 'text-rose-300' : 'text-slate-200'"
            >
                {{ safeCurrent }} / {{ safeMax }} {{ t('hp.hpUnit') }} ({{ percentage }}%)
            </span>
        </div>

        <div
            class="relative w-full overflow-hidden rounded-full bg-slate-950/90 border border-slate-800/90"
            :class="compact ? 'h-2' : 'h-3'"
            role="progressbar"
            :aria-valuenow="safeCurrent"
            :aria-valuemin="0"
            :aria-valuemax="safeMax"
        >
            <div
                class="h-full rounded-full transition-all duration-300 ease-out relative"
                :class="fillClass"
                :style="{ width: `${percentage}%` }"
            >
                <div class="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

const props = defineProps({
    current: {
        type: Number,
        default: 10,
    },
    max: {
        type: Number,
        default: 10,
    },
    compact: {
        type: Boolean,
        default: false,
    },
    showLabel: {
        type: Boolean,
        default: false,
    },
});

const safeMax = computed(() => Math.max(1, Number(props.max) || 1));
const safeCurrent = computed(() => Math.max(0, Number(props.current) || 0));

const percentage = computed(() => {
    const raw = Math.round((safeCurrent.value / safeMax.value) * 100);
    return Math.min(100, Math.max(0, raw));
});

const isDown = computed(() => safeCurrent.value <= 0);
const isCritical = computed(() => !isDown.value && percentage.value <= 25);

const fillClass = computed(() => {
    if (isDown.value) {
        return 'bg-rose-950';
    }
    if (isCritical.value) {
        return 'bg-gradient-to-r from-rose-700 via-rose-500 to-rose-400 animate-pulse shadow-[0_0_12px_rgba(244,63,94,0.55)]';
    }
    if (percentage.value <= 55) {
        return 'bg-gradient-to-r from-rose-700 via-rose-500 to-amber-400';
    }
    return 'bg-gradient-to-r from-rose-700 via-rose-500 to-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.35)]';
});
</script>
