<template>
    <div class="space-y-10">
        <!-- Hero Greeting & Summary Strip -->
        <section class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div class="text-start space-y-1.5">
                <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
                    <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                    <span>Tavern &amp; Roster</span>
                </div>
                <h1 class="font-display text-2xl sm:text-3xl font-bold text-white">
                    Adventurer's Hall
                </h1>
                <p class="text-sm text-slate-400">
                    Host campaigns as Dungeon Master, join your party, and manage your 5e character sheets.
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                <span class="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs font-medium text-amber-300">
                    <strong class="font-mono">{{ hostedCampaigns.length }}</strong> DM
                </span>
                <span class="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-300">
                    <strong class="font-mono">{{ joinedCampaigns.length }}</strong> Joined
                </span>
                <span class="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300">
                    <strong class="font-mono">{{ sheets.length }}</strong> Heroes
                </span>
            </div>
        </section>

        <!-- Action Deck: Create DM Campaign & Join via Code -->
        <div class="grid md:grid-cols-2 gap-6">
            <!-- Create Campaign (DM) -->
            <div class="fantasy-card rounded-2xl p-6 border-amber-500/25 relative overflow-hidden">
                <div class="flex items-start gap-3.5 mb-4 text-start">
                    <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                        <AppIcon name="crown" icon-class="w-5 h-5" />
                    </span>
                    <div>
                        <h2 class="font-display text-lg font-bold text-amber-300">Create a Campaign</h2>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Take the Dungeon Master seat and generate a 6-character party invite code.
                        </p>
                    </div>
                </div>

                <form @submit.prevent="createCampaign" class="space-y-3 text-start">
                    <div>
                        <input
                            v-model.trim="newCampaign.name"
                            type="text"
                            required
                            placeholder="Campaign Title (e.g. Curse of Strahd)"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                        />
                    </div>
                    <div>
                        <input
                            v-model.trim="newCampaign.description"
                            type="text"
                            placeholder="Short premise or table notes (optional)"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                        />
                    </div>
                    <p v-if="createError" class="text-xs text-rose-400">{{ createError }}</p>
                    <button
                        type="submit"
                        :disabled="creatingCampaign"
                        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm transition disabled:opacity-50 cursor-pointer"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ creatingCampaign ? 'Forging World...' : 'Create Campaign' }}</span>
                    </button>
                </form>
            </div>

            <!-- Join Campaign (Player) -->
            <div class="fantasy-card rounded-2xl p-6 border-emerald-500/25 relative overflow-hidden flex flex-col justify-between">
                <div class="flex items-start gap-3.5 mb-4 text-start">
                    <span class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center shrink-0">
                        <AppIcon name="compass" icon-class="w-5 h-5" />
                    </span>
                    <div>
                        <h2 class="font-display text-lg font-bold text-emerald-300">Join a Campaign</h2>
                        <p class="text-xs text-slate-400 mt-0.5">
                            Enter the 6-character invite code shared by your Dungeon Master.
                        </p>
                    </div>
                </div>

                <form @submit.prevent="joinCampaign" class="space-y-3 text-start">
                    <div class="flex flex-col sm:flex-row gap-2.5">
                        <input
                            v-model.trim="inviteCode"
                            type="text"
                            required
                            maxlength="10"
                            placeholder="e.g. X7K9P2"
                            class="fantasy-input flex-1 px-4 py-2.5 rounded-xl text-sm font-mono uppercase tracking-[0.22em] placeholder:tracking-normal placeholder:font-sans focus:!border-emerald-500"
                        />
                        <button
                            type="submit"
                            :disabled="joining"
                            class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition disabled:opacity-50 cursor-pointer shrink-0"
                        >
                            <AppIcon name="arrow-right" icon-class="w-4 h-4" />
                            <span>{{ joining ? 'Joining...' : 'Join Party' }}</span>
                        </button>
                    </div>
                    <p v-if="joinError" class="text-rose-400 text-xs flex items-center gap-1.5">
                        <AppIcon name="alert" icon-class="w-3.5 h-3.5 shrink-0" />
                        <span>{{ joinError }}</span>
                    </p>
                </form>
            </div>
        </div>

        <!-- Campaigns List -->
        <section class="space-y-4">
            <div class="flex items-center justify-between">
                <h2 class="font-display text-xl font-bold text-slate-100 flex items-center gap-2.5">
                    <AppIcon name="users" icon-class="w-5 h-5 text-amber-400" />
                    <span>My Campaigns</span>
                </h2>
                <span class="text-xs text-slate-400">
                    {{ hostedCampaigns.length + joinedCampaigns.length }} total
                </span>
            </div>

            <!-- Loading Skeleton -->
            <div v-if="loading" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                    v-for="n in 3"
                    :key="n"
                    class="fantasy-card rounded-2xl p-5 h-40 animate-pulse space-y-3"
                >
                    <div class="h-4 w-20 bg-slate-800 rounded"></div>
                    <div class="h-5 w-3/4 bg-slate-800 rounded"></div>
                    <div class="h-3 w-full bg-slate-800/70 rounded"></div>
                </div>
            </div>

            <div
                v-else-if="hostedCampaigns.length === 0 && joinedCampaigns.length === 0"
                class="rounded-2xl bg-slate-900/40 border border-dashed border-slate-800 p-8 text-center text-slate-400 text-sm"
            >
                You haven't created or joined any campaigns yet. Create one above or enter a DM's invite code.
            </div>

            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <!-- DM Campaigns -->
                <router-link
                    v-for="camp in hostedCampaigns"
                    :key="'dm-' + camp.id"
                    :to="{ name: 'campaign', params: { id: camp.id } }"
                    class="fantasy-card group rounded-2xl p-5 border-amber-500/30 hover:border-amber-400/75 hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between text-start"
                >
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300">
                                <AppIcon name="crown" icon-class="w-3.5 h-3.5" />
                                <span>DM</span>
                            </span>

                            <button
                                type="button"
                                @click.prevent.stop="copyCode(camp.invite_code)"
                                class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 hover:border-amber-500/50 text-amber-300 transition cursor-pointer"
                                title="Copy invite code"
                            >
                                <span>{{ camp.invite_code }}</span>
                                <AppIcon
                                    :name="copiedCode === camp.invite_code ? 'check' : 'copy'"
                                    icon-class="w-3 h-3"
                                    :class="copiedCode === camp.invite_code ? 'text-emerald-400' : 'text-slate-400'"
                                />
                            </button>
                        </div>

                        <h3 class="font-display font-bold text-lg text-white group-hover:text-amber-300 transition">
                            {{ camp.name }}
                        </h3>
                        <p class="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                            {{ camp.description || 'No campaign description provided.' }}
                        </p>
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        <span class="text-slate-400 flex items-center gap-1.5">
                            <AppIcon name="users" icon-class="w-3.5 h-3.5 text-amber-400/80" />
                            <span>{{ camp.players_count }} Player{{ camp.players_count === 1 ? '' : 's' }}</span>
                        </span>
                        <span class="text-amber-400 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition">
                            <span>Open Hub</span>
                            <AppIcon name="arrow-right" icon-class="w-3.5 h-3.5" />
                        </span>
                    </div>
                </router-link>

                <!-- Player Campaigns -->
                <router-link
                    v-for="camp in joinedCampaigns"
                    :key="'pl-' + camp.id"
                    :to="{ name: 'campaign', params: { id: camp.id } }"
                    class="fantasy-card group rounded-2xl p-5 border-emerald-500/25 hover:border-emerald-400/70 hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between text-start"
                >
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                                <AppIcon name="sword" icon-class="w-3.5 h-3.5" />
                                <span>Player</span>
                            </span>
                            <span class="text-xs text-slate-400 truncate max-w-[140px]">
                                DM: <strong class="text-slate-200 font-medium">{{ camp.dm?.name }}</strong>
                            </span>
                        </div>

                        <h3 class="font-display font-bold text-lg text-white group-hover:text-emerald-300 transition">
                            {{ camp.name }}
                        </h3>
                        <p class="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                            {{ camp.description || 'No campaign description provided.' }}
                        </p>
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        <span class="text-slate-400 flex items-center gap-1.5">
                            <AppIcon name="users" icon-class="w-3.5 h-3.5 text-emerald-400/80" />
                            <span>{{ camp.players_count }} Player{{ camp.players_count === 1 ? '' : 's' }}</span>
                        </span>
                        <span class="text-emerald-400 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition">
                            <span>View Party</span>
                            <AppIcon name="arrow-right" icon-class="w-3.5 h-3.5" />
                        </span>
                    </div>
                </router-link>
            </div>
        </section>

        <!-- Character Sheets List -->
        <section class="space-y-4">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-display text-xl font-bold text-slate-100 flex items-center gap-2.5">
                    <AppIcon name="scroll" icon-class="w-5 h-5 text-amber-400" />
                    <span>My Character Sheets</span>
                </h2>
                <router-link
                    to="/sheets/create"
                    class="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition"
                >
                    <AppIcon name="plus" icon-class="w-4 h-4" />
                    <span>Create Character</span>
                </router-link>
            </div>

            <div v-if="loading" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                    v-for="n in 3"
                    :key="'sk-' + n"
                    class="fantasy-card rounded-2xl p-5 h-48 animate-pulse space-y-3"
                >
                    <div class="h-4 w-16 bg-slate-800 rounded"></div>
                    <div class="h-5 w-2/3 bg-slate-800 rounded"></div>
                    <div class="h-3 w-1/2 bg-slate-800/70 rounded"></div>
                </div>
            </div>

            <div
                v-else-if="sheets.length === 0"
                class="rounded-2xl bg-slate-900/40 border border-dashed border-slate-800 p-8 text-center space-y-3"
            >
                <p class="text-slate-400 text-sm">No character sheets yet. Build your first hero for the table!</p>
                <router-link
                    to="/sheets/create"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition"
                >
                    <AppIcon name="plus" icon-class="w-4 h-4" />
                    <span>Forge New Character</span>
                </router-link>
            </div>

            <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                    v-for="sheet in sheets"
                    :key="sheet.id"
                    class="fantasy-card rounded-2xl p-5 hover:border-amber-500/45 transition duration-200 flex flex-col justify-between text-start"
                >
                    <div class="space-y-3">
                        <!-- Top Badges -->
                        <div class="flex items-center justify-between gap-2">
                            <span class="inline-flex items-center font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                                LVL {{ sheet.level }}
                            </span>
                            <span
                                v-if="sheet.campaign"
                                class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 truncate max-w-[165px]"
                            >
                                {{ sheet.campaign.name }}
                            </span>
                            <span
                                v-else
                                class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-400"
                            >
                                Unassigned
                            </span>
                        </div>

                        <!-- Identity & Race/Class Tags -->
                        <div>
                            <h3 class="font-display font-bold text-lg text-white truncate">
                                {{ sheet.name }}
                            </h3>
                            <div class="flex flex-wrap items-center gap-1.5 mt-2">
                                <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
                                    {{ sheet.race || 'Unknown Race' }}
                                </span>
                                <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-amber-200/90">
                                    {{ sheet.class || 'Adventurer' }}
                                </span>
                            </div>
                        </div>

                        <!-- Mini HP Bar Preview & AC -->
                        <div class="rounded-xl bg-slate-950/75 border border-slate-800/80 p-3 space-y-2">
                            <div class="flex items-center justify-between text-xs">
                                <span class="inline-flex items-center gap-1 text-rose-400 font-semibold font-mono">
                                    <AppIcon name="heart" icon-class="w-3.5 h-3.5" />
                                    <span>{{ sheet.data?.hp?.current ?? 10 }} / {{ sheet.data?.hp?.max ?? 10 }}</span>
                                </span>
                                <span class="inline-flex items-center gap-1 text-sky-400 font-semibold font-mono">
                                    <AppIcon name="shield" icon-class="w-3.5 h-3.5" />
                                    <span>AC {{ sheet.data?.ac ?? 10 }}</span>
                                </span>
                            </div>
                            <HpBar
                                :current="sheet.data?.hp?.current ?? 10"
                                :max="sheet.data?.hp?.max ?? 10"
                                compact
                            />
                        </div>
                    </div>

                    <!-- Footer Actions -->
                    <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                        <router-link
                            :to="{ name: 'sheet-detail', params: { id: sheet.id } }"
                            class="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition"
                        >
                            <span>Open Sheet</span>
                            <AppIcon name="arrow-right" icon-class="w-4 h-4" />
                        </router-link>

                        <button
                            type="button"
                            @click="deleteSheet(sheet)"
                            class="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-400 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition cursor-pointer"
                            title="Delete character sheet"
                        >
                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, inject } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import HpBar from '../components/HpBar.vue';

const router = useRouter();
const toast = inject('toast', null);
const askConfirm = inject('confirm', null);

const loading = ref(true);
const hostedCampaigns = ref([]);
const joinedCampaigns = ref([]);
const sheets = ref([]);

const newCampaign = reactive({ name: '', description: '' });
const creatingCampaign = ref(false);
const createError = ref('');

const inviteCode = ref('');
const joining = ref(false);
const joinError = ref('');

const copiedCode = ref('');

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
    } catch (err) {
        toast?.error(err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
        loading.value = false;
    }
};

const createCampaign = async () => {
    creatingCampaign.value = true;
    createError.value = '';
    try {
        const { data } = await api.post('/campaigns', newCampaign);
        toast?.success(`Campaign "${data.name}" created!`);
        router.push({ name: 'campaign', params: { id: data.id } });
    } catch (err) {
        createError.value = err.response?.data?.message || 'Could not create campaign.';
    } finally {
        creatingCampaign.value = false;
    }
};

const joinCampaign = async () => {
    joining.value = true;
    joinError.value = '';
    try {
        const { data } = await api.post('/campaigns/join', { invite_code: inviteCode.value });
        toast?.success(data.message || 'Joined campaign!');
        router.push({ name: 'campaign', params: { id: data.campaign.id } });
    } catch (err) {
        joinError.value = err.response?.data?.message || 'Could not join campaign.';
    } finally {
        joining.value = false;
    }
};

const copyCode = async (code) => {
    try {
        await navigator.clipboard.writeText(code);
        copiedCode.value = code;
        toast?.success(`Invite code ${code} copied to clipboard.`);
        setTimeout(() => {
            if (copiedCode.value === code) copiedCode.value = '';
        }, 2000);
    } catch (_) {
        toast?.error('Unable to copy invite code automatically.');
    }
};

const deleteSheet = async (sheet) => {
    const confirmed = askConfirm
        ? await askConfirm({
              title: 'Delete Character Sheet',
              message: `Permanently delete "${sheet.name}"? This action cannot be undone.`,
              confirmLabel: 'Delete Sheet',
              cancelLabel: 'Keep Character',
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    try {
        await api.delete(`/sheets/${sheet.id}`);
        sheets.value = sheets.value.filter((s) => s.id !== sheet.id);
        toast?.success(`"${sheet.name}" has been removed.`);
    } catch (err) {
        toast?.error(err.response?.data?.message || 'Could not delete character sheet.');
    }
};

onMounted(fetchData);
</script>
