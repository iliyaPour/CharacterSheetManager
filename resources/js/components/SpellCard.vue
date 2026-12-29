<template>
    <div
        class="rounded-2xl border p-3.5 sm:p-4 transition text-start"
        :class="
            primaryActionLocked && isBonusOrReaction
                ? 'bg-sky-950/25 border-sky-400/80 ring-2 ring-sky-400/65 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)]'
                : primaryActionLocked
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-50'
                  : isActiveConcentration
                    ? 'bg-sky-950/15 border-sky-400/60 shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                    : isNew
                      ? 'bg-slate-950/75 border-emerald-400/55 shadow-[0_0_16px_-10px_rgba(52,211,153,0.65)]'
                      : 'bg-slate-950/75 border-slate-800/90 hover:border-amber-500/35'
        "
    >
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
            <!-- Left: Spell Identity & Mechanics -->
            <div class="space-y-2 min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h4 class="font-display font-bold text-sm sm:text-base text-white break-words min-w-0">
                        <span dir="ltr" class="inline-block">{{ spell.name }}</span>
                        <span
                            v-if="isRtl && spell.name_fa"
                            class="text-xs font-normal text-slate-400 ms-1.5"
                        >
                            · {{ spell.name_fa }}
                        </span>
                    </h4>

                    <NewUnlockBadge
                        v-if="isNew"
                        :dismissible="canEdit"
                        @dismiss="$emit('dismissNew', spell.id || spell.name)"
                    />

                    <span
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0"
                        :class="
                            Number(spell.level) === 0
                                ? 'bg-slate-900 border-slate-700 text-slate-300'
                                : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                        "
                    >
                        {{ Number(spell.level) === 0 ? t('spells.cantripLabel') : t('spells.levelTag', { level: spell.level }) }}
                    </span>

                    <span
                        v-if="spell.school"
                        class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300"
                    >
                        {{ schoolLabel(spell.school) }}
                    </span>

                    <span
                        v-if="spell.at_will"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/45 text-violet-200"
                    >
                        {{ t('featsSystem.atWillTag') }}
                    </span>

                    <span
                        v-if="spell.concentration"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300"
                    >
                        {{ isRtl ? `${t('spells.concentrationBadge')} (C)` : 'C' }}
                    </span>

                    <span
                        v-if="spell.ritual"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300"
                    >
                        {{ isRtl ? `${t('spells.ritualBadge')} (R)` : 'R' }}
                    </span>

                    <span
                        v-if="spell.action_type === 'bonus'"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/35 text-violet-300"
                    >
                        {{ t('spells.actionTypeBonus') }}
                    </span>
                    <span
                        v-else-if="spell.action_type === 'reaction'"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/40 text-sky-200"
                    >
                        {{ t('spells.actionTypeReaction') }}
                    </span>

                    <span
                        v-if="spell.yadollah_page"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                    >
                        <span v-if="isRtl">ص </span>
                        <span v-else>p. </span>
                        <span dir="ltr" class="inline-block tabular-nums">{{ spell.yadollah_page }}</span>
                    </span>

                    <span
                        v-if="isActiveConcentration"
                        class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-sky-400 text-slate-950 animate-pulse"
                    >
                        {{ t('spells.concentratingLabel') }}
                    </span>

                    <span
                        v-if="primaryActionLocked && isBonusOrReaction"
                        class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-sky-400 text-slate-950 shadow-sm"
                    >
                        {{ t('combat.bonusReactionBadge') }}
                    </span>
                </div>

                <!-- Calculated Combat / DC Readout & Timing -->
                <div class="flex flex-wrap items-center gap-2 text-xs">
                    <span
                        v-if="effects.hasAttackRoll"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                    >
                        <span class="text-slate-400">{{ t('equipment.attackLabel') }}:</span>
                        <strong dir="ltr" class="font-mono font-bold text-amber-300 inline-block tabular-nums">
                            {{ spellStats.formattedSpellAttack }}
                        </strong>
                    </span>

                    <span
                        v-else-if="effects.hasSave"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                    >
                        <span>{{ t('spells.saveShort', { ability: abilityShort(spell.save_ability) }) }}</span>
                        <strong dir="ltr" class="font-mono font-bold text-amber-300 inline-block tabular-nums">
                            DC {{ spellStats.spellSaveDc }}
                        </strong>
                    </span>

                    <span
                        v-if="effects.diceFormula"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium"
                        :class="
                            effects.isHealing
                                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
                                : 'bg-rose-500/10 border-rose-500/25 text-rose-200'
                        "
                    >
                        <span :class="effects.isHealing ? 'text-emerald-300/80' : 'text-rose-300/80'">
                            {{ effects.isHealing ? t('spells.healingLabel') : t('equipment.damageLabel') }}:
                        </span>
                        <strong
                            dir="ltr"
                            class="font-mono font-bold inline-block tabular-nums"
                            :class="effects.isHealing ? 'text-emerald-300' : 'text-rose-300'"
                        >
                            {{ effects.isFixedHealFull ? t('spells.fullHpLabel') : effects.diceFormula }}
                        </strong>
                        <span
                            v-if="spell.damage_type && String(spell.damage_type).toLowerCase() !== 'healing'"
                            class="text-rose-200/90"
                        >
                            {{ localizeDamageType(spell.damage_type) }}
                        </span>
                    </span>

                    <span
                        v-else-if="effects.cantrip?.isEldritchBlast && effects.cantrip.beamCount > 1"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-violet-500/20 border border-violet-400/45 text-violet-200 inline-block"
                    >
                        {{ t('spells.beamsBadge', { count: effects.cantrip.beamCount }) }}
                    </span>
                    <span
                        v-else-if="effects.cantrip?.isScaled"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 inline-block"
                    >
                        {{ t('spells.scaledBadge', { tier: effects.cantrip.tier === 4 ? 17 : effects.cantrip.tier === 3 ? 11 : 5 }) }}
                    </span>
                    <span
                        v-if="spell.upcast_fixed_heal || spell.fixed_heal_upcast"
                        dir="ltr"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 inline-block"
                    >
                        +{{ spell.upcast_fixed_heal || spell.fixed_heal_upcast }} HP/lvl
                    </span>
                    <span
                        v-else-if="spell.upcast_darts"
                        dir="ltr"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-300 inline-block"
                    >
                        +{{ spell.upcast_darts }} dart/lvl
                    </span>
                    <span
                        v-else-if="spell.upcast_dice"
                        dir="ltr"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-300 inline-block"
                    >
                        +{{ spell.upcast_dice }}/lvl
                    </span>
                    <span
                        v-if="spell.aoe?.shape && spell.aoe?.size_ft"
                        dir="ltr"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 inline-block"
                    >
                        {{ spell.aoe.size_ft }} ft {{ aoeShapeLabel(spell.aoe.shape) }}
                    </span>
                    <span
                        v-if="spell.material_cost_gp"
                        dir="ltr"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded border inline-block"
                        :class="
                            spell.material_consumed
                                ? 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                                : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                        "
                    >
                        {{ spell.material_cost_gp }} gp{{ spell.material_consumed ? ` (${t('spells.materialConsumedTag')})` : '' }}
                    </span>
                    <span
                        v-if="!spell.upcast_dice && localizedUpcastEffect"
                        class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-200 inline-block"
                    >
                        {{ localizedUpcastEffect }}
                    </span>
                </div>

                <!-- Casting Time, Range, Duration & Components -->
                <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400">
                    <span v-if="localizedCastingTime(spell)">{{ localizedCastingTime(spell) }}</span>
                    <template v-if="localizedRange(spell)">
                        <span>•</span>
                        <span>{{ localizedRange(spell) }}</span>
                    </template>
                    <template v-if="localizedDuration(spell)">
                        <span>•</span>
                        <span>{{ localizedDuration(spell) }}</span>
                    </template>
                    <template v-if="formatComponents(spell.components)">
                        <span>•</span>
                        <span dir="ltr" class="font-mono text-slate-300 inline-block">
                            {{ formatComponents(spell.components) }}
                        </span>
                    </template>
                </div>

                <!-- Collapsible Details / توضیحات Toggle -->
                <div v-if="spellDescription" class="pt-0.5">
                    <button
                        type="button"
                        @click="toggleDetails"
                        class="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300/90 hover:text-amber-200 transition cursor-pointer"
                    >
                        <AppIcon
                            name="chevron-down"
                            icon-class="w-3.5 h-3.5 transition-transform"
                            :class="detailsOpen ? 'rotate-180' : ''"
                        />
                        <span>{{ detailsOpen ? t('spells.hideDetailsToggle') : t('spells.detailsToggle') }}</span>
                    </button>
                    <p
                        v-if="detailsOpen"
                        :dir="spellDescriptionDir"
                        class="mt-1.5 text-xs text-slate-300 leading-relaxed text-start rounded-xl bg-slate-900/70 border border-slate-800/80 px-3 py-2"
                    >
                        {{ spellDescription }}
                    </p>
                </div>
            </div>

            <!-- Right: Upcast Slot Selector, Cast, Roll Damage/Heal & Remove -->
            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <!-- Cast Slot Level Selector (Upcasting for Level 1–8 spells) -->
                <select
                    v-if="canEdit && !spell.at_will && Number(spell.level) >= 1 && Number(spell.level) < 9"
                    v-model.number="selectedCastLevel"
                    :aria-label="t('spells.castAtSlotLabel')"
                    :title="t('spells.castAtSlotLabel')"
                    dir="ltr"
                    class="fantasy-input px-2 py-1.5 rounded-xl text-xs font-mono font-bold text-amber-300 bg-slate-900 border-slate-700"
                >
                    <option
                        v-for="lvl in upcastLevels"
                        :key="'cast-lvl-' + lvl"
                        :value="lvl"
                    >
                        L{{ lvl }}{{ slotSummaryText(lvl) }}
                    </option>
                </select>

                <!-- Concise Unified Outcome Preview -->
                <span
                    v-if="unifiedActionPreview"
                    dir="ltr"
                    class="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700/80 font-mono text-[11px] font-semibold text-slate-200 tabular-nums"
                >
                    {{ unifiedActionPreview }}
                </span>

                <button
                    v-if="canEdit && spell.ritual && baseLevel >= 1"
                    type="button"
                    @click="$emit('cast', { spell, castLevel: baseLevel, asRitual: true })"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-[11px] font-bold transition cursor-pointer"
                >
                    <span>{{ t('spells.ritualCastBtn') }}</span>
                </button>

                <span
                    v-if="isSlotBlocked && alternateAvailableSlot"
                    dir="ltr"
                    class="text-[10px] font-mono text-amber-300/90"
                >
                    {{ t('spells.otherSlotHint', { level: alternateAvailableSlot.level, left: alternateAvailableSlot.left }) }}
                </span>

                <button
                    type="button"
                    :disabled="isSlotBlocked || (primaryActionLocked && !isBonusOrReaction)"
                    @click="$emit('cast', { spell, castLevel: effectiveSelectedCastLevel, usePactSlot: isSelectedUsingPact })"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    :class="
                        isSlotBlocked
                            ? 'bg-slate-900 border-rose-500/30 text-rose-300/80'
                            : isSelectedUsingPact && !isFreeSpell
                              ? 'bg-violet-500/20 hover:bg-violet-500 border-violet-400/50 text-violet-200 hover:text-slate-950'
                              : effects.isHealing
                                ? 'bg-emerald-500/15 hover:bg-emerald-500 border-emerald-500/40 text-emerald-300 hover:text-slate-950'
                                : 'bg-amber-500/15 hover:bg-amber-500 border-amber-500/40 text-amber-300 hover:text-slate-950'
                    "
                >
                    <AppIcon :name="effects.isHealing ? 'heart' : 'sparkles'" icon-class="w-3.5 h-3.5" />
                    <template v-if="isSlotBlocked">
                        <span>{{ t('spells.noSlotsRemainingBtn') }}</span>
                    </template>
                    <template v-else-if="!isFreeSpell && isSelectedUsingPact">
                        <span>{{ t('spells.castBtn') }}</span>
                        <span dir="ltr" class="font-mono text-[11px] font-extrabold inline-block">
                            ({{ t('spells.pactTag') }} L{{ effectiveSelectedCastLevel }})
                        </span>
                        <span
                            v-if="selectedRemainingSlots !== null"
                            dir="ltr"
                            class="font-mono text-[11px] tabular-nums inline-block opacity-85"
                        >
                            · {{ selectedRemainingSlots }}/{{ selectedMaxSlots }}
                        </span>
                    </template>
                    <template v-else>
                        <span>
                            {{
                                effects.parsedDice || effects.isFixedHeal
                                    ? t('spells.castRollBtn')
                                    : t('spells.castBtn')
                            }}
                        </span>
                        <span
                            v-if="!isFreeSpell && baseLevel >= 1 && selectedRemainingSlots !== null"
                            dir="ltr"
                            class="font-mono text-[11px] tabular-nums inline-block opacity-85"
                        >
                            ({{ selectedRemainingSlots }}/{{ selectedMaxSlots }})
                        </span>
                    </template>
                </button>

                <button
                    v-if="canEdit"
                    type="button"
                    @click="$emit('remove', spell.uid)"
                    class="p-1.5 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/25 transition cursor-pointer"
                    :title="t('spells.removeTitle')"
                    :aria-label="t('spells.removeTitle')"
                >
                    <AppIcon name="trash" icon-class="w-4 h-4" />
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import { calculateSpellEffects, resolveSpellSlotUsage } from '../utils/spellCalc';

const { isRtl, t, localizeDamageType } = useI18n();

const props = defineProps({
    spell: {
        type: Object,
        required: true,
    },
    spellStats: {
        type: Object,
        required: true,
    },
    slotInfo: {
        type: Object,
        default: null,
    },
    slotsMap: {
        type: Object,
        default: null,
    },
    pactMagic: {
        type: Object,
        default: null,
    },
    totalLevel: {
        type: Number,
        default: 1,
    },
    sheetData: {
        type: Object,
        default: null,
    },
    canEdit: {
        type: Boolean,
        default: false,
    },
    primaryActionLocked: {
        type: Boolean,
        default: false,
    },
    isActiveConcentration: {
        type: Boolean,
        default: false,
    },
    isNew: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['cast', 'remove', 'dismissNew']);

const baseLevel = computed(() => Math.max(0, Number(props.spell?.level) || 0));
const pactMax = computed(() => Number(props.pactMagic?.max) || 0);
const pactLevel = computed(() => Number(props.pactMagic?.slot_level) || 0);
const pactLeft = computed(() => Math.max(0, pactMax.value - (Number(props.pactMagic?.used) || 0)));

const initialCastLevel = () => {
    const base = Math.max(0, Number(props.spell?.level) || 0);
    if (base >= 1 && pactMax.value > 0 && base <= pactLevel.value) {
        const std = props.slotsMap?.[String(base)];
        const stdMax = Number(std?.max) || 0;
        const stdLeft = Math.max(0, stdMax - (Number(std?.used) || 0));
        if (stdMax <= 0 || (stdLeft <= 0 && pactLeft.value > 0)) {
            return pactLevel.value;
        }
    }
    return base;
};

const selectedCastLevel = ref(initialCastLevel());
const detailsOpen = ref(false);

const toggleDetails = () => {
    detailsOpen.value = !detailsOpen.value;
    if (detailsOpen.value && props.isNew && props.canEdit) {
        emit('dismissNew', props.spell.id || props.spell.name);
    }
};

const spellDescription = computed(() => {
    if (isRtl.value) {
        return props.spell?.description_fa || props.spell?.description || '';
    }
    return props.spell?.description || props.spell?.description_fa || '';
});

const spellDescriptionDir = computed(() => {
    if (isRtl.value && props.spell?.description_fa) return 'rtl';
    if (!isRtl.value && props.spell?.description) return 'ltr';
    if (props.spell?.description_fa && !props.spell?.description) return 'rtl';
    return 'ltr';
});

watch([baseLevel, pactLevel, pactMax], () => {
    selectedCastLevel.value = initialCastLevel();
});

const upcastLevels = computed(() => {
    const start = Math.max(1, baseLevel.value);
    const out = [];
    for (let l = start; l <= 9; l++) out.push(l);
    return out;
});

const slotStateAt = (lvl) =>
    resolveSpellSlotUsage({
        baseLevel: baseLevel.value,
        requestedLevel: lvl,
        slotsMap: props.slotsMap,
        pactState: props.pactMagic,
    });

const selectedSlotState = computed(() => slotStateAt(selectedCastLevel.value));
const isSelectedUsingPact = computed(() => selectedSlotState.value.isPact);
const effectiveSelectedCastLevel = computed(() =>
    baseLevel.value === 0 ? 0 : selectedSlotState.value.effectiveCastLevel
);
const selectedMaxSlots = computed(() => selectedSlotState.value.max);
const selectedRemainingSlots = computed(() => {
    if (baseLevel.value < 1) return null;
    return selectedSlotState.value.max > 0 ? selectedSlotState.value.left : 0;
});

const isFreeSpell = computed(
    () => baseLevel.value === 0 || Boolean(props.spell?.at_will) || Boolean(props.spell?.free_cast)
);

const isSlotBlocked = computed(
    () => props.canEdit && !isFreeSpell.value && !selectedSlotState.value.canCast
);

const alternateAvailableSlot = computed(() => {
    if (!isSlotBlocked.value) return null;
    for (let lvl = Math.max(1, baseLevel.value); lvl <= 9; lvl++) {
        if (lvl === selectedCastLevel.value) continue;
        const st = slotStateAt(lvl);
        if (st.canCast && st.left > 0) {
            return { level: st.effectiveCastLevel, left: st.left, isPact: st.isPact };
        }
    }
    return null;
});

const slotSummaryText = (lvl) => {
    const st = slotStateAt(lvl);
    if (st.max <= 0) return '';
    if (st.isPact) {
        const upcastArrow = lvl < st.effectiveCastLevel ? ` → L${st.effectiveCastLevel}` : '';
        return `${upcastArrow} (${st.left}/${st.max} ${t('spells.pactTag')})`;
    }
    return ` (${st.left}/${st.max})`;
};

const effects = computed(() =>
    calculateSpellEffects(
        props.spell,
        props.spellStats,
        effectiveSelectedCastLevel.value,
        props.totalLevel,
        props.sheetData
    )
);

const unifiedActionPreview = computed(() => {
    const parts = [];
    if (effects.value.hasAttackRoll) {
        parts.push(`1d20${props.spellStats.formattedSpellAttack}`);
    } else if (effects.value.hasSave) {
        parts.push(`${abilityShort(props.spell.save_ability)} DC ${props.spellStats.spellSaveDc}`);
    }
    if (effects.value.isFixedHealFull) {
        parts.push(`Heal ${t('spells.fullHpLabel')}`);
    } else if (effects.value.diceFormula) {
        const typeLabel =
            !effects.value.isHealing && props.spell.damage_type
                ? ` ${props.spell.damage_type}`
                : '';
        parts.push(
            effects.value.isHealing
                ? `Heal ${effects.value.diceFormula}`
                : `${effects.value.diceFormula}${typeLabel}`
        );
    }
    return parts.join(' · ');
});

const isBonusOrReaction = computed(
    () =>
        ['bonus', 'reaction'].includes(props.spell?.action_type) ||
        /bonus|reaction/i.test(String(props.spell?.casting_time || ''))
);

const schoolLabel = (school) => {
    const norm = String(school || '').trim().toLowerCase();
    const key = `spells.schools.${norm}`;
    const resolved = t(key);
    return resolved === key ? school : resolved;
};

const localizedCastingTime = (spell) =>
    isRtl.value && spell.casting_time_fa ? spell.casting_time_fa : spell.casting_time || '';

const localizedRange = (spell) =>
    isRtl.value && spell.range_fa ? spell.range_fa : spell.range || '';

const localizedDuration = (spell) =>
    isRtl.value && spell.duration_fa ? spell.duration_fa : spell.duration || '';

const formatComponents = (comps) => {
    if (Array.isArray(comps)) return comps.join(', ');
    if (typeof comps === 'string') return comps;
    return '';
};

const abilityShort = (key) => String(key || '').toUpperCase();

const aoeShapeLabel = (shape) => {
    const key = `spells.aoeShapes.${String(shape || '').toLowerCase()}`;
    const resolved = t(key);
    return resolved === key ? shape : resolved;
};

const localizedUpcastEffect = computed(() =>
    isRtl.value
        ? props.spell?.upcast_effect_fa || props.spell?.upcast_effect || ''
        : props.spell?.upcast_effect || props.spell?.upcast_effect_fa || ''
);
</script>
