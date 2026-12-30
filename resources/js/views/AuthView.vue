<template>
    <div class="relative w-full max-w-md sm:max-w-lg lg:max-w-4xl mx-auto py-2 sm:py-6">
        <!-- Subtle Atmospheric Glow -->
        <div
            class="pointer-events-none absolute inset-x-0 -top-12 h-72 overflow-hidden flex justify-center"
            aria-hidden="true"
        >
            <div class="w-72 h-72 rounded-full bg-amber-500/10 blur-3xl"></div>
        </div>

        <div class="fantasy-card relative rounded-3xl overflow-hidden grid lg:grid-cols-12 border border-slate-800/90">
            <!-- Atmospheric Showcase Column -->
            <div class="hidden lg:flex lg:col-span-5 flex-col justify-between p-8 bg-gradient-to-br from-slate-900/95 via-[#0c101a] to-slate-950 border-e border-slate-800/80 relative overflow-hidden">
                <!-- Background Arcane D20 Watermark -->
                <div class="pointer-events-none absolute -bottom-12 -end-12 text-amber-500/[0.06]" aria-hidden="true">
                    <AppIcon name="d20" icon-class="w-64 h-64" />
                </div>

                <div class="relative z-10 space-y-6 text-start">
                    <div class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold">
                        <AppIcon name="d20" icon-class="w-4 h-4" />
                        <span>{{ t('auth.badge') }}</span>
                    </div>

                    <div class="space-y-3">
                        <h1 class="font-display text-3xl font-bold text-white leading-tight">
                            <span dir="ltr" class="inline-block">
                                {{ t('auth.heroTitlePrefix') }}
                                <span class="text-amber-400">{{ t('auth.heroTitleSuffix') }}</span>
                            </span>
                        </h1>
                        <p class="text-sm text-slate-400 leading-relaxed">
                            {{ t('auth.heroSubtitle') }}
                        </p>
                    </div>
                </div>

                <ul class="relative z-10 space-y-3.5 text-xs text-slate-300 mt-8 text-start">
                    <li class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center shrink-0">
                            <AppIcon name="scroll" icon-class="w-4 h-4" />
                        </span>
                        <span>{{ t('auth.featureSheets') }}</span>
                    </li>
                    <li class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center shrink-0">
                            <AppIcon name="users" icon-class="w-4 h-4" />
                        </span>
                        <span>{{ t('auth.featureCampaigns') }}</span>
                    </li>
                    <li class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 flex items-center justify-center shrink-0">
                            <AppIcon name="d20" icon-class="w-4 h-4" />
                        </span>
                        <span>{{ t('auth.featureDice') }}</span>
                    </li>
                </ul>
            </div>

            <!-- Authentication Form Column -->
            <div class="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-center min-w-0">
                <!-- Top Language Toggle Row -->
                <div class="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 mb-5">
                    <div class="lg:hidden flex items-center gap-2.5 min-w-0">
                        <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400 shrink-0">
                            <AppIcon name="d20" icon-class="w-5 h-5" />
                        </span>
                        <div class="min-w-0 text-start">
                            <h1 class="font-display text-base sm:text-lg font-bold text-amber-300 truncate">{{ t('app.name') }}</h1>
                            <p class="text-[11px] text-slate-400 truncate">{{ t('app.tagline') }}</p>
                        </div>
                    </div>

                    <LangToggle />
                </div>

                <!-- Mode Switcher Tabs -->
                <div
                    class="grid grid-cols-2 p-1 rounded-xl bg-slate-950/90 border border-slate-800 mb-6"
                    role="tablist"
                >
                    <button
                        type="button"
                        role="tab"
                        :aria-selected="!isRegister"
                        @click="switchMode(false)"
                        class="py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
                        :class="
                            !isRegister
                                ? 'bg-amber-500 text-slate-950 shadow-sm'
                                : 'text-slate-400 hover:text-slate-200'
                        "
                    >
                        {{ t('auth.signInTab') }}
                    </button>
                    <button
                        type="button"
                        role="tab"
                        :aria-selected="isRegister"
                        @click="switchMode(true)"
                        class="py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
                        :class="
                            isRegister
                                ? 'bg-amber-500 text-slate-950 shadow-sm'
                                : 'text-slate-400 hover:text-slate-200'
                        "
                    >
                        {{ t('auth.registerTab') }}
                    </button>
                </div>

                <div class="mb-6 text-start">
                    <h2 class="font-display text-xl sm:text-2xl font-bold text-white">
                        {{ isRegister ? t('auth.joinGuild') : t('auth.welcomeBack') }}
                    </h2>
                    <p class="text-sm text-slate-400 mt-1">
                        {{ isRegister ? t('auth.registerSubtitle') : t('auth.loginSubtitle') }}
                    </p>
                </div>

                <div
                    v-if="error"
                    class="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-sm flex items-start gap-2.5 text-start"
                    role="alert"
                >
                    <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{{ error }}</span>
                </div>

                <form @submit.prevent="submit" class="space-y-4 text-start">
                    <div v-if="isRegister">
                        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                            {{ t('auth.displayName') }}
                        </label>
                        <input
                            v-model.trim="form.name"
                            type="text"
                            required
                            autocomplete="name"
                            :placeholder="t('auth.displayNamePlaceholder')"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                            :class="{ 'border-rose-500/70': fieldErrors.name }"
                        />
                        <p v-if="fieldErrors.name" class="text-xs text-rose-400 mt-1">
                            {{ fieldErrors.name }}
                        </p>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                            {{ t('auth.emailAddress') }}
                        </label>
                        <input
                            v-model.trim="form.email"
                            :type="isRegister ? 'email' : 'text'"
                            dir="ltr"
                            required
                            :autocomplete="isRegister ? 'email' : 'username'"
                            :placeholder="t('auth.emailPlaceholder')"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                            :class="{ 'border-rose-500/70': fieldErrors.email }"
                        />
                        <p v-if="fieldErrors.email" class="text-xs text-rose-400 mt-1">
                            {{ fieldErrors.email }}
                        </p>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                            {{ t('auth.password') }}
                        </label>
                        <div class="relative" dir="ltr">
                            <input
                                v-model="form.password"
                                :type="showPassword ? 'text' : 'password'"
                                dir="ltr"
                                required
                                minlength="6"
                                :autocomplete="isRegister ? 'new-password' : 'current-password'"
                                :placeholder="t('auth.passwordPlaceholder')"
                                class="fantasy-input w-full ps-3.5 pe-10 py-2.5 rounded-xl text-sm text-start"
                                :class="{ 'border-rose-500/70': fieldErrors.password }"
                            />
                            <button
                                type="button"
                                @click="showPassword = !showPassword"
                                class="absolute inset-y-0 end-0 px-3 flex items-center text-slate-400 hover:text-slate-200 cursor-pointer"
                                :aria-label="showPassword ? t('auth.hidePassword') : t('auth.showPassword')"
                            >
                                <AppIcon :name="showPassword ? 'eye-off' : 'eye'" icon-class="w-4 h-4" />
                            </button>
                        </div>
                        <p v-if="fieldErrors.password" class="text-xs text-rose-400 mt-1">
                            {{ fieldErrors.password }}
                        </p>
                    </div>

                    <div v-if="isRegister">
                        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                            {{ t('auth.confirmPassword') }}
                        </label>
                        <input
                            v-model="form.password_confirmation"
                            :type="showPassword ? 'text' : 'password'"
                            dir="ltr"
                            required
                            minlength="6"
                            autocomplete="new-password"
                            :placeholder="t('auth.confirmPasswordPlaceholder')"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                            :class="{ 'border-rose-500/70': passwordMismatch || fieldErrors.password_confirmation }"
                        />
                        <p v-if="passwordMismatch" class="text-xs text-rose-400 mt-1">
                            {{ t('auth.passwordsMismatch') }}
                        </p>
                    </div>

                    <button
                        type="submit"
                        :disabled="loading"
                        class="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm tracking-wide shadow-[0_10px_25px_-10px_rgba(245,158,11,0.7)] transition disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                    >
                        <AppIcon name="d20" icon-class="w-4 h-4" :class="{ 'animate-spin': loading }" />
                        <span>
                            {{
                                loading
                                    ? t('auth.submitting')
                                    : isRegister
                                      ? t('auth.submitRegister')
                                      : t('auth.submitLogin')
                            }}
                        </span>
                    </button>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, inject } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import LangToggle from '../components/LangToggle.vue';
import { useI18n } from '../composables/useI18n';

const router = useRouter();
const toast = inject('toast', null);
const { t, translateApiMessage } = useI18n();

const isRegister = ref(false);
const showPassword = ref(false);
const loading = ref(false);
const error = ref('');
const fieldErrors = reactive({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
});

const form = reactive({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
});

const passwordMismatch = computed(() => {
    return (
        isRegister.value &&
        form.password_confirmation.length > 0 &&
        form.password !== form.password_confirmation
    );
});

const clearErrors = () => {
    error.value = '';
    fieldErrors.name = '';
    fieldErrors.email = '';
    fieldErrors.password = '';
    fieldErrors.password_confirmation = '';
};

const switchMode = (registerMode) => {
    isRegister.value = registerMode;
    clearErrors();
};

const submit = async () => {
    clearErrors();

    if (isRegister.value && form.password !== form.password_confirmation) {
        fieldErrors.password_confirmation = t('auth.passwordsMismatch');
        error.value = t('auth.passwordsMismatchAlert');
        return;
    }

    loading.value = true;

    try {
        const endpoint = isRegister.value ? '/register' : '/login';
        const payload = isRegister.value
            ? form
            : { email: form.email, password: form.password };

        const { data } = await api.post(endpoint, payload);

        localStorage.setItem('dnd_token', data.token);
        toast?.success(
            isRegister.value ? t('auth.accountCreatedMsg') : t('auth.signedInMsg'),
            isRegister.value ? t('auth.accountCreatedTitle') : t('auth.signedInTitle')
        );

        const pendingCode = localStorage.getItem('pending_invite_code');
        if (pendingCode) {
            localStorage.removeItem('pending_invite_code');
            router.push({ name: 'join', params: { code: pendingCode } });
        } else {
            router.push({ name: 'dashboard' });
        }
    } catch (err) {
        const resp = err.response?.data;
        if (resp?.errors) {
            fieldErrors.name = resp.errors.name?.[0] || '';
            fieldErrors.email = translateApiMessage(resp.errors.email?.[0]) || '';
            fieldErrors.password = resp.errors.password?.[0] || '';
        }
        error.value = translateApiMessage(resp?.message, 'auth.authFailed');
    } finally {
        loading.value = false;
    }
};
</script>
