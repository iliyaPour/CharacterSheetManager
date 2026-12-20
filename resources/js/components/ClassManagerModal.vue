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
                    class="fantasy-card w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="shield" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug truncate">
                                    {{ t('classSystem.managerTitle') }}
                                </h3>
                                <p class="text-[11px] text-slate-400 leading-snug">
                                    {{ t('classSystem.managerSubtitle') }}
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

                    <!-- Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- Custom text fallback mode -->
                        <div v-if="customMode" class="space-y-3 rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
                            <div class="flex items-center justify-between gap-2">
                                <label class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('classSystem.classLabel') }}
                                </label>
                                <button
                                    type="button"
                                    @click="switchToStructured"
                                    class="text-xs font-semibold text-amber-300 hover:text-amber-200 underline cursor-pointer"
                                >
                                    {{ t('classSystem.backToStructuredBtn') }}
                                </button>
                            </div>
                            <input
                                v-model.trim="localCustomText"
                                :disabled="!canEdit"
                                type="text"
                                dir="auto"
                                :placeholder="t('sheet.fieldClassMulticlassPlaceholder')"
                                class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                            />
                        </div>

                        <!-- Structured 13-Class & Subclass Editor -->
                        <template v-else>
                            <div
                                v-if="statsLocked"
                                class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/35 text-xs text-amber-200 flex items-center gap-2"
                            >
                                <AppIcon name="lock" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                                <span>{{ t('classSystem.asiLockedHint') }}</span>
                            </div>

                            <!-- Active Class Rows -->
                            <div class="space-y-3">
                                <div
                                    v-for="(entry, idx) in draftEntries"
                                    :key="entry.classId + '-' + idx"
                                    class="rounded-2xl bg-slate-950/70 border border-slate-800/90 p-3.5 space-y-3"
                                >
                                    <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                                        <!-- Class Dropdown -->
                                        <div class="sm:col-span-6">
                                            <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('classSystem.classLabel') }}
                                            </label>
                                            <select
                                                :value="entry.classId"
                                                :disabled="!canEdit || statsLocked"
                                                @change="changeRowClass(idx, $event.target.value)"
                                                class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs sm:text-sm font-semibold"
                                            >
                                                <option
                                                    v-for="cls in availableClassesForRow(entry.classId)"
                                                    :key="cls.id"
                                                    :value="cls.id"
                                                >
                                                    {{ isRtl ? cls.name_fa : cls.name }} (d{{ cls.hit_die }} · {{ t('classSystem.pageRefPrefix') }} {{ cls.yadollah_page }})
                                                </option>
                                            </select>
                                        </div>

                                        <!-- Class Level Stepper -->
                                        <div class="sm:col-span-4">
                                            <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('classSystem.levelLabel') }}
                                            </label>
                                            <div dir="ltr" class="flex items-center gap-1">
                                                <button
                                                    type="button"
                                                    :disabled="!canEdit || statsLocked || entry.level <= 1"
                                                    @click="adjustRowLevel(idx, -1)"
                                                    class="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold transition cursor-pointer disabled:opacity-40"
                                                >
                                                    -
                                                </button>
                                                <input
                                                    :value="entry.level"
                                                    :disabled="!canEdit || statsLocked"
                                                    @change="setRowLevel(idx, $event.target.value)"
                                                    type="number"
                                                    min="1"
                                                    :max="maxLevel"
                                                    class="fantasy-input w-14 text-center py-2 rounded-xl text-xs font-mono font-bold tabular-nums"
                                                />
                                                <button
                                                    type="button"
                                                    :disabled="!canEdit || statsLocked || totalLevel >= maxLevel"
                                                    @click="adjustRowLevel(idx, 1)"
                                                    class="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold transition cursor-pointer disabled:opacity-40"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>

                                        <!-- Remove button -->
                                        <div class="sm:col-span-2 flex justify-end">
                                            <button
                                                v-if="canEdit && !statsLocked && draftEntries.length > 1"
                                                type="button"
                                                @click="removeRow(idx)"
                                                class="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 transition cursor-pointer"
                                                :aria-label="t('classSystem.removeClassAria')"
                                                :title="t('classSystem.removeClassAria')"
                                            >
                                                <AppIcon name="trash" icon-class="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <!-- Subclass Selector -->
                                    <div v-if="classById(entry.classId)" class="pt-2 border-t border-slate-800/70">
                                        <template v-if="entry.level >= classById(entry.classId).subclass_level">
                                            <label class="block text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                                                {{ isRtl ? classById(entry.classId).subclass_title_fa : classById(entry.classId).subclass_title }}
                                            </label>
                                            <select
                                                v-model="entry.subclassId"
                                                :disabled="!canEdit"
                                                class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                                            >
                                                <option :value="null">{{ t('classSystem.noSubclassOption') }}</option>
                                                <option
                                                    v-for="sub in classById(entry.classId).subclasses"
                                                    :key="sub.id"
                                                    :value="sub.id"
                                                >
                                                    {{ isRtl ? sub.name_fa : sub.name }} ({{ t('classSystem.pageRefPrefix') }} {{ sub.yadollah_page }})
                                                </option>
                                            </select>
                                        </template>
                                        <p v-else class="text-[11px] text-slate-500 italic">
                                            {{ t('classSystem.subclassLockedHint', { level: classById(entry.classId).subclass_level }) }}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <!-- Add Multiclass Section -->
                            <div
                                v-if="canEdit && !statsLocked && unusedClasses.length > 0 && totalLevel < maxLevel"
                                class="rounded-2xl bg-slate-900/60 border border-dashed border-amber-500/35 p-4 space-y-3"
                            >
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                        {{ t('classSystem.addMulticlassTitle') }}
                                    </h4>
                                </div>

                                <div class="flex flex-col sm:flex-row gap-2">
                                    <select
                                        v-model="pendingMulticlassId"
                                        class="fantasy-input flex-1 px-3 py-2 rounded-xl text-xs sm:text-sm"
                                    >
                                        <option value="">{{ t('classSystem.selectNewClassPlaceholder') }}</option>
                                        <option
                                            v-for="cls in unusedClasses"
                                            :key="'mc-' + cls.id"
                                            :value="cls.id"
                                        >
                                            {{ isRtl ? cls.name_fa : cls.name }} (d{{ cls.hit_die }})
                                        </option>
                                    </select>

                                    <button
                                        type="button"
                                        :disabled="!pendingMulticlassId || (!eligibility.eligible && !homebrewOverride)"
                                        @click="addMulticlass"
                                        class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-200 hover:text-slate-950 border border-amber-500/40 text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                                    >
                                        {{ t('classSystem.addMulticlassBtn') }}
                                    </button>
                                </div>

                                <!-- Prerequisite & Proficiencies Preview -->
                                <div v-if="pendingMulticlassObj" class="space-y-2 text-xs">
                                    <div
                                        v-if="eligibility.eligible"
                                        class="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold"
                                    >
                                        {{ t('classSystem.prereqMetBadge') }}
                                    </div>
                                    <div
                                        v-else
                                        class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/35 text-amber-200 space-y-2"
                                    >
                                        <p class="font-semibold">
                                            {{ t('classSystem.prereqUnmetWarning', { missing: missingPrereqText }) }}
                                        </p>
                                        <label class="inline-flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
                                            <input
                                                v-model="homebrewOverride"
                                                type="checkbox"
                                                class="rounded border-slate-600 bg-slate-900 text-amber-500 focus:ring-amber-500"
                                            />
                                            <span>{{ t('classSystem.homebrewOverrideLabel') }}</span>
                                        </label>
                                    </div>

                                    <div class="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-300">
                                        <span class="font-bold text-slate-200 me-1.5">
                                            {{ t('classSystem.proficienciesGainedLabel') }}
                                        </span>
                                        <span>
                                            {{
                                                isRtl
                                                    ? pendingMulticlassObj.multiclass.proficiencies_gained_fa
                                                    : pendingMulticlassObj.multiclass.proficiencies_gained.join(', ') || '—'
                                            }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- Summary Bar -->
                            <div class="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                                <div class="flex flex-wrap items-center gap-3">
                                    <span dir="ltr" class="font-mono font-bold text-amber-300 inline-block">
                                        {{ t('classSystem.totalLevelSummary', { level: totalLevel, max: maxLevel }) }}
                                    </span>
                                    <span class="text-slate-600">•</span>
                                    <span class="text-slate-300">
                                        {{ t('classSystem.hitDicePreview') }}:
                                        <strong dir="ltr" class="font-mono text-white ms-1 inline-block">
                                            {{ previewStats.hitDiceDisplay }}
                                        </strong>
                                    </span>
                                    <span class="text-slate-600">•</span>
                                    <span class="text-slate-300">
                                        {{ t('classSystem.profBonusPreview') }}:
                                        <strong dir="ltr" class="font-mono text-emerald-300 ms-1 inline-block">
                                            +{{ previewProfBonus }}
                                        </strong>
                                    </span>
                                </div>

                                <button
                                    v-if="canEdit && !statsLocked"
                                    type="button"
                                    @click="customMode = true"
                                    class="text-[11px] text-slate-400 hover:text-amber-300 underline cursor-pointer"
                                >
                                    {{ t('classSystem.customTextLink') }}
                                </button>
                            </div>

                            <p
                                v-if="rangeInvalid"
                                class="text-xs text-rose-300 font-semibold"
                            >
                                {{ t('classSystem.levelRangeCapWarning', { min: minLevel, max: maxLevel }) }}
                            </p>
                        </template>
                    </div>

                    <!-- Footer -->
                    <div class="px-4 sm:px-6 py-3.5 border-t border-slate-800/90 bg-slate-900/60 flex items-center justify-end gap-2.5 shrink-0">
                        <button
                            type="button"
                            @click="$emit('close')"
                            class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 transition cursor-pointer"
                        >
                            {{ t('common.cancel') }}
                        </button>
                        <button
                            v-if="canEdit"
                            type="button"
                            :disabled="rangeInvalid"
                            @click="applyChanges"
                            class="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                        >
                            {{ t('classSystem.applyClassesBtn') }}
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    YADOLLAH_CLASSES,
    findClassByIdOrName,
    checkMulticlassEligibility,
    calculateHitDiceAndHp,
    getProficiencyBonus,
} from '../data/yadollahClasses';

const { isRtl, t } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
    classes: { type: Array, default: () => [] },
    customClassText: { type: String, default: '' },
    stats: { type: Object, default: () => ({}) },
    canEdit: { type: Boolean, default: false },
    statsLocked: { type: Boolean, default: false },
    minLevel: { type: Number, default: 1 },
    maxLevel: { type: Number, default: 20 },
});

const emit = defineEmits(['close', 'apply']);

const draftEntries = ref([]);
const customMode = ref(false);
const localCustomText = ref('');
const pendingMulticlassId = ref('');
const homebrewOverride = ref(false);

const hydrateFromProps = () => {
    if (Array.isArray(props.classes) && props.classes.length > 0) {
        draftEntries.value = props.classes.map((e) => ({
            classId: e.classId,
            level: Math.max(1, Math.min(20, Number(e.level) || 1)),
            subclassId: e.subclassId || null,
        }));
        customMode.value = false;
        localCustomText.value = '';
    } else if (props.customClassText && props.customClassText.trim() !== '') {
        draftEntries.value = [{ classId: YADOLLAH_CLASSES[0].id, level: 1, subclassId: null }];
        customMode.value = true;
        localCustomText.value = props.customClassText;
    } else {
        draftEntries.value = [{ classId: 'fighter', level: 1, subclassId: null }];
        customMode.value = false;
        localCustomText.value = '';
    }
    pendingMulticlassId.value = '';
    homebrewOverride.value = false;
};

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) hydrateFromProps();
    },
    { immediate: true }
);

const classById = (id) => findClassByIdOrName(id);

const availableClassesForRow = (currentId) => {
    const usedElsewhere = new Set(
        draftEntries.value.map((e) => e.classId).filter((id) => id !== currentId)
    );
    return YADOLLAH_CLASSES.filter((c) => !usedElsewhere.has(c.id));
};

const unusedClasses = computed(() => {
    const used = new Set(draftEntries.value.map((e) => e.classId));
    return YADOLLAH_CLASSES.filter((c) => !used.has(c.id));
});

const totalLevel = computed(() =>
    draftEntries.value.reduce((sum, e) => sum + (Number(e.level) || 0), 0)
);

const rangeInvalid = computed(
    () =>
        !customMode.value &&
        !props.statsLocked &&
        (totalLevel.value < props.minLevel || totalLevel.value > props.maxLevel)
);

const previewStats = computed(() =>
    calculateHitDiceAndHp(draftEntries.value, props.stats?.con ?? 10)
);

const previewProfBonus = computed(() => getProficiencyBonus(totalLevel.value));

const pendingMulticlassObj = computed(() =>
    pendingMulticlassId.value ? findClassByIdOrName(pendingMulticlassId.value) : null
);

const eligibility = computed(() => {
    if (!pendingMulticlassId.value) return { eligible: true, missing: [] };
    return checkMulticlassEligibility(
        props.stats,
        pendingMulticlassId.value,
        draftEntries.value.map((e) => e.classId)
    );
});

const missingPrereqText = computed(() =>
    eligibility.value.missing
        .map((m) => `${m.className}: ${m.requirement}`)
        .join(' · ')
);

const changeRowClass = (idx, nextClassId) => {
    const cls = findClassByIdOrName(nextClassId);
    if (!cls) return;
    draftEntries.value[idx].classId = cls.id;
    draftEntries.value[idx].subclassId = null;
};

const adjustRowLevel = (idx, delta) => {
    const current = Number(draftEntries.value[idx].level) || 1;
    const otherLevels = totalLevel.value - current;
    const maxForRow = Math.max(1, props.maxLevel - otherLevels);
    draftEntries.value[idx].level = Math.max(1, Math.min(maxForRow, current + delta));
};

const setRowLevel = (idx, raw) => {
    const parsed = Math.max(1, Math.trunc(Number(raw) || 1));
    const current = Number(draftEntries.value[idx].level) || 1;
    const otherLevels = totalLevel.value - current;
    const maxForRow = Math.max(1, props.maxLevel - otherLevels);
    draftEntries.value[idx].level = Math.max(1, Math.min(maxForRow, parsed));
};

const removeRow = (idx) => {
    if (draftEntries.value.length <= 1) return;
    draftEntries.value.splice(idx, 1);
};

const addMulticlass = () => {
    if (!pendingMulticlassId.value || totalLevel.value >= props.maxLevel) return;
    if (!eligibility.value.eligible && !homebrewOverride.value) return;
    draftEntries.value.push({
        classId: pendingMulticlassId.value,
        level: 1,
        subclassId: null,
    });
    pendingMulticlassId.value = '';
    homebrewOverride.value = false;
};

const switchToStructured = () => {
    customMode.value = false;
    if (draftEntries.value.length === 0) {
        draftEntries.value = [{ classId: 'fighter', level: 1, subclassId: null }];
    }
};

const applyChanges = () => {
    if (customMode.value) {
        emit('apply', {
            classes: [],
            customClassText: localCustomText.value,
        });
        emit('close');
        return;
    }

    const sanitized = draftEntries.value.map((e) => {
        const cls = findClassByIdOrName(e.classId);
        const lvl = Math.max(1, Math.min(20, Number(e.level) || 1));
        const validSub =
            cls && e.subclassId && lvl >= cls.subclass_level && cls.subclasses.some((s) => s.id === e.subclassId)
                ? e.subclassId
                : null;
        return {
            classId: cls ? cls.id : e.classId,
            level: lvl,
            subclassId: validSub,
        };
    });

    emit('apply', {
        classes: sanitized,
        customClassText: '',
    });
    emit('close');
};

const onKeyDown = (e) => {
    if (props.open && e.key === 'Escape') {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', onKeyDown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown));
</script>
