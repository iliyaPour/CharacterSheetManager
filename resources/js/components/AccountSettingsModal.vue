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
                class="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <div
                    class="fantasy-card w-full max-w-lg max-h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden shadow-2xl text-start"
                    role="dialog"
                    aria-modal="true"
                    :aria-label="t('account.modalTitle')"
                >
                    <!-- Header -->
                    <div class="px-5 py-4 border-b border-slate-800/90 bg-slate-900/75 flex items-center justify-between gap-3 shrink-0">
                        <div class="flex items-center gap-3 min-w-0">
                            <span class="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-base uppercase flex items-center justify-center shrink-0">
                                {{ user?.name?.charAt(0) || 'A' }}
                            </span>
                            <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                    {{ t('account.modalTitle') }}
                                </h2>
                                <p class="text-xs text-slate-400 truncate" dir="ltr">
                                    {{ user?.email }}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="w-9 h-9 inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Tabs -->
                    <div class="px-5 pt-3 border-b border-slate-800/80 flex items-center gap-1.5 shrink-0">
                        <button
                            v-for="tab in tabs"
                            :key="tab.key"
                            type="button"
                            @click="activeTab = tab.key"
                            class="px-3.5 py-2 rounded-t-xl text-xs font-bold border-b-2 transition cursor-pointer"
                            :class="
                                activeTab === tab.key
                                    ? tab.key === 'danger'
                                        ? 'border-rose-400 text-rose-300 bg-rose-500/10'
                                        : 'border-amber-400 text-amber-300 bg-amber-500/10'
                                    : 'border-transparent text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ tab.label }}
                        </button>
                    </div>

                    <!-- Body -->
                    <div class="p-5 overflow-y-auto flex-1 min-h-0 space-y-4">
                        <div
                            v-if="errorMsg"
                            class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs flex items-start gap-2"
                        >
                            <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <span>{{ errorMsg }}</span>
                        </div>

                        <!-- Profile Tab -->
                        <form v-if="activeTab === 'profile'" @submit.prevent="submitProfile" class="space-y-4">
                            <div class="space-y-1.5">
                                <label class="block text-xs font-semibold text-slate-300">
                                    {{ t('account.nameLabel') }}
                                </label>
                                <input
                                    v-model.trim="profileForm.name"
                                    type="text"
                                    required
                                    maxlength="255"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                                />
                            </div>
                            <div class="space-y-1.5">
                                <label class="block text-xs font-semibold text-slate-300">
                                    {{ t('account.emailLabel') }}
                                </label>
                                <input
                                    v-model.trim="profileForm.email"
                                    type="email"
                                    dir="ltr"
                                    required
                                    maxlength="255"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                                />
                            </div>
                            <div class="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    :disabled="savingProfile"
                                    class="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                                >
                                    <AppIcon name="save" icon-class="w-4 h-4" />
                                    <span>{{ savingProfile ? t('common.saving') : t('account.saveProfileBtn') }}</span>
                                </button>
                            </div>
                        </form>

                        <!-- Password Tab -->
                        <form v-else-if="activeTab === 'password'" @submit.prevent="submitPassword" class="space-y-4">
                            <div class="space-y-1.5">
                                <label class="block text-xs font-semibold text-slate-300">
                                    {{ t('account.currentPasswordLabel') }}
                                </label>
                                <input
                                    v-model="passwordForm.current_password"
                                    type="password"
                                    dir="ltr"
                                    required
                                    autocomplete="current-password"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                                />
                            </div>
                            <div class="space-y-1.5">
                                <label class="block text-xs font-semibold text-slate-300">
                                    {{ t('account.newPasswordLabel') }}
                                </label>
                                <input
                                    v-model="passwordForm.password"
                                    type="password"
                                    dir="ltr"
                                    required
                                    minlength="6"
                                    autocomplete="new-password"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                                />
                            </div>
                            <div class="space-y-1.5">
                                <label class="block text-xs font-semibold text-slate-300">
                                    {{ t('account.confirmPasswordLabel') }}
                                </label>
                                <input
                                    v-model="passwordForm.password_confirmation"
                                    type="password"
                                    dir="ltr"
                                    required
                                    minlength="6"
                                    autocomplete="new-password"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                                />
                            </div>
                            <p class="text-[11px] text-slate-400">
                                {{ t('account.passwordHint') }}
                            </p>
                            <div class="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    :disabled="savingPassword"
                                    class="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                                >
                                    <AppIcon name="lock" icon-class="w-4 h-4" />
                                    <span>{{ savingPassword ? t('common.saving') : t('account.updatePasswordBtn') }}</span>
                                </button>
                            </div>
                        </form>

                        <!-- Danger Zone Tab -->
                        <form v-else @submit.prevent="submitDeleteAccount" class="space-y-4">
                            <div class="rounded-xl bg-rose-500/10 border border-rose-500/35 p-3.5 space-y-1.5">
                                <p class="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                                    <AppIcon name="alert" icon-class="w-4 h-4 shrink-0" />
                                    <span>{{ t('account.dangerTitle') }}</span>
                                </p>
                                <p class="text-xs text-rose-100/80 leading-relaxed">
                                    {{ t('account.dangerWarning') }}
                                </p>
                            </div>
                            <div class="space-y-1.5">
                                <label class="block text-xs font-semibold text-slate-300">
                                    {{ t('account.deletePasswordLabel') }}
                                </label>
                                <input
                                    v-model="deletePassword"
                                    type="password"
                                    dir="ltr"
                                    required
                                    autocomplete="current-password"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                                />
                            </div>
                            <div class="flex justify-end pt-2">
                                <button
                                    type="submit"
                                    :disabled="deletingAccount"
                                    class="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition cursor-pointer disabled:opacity-50"
                                >
                                    <AppIcon name="trash" icon-class="w-4 h-4" />
                                    <span>{{ deletingAccount ? t('account.deletingBtn') : t('account.deleteAccountBtn') }}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, inject, onMounted, onUnmounted } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    user: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(['close', 'updated', 'deleted']);
const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const { t, translateApiMessage } = useI18n();

const activeTab = ref('profile');
const errorMsg = ref('');
const savingProfile = ref(false);
const savingPassword = ref(false);
const deletingAccount = ref(false);

const profileForm = reactive({
    name: '',
    email: '',
});

const passwordForm = reactive({
    current_password: '',
    password: '',
    password_confirmation: '',
});

const deletePassword = ref('');

const tabs = computed(() => [
    { key: 'profile', label: t('account.tabProfile') },
    { key: 'password', label: t('account.tabPassword') },
    { key: 'danger', label: t('account.tabDanger') },
]);

watch(
    () => [props.open, props.user],
    ([isOpen]) => {
        if (isOpen) {
            errorMsg.value = '';
            profileForm.name = props.user?.name || '';
            profileForm.email = props.user?.email || '';
            passwordForm.current_password = '';
            passwordForm.password = '';
            passwordForm.password_confirmation = '';
            deletePassword.value = '';
        }
    },
    { immediate: true }
);

watch(activeTab, () => {
    errorMsg.value = '';
});

const extractError = (err, fallbackKey) => {
    const errors = err?.response?.data?.errors;
    if (errors) {
        const first = Object.values(errors).flat()[0];
        if (first) return first;
    }
    return translateApiMessage(err?.response?.data?.message, fallbackKey);
};

const submitProfile = async () => {
    if (savingProfile.value) return;
    savingProfile.value = true;
    errorMsg.value = '';
    try {
        const { data } = await api.patch('/auth/profile', {
            name: profileForm.name,
            email: profileForm.email,
        });
        emit('updated', data.user);
        toast?.success(t('account.profileSavedToast'));
    } catch (err) {
        errorMsg.value = extractError(err, 'account.profileError');
    } finally {
        savingProfile.value = false;
    }
};

const submitPassword = async () => {
    if (savingPassword.value) return;
    savingPassword.value = true;
    errorMsg.value = '';
    try {
        await api.put('/auth/password', { ...passwordForm });
        passwordForm.current_password = '';
        passwordForm.password = '';
        passwordForm.password_confirmation = '';
        toast?.success(t('account.passwordSavedToast'));
    } catch (err) {
        errorMsg.value = extractError(err, 'account.passwordError');
    } finally {
        savingPassword.value = false;
    }
};

const submitDeleteAccount = async () => {
    if (deletingAccount.value) return;
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('account.dangerTitle'),
              message: t('account.deleteConfirmMsg'),
              confirmLabel: t('account.deleteAccountBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;
    if (!confirmed) return;

    deletingAccount.value = true;
    errorMsg.value = '';
    try {
        await api.delete('/auth/account', {
            data: { password: deletePassword.value },
        });
        toast?.success(t('account.accountDeletedToast'));
        emit('deleted');
    } catch (err) {
        errorMsg.value = extractError(err, 'account.deleteError');
    } finally {
        deletingAccount.value = false;
    }
};

const onKeydown = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>
