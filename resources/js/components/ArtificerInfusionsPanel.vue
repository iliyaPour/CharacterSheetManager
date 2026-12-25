<template>
    <section class="rounded-2xl bg-slate-950/60 border border-sky-500/30 p-3.5 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-xs font-bold uppercase tracking-widest text-sky-300 flex items-center gap-1.5">
                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-sky-400" />
                    <span>{{ t('featsSystem.infusionsTitle') }}</span>
                </h3>
                <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 inline-block">
                    {{ t('featsSystem.infusionsKnownBadge', { used: (infusions || []).length, max: maxKnown }) }}
                </span>
                <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block">
                    {{ t('featsSystem.infusionsActiveBadge', { used: activeCount, max: maxActive }) }}
                </span>
                <NewUnlockBadge
                    v-if="newInfusionTierCount > 0"
                    :count="newInfusionTierCount"
                    :pulse="true"
                />
            </div>

            <button
                v-if="canEdit"
                type="button"
                @click="pickerOpen = true"
                class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500 text-sky-300 hover:text-slate-950 border border-sky-500/35 transition cursor-pointer"
            >
                {{ t('featsSystem.addInfusionBtn') }}
            </button>
        </div>

        <div v-if="(infusions || []).length > 0" class="space-y-2">
            <div
                v-for="item in infusions"
                :key="item.uid"
                class="rounded-xl border p-3 space-y-2 transition"
                :class="
                    item.active
                        ? 'bg-sky-500/[0.08] border-sky-400/45'
                        : 'bg-slate-900/70 border-slate-800'
                "
            >
                <div class="flex flex-wrap items-start justify-between gap-2">
                    <div class="min-w-0 space-y-0.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <strong dir="ltr" class="text-xs font-bold text-white inline-block">{{ item.name }}</strong>
                            <span v-if="isRtl && infusionNameFa(item)" class="text-[11px] text-slate-300">
                                · {{ infusionNameFa(item) }}
                            </span>
                            <span
                                v-if="item.replicated_item"
                                class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 font-semibold"
                            >
                                {{ formatReplicateLabel(item.replicated_item, item.replicated_item_fa) }}
                            </span>
                            <span
                                v-if="item.requires_attunement"
                                class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-300 font-semibold"
                            >
                                {{ t('featsSystem.attunementBadge') }}
                            </span>
                            <span dir="ltr" class="text-[9px] font-mono text-slate-400 inline-block">
                                {{ t('classSystem.pageRefPrefix') }} {{ item.yadollah_page }}
                            </span>
                        </div>
                        <p class="text-[11px] text-slate-400 leading-relaxed">
                            {{ isRtl && item.summary_fa ? item.summary_fa : item.summary }}
                        </p>
                    </div>

                    <div class="flex items-center gap-1.5 shrink-0">
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="toggleActive(item)"
                            class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                            :class="
                                item.active
                                    ? 'bg-sky-400 border-sky-300 text-slate-950'
                                    : 'bg-slate-950 border-slate-700 text-slate-400 hover:border-sky-400/60 hover:text-sky-200'
                            "
                        >
                            {{ item.active ? t('featsSystem.infusionActiveToggle') : t('featsSystem.infusionKnownOnlyTag') }}
                        </button>
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('remove', item.uid)"
                            class="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition cursor-pointer"
                            :aria-label="t('common.delete')"
                        >
                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <div class="flex items-center gap-2">
                    <span class="text-[10px] font-semibold text-slate-400 shrink-0">
                        {{ t('featsSystem.targetItemLabel') }}:
                    </span>
                    <input
                        :value="item.target_item || ''"
                        :disabled="!canEdit"
                        @input="$emit('updateTarget', { uid: item.uid, targetItem: $event.target.value })"
                        type="text"
                        dir="auto"
                        :placeholder="t('featsSystem.targetItemPlaceholder')"
                        class="fantasy-input flex-1 px-2.5 py-1 rounded-lg text-[11px]"
                    />
                </div>
            </div>
        </div>

        <!-- Infusion Picker Modal -->
        <Teleport to="body">
            <div
                v-if="pickerOpen"
                class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="pickerOpen = false"
            >
                <div
                    class="fantasy-card w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-sky-500/40 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <h3 class="font-display text-sm sm:text-lg font-bold text-sky-300">
                            {{ t('featsSystem.infusionsTitle') }}
                        </h3>
                        <button
                            type="button"
                            @click="pickerOpen = false"
                            class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-3 text-start">
                        <div class="flex flex-wrap items-center gap-2">
                            <input
                                v-model.trim="searchQuery"
                                type="text"
                                :placeholder="t('featsSystem.infusionSearchPlaceholder')"
                                class="fantasy-input flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm"
                            />
                            <button
                                v-if="newInfusionTierCount > 0"
                                type="button"
                                @click="onlyNew = !onlyNew"
                                class="px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0"
                                :class="
                                    onlyNew
                                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                        : 'bg-slate-900 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15'
                                "
                            >
                                <span dir="ltr" class="font-mono inline-block">{{ t('unlocks.newOnlyBtn', { count: newInfusionTierCount }) }}</span>
                            </button>
                            <button
                                v-if="newInfusionTierCount > 0 && canEdit"
                                type="button"
                                @click="$emit('clearUnlockCategory', 'infusions'); onlyNew = false"
                                class="px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer shrink-0"
                            >
                                {{ t('unlocks.markAllSeenBtn') }}
                            </button>
                        </div>

                        <div class="space-y-2.5">
                            <div
                                v-for="entry in filteredInfusions"
                                :key="entry.inf.id"
                                class="rounded-2xl bg-slate-950/75 border p-3.5 space-y-2.5"
                                :class="
                                    isInfNew(entry.inf)
                                        ? 'border-emerald-400/55 shadow-[0_0_16px_-10px_rgba(52,211,153,0.6)]'
                                        : entry.prereq.eligible
                                          ? 'border-slate-800'
                                          : 'border-amber-500/30 opacity-75'
                                "
                            >
                                <div class="flex flex-wrap items-start justify-between gap-2">
                                    <div class="min-w-0 space-y-1">
                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <strong dir="ltr" class="text-sm text-white inline-block">{{ entry.inf.name }}</strong>
                                            <span v-if="isRtl && entry.inf.name_fa" class="text-xs text-slate-300">
                                                · {{ entry.inf.name_fa }}
                                            </span>
                                            <NewUnlockBadge v-if="isInfNew(entry.inf)" />
                                            <span
                                                v-if="entry.inf.requires_attunement"
                                                class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-300 font-semibold"
                                            >
                                                {{ t('featsSystem.attunementBadge') }}
                                            </span>
                                            <span
                                                v-if="!entry.prereq.eligible"
                                                class="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-200 font-semibold"
                                            >
                                                {{ (isRtl ? entry.prereq.reason_fa : entry.prereq.reason) || t('featsSystem.infusionMinLevelBadge', { level: entry.prereq.minLevel }) }}
                                            </span>
                                            <span dir="ltr" class="text-[10px] font-mono text-slate-400 inline-block">
                                                {{ t('classSystem.pageRefPrefix') }} {{ entry.inf.yadollah_page }}
                                            </span>
                                        </div>
                                        <p class="text-[11px] text-slate-400">
                                            {{ isRtl ? entry.inf.item_requirement_fa : entry.inf.item_requirement }}
                                        </p>
                                        <p class="text-xs text-slate-300">
                                            {{ isRtl && entry.inf.summary_fa ? entry.inf.summary_fa : entry.inf.summary }}
                                        </p>
                                    </div>

                                    <button
                                        v-if="entry.inf.id !== 'replicate-magic-item'"
                                        type="button"
                                        :disabled="!entry.prereq.eligible"
                                        @click="selectInfusion(entry.inf)"
                                        class="px-3.5 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/40 text-xs font-bold transition cursor-pointer disabled:opacity-40 shrink-0"
                                    >
                                        {{ t('featsSystem.addInfusionBtn') }}
                                    </button>
                                </div>

                                <!-- Nested Replicate Magic Item Picker -->
                                <div
                                    v-if="entry.inf.id === 'replicate-magic-item'"
                                    class="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row gap-2"
                                >
                                    <select
                                        v-model="selectedReplicateName"
                                        class="fantasy-input flex-1 px-3 py-2 rounded-xl text-xs"
                                    >
                                        <optgroup
                                            v-for="tier in availableReplicateTiers"
                                            :key="'rep-tier-' + tier.level"
                                            :label="t('featsSystem.replicatePickLabel', { level: tier.level })"
                                        >
                                            <option
                                                v-for="ri in tier.items"
                                                :key="ri.name"
                                                :value="ri.name"
                                            >
                                                {{ isReplicateTierNew(tier.level) ? '★ ' : '' }}{{ ri.name }}{{ isRtl && ri.name_fa ? ` — ${ri.name_fa}` : '' }}{{ ri.attunement ? ` (${t('featsSystem.attunementBadge')})` : '' }}
                                            </option>
                                        </optgroup>
                                    </select>
                                    <button
                                        type="button"
                                        :disabled="!entry.prereq.eligible || !selectedReplicateName"
                                        @click="selectInfusion(entry.inf, selectedReplicateItemObj)"
                                        class="px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500 text-sky-200 hover:text-slate-950 border border-sky-400/40 text-xs font-bold transition cursor-pointer disabled:opacity-40 shrink-0"
                                    >
                                        {{ t('featsSystem.addInfusionBtn') }}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, computed, inject } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import { isInfusionNew } from '../utils/newUnlocks';
import { findClassByIdOrName } from '../data/yadollahClasses';
import {
    ARTIFICER_INFUSIONS,
    REPLICATE_MAGIC_ITEMS,
    checkInfusionPrerequisite,
    searchInfusions,
} from '../data/yadollahFeats';

const { isRtl, t } = useI18n();
const toast = inject('toast', null);

const props = defineProps({
    artificerLevel: { type: Number, default: 2 },
    infusions: { type: Array, default: () => [] },
    canEdit: { type: Boolean, default: false },
    sheetProxy: { type: Object, default: null },
});

const emit = defineEmits(['add', 'remove', 'toggleActive', 'updateTarget', 'clearUnlockCategory']);

const pickerOpen = ref(false);
const searchQuery = ref('');
const onlyNew = ref(false);
const selectedReplicateName = ref('Bag of Holding');

const artificerCls = findClassByIdOrName('artificer');
const maxKnown = computed(() => {
    const idx = Math.max(0, Math.min(19, (Number(props.artificerLevel) || 2) - 1));
    return Number(artificerCls?.class_resources?.infusions_known?.[idx] ?? 4);
});
const maxActive = computed(() => {
    const idx = Math.max(0, Math.min(19, (Number(props.artificerLevel) || 2) - 1));
    return Number(artificerCls?.class_resources?.infused_items?.[idx] ?? 2);
});
const activeCount = computed(() => (Array.isArray(props.infusions) ? props.infusions : []).filter((i) => i.active).length);

const availableReplicateTiers = computed(() =>
    ['2', '6', '10', '14']
        .filter((lvl) => Number(props.artificerLevel) >= Number(lvl))
        .map((lvl) => ({
            level: Number(lvl),
            items: REPLICATE_MAGIC_ITEMS[lvl] || [],
        }))
);

const selectedReplicateItemObj = computed(() => {
    for (const tier of availableReplicateTiers.value) {
        const found = tier.items.find((i) => i.name === selectedReplicateName.value);
        if (found) return found;
    }
    return null;
});

const isInfNew = (inf) => (props.sheetProxy ? isInfusionNew(props.sheetProxy, inf) : false);

const isReplicateTierNew = (tierLevel) =>
    props.sheetProxy ? isInfusionNew(props.sheetProxy, { min_level: tierLevel }) : false;

const newInfusionTierCount = computed(() => {
    if (!props.sheetProxy) return 0;
    const newTiers = props.sheetProxy?.data?.level_up_highlights?.new_infusion_tiers || [];
    if (!Array.isArray(newTiers) || newTiers.length === 0) return 0;
    let count = ARTIFICER_INFUSIONS.filter((inf) => isInfNew(inf)).length;
    for (const tier of newTiers) {
        count += (REPLICATE_MAGIC_ITEMS[String(tier)] || []).length;
    }
    return count;
});

const infusionNameFa = (item) => {
    if (!item) return '';
    if (item.name_fa) return item.name_fa;
    const found = ARTIFICER_INFUSIONS.find(
        (i) => i.id === item.id || String(i.name).toLowerCase() === String(item.name || '').toLowerCase()
    );
    return found?.name_fa || '';
};

const ALL_REPLICATE_ITEMS = Object.values(REPLICATE_MAGIC_ITEMS).flat();
const formatReplicateLabel = (name, explicitFa = null) => {
    if (!isRtl.value) return name;
    const fa =
        explicitFa ||
        ALL_REPLICATE_ITEMS.find((i) => String(i.name).toLowerCase() === String(name || '').toLowerCase())?.name_fa ||
        '';
    return fa ? `${name} · ${fa}` : name;
};

const filteredInfusions = computed(() => {
    const baseList = searchQuery.value
        ? searchInfusions(searchQuery.value, ARTIFICER_INFUSIONS)
        : ARTIFICER_INFUSIONS;

    return baseList
        .map((inf) => ({
            inf,
            prereq: checkInfusionPrerequisite(inf, props.artificerLevel),
        }))
        .filter(({ inf }) => {
            if (onlyNew.value && !isInfNew(inf) && !(inf.id === 'replicate-magic-item' && (props.sheetProxy?.data?.level_up_highlights?.new_infusion_tiers || []).length > 0)) {
                return false;
            }
            return true;
        });
});

const toggleActive = (item) => {
    if (!item.active && activeCount.value >= maxActive.value) {
        toast?.warning(t('featsSystem.activeCapWarning', { max: maxActive.value }));
        return;
    }
    emit('toggleActive', item.uid);
};

const selectInfusion = (inf, replicatedObj = null) => {
    emit('add', {
        id: inf.id,
        name: inf.name,
        name_fa: inf.name_fa || null,
        yadollah_page: inf.yadollah_page,
        requires_attunement: replicatedObj ? Boolean(replicatedObj.attunement) : Boolean(inf.requires_attunement),
        replicated_item: replicatedObj ? replicatedObj.name : null,
        replicated_item_fa: replicatedObj ? replicatedObj.name_fa || null : null,
        summary: inf.summary,
        summary_fa: inf.summary_fa || null,
    });
    pickerOpen.value = false;
};
</script>
