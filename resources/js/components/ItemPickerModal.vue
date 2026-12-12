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
                    class="fantasy-card w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Modal Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0">
                        <div class="flex items-center gap-2.5 text-start min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="backpack" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug">
                                {{ t('equipment.pickerTitle') }}
                            </h3>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Source Tabs -->
                    <div
                        class="flex flex-wrap sm:flex-nowrap sm:overflow-x-auto no-scrollbar border-b border-slate-800/90 bg-slate-950/70 p-2 sm:px-4 sm:pb-0 sm:pt-3 gap-1.5 shrink-0"
                        role="tablist"
                    >
                        <button
                            v-for="tab in pickerTabs"
                            :key="tab.key"
                            type="button"
                            role="tab"
                            :aria-selected="activeTab === tab.key"
                            @click="activeTab = tab.key"
                            class="flex-1 sm:flex-initial inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap border sm:border-0 sm:border-b-2 transition cursor-pointer"
                            :class="
                                activeTab === tab.key
                                    ? 'bg-slate-900/90 border-amber-500/40 sm:border-amber-400 text-amber-300'
                                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                            "
                        >
                            <AppIcon :name="tab.icon" icon-class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span>{{ tab.label }}</span>
                        </button>
                    </div>

                    <!-- Modal Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4">
                        <!-- Tab 1: Standard SRD -->
                        <div v-if="activeTab === 'srd'" class="space-y-4">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="srdSearch"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        v-for="cat in srdCategories"
                                        :key="cat.key"
                                        type="button"
                                        @click="srdCategory = cat.key"
                                        class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            srdCategory === cat.key
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ cat.label }}
                                    </button>
                                </div>
                            </div>

                            <div
                                v-if="filteredSrdItems.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400"
                            >
                                {{ t('equipment.noMatches') }}
                            </div>

                            <div v-else class="grid sm:grid-cols-2 gap-3">
                                <div
                                    v-for="item in filteredSrdItems"
                                    :key="item.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/40 p-4 flex flex-col justify-between gap-3 text-start transition"
                                >
                                    <div class="space-y-2">
                                        <div class="flex items-start justify-between gap-2">
                                            <div>
                                                <h4 class="font-display font-bold text-sm text-white">
                                                    {{ localizeItemName(item) }}
                                                </h4>
                                                <p
                                                    v-if="item.name_fa && localizeItemName(item) !== item.name"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono text-slate-500 inline-block"
                                                >
                                                    {{ item.name }}
                                                </p>
                                            </div>
                                            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 shrink-0">
                                                {{ localizeItemType(item.type) }}
                                            </span>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <span
                                                v-if="item.damage_dice"
                                                class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300 font-medium"
                                            >
                                                <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                                    {{ item.damage_dice }}
                                                </span>
                                                <span v-if="item.damage_type">{{ localizeDamageType(item.damage_type) }}</span>
                                            </span>

                                            <span
                                                v-if="item.ac_bonus"
                                                dir="ltr"
                                                class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/25 text-sky-300 inline-block tabular-nums"
                                            >
                                                {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                                            </span>

                                            <span
                                                v-if="item.attack_stat && item.attack_stat !== 'none'"
                                                class="text-[11px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-amber-300"
                                            >
                                                {{ localizeAttackStat(item.attack_stat) }}
                                            </span>

                                            <span
                                                v-for="prop in item.properties || []"
                                                :key="prop"
                                                class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                                            >
                                                {{ localizeProperty(prop) }}
                                            </span>
                                        </div>

                                        <p v-if="localizeItemDesc(item)" class="text-xs text-slate-400 leading-relaxed">
                                            {{ localizeItemDesc(item) }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        @click="selectCatalogItem(item, 'srd')"
                                        class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                    >
                                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('equipment.addToSheetBtn') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 2: Campaign Homebrew -->
                        <div v-else-if="activeTab === 'homebrew'" class="space-y-4">
                            <div
                                v-if="!campaignId"
                                class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-8 text-center text-sm text-slate-400"
                            >
                                {{ t('equipment.noCampaignAssigned') }}
                            </div>

                            <div v-else-if="loadingHomebrew" class="space-y-3">
                                <p class="text-xs text-slate-400">{{ t('equipment.loadingHomebrew') }}</p>
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <div v-for="n in 2" :key="n" class="h-32 rounded-2xl bg-slate-900/70 animate-pulse"></div>
                                </div>
                            </div>

                            <div
                                v-else-if="homebrewError"
                                class="p-4 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-sm"
                            >
                                {{ homebrewError }}
                            </div>

                            <div
                                v-else-if="homebrewItems.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-8 text-center text-sm text-slate-400"
                            >
                                {{ t('equipment.homebrewEmpty') }}
                            </div>

                            <template v-else>
                                <div class="relative">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="homebrewSearch"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div
                                    v-if="filteredHomebrewItems.length === 0"
                                    class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400"
                                >
                                    {{ t('equipment.noMatches') }}
                                </div>

                                <div v-else class="grid sm:grid-cols-2 gap-3">
                                    <div
                                        v-for="item in filteredHomebrewItems"
                                        :key="item.id"
                                        class="rounded-2xl bg-slate-950/80 border border-amber-500/25 hover:border-amber-400/60 p-4 flex flex-col justify-between gap-3 text-start transition"
                                    >
                                        <div class="space-y-2">
                                            <div class="flex items-start justify-between gap-2">
                                                <div>
                                                    <h4 class="font-display font-bold text-sm text-amber-200">
                                                        {{ localizeItemName(item) }}
                                                    </h4>
                                                    <p
                                                        v-if="item.name_fa && localizeItemName(item) !== item.name"
                                                        dir="ltr"
                                                        class="text-[11px] font-mono text-slate-500 inline-block"
                                                    >
                                                        {{ item.name }}
                                                    </p>
                                                </div>
                                                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 shrink-0">
                                                    {{ localizeItemType(item.type) }}
                                                </span>
                                            </div>

                                            <div class="flex flex-wrap items-center gap-1.5">
                                                <span
                                                    v-if="item.magic_bonus"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums"
                                                >
                                                    {{ t('armory.magicTag', { bonus: item.magic_bonus }) }}
                                                </span>

                                                <span
                                                    v-if="item.damage_dice"
                                                    class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300 font-medium"
                                                >
                                                    <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                                        {{ item.damage_dice }}
                                                    </span>
                                                    <span v-if="item.damage_type">{{ localizeDamageType(item.damage_type) }}</span>
                                                </span>

                                                <span
                                                    v-if="item.ac_bonus"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/25 text-sky-300 inline-block tabular-nums"
                                                >
                                                    {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                                                </span>

                                                <span
                                                    v-if="item.attack_stat && item.attack_stat !== 'none'"
                                                    class="text-[11px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-amber-300"
                                                >
                                                    {{ localizeAttackStat(item.attack_stat) }}
                                                </span>
                                            </div>

                                            <p v-if="localizeItemDesc(item)" class="text-xs text-slate-400 leading-relaxed">
                                                {{ localizeItemDesc(item) }}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            @click="selectCatalogItem(item, 'homebrew')"
                                            class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('equipment.addToSheetBtn') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </template>
                        </div>

                        <!-- Tab 3: Custom Quick Entry -->
                        <div v-else class="space-y-4 text-start">
                            <div
                                v-if="customError"
                                class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs"
                            >
                                {{ customError }}
                            </div>

                            <div class="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.nameEn') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.name"
                                        type="text"
                                        dir="auto"
                                        :placeholder="t('armory.nameEnPlaceholder')"
                                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.nameFa') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.name_fa"
                                        type="text"
                                        dir="auto"
                                        :placeholder="t('armory.nameFaPlaceholder')"
                                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                                    />
                                </div>
                            </div>

                            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.typeLabel') }}
                                    </label>
                                    <select v-model="customForm.type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="type in ITEM_TYPES" :key="type" :value="type">
                                            {{ localizeItemType(type) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.attackStatLabel') }}
                                    </label>
                                    <select v-model="customForm.attack_stat" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="stat in ATTACK_STATS" :key="stat" :value="stat">
                                            {{ localizeAttackStat(stat) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.magicBonusLabel') }}
                                    </label>
                                    <input
                                        v-model.number="customForm.magic_bonus"
                                        type="number"
                                        dir="ltr"
                                        min="-5"
                                        max="10"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.acBonusLabel') }}
                                    </label>
                                    <input
                                        v-model.number="customForm.ac_bonus"
                                        type="number"
                                        dir="ltr"
                                        min="-5"
                                        max="15"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                    />
                                </div>
                            </div>

                            <div class="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.damageDiceLabel') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.damage_dice"
                                        type="text"
                                        dir="ltr"
                                        :placeholder="t('armory.damageDicePlaceholder')"
                                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-mono text-start"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.damageTypeLabel') }}
                                    </label>
                                    <select v-model="customForm.damage_type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option value="">{{ t('armory.damageTypeNone') }}</option>
                                        <option v-for="dtype in DAMAGE_TYPES" :key="dtype" :value="dtype">
                                            {{ localizeDamageType(dtype) }}
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                    {{ t('armory.propertiesLabel') }}
                                </label>
                                <div class="flex flex-wrap gap-1.5">
                                    <button
                                        v-for="prop in COMMON_PROPERTIES"
                                        :key="prop"
                                        type="button"
                                        @click="toggleCustomProperty(prop)"
                                        class="px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer"
                                        :class="
                                            customForm.properties.includes(prop)
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ localizeProperty(prop) }}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.descEnLabel') }}
                                </label>
                                <textarea
                                    v-model="customForm.description"
                                    dir="auto"
                                    rows="2"
                                    :placeholder="t('armory.descEnPlaceholder')"
                                    class="fantasy-input w-full p-3 rounded-xl text-xs leading-relaxed"
                                ></textarea>
                            </div>

                            <div class="flex justify-end pt-2 border-t border-slate-800/80">
                                <button
                                    type="button"
                                    @click="submitCustomItem"
                                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-4 h-4" />
                                    <span>{{ t('equipment.customAddBtn') }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { SRD_ITEMS } from '../data/srdItems';
import { ITEM_TYPES, ATTACK_STATS, DAMAGE_TYPES, COMMON_PROPERTIES } from '../utils/combatCalc';

const {
    t,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeAttackStat,
    localizeDamageType,
    localizeProperty,
    translateApiMessage,
} = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    campaignId: {
        type: [Number, String, null],
        default: null,
    },
});

const emit = defineEmits(['close', 'add']);

const activeTab = ref('srd');
const srdSearch = ref('');
const srdCategory = ref('all');

const homebrewItems = ref([]);
const homebrewSearch = ref('');
const loadingHomebrew = ref(false);
const homebrewError = ref('');

const customError = ref('');
const customForm = reactive({
    name: '',
    name_fa: '',
    type: 'weapon',
    attack_stat: 'str',
    damage_dice: '',
    damage_type: '',
    magic_bonus: 0,
    ac_bonus: 0,
    properties: [],
    description: '',
});

const pickerTabs = computed(() => [
    { key: 'srd', label: t('equipment.tabSrd'), icon: 'sword' },
    { key: 'homebrew', label: t('equipment.tabHomebrew'), icon: 'flame' },
    { key: 'custom', label: t('equipment.tabCustom'), icon: 'plus' },
]);

const srdCategories = computed(() => [
    { key: 'all', label: t('equipment.filterAll') },
    { key: 'weapon', label: t('equipment.filterWeapons') },
    { key: 'armor', label: t('equipment.filterArmor') },
    { key: 'consumable', label: t('equipment.filterConsumables') },
]);

const matchesQuery = (item, q) => {
    if (!q) return true;
    const text = [
        item.name,
        item.name_fa,
        item.description,
        item.description_fa,
        item.damage_type,
        localizeDamageType(item.damage_type),
    ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
    return text.includes(q);
};

const filteredSrdItems = computed(() => {
    const q = srdSearch.value.toLowerCase();
    return SRD_ITEMS.filter((item) => {
        if (srdCategory.value !== 'all' && item.type !== srdCategory.value) return false;
        return matchesQuery(item, q);
    });
});

const filteredHomebrewItems = computed(() => {
    const q = homebrewSearch.value.toLowerCase();
    return homebrewItems.value.filter((item) => matchesQuery(item, q));
});

const fetchHomebrewItems = async () => {
    if (!props.campaignId) {
        homebrewItems.value = [];
        return;
    }

    loadingHomebrew.value = true;
    homebrewError.value = '';
    try {
        const { data } = await api.get(`/campaigns/${props.campaignId}/items`);
        homebrewItems.value = Array.isArray(data) ? data : [];
    } catch (err) {
        homebrewError.value = translateApiMessage(
            err.response?.data?.message,
            'equipment.homebrewLoadError'
        );
    } finally {
        loadingHomebrew.value = false;
    }
};

watch(
    () => [props.open, props.campaignId],
    ([isOpen]) => {
        if (isOpen) {
            fetchHomebrewItems();
        }
    }
);

const selectCatalogItem = (item, source) => {
    emit('add', {
        source,
        source_id: item.id ?? null,
        name: item.name,
        name_fa: item.name_fa || null,
        type: item.type || 'weapon',
        damage_dice: item.damage_dice || null,
        damage_type: item.damage_type || null,
        attack_stat: item.attack_stat || 'none',
        magic_bonus: Number(item.magic_bonus) || 0,
        ac_bonus: Number(item.ac_bonus) || 0,
        properties: Array.isArray(item.properties) ? [...item.properties] : [],
        description: item.description || null,
        description_fa: item.description_fa || null,
    });
};

const toggleCustomProperty = (prop) => {
    const idx = customForm.properties.indexOf(prop);
    if (idx === -1) {
        customForm.properties.push(prop);
    } else {
        customForm.properties.splice(idx, 1);
    }
};

const submitCustomItem = () => {
    customError.value = '';
    if (!customForm.name.trim()) {
        customError.value = t('equipment.customNameRequired');
        return;
    }

    emit('add', {
        source: 'custom',
        source_id: null,
        name: customForm.name.trim(),
        name_fa: customForm.name_fa.trim() || null,
        type: customForm.type,
        damage_dice: customForm.damage_dice.trim() || null,
        damage_type: customForm.damage_type || null,
        attack_stat: customForm.attack_stat,
        magic_bonus: Number(customForm.magic_bonus) || 0,
        ac_bonus: Number(customForm.ac_bonus) || 0,
        properties: [...customForm.properties],
        description: customForm.description.trim() || null,
        description_fa: null,
    });

    customForm.name = '';
    customForm.name_fa = '';
    customForm.damage_dice = '';
    customForm.damage_type = '';
    customForm.magic_bonus = 0;
    customForm.ac_bonus = 0;
    customForm.properties = [];
    customForm.description = '';
};

const handleKeydown = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>
