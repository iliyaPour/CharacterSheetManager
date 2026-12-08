
<template>
    <div class="space-y-10">
        <!-- بخش بالایی: ساخت کمپین یا پیوستن با کد -->
        <div class="grid md:grid-cols-2 gap-6">
            <!-- ساخت کمپین (DM) -->
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h2 class="text-lg font-bold text-amber-400 mb-3">Create a Campaign (DM)</h2>
                <form @submit.prevent="createCampaign" class="space-y-3">
                    <input
                        v-model="newCampaign.name"
                        type="text"
                        required
                        placeholder="Campaign Title (e.g. Curse of Strahd)"
                        class="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm"
                    />
                    <input
                        v-model="newCampaign.description"
                        type="text"
                        placeholder="Short description (optional)"
                        class="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm"
                    />
                    <button
                        type="submit"
                        :disabled="creatingCampaign"
                        class="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition cursor-pointer"
                    >
                        {{ creatingCampaign ? 'Creating...' : 'Create Campaign' }}
                    </button>
                </form>
            </div>

            <!-- پیوستن با کد دعوت (Player) -->
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h2 class="text-lg font-bold text-emerald-400 mb-3">Join a Campaign (Player)</h2>
                <p class="text-xs text-slate-400 mb-3">
                    Enter the 6-character invite code shared by your Dungeon Master.
                </p>
                <form @submit.prevent="joinCampaign" class="flex gap-2">
                    <input
                        v-model="inviteCode"
                        type="text"
                        required
                        maxlength="10"
                        placeholder="e.g. X7K9P2"
                        class="flex-1 px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none text-sm uppercase tracking-widest"
                    />
                    <button
                        type="submit"
                        :disabled="joining"
                        class="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition cursor-pointer"
                    >
                        {{ joining ? 'Joining...' : 'Join' }}
                    </button>
                </form>
                <p v-if="joinError" class="text-rose-400 text-xs mt-2">{{ joinError }}</p>
            </div>
        </div>

        <!-- لیست کمپین‌ها -->
        <section class="space-y-4">
            <h2 class="text-xl font-bold text-slate-100">My Campaigns</h2>

            <div v-if="loading" class="text-slate-400 text-sm">Loading campaigns...</div>

            <div v-else-if="hostedCampaigns.length === 0 && joinedCampaigns.length === 0" class="bg-slate-900/50 border border-dashed border-slate-800 rounded-xl p-6 text-center text-slate-400 text-sm">
                You haven't created or joined any campaigns yet.
            </div>

            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <!-- کمپین‌هایی که DM هستید -->
                <router-link
                    v-for="camp in hostedCampaigns"
                    :key="'dm-' + camp.id"
                    :to="{ name: 'campaign', params: { id: camp.id } }"
                    class="block bg-slate-900 border border-amber-500/30 hover:border-amber-400 rounded-xl p-5 transition"
                >
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">DM</span>
                        <span class="text-xs font-mono text-slate-400">Code: {{ camp.invite_code }}</span>
                    </div>
                    <h3 class="font-bold text-lg text-white">{{ camp.name }}</h3>
                    <p class="text-xs text-slate-400 mt-1 line-clamp-2">{{ camp.description || 'No description' }}</p>
                    <p class="text-xs text-slate-500 mt-3">{{ camp.players_count }} Player(s)</p>
                </router-link>

                <!-- کمپین‌هایی که پلیر هستید -->
                <router-link
                    v-for="camp in joinedCampaigns"
                    :key="'pl-' + camp.id"
                    :to="{ name: 'campaign', params: { id: camp.id } }"
                    class="block bg-slate-900 border border-slate-800 hover:border-emerald-400/50 rounded-xl p-5 transition"
                >
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">PLAYER</span>
                        <span class="text-xs text-slate-400">DM: {{ camp.dm?.name }}</span>
                    </div>
                    <h3 class="font-bold text-lg text-white">{{ camp.name }}</h3>
                    <p class="text-xs text-slate-400 mt-1 line-clamp-2">{{ camp.description || 'No description' }}</p>
                    <p class="text-xs text-slate-500 mt-3">{{ camp.players_count }} Player(s)</p>
                </router-link>
            </div>
        </section>

        <!-- لیست شیت‌های کرکتر کاربر -->
        <section class="space-y-4">
            <div class="flex items-center justify-between">
                <h2 class="text-xl font-bold text-slate-100">My Character Sheets</h2>
                <router-link
                    to="/sheets/create"
                    class="text-sm text-amber-400 hover:underline"
                >
                    + Create New Character
                </router-link>
            </div>

            <div v-if="!loading && sheets.length === 0" class="bg-slate-900/50 border border-dashed border-slate-800 rounded-xl p-6 text-center text-slate-400 text-sm">
                No character sheets yet. Build your first hero!
            </div>

            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                    v-for="sheet in sheets"
                    :key="sheet.id"
                    class="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between"
                >
                    <div>
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-amber-400">
                                Lvl {{ sheet.level }}
                            </span>
                            <span v-if="sheet.campaign" class="text-xs text-emerald-400">
                                {{ sheet.campaign.name }}
                            </span>
                            <span v-else class="text-xs text-slate-500">Unassigned</span>
                        </div>
                        <h3 class="font-bold text-lg text-white mt-2">{{ sheet.name }}</h3>
                        <p class="text-sm text-slate-400">
                            {{ sheet.race || 'Unknown Race' }} • {{ sheet.class || 'Adventurer' }}
                        </p>
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                        <router-link
                            :to="{ name: 'sheet-detail', params: { id: sheet.id } }"
                            class="text-sm font-semibold text-amber-400 hover:text-amber-300"
                        >
                            Open / Edit Sheet →
                        </router-link>
                        <button
                            @click="deleteSheet(sheet.id)"
                            class="text-xs text-slate-500 hover:text-rose-400 cursor-pointer"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const loading = ref(true);
const hostedCampaigns = ref([]);
const joinedCampaigns = ref([]);
const sheets = ref([]);

const newCampaign = reactive({ name: '', description: '' });
const creatingCampaign = ref(false);

const inviteCode = ref('');
const joining = ref(false);
const joinError = ref('');

const fetchData = async () => {
    loading.value = true;
    try {
        const [campRes, sheetRes] = await Promise.all([
            api.get('/campaigns'),
            api.get('/sheets'),
        ]);
        hostedCampaigns.value = campRes.data.hosted;
        joinedCampaigns.value = campRes.data.joined;
        sheets.value = sheetRes.data;
    } finally {
        loading.value = false;
    }
};

const createCampaign = async () => {
    creatingCampaign.value = true;
    try {
        const { data } = await api.post('/campaigns', newCampaign);
        router.push({ name: 'campaign', params: { id: data.id } });
    } finally {
        creatingCampaign.value = false;
    }
};

const joinCampaign = async () => {
    joining.value = true;
    joinError.value = '';
    try {
        const { data } = await api.post('/campaigns/join', { invite_code: inviteCode.value });
        router.push({ name: 'campaign', params: { id: data.campaign.id } });
    } catch (err) {
        joinError.value = err.response?.data?.message || 'Could not join campaign.';
    } finally {
        joining.value = false;
    }
};

const deleteSheet = async (id) => {
    if (!confirm('Delete this character sheet permanently?')) return;
    await api.delete(`/sheets/${id}`);
    sheets.value = sheets.value.filter((s) => s.id !== id);
};

onMounted(fetchData);
</script>