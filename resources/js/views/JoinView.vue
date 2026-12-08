
<template>
    <div class="max-w-md mx-auto mt-16 bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
        <p v-if="loading" class="text-slate-300">Joining campaign...</p>
        <div v-else-if="error" class="space-y-4">
            <p class="text-rose-400 font-medium">{{ error }}</p>
            <router-link to="/" class="inline-block px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm">
                Back to Dashboard
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';

const route = useRoute();
const router = useRouter();
const loading = ref(true);
const error = ref('');

onMounted(async () => {
    try {
        const { data } = await api.post('/campaigns/join', {
            invite_code: route.params.code,
        });
        router.replace({ name: 'campaign', params: { id: data.campaign.id } });
    } catch (err) {
        error.value = err.response?.data?.message || 'Invalid or expired invite link.';
        loading.value = false;
    }
});
</script>