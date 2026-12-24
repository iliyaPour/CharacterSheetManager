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
                                                after: hpMaxBefore + finalHpGainWithCon,
                                                gain: finalHpGainWithCon,
                                            })
                                        }}
                                    </span>
                                    <span v-if="retroactiveConHp > 0" dir="ltr" class="text-[11px] font-mono text-emerald-300 font-semibold inline-block">
                                        (+{{ retroactiveConHp }} CON)
                                    </span>
                                    <span v-else class="text-[11px] text-slate-500">{{ t('classSystem.minOneHpNote') }}</span>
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
                                class="rounded-2xl bg-amber-500/10 border border-amber-400/45 p-3.5 sm:p-4 space-y-3"
                            >
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                        {{ t('featsSystem.asiModeToggleTitle', { level: summary.newClassLevel }) }}
                                    </h4>
                                    <span
                                        v-if="showAsiStepper"
                                        class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border inline-flex items-center gap-1"
                                        :class="
                                            asiRemaining === 0
                                                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                                                : 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                                        "
                                    >
                                        <span>{{ t('features.asiPointsRemainingLabel') }}:</span>
                                        <span dir="ltr" class="font-mono inline-block">{{ asiRemaining }} / {{ asiBudget }}</span>
                                    </span>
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
                                        @click="asiChoiceMode = 'feat'; if (!pickedFeatPayload) featsModalOpen = true;"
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

                                <!-- Feat Header Row -->
                                <div v-if="asiChoiceMode === 'feat'" class="flex flex-wrap items-center justify-between gap-2">
                                    <span v-if="pickedFeatPayload" class="text-xs font-bold text-emerald-300">
                                        {{ t('featsSystem.asiFeatPickedBadge', { name: pickedFeatDisplayName }) }}
                                    </span>
                                    <button
                                        type="button"
                                        @click="featsModalOpen = true"
                                        class="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/35 text-xs font-bold transition cursor-pointer"
                                    >
                                        {{ pickedFeatPayload ? t('featsSystem.variantHumanChangeBtn') : t('featsSystem.asiChooseFeatBtn') }}
                                    </button>
                                </div>

                                <!-- Interactive + / - ASI Point Allocator (shared by ASI +2 and Half-Feat +1) -->
                                <div v-if="showAsiStepper" class="space-y-2.5">
                                    <div class="flex items-center justify-between gap-2 text-[11px] text-slate-300">
                                        <span>
                                            {{
                                                asiChoiceMode === 'feat'
                                                    ? t('features.halfFeatAsiHint')
                                                    : t('features.asiAllocatorHint')
                                            }}
                                        </span>
                                        <button
                                            v-if="asiSpent > 0 && !statsLocked"
                                            type="button"
                                            @click="resetAsiAlloc"
                                            class="text-[11px] font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer shrink-0"
                                        >
                                            {{ t('features.asiResetBtn') }}
                                        </button>
                                    </div>

                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <div
                                            v-for="ab in asiAbilityRows"
                                            :key="ab.key"
                                            class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition"
                                            :class="
                                                ab.added > 0
                                                    ? 'bg-emerald-500/10 border-emerald-400/50'
                                                    : ab.allowed
                                                      ? 'bg-slate-950/75 border-slate-800/90'
                                                      : 'bg-slate-950/40 border-slate-800/50 opacity-45'
                                            "
                                        >
                                            <div class="min-w-0">
                                                <div class="flex items-center gap-1.5">
                                                    <span class="text-xs font-bold text-white">{{ abilityDisplay(ab.key) }}</span>
                                                    <span
                                                        v-if="ab.added > 0"
                                                        dir="ltr"
                                                        class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 inline-block"
                                                    >
                                                        +{{ ab.added }}
                                                    </span>
                                                    <span
                                                        v-else-if="ab.atCap && ab.allowed"
                                                        dir="ltr"
                                                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 inline-block"
                                                    >
                                                        MAX {{ ab.cap }}
                                                    </span>
                                                </div>
                                                <div dir="ltr" class="font-mono text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
                                                    <span :class="ab.added > 0 ? 'text-slate-400' : 'text-white font-bold'">{{ ab.base }}</span>
                                                    <template v-if="ab.added > 0">
                                                        <span class="text-emerald-400">→</span>
                                                        <span class="text-emerald-300 font-bold">{{ ab.next }}</span>
                                                    </template>
                                                    <span class="text-slate-500">|</span>
                                                    <span :class="ab.modChanged ? 'text-slate-400' : 'text-slate-300'">{{ formatSigned(ab.baseMod) }}</span>
                                                    <template v-if="ab.modChanged">
                                                        <span class="text-emerald-400">→</span>
                                                        <span class="text-emerald-300 font-bold">{{ formatSigned(ab.nextMod) }}</span>
                                                    </template>
                                                </div>
                                            </div>

                                            <div class="flex items-center gap-1.5 shrink-0">
                                                <button
                                                    type="button"
                                                    :disabled="statsLocked || ab.added <= 0"
                                                    @click="adjustAsiPoint(ab.key, -1)"
                                                    class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm flex items-center justify-center transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                                    :aria-label="`-${ab.key.toUpperCase()}`"
                                                >
                                                    −
                                                </button>
                                                <span dir="ltr" class="w-4 text-center font-mono text-xs font-bold text-white inline-block">
                                                    {{ ab.added }}
                                                </span>
                                                <button
                                                    type="button"
                                                    :disabled="statsLocked || !ab.allowed || asiRemaining <= 0 || ab.next >= ab.cap"
                                                    @click="adjustAsiPoint(ab.key, 1)"
                                                    class="w-7 h-7 rounded-lg bg-amber-500/20 hover:bg-amber-500 border border-amber-400/50 text-amber-200 hover:text-slate-950 font-bold text-sm flex items-center justify-center transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                                    :aria-label="`+${ab.key.toUpperCase()}`"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Live Derived Impact Callout -->
                                    <div
                                        v-if="asiImpactHints.length > 0"
                                        class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-200 space-y-1"
                                    >
                                        <p v-for="(hint, idx) in asiImpactHints" :key="'impact-' + idx" class="font-semibold">
                                            • {{ hint }}
                                        </p>
                                    </div>

                                    <!-- Guard: Skip ASI for now -->
                                    <label
                                        v-if="!statsLocked && asiRemaining > 0 && asiChoiceMode === 'points'"
                                        class="inline-flex items-center gap-2 text-xs text-amber-200 cursor-pointer pt-0.5"
                                    >
                                        <input
                                            v-model="skipAsiForNow"
                                            type="checkbox"
                                            class="rounded border-slate-600 bg-slate-900 text-amber-500 focus:ring-amber-500"
                                        />
                                        <span>{{ t('features.skipAsiForNowLabel') }}</span>
                                    </label>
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

                                <ul v-if="displayFeaturesUnlocked.length > 0" class="space-y-1 text-xs text-slate-200 list-disc ps-5">
                                    <li v-for="feat in displayFeaturesUnlocked" :key="feat">
                                        {{ feat }}
                                    </li>
                                </ul>
                                <p v-else class="text-xs text-slate-500 italic">
                                    {{ t('classSystem.noNewFeaturesNote') }}
                                </p>

                                <p class="text-[11px] text-emerald-300/85">
                                    {{ t('features.autoAddedHint') }}
                                </p>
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
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue';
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

const { isRtl, t, abilityDisplay } = useI18n();

const ABILITY_ORDER = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
const GENERIC_SUBCLASS_PLACEHOLDER_RE =
    /\b(monastic tradition|primal path|sacred oath|divine domain|druid circle|martial archetype|roguish archetype|ranger archetype|sorcerous origin|otherworldly patron|arcane tradition|bard college|artificer specialist)\b.*feature$/i;

const formatSigned = (n) => (n >= 0 ? `+${n}` : `${n}`);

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
const homebrewOverride = ref(false);
const asiChoiceMode = ref('points');
const featsModalOpen = ref(false);
const pickedFeatPayload = ref(null);
const skipAsiForNow = ref(false);
const asiAlloc = reactive({ str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 });

const resetAsiAlloc = () => {
    for (const k of ABILITY_ORDER) asiAlloc[k] = 0;
};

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
        homebrewOverride.value = false;
        asiChoiceMode.value = 'points';
        pickedFeatPayload.value = null;
        skipAsiForNow.value = false;
        resetAsiAlloc();
    },
    { immediate: true }
);

watch(selectedTarget, () => {
    rolledRaw.value = null;
    selectedSubclassId.value = null;
    homebrewOverride.value = false;
    asiChoiceMode.value = 'points';
    pickedFeatPayload.value = null;
    skipAsiForNow.value = false;
    resetAsiAlloc();
});

watch(asiChoiceMode, () => {
    skipAsiForNow.value = false;
    resetAsiAlloc();
    if (asiChoiceMode.value === 'feat' && pickedFeatPayload.value?.asiAbility) {
        const ab = pickedFeatPayload.value.asiAbility;
        const allowed = pickedFeatPayload.value.feat?.asi_options || [];
        if (allowed.includes(ab) && getAbilityCap(ab) > (Number(props.stats?.[ab]) || 10)) {
            asiAlloc[ab] = 1;
        }
    }
});

const onSelectFeat = (payload) => {
    pickedFeatPayload.value = payload;
    asiChoiceMode.value = 'feat';
    skipAsiForNow.value = false;
    resetAsiAlloc();
    const opts = payload?.feat?.asi_options || [];
    if (opts.length > 0) {
        const initial =
            payload.asiAbility && opts.includes(payload.asiAbility)
                ? payload.asiAbility
                : opts[0];
        if ((Number(props.stats?.[initial]) || 10) < getAbilityCap(initial)) {
            asiAlloc[initial] = 1;
        }
    }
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

const hasBarbarianPrimalChampion = computed(() =>
    nextClassesPreview.value.some((e) => e.classId === 'barbarian' && (Number(e.level) || 0) >= 20)
);

const getAbilityCap = (key) =>
    hasBarbarianPrimalChampion.value && (key === 'str' || key === 'con') ? 24 : 20;

const halfFeatOptions = computed(() => {
    if (asiChoiceMode.value !== 'feat') return null;
    const opts = pickedFeatPayload.value?.feat?.asi_options;
    return Array.isArray(opts) && opts.length > 0 ? opts : null;
});

const showAsiStepper = computed(() => {
    if (!summary.value?.isAsiLevel) return false;
    if (asiChoiceMode.value === 'points') return true;
    return Boolean(halfFeatOptions.value);
});

const asiBudget = computed(() => (asiChoiceMode.value === 'feat' ? 1 : 2));

const asiSpent = computed(() =>
    ABILITY_ORDER.reduce((sum, k) => sum + (Number(asiAlloc[k]) || 0), 0)
);

const asiRemaining = computed(() => Math.max(0, asiBudget.value - asiSpent.value));

const pickedFeatDisplayName = computed(() => {
    const feat = pickedFeatPayload.value?.feat;
    if (!feat) return '';
    return isRtl.value && feat.name_fa ? feat.name_fa : feat.name;
});

const asiAbilityRows = computed(() =>
    ABILITY_ORDER.map((key) => {
        const base = Number(props.stats?.[key]) || 10;
        const added = Number(asiAlloc[key]) || 0;
        const cap = getAbilityCap(key);
        const next = Math.min(cap, base + added);
        const baseMod = getAbilityModifier(base);
        const nextMod = getAbilityModifier(next);
        const allowed = !halfFeatOptions.value || halfFeatOptions.value.includes(key);
        return {
            key,
            base,
            added,
            next,
            cap,
            atCap: next >= cap,
            baseMod,
            nextMod,
            modChanged: nextMod !== baseMod,
            allowed,
        };
    })
);

const adjustAsiPoint = (key, delta) => {
    if (props.statsLocked) return;
    if (delta > 0) {
        if (asiRemaining.value <= 0) return;
        const allowed = !halfFeatOptions.value || halfFeatOptions.value.includes(key);
        if (!allowed) return;
        const base = Number(props.stats?.[key]) || 10;
        const cap = getAbilityCap(key);
        if (base + asiAlloc[key] >= cap) return;
        asiAlloc[key] += 1;
    } else if (delta < 0 && asiAlloc[key] > 0) {
        asiAlloc[key] -= 1;
    }
};

const conMod = computed(() => getAbilityModifier(props.stats?.con));
const effectiveConAdded = computed(() =>
    summary.value?.isAsiLevel && showAsiStepper.value && !props.statsLocked
        ? Number(asiAlloc.con) || 0
        : 0
);
const conModAfter = computed(() =>
    getAbilityModifier((Number(props.stats?.con) || 10) + effectiveConAdded.value)
);
const conModDelta = computed(() => Math.max(0, conModAfter.value - conMod.value));
const newTotalLevel = computed(() => totalCurrentLevel.value + 1);
const retroactiveConHp = computed(() => conModDelta.value * newTotalLevel.value);

const asiImpactHints = computed(() => {
    if (!showAsiStepper.value || props.statsLocked) return [];
    const hints = [];
    if (conModDelta.value > 0) {
        hints.push(
            t('features.asiImpactConHp', {
                hp: retroactiveConHp.value,
                level: newTotalLevel.value,
            })
        );
    }
    const dexDelta =
        getAbilityModifier((Number(props.stats?.dex) || 10) + (Number(asiAlloc.dex) || 0)) -
        getAbilityModifier(props.stats?.dex);
    if (dexDelta > 0) {
        hints.push(t('features.asiImpactDex', { delta: dexDelta }));
    }
    const wisDelta =
        getAbilityModifier((Number(props.stats?.wis) || 10) + (Number(asiAlloc.wis) || 0)) -
        getAbilityModifier(props.stats?.wis);
    if (wisDelta > 0) {
        hints.push(t('features.asiImpactWis', { delta: wisDelta }));
    }
    return hints;
});

const displayFeaturesUnlocked = computed(() => {
    if (!summary.value) return [];
    return (summary.value.featuresUnlocked || []).filter(
        (f) => !GENERIC_SUBCLASS_PLACEHOLDER_RE.test(String(f || '').trim())
    );
});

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

const finalHpGainWithCon = computed(() => finalHpGain.value + retroactiveConHp.value);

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
    if (summary.value.isAsiLevel && !props.statsLocked) {
        if (asiChoiceMode.value === 'points' && asiRemaining.value > 0 && !skipAsiForNow.value) {
            return false;
        }
        if (asiChoiceMode.value === 'feat' && halfFeatOptions.value && asiRemaining.value > 0) {
            return false;
        }
    }
    return true;
});

const confirmLevelUp = () => {
    if (!canConfirm.value || !summary.value) return;
    const gain = finalHpGainWithCon.value;

    const cleanAsiAlloc =
        summary.value.isAsiLevel && asiChoiceMode.value === 'points' && asiSpent.value > 0
            ? { ...asiAlloc }
            : null;

    let finalFeatPayload = null;
    if (summary.value.isAsiLevel && asiChoiceMode.value === 'feat' && pickedFeatPayload.value) {
        const chosenHalfAsi = halfFeatOptions.value
            ? ABILITY_ORDER.find((k) => asiAlloc[k] > 0) || pickedFeatPayload.value.asiAbility
            : null;
        finalFeatPayload = {
            ...pickedFeatPayload.value,
            asiAbility: chosenHalfAsi,
        };
    }

    emit('confirm', {
        updatedClasses: nextClassesPreview.value,
        className: isRtl.value ? summary.value.className_fa : summary.value.className,
        newClassLevel: summary.value.newClassLevel,
        hpGain: gain,
        retroactiveConHp: retroactiveConHp.value,
        newMaxHp: hpMaxBefore.value + gain,
        newCurrentHp: (Number(props.hp?.current) || 0) + gain,
        hitDiceDisplay: nextHitDiceInfo.value.hitDiceDisplay,
        newProfBonus: summary.value.newProficiencyBonus,
        appendFeaturesText: '',
        asiAlloc: cleanAsiAlloc,
        pickedFeatPayload: finalFeatPayload,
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
