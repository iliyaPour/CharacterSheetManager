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
                    class="fantasy-card w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-rose-500/35 overflow-hidden shadow-2xl"
                    role="dialog"
                    aria-modal="true"
                    :aria-label="isEdit ? t('bestiary.modalEditTitle') : t('bestiary.modalCreateTitle')"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/75 shrink-0">
                        <div class="flex items-center gap-2.5 text-start min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0">
                                <AppIcon name="skull" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                {{ isEdit ? t('bestiary.modalEditTitle') : t('bestiary.modalCreateTitle') }}
                            </h3>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('common.cancel')"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Scrollable Form -->
                    <form @submit.prevent="submit" class="p-4 sm:p-6 space-y-5 text-start flex-1 min-h-0 overflow-y-auto">
                        <div
                            v-if="error"
                            class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs flex items-start gap-2"
                        >
                            <AppIcon name="alert" icon-class="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                            <span>{{ error }}</span>
                        </div>

                        <!-- Monster Image Picker -->
                        <div class="flex flex-wrap items-center gap-3.5 p-3 rounded-2xl bg-slate-950/70 border border-slate-800/90">
                            <div class="w-16 h-16 rounded-2xl bg-slate-900 border border-rose-500/35 overflow-hidden flex items-center justify-center shrink-0">
                                <img
                                    v-if="imagePreviewUrl"
                                    :src="imagePreviewUrl"
                                    :alt="form.name || 'Monster preview'"
                                    class="w-full h-full object-cover"
                                />
                                <AppIcon v-else name="skull" icon-class="w-7 h-7 text-rose-400/75" />
                            </div>
                            <div class="flex-1 min-w-0 space-y-1.5">
                                <p class="text-xs font-bold text-slate-200">{{ t('bestiary.imageLabel') }}</p>
                                <p class="text-[11px] text-slate-400">{{ t('bestiary.imageHint') }}</p>
                                <div class="flex flex-wrap items-center gap-2">
                                    <label class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-amber-300 cursor-pointer transition">
                                        <AppIcon name="upload" icon-class="w-3.5 h-3.5" />
                                        <span>{{ imagePreviewUrl ? t('bestiary.changeImageBtn') : t('bestiary.uploadImageBtn') }}</span>
                                        <input
                                            ref="monsterImageInputRef"
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            class="sr-only"
                                            @change="onImagePicked"
                                        />
                                    </label>
                                    <button
                                        v-if="imagePreviewUrl"
                                        type="button"
                                        @click="clearMonsterImage"
                                        class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-semibold text-rose-300 cursor-pointer transition"
                                    >
                                        <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('common.delete') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Names -->
                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('bestiary.nameEn') }}
                                </label>
                                <input
                                    v-model.trim="form.name"
                                    type="text"
                                    dir="ltr"
                                    required
                                    maxlength="255"
                                    :placeholder="t('bestiary.nameEnPlaceholder')"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm text-start"
                                />
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('bestiary.nameFa') }}
                                </label>
                                <input
                                    v-model.trim="form.name_fa"
                                    type="text"
                                    dir="auto"
                                    maxlength="255"
                                    :placeholder="t('bestiary.nameFaPlaceholder')"
                                    class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                                />
                            </div>
                        </div>

                        <!-- Core Combat Stats + Boss Toggle -->
                        <div class="grid grid-cols-3 sm:grid-cols-12 gap-3 items-end">
                            <div class="sm:col-span-3">
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('bestiary.hpMaxLabel') }}
                                </label>
                                <input
                                    v-model.number="form.hp_max"
                                    type="number"
                                    dir="ltr"
                                    min="1"
                                    max="9999"
                                    required
                                    class="fantasy-input w-full px-3 py-2.5 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                />
                            </div>

                            <div class="sm:col-span-3">
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('bestiary.acLabel') }}
                                </label>
                                <input
                                    v-model.number="form.ac"
                                    type="number"
                                    dir="ltr"
                                    min="1"
                                    max="50"
                                    required
                                    class="fantasy-input w-full px-3 py-2.5 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                />
                            </div>

                            <div class="sm:col-span-3">
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('bestiary.initBonusLabel') }}
                                </label>
                                <input
                                    v-model.number="form.initiative_bonus"
                                    type="number"
                                    dir="ltr"
                                    min="-20"
                                    max="30"
                                    class="fantasy-input w-full px-3 py-2.5 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                />
                            </div>

                            <div class="col-span-3 sm:col-span-3">
                                <button
                                    type="button"
                                    role="switch"
                                    :aria-checked="form.is_boss"
                                    @click="form.is_boss = !form.is_boss"
                                    class="w-full min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                                    :class="
                                        form.is_boss
                                            ? 'bg-rose-500/20 border-rose-400/70 text-rose-200 shadow-sm'
                                            : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                                    "
                                >
                                    <AppIcon name="crown" icon-class="w-4 h-4 shrink-0" />
                                    <span class="truncate">{{ t('bestiary.bossBadge') }}</span>
                                </button>
                            </div>
                        </div>

                        <!-- Dynamic Attacks & Abilities -->
                        <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                                    <AppIcon name="sword" icon-class="w-4 h-4 shrink-0" />
                                    <span>{{ t('bestiary.actionsTitle') }}</span>
                                </h4>

                                <button
                                    type="button"
                                    @click="addAction"
                                    class="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 font-bold text-xs transition cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                    <span>{{ t('bestiary.addActionBtn') }}</span>
                                </button>
                            </div>

                            <div
                                v-if="form.actions.length === 0"
                                class="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-4 text-center text-xs text-slate-400"
                            >
                                {{ t('bestiary.actionsEmpty') }}
                            </div>

                            <div v-else class="space-y-3">
                                <div
                                    v-for="(act, idx) in form.actions"
                                    :key="act._uid"
                                    class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-2.5"
                                >
                                    <div class="flex items-start justify-between gap-2">
                                        <div class="grid sm:grid-cols-12 gap-2.5 flex-1">
                                            <div class="sm:col-span-5">
                                                <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                    {{ t('bestiary.actionNameLabel') }}
                                                </label>
                                                <input
                                                    v-model.trim="act.name"
                                                    type="text"
                                                    dir="auto"
                                                    required
                                                    maxlength="150"
                                                    :placeholder="t('bestiary.actionNamePlaceholder')"
                                                    class="fantasy-input w-full px-3 py-1.5 rounded-lg text-xs"
                                                />
                                            </div>

                                            <div class="sm:col-span-4">
                                                <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                    {{ t('bestiary.actionNameFaLabel') }}
                                                </label>
                                                <input
                                                    v-model.trim="act.name_fa"
                                                    type="text"
                                                    dir="auto"
                                                    maxlength="150"
                                                    :placeholder="t('bestiary.actionNameFaPlaceholder')"
                                                    class="fantasy-input w-full px-3 py-1.5 rounded-lg text-xs"
                                                />
                                            </div>

                                            <div class="sm:col-span-3">
                                                <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                    {{ t('bestiary.actionTypeLabel') }}
                                                </label>
                                                <select
                                                    v-model="act.type"
                                                    class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                                                >
                                                    <option value="action">{{ t('bestiary.actionTypes.action') }}</option>
                                                    <option value="bonus">{{ t('bestiary.actionTypes.bonus') }}</option>
                                                    <option value="reaction">{{ t('bestiary.actionTypes.reaction') }}</option>
                                                </select>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            @click="removeAction(idx)"
                                            class="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer shrink-0 mt-4"
                                            :aria-label="t('bestiary.removeActionAria')"
                                            :title="t('bestiary.removeActionAria')"
                                        >
                                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                        </button>
                                    </div>

                                    <div class="grid grid-cols-2 sm:grid-cols-12 gap-2.5">
                                        <div class="sm:col-span-3">
                                            <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('bestiary.hitBonusLabel') }}
                                            </label>
                                            <input
                                                v-model="act.hit_bonus"
                                                type="number"
                                                dir="ltr"
                                                min="-20"
                                                max="30"
                                                placeholder="+5"
                                                class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs font-mono text-center tabular-nums"
                                            />
                                        </div>

                                        <div class="sm:col-span-4">
                                            <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('bestiary.damageDiceLabel') }}
                                            </label>
                                            <input
                                                v-model.trim="act.damage_dice"
                                                type="text"
                                                dir="ltr"
                                                :placeholder="t('bestiary.damageDicePlaceholder')"
                                                class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs font-mono text-start"
                                            />
                                        </div>

                                        <div class="col-span-2 sm:col-span-5">
                                            <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('bestiary.damageTypeLabel') }}
                                            </label>
                                            <select
                                                v-model="act.damage_type"
                                                class="fantasy-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                                            >
                                                <option value="">{{ t('armory.damageTypeNone') }}</option>
                                                <option v-for="dtype in DAMAGE_TYPES" :key="dtype" :value="dtype">
                                                    {{ localizeDamageType(dtype) }}
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <input
                                            v-model="act.description"
                                            type="text"
                                            dir="auto"
                                            maxlength="1000"
                                            :placeholder="t('bestiary.actionDescPlaceholder')"
                                            class="fantasy-input w-full px-3 py-1.5 rounded-lg text-xs"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Damage & Condition Traits -->
                        <TraitPicker
                            v-model:resistances="form.resistances"
                            v-model:immunities="form.immunities"
                            v-model:vulnerabilities="form.vulnerabilities"
                            v-model:condition-immunities="form.condition_immunities"
                            :default-open="
                                form.resistances.length > 0 ||
                                form.immunities.length > 0 ||
                                form.vulnerabilities.length > 0 ||
                                form.condition_immunities.length > 0
                            "
                        />

                        <!-- Notes -->
                        <div>
                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                {{ t('bestiary.notesLabel') }}
                            </label>
                            <textarea
                                v-model="form.notes"
                                rows="3"
                                dir="auto"
                                maxlength="3000"
                                :placeholder="t('bestiary.notesPlaceholder')"
                                class="fantasy-input w-full p-3 rounded-xl text-xs leading-relaxed"
                            ></textarea>
                        </div>

                        <!-- Submit Row -->
                        <div class="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 sm:gap-2.5 pt-3 border-t border-slate-800/80">
                            <button
                                type="button"
                                @click="$emit('close')"
                                class="w-full sm:w-auto min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium transition cursor-pointer"
                            >
                                {{ t('common.cancel') }}
                            </button>
                            <button
                                type="submit"
                                :disabled="saving"
                                class="w-full sm:w-auto min-h-[44px] sm:min-h-[38px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition disabled:opacity-50 cursor-pointer"
                            >
                                <AppIcon name="save" icon-class="w-4 h-4" />
                                <span>
                                    {{
                                        saving
                                            ? t('bestiary.savingBtn')
                                            : isEdit
                                              ? t('bestiary.updateSubmitBtn')
                                              : t('bestiary.createSubmitBtn')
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
import TraitPicker from './TraitPicker.vue';
import { useI18n } from '../composables/useI18n';
import { DAMAGE_TYPES } from '../utils/combatCalc';
import { compressImageForUpload } from '../utils/imageCompress';

const { t, localizeDamageType, translateApiMessage } = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    campaignId: {
        type: [Number, String],
        required: true,
    },
    monster: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(['close', 'saved']);

const isEdit = computed(() => !!props.monster?.id);
const saving = ref(false);
const error = ref('');
const monsterImageInputRef = ref(null);
const pendingImageFile = ref(null);
const removeExistingImage = ref(false);
const existingImageUrl = ref(null);
const localPreviewUrl = ref(null);
let actionSeq = 1;

const imagePreviewUrl = computed(() => localPreviewUrl.value || (removeExistingImage.value ? null : existingImageUrl.value));

const revokeLocalPreview = () => {
    if (localPreviewUrl.value) {
        URL.revokeObjectURL(localPreviewUrl.value);
        localPreviewUrl.value = null;
    }
};

const onImagePicked = async (e) => {
    const file = e.target?.files?.[0] || null;
    if (!file) return;
    const compressed = await compressImageForUpload(file, { maxDimension: 512, quality: 0.82 });
    revokeLocalPreview();
    pendingImageFile.value = compressed;
    removeExistingImage.value = false;
    localPreviewUrl.value = URL.createObjectURL(compressed);
};

const clearMonsterImage = () => {
    revokeLocalPreview();
    pendingImageFile.value = null;
    if (monsterImageInputRef.value) monsterImageInputRef.value.value = '';
    if (existingImageUrl.value) removeExistingImage.value = true;
};

const form = reactive({
    name: '',
    name_fa: '',
    hp_max: 25,
    ac: 13,
    initiative_bonus: 0,
    is_boss: false,
    actions: [],
    resistances: [],
    immunities: [],
    vulnerabilities: [],
    condition_immunities: [],
    notes: '',
});

const mapAction = (raw = {}) => ({
    _uid: `act-${actionSeq++}`,
    name: raw.name || '',
    name_fa: raw.name_fa || '',
    type: raw.type || 'action',
    hit_bonus: raw.hit_bonus ?? '',
    damage_dice: raw.damage_dice || '',
    damage_type: raw.damage_type || '',
    description: raw.description || '',
});

const syncForm = () => {
    error.value = '';
    revokeLocalPreview();
    pendingImageFile.value = null;
    removeExistingImage.value = false;
    if (monsterImageInputRef.value) monsterImageInputRef.value.value = '';
    if (props.monster) {
        existingImageUrl.value = props.monster.image_url || null;
        form.name = props.monster.name || '';
        form.name_fa = props.monster.name_fa || '';
        form.hp_max = Number(props.monster.hp_max) || 10;
        form.ac = Number(props.monster.ac) || 10;
        form.initiative_bonus = Number(props.monster.initiative_bonus) || 0;
        form.is_boss = Boolean(props.monster.is_boss);
        form.actions = Array.isArray(props.monster.actions)
            ? props.monster.actions.map((a) => mapAction(a))
            : [];
        form.resistances = Array.isArray(props.monster.resistances) ? [...props.monster.resistances] : [];
        form.immunities = Array.isArray(props.monster.immunities) ? [...props.monster.immunities] : [];
        form.vulnerabilities = Array.isArray(props.monster.vulnerabilities) ? [...props.monster.vulnerabilities] : [];
        form.condition_immunities = Array.isArray(props.monster.condition_immunities) ? [...props.monster.condition_immunities] : [];
        form.notes = props.monster.notes || '';
    } else {
        existingImageUrl.value = null;
        form.name = '';
        form.name_fa = '';
        form.hp_max = 25;
        form.ac = 13;
        form.initiative_bonus = 0;
        form.is_boss = false;
        form.actions = [
            mapAction({
                name: 'Melee Strike',
                type: 'action',
                hit_bonus: 4,
                damage_dice: '1d8+2',
                damage_type: 'slashing',
            }),
        ];
        form.resistances = [];
        form.immunities = [];
        form.vulnerabilities = [];
        form.condition_immunities = [];
        form.notes = '';
    }
};

watch(
    () => [props.open, props.monster],
    ([isOpen]) => {
        if (isOpen) syncForm();
    },
    { immediate: true }
);

const addAction = () => {
    form.actions.push(mapAction({ type: 'action' }));
};

const removeAction = (idx) => {
    form.actions.splice(idx, 1);
};

const submit = async () => {
    saving.value = true;
    error.value = '';

    const payload = {
        name: form.name,
        name_fa: form.name_fa || null,
        hp_max: Number(form.hp_max) || 10,
        ac: Number(form.ac) || 10,
        initiative_bonus: Number(form.initiative_bonus) || 0,
        is_boss: Boolean(form.is_boss),
        actions: form.actions
            .filter((a) => a.name && a.name.trim())
            .map((a) => ({
                name: a.name.trim(),
                name_fa: a.name_fa?.trim() || null,
                type: a.type || 'action',
                hit_bonus: a.hit_bonus === '' || a.hit_bonus === null ? null : Number(a.hit_bonus),
                damage_dice: a.damage_dice?.trim() || null,
                damage_type: a.damage_type || null,
                description: a.description?.trim() || null,
            })),
        resistances: form.resistances,
        immunities: form.immunities,
        vulnerabilities: form.vulnerabilities,
        condition_immunities: form.condition_immunities,
        notes: form.notes || null,
    };

    try {
        const response = isEdit.value
            ? await api.put(`/campaigns/${props.campaignId}/monsters/${props.monster.id}`, payload)
            : await api.post(`/campaigns/${props.campaignId}/monsters`, payload);

        let savedMonster = response.data;

        if (pendingImageFile.value && savedMonster?.id) {
            const fd = new FormData();
            fd.append('image', pendingImageFile.value, pendingImageFile.value.name);
            const imgRes = await api.post(
                `/campaigns/${props.campaignId}/monsters/${savedMonster.id}/image`,
                fd,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );
            savedMonster = imgRes.data?.monster || { ...savedMonster, image_url: imgRes.data?.image_url };
        } else if (removeExistingImage.value && isEdit.value && savedMonster?.id) {
            const imgRes = await api.delete(
                `/campaigns/${props.campaignId}/monsters/${savedMonster.id}/image`
            );
            savedMonster = imgRes.data?.monster || { ...savedMonster, image_url: null };
        }

        revokeLocalPreview();
        pendingImageFile.value = null;
        removeExistingImage.value = false;

        emit('saved', { monster: savedMonster, isEdit: isEdit.value });
    } catch (err) {
        error.value = translateApiMessage(err.response?.data?.message, 'bestiary.saveError');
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
onUnmounted(() => {
    revokeLocalPreview();
    window.removeEventListener('keydown', handleKeydown);
});
</script>
