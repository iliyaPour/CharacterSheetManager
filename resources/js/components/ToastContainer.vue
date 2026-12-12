<template>
    <div
        class="fixed top-16 sm:top-20 end-3 sm:end-4 z-50 flex flex-col gap-2 w-[calc(100vw-1.5rem)] max-w-sm pointer-events-none"
        aria-live="polite"
    >
        <TransitionGroup
            enter-active-class="transition duration-250 ease-out"
            enter-from-class="opacity-0 translate-y-2 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1 scale-95"
        >
            <div
                v-for="item in toasts"
                :key="item.id"
                class="pointer-events-auto rounded-xl border backdrop-blur-xl px-4 py-3 shadow-2xl flex items-start gap-3"
                :class="toneClasses(item.type)"
                role="status"
            >
                <div class="mt-0.5 shrink-0">
                    <AppIcon :name="toneIcon(item.type)" icon-class="w-4 h-4" />
                </div>

                <div class="flex-1 min-w-0 text-start">
                    <p v-if="item.title" class="text-xs font-bold tracking-wide uppercase opacity-90">
                        {{ item.title }}
                    </p>
                    <p class="text-sm text-slate-100 leading-snug break-words">
                        {{ item.message }}
                    </p>
                </div>

                <button
                    type="button"
                    @click="$emit('dismiss', item.id)"
                    class="shrink-0 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                    :aria-label="t('common.dismiss')"
                >
                    <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                </button>
            </div>
        </TransitionGroup>
    </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

defineProps({
    toasts: {
        type: Array,
        required: true,
    },
});

defineEmits(['dismiss']);

const toneClasses = (type) => {
    switch (type) {
        case 'success':
            return 'bg-slate-900/95 border-emerald-500/40 text-emerald-400 shadow-emerald-950/50';
        case 'error':
            return 'bg-slate-900/95 border-rose-500/45 text-rose-400 shadow-rose-950/50';
        case 'warning':
            return 'bg-slate-900/95 border-amber-500/45 text-amber-400 shadow-amber-950/50';
        default:
            return 'bg-slate-900/95 border-slate-700/80 text-amber-300 shadow-black/60';
    }
};

const toneIcon = (type) => {
    switch (type) {
        case 'success':
            return 'check';
        case 'error':
        case 'warning':
            return 'alert';
        default:
            return 'd20';
    }
};
</script>
