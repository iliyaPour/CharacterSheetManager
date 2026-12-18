<template>
    <div
        class="rounded-2xl border p-3.5 sm:p-4 transition text-start"
        :class="
            primaryActionLocked && isBonusOrReaction
                ? 'bg-sky-950/25 border-sky-400/80 ring-2 ring-sky-400/65 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)]'
                : primaryActionLocked
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-50'
                  : item.equipped
                    ? 'bg-slate-950/90 border-amber-500/35 shadow-[0_6px_24px_-12px_rgba(245,158,11,0.25)]'
                    : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-700'
        "
    >
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
            <!-- Left: Item Identity & Badges -->
            <div class="space-y-2 min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                    <h4 class="font-display font-bold text-sm sm:text-base text-white break-words min-w-0">
                        {{ localizeItemName(item) }}
                    </h4>

                    <span
                        v-if="item.magic_bonus"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums"
                    >
                        {{ formatSignedMod(item.magic_bonus) }}
                    </span>

                    <span
                        v-if="!compact"
                        class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300"
                    >
                        {{ localizeItemType(item.type) }}
                    </span>

                    <span
                        v-if="!compact"
                        class="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
                        :class="sourceBadgeClass"
                    >
                        {{ sourceLabel }}
                    </span>

                    <span
                        v-if="item.ac_bonus"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block tabular-nums"
                    >
                        {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                    </span>
                </div>

                <!-- Live Calculated Combat Readout -->
                <div
                    v-if="calc.isWeaponLike || calc.damageFormula"
                    class="flex flex-wrap items-center gap-2 text-xs"
                >
                    <span
                        v-if="calc.isWeaponLike"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                    >
                        <span class="text-slate-400">{{ t('equipment.attackLabel') }}:</span>
                        <strong dir="ltr" class="font-mono font-bold text-amber-300 inline-block tabular-nums">
                            {{ calc.formattedAttack }}
                        </strong>
                    </span>

                    <span
                        v-if="calc.damageFormula"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200"
                    >
                        <span class="text-rose-300/80">{{ t('equipment.damageLabel') }}:</span>
                        <strong dir="ltr" class="font-mono font-bold text-rose-300 inline-block tabular-nums">
                            {{ calc.damageFormula }}
                        </strong>
                        <span v-if="item.damage_type" class="text-rose-200/90">
                            {{ localizeDamageType(item.damage_type) }}
                        </span>
                    </span>
                </div>

                <!-- Properties & Description -->
                <div v-if="!compact && (item.properties?.length || localizeItemDesc(item))" class="space-y-1.5">
                    <div v-if="item.properties?.length" class="flex flex-wrap gap-1">
                        <span
                            v-for="prop in item.properties"
                            :key="prop"
                            class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                        >
                            {{ localizeProperty(prop) }}
                        </span>
                    </div>
                    <p v-if="localizeItemDesc(item)" class="text-xs text-slate-400 leading-relaxed">
                        {{ localizeItemDesc(item) }}
                    </p>
                </div>
            </div>

            <!-- Right: Roll Buttons & Controls -->
            <div class="flex flex-wrap items-center gap-2">
                <!-- One-Click Attack & Damage Roll Buttons -->
                <button
                    v-if="calc.isWeaponLike"
                    type="button"
                    :disabled="primaryActionLocked && !isBonusOrReaction"
                    @click="$emit('rollAttack', item)"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                    <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('equipment.rollAttackBtn') }}</span>
                    <span dir="ltr" class="font-mono tabular-nums inline-block opacity-90">
                        ({{ calc.formattedAttack }})
                    </span>
                </button>

                <button
                    v-if="calc.parsedDice"
                    type="button"
                    :disabled="primaryActionLocked && !isBonusOrReaction"
                    @click="$emit('rollDamage', item)"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/40 text-rose-300 hover:text-white text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                    <AppIcon name="flame" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('equipment.rollDamageBtn') }}</span>
                </button>

                <!-- Gear Management Controls (Full Inventory View) -->
                <template v-if="!compact">
                    <!-- Quantity Stepper / Read-only Qty -->
                    <div
                        dir="ltr"
                        class="inline-flex items-center rounded-xl bg-slate-900 border border-slate-800 px-1 py-0.5 text-xs font-mono font-bold tabular-nums"
                    >
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('adjustQty', { uid: item.uid, delta: -1 })"
                            class="w-6 h-6 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition cursor-pointer"
                            :aria-label="t('equipment.decreaseQtyAria')"
                        >
                            −
                        </button>
                        <span class="px-2 text-slate-200">×{{ item.quantity || 1 }}</span>
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('adjustQty', { uid: item.uid, delta: 1 })"
                            class="w-6 h-6 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition cursor-pointer"
                            :aria-label="t('equipment.increaseQtyAria')"
                        >
                            +
                        </button>
                    </div>

                    <!-- Equipped Toggle -->
                    <label
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 select-none"
                        :class="canEdit ? 'cursor-pointer hover:border-amber-500/40' : 'opacity-75 cursor-default'"
                    >
                        <input
                            type="checkbox"
                            :checked="!!item.equipped"
                            :disabled="!canEdit"
                            @change="$emit('toggleEquipped', item.uid)"
                            class="w-3.5 h-3.5 rounded accent-amber-500"
                        />
                        <span>{{ t('equipment.equippedToggle') }}</span>
                    </label>

                    <!-- Proficient Toggle (for weapon-like items) -->
                    <label
                        v-if="calc.isWeaponLike"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 select-none"
                        :class="canEdit ? 'cursor-pointer hover:border-amber-500/40' : 'opacity-75 cursor-default'"
                    >
                        <input
                            type="checkbox"
                            :checked="item.proficient !== false"
                            :disabled="!canEdit"
                            @change="$emit('toggleProficient', item.uid)"
                            class="w-3.5 h-3.5 rounded accent-amber-500"
                        />
                        <span>{{ t('equipment.proficientToggle') }}</span>
                    </label>

                    <!-- Remove Button -->
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('remove', item.uid)"
                        class="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                        :title="t('equipment.removeTitle')"
                    >
                        <AppIcon name="trash" icon-class="w-4 h-4" />
                    </button>
                </template>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { calculateWeaponStats, formatSignedMod } from '../utils/combatCalc';

const {
    t,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeDamageType,
    localizeProperty,
} = useI18n();

const props = defineProps({
    item: {
        type: Object,
        required: true,
    },
    stats: {
        type: Object,
        required: true,
    },
    profBonus: {
        type: Number,
        default: 2,
    },
    canEdit: {
        type: Boolean,
        default: false,
    },
    compact: {
        type: Boolean,
        default: false,
    },
    primaryActionLocked: {
        type: Boolean,
        default: false,
    },
});

defineEmits(['rollAttack', 'rollDamage', 'adjustQty', 'toggleEquipped', 'toggleProficient', 'remove']);

const calc = computed(() => calculateWeaponStats(props.item, props.stats, props.profBonus));

const isBonusOrReaction = computed(() => {
    const propsList = Array.isArray(props.item?.properties) ? props.item.properties : [];
    const hasTag = propsList.some((p) => /bonus|reaction/i.test(String(p)));
    const nameHasTag = /bonus|reaction/i.test(String(props.item?.name || ''));
    return hasTag || nameHasTag;
});

const sourceLabel = computed(() => {
    if (props.item.source === 'homebrew') return t('equipment.sourceHomebrew');
    if (props.item.source === 'custom') return t('equipment.sourceCustom');
    return t('equipment.sourceSrd');
});

const sourceBadgeClass = computed(() => {
    if (props.item.source === 'homebrew') {
        return 'bg-amber-500/10 border-amber-500/30 text-amber-300';
    }
    if (props.item.source === 'custom') {
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300';
    }
    return 'bg-slate-900 border-slate-800 text-slate-400';
});
</script>
