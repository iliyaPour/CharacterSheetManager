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
                class="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <div
                    class="fantasy-card w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/40 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="sparkles" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug truncate">
                                    {{ t('featsSystem.modalTitle') }}
                                </h3>
                                <p class="text-[11px] text-slate-400 leading-snug truncate">
                                    {{ t('featsSystem.modalSubtitle') }}
                                </p>
                            </div>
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

                    <!-- Filters -->
                    <div class="px-4 sm:px-6 py-3 border-b border-slate-800/80 bg-slate-950/75 space-y-2.5 shrink-0 text-start">
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2.5">
                            <div class="relative flex-1">
                                <AppIcon
                                    name="search"
                                    icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                />
                                <input
                                    v-model.trim="searchQuery"
                                    type="text"
                                    :placeholder="t('featsSystem.searchPlaceholder')"
                                    class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                />
                            </div>

                            <label class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 cursor-pointer shrink-0">
                                <input
                                    v-model="onlyEligible"
                                    type="checkbox"
                                    class="rounded border-slate-600 bg-slate-950 text-amber-500"
                                />
                                <span>{{ t('featsSystem.eligibleOnlyToggle') }}</span>
                            </label>

                            <label class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-amber-200 cursor-pointer shrink-0">
                                <input
                                    v-model="overridePrereqs"
                                    type="checkbox"
                                    class="rounded border-slate-600 bg-slate-950 text-amber-500"
                                />
                                <span>{{ t('featsSystem.homebrewOverrideLabel') }}</span>
                            </label>
                        </div>

                        <div class="flex flex-wrap items-center gap-1.5">
                            <button
                                v-if="newEligibleCount > 0"
                                type="button"
                                @click="onlyNew = !onlyNew"
                                class="px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer"
                                :class="
                                    onlyNew
                                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                        : 'bg-slate-900/70 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15'
                                "
                            >
                                <span dir="ltr" class="font-mono inline-block">{{ t('unlocks.newOnlyBtn', { count: newEligibleCount }) }}</span>
                            </button>
                            <button
                                v-if="newEligibleCount > 0"
                                type="button"
                                @click="$emit('clearUnlockCategory', 'feats'); onlyNew = false"
                                class="px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                            >
                                {{ t('unlocks.markAllSeenBtn') }}
                            </button>
                            <button
                                v-for="cat in FEAT_CATEGORIES"
                                :key="cat.id"
                                type="button"
                                @click="selectedCategory = cat.id"
                                class="px-3 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer"
                                :class="
                                    selectedCategory === cat.id
                                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                        : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                "
                            >
                                {{ isRtl ? cat.name_fa : cat.name }}
                            </button>
                        </div>
                    </div>

                    <!-- Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-3 text-start">
                        <div
                            v-if="filteredFeats.length === 0"
                            class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-xs text-slate-400"
                        >
                            {{ t('featsSystem.noMatches') }}
                        </div>

                        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div
                                v-for="entry in filteredFeats"
                                :key="entry.feat.id"
                                class="rounded-2xl bg-slate-950/75 border p-3.5 flex flex-col justify-between gap-3 transition"
                                :class="
                                    entry.prereq.eligible
                                        ? 'border-slate-800 hover:border-amber-500/45'
                                        : 'border-amber-500/30 bg-slate-950/55'
                                "
                            >
                                <div class="space-y-2">
                                    <div class="flex flex-wrap items-start justify-between gap-2">
                                        <div class="min-w-0">
                                            <h4 class="text-sm font-bold text-white leading-snug inline-flex flex-wrap items-center gap-1.5">
                                                <span dir="ltr" class="inline-block">{{ entry.feat.name }}</span>
                                                <NewUnlockBadge
                                                    v-if="isFeatNew(entry.feat)"
                                                    :label="t('unlocks.newlyUnlockedBadge')"
                                                    :dismissible="true"
                                                    @dismiss="$emit('dismissUnlock', { category: 'feat', id: entry.feat.id })"
                                                />
                                            </h4>
                                            <p
                                                v-if="isRtl && entry.feat.name_fa"
                                                class="text-[11px] text-slate-400 mt-0.5"
                                            >
                                                {{ entry.feat.name_fa }}
                                            </p>
                                        </div>

                                        <div class="flex items-center gap-1.5 shrink-0">
                                            <span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
                                                {{ entry.feat.source }}
                                            </span>
                                            <span
                                                dir="ltr"
                                                class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300/85 inline-block"
                                            >
                                                {{ t('classSystem.pageRefPrefix') }} {{ entry.feat.yadollah_page }}
                                            </span>
                                        </div>
                                    </div>

                                    <!-- Prerequisite Badge -->
                                    <div
                                        v-if="entry.feat.prerequisite_text"
                                        class="text-[11px] px-2 py-1 rounded-lg border"
                                        :class="
                                            entry.prereq.eligible
                                                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                                                : 'bg-amber-500/10 border-amber-500/35 text-amber-200'
                                        "
                                    >
                                        <span v-if="entry.prereq.eligible">
                                            {{ t('featsSystem.prereqLabel') }}:
                                            {{ isRtl ? entry.feat.prerequisite_text_fa : entry.feat.prerequisite_text }}
                                        </span>
                                        <span v-else>
                                            {{
                                                t('featsSystem.prereqUnmetBadge', {
                                                    reason: isRtl ? entry.prereq.reason_fa : entry.prereq.reason,
                                                })
                                            }}
                                        </span>
                                    </div>

                                    <p class="text-xs text-slate-300 leading-relaxed">
                                        {{ isRtl && entry.feat.summary_fa ? entry.feat.summary_fa : entry.feat.summary }}
                                    </p>

                                    <!-- Half-Feat +1 ASI Selector -->
                                    <div
                                        v-if="entry.feat.asi_options?.length"
                                        class="pt-2 border-t border-slate-800/80 space-y-1.5"
                                    >
                                        <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-300">
                                            {{ t('featsSystem.chooseAsiLabel') }}
                                        </span>
                                        <div class="flex flex-wrap gap-1.5">
                                            <button
                                                v-for="ab in entry.feat.asi_options"
                                                :key="entry.feat.id + '-asi-' + ab"
                                                type="button"
                                                @click="asiChoiceMap[entry.feat.id] = ab"
                                                class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                                                :class="
                                                    getSelectedAsi(entry.feat) === ab
                                                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400/50'
                                                "
                                            >
                                                {{ abilityDisplay(ab) }} +1
                                            </button>
                                        </div>
                                        <p v-if="statsLocked" class="text-[10px] text-amber-300/90">
                                            {{ t('featsSystem.statsLockedAsiHint') }}
                                        </p>
                                    </div>

                                    <!-- Optional Mechanical Hook Checkbox -->
                                    <label
                                        v-if="hookDescription(entry.feat)"
                                        class="flex items-center gap-2 pt-1 text-[11px] text-emerald-300 font-semibold cursor-pointer"
                                    >
                                        <input
                                            v-model="hookEnabledMap[entry.feat.id]"
                                            type="checkbox"
                                            class="rounded border-slate-600 bg-slate-900 text-emerald-500"
                                        />
                                        <span>
                                            {{ t('featsSystem.autoApplyHookLabel') }}
                                            {{ hookDescription(entry.feat) }}
                                        </span>
                                    </label>
                                </div>

                                <button
                                    type="button"
                                    :disabled="(!entry.prereq.eligible && !overridePrereqs) || alreadyOwned(entry.feat.id)"
                                    @click="pickFeat(entry.feat)"
                                    class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    {{ t('featsSystem.addToSheetBtn') }}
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
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import { isFeatNewlyEligible } from '../utils/newUnlocks';
import {
    FEAT_CATEGORIES,
    YADOLLAH_FEATS,
    checkFeatPrerequisite,
} from '../data/yadollahFeats';

const { isRtl, t, abilityDisplay } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
    featContext: { type: Object, default: () => ({}) },
    existingFeatIds: { type: Array, default: () => [] },
    totalLevel: { type: Number, default: 1 },
    statsLocked: { type: Boolean, default: false },
    sheetProxy: { type: Object, default: null },
});

const emit = defineEmits(['close', 'select', 'dismissUnlock', 'clearUnlockCategory']);

const searchQuery = ref('');
const selectedCategory = ref('all');
const onlyEligible = ref(false);
const onlyNew = ref(false);
const overridePrereqs = ref(false);
const asiChoiceMap = reactive({});
const hookEnabledMap = reactive({});

const HOOK_FEAT_IDS = ['alert', 'mobile', 'observant', 'tough', 'resilient', 'lucky'];

watch(
    () => props.open,
    (isOpen) => {
        if (!isOpen) return;
        searchQuery.value = '';
        selectedCategory.value = 'all';
        onlyEligible.value = false;
        onlyNew.value = false;
        overridePrereqs.value = false;
        for (const id of HOOK_FEAT_IDS) {
            if (hookEnabledMap[id] === undefined) hookEnabledMap[id] = true;
        }
    },
    { immediate: true }
);

const getSelectedAsi = (feat) => {
    if (!feat?.asi_options?.length) return null;
    return asiChoiceMap[feat.id] || feat.asi_options[0];
};

const hookDescription = (feat) => {
    if (!feat) return '';
    if (feat.id === 'alert') return t('featsSystem.hookAlert');
    if (feat.id === 'mobile') return t('featsSystem.hookMobile');
    if (feat.id === 'observant') return t('featsSystem.hookObservant');
    if (feat.id === 'tough') {
        return t('featsSystem.hookTough', {
            bonus: Math.max(1, Number(props.totalLevel) || 1) * 2,
        });
    }
    if (feat.id === 'resilient') {
        return t('featsSystem.hookResilient', {
            ability: abilityDisplay(getSelectedAsi(feat) || 'con'),
        });
    }
    if (feat.id === 'lucky') return t('featsSystem.hookLucky');
    return '';
};

const alreadyOwned = (featId) =>
    featId !== 'elemental-adept' && props.existingFeatIds.includes(featId);

const isFeatNew = (feat) => (props.sheetProxy ? isFeatNewlyEligible(props.sheetProxy, feat) : false);

const newEligibleCount = computed(() =>
    props.sheetProxy ? YADOLLAH_FEATS.filter((f) => isFeatNew(f)).length : 0
);

const filteredFeats = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return YADOLLAH_FEATS.map((feat) => ({
        feat,
        prereq: checkFeatPrerequisite(feat, props.featContext || {}),
    })).filter(({ feat, prereq }) => {
        if (onlyNew.value && !isFeatNew(feat)) return false;
        if (selectedCategory.value !== 'all' && feat.category !== selectedCategory.value) {
            return false;
        }
        if (onlyEligible.value && !prereq.eligible) {
            return false;
        }
        if (!q) return true;
        return (
            feat.name.toLowerCase().includes(q) ||
            (feat.name_fa && feat.name_fa.toLowerCase().includes(q)) ||
            feat.summary.toLowerCase().includes(q) ||
            (feat.summary_fa && feat.summary_fa.toLowerCase().includes(q)) ||
            String(feat.yadollah_page).includes(q)
        );
    });
});

const pickFeat = (feat) => {
    const asiAbility = getSelectedAsi(feat);
    const applyHook = HOOK_FEAT_IDS.includes(feat.id) ? Boolean(hookEnabledMap[feat.id]) : false;
    emit('select', {
        feat,
        asiAbility,
        applyHook,
    });
    emit('close');
};

const onKeyDown = (e) => {
    if (props.open && e.key === 'Escape') emit('close');
};

onMounted(() => window.addEventListener('keydown', onKeyDown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown));
</script>
