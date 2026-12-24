<template>
    <div class="space-y-6 sm:space-y-8 lg:space-y-10">
        <!-- Hero Greeting & Summary Strip -->
        <section class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-5 sm:pb-6">
            <div class="text-start space-y-1.5 min-w-0">
                <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
                    <AppIcon name="d20" icon-class="w-3.5 h-3.5 shrink-0" />
                    <span>{{ t('dashboard.eyebrow') }}</span>
                </div>
                <h1 class="font-display text-2xl sm:text-3xl font-bold text-white">
                    {{ t('dashboard.title') }}
                </h1>
                <p class="text-sm text-slate-400">
                    {{ t('dashboard.subtitle') }}
                </p>
            </div>

            <div class="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2 shrink-0">
                <span class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs font-medium text-amber-300 text-center">
                    <strong class="font-mono tabular-nums">{{ hostedCampaigns.length }}</strong>
                    {{ t('dashboard.statDm') }}
                </span>
                <span class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-300 text-center">
                    <strong class="font-mono tabular-nums">{{ joinedCampaigns.length }}</strong>
                    {{ t('dashboard.statJoined') }}
                </span>
                <span class="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 text-center">
                    <strong class="font-mono tabular-nums">{{ sheets.length }}</strong>
                    {{ t('dashboard.statHeroes') }}
                </span>
            </div>
        </section>

        <!-- Action Deck: Create DM Campaign & Join via Code -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <!-- Create Campaign (DM) -->
            <div class="fantasy-card rounded-2xl p-4 sm:p-6 border-amber-500/25 relative overflow-hidden">
                <div class="flex items-start gap-3.5 mb-4 text-start">
                    <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                        <AppIcon name="crown" icon-class="w-5 h-5" />
                    </span>
                    <div class="min-w-0">
                        <h2 class="font-display text-base sm:text-lg font-bold text-amber-300">
                            {{ t('dashboard.createCampaignTitle') }}
                        </h2>
                        <p class="text-xs text-slate-400 mt-0.5">
                            {{ t('dashboard.createCampaignSubtitle') }}
                        </p>
                    </div>
                </div>

                <form @submit.prevent="createCampaign" class="space-y-3 text-start">
                    <div>
                        <input
                            v-model.trim="newCampaign.name"
                            type="text"
                            required
                            :placeholder="t('dashboard.campaignNamePlaceholder')"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                        />
                    </div>
                    <div>
                        <input
                            v-model.trim="newCampaign.description"
                            type="text"
                            :placeholder="t('dashboard.campaignDescPlaceholder')"
                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                        />
                    </div>
                    <p v-if="createError" class="text-xs text-rose-400">{{ createError }}</p>
                    <button
                        type="submit"
                        :disabled="creatingCampaign"
                        class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm transition disabled:opacity-50 cursor-pointer"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>
                            {{ creatingCampaign ? t('dashboard.creatingCampaign') : t('dashboard.createCampaignBtn') }}
                        </span>
                    </button>
                </form>
            </div>

            <!-- Join Campaign (Player) -->
            <div class="fantasy-card rounded-2xl p-4 sm:p-6 border-emerald-500/25 relative overflow-hidden flex flex-col justify-between">
                <div class="flex items-start gap-3.5 mb-4 text-start">
                    <span class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center shrink-0">
                        <AppIcon name="compass" icon-class="w-5 h-5" />
                    </span>
                    <div class="min-w-0">
                        <h2 class="font-display text-base sm:text-lg font-bold text-emerald-300">
                            {{ t('dashboard.joinCampaignTitle') }}
                        </h2>
                        <p class="text-xs text-slate-400 mt-0.5">
                            {{ t('dashboard.joinCampaignSubtitle') }}
                        </p>
                    </div>
                </div>

                <form @submit.prevent="joinCampaign" class="space-y-3 text-start">
                    <div class="flex flex-col sm:flex-row gap-2.5">
                        <input
                            v-model.trim="inviteCode"
                            type="text"
                            dir="ltr"
                            required
                            maxlength="10"
                            :placeholder="t('dashboard.inviteCodePlaceholder')"
                            class="fantasy-input w-full sm:flex-1 min-w-0 px-4 py-2.5 rounded-xl text-sm text-start font-mono uppercase tracking-[0.22em] placeholder:tracking-normal placeholder:font-sans focus:!border-emerald-500"
                        />
                        <button
                            type="submit"
                            :disabled="joining"
                            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition disabled:opacity-50 cursor-pointer shrink-0"
                        >
                            <AppIcon name="arrow-right" icon-class="w-4 h-4" />
                            <span>{{ joining ? t('dashboard.joining') : t('dashboard.joinPartyBtn') }}</span>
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
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-display text-lg sm:text-xl font-bold text-slate-100 flex items-center gap-2.5">
                    <AppIcon name="users" icon-class="w-5 h-5 text-amber-400" />
                    <span>{{ t('dashboard.myCampaigns') }}</span>
                </h2>
                <span class="text-xs text-slate-400">
                    {{ t('dashboard.totalCount', { count: hostedCampaigns.length + joinedCampaigns.length }) }}
                </span>
            </div>

            <!-- Loading Skeleton -->
            <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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
                {{ t('dashboard.noCampaigns') }}
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <!-- DM Campaigns -->
                <router-link
                    v-for="camp in hostedCampaigns"
                    :key="'dm-' + camp.id"
                    :to="{ name: 'campaign', params: { id: camp.id } }"
                    class="fantasy-card group rounded-2xl p-4 sm:p-5 border-amber-500/30 hover:border-amber-400/75 hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between text-start min-w-0"
                >
                    <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300">
                                <AppIcon name="crown" icon-class="w-3.5 h-3.5" />
                                <span>{{ t('dashboard.dmBadge') }}</span>
                            </span>

                            <button
                                type="button"
                                dir="ltr"
                                @click.prevent.stop="copyCode(camp.invite_code)"
                                class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold tabular-nums px-2.5 py-1.5 rounded-lg bg-slate-950/90 border border-slate-800 hover:border-amber-500/50 text-amber-300 transition cursor-pointer"
                                :title="t('dashboard.copyInviteCodeTitle')"
                            >
                                <span>{{ camp.invite_code }}</span>
                                <AppIcon
                                    :name="copiedCode === camp.invite_code ? 'check' : 'copy'"
                                    icon-class="w-3 h-3"
                                    :class="copiedCode === camp.invite_code ? 'text-emerald-400' : 'text-slate-400'"
                                />
                            </button>
                        </div>

                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="font-display font-bold text-lg text-white group-hover:text-amber-300 transition break-words min-w-0">
                                {{ camp.name }}
                            </h3>
                            <span class="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-950/90 border border-slate-800 text-amber-200/90 shrink-0">
                                <AppIcon name="clock" icon-class="w-3 h-3 text-amber-400" />
                                <span>{{ formatPlaytime(camp.total_play_minutes, t) }}</span>
                            </span>
                        </div>
                        <p class="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                            {{ camp.description || t('dashboard.noCampaignDescription') }}
                        </p>
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="text-slate-400 flex items-center gap-1.5">
                            <AppIcon name="users" icon-class="w-3.5 h-3.5 text-amber-400/80" />
                            <span>{{ formatPlayersCount(camp.players_count) }}</span>
                        </span>
                        <span class="text-amber-400 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition">
                            <span>{{ t('dashboard.openHub') }}</span>
                            <AppIcon name="arrow-right" icon-class="w-3.5 h-3.5" />
                        </span>
                    </div>
                </router-link>

                <!-- Player Campaigns -->
                <router-link
                    v-for="camp in joinedCampaigns"
                    :key="'pl-' + camp.id"
                    :to="{ name: 'campaign', params: { id: camp.id } }"
                    class="fantasy-card group rounded-2xl p-4 sm:p-5 border-emerald-500/25 hover:border-emerald-400/70 hover:-translate-y-0.5 transition duration-200 flex flex-col justify-between text-start min-w-0"
                >
                    <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 shrink-0">
                                <AppIcon name="sword" icon-class="w-3.5 h-3.5" />
                                <span>{{ t('dashboard.playerBadge') }}</span>
                            </span>
                            <span class="text-xs text-slate-400 truncate min-w-0 max-w-full">
                                {{ t('dashboard.dmLabel') }}
                                <strong class="text-slate-200 font-medium">{{ camp.dm?.name }}</strong>
                            </span>
                        </div>

                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="font-display font-bold text-lg text-white group-hover:text-emerald-300 transition break-words min-w-0">
                                {{ camp.name }}
                            </h3>
                            <span class="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-950/90 border border-slate-800 text-emerald-200/90 shrink-0">
                                <AppIcon name="clock" icon-class="w-3 h-3 text-emerald-400" />
                                <span>{{ formatPlaytime(camp.total_play_minutes, t) }}</span>
                            </span>
                        </div>
                        <p class="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                            {{ camp.description || t('dashboard.noCampaignDescription') }}
                        </p>
                    </div>

                    <div class="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span class="text-slate-400 flex items-center gap-1.5">
                            <AppIcon name="users" icon-class="w-3.5 h-3.5 text-emerald-400/80" />
                            <span>{{ formatPlayersCount(camp.players_count) }}</span>
                        </span>
                        <span class="text-emerald-400 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition">
                            <span>{{ t('dashboard.viewParty') }}</span>
                            <AppIcon name="arrow-right" icon-class="w-3.5 h-3.5" />
                        </span>
                    </div>
                </router-link>
            </div>
        </section>

        <!-- Character Sheets List -->
        <section class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
                <h2 class="font-display text-lg sm:text-xl font-bold text-slate-100 flex items-center gap-2.5">
                    <AppIcon name="scroll" icon-class="w-5 h-5 text-amber-400" />
                    <span>{{ t('dashboard.mySheets') }}</span>
                </h2>
                <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                        type="button"
                        @click="wizardOpen = true"
                        class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 transition cursor-pointer"
                    >
                        <AppIcon name="sparkles" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.launchBtn') }}</span>
                    </button>
                    <router-link
                        to="/sheets/create"
                        class="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition shrink-0"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.blankSheetBtn') }}</span>
                    </router-link>
                </div>
            </div>

            <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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
                <p class="text-slate-400 text-sm">{{ t('dashboard.noSheets') }}</p>
                <div class="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                        type="button"
                        @click="wizardOpen = true"
                        class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm transition cursor-pointer"
                    >
                        <AppIcon name="sparkles" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.launchBtn') }}</span>
                    </button>
                    <router-link
                        to="/sheets/create"
                        class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm transition"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.blankSheetBtn') }}</span>
                    </router-link>
                </div>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div
                    v-for="sheet in sheets"
                    :key="sheet.id"
                    class="fantasy-card rounded-2xl p-4 sm:p-5 hover:border-amber-500/45 transition duration-200 flex flex-col justify-between text-start min-w-0"
                >
                    <div class="space-y-3">
                        <!-- Top Badges -->
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="inline-flex items-center font-mono text-xs font-bold tabular-nums px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 shrink-0">
                                {{ t('dashboard.levelBadge', { level: sheet.level }) }}
                            </span>
                            <span
                                v-if="sheet.campaign"
                                class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 truncate max-w-full sm:max-w-[180px]"
                            >
                                {{ sheet.campaign.name }}
                            </span>
                            <span
                                v-else
                                class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-400"
                            >
                                {{ t('dashboard.unassigned') }}
                            </span>
                        </div>

                        <!-- Identity & Race/Class Tags -->
                        <div class="flex items-start gap-3 min-w-0">
                            <button
                                type="button"
                                @click.stop.prevent="sheet.avatar_url ? openPortraitLightbox(sheet.avatar_url, sheet.name) : null"
                                class="w-12 h-12 rounded-2xl bg-slate-950 border border-amber-500/30 overflow-hidden flex items-center justify-center shrink-0"
                                :class="sheet.avatar_url ? 'cursor-zoom-in hover:border-amber-400 transition' : 'cursor-default'"
                            >
                                <img
                                    v-if="sheet.avatar_url"
                                    :src="sheet.avatar_url"
                                    :alt="sheet.name"
                                    class="w-full h-full object-cover"
                                />
                                <span v-else class="font-display text-lg font-bold text-amber-300 uppercase">
                                    {{ sheet.name?.charAt(0) || 'H' }}
                                </span>
                            </button>
                            <div class="min-w-0 flex-1">
                                <h3 class="font-display font-bold text-lg text-white truncate">
                                    {{ sheet.name }}
                                </h3>
                                <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
                                    <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
                                        {{ localizeRace(sheet.race) }}
                                    </span>
                                    <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-amber-200/90">
                                        {{ localizeClass(sheet.class) }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Mini HP Bar Preview & AC -->
                        <div class="rounded-xl bg-slate-950/75 border border-slate-800/80 p-3 space-y-2">
                            <div class="flex items-center justify-between text-xs">
                                <span class="inline-flex items-center gap-1 text-rose-400 font-semibold font-mono">
                                    <AppIcon name="heart" icon-class="w-3.5 h-3.5" />
                                    <span dir="ltr" class="inline-block tabular-nums">
                                        {{ sheet.data?.hp?.current ?? 10 }} / {{ sheet.data?.hp?.max ?? 10 }}
                                    </span>
                                </span>
                                <span class="inline-flex items-center gap-1 text-sky-400 font-semibold font-mono">
                                    <AppIcon name="shield" icon-class="w-3.5 h-3.5" />
                                    <span>{{ t('dashboard.acLabel') }}</span>
                                    <span dir="ltr" class="inline-block tabular-nums">{{ sheet.data?.ac ?? 10 }}</span>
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
                            <span>{{ t('dashboard.openSheet') }}</span>
                            <AppIcon name="arrow-right" icon-class="w-4 h-4" />
                        </router-link>

                        <button
                            type="button"
                            @click="deleteSheet(sheet)"
                            class="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-400 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition cursor-pointer"
                            :title="t('dashboard.deleteSheetBtnTitle')"
                        >
                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('common.delete') }}</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
        <!-- Guided Character Creation Wizard -->
        <CharacterWizardModal
            :open="wizardOpen"
            @close="wizardOpen = false"
        />

        <ImageLightboxModal
            :open="portraitLightbox.open"
            :src="portraitLightbox.src"
            :title="portraitLightbox.title"
            @close="portraitLightbox.open = false"
        />
    </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch, inject } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import HpBar from '../components/HpBar.vue';
import CharacterWizardModal from '../components/CharacterWizardModal.vue';
import ImageLightboxModal from '../components/ImageLightboxModal.vue';
import { useI18n } from '../composables/useI18n';
import { useSessionHub, formatPlaytime } from '../composables/useSessionHub';

const router = useRouter();
const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const { t, localizeRace, localizeClass, translateApiMessage } = useI18n();
const { sessionVersion } = useSessionHub();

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
const wizardOpen = ref(false);
const portraitLightbox = reactive({ open: false, src: '', title: '' });
const openPortraitLightbox = (src, title) => {
    if (!src) return;
    portraitLightbox.src = src;
    portraitLightbox.title = title || '';
    portraitLightbox.open = true;
};

const formatPlayersCount = (count) => {
    const safeCount = Number(count) || 0;
    return safeCount === 1
        ? t('dashboard.playersCountSingular', { count: safeCount })
        : t('dashboard.playersCountPlural', { count: safeCount });
};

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
        toast?.error(translateApiMessage(err.response?.data?.message, 'dashboard.loadError'));
    } finally {
        loading.value = false;
    }
};

const createCampaign = async () => {
    creatingCampaign.value = true;
    createError.value = '';
    try {
        const { data } = await api.post('/campaigns', newCampaign);
        toast?.success(t('dashboard.campaignCreated', { name: data.name }));
        router.push({ name: 'campaign', params: { id: data.id } });
    } catch (err) {
        createError.value = translateApiMessage(
            err.response?.data?.message,
            'dashboard.createCampaignError'
        );
    } finally {
        creatingCampaign.value = false;
    }
};

const joinCampaign = async () => {
    joining.value = true;
    joinError.value = '';
    try {
        const { data } = await api.post('/campaigns/join', { invite_code: inviteCode.value });
        toast?.success(t('dashboard.joinedCampaign'));
        router.push({ name: 'campaign', params: { id: data.campaign.id } });
    } catch (err) {
        joinError.value = translateApiMessage(
            err.response?.data?.message,
            'dashboard.joinCampaignError'
        );
    } finally {
        joining.value = false;
    }
};

const copyCode = async (code) => {
    try {
        await navigator.clipboard.writeText(code);
        copiedCode.value = code;
        toast?.success(t('dashboard.codeCopied', { code }));
        setTimeout(() => {
            if (copiedCode.value === code) copiedCode.value = '';
        }, 2000);
    } catch (_) {
        toast?.error(t('dashboard.copyCodeError'));
    }
};

const deleteSheet = async (sheet) => {
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('dashboard.deleteSheetTitle'),
              message: t('dashboard.deleteSheetConfirmMsg', { name: sheet.name }),
              confirmLabel: t('dashboard.deleteSheetConfirmBtn'),
              cancelLabel: t('dashboard.deleteSheetCancelBtn'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    try {
        await api.delete(`/sheets/${sheet.id}`);
        sheets.value = sheets.value.filter((s) => s.id !== sheet.id);
        toast?.success(t('dashboard.sheetRemoved', { name: sheet.name }));
    } catch (err) {
        toast?.error(
            translateApiMessage(err.response?.data?.message, 'dashboard.deleteSheetError')
        );
    }
};

watch(sessionVersion, fetchData);
onMounted(fetchData);
</script>
