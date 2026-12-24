<template>
    <span
        class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/60 text-emerald-300 text-[9px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 leading-none"
    >
        <span
            v-if="pulse"
            class="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse shrink-0"
        ></span>
        <span dir="ltr" v-if="count !== null && count !== undefined" class="font-mono inline-block">
            {{ count }} {{ displayLabel }}
        </span>
        <span v-else>{{ displayLabel }}</span>
        <button
            v-if="dismissible"
            type="button"
            @click.stop="$emit('dismiss')"
            class="ms-0.5 -me-0.5 p-0.5 rounded-full hover:bg-emerald-400/25 text-emerald-200 hover:text-white transition cursor-pointer leading-none"
            :aria-label="t('unlocks.dismissAria')"
            :title="t('unlocks.dismissAria')"
        >
            ×
        </button>
    </span>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

const props = defineProps({
    label: { type: String, default: '' },
    count: { type: Number, default: null },
    dismissible: { type: Boolean, default: false },
    pulse: { type: Boolean, default: false },
});

defineEmits(['dismiss']);

const displayLabel = computed(() => props.label || t('unlocks.newBadge'));
</script>
