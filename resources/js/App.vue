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

                    <router-link
                        to="/"
                        class="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-xl border transition whitespace-nowrap"
                        :class="
                            route.name === 'dashboard'
                                ? 'bg-amber-500/12 border-amber-500/35 text-amber-300'
                                : 'border-transparent text-slate-300 hover:text-white hover:bg-slate-800/60'
                        "
                    >
                        <AppIcon name="compass" icon-class="w-4 h-4" />
                        <span>{{ t('app.dashboard') }}</span>
                    </router-link>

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

                    <div
                        v-if="currentUser"
                        class="hidden lg:flex items-center gap-2 ps-2.5 pe-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300"
                    >
                        <span class="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center text-[11px] uppercase shrink-0">
                            {{ currentUser.name?.charAt(0) || 'A' }}
                        </span>
                        <span class="max-w-[130px] truncate font-medium">{{ currentUser.name }}</span>
                    </div>

                    <button
                        type="button"
                        @click="logout"
                        class="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-xl border border-transparent hover:border-rose-500/25 transition cursor-pointer whitespace-nowrap"
                        :title="t('app.signOutTitle')"
                    >
                        <AppIcon name="logout" icon-class="w-4 h-4" />
                        <span>{{ t('app.logout') }}</span>
                    </button>
                </nav>

                <!-- Mobile Controls (< 768px) -->
                <div class="flex md:hidden items-center gap-1.5 shrink-0">
                    <LangToggle />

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
                    class="md:hidden border-t border-slate-800/80 bg-[#090b10]/95 backdrop-blur-xl px-3 py-3 space-y-2"
                >
                    <div
                        v-if="currentUser"
                        class="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800/80 text-xs text-slate-300"
                    >
                        <span class="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center text-xs uppercase shrink-0">
                            {{ currentUser.name?.charAt(0) || 'A' }}
                        </span>
                        <span class="font-medium truncate text-start flex-1">{{ currentUser.name }}</span>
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
                        to="/sheets/create"
                        class="flex items-center gap-2.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm"
                        :class="
                            route.name === 'sheet-create'
                                ? 'bg-amber-300 text-slate-950'
                                : 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950'
                        "
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ t('app.newSheet') }}</span>
                    </router-link>

                    <button
                        type="button"
                        @click="logout"
                        class="flex items-center gap-2.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/25 text-rose-300 text-sm font-medium transition cursor-pointer"
                    >
                        <AppIcon name="logout" icon-class="w-4 h-4" />
                        <span>{{ t('app.logout') }}</span>
                    </button>
                </div>
            </Transition>
        </header>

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
    </div>
</template>

<script setup>
import { ref, reactive, computed, watch, provide, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import api from './api';
import AppIcon from './components/AppIcon.vue';
import LangToggle from './components/LangToggle.vue';
import ToastContainer from './components/ToastContainer.vue';
import ConfirmModal from './components/ConfirmModal.vue';
import { useI18n } from './composables/useI18n';

const router = useRouter();
const route = useRoute();
const { t } = useI18n();

const currentUser = ref(null);
const mobileMenuOpen = ref(false);
const toasts = ref([]);
let nextToastId = 1;

watch(
    () => route.fullPath,
    () => {
        mobileMenuOpen.value = false;
    }
);

const handleEscapeKey = (e) => {
    if (e.key === 'Escape' && mobileMenuOpen.value) {
        mobileMenuOpen.value = false;
    }
};

onMounted(() => {
    window.addEventListener('keydown', handleEscapeKey);
});

onUnmounted(() => {
    window.removeEventListener('keydown', handleEscapeKey);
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

watch(isAuthenticated, () => {
    loadCurrentUser();
}, { immediate: true });

const logout = async () => {
    mobileMenuOpen.value = false;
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
