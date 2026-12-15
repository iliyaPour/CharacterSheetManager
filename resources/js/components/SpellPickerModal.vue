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
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0">
                        <div class="flex items-center gap-2.5 text-start min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="sparkles" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug">
                                {{ t('spells.pickerTitle') }}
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

                    <!-- Tabs -->
                    <div
                        class="flex flex-wrap sm:flex-nowrap border-b border-slate-800/90 bg-slate-950/70 p-2 sm:px-4 sm:pb-0 sm:pt-3 gap-1.5 shrink-0"
                        role="tablist"
                    >
                        <button
                            v-for="tab in pickerTabs"
                            :key="tab.key"
                            type="button"
                            role="tab"
                            :aria-selected="activeTab === tab.key"
                            @click="activeTab = tab.key"
                            class="flex-1 sm:flex-initial inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap border sm:border-0 sm:border-b-2 transition cursor-pointer"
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

                    <!-- Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- Tab 1: SRD Spells -->
                        <div v-if="activeTab === 'srd'" class="space-y-4">
                            <!-- Search + Multiclass Toggle -->
                            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="searchQuery"
                                        type="text"
                                        :placeholder="t('spells.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <button
                                    type="button"
                                    @click="showAllSpells = !showAllSpells"
                                    :aria-pressed="showAllSpells"
                                    class="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0"
                                    :class="
                                        showAllSpells
                                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                            : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                                    "
                                >
                                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-amber-400" />
                                    <span>{{ t('spells.multiclassToggle') }}</span>
                                </button>
                            </div>

                            <!-- Active Smart Filter Context + Level Filter Pills -->
                            <div class="space-y-2.5">
                                <div
                                    v-if="!showAllSpells"
                                    class="text-[11px] text-slate-400 flex flex-wrap items-center gap-1.5"
                                >
                                    <span class="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-semibold">
                                        {{ t('spells.classFilterBadge', { class: localizeClass(characterClass), maxLevel: maxAccessibleLevel }) }}
                                    </span>
                                    <span v-if="maxAccessibleLevel === 0" class="text-amber-300">
                                        {{ t('spells.noLeveledAccessHint') }}
                                    </span>
                                </div>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        @click="selectedLevel = 'all'"
                                        class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            selectedLevel === 'all'
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('equipment.filterAll') }}
                                    </button>
                                    <button
                                        v-for="lvl in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]"
                                        :key="lvl"
                                        type="button"
                                        @click="selectedLevel = lvl"
                                        class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer"
                                        :class="[
                                            selectedLevel === lvl
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200',
                                            !showAllSpells && lvl > maxAccessibleLevel ? 'opacity-45' : '',
                                        ]"
                                    >
                                        {{ lvl === 0 ? t('spells.cantripLabel') : lvl }}
                                    </button>
                                </div>
                            </div>

                            <!-- Filtered SRD Spells Grid -->
                            <div
                                v-if="filteredSpells.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 p-8 text-center space-y-2.5"
                            >
                                <p class="text-sm text-slate-400">{{ t('spells.noMatches') }}</p>
                                <button
                                    v-if="!showAllSpells"
                                    type="button"
                                    @click="showAllSpells = true"
                                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition cursor-pointer"
                                >
                                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5" />
                                    <span>{{ t('spells.multiclassToggle') }}</span>
                                </button>
                            </div>

                            <div v-else class="grid sm:grid-cols-2 gap-3">
                                <div
                                    v-for="spell in filteredSpells"
                                    :key="spell.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/40 p-4 flex flex-col justify-between gap-3 transition"
                                >
                                    <div class="space-y-2">
                                        <div class="flex items-start justify-between gap-2">
                                            <div>
                                                <h4 class="font-display font-bold text-sm text-white">
                                                    {{ localizeItemName(spell) }}
                                                </h4>
                                                <p
                                                    v-if="spell.name_fa && localizeItemName(spell) !== spell.name"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono text-slate-500 inline-block"
                                                >
                                                    {{ spell.name }}
                                                </p>
                                            </div>
                                            <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 shrink-0">
                                                {{ spell.level === 0 ? t('spells.cantripLabel') : t('spells.levelTag', { level: spell.level }) }}
                                            </span>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <span class="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                                                {{ schoolLabel(spell.school) }}
                                            </span>
                                            <span
                                                v-if="spell.damage_dice"
                                                class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded font-medium"
                                                :class="
                                                    spell.roll_type === 'heal'
                                                        ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-300'
                                                        : 'bg-rose-500/10 border border-rose-500/25 text-rose-300'
                                                "
                                            >
                                                <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                                    {{ spell.damage_dice }}{{ spell.add_casting_mod ? ' + mod' : '' }}
                                                </span>
                                                <span v-if="spell.damage_type && spell.damage_type !== 'healing'">
                                                    {{ localizeDamageType(spell.damage_type) }}
                                                </span>
                                            </span>
                                            <span
                                                v-if="spell.concentration"
                                                class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 font-semibold"
                                            >
                                                {{ t('spells.concentrationBadge') }}
                                            </span>
                                            <span
                                                v-if="spell.ritual"
                                                class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-semibold"
                                            >
                                                {{ t('spells.ritualBadge') }}
                                            </span>
                                        </div>

                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ localizeItemDesc(spell) }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        @click="selectSrdSpell(spell)"
                                        class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                    >
                                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('spells.addToSpellbookBtn') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 2: Custom Spell Entry -->
                        <div v-else class="space-y-4">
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
                                        :placeholder="t('spells.customNamePlaceholder')"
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
                                        {{ t('spells.levelField') }}
                                    </label>
                                    <select v-model.number="customForm.level" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option :value="0">{{ t('spells.cantripLabel') }} (0)</option>
                                        <option v-for="lvl in 9" :key="lvl" :value="lvl">{{ lvl }}</option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.schoolField') }}
                                    </label>
                                    <select v-model="customForm.school" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="sch in SPELL_SCHOOLS" :key="sch" :value="sch">
                                            {{ schoolLabel(sch) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.rollTypeField') }}
                                    </label>
                                    <select v-model="customForm.roll_type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="rt in ROLL_TYPES" :key="rt" :value="rt">
                                            {{ t('spells.rollTypes.' + rt) }}
                                        </option>
                                    </select>
                                </div>

                                <div v-if="customForm.roll_type === 'save'">
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.saveAbilityField') }}
                                    </label>
                                    <select v-model="customForm.save_ability" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="ab in SAVE_ABILITIES" :key="ab" :value="ab">
                                            {{ ab.toUpperCase() }}
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.damageDiceLabel') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.damage_dice"
                                        type="text"
                                        dir="ltr"
                                        placeholder="e.g. 3d6"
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

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.castingTimeField') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.casting_time"
                                        type="text"
                                        dir="auto"
                                        placeholder="1 Action"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.rangeField') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.range"
                                        type="text"
                                        dir="auto"
                                        placeholder="60 ft"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                    />
                                </div>
                            </div>

                            <div class="flex flex-wrap items-center gap-4 pt-1">
                                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                    <input type="checkbox" v-model="customForm.add_casting_mod" class="w-4 h-4 rounded accent-amber-500" />
                                    <span>{{ t('spells.addCastingModToggle') }}</span>
                                </label>
                                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                    <input type="checkbox" v-model="customForm.concentration" class="w-4 h-4 rounded accent-sky-500" />
                                    <span>{{ t('spells.concentrationBadge') }}</span>
                                </label>
                                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                    <input type="checkbox" v-model="customForm.ritual" class="w-4 h-4 rounded accent-emerald-500" />
                                    <span>{{ t('spells.ritualBadge') }}</span>
                                </label>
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
                                    @click="submitCustomSpell"
                                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-4 h-4" />
                                    <span>{{ t('spells.addCustomBtn') }}</span>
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
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { SRD_SPELLS } from '../data/srdSpells';
import { DAMAGE_TYPES } from '../utils/combatCalc';
import {
    SPELL_SCHOOLS,
    ROLL_TYPES,
    SAVE_ABILITIES,
    isKnownCasterClass,
    getMaxAccessibleSpellLevel,
} from '../utils/spellCalc';

const { t, canonicalClass, localizeClass, localizeItemName, localizeItemDesc, localizeDamageType } =
    useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    characterClass: {
        type: String,
        default: '',
    },
    characterLevel: {
        type: Number,
        default: 1,
    },
});

const emit = defineEmits(['close', 'add']);

const activeTab = ref('srd');
const searchQuery = ref('');
const selectedLevel = ref('all');
const showAllSpells = ref(false);
const customError = ref('');

const customForm = reactive({
    name: '',
    name_fa: '',
    level: 1,
    school: 'evocation',
    roll_type: 'attack',
    save_ability: 'dex',
    damage_dice: '',
    damage_type: '',
    add_casting_mod: false,
    casting_time: '1 Action',
    range: '60 ft',
    concentration: false,
    ritual: false,
    description: '',
});

const pickerTabs = computed(() => [
    { key: 'srd', label: t('spells.tabSrd'), icon: 'sparkles' },
    { key: 'custom', label: t('spells.tabCustom'), icon: 'plus' },
]);

const normalizedClass = computed(() => canonicalClass(props.characterClass) || props.characterClass);
const maxAccessibleLevel = computed(() =>
    getMaxAccessibleSpellLevel(normalizedClass.value, props.characterLevel)
);

const filteredSpells = computed(() => {
    const q = searchQuery.value.toLowerCase();
    const targetCls = String(normalizedClass.value || '').trim().toLowerCase();

    return SRD_SPELLS.filter((spell) => {
        if (!showAllSpells.value) {
            const matchesClass = spell.classes.some((c) => c.toLowerCase() === targetCls);
            if (!matchesClass) return false;
            if (spell.level > maxAccessibleLevel.value) return false;
        }

        if (selectedLevel.value !== 'all' && spell.level !== Number(selectedLevel.value)) {
            return false;
        }

        if (!q) return true;
        return (
            spell.name.toLowerCase().includes(q) ||
            (spell.name_fa && spell.name_fa.toLowerCase().includes(q)) ||
            spell.school.toLowerCase().includes(q) ||
            spell.description.toLowerCase().includes(q) ||
            (spell.description_fa && spell.description_fa.toLowerCase().includes(q))
        );
    });
});

const schoolLabel = (school) => {
    const key = `spells.schools.${school}`;
    const resolved = t(key);
    return resolved === key ? school : resolved;
};

const selectSrdSpell = (spell) => {
    emit('add', {
        ...spell,
        source: 'srd',
    });
    emit('close');
};

const submitCustomSpell = () => {
    customError.value = '';
    if (!customForm.name.trim()) {
        customError.value = t('spells.customNameRequired');
        return;
    }

    emit('add', {
        source: 'custom',
        id: null,
        name: customForm.name.trim(),
        name_fa: customForm.name_fa.trim() || null,
        level: Number(customForm.level) || 0,
        school: customForm.school,
        casting_time: customForm.casting_time.trim() || '1 Action',
        range: customForm.range.trim() || '60 ft',
        concentration: !!customForm.concentration,
        ritual: !!customForm.ritual,
        roll_type: customForm.roll_type,
        save_ability: customForm.roll_type === 'save' ? customForm.save_ability : null,
        damage_dice: customForm.damage_dice.trim() || null,
        damage_type: customForm.damage_type || null,
        add_casting_mod: !!customForm.add_casting_mod,
        description: customForm.description.trim() || null,
        description_fa: null,
    });
    emit('close');
};

const resetCustomForm = () => {
    customError.value = '';
    customForm.name = '';
    customForm.name_fa = '';
    customForm.level = 1;
    customForm.school = 'evocation';
    customForm.roll_type = 'attack';
    customForm.save_ability = 'dex';
    customForm.damage_dice = '';
    customForm.damage_type = '';
    customForm.add_casting_mod = false;
    customForm.casting_time = '1 Action';
    customForm.range = '60 ft';
    customForm.concentration = false;
    customForm.ritual = false;
    customForm.description = '';
};

watch(
    () => props.open,
    (isOpen) => {
        if (!isOpen) return;
        activeTab.value = 'srd';
        searchQuery.value = '';
        selectedLevel.value = 'all';
        showAllSpells.value = !isKnownCasterClass(normalizedClass.value);
        resetCustomForm();
    }
);

const handleEsc = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', handleEsc));
onUnmounted(() => window.removeEventListener('keydown', handleEsc));
</script>
