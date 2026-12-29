<template>
    <div class="space-y-5 text-start">
        <!-- Official Spellcasting Header Bar -->
        <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                <div>
                    <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                        <AppIcon name="sparkles" icon-class="w-4 h-4 text-amber-400" />
                        <span>{{ t('spells.sectionTitle') }}</span>
                    </h3>
                    <p class="text-[11px] text-slate-400 mt-0.5">
                        {{ t('spells.sectionSubtitle') }}
                    </p>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('syncSlotsFromClasses')"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-amber-300 transition cursor-pointer"
                    >
                        <AppIcon name="sparkles" icon-class="w-3.5 h-3.5" />
                        <span>{{ t('classSystem.syncSlotsBtn') }}</span>
                    </button>

                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('openSpellPicker')"
                        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                    >
                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                        <span>{{ t('spells.addSpellBtn') }}</span>
                    </button>
                </div>
            </div>

            <!-- 4 Spellcasting Header Fields -->
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                <!-- Spellcasting Class -->
                <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-1">
                    <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {{ t('spells.spellcastingClassLabel') }}
                    </label>
                    <input
                        v-model="data.spellbook.spellcasting_class"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        :placeholder="t('spells.spellcastingClassPlaceholder')"
                        class="fantasy-input w-full px-2.5 py-1 rounded-lg text-xs font-semibold"
                    />
                </div>

                <!-- Spellcasting Ability -->
                <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-1.5">
                    <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {{ t('spells.castingAbilityLabel') }}
                    </span>
                    <div dir="ltr" class="grid grid-cols-3 rounded-lg bg-slate-950 border border-slate-800 p-0.5 gap-0.5">
                        <button
                            v-for="ab in CASTING_ABILITIES"
                            :key="ab"
                            type="button"
                            :disabled="!canEdit"
                            @click="$emit('selectCastingAbility', ab)"
                            class="py-1 rounded-md text-[11px] font-mono font-bold uppercase transition cursor-pointer disabled:cursor-default"
                            :class="
                                spellStats.castingAbility === ab
                                    ? 'bg-amber-500 text-slate-950'
                                    : 'text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ ab }}
                        </button>
                    </div>
                </div>

                <!-- Spell Save DC -->
                <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3 flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-slate-300 leading-tight">
                        {{ t('spells.spellSaveDcLabel') }}
                    </span>
                    <strong
                        dir="ltr"
                        class="font-mono text-2xl font-extrabold text-amber-300 inline-block tabular-nums shrink-0"
                    >
                        {{ spellStats.spellSaveDc }}
                    </strong>
                </div>

                <!-- Spell Attack Bonus -->
                <button
                    type="button"
                    @click="$emit('rollSpellAttackBonus')"
                    class="rounded-xl bg-slate-900/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/60 p-3 flex items-center justify-between gap-2 transition cursor-pointer group text-start"
                    :title="t('spells.spellAttackTitle')"
                >
                    <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 group-hover:text-amber-200 leading-tight">
                        <AppIcon name="d20" icon-class="w-4 h-4 text-slate-400 group-hover:text-amber-300 shrink-0" />
                        <span>{{ t('spells.spellAttackLabel') }}</span>
                    </span>
                    <strong
                        dir="ltr"
                        class="font-mono text-2xl font-extrabold text-amber-300 inline-block tabular-nums shrink-0"
                    >
                        {{ spellStats.formattedSpellAttack }}
                    </strong>
                </button>
            </div>
        </section>

        <!-- Spell Slots Grid (Levels 1–9: Slots Total & Slots Expended) -->
        <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-200">
                        {{ t('spells.slotsTitle') }}
                    </h4>
                    <p class="text-[11px] text-slate-500 mt-0.5">{{ t('spells.slotsHint') }}</p>
                </div>

                <span
                    v-if="casterMeta?.isMulticlassCaster"
                    class="text-[11px] px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold"
                >
                    {{ t('classSystem.multiclassCasterBadge', { level: casterMeta.effectiveCasterLevel }) }}
                </span>
            </div>

            <!-- Dedicated Warlock Pact Magic Strip -->
            <div
                v-if="pactSlotState.max > 0"
                class="rounded-xl bg-violet-500/10 border border-violet-400/40 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3"
            >
                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-bold text-violet-200">
                            {{ t('classSystem.pactMagicTitle') }}
                        </span>
                        <span
                            dir="ltr"
                            class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/40 text-violet-200 inline-block"
                        >
                            {{ pactSlotState.max }} × L{{ pactSlotState.slot_level }}
                        </span>
                    </div>
                    <p class="text-[11px] text-violet-300/80 mt-0.5">
                        {{ t('classSystem.pactMagicSubtitle', { slotLevel: pactSlotState.slot_level }) }}
                    </p>
                </div>

                <div dir="ltr" class="flex items-center gap-1.5 shrink-0">
                    <button
                        v-for="pipIdx in pactSlotState.max"
                        :key="'pact-pip-' + pipIdx"
                        type="button"
                        :disabled="!canEdit"
                        @click="$emit('togglePactSlotPip', pipIdx)"
                        class="w-5 h-5 rounded-full border transition cursor-pointer disabled:cursor-default"
                        :class="
                            pipIdx <= Math.max(0, pactSlotState.max - pactSlotState.used)
                                ? 'bg-violet-400 border-violet-300 shadow-[0_0_10px_rgba(167,139,250,0.65)] hover:bg-violet-300'
                                : 'bg-slate-950 border-violet-800 hover:border-violet-400/60'
                        "
                        :aria-label="t('classSystem.pactSlotPipAria', { index: pipIdx })"
                    ></button>
                </div>
            </div>

            <div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
                <div
                    v-for="lvl in 9"
                    :key="'page3-slot-' + lvl"
                    class="rounded-xl border p-2.5 flex flex-col justify-between gap-2 transition"
                    :class="
                        getSlot(lvl).max > 0
                            ? 'bg-slate-900/75 border-amber-500/25'
                            : 'bg-slate-950/60 border-slate-800/70 opacity-75'
                    "
                >
                    <div class="flex items-center justify-between gap-1 text-[11px]">
                        <span class="font-bold text-slate-300">
                            {{ t('spells.slotLevelShort', { level: lvl }) }}
                        </span>
                        <select
                            v-if="canEdit"
                            :value="getSlot(lvl).max"
                            @change="$emit('setSlotMax', { level: lvl, max: Number($event.target.value) })"
                            :aria-label="t('spells.slotMaxAria', { level: lvl })"
                            :title="t('spells.slotsTotalLabel')"
                            dir="ltr"
                            class="bg-slate-950 border border-slate-800 rounded px-1 py-0.5 text-[10px] font-mono font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                        >
                            <option v-for="n in 5" :key="'m-' + (n - 1)" :value="n - 1">
                                {{ n - 1 }}
                            </option>
                        </select>
                        <span
                            v-else
                            dir="ltr"
                            class="font-mono text-[10px] font-bold text-slate-400 tabular-nums inline-block"
                        >
                            {{ Math.max(0, getSlot(lvl).max - getSlot(lvl).used) }}/{{ getSlot(lvl).max }}
                        </span>
                    </div>

                    <div
                        v-if="getSlot(lvl).max > 0"
                        dir="ltr"
                        class="flex items-center justify-center gap-1 min-h-[20px]"
                        :title="t('spells.slotsExpendedLabel')"
                    >
                        <button
                            v-for="pipIdx in getSlot(lvl).max"
                            :key="`p3-slot-${lvl}-pip-${pipIdx}`"
                            type="button"
                            :disabled="!canEdit"
                            @click="$emit('toggleSlotPip', { level: lvl, index: pipIdx })"
                            class="w-4 h-4 rounded-full border transition cursor-pointer disabled:cursor-default"
                            :class="
                                pipIdx <= getSlot(lvl).max - getSlot(lvl).used
                                    ? 'bg-amber-400 border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.55)] hover:bg-amber-300'
                                    : 'bg-slate-950 border-slate-700 hover:border-amber-500/50'
                            "
                            :aria-label="t('spells.slotPipAria', { level: lvl, index: pipIdx })"
                        ></button>
                    </div>
                    <div v-else class="text-center text-[11px] font-mono text-slate-600 min-h-[20px]">
                        —
                    </div>
                </div>
            </div>
        </section>

        <!-- Empty State -->
        <div
            v-if="sortedSpells.length === 0"
            class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-7 text-center text-xs text-slate-400"
        >
            {{ t('spells.emptySpellbook') }}
        </div>

        <!-- Active Concentration Banner -->
        <div
            v-if="data.spellbook?.active_concentration"
            class="rounded-2xl border border-sky-400/50 bg-sky-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5"
        >
            <div class="flex items-center gap-2 text-xs">
                <span class="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse shrink-0"></span>
                <span class="font-bold uppercase tracking-wider text-sky-300">
                    {{ t('spells.activeConcentrationTitle') }}:
                </span>
                <strong class="text-white text-sm">
                    {{ localizeItemName(data.spellbook.active_concentration) }}
                </strong>
            </div>
            <button
                v-if="canEdit"
                type="button"
                @click="$emit('dropConcentration')"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-400/50 text-[11px] font-semibold text-slate-300 hover:text-rose-200 transition cursor-pointer"
            >
                <AppIcon name="x" icon-class="w-3 h-3" />
                <span>{{ t('spells.dropConcentrationBtn') }}</span>
            </button>
        </div>

        <!-- Grouped Spells by Level with Quick Filter Bar -->
        <template v-if="sortedSpells.length > 0">
            <!-- Quick Filter Pill Bar -->
            <div class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3 space-y-2.5">
                <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                    <div class="relative flex-1">
                        <AppIcon
                            name="search"
                            icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                        />
                        <input
                            v-model.trim="spellSearch"
                            type="text"
                            :placeholder="t('spells.searchPlaceholder')"
                            class="fantasy-input w-full ps-8 pe-3 py-1.5 rounded-xl text-xs"
                        />
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        <button
                            v-for="tag in quickTagFilters"
                            :key="tag.key"
                            type="button"
                            @click="toggleTagFilter(tag.key)"
                            class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition cursor-pointer"
                            :class="
                                activeTagFilters.includes(tag.key)
                                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ tag.label }}
                        </button>
                    </div>
                </div>

                <div class="flex flex-wrap items-center gap-1.5">
                    <button
                        v-if="newBookSpellCount > 0"
                        type="button"
                        @click="onlyNewSpells = !onlyNewSpells"
                        class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                        :class="
                            onlyNewSpells
                                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                : 'bg-slate-900 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15'
                        "
                    >
                        <span dir="ltr" class="inline-block font-mono">{{ t('unlocks.newFilterPill', { count: newBookSpellCount }) }}</span>
                    </button>
                    <button
                        v-if="newBookSpellCount > 0 && canEdit"
                        type="button"
                        @click="$emit('clearUnlockCategory', 'spells'); onlyNewSpells = false"
                        class="px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                    >
                        {{ t('unlocks.clearNewBtn') }}
                    </button>
                    <button
                        type="button"
                        @click="selectedLevelFilter = 'all'"
                        class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                        :class="
                            selectedLevelFilter === 'all'
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        "
                    >
                        {{ t('spells.allLevelsFilter') }}
                    </button>
                    <button
                        v-for="lvl in ownedLevels"
                        :key="'filter-lvl-' + lvl"
                        type="button"
                        @click="selectedLevelFilter = lvl"
                        class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                        :class="
                            selectedLevelFilter === lvl
                                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        "
                    >
                        {{ lvl === 0 ? t('spells.cantripLabel') : `L${lvl}` }}
                    </button>
                </div>
            </div>

            <!-- Collapsible Level Sections -->
            <section
                v-for="group in groupedSpellSections"
                :key="'grp-lvl-' + group.level"
                class="space-y-2.5 border-s-4 ps-3"
                :class="levelAccentClass(group.level)"
            >
                <button
                    type="button"
                    @click="toggleGroupCollapse(group.level)"
                    class="w-full flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-800/80 text-start cursor-pointer group"
                >
                    <div class="flex flex-wrap items-center gap-2">
                        <h4 class="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 group-hover:text-amber-200">
                            {{ group.level === 0 ? t('spells.cantripsTitle') : t('spells.levelTag', { level: group.level }) }}
                        </h4>
                        <span
                            dir="ltr"
                            class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 inline-block tabular-nums"
                        >
                            {{ group.spells.length }}
                        </span>
                        <NewUnlockBadge
                            v-if="group.newCount > 0"
                            :count="group.newCount"
                        />
                        <span
                            v-if="group.slotBadge"
                            dir="ltr"
                            class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border inline-block tabular-nums"
                            :class="group.slotBadge.cls"
                        >
                            {{ group.slotBadge.text }}
                        </span>
                    </div>

                    <AppIcon
                        name="chevron-down"
                        icon-class="w-4 h-4 text-slate-400 transition-transform"
                        :class="collapsedLevels[group.level] ? '-rotate-90 rtl:rotate-90' : ''"
                    />
                </button>

                <div v-if="!collapsedLevels[group.level]" class="space-y-2.5">
                    <SpellCard
                        v-for="spell in group.spells"
                        :key="spell.uid"
                        :spell="spell"
                        :spell-stats="spellStats"
                        :slot-info="group.level === 0 ? null : getSlot(group.level)"
                        :slots-map="data.spellbook?.slots || null"
                        :pact-magic="pactSlotState"
                        :total-level="totalLevel"
                        :sheet-data="data"
                        :can-edit="canEdit"
                        :primary-action-locked="primaryActionLocked"
                        :is-active-concentration="isConcentratingOn(spell)"
                        :is-new="isBookSpellNew(spell)"
                        @cast="$emit('castSpell', $event)"
                        @remove="$emit('removeSpell', $event)"
                        @dismiss-new="$emit('dismissUnlock', { category: 'spell', id: $event })"
                    />
                </div>
            </section>
        </template>

        <!-- Legacy Spell Notes -->
        <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300">
                    {{ t('spells.legacyNotesTitle') }}
                </h4>
                <span class="text-[11px] text-slate-500">{{ t('sheet.spellsMagicHint') }}</span>
            </div>
            <textarea
                v-model="data.spells"
                :disabled="!canEdit"
                dir="auto"
                rows="5"
                :placeholder="t('sheet.spellsMagicPlaceholder')"
                class="fantasy-input w-full p-3.5 rounded-xl text-sm leading-relaxed font-mono"
            ></textarea>
        </section>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AppIcon from './AppIcon.vue';
import SpellCard from './SpellCard.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import { isSpellNew } from '../utils/newUnlocks';
import { CASTING_ABILITIES, resolveEffectivePactMagic } from '../utils/spellCalc';
import { calculateSpellSlots } from '../data/yadollahClasses';

const { t, localizeItemName } = useI18n();

const props = defineProps({
    data: {
        type: Object,
        required: true,
    },
    spellStats: {
        type: Object,
        required: true,
    },
    sortedSpells: {
        type: Array,
        default: () => [],
    },
    canEdit: {
        type: Boolean,
        default: false,
    },
    primaryActionLocked: {
        type: Boolean,
        default: false,
    },
    totalLevel: {
        type: Number,
        default: 1,
    },
    sheetProxy: {
        type: Object,
        default: null,
    },
});

defineEmits([
    'selectCastingAbility',
    'setSlotMax',
    'toggleSlotPip',
    'togglePactSlotPip',
    'autoFillSlots',
    'syncSlotsFromClasses',
    'openSpellPicker',
    'rollSpellAttackBonus',
    'castSpell',
    'removeSpell',
    'dropConcentration',
    'dismissUnlock',
    'clearUnlockCategory',
]);

const casterMeta = computed(() => {
    const classes = props.data.classes || [];
    if (classes.length === 0) return null;
    return calculateSpellSlots(classes);
});

const pactSlotState = computed(() =>
    resolveEffectivePactMagic(
        props.data.spellbook,
        props.data.classes,
        props.sheetProxy?.class || props.data.spellbook?.spellcasting_class || '',
        props.totalLevel
    )
);

const isConcentratingOn = (spell) => {
    const active = props.data.spellbook?.active_concentration;
    if (!active) return false;
    return active.uid ? active.uid === spell.uid : active.name === spell.name;
};

const getSlot = (lvl) => {
    const key = String(lvl);
    return props.data.spellbook?.slots?.[key] || { max: 0, used: 0 };
};

const spellSearch = ref('');
const selectedLevelFilter = ref('all');
const activeTagFilters = ref([]);
const onlyNewSpells = ref(false);
const collapsedLevels = reactive({});

const isBookSpellNew = (sp) =>
    props.sheetProxy ? isSpellNew(props.sheetProxy, sp) : false;

const newBookSpellCount = computed(() =>
    props.sortedSpells.filter((sp) => isBookSpellNew(sp)).length
);

const quickTagFilters = computed(() => [
    { key: 'bonus', label: t('spells.actionTypeBonus') },
    { key: 'reaction', label: t('spells.actionTypeReaction') },
    { key: 'concentration', label: t('spells.concentrationBadge') },
    { key: 'ritual', label: t('spells.ritualBadge') },
]);

const toggleTagFilter = (key) => {
    const idx = activeTagFilters.value.indexOf(key);
    if (idx >= 0) activeTagFilters.value.splice(idx, 1);
    else activeTagFilters.value.push(key);
};

const toggleGroupCollapse = (lvl) => {
    collapsedLevels[lvl] = !collapsedLevels[lvl];
};

const ownedLevels = computed(() => {
    const set = new Set(props.sortedSpells.map((sp) => Math.max(0, Math.min(9, Number(sp.level) || 0))));
    return [...set].sort((a, b) => a - b);
});

const levelAccentClass = (lvl) => {
    if (lvl === 0) return 'border-slate-500/60';
    if (lvl <= 2) return 'border-emerald-500/50';
    if (lvl <= 4) return 'border-sky-500/55';
    if (lvl <= 6) return 'border-violet-500/55';
    return 'border-amber-400/65';
};

const slotBadgeForLevel = (lvl) => {
    if (lvl <= 0) return null;
    const slot = getSlot(lvl);
    const stdMax = Number(slot.max) || 0;
    const stdLeft = Math.max(0, stdMax - (Number(slot.used) || 0));
    const pact = pactSlotState.value;

    if (stdMax > 0) {
        if (stdLeft <= 0 && pact.max > 0 && lvl <= pact.slot_level) {
            const pactLeft = Math.max(0, pact.max - pact.used);
            if (pactLeft > 0) {
                return {
                    text: `${stdLeft} / ${stdMax} · ${t('spells.pactTag')} L${pact.slot_level} (${pactLeft}/${pact.max})`,
                    cls: 'bg-violet-500/20 border-violet-400/45 text-violet-200',
                };
            }
        }
        return {
            text: `${stdLeft} / ${stdMax}`,
            cls:
                stdLeft <= 0
                    ? 'bg-rose-500/15 border-rose-500/45 text-rose-300'
                    : 'bg-amber-500/15 border-amber-500/40 text-amber-200',
        };
    }
    if (pact.max > 0 && lvl <= pact.slot_level) {
        const pactLeft = Math.max(0, pact.max - pact.used);
        return {
            text: `${t('spells.pactTag')} L${pact.slot_level} (${pactLeft}/${pact.max})`,
            cls:
                pactLeft <= 0
                    ? 'bg-rose-500/15 border-rose-500/45 text-rose-300'
                    : 'bg-violet-500/20 border-violet-400/45 text-violet-200',
        };
    }
    return null;
};

const filteredSortedSpells = computed(() => {
    const q = spellSearch.value.trim().toLowerCase();
    return props.sortedSpells.filter((sp) => {
        if (onlyNewSpells.value && !isBookSpellNew(sp)) return false;
        const lvl = Math.max(0, Math.min(9, Number(sp.level) || 0));
        if (selectedLevelFilter.value !== 'all' && lvl !== selectedLevelFilter.value) return false;
        for (const tag of activeTagFilters.value) {
            if (tag === 'bonus' && sp.action_type !== 'bonus') return false;
            if (tag === 'reaction' && sp.action_type !== 'reaction') return false;
            if (tag === 'concentration' && !sp.concentration) return false;
            if (tag === 'ritual' && !sp.ritual) return false;
        }
        if (!q) return true;
        return (
            String(sp.name || '').toLowerCase().includes(q) ||
            String(sp.name_fa || '').toLowerCase().includes(q) ||
            String(sp.description || '').toLowerCase().includes(q) ||
            String(sp.description_fa || '').toLowerCase().includes(q) ||
            String(sp.school || '').toLowerCase().includes(q)
        );
    });
});

const groupedSpellSections = computed(() => {
    const map = new Map();
    for (const sp of filteredSortedSpells.value) {
        const lvl = Math.max(0, Math.min(9, Number(sp.level) || 0));
        if (!map.has(lvl)) map.set(lvl, []);
        map.get(lvl).push(sp);
    }
    return [...map.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([level, spells]) => ({
            level,
            spells,
            newCount: spells.filter((sp) => isBookSpellNew(sp)).length,
            slotBadge: slotBadgeForLevel(level),
        }));
});
</script>
