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
                class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <div
                    class="fantasy-card w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden shadow-2xl"
                    role="dialog"
                    aria-modal="true"
                    :aria-label="t('dmSettings.modalTitle')"
                >
                    <!-- Modal Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 bg-slate-900/75 flex items-center justify-between gap-3 shrink-0">
                        <div class="flex items-center gap-3 text-start min-w-0">
                            <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="settings" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                    {{ t('dmSettings.modalTitle') }}
                                </h2>
                                <p class="text-[11px] sm:text-xs text-slate-400 truncate">
                                    {{ t('dmSettings.modalSubtitle') }}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('dmSettings.closeAria')"
                        >
                            <AppIcon name="x" icon-class="w-5 h-5" />
                        </button>
                    </div>

                    <!-- 4-Tab Bar -->
                    <div class="px-3 sm:px-6 py-2.5 border-b border-slate-800/80 bg-slate-950/60 shrink-0 overflow-x-auto">
                        <div class="flex items-center gap-1.5 min-w-max" role="tablist">
                            <button
                                v-for="tab in tabs"
                                :key="tab.key"
                                type="button"
                                role="tab"
                                :aria-selected="activeTab === tab.key"
                                @click="activeTab = tab.key"
                                class="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap"
                                :class="
                                    activeTab === tab.key
                                        ? 'bg-amber-500/20 border-amber-400/60 text-amber-200 shadow-sm'
                                        : 'bg-slate-900/60 border-slate-800/90 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                                "
                            >
                                <AppIcon :name="tab.icon" icon-class="w-4 h-4 shrink-0" />
                                <span>{{ tab.label }}</span>
                                <span
                                    v-if="tab.badge"
                                    dir="ltr"
                                    class="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-mono font-bold tabular-nums"
                                    :class="
                                        tab.badgeTone === 'live'
                                            ? 'bg-rose-500 text-white'
                                            : 'bg-slate-800 text-slate-300'
                                    "
                                >
                                    {{ tab.badge }}
                                </span>
                            </button>
                        </div>
                    </div>

                    <!-- Scrollable Tab Body -->
                    <div class="p-4 sm:p-6 flex-1 min-h-0 overflow-y-auto space-y-5 text-start">
                        <!-- Tab 1: Session & Schedule -->
                        <div v-if="activeTab === 'sessions'">
                            <CampaignSessionPanel
                                embedded
                                :campaign-id="campaign.id"
                                :is-dm="true"
                                :sessions="campaign.sessions || []"
                                :requires-force-close="requiresForceClose"
                                @refresh="$emit('refresh')"
                            />
                        </div>

                        <!-- Tab 2: Table Privacy -->
                        <div v-else-if="activeTab === 'privacy'" class="space-y-4">
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4">
                                <div class="flex items-start gap-3">
                                    <span
                                        class="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                                        :class="
                                            campaign.players_can_view_sheets
                                                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                                                : 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                                        "
                                    >
                                        <AppIcon
                                            :name="campaign.players_can_view_sheets ? 'eye' : 'lock'"
                                            icon-class="w-5 h-5"
                                        />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('dmSettings.privacyTitle') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.privacyDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-100">
                                            {{ t('campaign.privacyToggleLabel') }}
                                        </p>
                                        <p class="text-xs text-slate-400 mt-0.5">
                                            {{
                                                updatingPrivacy
                                                    ? t('campaign.privacySaving')
                                                    : campaign.players_can_view_sheets
                                                      ? t('campaign.privacyPublicHint')
                                                      : t('campaign.privacyPrivateHint')
                                            }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        :aria-checked="!!campaign.players_can_view_sheets"
                                        :disabled="updatingPrivacy"
                                        @click="$emit('toggle-privacy')"
                                        class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer disabled:opacity-50"
                                        :aria-label="t('campaign.privacyToggleLabel')"
                                    >
                                        <span
                                            class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                            :class="
                                                campaign.players_can_view_sheets
                                                    ? 'bg-emerald-500/85 border-emerald-400'
                                                    : 'bg-slate-800 border-slate-700'
                                            "
                                        >
                                            <span
                                                class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                                :class="
                                                    campaign.players_can_view_sheets
                                                        ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                                                "
                                            ></span>
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <!-- Danger Zone -->
                            <div class="rounded-2xl bg-rose-950/20 border border-rose-500/35 p-4 sm:p-5 space-y-4">
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="alert" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-rose-200">
                                            {{ t('dmSettings.dangerZoneTitle') }}
                                        </h3>
                                        <p class="text-xs text-rose-200/80 leading-relaxed">
                                            {{ t('dmSettings.dangerZoneDesc', { name: campaign.name }) }}
                                        </p>
                                    </div>
                                </div>

                                <div class="pt-3 border-t border-rose-500/20 flex justify-end">
                                    <button
                                        type="button"
                                        :disabled="deletingCampaign"
                                        @click="$emit('delete-campaign')"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/45 text-rose-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="trash" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                deletingCampaign
                                                    ? t('dmSettings.deletingCampaignBtn')
                                                    : t('dmSettings.deleteCampaignBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 3: Handouts & Ambience -->
                        <div v-else-if="activeTab === 'media'">
                            <CampaignMediaPanel
                                embedded
                                :campaign-id="campaign.id"
                                :is-dm="true"
                                :media="campaign.media || []"
                                @refresh="$emit('refresh')"
                            />
                        </div>

                        <!-- Tab 4: Homebrew Armory -->
                        <div v-else-if="activeTab === 'armory'" class="space-y-4">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-slate-950/75 border border-slate-800/80 p-4">
                                <p class="text-xs text-slate-400 leading-relaxed min-w-0">
                                    {{ t('dmSettings.armoryHint') }}
                                </p>
                                <button
                                    type="button"
                                    @click="$emit('create-item')"
                                    class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition shrink-0 cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-4 h-4" />
                                    <span>{{ t('armory.createBtn') }}</span>
                                </button>
                            </div>

                            <div
                                v-if="!campaign.items || campaign.items.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/40 p-8 text-center text-xs text-slate-400"
                            >
                                {{ t('armory.emptyDm') }}
                            </div>

                            <div v-else class="space-y-2.5">
                                <div
                                    v-for="item in campaign.items"
                                    :key="item.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/35 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
                                >
                                    <div class="min-w-0 space-y-1.5">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <span class="font-display text-sm sm:text-base font-bold text-amber-200 truncate">
                                                {{ localizeItemName(item) }}
                                            </span>
                                            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                                                {{ localizeItemType(item.type) }}
                                            </span>
                                            <span
                                                v-if="item.magic_bonus"
                                                dir="ltr"
                                                class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums"
                                            >
                                                {{ t('armory.magicTag', { bonus: item.magic_bonus }) }}
                                            </span>
                                            <span
                                                v-if="item.ac_bonus"
                                                dir="ltr"
                                                class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block tabular-nums"
                                            >
                                                {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                                            </span>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                                            <span
                                                v-if="item.damage_dice"
                                                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300"
                                            >
                                                <span dir="ltr" class="font-mono font-bold tabular-nums">{{ item.damage_dice }}</span>
                                                <span v-if="item.damage_type">{{ localizeDamageType(item.damage_type) }}</span>
                                            </span>
                                            <span
                                                v-if="item.attack_stat && item.attack_stat !== 'none'"
                                                class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-amber-300"
                                            >
                                                {{ localizeAttackStat(item.attack_stat) }}
                                            </span>
                                            <span v-if="localizeItemDesc(item)" class="truncate max-w-md text-slate-500">
                                                {{ localizeItemDesc(item) }}
                                            </span>
                                        </div>
                                    </div>

                                    <div class="flex items-center justify-end gap-2 shrink-0">
                                        <button
                                            type="button"
                                            @click="$emit('edit-item', item)"
                                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-semibold text-amber-300 transition cursor-pointer"
                                        >
                                            <AppIcon name="edit" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('armory.editBtn') }}</span>
                                        </button>
                                        <button
                                            type="button"
                                            @click="$emit('delete-item', item)"
                                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-500/15 border border-slate-800 hover:border-rose-500/35 text-xs font-semibold text-slate-400 hover:text-rose-300 transition cursor-pointer"
                                        >
                                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('common.delete') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Danger Zone -->
                            <div class="rounded-2xl bg-rose-950/20 border border-rose-500/35 p-4 sm:p-5 space-y-4">
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="alert" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-rose-200">
                                            {{ t('dmSettings.dangerZoneTitle') }}
                                        </h3>
                                        <p class="text-xs text-rose-200/80 leading-relaxed">
                                            {{ t('dmSettings.dangerZoneDesc', { name: campaign.name }) }}
                                        </p>
                                    </div>
                                </div>

                                <div class="pt-3 border-t border-rose-500/20 flex justify-end">
                                    <button
                                        type="button"
                                        :disabled="deletingCampaign"
                                        @click="$emit('delete-campaign')"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/45 text-rose-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="trash" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                deletingCampaign
                                                    ? t('dmSettings.deletingCampaignBtn')
                                                    : t('dmSettings.deleteCampaignBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import AppIcon from './AppIcon.vue';
import CampaignSessionPanel from './CampaignSessionPanel.vue';
import CampaignMediaPanel from './CampaignMediaPanel.vue';
import { useI18n } from '../composables/useI18n';

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    initialTab: {
        type: String,
        default: 'sessions',
    },
    campaign: {
        type: Object,
        required: true,
    },
    requiresForceClose: {
        type: Boolean,
        default: false,
    },
    updatingPrivacy: {
        type: Boolean,
        default: false,
    },
    deletingCampaign: {
        type: Boolean,
        default: false,
    },
    suppressEscape: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits([
    'close',
    'refresh',
    'toggle-privacy',
    'delete-campaign',
    'create-item',
    'edit-item',
    'delete-item',
]);

const {
    t,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeAttackStat,
    localizeDamageType,
} = useI18n();

const activeTab = ref(props.initialTab || 'sessions');

watch(
    () => [props.open, props.initialTab],
    ([isOpen, nextTab]) => {
        if (isOpen && nextTab) {
            activeTab.value = nextTab;
        }
    }
);

const hasLiveSession = computed(() =>
    (props.campaign?.sessions || []).some((s) => s.status === 'active')
);

const scheduledCount = computed(() =>
    (props.campaign?.sessions || []).filter((s) => s.status === 'scheduled').length
);

const mediaCount = computed(() => (props.campaign?.media || []).length);
const itemCount = computed(() => (props.campaign?.items || []).length);

const tabs = computed(() => [
    {
        key: 'sessions',
        label: t('dmSettings.tabSessions'),
        icon: 'calendar',
        badge: hasLiveSession.value
            ? t('reminders.liveBadge')
            : scheduledCount.value > 0
              ? String(scheduledCount.value)
              : '',
        badgeTone: hasLiveSession.value ? 'live' : 'neutral',
    },
    {
        key: 'privacy',
        label: t('dmSettings.tabPrivacy'),
        icon: props.campaign?.players_can_view_sheets ? 'eye' : 'lock',
        badge: '',
        badgeTone: 'neutral',
    },
    {
        key: 'media',
        label: t('dmSettings.tabMedia'),
        icon: 'image',
        badge: mediaCount.value > 0 ? String(mediaCount.value) : '',
        badgeTone: 'neutral',
    },
    {
        key: 'armory',
        label: t('dmSettings.tabArmory'),
        icon: 'flame',
        badge: itemCount.value > 0 ? String(itemCount.value) : '',
        badgeTone: 'neutral',
    },
]);

const handleKeydown = (e) => {
    if (e.key !== 'Escape' || !props.open || props.suppressEscape) return;
    if (document.querySelector('[data-media-lightbox="true"]')) return;
    emit('close');
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>
