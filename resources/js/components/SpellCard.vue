<template>
    <div
        class="rounded-2xl border p-3.5 sm:p-4 transition text-start"
        :class="
            primaryActionLocked && isBonusOrReaction
                ? 'bg-sky-950/25 border-sky-400/80 ring-2 ring-sky-400/65 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)]'
                : primaryActionLocked
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-50'
                  : 'bg-slate-950/75 border-slate-800/90 hover:border-amber-500/35'
        "
    >
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
            <!-- Left: Spell Identity & Mechanics -->
            <div class="space-y-2 min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h4 class="font-display font-bold text-sm sm:text-base text-white break-words min-w-0">
                        {{ localizeItemName(spell) }}
                    </h4>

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
                        v-if="spell.concentration"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300"
                    >
                        {{ t('spells.concentrationBadge') }}
                    </span>

                    <span
                        v-if="spell.ritual"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300"
                    >
                        {{ t('spells.ritualBadge') }}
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
                            {{ effects.diceFormula }}
                        </strong>
                        <span
                            v-if="spell.damage_type && spell.damage_type !== 'healing'"
                            class="text-rose-200/90"
                        >
                            {{ localizeDamageType(spell.damage_type) }}
                        </span>
                    </span>

                    <span v-if="spell.casting_time || spell.range" class="text-[11px] text-slate-400 font-mono">
                        {{ [spell.casting_time, spell.range].filter(Boolean).join(' • ') }}
                    </span>
                </div>

                <p v-if="localizeItemDesc(spell)" class="text-xs text-slate-400 leading-relaxed">
                    {{ localizeItemDesc(spell) }}
                </p>
            </div>

            <!-- Right: Cast, Roll & Remove Controls -->
            <div class="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    :disabled="primaryActionLocked && !isBonusOrReaction"
                    @click="$emit('cast', spell)"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('spells.castBtn') }}</span>
                    <span
                        v-if="Number(spell.level) >= 1 && slotInfo && slotInfo.max > 0"
                        dir="ltr"
                        class="font-mono text-[11px] tabular-nums inline-block opacity-85"
                    >
                        ({{ Math.max(0, slotInfo.max - slotInfo.used) }}/{{ slotInfo.max }})
                    </span>
                </button>

                <button
                    v-if="effects.hasAttackRoll && effects.parsedDice"
                    type="button"
                    :disabled="primaryActionLocked && !isBonusOrReaction"
                    @click="$emit('rollDamage', spell)"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/40 text-rose-300 hover:text-white text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                    <AppIcon name="flame" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('equipment.rollDamageBtn') }}</span>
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
import { computed } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { calculateSpellEffects } from '../utils/spellCalc';

const { t, localizeItemName, localizeItemDesc, localizeDamageType } = useI18n();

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
    canEdit: {
        type: Boolean,
        default: false,
    },
    primaryActionLocked: {
        type: Boolean,
        default: false,
    },
});

defineEmits(['cast', 'rollDamage', 'remove']);

const effects = computed(() => calculateSpellEffects(props.spell, props.spellStats));

const isBonusOrReaction = computed(() =>
    /bonus|reaction/i.test(String(props.spell?.casting_time || ''))
);

const schoolLabel = (school) => {
    const key = `spells.schools.${school}`;
    const resolved = t(key);
    return resolved === key ? school : resolved;
};

const abilityShort = (key) => String(key || '').toUpperCase();
</script>
