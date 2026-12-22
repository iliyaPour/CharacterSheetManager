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
                    class="fantasy-card w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-rose-500/40 overflow-hidden shadow-2xl"
                    role="dialog"
                    aria-modal="true"
                    :aria-label="t('combat.modalTitle')"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 bg-slate-900/75 flex items-center justify-between gap-3 shrink-0">
                        <div class="flex items-center gap-3 text-start min-w-0">
                            <span class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-400 flex items-center justify-center shrink-0">
                                <AppIcon name="sword" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                    {{ t('combat.modalTitle') }}
                                </h2>
                                <p class="text-[11px] sm:text-xs text-slate-400 truncate">
                                    {{ t('combat.modalSubtitle') }}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-5 h-5" />
                        </button>
                    </div>

                    <!-- Body -->
                    <form @submit.prevent="submitStart" class="p-4 sm:p-6 flex-1 min-h-0 overflow-y-auto space-y-5 text-start">
                        <div
                            v-if="error"
                            class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs flex items-start gap-2"
                        >
                            <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <span>{{ error }}</span>
                        </div>

                        <!-- Party Auto-Include Pill -->
                        <div class="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2.5 text-xs text-emerald-200 flex items-center gap-2">
                            <AppIcon name="users" icon-class="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{{ t('combat.partyIncludedNote', { count: partyCount }) }}</span>
                        </div>

                        <!-- Campaign Bestiary Picker -->
                        <div class="space-y-2.5">
                            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                <AppIcon name="skull" icon-class="w-4 h-4 text-rose-400" />
                                <span>{{ t('combat.bestiaryPickTitle') }}</span>
                            </h3>

                            <div
                                v-if="selections.length === 0"
                                class="rounded-xl border border-dashed border-slate-800 bg-slate-950/50 p-4 text-center text-xs text-slate-400"
                            >
                                {{ t('combat.bestiaryEmpty') }}
                            </div>

                            <div v-else class="space-y-2 max-h-60 overflow-y-auto pe-1">
                                <div
                                    v-for="row in selections"
                                    :key="row.monster.id"
                                    class="rounded-xl bg-slate-950/80 border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
                                    :class="
                                        row.count > 0
                                            ? 'border-amber-500/45 bg-amber-500/5'
                                            : 'border-slate-800/90'
                                    "
                                >
                                    <div class="flex items-center gap-3 min-w-0">
                                        <div class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center shrink-0">
                                            <img
                                                v-if="row.monster.image_url"
                                                :src="row.monster.image_url"
                                                :alt="row.monster.name"
                                                class="w-full h-full object-cover"
                                            />
                                            <AppIcon v-else name="skull" icon-class="w-5 h-5 text-rose-400/75" />
                                        </div>
                                        <div class="min-w-0 space-y-1">
                                            <div class="flex flex-wrap items-center gap-2">
                                                <span class="font-display text-sm font-bold text-white truncate">
                                                    {{ localizeItemName(row.monster) }}
                                                </span>
                                                <span
                                                    v-if="row.monster.is_boss"
                                                    class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/45 text-rose-200"
                                                >
                                                    <AppIcon name="crown" icon-class="w-2.5 h-2.5 text-amber-300" />
                                                    <span>{{ t('bestiary.bossBadge') }}</span>
                                                </span>
                                            </div>
                                            <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-mono tabular-nums" dir="ltr">
                                                <span class="text-rose-300">{{ t('bestiary.hpShort') }} {{ row.monster.hp_max }}</span>
                                                <span class="text-slate-600">•</span>
                                                <span class="text-sky-300">{{ t('bestiary.acShort') }} {{ row.monster.ac }}</span>
                                                <span class="text-slate-600">•</span>
                                                <span class="text-amber-300">
                                                    {{ t('bestiary.initShort') }} {{ row.monster.initiative_bonus >= 0 ? `+${row.monster.initiative_bonus}` : row.monster.initiative_bonus }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                                        <button
                                            v-if="row.count > 0"
                                            type="button"
                                            @click="row.is_hidden = !row.is_hidden"
                                            class="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition cursor-pointer"
                                            :class="
                                                row.is_hidden
                                                    ? 'bg-violet-500/20 border-violet-400/60 text-violet-200'
                                                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                                            "
                                        >
                                            <AppIcon :name="row.is_hidden ? 'eye-off' : 'eye'" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('combat.hiddenToggle') }}</span>
                                        </button>

                                        <div class="inline-flex items-center rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
                                            <button
                                                type="button"
                                                @click="row.count = Math.max(0, row.count - 1)"
                                                class="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-300 hover:bg-slate-800 transition cursor-pointer"
                                            >
                                                <AppIcon name="minus" icon-class="w-3.5 h-3.5" />
                                            </button>
                                            <span dir="ltr" class="w-8 text-center font-mono text-sm font-bold tabular-nums text-white inline-block">
                                                {{ row.count }}
                                            </span>
                                            <button
                                                type="button"
                                                @click="row.count = Math.min(20, row.count + 1)"
                                                class="min-w-[36px] min-h-[36px] flex items-center justify-center text-amber-300 hover:bg-slate-800 transition cursor-pointer"
                                            >
                                                <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Quick Inline Enemy -->
                        <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-3.5 space-y-3">
                            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">
                                {{ t('combat.quickEnemyTitle') }}
                            </h3>

                            <div class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end">
                                <div class="col-span-2 sm:col-span-4">
                                    <input
                                        v-model.trim="inlineDraft.name"
                                        type="text"
                                        dir="auto"
                                        :placeholder="t('combat.quickEnemyNamePlaceholder')"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"
                                    />
                                </div>
                                <div class="sm:col-span-2">
                                    <label class="block text-[10px] text-slate-500 mb-0.5">{{ t('bestiary.hpShort') }}</label>
                                    <input
                                        v-model.number="inlineDraft.hp_max"
                                        type="number"
                                        dir="ltr"
                                        min="1"
                                        max="9999"
                                        class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center tabular-nums"
                                    />
                                </div>
                                <div class="sm:col-span-2">
                                    <label class="block text-[10px] text-slate-500 mb-0.5">{{ t('bestiary.acShort') }}</label>
                                    <input
                                        v-model.number="inlineDraft.ac"
                                        type="number"
                                        dir="ltr"
                                        min="1"
                                        max="50"
                                        class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center tabular-nums"
                                    />
                                </div>
                                <div class="sm:col-span-2">
                                    <label class="block text-[10px] text-slate-500 mb-0.5">{{ t('bestiary.initShort') }}</label>
                                    <input
                                        v-model.number="inlineDraft.initiative_bonus"
                                        type="number"
                                        dir="ltr"
                                        min="-20"
                                        max="30"
                                        class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center tabular-nums"
                                    />
                                </div>
                                <div class="col-span-2 sm:col-span-2">
                                    <button
                                        type="button"
                                        :disabled="!inlineDraft.name"
                                        @click="addInlineEnemy"
                                        class="w-full min-h-[38px] px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                                    >
                                        {{ t('combat.addQuickEnemyBtn') }}
                                    </button>
                                </div>
                            </div>

                            <!-- Optional Default Attack Row -->
                            <div class="rounded-xl bg-slate-900/60 border border-slate-800/80 p-2.5 space-y-1.5">
                                <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    {{ t('combat.defaultAttackOptionalTitle') }}
                                </p>
                                <div class="grid grid-cols-2 sm:grid-cols-12 gap-2 items-end">
                                    <div class="col-span-2 sm:col-span-4 space-y-0.5">
                                        <label class="block text-[10px] text-slate-500">{{ t('combat.adHocNameLabel') }}</label>
                                        <input
                                            v-model.trim="inlineDraft.attack_name"
                                            type="text"
                                            dir="auto"
                                            :placeholder="t('combat.defaultAttackNamePlaceholder')"
                                            class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                                        />
                                    </div>
                                    <div class="col-span-1 sm:col-span-2 space-y-0.5">
                                        <label class="block text-[10px] text-slate-500">{{ t('combat.adHocAtkBonusLabel') }}</label>
                                        <input
                                            v-model.number="inlineDraft.attack_hit_bonus"
                                            type="number"
                                            dir="ltr"
                                            min="-20"
                                            max="40"
                                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center tabular-nums"
                                        />
                                    </div>
                                    <div class="col-span-1 sm:col-span-3 space-y-0.5">
                                        <label class="block text-[10px] text-slate-500">{{ t('combat.adHocDamageLabel') }}</label>
                                        <input
                                            v-model.trim="inlineDraft.attack_damage_dice"
                                            type="text"
                                            dir="ltr"
                                            :placeholder="t('combat.adHocDamagePlaceholder')"
                                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs font-mono text-center"
                                        />
                                    </div>
                                    <div class="col-span-2 sm:col-span-3 space-y-0.5">
                                        <label class="block text-[10px] text-slate-500">{{ t('combat.adHocTypeLabel') }}</label>
                                        <select
                                            v-model="inlineDraft.attack_damage_type"
                                            class="fantasy-input w-full px-2 py-1.5 rounded-lg text-xs"
                                        >
                                            <option value="">{{ t('combat.adHocTypeNone') }}</option>
                                            <option
                                                v-for="dtype in MONSTER_DAMAGE_TYPES"
                                                :key="dtype"
                                                :value="dtype"
                                            >
                                                {{ localizeDamageType(dtype) }}
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div v-if="inlineEnemies.length > 0" class="flex flex-wrap gap-2 pt-1">
                                <span
                                    v-for="(foe, idx) in inlineEnemies"
                                    :key="foe._uid"
                                    class="inline-flex items-center gap-2 text-xs ps-2.5 pe-1.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-200"
                                >
                                    <span class="font-semibold">{{ foe.name }}</span>
                                    <span dir="ltr" class="font-mono text-[10px] text-slate-400">
                                        HP {{ foe.hp_max }} • AC {{ foe.ac }}
                                    </span>
                                    <span
                                        v-if="foe.actions && foe.actions.length > 0"
                                        dir="ltr"
                                        class="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300"
                                    >
                                        {{ foe.actions[0].name }}
                                        {{ foe.actions[0].hit_bonus >= 0 ? `+${foe.actions[0].hit_bonus}` : foe.actions[0].hit_bonus }}
                                        <template v-if="foe.actions[0].damage_dice"> · {{ foe.actions[0].damage_dice }}</template>
                                    </span>
                                    <button
                                        type="button"
                                        @click="inlineEnemies.splice(idx, 1)"
                                        class="p-0.5 rounded-full text-slate-400 hover:text-rose-400 cursor-pointer"
                                    >
                                        <AppIcon name="x" icon-class="w-3 h-3" />
                                    </button>
                                </span>
                            </div>
                        </div>

                        <!-- Auto-Roll Initiative Toggle -->
                        <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-3.5 sm:p-4 flex items-center justify-between gap-4">
                            <div class="min-w-0">
                                <p class="text-xs sm:text-sm font-bold text-slate-100 flex items-center gap-2">
                                    <AppIcon name="d20" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                                    <span>{{ t('combat.autoRollLabel') }}</span>
                                </p>
                                <p class="text-[11px] text-slate-400 mt-0.5">
                                    {{ autoRoll ? t('combat.autoRollHint') : t('combat.manualInitNote') }}
                                </p>
                            </div>

                            <button
                                type="button"
                                role="switch"
                                :aria-checked="autoRoll"
                                @click="autoRoll = !autoRoll"
                                class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer"
                                :aria-label="t('combat.autoRollLabel')"
                            >
                                <span
                                    class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                    :class="
                                        autoRoll
                                            ? 'bg-emerald-500/85 border-emerald-400'
                                            : 'bg-slate-800 border-slate-700'
                                    "
                                >
                                    <span
                                        class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                        :class="
                                            autoRoll
                                                ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                : 'ltr:translate-x-1 rtl:-translate-x-1'
                                        "
                                    ></span>
                                </span>
                            </button>
                        </div>

                        <!-- Footer Buttons -->
                        <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2 border-t border-slate-800/80">
                            <button
                                type="button"
                                @click="$emit('close')"
                                class="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium transition cursor-pointer"
                            >
                                {{ t('common.cancel') }}
                            </button>
                            <button
                                type="submit"
                                :disabled="starting"
                                class="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 via-rose-400 to-amber-400 hover:from-rose-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition disabled:opacity-50 cursor-pointer shadow-lg"
                            >
                                <AppIcon name="sword" icon-class="w-4 h-4" />
                                <span>{{ starting ? t('combat.startingBtn') : t('combat.enterFightBtn') }}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onUnmounted } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { DAMAGE_TYPES } from '../utils/combatCalc';

const MONSTER_DAMAGE_TYPES = DAMAGE_TYPES.filter((d) => d !== 'healing');

const { t, localizeItemName, localizeDamageType, translateApiMessage } = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    campaignId: {
        type: [Number, String],
        required: true,
    },
    monsters: {
        type: Array,
        default: () => [],
    },
    partyCount: {
        type: Number,
        default: 0,
    },
    defaultAutoRoll: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['close', 'started']);

const selections = ref([]);
const inlineEnemies = ref([]);
const autoRoll = ref(props.defaultAutoRoll);
const starting = ref(false);
const error = ref('');
let inlineUid = 1;

const inlineDraft = reactive({
    name: '',
    hp_max: 15,
    ac: 12,
    initiative_bonus: 1,
    attack_name: '',
    attack_hit_bonus: 0,
    attack_damage_dice: '',
    attack_damage_type: '',
});

const resetModal = () => {
    error.value = '';
    autoRoll.value = Boolean(props.defaultAutoRoll);
    selections.value = (props.monsters || []).map((monster) => ({
        monster,
        count: 0,
        is_hidden: false,
    }));
    inlineEnemies.value = [];
    inlineDraft.name = '';
    inlineDraft.hp_max = 15;
    inlineDraft.ac = 12;
    inlineDraft.initiative_bonus = 1;
    inlineDraft.attack_name = '';
    inlineDraft.attack_hit_bonus = 0;
    inlineDraft.attack_damage_dice = '';
    inlineDraft.attack_damage_type = '';
};

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) resetModal();
    }
);

const addInlineEnemy = () => {
    if (!inlineDraft.name) return;
    const hasAttack = Boolean(inlineDraft.attack_name || inlineDraft.attack_damage_dice);
    const actions = hasAttack
        ? [
              {
                  name: inlineDraft.attack_name || t('combat.adHocNamePlaceholder'),
                  type: 'action',
                  hit_bonus: Number(inlineDraft.attack_hit_bonus) || 0,
                  damage_dice: inlineDraft.attack_damage_dice || null,
                  damage_type: inlineDraft.attack_damage_type || null,
              },
          ]
        : [];
    inlineEnemies.value.push({
        _uid: `inline-${inlineUid++}`,
        name: inlineDraft.name,
        hp_max: Math.max(1, Number(inlineDraft.hp_max) || 10),
        ac: Math.max(1, Number(inlineDraft.ac) || 10),
        initiative_bonus: Number(inlineDraft.initiative_bonus) || 0,
        is_boss: false,
        is_hidden: false,
        actions,
    });
    inlineDraft.name = '';
    inlineDraft.attack_name = '';
    inlineDraft.attack_hit_bonus = 0;
    inlineDraft.attack_damage_dice = '';
    inlineDraft.attack_damage_type = '';
};

const submitStart = async () => {
    starting.value = true;
    error.value = '';

    const monstersPayload = [
        ...selections.value
            .filter((row) => row.count > 0)
            .map((row) => ({
                monster_id: row.monster.id,
                count: row.count,
                is_hidden: row.is_hidden,
            })),
        ...inlineEnemies.value.map((foe) => ({
            name: foe.name,
            hp_max: foe.hp_max,
            ac: foe.ac,
            initiative_bonus: foe.initiative_bonus,
            is_boss: foe.is_boss,
            is_hidden: foe.is_hidden,
            ...(foe.actions && foe.actions.length > 0 ? { actions: foe.actions } : {}),
        })),
    ];

    try {
        const { data } = await api.post(`/campaigns/${props.campaignId}/combat/start`, {
            auto_roll: autoRoll.value,
            monsters: monstersPayload,
        });
        emit('started', data);
    } catch (err) {
        error.value = translateApiMessage(err.response?.data?.message, 'combat.startError');
    } finally {
        starting.value = false;
    }
};

const handleKeydown = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>
