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
                                    class="rounded-xl bg-slate-950/80 border p-3 space-y-2.5 transition"
                                    :class="
                                        row.count > 0
                                            ? 'border-amber-500/45 bg-amber-500/5'
                                            : 'border-slate-800/90'
                                    "
                                >
                                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                                                    <span
                                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full border"
                                                        :class="
                                                            row.actions.length > 0
                                                                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                                                                : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                                                        "
                                                    >
                                                        {{ formatActionCount(row.actions.length) }}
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

                                        <div class="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
                                            <button
                                                v-if="row.count > 0"
                                                type="button"
                                                @click="toggleBestiaryActionsEditor(row)"
                                                class="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition cursor-pointer"
                                                :class="
                                                    row.editingActions
                                                        ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
                                                "
                                            >
                                                <AppIcon name="sword" icon-class="w-3 h-3" />
                                                <span>{{ row.editingActions ? t('combat.hideActionsBtn') : t('combat.editActionsBtn') }}</span>
                                            </button>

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

                                    <!-- Encounter-Only Action Override Editor -->
                                    <div
                                        v-if="row.count > 0 && row.editingActions"
                                        class="pt-2.5 border-t border-slate-800/80"
                                    >
                                        <MonsterActionBuilder
                                            :model-value="row.actions"
                                            @update:model-value="updateBestiaryRowActions(row, $event)"
                                        />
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

                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <label class="inline-flex items-center gap-2 cursor-pointer text-xs text-rose-200 font-semibold select-none">
                                    <input
                                        v-model="inlineDraft.is_boss"
                                        type="checkbox"
                                        class="w-4 h-4 accent-rose-500"
                                    />
                                    <span>{{ t('combat.dmBossToggle') }}</span>
                                </label>
                                <label class="inline-flex items-center gap-2 cursor-pointer text-xs text-amber-200 font-semibold select-none">
                                    <input
                                        v-model="inlineDraft.save_to_bestiary"
                                        type="checkbox"
                                        class="w-4 h-4 accent-amber-500"
                                    />
                                    <span>{{ t('combat.saveToBestiaryLabel') }}</span>
                                </label>
                            </div>

                            <!-- Multi-Action & Dice Builder -->
                            <div class="rounded-xl bg-slate-900/60 border border-slate-800/80 p-3">
                                <MonsterActionBuilder v-model="inlineDraft.actions" />
                            </div>

                            <!-- Staged Quick-Add Enemies -->
                            <div v-if="inlineEnemies.length > 0" class="space-y-2 pt-1">
                                <div
                                    v-for="(foe, idx) in inlineEnemies"
                                    :key="foe._uid"
                                    class="rounded-xl bg-slate-900/90 border border-slate-700/90 p-2.5 space-y-2"
                                >
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <div class="flex flex-wrap items-center gap-2 min-w-0">
                                            <span class="font-semibold text-xs text-white">{{ foe.name }}</span>
                                            <span
                                                v-if="foe.is_boss"
                                                class="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-200"
                                            >
                                                <AppIcon name="crown" icon-class="w-2.5 h-2.5 text-amber-300" />
                                                <span>{{ t('bestiary.bossBadge') }}</span>
                                            </span>
                                            <span dir="ltr" class="font-mono text-[10px] text-slate-400">
                                                HP {{ foe.hp_max }} • AC {{ foe.ac }}
                                            </span>
                                            <span
                                                class="text-[10px] font-bold px-2 py-0.5 rounded-full border"
                                                :class="
                                                    foe.actions.length > 0
                                                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                                                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                                                "
                                            >
                                                {{ formatActionCount(foe.actions.length) }}
                                            </span>
                                            <span
                                                v-if="foe.save_to_bestiary"
                                                class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-200"
                                            >
                                                {{ t('combat.savedToBestiaryBadge') }}
                                            </span>
                                        </div>

                                        <div class="flex items-center gap-1.5 shrink-0">
                                            <button
                                                type="button"
                                                @click="foe.editingActions = !foe.editingActions"
                                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold transition cursor-pointer"
                                                :class="
                                                    foe.editingActions
                                                        ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                        : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
                                                "
                                            >
                                                <AppIcon name="sword" icon-class="w-3 h-3" />
                                                <span>{{ foe.editingActions ? t('combat.hideActionsBtn') : t('combat.editActionsBtn') }}</span>
                                            </button>
                                            <button
                                                type="button"
                                                @click="foe.is_hidden = !foe.is_hidden"
                                                class="p-1.5 rounded-lg border transition cursor-pointer"
                                                :class="
                                                    foe.is_hidden
                                                        ? 'bg-violet-500/20 border-violet-400/60 text-violet-200'
                                                        : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-slate-200'
                                                "
                                                :title="t('combat.hiddenToggle')"
                                            >
                                                <AppIcon :name="foe.is_hidden ? 'eye-off' : 'eye'" icon-class="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                @click="inlineEnemies.splice(idx, 1)"
                                                class="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                                            >
                                                <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div v-if="foe.editingActions" class="pt-2 border-t border-slate-800">
                                        <MonsterActionBuilder v-model="foe.actions" />
                                    </div>
                                </div>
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
import MonsterActionBuilder from './MonsterActionBuilder.vue';
import { useI18n } from '../composables/useI18n';
import {
    deepCloneActions,
    inferActionRollType,
    isValidDamageDice,
    normalizeMonsterAction,
} from '../utils/combatCalc';

const { t, localizeItemName, translateApiMessage } = useI18n();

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
    is_boss: false,
    save_to_bestiary: false,
    actions: [],
});

const formatActionCount = (count) => {
    if (!count || count <= 0) return t('combat.noActionsPill');
    if (count === 1) return t('combat.singleActionPill');
    return t('combat.actionsCountPill', { count });
};

const validateActionList = (actions = []) => {
    for (const act of actions) {
        if (!String(act?.name || '').trim()) {
            return t('combat.missingActionNameError');
        }
        if (inferActionRollType(act) !== 'utility' && !isValidDamageDice(act?.damage_dice)) {
            return t('combat.invalidDiceError');
        }
    }
    return '';
};

const toggleBestiaryActionsEditor = (row) => {
    row.editingActions = !row.editingActions;
};

const updateBestiaryRowActions = (row, nextActions) => {
    row.actions = nextActions;
    row.actionsOverridden = true;
};

const resetModal = () => {
    error.value = '';
    autoRoll.value = Boolean(props.defaultAutoRoll);
    selections.value = (props.monsters || []).map((monster) => ({
        monster,
        count: 0,
        is_hidden: false,
        editingActions: false,
        actionsOverridden: false,
        actions: deepCloneActions(monster.actions || []).map((a, idx) => ({
            ...a,
            _uid: `bst-${monster.id}-${idx}-${Date.now()}`,
        })),
    }));
    inlineEnemies.value = [];
    inlineDraft.name = '';
    inlineDraft.hp_max = 15;
    inlineDraft.ac = 12;
    inlineDraft.initiative_bonus = 1;
    inlineDraft.is_boss = false;
    inlineDraft.save_to_bestiary = false;
    inlineDraft.actions = [];
};

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) resetModal();
    }
);

const addInlineEnemy = () => {
    if (!inlineDraft.name) return;
    const validationErr = validateActionList(inlineDraft.actions);
    if (validationErr) {
        error.value = validationErr;
        return;
    }
    error.value = '';

    inlineEnemies.value.push({
        _uid: `inline-${inlineUid++}`,
        name: inlineDraft.name,
        hp_max: Math.max(1, Number(inlineDraft.hp_max) || 10),
        ac: Math.max(1, Number(inlineDraft.ac) || 10),
        initiative_bonus: Number(inlineDraft.initiative_bonus) || 0,
        is_boss: Boolean(inlineDraft.is_boss),
        is_hidden: false,
        save_to_bestiary: Boolean(inlineDraft.save_to_bestiary),
        editingActions: false,
        actions: deepCloneActions(inlineDraft.actions).map((a, idx) => ({
            ...a,
            _uid: `inl-${inlineUid}-${idx}`,
        })),
    });
    inlineDraft.name = '';
    inlineDraft.is_boss = false;
    inlineDraft.save_to_bestiary = false;
    inlineDraft.actions = [];
};

const submitStart = async () => {
    error.value = '';

    // Validate all staged bestiary & inline action lists before submitting
    for (const row of selections.value) {
        if (row.count > 0 && row.actionsOverridden) {
            const errMsg = validateActionList(row.actions);
            if (errMsg) {
                error.value = errMsg;
                row.editingActions = true;
                return;
            }
        }
    }
    for (const foe of inlineEnemies.value) {
        const errMsg = validateActionList(foe.actions);
        if (errMsg) {
            error.value = errMsg;
            foe.editingActions = true;
            return;
        }
    }

    starting.value = true;

    const monstersPayload = [
        ...selections.value
            .filter((row) => row.count > 0)
            .map((row) => ({
                monster_id: row.monster.id,
                count: row.count,
                is_hidden: row.is_hidden,
                ...(row.actionsOverridden
                    ? { actions: row.actions.map((a) => normalizeMonsterAction(a)) }
                    : {}),
            })),
        ...inlineEnemies.value.map((foe) => ({
            name: foe.name,
            hp_max: foe.hp_max,
            ac: foe.ac,
            initiative_bonus: foe.initiative_bonus,
            is_boss: foe.is_boss,
            is_hidden: foe.is_hidden,
            save_to_bestiary: Boolean(foe.save_to_bestiary),
            actions: foe.actions.map((a) => normalizeMonsterAction(a)),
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
