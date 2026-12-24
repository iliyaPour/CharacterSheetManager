<template>
    <Teleport to="body">
        <div
            v-if="open"
            class="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            @click.self="$emit('close')"
        >
            <div class="fantasy-card w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-teal-400/45 bg-slate-950 overflow-hidden shadow-2xl">
                <!-- Header -->
                <div class="px-4 sm:px-5 py-3.5 border-b border-slate-800/90 bg-slate-900/75 flex items-center justify-between gap-2 shrink-0">
                    <div class="flex items-center gap-2.5 text-start min-w-0">
                        <span class="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/40 text-teal-300 flex items-center justify-center shrink-0">
                            <AppIcon name="shield" icon-class="w-4 h-4" />
                        </span>
                        <div class="min-w-0">
                            <h3 class="font-display text-base font-bold text-teal-200 truncate">
                                {{ t('allies.modalTitle') }}
                            </h3>
                            <p class="text-[11px] text-slate-400 truncate">
                                {{ t('allies.modalSubtitle') }}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        @click="$emit('close')"
                        class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                        :aria-label="t('common.cancel')"
                    >
                        <AppIcon name="x" icon-class="w-4 h-4" />
                    </button>
                </div>

                <!-- Body -->
                <form @submit.prevent="submit" class="p-4 sm:p-5 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                    <!-- Owner Sheet Picker (when multiple sheets available) -->
                    <div v-if="ownerOptions.length > 0" class="space-y-1">
                        <label class="block text-[11px] font-semibold text-slate-300">
                            {{ t('allies.ownerSheetLabel') }}
                        </label>
                        <select
                            v-model="form.owner_sheet_id"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"
                        >
                            <option v-for="s in ownerOptions" :key="s.id" :value="s.id">
                                {{ s.name }} ({{ s.class || 'Adventurer' }} L{{ s.level || 1 }})
                            </option>
                        </select>
                    </div>

                    <!-- One-Click Artificer Construct Presets -->
                    <div class="space-y-2">
                        <p class="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                            {{ t('allies.artificerPresetsTitle') }}
                        </p>
                        <div class="grid sm:grid-cols-3 gap-2">
                            <button
                                v-for="preset in artificerPresets"
                                :key="preset.key"
                                type="button"
                                @click="applyPreset(preset)"
                                class="rounded-xl p-2.5 border text-start transition cursor-pointer"
                                :class="
                                    activePresetKey === preset.key
                                        ? 'bg-teal-500/20 border-teal-400 text-teal-100'
                                        : 'bg-slate-900/80 border-slate-800 hover:border-teal-400/50 text-slate-200'
                                "
                            >
                                <p class="text-xs font-bold">{{ preset.label }}</p>
                                <p dir="ltr" class="text-[10px] font-mono text-teal-300 mt-0.5">
                                    HP {{ preset.hp_max }} • AC {{ preset.ac }}
                                </p>
                            </button>
                        </div>
                    </div>

                    <!-- Custom Summon / Beast Form -->
                    <div class="grid grid-cols-2 sm:grid-cols-12 gap-2.5">
                        <div class="col-span-2 sm:col-span-5 space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('allies.nameLabel') }}</label>
                            <input
                                v-model.trim="form.name"
                                type="text"
                                dir="auto"
                                required
                                :placeholder="t('allies.namePlaceholder')"
                                class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"
                            />
                        </div>
                        <div class="col-span-1 sm:col-span-2 space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('bestiary.hpShort') }}</label>
                            <input
                                v-model.number="form.hp_max"
                                type="number"
                                dir="ltr"
                                min="1"
                                max="9999"
                                required
                                class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center"
                            />
                        </div>
                        <div class="col-span-1 sm:col-span-2 space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('bestiary.acShort') }}</label>
                            <input
                                v-model.number="form.ac"
                                type="number"
                                dir="ltr"
                                min="1"
                                max="50"
                                required
                                class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center"
                            />
                        </div>
                        <div class="col-span-1 sm:col-span-1 space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('combat.dmCountLabel') }}</label>
                            <input
                                v-model.number="form.count"
                                type="number"
                                dir="ltr"
                                min="1"
                                max="8"
                                required
                                class="fantasy-input w-full px-1.5 py-2 rounded-xl text-xs font-mono text-center"
                            />
                        </div>
                        <div class="col-span-1 sm:col-span-2 space-y-1">
                            <label class="block text-[11px] font-semibold text-slate-300">{{ t('bestiary.initShort') }}</label>
                            <input
                                v-model.number="form.initiative_bonus"
                                type="number"
                                dir="ltr"
                                min="-10"
                                max="20"
                                class="fantasy-input w-full px-2 py-2 rounded-xl text-xs font-mono text-center"
                            />
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center gap-4 text-xs">
                        <label class="inline-flex items-center gap-2 cursor-pointer text-teal-200 font-semibold">
                            <input v-model="form.follow_owner_turn" type="checkbox" class="w-4 h-4 accent-teal-400" />
                            <span>{{ t('allies.followOwnerTurnLabel') }}</span>
                        </label>
                        <label class="inline-flex items-center gap-2 cursor-pointer text-slate-300 font-semibold">
                            <input v-model="form.skip_turn" type="checkbox" class="w-4 h-4 accent-amber-500" />
                            <span>{{ t('allies.skipTurnLabel') }}</span>
                        </label>
                    </div>

                    <div class="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
                        <MonsterActionBuilder v-model="form.actions" />
                    </div>

                    <div class="pt-3 border-t border-slate-800 flex justify-end gap-2">
                        <button
                            type="button"
                            @click="$emit('close')"
                            class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
                        >
                            {{ t('common.cancel') }}
                        </button>
                        <button
                            type="submit"
                            :disabled="submitting || !form.name"
                            class="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                        >
                            {{ t('allies.addBtn') }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue';
import AppIcon from './AppIcon.vue';
import MonsterActionBuilder from './MonsterActionBuilder.vue';
import { useI18n } from '../composables/useI18n';
import { normalizeMonsterAction } from '../utils/combatCalc';

const { t } = useI18n();

const ALL_CONDITIONS = [
    'blinded', 'charmed', 'deafened', 'exhaustion', 'frightened',
    'grappled', 'incapacitated', 'invisible', 'paralyzed', 'petrified',
    'poisoned', 'prone', 'restrained', 'stunned', 'unconscious',
];

const props = defineProps({
    open: { type: Boolean, default: false },
    ownerOptions: { type: Array, default: () => [] },
    defaultOwnerSheetId: { type: [Number, String], default: null },
    submitting: { type: Boolean, default: false },
});

const emit = defineEmits(['close', 'submit']);

const activePresetKey = ref('');
const form = reactive({
    owner_sheet_id: null,
    name: '',
    hp_max: 15,
    ac: 13,
    initiative_bonus: 0,
    count: 1,
    follow_owner_turn: true,
    skip_turn: false,
    immunities: [],
    resistances: [],
    vulnerabilities: [],
    condition_immunities: [],
    notes: '',
    actions: [],
});

const selectedOwnerSheet = computed(() =>
    props.ownerOptions.find((s) => Number(s.id) === Number(form.owner_sheet_id)) || props.ownerOptions[0] || null
);

const ownerStats = computed(() => {
    const s = selectedOwnerSheet.value;
    const totalLvl = Math.max(1, Number(s?.level) || 1);
    const pb = Math.ceil(totalLvl / 4) + 1;
    const intScore = Number(s?.data?.stats?.int ?? 16);
    const intMod = Math.floor((intScore - 10) / 2);
    const classes = Array.isArray(s?.data?.classes) ? s.data.classes : [];
    const artEntry = classes.find((c) => c.classId === 'artificer');
    const artLvl = artEntry
        ? Number(artEntry.level) || totalLvl
        : /artificer/i.test(String(s?.class || ''))
          ? totalLvl
          : Math.max(1, totalLvl);
    return { artLvl, intMod, pb };
});

const artificerPresets = computed(() => {
    const { artLvl, intMod, pb } = ownerStats.value;
    const cannonDice = artLvl >= 9 ? '3d8' : '2d8';
    return [
        {
            key: 'steel-defender',
            label: 'Steel Defender',
            name: 'Steel Defender',
            ac: artLvl >= 15 ? 17 : 15,
            hp_max: Math.max(1, 2 + intMod + 5 * artLvl),
            initiative_bonus: 1,
            follow_owner_turn: true,
            skip_turn: false,
            immunities: ['poison'],
            condition_immunities: ['charmed', 'exhaustion', 'poisoned'],
            notes: 'Speed 40 ft. • Vigilant (cannot be surprised)',
            actions: [
                {
                    name: 'Force-Empowered Rend',
                    type: 'action',
                    roll_type: 'attack',
                    hit_bonus: pb + intMod,
                    damage_dice: `1d8+${pb}`,
                    damage_type: 'force',
                },
                {
                    name: 'Repair (3/day)',
                    type: 'action',
                    roll_type: 'heal',
                    damage_dice: `2d8+${pb}`,
                    damage_type: 'healing',
                },
            ],
        },
        {
            key: 'homunculus-servant',
            label: 'Homunculus Servant',
            name: 'Homunculus Servant',
            ac: 13,
            hp_max: Math.max(1, 1 + intMod + artLvl),
            initiative_bonus: 2,
            follow_owner_turn: true,
            skip_turn: false,
            immunities: ['poison'],
            condition_immunities: ['exhaustion', 'poisoned'],
            notes: 'Speed 20 ft. (Fly 30 ft.)',
            actions: [
                {
                    name: 'Force Strike',
                    type: 'action',
                    roll_type: 'attack',
                    hit_bonus: pb + intMod,
                    damage_dice: `1d4+${pb}`,
                    damage_type: 'force',
                },
            ],
        },
        {
            key: 'eldritch-cannon',
            label: 'Eldritch Cannon',
            name: 'Eldritch Cannon',
            ac: 18,
            hp_max: Math.max(1, 5 * artLvl),
            initiative_bonus: 0,
            follow_owner_turn: true,
            skip_turn: true,
            immunities: ['poison', 'psychic'],
            condition_immunities: [...ALL_CONDITIONS],
            notes: 'Speed 15 ft. (Tiny/Small Construct)',
            actions: [
                {
                    name: 'Flamethrower',
                    type: 'bonus',
                    roll_type: 'save',
                    save_ability: 'DEX',
                    save_dc: 8 + pb + intMod,
                    save_half_on_success: true,
                    damage_dice: cannonDice,
                    damage_type: 'fire',
                },
                {
                    name: 'Force Ballista',
                    type: 'bonus',
                    roll_type: 'attack',
                    hit_bonus: pb + intMod,
                    damage_dice: cannonDice,
                    damage_type: 'force',
                },
                {
                    name: 'Protector (Temp HP)',
                    type: 'bonus',
                    roll_type: 'heal',
                    damage_dice: `1d8+${Math.max(1, intMod)}`,
                    damage_type: 'healing',
                },
            ],
        },
    ];
});

const reset = () => {
    activePresetKey.value = '';
    form.owner_sheet_id = props.defaultOwnerSheetId ?? props.ownerOptions[0]?.id ?? null;
    form.name = '';
    form.hp_max = 15;
    form.ac = 13;
    form.initiative_bonus = 0;
    form.count = 1;
    form.follow_owner_turn = true;
    form.skip_turn = false;
    form.immunities = [];
    form.resistances = [];
    form.vulnerabilities = [];
    form.condition_immunities = [];
    form.notes = '';
    form.actions = [];
};

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) reset();
    }
);

const applyPreset = (preset) => {
    activePresetKey.value = preset.key;
    form.name = preset.name;
    form.ac = preset.ac;
    form.hp_max = preset.hp_max;
    form.initiative_bonus = preset.initiative_bonus;
    form.count = 1;
    form.follow_owner_turn = preset.follow_owner_turn;
    form.skip_turn = preset.skip_turn;
    form.immunities = [...preset.immunities];
    form.resistances = [];
    form.vulnerabilities = [];
    form.condition_immunities = [...preset.condition_immunities];
    form.notes = preset.notes;
    form.actions = preset.actions.map((a, idx) => ({ ...a, _uid: `ally-${preset.key}-${idx}` }));
};

const submit = () => {
    if (!form.name) return;
    emit('submit', {
        role: 'ally',
        owner_sheet_id: form.owner_sheet_id || null,
        name: form.name,
        hp_max: Math.max(1, Number(form.hp_max) || 1),
        ac: Math.max(1, Number(form.ac) || 10),
        initiative_bonus: Number(form.initiative_bonus) || 0,
        count: Math.max(1, Math.min(8, Number(form.count) || 1)),
        follow_owner_turn: Boolean(form.follow_owner_turn),
        skip_turn: Boolean(form.skip_turn),
        immunities: form.immunities,
        resistances: form.resistances,
        vulnerabilities: form.vulnerabilities,
        condition_immunities: form.condition_immunities,
        notes: form.notes || null,
        actions: form.actions.map((a) => normalizeMonsterAction(a)),
    });
};
</script>
