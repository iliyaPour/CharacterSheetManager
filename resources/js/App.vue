<template>
    <div class="min-h-screen flex flex-col text-slate-100 relative">
        <!-- Sticky Glassmorphic Top Navbar -->
        <header
            v-if="isAuthenticated"
            class="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090b10]/80 backdrop-blur-xl"
        >
            <div class="arcane-divider opacity-40"></div>
            <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
                <!-- Brand Emblem -->
                <router-link
                    to="/"
                    class="flex items-center gap-2.5 group shrink-0"
                >
                    <span
                        class="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/5 border border-amber-500/35 flex items-center justify-center text-amber-400 shadow-[0_0_20px_-6px_rgba(245,158,11,0.5)] group-hover:border-amber-400/70 transition"
                    >
                        <AppIcon name="d20" icon-class="w-5 h-5" />
                    </span>
                    <div class="flex flex-col text-start leading-none">
                        <span class="font-display font-bold text-sm sm:text-lg text-amber-300 tracking-wider group-hover:text-amber-200 transition">
                            {{ t('app.name') }}
                        </span>
                        <span class="text-[10px] font-medium text-slate-400 tracking-widest uppercase hidden sm:block mt-0.5">
                            {{ t('app.tagline') }}
                        </span>
                    </div>
                </router-link>

                <!-- Navigation & Actions -->
                <nav class="flex items-center gap-1.5 sm:gap-2.5">
                    <LangToggle />

                    <router-link
                        to="/"
                        class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 rounded-xl border transition"
                        :class="
                            route.name === 'dashboard'
                                ? 'bg-amber-500/12 border-amber-500/35 text-amber-300'
                                : 'border-transparent text-slate-300 hover:text-white hover:bg-slate-800/60'
                        "
                    >
                        <AppIcon name="compass" icon-class="w-4 h-4 hidden sm:block" />
                        <span>{{ t('app.dashboard') }}</span>
                    </router-link>

                    <router-link
                        to="/sheets/create"
                        class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3 sm:px-3.5 py-1.5 rounded-xl transition shadow-sm"
                        :class="
                            route.name === 'sheet-create'
                                ? 'bg-amber-300 text-slate-950 ring-2 ring-amber-400/40'
                                : 'bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950'
                        "
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span class="hidden xs:inline sm:inline">{{ t('app.newSheet') }}</span>
                    </router-link>

                    <div
                        v-if="currentUser"
                        class="hidden lg:flex items-center gap-2 ps-2.5 pe-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300"
                    >
                        <span class="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center text-[11px] uppercase">
                            {{ currentUser.name?.charAt(0) || 'A' }}
                        </span>
                        <span class="max-w-[120px] truncate font-medium">{{ currentUser.name }}</span>
                    </div>

                    <button
                        type="button"
                        @click="logout"
                        class="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-xl border border-transparent hover:border-rose-500/25 transition cursor-pointer"
                        :title="t('app.signOutTitle')"
                    >
                        <AppIcon name="logout" icon-class="w-4 h-4" />
                        <span class="hidden sm:inline">{{ t('app.logout') }}</span>
                    </button>
                </nav>
            </div>
        </header>

        <!-- Main Route Workspace -->
        <main
            class="flex-1 w-full mx-auto px-4 sm:px-6"
            :class="isAuthenticated ? 'max-w-6xl py-6 sm:py-8' : 'max-w-6xl py-6 flex items-center justify-center'"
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
import { ref, reactive, computed, watch, provide } from 'vue';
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
const toasts = ref([]);
let nextToastId = 1;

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
