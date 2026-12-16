<template>
    <div
        :class="
            embedded
                ? 'flex flex-col space-y-4 text-start'
                : 'fantasy-card rounded-2xl border border-slate-800/90 overflow-hidden flex flex-col'
        "
    >
        <!-- Header (standalone mode) -->
        <div
            v-if="!embedded"
            class="px-4 py-3 border-b border-slate-800/80 bg-slate-900/60 flex flex-wrap items-center justify-between gap-2"
        >
            <div class="flex items-center gap-2.5 min-w-0 text-start">
                <span class="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-500/35 text-sky-400 flex items-center justify-center shrink-0">
                    <AppIcon name="calendar" icon-class="w-4 h-4" />
                </span>
                <div class="min-w-0">
                    <h3 class="font-display text-sm sm:text-base font-bold text-white truncate">
                        {{ t('sessions.panelTitle') }}
                    </h3>
                    <p class="text-[11px] text-slate-400 truncate">
                        {{ t('sessions.panelSubtitle') }}
                    </p>
                </div>
            </div>

            <button
                v-if="isDm && !activeSession"
                type="button"
                :disabled="starting"
                @click="startSession()"
                class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-bold text-xs transition cursor-pointer shrink-0 disabled:opacity-50"
            >
                <AppIcon name="play" icon-class="w-3.5 h-3.5" />
                <span>{{ starting ? t('sessions.startingBtn') : t('sessions.startNowBtn') }}</span>
            </button>
        </div>

        <!-- Embedded Quick Start Header -->
        <div
            v-else-if="isDm && !activeSession"
            class="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-950/75 border border-slate-800/80 p-3.5"
        >
            <p class="text-xs text-slate-400 min-w-0 flex-1">
                {{ t('sessions.panelSubtitle') }}
            </p>
            <button
                type="button"
                :disabled="starting"
                @click="startSession()"
                class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-bold text-xs transition cursor-pointer shrink-0 disabled:opacity-50 w-full sm:w-auto"
            >
                <AppIcon name="play" icon-class="w-3.5 h-3.5" />
                <span>{{ starting ? t('sessions.startingBtn') : t('sessions.startNowBtn') }}</span>
            </button>
        </div>

        <div :class="embedded ? 'space-y-4 text-start' : 'p-4 space-y-4 text-start flex-1'">
            <!-- Active Session Banner -->
            <div
                v-if="activeSession"
                class="rounded-xl border p-3.5 space-y-2.5"
                :class="
                    activeSession.requires_force_close || requiresForceClose
                        ? 'bg-rose-500/15 border-rose-500/50'
                        : 'bg-rose-500/10 border-rose-500/35'
                "
            >
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500 text-white shrink-0">
                            <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                            <span>{{ t('sessions.statusActive') }}</span>
                        </span>
                        <span class="text-sm font-bold text-white truncate">
                            {{ activeSession.title || t('sessions.untitledSession') }}
                        </span>
                    </div>

                    <div class="flex items-center gap-2 shrink-0">
                        <span
                            dir="ltr"
                            class="font-mono text-sm font-extrabold text-rose-200 tabular-nums px-2.5 py-1 rounded-lg bg-slate-950/90 border border-rose-500/35 inline-block"
                        >
                            {{ formatElapsedTimer(activeSession.started_at, tickNow) }}
                        </span>

                        <button
                            v-if="isDm"
                            type="button"
                            :disabled="endingSessionIds.has(activeSession.id)"
                            @click="handleEndSession(activeSession)"
                            class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                        >
                            <AppIcon name="stop" icon-class="w-3 h-3" />
                            <span>{{ t('sessions.endSessionBtn') }}</span>
                        </button>
                    </div>
                </div>

                <p
                    v-if="isDm && (activeSession.requires_force_close || requiresForceClose)"
                    class="text-xs text-rose-200 flex items-center gap-1.5"
                >
                    <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{{ t('sessions.forceCloseWarning') }}</span>
                </p>
            </div>

            <!-- DM Schedule Form -->
            <form
                v-if="isDm"
                @submit.prevent="scheduleSession"
                class="rounded-xl bg-slate-950/75 border border-slate-800/80 p-3 space-y-2.5"
            >
                <div>
                    <input
                        v-model.trim="scheduleForm.title"
                        type="text"
                        dir="auto"
                        :placeholder="t('sessions.titlePlaceholder')"
                        class="fantasy-input w-full px-3 py-2 rounded-xl text-xs sm:text-sm"
                    />
                </div>
                <div class="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <input
                        v-model="scheduleForm.scheduled_at"
                        type="datetime-local"
                        dir="ltr"
                        required
                        :aria-label="t('sessions.dateTimeLabel')"
                        class="fantasy-input flex-1 min-w-0 w-full px-3 py-2 rounded-xl text-xs font-mono"
                    />
                    <button
                        type="submit"
                        :disabled="scheduling"
                        class="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                        <AppIcon name="calendar" icon-class="w-3.5 h-3.5 shrink-0" />
                        <span>{{ scheduling ? t('sessions.schedulingBtn') : t('sessions.scheduleBtn') }}</span>
                    </button>
                </div>
            </form>

            <!-- Upcoming Scheduled Sessions -->
            <div
                v-if="scheduledSessions.length === 0"
                class="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-4 text-center text-xs text-slate-400"
            >
                {{ t('sessions.scheduledEmpty') }}
            </div>

            <div v-else class="space-y-2 max-h-52 overflow-y-auto pe-1">
                <div
                    v-for="sess in scheduledSessions"
                    :key="sess.id"
                    class="rounded-xl bg-slate-950/75 border border-slate-800/80 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2.5"
                >
                    <div class="min-w-0 flex-1 space-y-0.5">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="text-xs font-bold text-slate-100 truncate">
                                {{ sess.title || t('sessions.untitledSession') }}
                            </span>
                            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                                {{ formatSessionCountdown(sess.scheduled_at, tickNow, t, lang) }}
                            </span>
                        </div>
                        <p dir="ltr" class="text-[11px] font-mono text-slate-400 inline-block tabular-nums">
                            {{ formatLocalDateTime(sess.scheduled_at) }}
                        </p>
                    </div>

                    <div v-if="isDm" class="flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            :disabled="!!activeSession || starting"
                            @click="startSession(sess.id)"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/35 text-[11px] font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <AppIcon name="play" icon-class="w-3 h-3" />
                            <span>{{ t('sessions.startScheduledBtn') }}</span>
                        </button>
                        <button
                            type="button"
                            @click="deleteSession(sess)"
                            class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                            :title="t('sessions.cancelBtn')"
                            :aria-label="t('sessions.cancelBtn')"
                        >
                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, inject } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    useSessionHub,
    formatElapsedTimer,
    formatSessionCountdown,
} from '../composables/useSessionHub';

const toast = inject('toast', null);
const { t, lang, translateApiMessage } = useI18n();
const {
    tickNow,
    endingSessionIds,
    fetchReminders,
    endActiveSession,
} = useSessionHub();

const props = defineProps({
    campaignId: {
        type: [Number, String],
        required: true,
    },
    isDm: {
        type: Boolean,
        default: false,
    },
    sessions: {
        type: Array,
        default: () => [],
    },
    requiresForceClose: {
        type: Boolean,
        default: false,
    },
    embedded: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['refresh']);

const defaultDateTimeInput = () => {
    const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
    d.setHours(20, 0, 0, 0);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const scheduleForm = reactive({
    title: '',
    scheduled_at: defaultDateTimeInput(),
});

const starting = ref(false);
const scheduling = ref(false);

const activeSession = computed(() =>
    (props.sessions || []).find((s) => s.status === 'active') || null
);

const scheduledSessions = computed(() =>
    (props.sessions || [])
        .filter((s) => s.status === 'scheduled')
        .sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at))
);

const formatLocalDateTime = (iso) => {
    try {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return d.toLocaleString(lang.value === 'fa' ? 'fa-IR' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    } catch (_) {
        return '';
    }
};

const scheduleSession = async () => {
    if (!scheduleForm.scheduled_at) return;
    scheduling.value = true;
    try {
        const isoUtc = new Date(scheduleForm.scheduled_at).toISOString();
        await api.post(`/campaigns/${props.campaignId}/sessions`, {
            title: scheduleForm.title || null,
            scheduled_at: isoUtc,
        });
        scheduleForm.title = '';
        scheduleForm.scheduled_at = defaultDateTimeInput();
        toast?.success(t('sessions.scheduledToast'));
        await fetchReminders({ toast, t, lang: lang.value });
        emit('refresh');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sessions.scheduleError'));
    } finally {
        scheduling.value = false;
    }
};

const startSession = async (sessionId = null) => {
    starting.value = true;
    try {
        await api.post(`/campaigns/${props.campaignId}/sessions/start`, {
            session_id: sessionId,
            title: sessionId ? undefined : scheduleForm.title || null,
        });
        if (!sessionId) scheduleForm.title = '';
        toast?.success(t('sessions.startedToast'));
        await fetchReminders({ toast, t, lang: lang.value });
        emit('refresh');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sessions.startError'));
    } finally {
        starting.value = false;
    }
};

const handleEndSession = async (sess) => {
    const res = await endActiveSession(sess, { toast, t, translateApiMessage });
    if (res) {
        emit('refresh');
    }
};

const deleteSession = async (sess) => {
    try {
        await api.delete(`/campaigns/${props.campaignId}/sessions/${sess.id}`);
        toast?.success(t('sessions.deletedToast'));
        await fetchReminders({ toast, t, lang: lang.value });
        emit('refresh');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sessions.deleteError'));
    }
};
</script>
