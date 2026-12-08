<template>
    <div v-if="loading" class="text-slate-400">Loading campaign...</div>

    <div v-else-if="campaign" class="space-y-8">
        <!-- هدر کمپین + باکس کد و لینک دعوت -->
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                        {{ isDm ? 'You are the DM' : 'DM: ' + campaign.dm?.name }}
                    </span>
                </div>
                <h1 class="text-2xl font-bold text-white mt-2">{{ campaign.name }}</h1>
                <p class="text-sm text-slate-400 mt-1">{{ campaign.description || 'No campaign description.' }}</p>
            </div>

            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 min-w-[260px]">
                <div class="flex items-center justify-between">
                    <span class="text-xs text-slate-400">Invite Code:</span>
                    <span class="font-mono font-bold text-amber-400 text-base tracking-widest">{{ campaign.invite_code }}</span>
                </div>
                <button
                    @click="copyInviteLink"
                    class="w-full py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition cursor-pointer"
                >
                    {{ copied ? '✓ Invite Link Copied!' : 'Copy Direct Invite Link' }}
                </button>
            </div>
        </div>

        <!-- لیست اعضای کمپین -->
        <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center gap-2">
            <span class="text-xs font-semibold text-slate-400 mr-2">Party Members:</span>
            <span class="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-medium">
                👑 {{ campaign.dm?.name }} (DM)
            </span>
            <span
                v-for="player in campaign.players"
                :key="player.id"
                class="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-200"
            >
                ⚔️ {{ player.name }}
            </span>
        </div>

        <!-- شیت کرکترهای متصل به این کمپین -->
        <section class="space-y-4">
            <div class="flex items-center justify-between">
                <h2 class="text-xl font-bold text-white">Party Character Sheets</h2>
                <router-link
                    :to="{ name: 'sheet-create', query: { campaign_id: campaign.id } }"
                    class="text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-3 py-1.5 rounded-lg transition"
                >
                    + Add My Character
                </router-link>
            </div>

            <div v-if="campaign.character_sheets.length === 0" class="bg-slate-900/40 border border-dashed border-slate-800 rounded-xl p-8 text-center text-slate-400 text-sm">
                No character sheets assigned to this campaign yet.
            </div>

            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <router-link
                    v-for="sheet in campaign.character_sheets"
                    :key="sheet.id"
                    :to="{ name: 'sheet-detail', params: { id: sheet.id } }"
                    class="block bg-slate-900 border border-slate-800 hover:border-amber-400/60 rounded-xl p-5 transition"
                >
                    <div class="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span>Player: <strong class="text-slate-200">{{ sheet.user?.name }}</strong></span>
                        <span class="px-2 py-0.5 rounded bg-slate-800 text-amber-400 font-semibold">Lvl {{ sheet.level }}</span>
                    </div>

                    <h3 class="text-lg font-bold text-white">{{ sheet.name }}</h3>
                    <p class="text-xs text-slate-400">{{ sheet.race || 'Unknown' }} • {{ sheet.class || 'Adventurer' }}</p>

                    <div class="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                        <span class="text-rose-400 font-semibold">
                            ❤️ HP: {{ sheet.data?.hp?.current ?? 10 }} / {{ sheet.data?.hp?.max ?? 10 }}
                        </span>
                        <span class="text-sky-400 font-semibold">
                            🛡️ AC: {{ sheet.data?.ac ?? 10 }}
                        </span>
                    </div>
                </router-link>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../api';

const route = useRoute();
const loading = ref(true);
const campaign = ref(null);
const isDm = ref(false);
const copied = ref(false);

const fetchCampaign = async () => {
    loading.value = true;
    try {
        const { data } = await api.get(`/campaigns/${route.params.id}`);
        campaign.value = data.campaign;
        isDm.value = data.is_dm;
    } finally {
        loading.value = false;
    }
};

const copyInviteLink = async () => {
    const link = `${window.location.origin}/join/${campaign.value.invite_code}`;
    await navigator.clipboard.writeText(link);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
};

onMounted(fetchCampaign);
</script>