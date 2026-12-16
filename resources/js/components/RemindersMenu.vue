<template>
    <div class="relative">
        <button
            type="button"
            @click="open = !open"
            :aria-expanded="open"
            :aria-label="t('reminders.bellAria')"
            :title="t('reminders.bellAria')"
            class="relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-amber-500/40 transition cursor-pointer shrink-0"
        >
            <AppIcon name="bell" icon-class="w-4 h-4" />
            <span
                v-if="totalReminderCount > 0"
                dir="ltr"
                class="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-mono font-extrabold tabular-nums flex items-center justify-center shadow"
                :class="
                    activeSessions.length > 0
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-amber-400 text-slate-950'
                "
            >
                {{ totalReminderCount }}
            </span>
        </button>

        <!-- Click-Outside Backdrop -->
        <div
            v-if="open"
            class="fixed inset-0 z-40"
            @click="open = false"
        ></div>

        <!-- Dropdown / Mobile Drawer -->
        <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-1 scale-95"
        >
            <div
                v-if="open"
                class="fixed sm:absolute top-16 sm:top-11 end-3 sm:end-0 z-50 w-[min(calc(100vw-1.5rem),22rem)] fantasy-card rounded-2xl border border-amber-500/35 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95)] overflow-hidden text-start"
            >
                <div class="px-4 py-3 border-b border-slate-800/80 bg-slate-900/70 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <AppIcon name="calendar" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                        <h3 class="font-display text-sm font-bold text-white truncate">
                            {{ t('reminders.drawerTitle') }}
                        </h3>
                    </div>
                    <button
                        type="button"
                        @click="open = false"
                        class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                        :aria-label="t('common.dismiss')"
                    >
                        <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                    </button>
                </div>

                <div class="p-3 max-h-[65dvh] overflow-y-auto space-y-3">
                    <div
                        v-if="activeSessions.length === 0 && upcomingSessions.length === 0"
                        class="rounded-xl border border-dashed border-slate-800 p-5 text-center text-xs text-slate-400"
                    >
                        {{ t('reminders.empty') }}
                    </div>

                    <!-- Active Live Sessions -->
                    <div v-if="activeSessions.length > 0" class="space-y-1.5">
                        <p class="text-[10px] font-bold uppercase tracking-wider text-rose-300 px-1">
                            {{ t('reminders.activeSection') }}
                        </p>
                        <router-link
                            v-for="sess in activeSessions"
                            :key="'rem-act-' + sess.id"
                            :to="{ name: 'campaign', params: { id: sess.campaign_id } }"
                            @click="open = false"
                            class="block rounded-xl bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/35 p-3 space-y-1 transition"
                        >
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-bold text-white truncate">
                                    {{ sess.campaign?.name || t('common.unknown') }}
                                </span>
                                <span class="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-500 text-white shrink-0">
                                    <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                    <span>{{ t('reminders.liveBadge') }}</span>
                                </span>
                            </div>
                            <div class="flex items-center justify-between gap-2 text-[11px] text-slate-300">
                                <span class="truncate">{{ sess.title || t('sessions.untitledSession') }}</span>
                                <span dir="ltr" class="font-mono font-bold text-rose-300 tabular-nums shrink-0 inline-block">
                                    {{ formatElapsedTimer(sess.started_at, tickNow) }}
                                </span>
                            </div>
                        </router-link>
                    </div>

                    <!-- Upcoming Scheduled Sessions -->
                    <div v-if="upcomingSessions.length > 0" class="space-y-1.5">
                        <p class="text-[10px] font-bold uppercase tracking-wider text-amber-300 px-1">
                            {{ t('reminders.upcomingSection') }}
                        </p>
                        <router-link
                            v-for="sess in upcomingSessions"
                            :key="'rem-up-' + sess.id"
                            :to="{ name: 'campaign', params: { id: sess.campaign_id } }"
                            @click="open = false"
                            class="block rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800/90 hover:border-amber-500/40 p-3 space-y-1 transition"
                        >
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-bold text-amber-200 truncate">
                                    {{ sess.campaign?.name || t('common.unknown') }}
                                </span>
                                <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 shrink-0">
                                    {{ formatSessionCountdown(sess.scheduled_at, tickNow, t, lang) }}
                                </span>
                            </div>
                            <p class="text-[11px] text-slate-400 truncate">
                                {{ sess.title || t('sessions.untitledSession') }}
                            </p>
                        </router-link>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    useSessionHub,
    formatElapsedTimer,
    formatSessionCountdown,
} from '../composables/useSessionHub';

const route = useRoute();
const { t, lang } = useI18n();
const { activeSessions, upcomingSessions, totalReminderCount, tickNow } = useSessionHub();

const open = ref(false);

watch(
    () => route.fullPath,
    () => {
        open.value = false;
    }
);

const onEsc = (e) => {
    if (e.key === 'Escape' && open.value) open.value = false;
};

onMounted(() => window.addEventListener('keydown', onEsc));
onUnmounted(() => window.removeEventListener('keydown', onEsc));
</script>
