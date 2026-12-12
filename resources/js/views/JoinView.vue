<template>
    <div class="w-full max-w-md mx-auto my-auto py-4 fantasy-card rounded-3xl p-6 sm:p-8 text-center space-y-5 border border-slate-800/90">
        <div v-if="loading" class="space-y-4">
            <div class="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto">
                <AppIcon name="d20" icon-class="w-7 h-7 animate-spin" />
            </div>
            <div class="space-y-1.5">
                <h1 class="font-display text-xl font-bold text-white">{{ t('join.attuningTitle') }}</h1>
                <p class="text-sm text-slate-400">
                    {{ t('join.joiningViaCode') }}
                    <span dir="ltr" class="font-mono font-bold tabular-nums text-amber-300 ms-1 inline-block">
                        {{ route.params.code }}
                    </span>
                </p>
            </div>
        </div>

        <div v-else-if="error" class="space-y-5">
            <div class="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center mx-auto">
                <AppIcon name="alert" icon-class="w-7 h-7" />
            </div>
            <div class="space-y-1.5">
                <h1 class="font-display text-xl font-bold text-white">{{ t('join.portalErrorTitle') }}</h1>
                <p class="text-sm text-rose-300">{{ error }}</p>
            </div>
            <router-link
                to="/"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white transition"
            >
                <AppIcon name="arrow-left" icon-class="w-4 h-4" />
                <span>{{ t('common.backToDashboard') }}</span>
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const route = useRoute();
const router = useRouter();
const toast = inject('toast', null);
const { t, translateApiMessage } = useI18n();

const loading = ref(true);
const error = ref('');

onMounted(async () => {
    try {
        const { data } = await api.post('/campaigns/join', {
            invite_code: route.params.code,
        });
        toast?.success(t('join.joinedToast'));
        router.replace({ name: 'campaign', params: { id: data.campaign.id } });
    } catch (err) {
        error.value = translateApiMessage(err.response?.data?.message, 'join.invalidInvite');
        loading.value = false;
    }
});
</script>
