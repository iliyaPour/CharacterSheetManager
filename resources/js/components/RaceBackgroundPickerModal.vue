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
                    class="fantasy-card w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="scroll" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug truncate">
                                    {{ t('raceBgPicker.modalTitle') }}
                                </h3>
                                <p class="text-[11px] text-slate-400 leading-snug truncate">
                                    {{ t('raceBgPicker.modalSubtitle') }}
                                </p>
                            </div>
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

                    <!-- Tabs -->
                    <div class="flex flex-wrap sm:flex-nowrap border-b border-slate-800/90 bg-slate-950/70 p-2 sm:px-4 sm:pb-0 sm:pt-3 gap-1.5 shrink-0">
                        <button
                            v-for="tab in tabs"
                            :key="tab.key"
                            type="button"
                            @click="activeTab = tab.key"
                            class="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap border sm:border-0 sm:border-b-2 transition cursor-pointer"
                            :class="
                                activeTab === tab.key
                                    ? 'bg-slate-900/90 border-amber-500/40 sm:border-amber-400 text-amber-300'
                                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                            "
                        >
                            {{ tab.label }}
                        </button>
                    </div>

                    <!-- Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- TAB 1: RACES -->
                        <div v-if="activeTab === 'races'" class="space-y-4">
                            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                <button
                                    v-for="r in YADOLLAH_RACES"
                                    :key="'ref-r-' + r.id"
                                    type="button"
                                    @click="pickRace(r.id)"
                                    class="rounded-xl p-3 border text-start transition cursor-pointer flex items-center justify-between gap-2"
                                    :class="
                                        selectedRaceId === r.id
                                            ? 'bg-amber-500/15 border-amber-400 text-white'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                                    "
                                >
                                    <span class="text-xs font-bold">{{ isRtl ? r.name_fa : r.name }}</span>
                                    <span dir="ltr" class="text-[10px] font-mono text-amber-300 inline-block">
                                        {{ t('classSystem.pageRefPrefix') }} {{ r.yadollah_page }}
                                    </span>
                                </button>
                            </div>

                            <div v-if="selectedRaceObj" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <div v-if="selectedRaceObj.subraces?.length" class="flex flex-wrap gap-2">
                                    <button
                                        v-for="sub in selectedRaceObj.subraces"
                                        :key="'ref-sub-' + sub.id"
                                        type="button"
                                        @click="selectedSubraceId = sub.id"
                                        class="px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                                        :class="
                                            selectedSubraceId === sub.id
                                                ? 'bg-indigo-500/20 border-indigo-400 text-indigo-200'
                                                : 'bg-slate-900 border-slate-700 text-slate-300'
                                        "
                                    >
                                        {{ isRtl ? sub.name_fa : sub.name }} ({{ t('classSystem.pageRefPrefix') }} {{ sub.yadollah_page }})
                                    </button>
                                </div>

                                <div v-if="resolvedRace" class="space-y-3">
                                    <div class="flex flex-wrap gap-2 text-xs">
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.speedLabel') }}: <strong dir="ltr" class="font-mono text-amber-300 inline-block">{{ resolvedRace.speed }} ft</strong>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.darkvisionLabel') }}:
                                            <strong dir="ltr" class="font-mono text-indigo-300 inline-block">
                                                {{ resolvedRace.darkvision ? `${resolvedRace.darkvision} ft` : t('wizard.noDarkvision') }}
                                            </strong>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.languagesLabel') }}: <strong class="text-white">{{ resolvedRace.languages.join(', ') }}</strong>
                                        </span>
                                    </div>

                                    <div class="grid sm:grid-cols-2 gap-2">
                                        <div
                                            v-for="tr in resolvedRace.traits"
                                            :key="tr.name"
                                            class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5 text-xs"
                                        >
                                            <strong class="block text-amber-200">{{ isRtl ? tr.name_fa : tr.name }}</strong>
                                            <p v-if="tr.summary_fa" class="text-[11px] text-slate-400 mt-0.5">{{ tr.summary_fa }}</p>
                                        </div>
                                    </div>

                                    <div v-if="canEdit" class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                                        <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                            <input v-model="appendTraits" type="checkbox" class="rounded border-slate-600 bg-slate-900 text-amber-500" />
                                            <span>{{ t('raceBgPicker.appendTraitsLabel') }}</span>
                                        </label>
                                        <button
                                            type="button"
                                            @click="applyRace"
                                            class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                                        >
                                            {{ t('raceBgPicker.applyRaceBtn') }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- TAB 2: BACKGROUNDS -->
                        <div v-else-if="activeTab === 'backgrounds'" class="space-y-4">
                            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                <button
                                    v-for="bg in YADOLLAH_BACKGROUNDS"
                                    :key="'ref-bg-' + bg.id"
                                    type="button"
                                    @click="selectedBackgroundId = bg.id"
                                    class="rounded-xl p-3 border text-start transition cursor-pointer flex items-center justify-between gap-2"
                                    :class="
                                        selectedBackgroundId === bg.id
                                            ? 'bg-amber-500/15 border-amber-400 text-white'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                                    "
                                >
                                    <span class="text-xs font-bold">{{ isRtl ? bg.name_fa : bg.name }}</span>
                                    <span dir="ltr" class="text-[10px] font-mono text-amber-300 inline-block">
                                        {{ t('classSystem.pageRefPrefix') }} {{ bg.yadollah_page }}
                                    </span>
                                </button>
                            </div>

                            <div v-if="selectedBackgroundObj" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3 text-xs">
                                <div class="flex flex-wrap gap-2">
                                    <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                        {{ t('wizard.bgSkillsLabel') }}: <strong class="text-amber-200">{{ selectedBackgroundObj.skills.join(', ') }}</strong>
                                    </span>
                                    <span v-if="selectedBackgroundObj.tools?.length" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                        {{ t('wizard.bgToolsLabel') }}: <strong class="text-white">{{ selectedBackgroundObj.tools.join(', ') }}</strong>
                                    </span>
                                    <span class="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300">
                                        {{ t('wizard.bgGoldLabel') }}: <strong dir="ltr" class="font-mono inline-block">{{ selectedBackgroundObj.starting_gp }} GP</strong>
                                    </span>
                                </div>

                                <div class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
                                    <strong class="block text-amber-200">
                                        {{ isRtl ? selectedBackgroundObj.feature_name_fa : selectedBackgroundObj.feature_name }}
                                    </strong>
                                    <p class="text-[11px] text-slate-300 leading-relaxed">{{ selectedBackgroundObj.feature_summary_fa }}</p>
                                    <p class="text-[11px] text-slate-400 pt-1">
                                        {{ isRtl ? selectedBackgroundObj.equipment_fa : selectedBackgroundObj.equipment }}
                                    </p>
                                </div>

                                <div v-if="canEdit" class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                                    <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                        <input v-model="appendTraits" type="checkbox" class="rounded border-slate-600 bg-slate-900 text-amber-500" />
                                        <span>{{ t('raceBgPicker.appendTraitsLabel') }}</span>
                                    </label>
                                    <button
                                        type="button"
                                        @click="applyBackground"
                                        class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                                    >
                                        {{ t('raceBgPicker.applyBackgroundBtn') }}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- TAB 3: LANGUAGES (16) -->
                        <div v-else class="grid sm:grid-cols-2 gap-2.5">
                            <div
                                v-for="langItem in YADOLLAH_LANGUAGES"
                                :key="langItem.id"
                                class="rounded-xl bg-slate-950/75 border border-slate-800 p-3 text-xs space-y-1"
                            >
                                <div class="flex items-center justify-between gap-2">
                                    <strong class="text-amber-200">{{ isRtl ? langItem.name_fa : langItem.name }}</strong>
                                    <span
                                        class="text-[10px] px-2 py-0.5 rounded-full border font-semibold"
                                        :class="
                                            langItem.category === 'exotic'
                                                ? 'bg-violet-500/15 border-violet-500/35 text-violet-300'
                                                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                        "
                                    >
                                        {{ langItem.category === 'exotic' ? t('wizard.exoticLanguagesGroup') : t('wizard.standardLanguagesGroup') }}
                                    </span>
                                </div>
                                <p class="text-[11px] text-slate-400">
                                    {{ t('raceBgPicker.speakersLabel') }}: {{ langItem.speakers_fa }} · {{ t('raceBgPicker.scriptLabel') }}: {{ langItem.script }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    YADOLLAH_RACES,
    YADOLLAH_BACKGROUNDS,
    YADOLLAH_LANGUAGES,
    resolveRaceSelection,
} from '../data/yadollahRacesBackgrounds';

const { isRtl, t } = useI18n();

const props = defineProps({
    open: { type: Boolean, default: false },
    initialTab: { type: String, default: 'races' },
    canEdit: { type: Boolean, default: false },
});

const emit = defineEmits(['close', 'applyRace', 'applyBackground']);

const activeTab = ref('races');
const selectedRaceId = ref('dwarf');
const selectedSubraceId = ref('hill-dwarf');
const selectedBackgroundId = ref('acolyte');
const appendTraits = ref(true);

const tabs = computed(() => [
    { key: 'races', label: t('raceBgPicker.tabRaces') },
    { key: 'backgrounds', label: t('raceBgPicker.tabBackgrounds') },
    { key: 'languages', label: t('raceBgPicker.tabLanguages') },
]);

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) activeTab.value = props.initialTab || 'races';
    }
);

const selectedRaceObj = computed(() => YADOLLAH_RACES.find((r) => r.id === selectedRaceId.value) || null);
const resolvedRace = computed(() => resolveRaceSelection(selectedRaceId.value, selectedSubraceId.value));
const selectedBackgroundObj = computed(
    () => YADOLLAH_BACKGROUNDS.find((b) => b.id === selectedBackgroundId.value) || null
);

const pickRace = (id) => {
    selectedRaceId.value = id;
    const r = YADOLLAH_RACES.find((x) => x.id === id);
    selectedSubraceId.value = r?.subraces?.length ? r.subraces[0].id : null;
};

const applyRace = () => {
    if (!resolvedRace.value) return;
    emit('applyRace', {
        resolved: resolvedRace.value,
        appendTraits: appendTraits.value,
    });
    emit('close');
};

const applyBackground = () => {
    if (!selectedBackgroundObj.value) return;
    emit('applyBackground', {
        background: selectedBackgroundObj.value,
        appendTraits: appendTraits.value,
    });
    emit('close');
};

const onKeyDown = (e) => {
    if (props.open && e.key === 'Escape') emit('close');
};

onMounted(() => window.addEventListener('keydown', onKeyDown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown));
</script>
