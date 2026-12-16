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
                class="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
                @click.self="$emit('cancel')"
            >
                <div
                    class="fantasy-card w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl p-5 sm:p-6 space-y-5 border"
                    :class="variant === 'danger' ? 'border-rose-500/35' : 'border-amber-500/35'"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="flex items-start gap-3.5">
                        <div
                            class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                            :class="
                                variant === 'danger'
                                    ? 'bg-rose-500/15 border-rose-500/30 text-rose-400'
                                    : 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                            "
                        >
                            <AppIcon :name="variant === 'danger' ? 'alert' : 'd20'" icon-class="w-5 h-5" />
                        </div>

                        <div class="space-y-1 text-start">
                            <h3 class="font-display text-lg font-bold text-white">
                                {{ title || t('common.confirmAction') }}
                            </h3>
                            <p class="text-sm text-slate-300 leading-relaxed">
                                {{ message || t('common.confirmPrompt') }}
                            </p>
                        </div>
                    </div>

                    <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 sm:gap-2.5 pt-2 border-t border-slate-800/80">
                        <button
                            type="button"
                            @click="$emit('cancel')"
                            class="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium transition cursor-pointer"
                        >
                            {{ cancelLabel || t('common.cancel') }}
                        </button>
                        <button
                            type="button"
                            @click="$emit('confirm')"
                            class="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl text-sm font-bold transition cursor-pointer"
                            :class="
                                variant === 'danger'
                                    ? 'bg-rose-500 hover:bg-rose-400 text-slate-950'
                                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            "
                        >
                            {{ confirmLabel || t('common.confirm') }}
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    title: {
        type: String,
        default: '',
    },
    message: {
        type: String,
        default: '',
    },
    confirmLabel: {
        type: String,
        default: '',
    },
    cancelLabel: {
        type: String,
        default: '',
    },
    variant: {
        type: String,
        default: 'danger',
    },
});

const emit = defineEmits(['confirm', 'cancel']);

const handleKeydown = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('cancel');
    }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>
