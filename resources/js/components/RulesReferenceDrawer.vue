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
                class="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <aside
                    class="fantasy-card w-full max-w-xl h-full flex flex-col border-s border-amber-500/35 bg-slate-950/95 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-5 py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/75 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="scroll" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h3 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                    {{ t('rulesSystem.rulesDrawerTitle') }}
                                </h3>
                                <p class="text-[11px] text-slate-400 truncate">
                                    {{ t('rulesSystem.rulesDrawerSubtitle') }}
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

                    <!-- Search + Tabs -->
                    <div class="px-4 py-3 border-b border-slate-800/80 bg-slate-950/80 space-y-2.5 shrink-0 text-start">
                        <div class="relative">
                            <AppIcon
                                name="search"
                                icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                            />
                            <input
                                v-model.trim="searchQuery"
                                type="text"
                                :placeholder="t('rulesSystem.rulesSearchPlaceholder')"
                                class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs"
                            />
                        </div>

                        <div class="flex flex-wrap gap-1.5">
                            <button
                                v-for="tab in tabs"
                                :key="tab.key"
                                type="button"
                                @click="activeTab = tab.key"
                                class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer"
                                :class="
                                    activeTab === tab.key
                                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                                "
                            >
                                {{ tab.label }}
                            </button>
                        </div>
                    </div>

                    <!-- Body -->
                    <div class="p-4 sm:p-5 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- TAB 1: Combat Actions & Special Combat -->
                        <div v-if="activeTab === 'combat'" class="space-y-4">
                            <div class="space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('rulesSystem.standardActionsTitle') }}
                                </h4>
                                <div
                                    v-for="act in filteredActions"
                                    :key="act.id"
                                    class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <strong class="text-xs font-bold text-white">
                                            {{ isRtl ? act.name_fa : act.name }}
                                        </strong>
                                        <span dir="ltr" class="text-[10px] font-mono text-amber-300/85 inline-block">
                                            {{ t('classSystem.pageRefPrefix') }} {{ act.yadollah_page }}
                                        </span>
                                    </div>
                                    <p class="text-[11px] text-slate-300 leading-relaxed">
                                        {{ isRtl ? act.summary_fa : act.summary }}
                                    </p>
                                </div>
                            </div>

                            <div class="space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('rulesSystem.specialCombatTitle') }}
                                </h4>
                                <div
                                    v-for="rule in filteredSpecialRules"
                                    :key="rule.id"
                                    class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <strong class="text-xs font-bold text-white">
                                            {{ isRtl ? rule.name_fa : rule.name }}
                                        </strong>
                                        <span dir="ltr" class="text-[10px] font-mono text-amber-300/85 inline-block">
                                            {{ t('classSystem.pageRefPrefix') }} {{ rule.yadollah_page }}
                                        </span>
                                    </div>
                                    <p class="text-[11px] text-slate-300 leading-relaxed">
                                        {{ isRtl ? rule.summary_fa : rule.summary }}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <!-- TAB 2: Conditions & Exhaustion -->
                        <div v-else-if="activeTab === 'conditions'" class="space-y-4">
                            <div class="space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('rulesSystem.exhaustionTableTitle') }}
                                </h4>
                                <div class="rounded-xl bg-slate-900/75 border border-slate-800 divide-y divide-slate-800">
                                    <div
                                        v-for="ex in EXHAUSTION_LEVELS"
                                        :key="ex.level"
                                        class="px-3 py-2 flex items-center gap-3 text-xs"
                                    >
                                        <span dir="ltr" class="font-mono font-bold text-rose-300 w-8 shrink-0 inline-block">
                                            Lv. {{ ex.level }}
                                        </span>
                                        <span class="text-slate-200">{{ isRtl ? ex.effect_fa : ex.effect }}</span>
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('rulesSystem.conditionsListTitle') }}
                                </h4>
                                <div
                                    v-for="cond in filteredConditions"
                                    :key="cond.id"
                                    class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1.5"
                                >
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <div class="flex items-center gap-2">
                                            <strong class="text-xs font-bold text-white">
                                                {{ isRtl ? cond.name_fa : cond.name }}
                                            </strong>
                                            <span
                                                v-if="cond.breaks_concentration"
                                                class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-violet-500/20 border border-violet-400/40 text-violet-200"
                                            >
                                                {{ t('rulesSystem.breaksConcTag') }}
                                            </span>
                                        </div>
                                        <span dir="ltr" class="text-[10px] font-mono text-amber-300/85 inline-block">
                                            {{ t('classSystem.pageRefPrefix') }} {{ cond.yadollah_page }}
                                        </span>
                                    </div>
                                    <ul class="list-disc ps-4 space-y-0.5 text-[11px] text-slate-300">
                                        <li v-for="(ef, idx) in (isRtl ? cond.effects_fa : cond.effects)" :key="idx">
                                            {{ ef }}
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <!-- TAB 3: Cover, Spell Areas & Concentration Calculator -->
                        <div v-else-if="activeTab === 'cover'" class="space-y-4">
                            <!-- Concentration Save Quick Calculator -->
                            <div class="rounded-2xl bg-violet-500/10 border border-violet-400/40 p-3.5 space-y-2.5">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-violet-200">
                                    {{ t('rulesSystem.concCalcTitle') }}
                                </h4>
                                <div class="flex flex-wrap items-center gap-3">
                                    <div class="flex items-center gap-2">
                                        <label class="text-xs text-slate-300">{{ t('rulesSystem.concCalcDamageLabel') }}</label>
                                        <input
                                            v-model.number="calcDamage"
                                            type="number"
                                            dir="ltr"
                                            min="0"
                                            class="fantasy-input w-20 text-center py-1 rounded-lg text-xs font-mono font-bold"
                                        />
                                    </div>
                                    <label class="inline-flex items-center gap-1.5 text-xs text-slate-200 cursor-pointer">
                                        <input v-model="calcWarCaster" type="checkbox" class="rounded border-slate-600 bg-slate-900 text-violet-500" />
                                        <span>{{ t('rulesSystem.concCalcWarCaster') }}</span>
                                    </label>
                                    <span dir="ltr" class="ms-auto px-2.5 py-1 rounded-lg bg-slate-950 border border-violet-400/50 font-mono text-xs font-extrabold text-violet-200 inline-block">
                                        {{ t('rulesSystem.concCalcResult', { dc: concPreview.dc }) }}
                                    </span>
                                </div>
                            </div>

                            <div class="space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('rulesSystem.coverRulesTitle') }}
                                </h4>
                                <div
                                    v-for="cov in COVER_RULES"
                                    :key="cov.id"
                                    class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <strong class="text-xs font-bold text-white">
                                            {{ isRtl ? cov.name_fa : cov.name }}
                                        </strong>
                                        <span dir="ltr" class="text-[10px] font-mono text-amber-300/85 inline-block">
                                            {{ t('classSystem.pageRefPrefix') }} {{ cov.yadollah_page }}
                                        </span>
                                    </div>
                                    <p class="text-[11px] text-slate-300">{{ isRtl ? cov.summary_fa : cov.summary }}</p>
                                </div>
                            </div>

                            <div class="space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('rulesSystem.spellAreasTitle') }}
                                </h4>
                                <div
                                    v-for="shape in SPELL_AREA_SHAPES"
                                    :key="shape.id"
                                    class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1"
                                >
                                    <div class="flex items-center justify-between gap-2">
                                        <strong class="text-xs font-bold text-white">
                                            {{ isRtl ? shape.name_fa : shape.name }}
                                        </strong>
                                        <span dir="ltr" class="text-[10px] font-mono text-amber-300/85 inline-block">
                                            {{ t('classSystem.pageRefPrefix') }} {{ shape.yadollah_page }}
                                        </span>
                                    </div>
                                    <p class="text-[11px] text-slate-300">{{ isRtl ? shape.summary_fa : shape.summary }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- TAB 4: Resting -->
                        <div v-else class="space-y-3">
                            <div class="rounded-2xl bg-sky-500/10 border border-sky-500/35 p-4 space-y-1.5">
                                <div class="flex items-center justify-between gap-2">
                                    <strong class="text-sm font-bold text-sky-200">{{ t('rulesSystem.tabShortRest') }}</strong>
                                    <span dir="ltr" class="text-[10px] font-mono text-sky-300 inline-block">
                                        {{ t('classSystem.pageRefPrefix') }} {{ REST_RULES.short_rest.yadollah_page }}
                                    </span>
                                </div>
                                <p class="text-xs font-semibold text-white">
                                    {{ isRtl ? REST_RULES.short_rest.duration_fa : REST_RULES.short_rest.duration }}
                                </p>
                                <p class="text-xs text-slate-300 leading-relaxed">
                                    {{ isRtl ? REST_RULES.short_rest.summary_fa : REST_RULES.short_rest.summary }}
                                </p>
                            </div>

                            <div class="rounded-2xl bg-emerald-500/10 border border-emerald-500/35 p-4 space-y-1.5">
                                <div class="flex items-center justify-between gap-2">
                                    <strong class="text-sm font-bold text-emerald-200">{{ t('rulesSystem.tabLongRest') }}</strong>
                                    <span dir="ltr" class="text-[10px] font-mono text-emerald-300 inline-block">
                                        {{ t('classSystem.pageRefPrefix') }} {{ REST_RULES.long_rest.yadollah_page }}
                                    </span>
                                </div>
                                <p class="text-xs font-semibold text-white">
                                    {{ isRtl ? REST_RULES.long_rest.duration_fa : REST_RULES.long_rest.duration }}
                                </p>
                                <p class="text-xs text-slate-300 leading-relaxed">
                                    {{ isRtl ? REST_RULES.long_rest.summary_fa : REST_RULES.long_rest.summary }}
                                </p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    YADOLLAH_CONDITIONS,
    EXHAUSTION_LEVELS,
    COMBAT_ACTIONS,
    COVER_RULES,
    SPECIAL_COMBAT_RULES,
    SPELL_AREA_SHAPES,
    REST_RULES,
    calculateConcentrationSave,
} from '../data/yadollahRules';

const { isRtl, t } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
});

const emit = defineEmits(['close']);

const activeTab = ref('combat');
const searchQuery = ref('');
const calcDamage = ref(20);
const calcWarCaster = ref(false);

const tabs = computed(() => [
    { key: 'combat', label: t('rulesSystem.tabCombatActions') },
    { key: 'conditions', label: t('rulesSystem.tabConditionsExhaustion') },
    { key: 'cover', label: t('rulesSystem.tabCoverAreas') },
    { key: 'resting', label: t('rulesSystem.tabResting') },
]);

const matchesSearch = (obj) => {
    const q = searchQuery.value.toLowerCase();
    if (!q) return true;
    return JSON.stringify(obj).toLowerCase().includes(q);
};

const filteredActions = computed(() => COMBAT_ACTIONS.filter(matchesSearch));
const filteredSpecialRules = computed(() => SPECIAL_COMBAT_RULES.filter(matchesSearch));
const filteredConditions = computed(() => YADOLLAH_CONDITIONS.filter(matchesSearch));
const concPreview = computed(() =>
    calculateConcentrationSave(calcDamage.value, { hasWarCaster: calcWarCaster.value })
);

const onKeyDown = (e) => {
    if (props.open && e.key === 'Escape') emit('close');
};

onMounted(() => window.addEventListener('keydown', onKeyDown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown));
</script>
