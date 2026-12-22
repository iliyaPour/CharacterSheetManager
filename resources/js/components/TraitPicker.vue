<template>
    <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 overflow-hidden text-start">
        <button
            type="button"
            @click="expanded = !expanded"
            class="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-900/60 transition cursor-pointer"
        >
            <span class="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <AppIcon name="shield" icon-class="w-4 h-4 shrink-0" />
                <span>{{ t('traits.sectionTitle') }}</span>
                <span
                    v-if="totalCount > 0"
                    dir="ltr"
                    class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 inline-block tabular-nums"
                >
                    {{ totalCount }}
                </span>
            </span>
            <AppIcon
                name="chevron-down"
                icon-class="w-4 h-4 text-slate-400 transition-transform"
                :class="expanded ? 'rotate-180' : ''"
            />
        </button>

        <div v-if="expanded" class="p-3.5 pt-2 border-t border-slate-800/80 space-y-4">
            <!-- Damage Immunities -->
            <div class="space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-cyan-300">
                        {{ t('traits.immunitiesTitle') }}
                    </span>
                    <div class="flex flex-wrap gap-1">
                        <button
                            type="button"
                            @click="toggleGroup('immunities', NONMAGICAL_BPS)"
                            class="px-2 py-0.5 rounded-md border text-[10px] font-bold transition cursor-pointer"
                            :class="
                                hasAll('immunities', NONMAGICAL_BPS)
                                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-cyan-200'
                            "
                        >
                            {{ t('traits.quickNonmagicalBps') }}
                        </button>
                        <button
                            type="button"
                            @click="toggleGroup('immunities', NONSILVERED_BPS)"
                            class="px-2 py-0.5 rounded-md border text-[10px] font-bold transition cursor-pointer"
                            :class="
                                hasAll('immunities', NONSILVERED_BPS)
                                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-cyan-200'
                            "
                        >
                            {{ t('traits.quickNonsilveredBps') }}
                        </button>
                    </div>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    <button
                        v-for="dtype in STANDARD_DAMAGE_TYPES"
                        :key="'imm-' + dtype"
                        type="button"
                        @click="toggleToken('immunities', dtype)"
                        class="px-2 py-0.5 rounded-full border text-[10px] font-semibold transition cursor-pointer"
                        :class="
                            isSelected('immunities', dtype)
                                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-600'
                        "
                    >
                        {{ localizeDamageType(dtype) }}
                    </button>
                </div>
            </div>

            <!-- Damage Resistances -->
            <div class="space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-amber-300">
                        {{ t('traits.resistancesTitle') }}
                    </span>
                    <div class="flex flex-wrap gap-1">
                        <button
                            type="button"
                            @click="toggleGroup('resistances', NONMAGICAL_BPS)"
                            class="px-2 py-0.5 rounded-md border text-[10px] font-bold transition cursor-pointer"
                            :class="
                                hasAll('resistances', NONMAGICAL_BPS)
                                    ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-amber-200'
                            "
                        >
                            {{ t('traits.quickNonmagicalBps') }}
                        </button>
                        <button
                            type="button"
                            @click="toggleGroup('resistances', NONSILVERED_BPS)"
                            class="px-2 py-0.5 rounded-md border text-[10px] font-bold transition cursor-pointer"
                            :class="
                                hasAll('resistances', NONSILVERED_BPS)
                                    ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-amber-200'
                            "
                        >
                            {{ t('traits.quickNonsilveredBps') }}
                        </button>
                    </div>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    <button
                        v-for="dtype in STANDARD_DAMAGE_TYPES"
                        :key="'res-' + dtype"
                        type="button"
                        @click="toggleToken('resistances', dtype)"
                        class="px-2 py-0.5 rounded-full border text-[10px] font-semibold transition cursor-pointer"
                        :class="
                            isSelected('resistances', dtype)
                                ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-600'
                        "
                    >
                        {{ localizeDamageType(dtype) }}
                    </button>
                </div>
            </div>

            <!-- Damage Vulnerabilities -->
            <div class="space-y-1.5">
                <span class="block text-[11px] font-bold text-rose-300">
                    {{ t('traits.vulnerabilitiesTitle') }}
                </span>
                <div class="flex flex-wrap gap-1.5">
                    <button
                        v-for="dtype in STANDARD_DAMAGE_TYPES"
                        :key="'vuln-' + dtype"
                        type="button"
                        @click="toggleToken('vulnerabilities', dtype)"
                        class="px-2 py-0.5 rounded-full border text-[10px] font-semibold transition cursor-pointer"
                        :class="
                            isSelected('vulnerabilities', dtype)
                                ? 'bg-rose-500/25 border-rose-400 text-rose-100'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-600'
                        "
                    >
                        {{ localizeDamageType(dtype) }}
                    </button>
                </div>
            </div>

            <!-- Condition Immunities (all 15 official conditions) -->
            <div class="space-y-1.5">
                <span class="block text-[11px] font-bold text-violet-300">
                    {{ t('traits.conditionImmunitiesTitle') }}
                </span>
                <div class="flex flex-wrap gap-1.5">
                    <button
                        v-for="cond in YADOLLAH_CONDITIONS"
                        :key="'cimm-' + cond.id"
                        type="button"
                        @click="toggleToken('condition_immunities', cond.id)"
                        class="px-2 py-0.5 rounded-full border text-[10px] font-semibold transition cursor-pointer"
                        :class="
                            isSelected('condition_immunities', cond.id)
                                ? 'bg-violet-500/25 border-violet-400 text-violet-100'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-600'
                        "
                    >
                        {{ isRtl ? cond.name_fa : cond.name }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { DAMAGE_TYPES } from '../utils/combatCalc';
import { YADOLLAH_CONDITIONS } from '../data/yadollahRules';

const STANDARD_DAMAGE_TYPES = DAMAGE_TYPES.filter((d) => d !== 'healing');
const NONMAGICAL_BPS = ['bludgeoning_nonmagical', 'piercing_nonmagical', 'slashing_nonmagical'];
const NONSILVERED_BPS = ['bludgeoning_nonsilvered', 'piercing_nonsilvered', 'slashing_nonsilvered'];

const { t, isRtl, localizeDamageType } = useI18n();

const props = defineProps({
    resistances: { type: Array, default: () => [] },
    immunities: { type: Array, default: () => [] },
    vulnerabilities: { type: Array, default: () => [] },
    conditionImmunities: { type: Array, default: () => [] },
    defaultOpen: { type: Boolean, default: false },
});

const emit = defineEmits([
    'update:resistances',
    'update:immunities',
    'update:vulnerabilities',
    'update:conditionImmunities',
]);

const expanded = ref(Boolean(props.defaultOpen));

const totalCount = computed(
    () =>
        (props.resistances?.length || 0) +
        (props.immunities?.length || 0) +
        (props.vulnerabilities?.length || 0) +
        (props.conditionImmunities?.length || 0)
);

const listFor = (field) => {
    if (field === 'immunities') return Array.isArray(props.immunities) ? props.immunities : [];
    if (field === 'resistances') return Array.isArray(props.resistances) ? props.resistances : [];
    if (field === 'vulnerabilities') return Array.isArray(props.vulnerabilities) ? props.vulnerabilities : [];
    return Array.isArray(props.conditionImmunities) ? props.conditionImmunities : [];
};

const emitField = (field, next) => {
    if (field === 'immunities') emit('update:immunities', next);
    else if (field === 'resistances') emit('update:resistances', next);
    else if (field === 'vulnerabilities') emit('update:vulnerabilities', next);
    else emit('update:conditionImmunities', next);
};

const isSelected = (field, token) => listFor(field).includes(token);

const hasAll = (field, tokens) => tokens.every((tk) => listFor(field).includes(tk));

const toggleToken = (field, token) => {
    const current = [...listFor(field)];
    const idx = current.indexOf(token);
    if (idx >= 0) current.splice(idx, 1);
    else current.push(token);
    emitField(field, current);
};

const toggleGroup = (field, tokens) => {
    const current = [...listFor(field)];
    if (hasAll(field, tokens)) {
        emitField(
            field,
            current.filter((tk) => !tokens.includes(tk))
        );
    } else {
        const merged = [...current];
        for (const tk of tokens) {
            if (!merged.includes(tk)) merged.push(tk);
        }
        emitField(field, merged);
    }
};
</script>
