<template>
    <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-3 text-start min-w-0">
        <!-- Header -->
        <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5 min-w-0">
                <AppIcon name="scroll" icon-class="w-3.5 h-3.5 shrink-0" />
                <span class="truncate">{{ t('sheet.featuresTraitsTitle') }}</span>
                <span
                    dir="ltr"
                    class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 inline-block shrink-0"
                >
                    {{ allFeatures.length }}
                </span>
            </h3>

            <button
                v-if="canEdit"
                type="button"
                @click="customFormOpen = !customFormOpen"
                class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 transition cursor-pointer shrink-0"
            >
                {{ customFormOpen ? t('common.cancel') : t('features.addCustomBtn') }}
            </button>
        </div>

        <!-- Inline Add Custom Feature Form -->
        <div
            v-if="customFormOpen && canEdit"
            class="rounded-xl bg-slate-900/85 border border-amber-500/35 p-3 space-y-2.5"
        >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                    v-model.trim="customDraft.name"
                    type="text"
                    dir="auto"
                    :placeholder="t('features.customNamePlaceholder')"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                />
                <select
                    v-model="customDraft.action_type"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                >
                    <option value="passive">{{ t('features.economy.passive') }}</option>
                    <option value="action">{{ t('features.economy.action') }}</option>
                    <option value="bonus">{{ t('features.economy.bonus') }}</option>
                    <option value="reaction">{{ t('features.economy.reaction') }}</option>
                    <option value="special">{{ t('features.economy.special') }}</option>
                </select>
            </div>

            <div class="grid grid-cols-3 gap-2">
                <input
                    v-model.trim="customDraft.dice"
                    type="text"
                    dir="ltr"
                    :placeholder="t('features.customDicePlaceholder')"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs font-mono"
                />
                <input
                    v-model.number="customDraft.dc"
                    type="number"
                    min="1"
                    max="30"
                    dir="ltr"
                    :placeholder="t('features.customDcPlaceholder')"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs font-mono"
                />
                <input
                    v-model.number="customDraft.max_uses"
                    type="number"
                    min="0"
                    max="99"
                    dir="ltr"
                    :placeholder="t('features.customMaxUsesPlaceholder')"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs font-mono"
                />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <select
                    v-model="customDraft.roll_kind"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                >
                    <option value="damage">{{ t('features.rollKindDamage') }}</option>
                    <option value="heal">{{ t('features.rollKindHeal') }}</option>
                    <option value="check">{{ t('features.rollKindCheck') }}</option>
                </select>
                <select
                    v-model="customDraft.resets_on"
                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                >
                    <option value="short_rest">{{ t('features.resetsShortRest') }}</option>
                    <option value="long_rest">{{ t('features.resetsLongRest') }}</option>
                    <option value="none">{{ t('features.resetsNone') }}</option>
                </select>
            </div>

            <textarea
                v-model.trim="customDraft.summary"
                rows="2"
                dir="auto"
                :placeholder="t('features.customSummaryPlaceholder')"
                class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs leading-relaxed"
            ></textarea>

            <div class="flex justify-end gap-2">
                <button
                    type="button"
                    :disabled="!customDraft.name"
                    @click="submitCustomFeature"
                    class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-40"
                >
                    {{ t('features.saveCustomBtn') }}
                </button>
            </div>
        </div>

        <!-- Search & Filter Pills -->
        <div class="space-y-2">
            <div class="relative">
                <AppIcon
                    name="search"
                    icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-2.5 pointer-events-none"
                />
                <input
                    v-model.trim="searchQuery"
                    type="text"
                    dir="auto"
                    :placeholder="t('features.searchPlaceholder')"
                    class="fantasy-input w-full ps-8 pe-3 py-1.5 rounded-xl text-xs"
                />
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
                <button
                    v-for="pill in sourcePills"
                    :key="pill.id"
                    type="button"
                    @click="activeSource = pill.id"
                    class="px-2 py-0.5 rounded-lg text-[10px] font-bold border transition cursor-pointer inline-flex items-center gap-1"
                    :class="
                        activeSource === pill.id
                            ? 'bg-amber-500/20 border-amber-400/70 text-amber-200'
                            : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                    "
                >
                    <span>{{ pill.label }}</span>
                    <span dir="ltr" class="font-mono text-[9px] opacity-80 inline-block">{{ pill.count }}</span>
                </button>

                <button
                    v-if="newFeatureCount > 0"
                    type="button"
                    @click="onlyNewFeatures = !onlyNewFeatures"
                    class="px-2 py-0.5 rounded-lg text-[10px] font-bold border transition cursor-pointer inline-flex items-center gap-1"
                    :class="
                        onlyNewFeatures
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                            : 'bg-slate-900/70 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15'
                    "
                >
                    <span dir="ltr" class="font-mono inline-block">{{ t('unlocks.newFilterPill', { count: newFeatureCount }) }}</span>
                </button>
                <button
                    v-if="newFeatureCount > 0 && canEdit"
                    type="button"
                    @click="$emit('clearUnlockCategory', 'features'); onlyNewFeatures = false"
                    class="px-1.5 py-0.5 rounded-lg text-[10px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                >
                    {{ t('unlocks.markAllSeenBtn') }}
                </button>
                <button
                    type="button"
                    @click="rollableOnly = !rollableOnly"
                    class="ms-auto px-2 py-0.5 rounded-lg text-[10px] font-bold border transition cursor-pointer inline-flex items-center gap-1"
                    :class="
                        rollableOnly
                            ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-200'
                            : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                    "
                >
                    <AppIcon name="d20" icon-class="w-3 h-3 shrink-0" />
                    <span>{{ t('features.rollableOnlyToggle') }}</span>
                </button>
            </div>
        </div>

        <!-- Feature Cards List -->
        <div v-if="filteredFeatures.length === 0" class="rounded-xl border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500 italic">
            {{ t('features.emptyFiltered') }}
        </div>

        <div v-else class="space-y-2 max-h-[34rem] overflow-y-auto pe-1">
            <div
                v-for="feat in filteredFeatures"
                :key="feat.id"
                class="rounded-xl border p-2.5 space-y-2 min-w-0 transition"
                :class="
                    feat.needs_subclass
                        ? 'bg-amber-500/10 border-amber-400/60'
                        : isFeatNew(feat)
                          ? 'bg-slate-900/75 border-emerald-400/55 shadow-[0_0_14px_-8px_rgba(52,211,153,0.6)]'
                          : 'bg-slate-900/70 border-slate-800/85 hover:border-slate-700'
                "
            >
                <!-- Band 1: Title, Source, Economy, Page -->
                <div class="flex items-start justify-between gap-2 min-w-0">
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span dir="ltr" class="text-xs font-bold text-white leading-snug inline-block">
                                {{ feat.name }}
                            </span>
                            <NewUnlockBadge
                                v-if="isFeatNew(feat)"
                                :dismissible="canEdit"
                                @dismiss="$emit('dismissUnlock', { category: 'feature', id: feat.id })"
                            />
                            <span
                                v-if="feat.asi_ability"
                                dir="ltr"
                                class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 inline-block"
                            >
                                +1 {{ String(feat.asi_ability).toUpperCase() }}
                            </span>
                        </div>
                        <p
                            v-if="isRtl && feat.name_fa"
                            class="text-[11px] text-slate-300 leading-snug mt-0.5 truncate"
                        >
                            {{ feat.name_fa }}
                        </p>
                    </div>

                    <div class="flex flex-wrap items-center justify-end gap-1 shrink-0 max-w-[52%]">
                        <span
                            class="text-[9px] font-bold px-1.5 py-0.5 rounded border whitespace-nowrap"
                            :class="sourceBadgeClass(feat.source)"
                        >
                            {{ isRtl ? (feat.source_label_fa || sourceLabel(feat.source)) : (feat.source_label || sourceLabel(feat.source)) }}
                        </span>
                        <span
                            class="text-[9px] font-bold px-1.5 py-0.5 rounded border whitespace-nowrap"
                            :class="economyBadgeClass(feat.action_type)"
                        >
                            {{ t('features.economy.' + (feat.action_type || 'passive')) }}
                        </span>
                        <span
                            v-if="feat.yadollah_page"
                            dir="ltr"
                            class="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-amber-300/85 inline-block whitespace-nowrap"
                        >
                            {{ t('classSystem.pageRefPrefix') }} {{ feat.yadollah_page }}
                        </span>
                        <button
                            v-if="feat.source === 'custom' && canEdit"
                            type="button"
                            @click="removeCustomFeature(feat.custom_uid)"
                            class="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                            :aria-label="t('common.delete')"
                        >
                            <AppIcon name="x" icon-class="w-3 h-3" />
                        </button>
                    </div>
                </div>

                <!-- Actionable Subclass Picker Card -->
                <div v-if="feat.needs_subclass" class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <p class="text-[11px] text-amber-100/90 leading-snug flex-1 min-w-0">
                        {{ isRtl ? feat.summary_fa : feat.summary }}
                    </p>
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('openClassManager')"
                        class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold transition cursor-pointer shrink-0"
                    >
                        {{ t('features.chooseSubclassBtn') }}
                    </button>
                </div>

                <!-- Band 2: Mechanics Strip (Formula / Uses / Roll / Heal) -->
                <div
                    v-if="!feat.needs_subclass && (feat.roll_config || feat.uses_max > 0)"
                    class="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-800/75"
                >
                    <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span
                            v-if="feat.roll_config?.mod_formula"
                            dir="ltr"
                            class="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-amber-200 inline-block"
                        >
                            {{ feat.roll_config.mod_formula }}
                        </span>

                        <span
                            v-if="feat.uses_max > 0"
                            dir="ltr"
                            class="font-mono text-[10px] font-bold px-2 py-0.5 rounded border inline-flex items-center gap-1"
                            :class="
                                feat.uses_remaining === 0
                                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                                    : 'bg-sky-500/15 border-sky-500/35 text-sky-200'
                            "
                        >
                            {{ feat.uses_remaining }} / {{ feat.uses_max }}
                        </span>
                    </div>

                    <div v-if="feat.roll_config" class="flex items-center gap-1.5 shrink-0">
                        <button
                            v-if="canEdit && (feat.roll_config.kind === 'heal' || feat.roll_config.kind === 'pool_heal')"
                            type="button"
                            :disabled="isActionDepleted(feat)"
                            @click="$emit('rollFeature', { feature: feat, applySelfHeal: true })"
                            class="px-2 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/35 text-[10px] font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {{ t('features.applyHealBtn') }}
                        </button>

                        <button
                            v-if="canRollButton(feat)"
                            type="button"
                            :disabled="isActionDepleted(feat)"
                            @click="$emit('rollFeature', { feature: feat, applySelfHeal: false })"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-[10px] font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <AppIcon name="d20" icon-class="w-3 h-3 shrink-0" />
                            <span>{{ rollButtonLabel(feat) }}</span>
                        </button>
                    </div>
                </div>

                <!-- Collapsible Details Summary -->
                <div v-if="!feat.needs_subclass && (feat.summary || feat.summary_fa)" class="pt-0.5">
                    <button
                        type="button"
                        @click="toggleExpand(feat.id)"
                        class="text-[10px] font-semibold text-slate-400 hover:text-amber-300 transition cursor-pointer"
                    >
                        {{ expandedIds[feat.id] ? t('features.hideDetailsBtn') : t('features.showDetailsBtn') }}
                    </button>
                    <p
                        v-if="expandedIds[feat.id]"
                        class="mt-1.5 text-[11px] text-slate-300 leading-relaxed"
                    >
                        {{ isRtl ? (feat.summary_fa || feat.summary) : (feat.summary || feat.summary_fa) }}
                    </p>
                </div>
            </div>
        </div>

        <!-- Collapsible Legacy / Free-form Notes (ZERO data loss for existing sheets) -->
        <div class="pt-2 border-t border-slate-800/80">
            <button
                type="button"
                @click="legacyNotesOpen = !legacyNotesOpen"
                class="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 text-[11px] font-semibold text-slate-300 transition cursor-pointer"
            >
                <span class="flex items-center gap-1.5 min-w-0">
                    <span>{{ t('features.legacyNotesTitle') }}</span>
                    <span
                        v-if="hasLegacyNotes"
                        class="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"
                    ></span>
                </span>
                <span class="text-[10px] text-slate-500">
                    {{ legacyNotesOpen ? '−' : '+' }}
                </span>
            </button>

            <div v-if="legacyNotesOpen" class="mt-2">
                <textarea
                    v-model="data.features_traits"
                    :disabled="!canEdit"
                    dir="auto"
                    rows="5"
                    :placeholder="t('sheet.featuresTraitsPlaceholder')"
                    class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                ></textarea>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import { getCharacterFeatures } from '../utils/featureResolver';
import { computeDerivedClassStats } from '../utils/classUtils';
import { isFeatureNew } from '../utils/newUnlocks';

const { isRtl, t } = useI18n();

const props = defineProps({
    data: { type: Object, required: true },
    level: { type: Number, default: 1 },
    race: { type: String, default: '' },
    canEdit: { type: Boolean, default: false },
    sheetProxy: { type: Object, default: null },
});

const emit = defineEmits(['rollFeature', 'openClassManager', 'dismissUnlock', 'clearUnlockCategory']);

const searchQuery = ref('');
const activeSource = ref('all');
const rollableOnly = ref(false);
const onlyNewFeatures = ref(false);
const expandedIds = reactive({});
const legacyNotesOpen = ref(false);
const customFormOpen = ref(false);

const customDraft = reactive({
    name: '',
    action_type: 'action',
    roll_kind: 'damage',
    dice: '',
    dc: null,
    max_uses: null,
    resets_on: 'long_rest',
    summary: '',
});

const hasLegacyNotes = computed(() => Boolean(String(props.data?.features_traits || '').trim()));

const allFeatures = computed(() => {
    const sheetShim = {
        level: props.level,
        race: props.race,
        data: props.data,
    };
    const derived = computeDerivedClassStats(sheetShim);
    return getCharacterFeatures(sheetShim, derived);
});

const SOURCE_ORDER = ['class', 'subclass', 'race', 'feat', 'background', 'custom'];

const sourceLabel = (src) => t('features.sources.' + src);

const sourcePills = computed(() => {
    const counts = {};
    for (const f of allFeatures.value) {
        counts[f.source] = (counts[f.source] || 0) + 1;
    }
    const pills = [{ id: 'all', label: t('features.sources.all'), count: allFeatures.value.length }];
    for (const src of SOURCE_ORDER) {
        if (counts[src] > 0) {
            pills.push({ id: src, label: sourceLabel(src), count: counts[src] });
        }
    }
    return pills;
});

const isFeatNew = (feat) => {
    const target = props.sheetProxy || { level: props.level, race: props.race, data: props.data };
    return isFeatureNew(target, feat);
};

const newFeatureCount = computed(() => allFeatures.value.filter((f) => isFeatNew(f)).length);

const filteredFeatures = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return allFeatures.value.filter((f) => {
        if (onlyNewFeatures.value && !isFeatNew(f)) return false;
        if (activeSource.value !== 'all' && f.source !== activeSource.value) return false;
        if (rollableOnly.value && !f.roll_config && !f.needs_subclass) return false;
        if (!q) return true;
        return (
            String(f.name || '').toLowerCase().includes(q) ||
            String(f.name_fa || '').toLowerCase().includes(q) ||
            String(f.summary || '').toLowerCase().includes(q) ||
            String(f.summary_fa || '').toLowerCase().includes(q) ||
            String(f.source_label || '').toLowerCase().includes(q)
        );
    });
});

const toggleExpand = (id) => {
    expandedIds[id] = !expandedIds[id];
    if (expandedIds[id] && props.canEdit) {
        const feat = allFeatures.value.find((f) => f.id === id);
        if (feat && isFeatNew(feat)) {
            emit('dismissUnlock', { category: 'feature', id: feat.id });
        }
    }
};

const isActionDepleted = (feat) => {
    const cost = Number(feat.roll_config?.resource_cost) || 0;
    if (cost <= 0 || feat.uses_max === null || feat.uses_max <= 0) return false;
    return Number(feat.uses_remaining) < cost;
};

const canRollButton = (feat) => {
    const kind = feat.roll_config?.kind;
    return kind && kind !== 'save_dc' && kind !== 'info_value';
};

const rollButtonLabel = (feat) => {
    const kind = feat.roll_config?.kind;
    if (kind === 'use' || kind === 'use_save') return t('features.useBtn');
    return t('features.rollBtn');
};

const sourceBadgeClass = (src) => {
    if (src === 'class') return 'bg-sky-500/15 border-sky-500/35 text-sky-200';
    if (src === 'subclass') return 'bg-indigo-500/15 border-indigo-500/35 text-indigo-200';
    if (src === 'race') return 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200';
    if (src === 'feat') return 'bg-amber-500/15 border-amber-500/35 text-amber-200';
    if (src === 'background') return 'bg-violet-500/15 border-violet-500/35 text-violet-200';
    return 'bg-slate-800 border-slate-700 text-slate-200';
};

const economyBadgeClass = (eco) => {
    if (eco === 'action') return 'bg-rose-500/15 border-rose-500/35 text-rose-200';
    if (eco === 'bonus') return 'bg-amber-500/15 border-amber-500/35 text-amber-200';
    if (eco === 'reaction') return 'bg-cyan-500/15 border-cyan-500/35 text-cyan-200';
    if (eco === 'aura') return 'bg-violet-500/15 border-violet-500/35 text-violet-200';
    if (eco === 'special') return 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200';
    return 'bg-slate-950/70 border-slate-800 text-slate-400';
};

const submitCustomFeature = () => {
    if (!customDraft.name) return;
    if (!Array.isArray(props.data.custom_features)) {
        props.data.custom_features = [];
    }
    const uid = `cf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    props.data.custom_features.push({
        uid,
        name: customDraft.name,
        action_type: customDraft.action_type,
        roll_kind: customDraft.roll_kind,
        dice: customDraft.dice || '',
        dc: customDraft.dc ? Number(customDraft.dc) : null,
        max_uses: customDraft.max_uses ? Number(customDraft.max_uses) : null,
        resets_on: customDraft.resets_on,
        summary: customDraft.summary || '',
    });
    customDraft.name = '';
    customDraft.dice = '';
    customDraft.dc = null;
    customDraft.max_uses = null;
    customDraft.summary = '';
    customFormOpen.value = false;
};

const removeCustomFeature = (uid) => {
    if (!Array.isArray(props.data.custom_features)) return;
    props.data.custom_features = props.data.custom_features.filter((c) => c.uid !== uid);
};
</script>
