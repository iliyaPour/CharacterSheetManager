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
                    class="fantasy-card w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-400/45 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-gradient-to-r from-amber-500/15 via-slate-900/70 to-slate-900/70 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/45 text-amber-300 flex items-center justify-center shrink-0">
                                <AppIcon name="sparkles" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug truncate">
                                    {{ t('classSystem.levelUpTitle') }}
                                </h3>
                                <p class="text-[11px] text-slate-300 leading-snug">
                                    {{ t('classSystem.levelUpSubtitle') }}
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
                        <!-- Step 1: Choose Class to Advance or Multiclass -->
                        <section class="rounded-2xl bg-slate-950/70 border border-slate-800/90 p-3.5 sm:p-4 space-y-2.5">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                {{ t('classSystem.chooseClassStep') }}
                            </h4>

                            <select
                                v-model="selectedTarget"
                                class="fantasy-input w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold"
                            >
                                <optgroup v-if="existingOptions.length > 0" :label="t('classSystem.classLabel')">
                                    <option
                                        v-for="opt in existingOptions"
                                        :key="opt.value"
                                        :value="opt.value"
                                    >
                                        {{ opt.label }}
                                    </option>
                                </optgroup>
                                <optgroup v-if="multiclassOptions.length > 0" :label="t('classSystem.addMulticlassTitle')">
                                    <option
                                        v-for="opt in multiclassOptions"
                                        :key="opt.value"
                                        :value="opt.value"
                                    >
                                        {{ opt.label }}
                                    </option>
                                </optgroup>
                            </select>

                            <!-- Multiclass Prerequisite Warning if adding new class -->
                            <div v-if="isNewMulticlass && targetClassObj" class="space-y-2 text-xs">
                                <div
                                    v-if="mcEligibility.eligible"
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

                                <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300">
                                    <span class="font-bold text-slate-200 me-1.5">
                                        {{ t('classSystem.proficienciesGainedLabel') }}
                                    </span>
                                    <span>
                                        {{
                                            isRtl
                                                ? targetClassObj.multiclass.proficiencies_gained_fa
                                                : targetClassObj.multiclass.proficiencies_gained.join(', ') || '—'
                                        }}
                                    </span>
                                </div>
                            </div>
                        </section>

                        <template v-if="summary">
                            <!-- Step 2: HP Gain -->
                            <section class="rounded-2xl bg-slate-950/70 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                        {{ t('classSystem.hpGainStep') }}
                                    </h4>
                                    <span class="text-[11px] text-slate-400">
                                        {{ t('classSystem.conModLabel') }}:
                                        <strong dir="ltr" class="font-mono text-white ms-1 inline-block">
                                            {{ conMod >= 0 ? `+${conMod}` : conMod }}
                                        </strong>
                                    </span>
                                </div>

                                <div class="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        @click="hpMode = 'average'"
                                        class="px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer"
                                        :class="
                                            hpMode === 'average'
                                                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                                                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('classSystem.takeAverageBtn') }} (<span dir="ltr" class="font-mono inline-block">+{{ avgHpGain }}</span>)
                                    </button>

                                    <button
                                        type="button"
                                        @click="hpMode = 'roll'"
                                        class="px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer"
                                        :class="
                                            hpMode === 'roll'
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('classSystem.rollHitDieBtn') }} (<span dir="ltr" class="font-mono inline-block">{{ summary.hitDie }}</span>)
                                    </button>
                                </div>

                                <div v-if="hpMode === 'roll'" class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                                    <button
                                        type="button"
                                        @click="rollHitDieForHp"
                                        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition cursor-pointer"
                                    >
                                        <AppIcon name="d20" icon-class="w-4 h-4" />
                                        <span>{{ t('classSystem.rollNowBtn', { die: summary.hitDie }) }}</span>
                                    </button>

                                    <span v-if="rolledRaw !== null" dir="ltr" class="font-mono text-xs font-bold text-emerald-300 inline-block">
                                        {{
                                            t('classSystem.rolledResultLabel', {
                                                roll: rolledRaw,
                                                mod: conMod >= 0 ? `+ ${conMod}` : `- ${Math.abs(conMod)}`,
                                                gain: finalHpGain,
                                            })
                                        }}
                                    </span>
                                </div>

                                <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                                    <span dir="ltr" class="font-mono font-bold text-emerald-300 inline-block">
                                        {{
                                            t('classSystem.hpPreviewLabel', {
                                                before: hpMaxBefore,
                                                after: hpMaxBefore + finalHpGain,
                                                gain: finalHpGain,
                                            })
                                        }}
                                    </span>
                                    <span class="text-[11px] text-slate-500">{{ t('classSystem.minOneHpNote') }}</span>
                                </div>
                            </section>

                            <!-- Step 3: Hit Dice & PB Preview -->
                            <section class="rounded-2xl bg-slate-950/70 border border-slate-800/90 p-3.5 sm:p-4 space-y-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('classSystem.updatesPreviewStep') }}
                                </h4>
                                <div class="flex flex-wrap items-center gap-3 text-xs">
                                    <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                        {{ t('classSystem.hitDicePreview') }}:
                                        <strong dir="ltr" class="font-mono text-amber-300 ms-1 inline-block">
                                            {{ nextHitDiceInfo.hitDiceDisplay }}
                                        </strong>
                                    </span>
                                    <span
                                        v-if="summary.proficiencyBonusIncreased"
                                        class="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold"
                                    >
                                        {{ t('classSystem.pbIncreasedBadge', { pb: summary.newProficiencyBonus }) }}
                                    </span>
                                </div>
                            </section>

                            <!-- Subclass Unlock Prompt -->
                            <section
                                v-if="summary.unlocksSubclass && targetClassObj"
                                class="rounded-2xl bg-indigo-500/10 border border-indigo-400/45 p-3.5 sm:p-4 space-y-2.5"
                            >
                                <div class="flex items-center gap-2 text-indigo-200">
                                    <AppIcon name="sparkles" icon-class="w-4 h-4 text-indigo-300 shrink-0" />
                                    <h4 class="text-xs font-bold uppercase tracking-wider">
                                        {{ t('classSystem.subclassUnlockTitle') }}
                                    </h4>
                                </div>
                                <p class="text-xs text-slate-300">
                                    {{
                                        t('classSystem.subclassUnlockDesc', {
                                            class: isRtl ? targetClassObj.name_fa : targetClassObj.name,
                                            level: summary.newClassLevel,
                                            title: isRtl ? targetClassObj.subclass_title_fa : targetClassObj.subclass_title,
                                        })
                                    }}
                                </p>
                                <select
                                    v-model="selectedSubclassId"
                                    class="fantasy-input w-full px-3 py-2 rounded-xl text-xs sm:text-sm"
                                >
                                    <option :value="null">{{ t('classSystem.noSubclassOption') }}</option>
                                    <option
                                        v-for="sub in targetClassObj.subclasses"
                                        :key="'lu-sub-' + sub.id"
                                        :value="sub.id"
                                    >
                                        {{ isRtl ? sub.name_fa : sub.name }} ({{ t('classSystem.pageRefPrefix') }} {{ sub.yadollah_page }})
                                    </option>
                                </select>
                            </section>

                            <!-- ASI / Feat Choice -->
                            <section
                                v-if="summary.isAsiLevel"
                                class="rounded-2xl bg-amber-500/10 border border-amber-400/45 p-3.5 sm:p-4 space-y-2.5"
                            >
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                        {{ t('featsSystem.asiModeToggleTitle', { level: summary.newClassLevel }) }}
                                    </h4>
                                </div>

                                <div class="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        @click="asiChoiceMode = 'points'"
                                        class="px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer"
                                        :class="
                                            asiChoiceMode === 'points'
                                                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('featsSystem.asiChoosePointsBtn') }}
                                    </button>
                                    <button
                                        type="button"
                                        @click="asiChoiceMode = 'feat'; featsModalOpen = true"
                                        class="px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer"
                                        :class="
                                            asiChoiceMode === 'feat'
                                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('featsSystem.asiChooseFeatBtn') }}
                                    </button>
                                </div>

                                <p v-if="asiChoiceMode === 'points'" class="text-xs text-slate-200">
                                    {{ t('featsSystem.asiPointsHint') }}
                                </p>

                                <div v-else class="flex flex-wrap items-center justify-between gap-2">
                                    <span v-if="pickedFeatPayload" class="text-xs font-bold text-emerald-300">
                                        {{ t('featsSystem.asiFeatPickedBadge', { name: pickedFeatPayload.feat.name }) }}
                                    </span>
                                    <button
                                        type="button"
                                        @click="featsModalOpen = true"
                                        class="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/35 text-xs font-bold transition cursor-pointer"
                                    >
                                        {{ pickedFeatPayload ? t('featsSystem.variantHumanChangeBtn') : t('featsSystem.asiChooseFeatBtn') }}
                                    </button>
                                </div>

                                <p v-if="statsLocked" class="text-[11px] text-amber-300 font-semibold">
                                    {{ t('classSystem.asiLockedHint') }}
                                </p>
                            </section>

                            <!-- Step 4: Features Unlocked -->
                            <section class="rounded-2xl bg-slate-950/70 border border-slate-800/90 p-3.5 sm:p-4 space-y-2.5">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{
                                        t('classSystem.featuresUnlockedStep', {
                                            class: isRtl ? summary.className_fa : summary.className,
                                            level: summary.newClassLevel,
                                        })
                                    }}
                                </h4>

                                <ul v-if="summary.featuresUnlocked.length > 0" class="space-y-1 text-xs text-slate-200 list-disc ps-5">
                                    <li v-for="feat in summary.featuresUnlocked" :key="feat">
                                        {{ feat }}
                                    </li>
                                </ul>
                                <p v-else class="text-xs text-slate-500 italic">
                                    {{ t('classSystem.noNewFeaturesNote') }}
                                </p>

                                <label
                                    v-if="summary.featuresUnlocked.length > 0"
                                    class="inline-flex items-center gap-2 text-xs text-slate-300 pt-1 cursor-pointer"
                                >
                                    <input
                                        v-model="appendFeatures"
                                        type="checkbox"
                                        class="rounded border-slate-600 bg-slate-900 text-amber-500 focus:ring-amber-500"
                                    />
                                    <span>{{ t('classSystem.appendFeaturesLabel') }}</span>
                                </label>
                            </section>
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
                            type="button"
                            :disabled="!canConfirm"
                            @click="confirmLevelUp"
                            class="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                        >
                            {{ t('classSystem.confirmLevelUpBtn') }}
                        </button>
                    </div>
                </div>
            </div>
        </Transition>

        <FeatsModal
            :open="featsModalOpen"
            :feat-context="featContext"
            :existing-feat-ids="existingFeatIds"
            :total-level="totalCurrentLevel + 1"
            :stats-locked="statsLocked"
            @close="featsModalOpen = false"
            @select="onSelectFeat"
        />
    </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import FeatsModal from './FeatsModal.vue';
import { useI18n } from '../composables/useI18n';
import {
    YADOLLAH_CLASSES,
    findClassByIdOrName,
    checkMulticlassEligibility,
    calculateHitDiceAndHp,
    getLevelUpSummary,
} from '../data/yadollahClasses';
import { getAbilityModifier } from '../utils/sheetNormalizer';
import { randomDie } from '../utils/rollHelpers';

const { isRtl, t } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
    classes: { type: Array, default: () => [] },
    stats: { type: Object, default: () => ({}) },
    hp: { type: Object, default: () => ({ current: 10, max: 10, temp: 0 }) },
    canEdit: { type: Boolean, default: false },
    statsLocked: { type: Boolean, default: false },
    maxLevel: { type: Number, default: 20 },
    featContext: { type: Object, default: () => ({}) },
    existingFeatIds: { type: Array, default: () => [] },
});

const emit = defineEmits(['close', 'confirm', 'rollHitDie']);

const selectedTarget = ref('');
const hpMode = ref('average');
const rolledRaw = ref(null);
const selectedSubclassId = ref(null);
const appendFeatures = ref(true);
const homebrewOverride = ref(false);
const asiChoiceMode = ref('points');
const featsModalOpen = ref(false);
const pickedFeatPayload = ref(null);

const normalizedExisting = computed(() =>
    Array.isArray(props.classes) && props.classes.length > 0
        ? props.classes
        : [{ classId: 'fighter', level: 1, subclassId: null }]
);

const totalCurrentLevel = computed(() =>
    normalizedExisting.value.reduce((sum, e) => sum + (Number(e.level) || 0), 0)
);

const existingOptions = computed(() =>
    normalizedExisting.value
        .map((e) => {
            const cls = findClassByIdOrName(e.classId);
            if (!cls) return null;
            const cur = Number(e.level) || 1;
            return {
                value: `advance:${cls.id}`,
                label: t('classSystem.advanceExistingOption', {
                    name: isRtl.value ? cls.name_fa : cls.name,
                    current: cur,
                    next: cur + 1,
                }),
            };
        })
        .filter(Boolean)
);

const multiclassOptions = computed(() => {
    const used = new Set(normalizedExisting.value.map((e) => e.classId));
    return YADOLLAH_CLASSES.filter((c) => !used.has(c.id)).map((cls) => ({
        value: `new:${cls.id}`,
        label: t('classSystem.addNewMulticlassOption', {
            name: isRtl.value ? cls.name_fa : cls.name,
        }),
    }));
});

watch(
    () => props.open,
    (isOpen) => {
        if (!isOpen) return;
        selectedTarget.value = existingOptions.value[0]?.value || 'new:fighter';
        hpMode.value = 'average';
        rolledRaw.value = null;
        selectedSubclassId.value = null;
        appendFeatures.value = true;
        homebrewOverride.value = false;
        asiChoiceMode.value = 'points';
        pickedFeatPayload.value = null;
    },
    { immediate: true }
);

watch(selectedTarget, () => {
    rolledRaw.value = null;
    selectedSubclassId.value = null;
    homebrewOverride.value = false;
    asiChoiceMode.value = 'points';
    pickedFeatPayload.value = null;
});

const onSelectFeat = (payload) => {
    pickedFeatPayload.value = payload;
    asiChoiceMode.value = 'feat';
};

const parsedSelection = computed(() => {
    const [mode, classId] = String(selectedTarget.value || '').split(':');
    return { mode, classId };
});

const isNewMulticlass = computed(() => parsedSelection.value.mode === 'new');

const targetClassObj = computed(() =>
    parsedSelection.value.classId ? findClassByIdOrName(parsedSelection.value.classId) : null
);

const mcEligibility = computed(() => {
    if (!isNewMulticlass.value || !targetClassObj.value) {
        return { eligible: true, missing: [] };
    }
    return checkMulticlassEligibility(
        props.stats,
        targetClassObj.value.id,
        normalizedExisting.value.map((e) => e.classId)
    );
});

const missingPrereqText = computed(() =>
    mcEligibility.value.missing
        .map((m) => `${m.className}: ${m.requirement}`)
        .join(' · ')
);

const nextClassesPreview = computed(() => {
    const { mode, classId } = parsedSelection.value;
    if (!classId) return normalizedExisting.value;
    if (mode === 'new') {
        return [
            ...normalizedExisting.value.map((e) => ({ ...e })),
            { classId, level: 1, subclassId: selectedSubclassId.value || null },
        ];
    }
    return normalizedExisting.value.map((e) => {
        if (e.classId !== classId) return { ...e };
        return {
            ...e,
            level: (Number(e.level) || 1) + 1,
            subclassId: selectedSubclassId.value || e.subclassId || null,
        };
    });
});

const summary = computed(() => {
    const { mode, classId } = parsedSelection.value;
    if (!classId) return null;
    const targetEntry = nextClassesPreview.value.find((e) => e.classId === classId);
    if (!targetEntry) return null;
    const nextTotal = totalCurrentLevel.value + 1;
    return getLevelUpSummary(
        classId,
        targetEntry.level,
        nextTotal,
        targetEntry.subclassId
    );
});

const nextHitDiceInfo = computed(() =>
    calculateHitDiceAndHp(nextClassesPreview.value, props.stats?.con ?? 10)
);

const conMod = computed(() => getAbilityModifier(props.stats?.con));
const hpMaxBefore = computed(() => Math.max(1, Number(props.hp?.max) || 1));

const avgHpGain = computed(() => {
    if (!summary.value) return 1;
    return Math.max(1, summary.value.hpAverageGain + conMod.value);
});

const finalHpGain = computed(() => {
    if (hpMode.value === 'roll') {
        if (rolledRaw.value === null) return avgHpGain.value;
        return Math.max(1, rolledRaw.value + conMod.value);
    }
    return avgHpGain.value;
});

const rollHitDieForHp = () => {
    if (!targetClassObj.value) return;
    const sides = Number(targetClassObj.value.hit_die) || 8;
    const rolled = randomDie(sides);
    rolledRaw.value = rolled;
    emit('rollHitDie', {
        sides,
        rolled,
        conMod: conMod.value,
        gain: Math.max(1, rolled + conMod.value),
    });
};

const canConfirm = computed(() => {
    if (!props.canEdit || props.statsLocked || !summary.value) return false;
    if (totalCurrentLevel.value + 1 > props.maxLevel) return false;
    if (hpMode.value === 'roll' && rolledRaw.value === null) return false;
    if (isNewMulticlass.value && !mcEligibility.value.eligible && !homebrewOverride.value) {
        return false;
    }
    return true;
});

const confirmLevelUp = () => {
    if (!canConfirm.value || !summary.value) return;
    const gain = finalHpGain.value;
    const appendText =
        appendFeatures.value && summary.value.featuresUnlocked.length > 0
            ? `[${summary.value.className} ${summary.value.newClassLevel}] ${summary.value.featuresUnlocked.join(', ')}`
            : '';

    emit('confirm', {
        updatedClasses: nextClassesPreview.value,
        className: isRtl.value ? summary.value.className_fa : summary.value.className,
        newClassLevel: summary.value.newClassLevel,
        hpGain: gain,
        newMaxHp: hpMaxBefore.value + gain,
        newCurrentHp: (Number(props.hp?.current) || 0) + gain,
        hitDiceDisplay: nextHitDiceInfo.value.hitDiceDisplay,
        newProfBonus: summary.value.newProficiencyBonus,
        appendFeaturesText: appendText,
        pickedFeatPayload: summary.value.isAsiLevel && asiChoiceMode.value === 'feat' ? pickedFeatPayload.value : null,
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
