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
                class="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <div
                    class="fantasy-card w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0">
                        <div class="flex items-center gap-2.5 text-start min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="flame" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                {{ isEdit ? t('armory.modalEditTitle') : t('armory.modalCreateTitle') }}
                            </h3>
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

                    <!-- Form -->
                    <form @submit.prevent="submit" class="p-4 sm:p-6 space-y-4 text-start flex-1 min-h-0 overflow-y-auto">
                        <div
                            v-if="error"
                            class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs flex items-start gap-2"
                        >
                            <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <span>{{ error }}</span>
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.nameEn') }}
                                </label>
                                <input
                                    v-model.trim="form.name"
                                    type="text"
                                    dir="ltr"
                                    required
                                    :placeholder="t('armory.nameEnPlaceholder')"
                                    class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm text-start"
                                />
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.nameFa') }}
                                </label>
                                <input
                                    v-model.trim="form.name_fa"
                                    type="text"
                                    dir="auto"
                                    :placeholder="t('armory.nameFaPlaceholder')"
                                    class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                                />
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.typeLabel') }}
                                </label>
                                <select v-model="form.type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                    <option v-for="type in ITEM_TYPES" :key="type" :value="type">
                                        {{ localizeItemType(type) }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.attackStatLabel') }}
                                </label>
                                <select v-model="form.attack_stat" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                    <option v-for="stat in ATTACK_STATS" :key="stat" :value="stat">
                                        {{ localizeAttackStat(stat) }}
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.magicBonusLabel') }}
                                </label>
                                <input
                                    v-model.number="form.magic_bonus"
                                    type="number"
                                    dir="ltr"
                                    min="-5"
                                    max="10"
                                    class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                />
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.acBonusLabel') }}
                                </label>
                                <input
                                    v-model.number="form.ac_bonus"
                                    type="number"
                                    dir="ltr"
                                    min="-5"
                                    max="15"
                                    class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                />
                            </div>
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.damageDiceLabel') }}
                                </label>
                                <input
                                    v-model.trim="form.damage_dice"
                                    type="text"
                                    dir="ltr"
                                    :placeholder="t('armory.damageDicePlaceholder')"
                                    class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-mono text-start"
                                />
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.damageTypeLabel') }}
                                </label>
                                <select v-model="form.damage_type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                    <option value="">{{ t('armory.damageTypeNone') }}</option>
                                    <option v-for="dtype in DAMAGE_TYPES" :key="dtype" :value="dtype">
                                        {{ localizeDamageType(dtype) }}
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Property Pills -->
                        <div>
                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                {{ t('armory.propertiesLabel') }}
                            </label>
                            <div class="flex flex-wrap gap-1.5">
                                <button
                                    v-for="prop in COMMON_PROPERTIES"
                                    :key="prop"
                                    type="button"
                                    @click="toggleProperty(prop)"
                                    class="px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer"
                                    :class="
                                        form.properties.includes(prop)
                                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                            : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                                    "
                                >
                                    {{ localizeProperty(prop) }}
                                </button>
                            </div>
                        </div>

                        <!-- Charges & Recharge Tracking -->
                        <div class="rounded-2xl bg-slate-950/65 border border-slate-800/90 p-3.5 space-y-3">
                            <label class="inline-flex items-center gap-2 text-xs font-bold text-amber-200 cursor-pointer">
                                <input
                                    v-model="form.has_charges"
                                    type="checkbox"
                                    class="w-4 h-4 rounded accent-amber-500"
                                />
                                <span>{{ t('charges.hasChargesLabel') }}</span>
                            </label>

                            <div v-if="form.has_charges" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                <div>
                                    <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                        {{ t('charges.maxLabel') }}
                                    </label>
                                    <input
                                        v-model.number="form.charges_max"
                                        type="number"
                                        dir="ltr"
                                        min="1"
                                        max="999"
                                        class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold text-center"
                                    />
                                </div>
                                <div>
                                    <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                        {{ t('charges.currentLabel') }}
                                    </label>
                                    <input
                                        v-model.number="form.charges_current"
                                        type="number"
                                        dir="ltr"
                                        min="0"
                                        :max="Math.max(1, Number(form.charges_max) || 1)"
                                        class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold text-center"
                                    />
                                </div>
                                <div>
                                    <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                        {{ t('charges.rechargeRuleLabel') }}
                                    </label>
                                    <select
                                        v-model="form.charges_rule"
                                        class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs"
                                    >
                                        <option value="none">{{ t('charges.rules.none') }}</option>
                                        <option value="short_rest">{{ t('charges.rules.short_rest') }}</option>
                                        <option value="long_rest">{{ t('charges.rules.long_rest') }}</option>
                                        <option value="dawn">{{ t('charges.rules.dawn') }}</option>
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                        {{ t('charges.rechargeDiceLabel') }}
                                    </label>
                                    <input
                                        v-model.trim="form.charges_dice"
                                        type="text"
                                        dir="ltr"
                                        :placeholder="t('charges.rechargeDicePlaceholder')"
                                        class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs font-mono"
                                    />
                                </div>
                            </div>
                        </div>

                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.descEnLabel') }}
                                </label>
                                <textarea
                                    v-model="form.description"
                                    dir="ltr"
                                    rows="3"
                                    :placeholder="t('armory.descEnPlaceholder')"
                                    class="fantasy-input w-full p-3 rounded-xl text-xs leading-relaxed text-start"
                                ></textarea>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.descFaLabel') }}
                                </label>
                                <textarea
                                    v-model="form.description_fa"
                                    dir="auto"
                                    rows="3"
                                    :placeholder="t('armory.descFaPlaceholder')"
                                    class="fantasy-input w-full p-3 rounded-xl text-xs leading-relaxed"
                                ></textarea>
                            </div>
                        </div>

                        <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 sm:gap-2.5 pt-3 border-t border-slate-800/80">
                            <button
                                type="button"
                                @click="$emit('close')"
                                class="w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium transition cursor-pointer"
                            >
                                {{ t('common.cancel') }}
                            </button>
                            <button
                                type="submit"
                                :disabled="saving"
                                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition disabled:opacity-50 cursor-pointer"
                            >
                                <AppIcon name="save" icon-class="w-4 h-4" />
                                <span>
                                    {{
                                        saving
                                            ? t('armory.savingBtn')
                                            : isEdit
                                              ? t('armory.updateSubmitBtn')
                                              : t('armory.createSubmitBtn')
                                    }}
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue';
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { ITEM_TYPES, ATTACK_STATS, DAMAGE_TYPES, COMMON_PROPERTIES } from '../utils/combatCalc';

const {
    t,
    localizeItemType,
    localizeAttackStat,
    localizeDamageType,
    localizeProperty,
    translateApiMessage,
} = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    campaignId: {
        type: [Number, String],
        required: true,
    },
    item: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(['close', 'saved']);

const isEdit = computed(() => !!props.item?.id);
const saving = ref(false);
const error = ref('');

const form = reactive({
    name: '',
    name_fa: '',
    type: 'weapon',
    attack_stat: 'str',
    damage_dice: '',
    damage_type: '',
    magic_bonus: 0,
    ac_bonus: 0,
    properties: [],
    has_charges: false,
    charges_max: 10,
    charges_current: 10,
    charges_rule: 'dawn',
    charges_dice: '1d6+1',
    description: '',
    description_fa: '',
});

const syncForm = () => {
    error.value = '';
    if (props.item) {
        form.name = props.item.name || '';
        form.name_fa = props.item.name_fa || '';
        form.type = props.item.type || 'weapon';
        form.attack_stat = props.item.attack_stat || 'str';
        form.damage_dice = props.item.damage_dice || '';
        form.damage_type = props.item.damage_type || '';
        form.magic_bonus = Number(props.item.magic_bonus) || 0;
        form.ac_bonus = Number(props.item.ac_bonus) || 0;
        form.properties = Array.isArray(props.item.properties) ? [...props.item.properties] : [];
        if (props.item.charges && Number(props.item.charges.max) > 0) {
            form.has_charges = true;
            form.charges_max = Number(props.item.charges.max) || 10;
            form.charges_current = Math.min(form.charges_max, Math.max(0, Number(props.item.charges.current ?? form.charges_max)));
            form.charges_rule = props.item.charges.recharge_rule || 'dawn';
            form.charges_dice = props.item.charges.recharge_dice || '';
        } else {
            form.has_charges = false;
            form.charges_max = 10;
            form.charges_current = 10;
            form.charges_rule = 'dawn';
            form.charges_dice = '1d6+1';
        }
        form.description = props.item.description || '';
        form.description_fa = props.item.description_fa || '';
    } else {
        form.name = '';
        form.name_fa = '';
        form.type = 'weapon';
        form.attack_stat = 'str';
        form.damage_dice = '';
        form.damage_type = '';
        form.magic_bonus = 0;
        form.ac_bonus = 0;
        form.properties = [];
        form.has_charges = false;
        form.charges_max = 10;
        form.charges_current = 10;
        form.charges_rule = 'dawn';
        form.charges_dice = '1d6+1';
        form.description = '';
        form.description_fa = '';
    }
};

watch(
    () => [props.open, props.item],
    () => {
        if (props.open) syncForm();
    },
    { immediate: true }
);

const toggleProperty = (prop) => {
    const idx = form.properties.indexOf(prop);
    if (idx === -1) {
        form.properties.push(prop);
    } else {
        form.properties.splice(idx, 1);
    }
};

const submit = async () => {
    saving.value = true;
    error.value = '';

    const maxCh = Math.max(1, Math.min(999, Math.floor(Number(form.charges_max) || 1)));
    const curCh = Math.max(0, Math.min(maxCh, Math.floor(Number(form.charges_current ?? maxCh))));
    const payload = {
        name: form.name,
        name_fa: form.name_fa || null,
        type: form.type,
        attack_stat: form.attack_stat,
        damage_dice: form.damage_dice || null,
        damage_type: form.damage_type || null,
        magic_bonus: Number(form.magic_bonus) || 0,
        ac_bonus: Number(form.ac_bonus) || 0,
        properties: [...form.properties],
        charges: form.has_charges
            ? {
                  max: maxCh,
                  current: curCh,
                  recharge_rule: form.charges_rule || 'dawn',
                  recharge_dice: form.charges_dice || null,
              }
            : null,
        description: form.description || null,
        description_fa: form.description_fa || null,
    };

    try {
        const response = isEdit.value
            ? await api.put(`/campaigns/${props.campaignId}/items/${props.item.id}`, payload)
            : await api.post(`/campaigns/${props.campaignId}/items`, payload);

        emit('saved', { item: response.data, isEdit: isEdit.value });
    } catch (err) {
        error.value = translateApiMessage(err.response?.data?.message, 'armory.saveError');
    } finally {
        saving.value = false;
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
