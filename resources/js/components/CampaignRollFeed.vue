<template>
    <div
        class="fantasy-card rounded-2xl border border-slate-800/90 overflow-hidden flex flex-col"
        :class="compact ? 'shadow-2xl max-h-full' : ''"
    >
        <!-- Header -->
        <div class="px-4 py-3 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between gap-2 shrink-0">
            <div class="flex items-center gap-2 min-w-0 text-start">
                <span class="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                    <AppIcon name="d20" icon-class="w-4 h-4" />
                </span>
                <h3 class="font-display text-sm sm:text-base font-bold text-white truncate">
                    {{ t('rollFeed.title') }}
                </h3>
                <span class="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 shrink-0">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>{{ t('rollFeed.liveBadge') }}</span>
                </span>
            </div>

            <div class="flex items-center gap-1.5 shrink-0">
                <button
                    type="button"
                    @click="fetchRolls({ silent: false })"
                    :disabled="refreshing"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800/80 transition cursor-pointer disabled:opacity-50"
                    :title="t('rollFeed.liveBadge')"
                >
                    <AppIcon name="refresh" :icon-class="refreshing ? 'w-3.5 h-3.5 animate-spin' : 'w-3.5 h-3.5'" />
                </button>

                <button
                    v-if="closable"
                    type="button"
                    @click="$emit('close')"
                    class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                    :aria-label="t('rollFeed.closeBtn')"
                >
                    <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                </button>
            </div>
        </div>

        <!-- Body -->
        <div
            class="p-3 sm:p-4 overflow-y-auto space-y-2 text-start flex-1 min-h-0"
            :class="compact ? 'max-h-[52dvh]' : 'max-h-72 sm:max-h-80'"
        >
            <div v-if="loading" class="space-y-2">
                <div v-for="n in 3" :key="n" class="h-12 rounded-xl bg-slate-900/70 animate-pulse"></div>
            </div>

            <div
                v-else-if="loadError"
                class="rounded-xl bg-rose-500/10 border border-rose-500/30 p-3 text-xs text-rose-300 flex items-center gap-2"
            >
                <AppIcon name="alert" icon-class="w-4 h-4 shrink-0" />
                <span>{{ loadError }}</span>
            </div>

            <div
                v-else-if="rolls.length === 0"
                class="rounded-xl border border-dashed border-slate-800 bg-slate-950/50 p-5 text-center text-xs text-slate-400 leading-relaxed"
            >
                {{ t('rollFeed.empty') }}
            </div>

            <TransitionGroup
                v-else
                tag="div"
                class="space-y-2"
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
            >
                <div
                    v-for="roll in rolls"
                    :key="roll.id"
                    class="rounded-xl border px-3 py-2.5 flex items-center justify-between gap-3 transition"
                    :class="rollRowClass(roll)"
                >
                    <div class="min-w-0 flex-1 space-y-0.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-xs font-bold text-slate-100 truncate max-w-[140px]">
                                {{ roll.character_name || roll.user?.name || t('common.unknown') }}
                            </span>

                            <span
                                v-if="roll.user?.name && roll.character_name && roll.character_name !== roll.user.name"
                                class="text-[10px] text-slate-500 truncate max-w-[100px]"
                            >
                                ({{ roll.user.name }})
                            </span>

                            <span
                                v-if="roll.is_private"
                                class="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-violet-500/20 border border-violet-400/40 text-violet-200 shrink-0"
                            >
                                <AppIcon name="eye-off" icon-class="w-2.5 h-2.5" />
                                <span>{{ t('dice.privateBadge') }}</span>
                            </span>

                            <span
                                v-if="roll.is_crit"
                                class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 shrink-0"
                            >
                                {{ t('dice.natural20') }}
                            </span>
                            <span
                                v-else-if="roll.is_fumble"
                                class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-md bg-rose-500 text-white shrink-0"
                            >
                                {{ t('dice.natural1') }}
                            </span>
                        </div>

                        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400">
                            <span class="text-slate-300 font-medium truncate max-w-full">
                                {{ roll.roll_label }}
                            </span>
                            <span class="text-slate-700">•</span>
                            <span dir="ltr" class="font-mono text-amber-300/90 inline-block tabular-nums">
                                {{ roll.formula }}
                            </span>
                            <span v-if="roll.created_at" class="text-[10px] text-slate-500 ms-auto sm:ms-0">
                                {{ formatTime(roll.created_at) }}
                            </span>
                        </div>
                    </div>

                    <div
                        dir="ltr"
                        class="shrink-0 min-w-[2.5rem] h-9 px-2 rounded-lg border font-mono text-base font-extrabold tabular-nums flex items-center justify-center"
                        :class="totalBadgeClass(roll)"
                    >
                        {{ roll.total }}
                    </div>
                </div>
            </TransitionGroup>
        </div>
    </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const { t, lang, translateApiMessage } = useI18n();

const props = defineProps({
    campaignId: {
        type: [Number, String],
        required: true,
    },
    isDm: {
        type: Boolean,
        default: false,
    },
    compact: {
        type: Boolean,
        default: false,
    },
    closable: {
        type: Boolean,
        default: false,
    },
    incomingRoll: {
        type: Object,
        default: null,
    },
    clearNonce: {
        type: Number,
        default: 0,
    },
});

defineEmits(['close']);

const rolls = ref([]);
const loading = ref(true);
const refreshing = ref(false);
const loadError = ref('');
let pollTimer = null;
let isFetching = false;

const mergeIncomingRoll = (incoming) => {
    if (!incoming || !incoming.id) return;
    if (rolls.value.some((r) => r.id === incoming.id)) return;
    rolls.value = [incoming, ...rolls.value].slice(0, 40);
};

const fetchRolls = async ({ silent = true } = {}) => {
    if (!props.campaignId || isFetching) return;
    isFetching = true;
    if (!silent) refreshing.value = true;

    try {
        const { data } = await api.get(`/campaigns/${props.campaignId}/rolls`);
        rolls.value = Array.isArray(data) ? data : [];
        loadError.value = '';
    } catch (err) {
        if (!silent || loading.value) {
            loadError.value = translateApiMessage(err.response?.data?.message, 'rollFeed.loadError');
        }
    } finally {
        loading.value = false;
        refreshing.value = false;
        isFetching = false;
    }
};

const startPolling = () => {
    stopPolling();
    pollTimer = setInterval(() => {
        if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
            fetchRolls({ silent: true });
        }
    }, 4000);
};

const stopPolling = () => {
    if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
    }
};

const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
        fetchRolls({ silent: true });
    }
};

const formatTime = (iso) => {
    try {
        const date = new Date(iso);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleTimeString(lang.value === 'fa' ? 'fa-IR' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    } catch (_) {
        return '';
    }
};

const rollRowClass = (roll) => {
    if (roll.is_crit) {
        return 'bg-gradient-to-r from-amber-500/12 via-slate-950/90 to-emerald-500/10 border-amber-400/50';
    }
    if (roll.is_fumble) {
        return 'bg-gradient-to-r from-rose-500/12 via-slate-950/90 to-rose-950/30 border-rose-500/45';
    }
    if (roll.is_private) {
        return 'bg-violet-950/20 border-violet-500/35';
    }
    return 'bg-slate-950/75 border-slate-800/80';
};

const totalBadgeClass = (roll) => {
    if (roll.is_crit) {
        return 'bg-amber-400/20 border-amber-400/60 text-amber-300';
    }
    if (roll.is_fumble) {
        return 'bg-rose-500/20 border-rose-500/60 text-rose-300';
    }
    if (roll.is_private) {
        return 'bg-violet-500/15 border-violet-500/40 text-violet-200';
    }
    return 'bg-slate-900 border-slate-800 text-white';
};

watch(
    () => props.incomingRoll,
    (next) => {
        if (next) mergeIncomingRoll(next);
    }
);

watch(
    () => props.clearNonce,
    () => {
        rolls.value = [];
        fetchRolls({ silent: false });
    }
);

watch(
    () => props.campaignId,
    () => {
        loading.value = true;
        rolls.value = [];
        fetchRolls({ silent: false });
        startPolling();
    }
);

onMounted(() => {
    fetchRolls({ silent: false });
    startPolling();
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
