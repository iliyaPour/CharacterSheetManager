import { ref, computed } from 'vue';
import api from '../api';

const activeSessions = ref([]);
const upcomingSessions = ref([]);
const loadingReminders = ref(false);
const tickNow = ref(Date.now());
const sessionVersion = ref(0);
const endingSessionIds = ref(new Set());

let tickInterval = null;
let heartbeatInterval = null;
let refreshInterval = null;
const notifiedKeys = new Set();

export const formatElapsedTimer = (startedAt, nowMs = tickNow.value) => {
    if (!startedAt) return '00:00:00';
    const startMs = new Date(startedAt).getTime();
    if (Number.isNaN(startMs)) return '00:00:00';

    const totalSeconds = Math.max(0, Math.floor((nowMs - startMs) / 1000));
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
};

export const formatPlaytime = (totalMinutes, t) => {
    const mins = Math.max(0, Number(totalMinutes) || 0);
    if (mins === 0) {
        return t('sessions.hoursPlayed', { hours: 0 });
    }
    if (mins < 60) {
        return t('sessions.minutesPlayed', { count: mins });
    }
    const hours = Math.round((mins / 60) * 10) / 10;
    return t('sessions.hoursPlayed', { hours });
};

export const formatSessionCountdown = (scheduledAt, nowMs, t, lang = 'en') => {
    if (!scheduledAt) return '';
    const target = new Date(scheduledAt);
    const targetMs = target.getTime();
    if (Number.isNaN(targetMs)) return '';

    const diffMinutes = Math.round((targetMs - nowMs) / 60000);
    if (diffMinutes <= 0) {
        return t('reminders.startingNow');
    }
    if (diffMinutes < 60) {
        return t('reminders.inMinutes', { count: diffMinutes });
    }
    const diffHours = Math.round(diffMinutes / 60);
    if (diffHours < 18) {
        return t('reminders.inHours', { count: diffHours });
    }

    const locale = lang === 'fa' ? 'fa-IR' : 'en-US';
    const nowDate = new Date(nowMs);
    const tomorrow = new Date(nowDate);
    tomorrow.setDate(nowDate.getDate() + 1);

    const timeStr = target.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    if (
        target.getFullYear() === tomorrow.getFullYear() &&
        target.getMonth() === tomorrow.getMonth() &&
        target.getDate() === tomorrow.getDate()
    ) {
        return t('reminders.tomorrowAt', { time: timeStr });
    }

    return target.toLocaleString(locale, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const syncTickTimer = () => {
    if (activeSessions.value.length > 0 && !tickInterval) {
        tickNow.value = Date.now();
        tickInterval = setInterval(() => {
            tickNow.value = Date.now();
        }, 1000);
    } else if (activeSessions.value.length === 0 && tickInterval) {
        clearInterval(tickInterval);
        tickInterval = null;
    }
};

const checkReminderToasts = (toast, t, lang) => {
    if (!toast || !t) return;
    const nowMs = Date.now();

    for (const active of activeSessions.value) {
        const key = `active-${active.id}`;
        if (!notifiedKeys.has(key)) {
            notifiedKeys.add(key);
            toast.info(
                t('reminders.activeLiveToast', {
                    campaign: active.campaign?.name || t('common.unknown'),
                })
            );
        }
    }

    for (const sched of upcomingSessions.value) {
        const startMs = new Date(sched.scheduled_at).getTime();
        if (Number.isNaN(startMs)) continue;
        const diffMs = startMs - nowMs;
        if (diffMs > -5 * 60000 && diffMs <= 60 * 60000) {
            const key = `soon-${sched.id}`;
            if (!notifiedKeys.has(key)) {
                notifiedKeys.add(key);
                toast.warning(
                    t('reminders.startingSoonToast', {
                        campaign: sched.campaign?.name || t('common.unknown'),
                        when: formatSessionCountdown(sched.scheduled_at, nowMs, t, lang),
                    })
                );
            }
        }
    }
};

export function useSessionHub() {
    const primaryActiveSession = computed(() => activeSessions.value[0] || null);
    const requiresForceClose = computed(() =>
        activeSessions.value.some((s) => !!s.requires_force_close)
    );
    const totalReminderCount = computed(
        () => activeSessions.value.length + upcomingSessions.value.length
    );

    const fetchReminders = async ({ toast = null, t = null, lang = 'en' } = {}) => {
        if (!localStorage.getItem('dnd_token')) {
            activeSessions.value = [];
            upcomingSessions.value = [];
            syncTickTimer();
            return;
        }

        loadingReminders.value = true;
        try {
            const { data } = await api.get('/reminders');
            activeSessions.value = Array.isArray(data.active) ? data.active : [];
            upcomingSessions.value = Array.isArray(data.upcoming) ? data.upcoming : [];
            syncTickTimer();
            checkReminderToasts(toast, t, lang);
        } catch (_) {
            // Keep existing hub state smoothly on transient errors
        } finally {
            loadingReminders.value = false;
        }
    };

    const sendHeartbeats = async () => {
        if (
            !localStorage.getItem('dnd_token') ||
            typeof document === 'undefined' ||
            document.visibilityState !== 'visible' ||
            activeSessions.value.length === 0
        ) {
            return;
        }

        for (const sess of activeSessions.value) {
            try {
                const { data } = await api.post(`/sessions/${sess.id}/heartbeat`);
                if (data?.session) {
                    const idx = activeSessions.value.findIndex((s) => s.id === sess.id);
                    if (idx !== -1) {
                        activeSessions.value[idx] = {
                            ...activeSessions.value[idx],
                            ...data.session,
                        };
                    }
                }
            } catch (err) {
                if (err.response?.status === 409) {
                    await fetchReminders();
                    sessionVersion.value += 1;
                }
            }
        }
    };

    const endActiveSession = async (session, { toast = null, t = null, translateApiMessage = null } = {}) => {
        if (!session || endingSessionIds.value.has(session.id)) return null;
        endingSessionIds.value.add(session.id);

        try {
            const { data } = await api.post(
                `/campaigns/${session.campaign_id}/sessions/${session.id}/end`
            );
            activeSessions.value = activeSessions.value.filter((s) => s.id !== session.id);
            syncTickTimer();
            sessionVersion.value += 1;
            await fetchReminders();
            if (toast && t) {
                toast.success(
                    t('sessions.endedToast', {
                        duration: formatPlaytime(data?.session?.duration_minutes || 1, t),
                    })
                );
            }
            return data;
        } catch (err) {
            if (toast && t) {
                const fallback = t('sessions.endError');
                toast.error(
                    translateApiMessage
                        ? translateApiMessage(err.response?.data?.message, 'sessions.endError')
                        : fallback
                );
            }
            return null;
        } finally {
            endingSessionIds.value.delete(session.id);
        }
    };

    const startHubLoops = (context) => {
        stopHubLoops();
        fetchReminders(context);

        heartbeatInterval = setInterval(() => {
            sendHeartbeats();
        }, 5 * 60 * 1000);

        refreshInterval = setInterval(() => {
            if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
                fetchReminders(context);
            }
        }, 60 * 1000);
    };

    const stopHubLoops = () => {
        if (tickInterval) {
            clearInterval(tickInterval);
            tickInterval = null;
        }
        if (heartbeatInterval) {
            clearInterval(heartbeatInterval);
            heartbeatInterval = null;
        }
        if (refreshInterval) {
            clearInterval(refreshInterval);
            refreshInterval = null;
        }
    };

    const clearSessionHub = () => {
        stopHubLoops();
        activeSessions.value = [];
        upcomingSessions.value = [];
        notifiedKeys.clear();
    };

    return {
        activeSessions,
        upcomingSessions,
        primaryActiveSession,
        requiresForceClose,
        totalReminderCount,
        loadingReminders,
        tickNow,
        sessionVersion,
        endingSessionIds,
        fetchReminders,
        sendHeartbeats,
        endActiveSession,
        startHubLoops,
        stopHubLoops,
        clearSessionHub,
    };
}
