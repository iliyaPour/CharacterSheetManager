<template>
    <div class="space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <AppIcon name="sword" icon-class="w-3.5 h-3.5 shrink-0" />
                <span>{{ t('combat.actionsAndDiceTitle') }}</span>
            </p>
            <button
                type="button"
                @click="addAction"
                class="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-[11px] font-bold transition cursor-pointer"
            >
                <AppIcon name="plus" icon-class="w-3 h-3" />
                <span>{{ t('combat.addActionBtn').replace(/^\+\s*/, '') }}</span>
            </button>
        </div>

        <div
            v-if="modelValue.length === 0"
            class="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 px-3 py-2.5 text-[11px] text-slate-400 text-center"
        >
            {{ t('combat.actionBuilderEmpty') }}
        </div>

        <div v-else class="space-y-2">
            <div
                v-for="(act, idx) in modelValue"
                :key="act._uid || idx"
                class="rounded-xl bg-slate-950/85 border border-slate-800/90 p-2.5 space-y-2"
            >
                <!-- Row 1: Name + Economy + Roll Type + Remove -->
                <div class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end">
                    <div class="col-span-2 sm:col-span-5 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocNameLabel') }}</label>
                        <input
                            :value="act.name"
                            @input="updateField(idx, 'name', $event.target.value)"
                            type="text"
                            dir="auto"
                            maxlength="150"
                            :placeholder="t('combat.defaultAttackNamePlaceholder')"
                            class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                        />
                    </div>

                    <div class="col-span-1 sm:col-span-3 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.economyTypeLabel') }}</label>
                        <select
                            :value="act.type || 'action'"
                            @change="updateField(idx, 'type', $event.target.value)"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                        >
                            <option value="action">{{ t('combat.economyTypeAction') }}</option>
                            <option value="bonus">{{ t('combat.economyTypeBonus') }}</option>
                            <option value="reaction">{{ t('combat.economyTypeReaction') }}</option>
                        </select>
                    </div>

                    <div class="col-span-1 sm:col-span-3 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.actionRollTypeLabel') }}</label>
                        <select
                            :value="getRollType(act)"
                            @change="onRollTypeChange(idx, $event.target.value)"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                        >
                            <option value="attack">{{ t('combat.rollTypeAttack') }}</option>
                            <option value="save">{{ t('combat.rollTypeSave') }}</option>
                            <option value="damage">{{ t('combat.rollTypeDamage') }}</option>
                            <option value="heal">{{ t('combat.rollTypeHeal') }}</option>
                            <option value="utility">{{ t('combat.rollTypeUtility') }}</option>
                        </select>
                    </div>

                    <div class="col-span-2 sm:col-span-1 flex justify-end">
                        <button
                            type="button"
                            @click="removeAction(idx)"
                            class="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                            :aria-label="t('bestiary.removeActionAria')"
                        >
                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <!-- Row 2: Dynamic Mechanic Fields -->
                <div
                    v-if="getRollType(act) === 'attack'"
                    class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end"
                >
                    <div class="col-span-1 sm:col-span-3 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocAtkBonusLabel') }}</label>
                        <input
                            :value="act.hit_bonus ?? 0"
                            @input="updateField(idx, 'hit_bonus', parseOptionalInt($event.target.value, 0))"
                            type="number"
                            dir="ltr"
                            min="-20"
                            max="40"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center tabular-nums"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-4 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocDamageLabel') }}</label>
                        <input
                            :value="act.damage_dice || ''"
                            @input="updateField(idx, 'damage_dice', $event.target.value)"
                            type="text"
                            dir="ltr"
                            :placeholder="t('combat.adHocDamagePlaceholder')"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                            :class="!isValidDamageDice(act.damage_dice) ? 'border-rose-500/80' : ''"
                        />
                    </div>
                    <div class="col-span-2 sm:col-span-5 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocTypeLabel') }}</label>
                        <select
                            :value="act.damage_type || ''"
                            @change="updateField(idx, 'damage_type', $event.target.value)"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                        >
                            <option value="">{{ t('combat.adHocTypeNone') }}</option>
                            <option v-for="dtype in STANDARD_DAMAGE_TYPES" :key="dtype" :value="dtype">
                                {{ localizeDamageType(dtype) }}
                            </option>
                        </select>
                    </div>
                </div>

                <div
                    v-else-if="getRollType(act) === 'save'"
                    class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end"
                >
                    <div class="col-span-1 sm:col-span-2 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.saveAbilityLabel') }}</label>
                        <select
                            :value="act.save_ability || 'DEX'"
                            @change="updateField(idx, 'save_ability', $event.target.value)"
                            dir="ltr"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                        >
                            <option v-for="ab in SAVE_ABILITIES" :key="ab" :value="ab">{{ ab }}</option>
                        </select>
                    </div>
                    <div class="col-span-1 sm:col-span-2 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.saveDcLabel') }}</label>
                        <input
                            :value="act.save_dc ?? 12"
                            @input="updateField(idx, 'save_dc', parseOptionalInt($event.target.value, 12))"
                            type="number"
                            dir="ltr"
                            min="1"
                            max="35"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center tabular-nums"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-3 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.diceAmountLabel') }}</label>
                        <input
                            :value="act.damage_dice || ''"
                            @input="updateField(idx, 'damage_dice', $event.target.value)"
                            type="text"
                            dir="ltr"
                            :placeholder="t('combat.adHocDamagePlaceholder')"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                            :class="!isValidDamageDice(act.damage_dice) ? 'border-rose-500/80' : ''"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-3 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocTypeLabel') }}</label>
                        <select
                            :value="act.damage_type || ''"
                            @change="updateField(idx, 'damage_type', $event.target.value)"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                        >
                            <option value="">{{ t('combat.adHocTypeNone') }}</option>
                            <option v-for="dtype in STANDARD_DAMAGE_TYPES" :key="dtype" :value="dtype">
                                {{ localizeDamageType(dtype) }}
                            </option>
                        </select>
                    </div>
                    <div class="col-span-2 sm:col-span-2 flex items-center min-h-[34px]">
                        <label class="inline-flex items-center gap-1.5 text-[10px] font-semibold text-amber-200 cursor-pointer select-none">
                            <input
                                :checked="Boolean(act.save_half_on_success)"
                                @change="updateField(idx, 'save_half_on_success', $event.target.checked)"
                                type="checkbox"
                                class="w-3.5 h-3.5 accent-amber-500"
                            />
                            <span>{{ t('combat.halfOnSaveLabel') }}</span>
                        </label>
                    </div>
                </div>

                <div
                    v-else-if="getRollType(act) === 'damage'"
                    class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end"
                >
                    <div class="col-span-1 sm:col-span-5 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.diceAmountLabel') }}</label>
                        <input
                            :value="act.damage_dice || ''"
                            @input="updateField(idx, 'damage_dice', $event.target.value)"
                            type="text"
                            dir="ltr"
                            :placeholder="t('combat.adHocDamagePlaceholder')"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                            :class="!isValidDamageDice(act.damage_dice) ? 'border-rose-500/80' : ''"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-7 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.adHocTypeLabel') }}</label>
                        <select
                            :value="act.damage_type || ''"
                            @change="updateField(idx, 'damage_type', $event.target.value)"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                        >
                            <option value="">{{ t('combat.adHocTypeNone') }}</option>
                            <option v-for="dtype in STANDARD_DAMAGE_TYPES" :key="dtype" :value="dtype">
                                {{ localizeDamageType(dtype) }}
                            </option>
                        </select>
                    </div>
                </div>

                <div
                    v-else-if="getRollType(act) === 'heal'"
                    class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end"
                >
                    <div class="col-span-1 sm:col-span-6 space-y-0.5">
                        <label class="block text-[10px] text-slate-400">{{ t('combat.diceAmountLabel') }}</label>
                        <input
                            :value="act.damage_dice || ''"
                            @input="updateField(idx, 'damage_dice', $event.target.value)"
                            type="text"
                            dir="ltr"
                            placeholder="2d4+2"
                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                            :class="!isValidDamageDice(act.damage_dice) ? 'border-rose-500/80' : ''"
                        />
                    </div>
                    <div class="col-span-1 sm:col-span-6">
                        <span class="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
                            <AppIcon name="heart" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('combat.healingAutoLabel') }}</span>
                        </span>
                    </div>
                </div>

                <div v-else class="space-y-0.5">
                    <input
                        :value="act.description || ''"
                        @input="updateField(idx, 'description', $event.target.value)"
                        type="text"
                        dir="auto"
                        maxlength="1000"
                        :placeholder="t('combat.utilityNotePlaceholder')"
                        class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                    />
                </div>

                <!-- Quick Dice Chips -->
                <div
                    v-if="getRollType(act) !== 'utility'"
                    class="flex flex-wrap items-center gap-1.5"
                    dir="ltr"
                >
                    <button
                        v-for="chip in QUICK_DICE_CHIPS"
                        :key="chip"
                        type="button"
                        @click="updateField(idx, 'damage_dice', chip)"
                        class="px-2 py-0.5 rounded-md border text-[10px] font-mono font-bold transition cursor-pointer"
                        :class="
                            String(act.damage_dice || '').trim().toLowerCase() === chip
                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                : 'bg-slate-900/90 hover:bg-slate-800 border-slate-800 text-slate-400 hover:text-amber-200'
                        "
                    >
                        {{ chip }}
                    </button>
                </div>

                <!-- Inline Validation Feedback -->
                <p
                    v-if="getRollType(act) !== 'utility' && !isValidDamageDice(act.damage_dice)"
                    class="text-[10px] font-semibold text-rose-300 flex items-center gap-1"
                >
                    <AppIcon name="alert" icon-class="w-3 h-3 shrink-0" />
                    <span>{{ t('combat.invalidDiceError') }}</span>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    DAMAGE_TYPES,
    QUICK_DICE_CHIPS,
    SAVE_ABILITIES,
    inferActionRollType,
    isValidDamageDice,
} from '../utils/combatCalc';

const STANDARD_DAMAGE_TYPES = DAMAGE_TYPES.filter((d) => d !== 'healing');

const { t, localizeDamageType } = useI18n();

const props = defineProps({
    modelValue: {
        type: Array,
        default: () => [],
    },
});

const emit = defineEmits(['update:modelValue']);

let uidSeq = 1;

const getRollType = (act) => inferActionRollType(act);

const parseOptionalInt = (raw, fallback = 0) => {
    if (raw === '' || raw === null || raw === undefined) return fallback;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : fallback;
};

const emitUpdated = (next) => {
    emit('update:modelValue', next);
};

const addAction = () => {
    const next = [
        ...props.modelValue,
        {
            _uid: `mact-${Date.now()}-${uidSeq++}`,
            name: '',
            name_fa: null,
            type: 'action',
            roll_type: 'attack',
            hit_bonus: 0,
            damage_dice: '1d6',
            damage_type: 'slashing',
            save_ability: null,
            save_dc: null,
            save_half_on_success: false,
            description: null,
        },
    ];
    emitUpdated(next);
};

const removeAction = (idx) => {
    const next = props.modelValue.filter((_, i) => i !== idx);
    emitUpdated(next);
};

const updateField = (idx, field, value) => {
    const next = props.modelValue.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
    );
    emitUpdated(next);
};

const onRollTypeChange = (idx, nextType) => {
    const next = props.modelValue.map((item, i) => {
        if (i !== idx) return item;
        const base = { ...item, roll_type: nextType };
        if (nextType === 'attack') {
            base.hit_bonus = base.hit_bonus ?? 0;
            base.damage_type = base.damage_type === 'healing' ? '' : base.damage_type || '';
        } else if (nextType === 'save') {
            base.save_ability = base.save_ability || 'DEX';
            base.save_dc = base.save_dc ?? 12;
            base.save_half_on_success = Boolean(base.save_half_on_success);
            base.damage_type = base.damage_type === 'healing' ? '' : base.damage_type || '';
        } else if (nextType === 'heal') {
            base.damage_type = 'healing';
            base.damage_dice = base.damage_dice || '2d4+2';
        } else if (nextType === 'damage') {
            base.damage_type = base.damage_type === 'healing' ? '' : base.damage_type || '';
        }
        return base;
    });
    emitUpdated(next);
};
</script>
