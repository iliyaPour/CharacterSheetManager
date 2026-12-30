<template>
    <div class="min-h-screen flex flex-col text-slate-100 relative">
        <!-- Sticky Glassmorphic Top Navbar -->
        <header
            v-if="isAuthenticated"
            class="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090b10]/85 backdrop-blur-xl"
        >
            <div class="arcane-divider opacity-40"></div>
            <div class="max-w-6xl mx-auto px-3 sm:px-5 lg:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
                <!-- Brand Emblem -->
                <router-link
                    to="/"
                    class="flex items-center gap-2 sm:gap-2.5 group min-w-0 flex-1 md:flex-initial"
                >
                    <span
                        class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/5 border border-amber-500/35 flex items-center justify-center text-amber-400 shadow-[0_0_20px_-6px_rgba(245,158,11,0.5)] group-hover:border-amber-400/70 transition shrink-0"
                    >
                        <AppIcon name="d20" icon-class="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                    <div class="flex flex-col text-start leading-none min-w-0">
                        <span class="font-display font-bold text-sm sm:text-base lg:text-lg text-amber-300 tracking-wider group-hover:text-amber-200 transition truncate">
                            {{ t('app.name') }}
                        </span>
                        <span class="text-[10px] font-medium text-slate-400 tracking-widest uppercase hidden sm:block mt-0.5 truncate">
                            {{ t('app.tagline') }}
                        </span>
                    </div>
                </router-link>

                <!-- Desktop & Tablet Landscape Navigation -->
                <nav class="hidden md:flex items-center gap-2 lg:gap-2.5 shrink-0">
                    <LangToggle />
                    <RemindersMenu />

                    <router-link
                        to="/sheets/create"
                        class="inline-flex items-center gap-1.5 text-sm font-bold px-3.5 py-1.5 rounded-xl transition shadow-sm whitespace-nowrap"
                        :class="
                            route.name === 'sheet-create'
                                ? 'bg-amber-300 text-slate-950 ring-2 ring-amber-400/40'
                                : 'bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950'
                        "
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ t('app.newSheet') }}</span>
                    </router-link>

                    <!-- Profile Dropdown Trigger & Menu -->
                    <div ref="profileMenuRef" class="relative shrink-0">
                        <button
                            type="button"
                            @click="profileMenuOpen = !profileMenuOpen"
                            :aria-expanded="profileMenuOpen"
                            aria-haspopup="menu"
                            :aria-label="t('app.profileMenuAria')"
                            class="inline-flex items-center gap-2 ps-2 pe-2.5 py-1 rounded-full bg-slate-900/90 hover:bg-slate-800 border text-xs text-slate-200 hover:text-amber-200 transition cursor-pointer"
                            :class="
                                profileMenuOpen
                                    ? 'border-amber-500/60 bg-slate-800 text-amber-200'
                                    : currentUser?.is_admin
                                      ? 'border-violet-500/40 hover:border-violet-400/70'
                                      : 'border-slate-800 hover:border-amber-500/45'
                            "
                        >
                            <span
                                class="w-6 h-6 rounded-full font-bold flex items-center justify-center text-[11px] uppercase shrink-0 border"
                                :class="
                                    currentUser?.is_admin
                                        ? 'bg-violet-500/20 border-violet-400/45 text-violet-200'
                                        : 'bg-amber-500/20 border-amber-500/35 text-amber-300'
                                "
                            >
                                {{ currentUser?.name?.charAt(0) || 'A' }}
                            </span>
                            <span class="max-w-[130px] truncate font-medium">
                                {{ currentUser?.name || t('common.loading') }}
                            </span>
                            <AppIcon
                                name="chevron-down"
                                icon-class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0"
                                :class="profileMenuOpen ? 'rotate-180 text-amber-300' : ''"
                            />
                        </button>

                        <Transition
                            enter-active-class="transition duration-150 ease-out"
                            enter-from-class="opacity-0 scale-95 -translate-y-1"
                            enter-to-class="opacity-100 scale-100 translate-y-0"
                            leave-active-class="transition duration-100 ease-in"
                            leave-from-class="opacity-100 scale-100 translate-y-0"
                            leave-to-class="opacity-0 scale-95 -translate-y-1"
                        >
                            <div
                                v-if="profileMenuOpen"
                                role="menu"
                                class="absolute top-full end-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-[#0d111a]/95 backdrop-blur-xl border border-slate-700/80 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden z-50 text-start"
                            >
                                <!-- User Summary Header -->
                                <div v-if="currentUser" class="px-4 py-3 border-b border-slate-800/80 bg-slate-900/50 space-y-1">
                                    <div class="flex items-center justify-between gap-2">
                                        <p class="text-sm font-bold text-white truncate">
                                            {{ currentUser.name }}
                                        </p>
                                        <span
                                            v-if="currentUser.is_admin === true"
                                            class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/50 text-violet-200 shrink-0"
                                        >
                                            {{ t('app.admin') }}
                                        </span>
                                    </div>
                                    <p
                                        v-if="currentUser.email"
                                        dir="ltr"
                                        class="text-[11px] font-mono text-slate-400 truncate text-start"
                                    >
                                        {{ currentUser.email }}
                                    </p>
                                </div>

                                <!-- Primary Navigation Items -->
                                <div class="p-1.5 space-y-0.5">
                                    <router-link
                                        to="/"
                                        role="menuitem"
                                        @click="profileMenuOpen = false"
                                        class="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium transition"
                                        :class="
                                            route.name === 'dashboard'
                                                ? 'bg-amber-500/15 text-amber-300'
                                                : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                                        "
                                    >
                                        <AppIcon name="compass" icon-class="w-4 h-4 shrink-0" />
                                        <span class="truncate">{{ t('app.dashboard') }}</span>
                                    </router-link>

                                    <router-link
                                        v-if="currentUser?.is_admin === true"
                                        to="/admin"
                                        role="menuitem"
                                        @click="profileMenuOpen = false"
                                        class="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-semibold transition"
                                        :class="
                                            route.name === 'admin'
                                                ? 'bg-violet-500/25 text-violet-100'
                                                : 'text-violet-300 hover:bg-violet-500/15 hover:text-violet-100'
                                        "
                                    >
                                        <AppIcon name="shield" icon-class="w-4 h-4 shrink-0" />
                                        <span class="truncate">{{ t('app.adminPanel') }}</span>
                                    </router-link>

                                    <button
                                        type="button"
                                        role="menuitem"
                                        @click="profileMenuOpen = false; accountModalOpen = true"
                                        class="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800/80 hover:text-white transition cursor-pointer text-start"
                                    >
                                        <AppIcon name="settings" icon-class="w-4 h-4 text-slate-400 shrink-0" />
                                        <span class="truncate">{{ t('app.profilePassword') }}</span>
                                    </button>
                                </div>

                                <!-- Danger / Sign-Out Section -->
                                <div class="p-1.5 border-t border-slate-800/80">
                                    <button
                                        type="button"
                                        role="menuitem"
                                        @click="profileMenuOpen = false; logout()"
                                        class="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-sm font-medium text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition cursor-pointer text-start"
                                    >
                                        <AppIcon name="logout" icon-class="w-4 h-4 shrink-0" />
                                        <span class="truncate">{{ t('app.logout') }}</span>
                                    </button>
                                </div>
                            </div>
                        </Transition>
                    </div>
                </nav>

                <!-- Mobile Controls (< 768px) -->
                <div class="flex md:hidden items-center gap-1.5 shrink-0">
                    <LangToggle />
                    <RemindersMenu />

                    <router-link
                        to="/sheets/create"
                        class="inline-flex items-center justify-center w-9 h-9 rounded-xl transition shadow-sm shrink-0"
                        :class="
                            route.name === 'sheet-create'
                                ? 'bg-amber-300 text-slate-950 ring-2 ring-amber-400/40'
                                : 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950'
                        "
                        :aria-label="t('app.newSheet')"
                        :title="t('app.newSheet')"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                    </router-link>

                    <button
                        type="button"
                        @click="mobileMenuOpen = !mobileMenuOpen"
                        :aria-expanded="mobileMenuOpen"
                        :aria-label="mobileMenuOpen ? t('app.closeMenu') : t('app.openMenu')"
                        class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 hover:text-amber-300 hover:border-amber-500/40 transition cursor-pointer shrink-0"
                    >
                        <AppIcon :name="mobileMenuOpen ? 'x' : 'menu'" icon-class="w-4 h-4" />
                    </button>
                </div>
            </div>

            <!-- Mobile Collapsible Navigation Drawer -->
            <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-2"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 -translate-y-2"
            >
                <div
                    v-if="mobileMenuOpen"
                    class="md:hidden border-t border-slate-800/80 bg-[#090b10]/95 backdrop-blur-xl px-3 py-3 space-y-2 text-start"
                >
                    <div
                        v-if="currentUser"
                        class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80"
                    >
                        <span
                            class="w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs uppercase shrink-0 border"
                            :class="
                                currentUser.is_admin
                                    ? 'bg-violet-500/20 border-violet-400/45 text-violet-200'
                                    : 'bg-amber-500/20 border-amber-500/35 text-amber-300'
                            "
                        >
                            {{ currentUser.name?.charAt(0) || 'A' }}
                        </span>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-2">
                                <span class="text-sm font-bold text-white truncate">{{ currentUser.name }}</span>
                                <span
                                    v-if="currentUser.is_admin === true"
                                    class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/50 text-violet-200 shrink-0"
                                >
                                    {{ t('app.admin') }}
                                </span>
                            </div>
                            <p v-if="currentUser.email" dir="ltr" class="text-[11px] font-mono text-slate-400 truncate text-start">
                                {{ currentUser.email }}
                            </p>
                        </div>
                    </div>

                    <router-link
                        to="/"
                        class="flex items-center gap-2.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-sm font-medium transition"
                        :class="
                            route.name === 'dashboard'
                                ? 'bg-amber-500/12 border-amber-500/35 text-amber-300'
                                : 'bg-slate-900/50 border-slate-800/80 text-slate-200 hover:bg-slate-800/70'
                        "
                    >
                        <AppIcon name="compass" icon-class="w-4 h-4" />
                        <span>{{ t('app.dashboard') }}</span>
                    </router-link>

                    <router-link
                        v-if="currentUser?.is_admin === true"
                        to="/admin"
                        class="flex items-center gap-2.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition"
                        :class="
                            route.name === 'admin'
                                ? 'bg-violet-500/20 border-violet-400/60 text-violet-200'
                                : 'bg-violet-500/10 border-violet-500/30 text-violet-300 hover:bg-violet-500/20'
                        "
                    >
                        <AppIcon name="shield" icon-class="w-4 h-4" />
                        <span>{{ t('app.adminPanel') }}</span>
                    </router-link>

                    <button
                        v-if="currentUser"
                        type="button"
                        @click="mobileMenuOpen = false; accountModalOpen = true"
                        class="flex items-center gap-2.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/70 border border-slate-800/80 text-slate-200 text-sm font-medium transition cursor-pointer"
                    >
                        <AppIcon name="settings" icon-class="w-4 h-4 text-slate-400" />
                        <span>{{ t('app.profilePassword') }}</span>
                    </button>

                    <div class="pt-1 border-t border-slate-800/80">
                        <button
                            type="button"
                            @click="logout"
                            class="flex items-center gap-2.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/25 text-rose-300 text-sm font-medium transition cursor-pointer"
                        >
                            <AppIcon name="logout" icon-class="w-4 h-4" />
                            <span>{{ t('app.logout') }}</span>
                        </button>
                    </div>
                </div>
            </Transition>
        </header>

        <!-- Mandatory Force-Close Session Warning Bar (> 5 Hours Active) -->
        <div
            v-if="isAuthenticated && forceCloseSession"
            class="bg-rose-950/90 border-b border-rose-500/50 text-rose-100 px-3 sm:px-6 py-2.5 z-30"
            role="alert"
        >
            <div class="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                <div class="flex items-center gap-2 text-start">
                    <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0" />
                    <span class="font-medium">
                        {{ t('reminders.forceCloseBanner', { campaign: forceCloseSession.campaign?.name || '' }) }}
                    </span>
                </div>
                <button
                    type="button"
                    :disabled="endingSessionIds.has(forceCloseSession.id)"
                    @click="handleHudEndSession(forceCloseSession)"
                    class="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs transition cursor-pointer shrink-0 disabled:opacity-50"
                >
                    <AppIcon name="stop" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('reminders.endSessionBtn') }}</span>
                </button>
            </div>
        </div>

        <!-- Floating Live Session HUD Timer -->
        <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-2 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-2 scale-95"
        >
            <div
                v-if="isAuthenticated && primaryActiveSession"
                class="fixed bottom-3 start-3 sm:top-[4.5rem] sm:bottom-auto sm:start-4 z-30 max-w-[calc(100vw-8.5rem)] sm:max-w-md"
            >
                <div class="rounded-2xl bg-slate-900/95 border border-rose-500/45 shadow-[0_12px_32px_-8px_rgba(244,63,94,0.4)] backdrop-blur-xl px-3 py-2 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5">
                    <router-link
                        :to="{ name: 'campaign', params: { id: primaryActiveSession.campaign_id } }"
                        class="flex items-center gap-2 min-w-0 hover:opacity-90 transition"
                    >
                        <span class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-rose-500/20 border border-rose-500/40 text-rose-300 shrink-0">
                            <span class="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"></span>
                            <span>{{ t('reminders.liveBadge') }}</span>
                        </span>

                        <span dir="ltr" class="font-mono text-xs sm:text-sm font-extrabold text-white tabular-nums inline-block shrink-0">
                            {{ formatElapsedTimer(primaryActiveSession.started_at, tickNow) }}
                        </span>

                        <span class="hidden sm:inline text-xs text-slate-300 truncate max-w-[130px] hover:text-amber-300">
                            {{ primaryActiveSession.campaign?.name }}
                        </span>
                    </router-link>

                    <button
                        v-if="primaryActiveSession.is_dm"
                        type="button"
                        :disabled="endingSessionIds.has(primaryActiveSession.id)"
                        @click="handleHudEndSession(primaryActiveSession)"
                        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-[11px] transition cursor-pointer shrink-0 disabled:opacity-50"
                    >
                        <AppIcon name="stop" icon-class="w-3 h-3" />
                        <span>{{ t('reminders.endSessionBtn') }}</span>
                    </button>
                </div>
            </div>
        </Transition>

        <!-- Main Route Workspace -->
        <main
            class="flex-1 w-full mx-auto px-3 sm:px-5 lg:px-6"
            :class="isAuthenticated ? 'max-w-6xl py-4 sm:py-6 lg:py-8' : 'max-w-6xl py-4 sm:py-6 flex items-center justify-center'"
        >
            <div class="w-full">
                <router-view />
            </div>
        </main>

        <!-- Global Toast Stack & Confirmation Dialog -->
        <ToastContainer :toasts="toasts" @dismiss="dismissToast" />
        <ConfirmModal
            :open="confirmState.open"
            :title="confirmState.title"
            :message="confirmState.message"
            :confirm-label="confirmState.confirmLabel"
            :cancel-label="confirmState.cancelLabel"
            :variant="confirmState.variant"
            @confirm="resolveConfirm(true)"
            @cancel="resolveConfirm(false)"
        />

        <AccountSettingsModal
            :open="accountModalOpen"
            :user="currentUser"
            @close="accountModalOpen = false"
            @updated="handleProfileUpdated"
            @deleted="handleAccountDeleted"
        />
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch, provide, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import api from './api';
import AppIcon from './components/AppIcon.vue';
import LangToggle from './components/LangToggle.vue';
import RemindersMenu from './components/RemindersMenu.vue';
import ToastContainer from './components/ToastContainer.vue';
import ConfirmModal from './components/ConfirmModal.vue';
import AccountSettingsModal from './components/AccountSettingsModal.vue';
import { useI18n } from './composables/useI18n';
import { useSessionHub, formatElapsedTimer } from './composables/useSessionHub';

const router = useRouter();
const route = useRoute();
const { t, lang, translateApiMessage } = useI18n();
const {
    activeSessions,
    primaryActiveSession,
    tickNow,
    endingSessionIds,
    fetchReminders,
    endActiveSession,
    startHubLoops,
    stopHubLoops,
    clearSessionHub,
} = useSessionHub();

const forceCloseSession = computed(() =>
    activeSessions.value.find((s) => s.requires_force_close && s.is_dm) || null
);

const currentUser = ref(null);
const mobileMenuOpen = ref(false);
const profileMenuOpen = ref(false);
const profileMenuRef = ref(null);
const accountModalOpen = ref(false);
const toasts = ref([]);
let nextToastId = 1;

watch(
    () => route.fullPath,
    () => {
        mobileMenuOpen.value = false;
        profileMenuOpen.value = false;
    }
);

const handleEscapeKey = (e) => {
    if (e.key === 'Escape') {
        if (mobileMenuOpen.value) mobileMenuOpen.value = false;
        if (profileMenuOpen.value) profileMenuOpen.value = false;
    }
};

const handleProfileOutsideClick = (e) => {
    if (!profileMenuOpen.value) return;
    if (profileMenuRef.value && !profileMenuRef.value.contains(e.target)) {
        profileMenuOpen.value = false;
    }
};

const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible' && isAuthenticated.value) {
        fetchReminders({ toast, t, lang: lang.value });
    }
};

onMounted(() => {
    window.addEventListener('keydown', handleEscapeKey);
    document.addEventListener('pointerdown', handleProfileOutsideClick);
    document.addEventListener('visibilitychange', handleVisibilityChange);
});

onUnmounted(() => {
    window.removeEventListener('keydown', handleEscapeKey);
    document.removeEventListener('pointerdown', handleProfileOutsideClick);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    stopHubLoops();
});

const isAuthenticated = computed(() => {
    route.fullPath;
    return !!localStorage.getItem('dnd_token');
});

const dismissToast = (id) => {
    toasts.value = toasts.value.filter((tItem) => tItem.id !== id);
};

const showToast = (message, type = 'info', options = {}) => {
    const id = nextToastId++;
    const duration = options.duration ?? 3500;
    toasts.value.push({
        id,
        message,
        type,
        title: options.title || '',
    });

    if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
    }
    return id;
};

const toast = {
    show: showToast,
    success: (message, title = '') => showToast(message, 'success', { title }),
    error: (message, title = '') => showToast(message, 'error', { title, duration: 4500 }),
    warning: (message, title = '') => showToast(message, 'warning', { title }),
    info: (message, title = '') => showToast(message, 'info', { title }),
};

provide('toast', toast);

const confirmState = reactive({
    open: false,
    title: '',
    message: '',
    confirmLabel: '',
    cancelLabel: '',
    variant: 'danger',
});

let confirmResolver = null;

const askConfirm = (options = {}) => {
    if (confirmResolver) {
        confirmResolver(false);
    }
    confirmState.title = options.title || t('common.confirmAction');
    confirmState.message = options.message || t('common.confirmPrompt');
    confirmState.confirmLabel = options.confirmLabel || t('common.confirm');
    confirmState.cancelLabel = options.cancelLabel || t('common.cancel');
    confirmState.variant = options.variant || 'danger';
    confirmState.open = true;

    return new Promise((resolve) => {
        confirmResolver = resolve;
    });
};

const resolveConfirm = (accepted) => {
    confirmState.open = false;
    if (confirmResolver) {
        confirmResolver(accepted);
        confirmResolver = null;
    }
};

provide('confirm', askConfirm);
provide('currentUser', currentUser);

const loadCurrentUser = async () => {
    if (!isAuthenticated.value) {
        currentUser.value = null;
        return;
    }
    if (currentUser.value) return;

    try {
        const { data } = await api.get('/me');
        currentUser.value = data;
    } catch (err) {
        if (err.response?.status === 401) {
            localStorage.removeItem('dnd_token');
            currentUser.value = null;
            router.push({ name: 'auth' });
        }
    }
};

watch(
    isAuthenticated,
    (authed) => {
        loadCurrentUser();
        if (authed) {
            startHubLoops({ toast, t, lang: lang.value });
        } else {
            clearSessionHub();
        }
    },
    { immediate: true }
);

const handleHudEndSession = (sess) => {
    endActiveSession(sess, { toast, t, translateApiMessage });
};

const handleProfileUpdated = (updatedUser) => {
    if (updatedUser) {
        currentUser.value = updatedUser;
    }
};

const handleAccountDeleted = () => {
    accountModalOpen.value = false;
    mobileMenuOpen.value = false;
    clearSessionHub();
    localStorage.removeItem('dnd_token');
    currentUser.value = null;
    router.push({ name: 'auth' });
};

const logout = async () => {
    mobileMenuOpen.value = false;
    clearSessionHub();
    try {
        await api.post('/logout');
    } catch (_) {
        // Ignore expired token on logout
    } finally {
        localStorage.removeItem('dnd_token');
        currentUser.value = null;
        toast.info(t('app.signedOutMessage'), t('app.signedOutTitle'));
        router.push({ name: 'auth' });
    }
};
</script>
