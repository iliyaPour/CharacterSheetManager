<template>
    <section class="rounded-2xl bg-slate-950/60 border border-violet-500/35 p-3.5 sm:p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-xs font-bold uppercase tracking-widest text-violet-300 flex items-center gap-1.5">
                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-violet-400" />
                    <span>{{ t('featsSystem.invocationsTitle') }}</span>
                </h3>
                <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/35 text-violet-200 inline-block">
                    {{ t('featsSystem.invocationsKnownBadge', { used: (invocations || []).length, max: maxInvocations }) }}
                </span>
                <NewUnlockBadge
                    v-if="newInvocationCount > 0"
                    :count="newInvocationCount"
                    :pulse="true"
                />
            </div>

            <button
                v-if="canEdit"
                type="button"
                @click="pickerOpen = true"
                class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-violet-500/15 hover:bg-violet-500 text-violet-300 hover:text-slate-950 border border-violet-500/35 transition cursor-pointer"
            >
                {{ t('featsSystem.addInvocationBtn') }}
            </button>
        </div>

        <!-- Pact Boon Selector (Warlock Level >= 3) -->
        <div v-if="warlockLevel >= 3" class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900/70 border border-slate-800 px-3 py-2">
            <span class="text-[11px] font-bold text-violet-200">
                {{ t('featsSystem.pactBoonLabel') }}
            </span>
            <select
                :value="pactBoon || ''"
                :disabled="!canEdit"
                @change="$emit('updatePactBoon', $event.target.value || null)"
                class="fantasy-input px-2.5 py-1 rounded-lg text-xs font-semibold"
            >
                <option value="">{{ t('featsSystem.pactBoons.none') }}</option>
                <option value="chain">{{ t('featsSystem.pactBoons.chain') }}</option>
                <option value="blade">{{ t('featsSystem.pactBoons.blade') }}</option>
                <option value="tome">{{ t('featsSystem.pactBoons.tome') }}</option>
            </select>
        </div>

        <!-- Learned Invocations List -->
        <div v-if="(invocations || []).length > 0" class="space-y-2">
            <div
                v-for="inv in invocations"
                :key="inv.uid"
                class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-2"
            >
                <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0 space-y-0.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <strong dir="ltr" class="text-xs font-bold text-white inline-block">{{ inv.name }}</strong>
                            <span v-if="isRtl && invocationNameFa(inv)" class="text-[11px] text-slate-300">
                                · {{ invocationNameFa(inv) }}
                            </span>
                            <span dir="ltr" class="text-[9px] font-mono text-violet-300/80 inline-block">
                                {{ t('classSystem.pageRefPrefix') }} {{ inv.yadollah_page }}
                            </span>
                        </div>
                        <p class="text-[11px] text-slate-400 leading-relaxed">
                            {{ isRtl && inv.summary_fa ? inv.summary_fa : inv.summary }}
                        </p>
                    </div>

                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('remove', inv.uid)"
                        class="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition cursor-pointer shrink-0"
                        :aria-label="t('common.delete')"
                    >
                        <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                    </button>
                </div>

                <div v-if="inv.grants_spell && canEdit" class="flex flex-wrap items-center gap-2 pt-1">
                    <button
                        type="button"
                        :disabled="isSpellKnown(inv.grants_spell)"
                        @click="$emit('addAtWillSpell', inv)"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-500/15 hover:bg-violet-500 text-violet-200 hover:text-slate-950 border border-violet-400/40 text-[11px] font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-default"
                    >
                        <AppIcon name="sparkles" icon-class="w-3 h-3" />
                        <span>{{ t('featsSystem.addAtWillSpellBtn') }}: {{ inv.grants_spell }}</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- 46 Invocations Picker Modal -->
        <Teleport to="body">
            <div
                v-if="pickerOpen"
                class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="pickerOpen = false"
            >
                <div
                    class="fantasy-card w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-violet-500/40 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <h3 class="font-display text-sm sm:text-lg font-bold text-violet-300">
                            {{ t('featsSystem.invocationsTitle') }}
                        </h3>
                        <button
                            type="button"
                            @click="pickerOpen = false"
                            class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div class="px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-950/70 flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0 text-start">
                        <input
                            v-model.trim="searchQuery"
                            type="text"
                            :placeholder="t('featsSystem.invocationSearchPlaceholder')"
                            class="fantasy-input flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm"
                        />
                        <label class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 cursor-pointer shrink-0">
                            <input
                                v-model="onlyEligible"
                                type="checkbox"
                                class="rounded border-slate-600 bg-slate-950 text-violet-500"
                            />
                            <span>{{ t('featsSystem.invocationEligibleOnly') }}</span>
                        </label>
                        <button
                            v-if="newInvocationCount > 0"
                            type="button"
                            @click="onlyNew = !onlyNew"
                            class="px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0"
                            :class="
                                onlyNew
                                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                    : 'bg-slate-900 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15'
                            "
                        >
                            <span dir="ltr" class="font-mono inline-block">{{ t('unlocks.newOnlyBtn', { count: newInvocationCount }) }}</span>
                        </button>
                        <button
                            v-if="newInvocationCount > 0 && canEdit"
                            type="button"
                            @click="$emit('clearUnlockCategory', 'invocations'); onlyNew = false"
                            class="px-2 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer shrink-0"
                        >
                            {{ t('unlocks.markAllSeenBtn') }}
                        </button>
                    </div>

                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-2.5 text-start">
                        <div
                            v-for="entry in filteredInvocations"
                            :key="entry.inv.id"
                            class="rounded-2xl bg-slate-950/75 border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            :class="
                                isInvNew(entry.inv)
                                    ? 'border-emerald-400/55 shadow-[0_0_16px_-10px_rgba(52,211,153,0.6)]'
                                    : entry.eligible
                                      ? 'border-slate-800'
                                      : 'border-amber-500/30 opacity-80'
                            "
                        >
                            <div class="min-w-0 space-y-1">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <strong dir="ltr" class="text-sm text-white inline-block">{{ entry.inv.name }}</strong>
                                    <span v-if="isRtl && entry.inv.name_fa" class="text-xs text-slate-300">
                                        · {{ entry.inv.name_fa }}
                                    </span>
                                    <NewUnlockBadge v-if="isInvNew(entry.inv)" />
                                    <span dir="ltr" class="text-[10px] font-mono text-violet-300/80 inline-block">
                                        {{ t('classSystem.pageRefPrefix') }} {{ entry.inv.yadollah_page }}
                                    </span>
                                    <span
                                        v-if="entry.inv.grants_spell"
                                        class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold"
                                    >
                                        {{ entry.inv.grants_spell }}
                                    </span>
                                    <span
                                        v-if="!entry.eligible && entry.reason"
                                        class="text-[10px] px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-200 font-semibold"
                                    >
                                        {{ t('featsSystem.invocationUnmetBadge', { reason: entry.reason }) }}
                                    </span>
                                </div>
                                <p class="text-xs text-slate-300 leading-relaxed">
                                    {{ isRtl && entry.inv.summary_fa ? entry.inv.summary_fa : entry.inv.summary }}
                                </p>
                            </div>

                            <button
                                type="button"
                                :disabled="!entry.eligible || alreadyOwned(entry.inv.id)"
                                @click="selectInvocation(entry.inv)"
                                class="px-3.5 py-2 rounded-xl bg-violet-500/20 hover:bg-violet-500 text-violet-200 hover:text-slate-950 border border-violet-400/40 text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                            >
                                {{ t('featsSystem.addInvocationBtn') }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import { isInvocationNew } from '../utils/newUnlocks';
import { WARLOCK_PACT_MAGIC } from '../data/yadollahClasses';
import {
    ELDRITCH_INVOCATIONS,
    checkInvocationPrerequisite,
    searchInvocations,
} from '../data/yadollahFeats';

const { isRtl, t } = useI18n();

const props = defineProps({
    warlockLevel: { type: Number, default: 0 },
    hasEldritchAdept: { type: Boolean, default: false },
    pactBoon: { type: String, default: null },
    invocations: { type: Array, default: () => [] },
    knownSpellNames: { type: Array, default: () => [] },
    canEdit: { type: Boolean, default: false },
    sheetProxy: { type: Object, default: null },
});

const emit = defineEmits(['updatePactBoon', 'add', 'remove', 'addAtWillSpell', 'clearUnlockCategory']);

const pickerOpen = ref(false);
const searchQuery = ref('');
const onlyEligible = ref(false);
const onlyNew = ref(false);

const maxInvocations = computed(() => {
    const base = props.warlockLevel >= 2 ? Number(WARLOCK_PACT_MAGIC[props.warlockLevel]?.invocations || 2) : 0;
    return base + (props.hasEldritchAdept ? 1 : 0);
});

const alreadyOwned = (id) => (Array.isArray(props.invocations) ? props.invocations : []).some((i) => i.id === id);

const isSpellKnown = (spellName) => {
    const norm = String(spellName || '').trim().toLowerCase();
    return props.knownSpellNames.some((n) => String(n).trim().toLowerCase() === norm);
};

const invocationNameFa = (inv) => {
    if (!inv) return '';
    if (inv.name_fa) return inv.name_fa;
    const found = ELDRITCH_INVOCATIONS.find(
        (i) => i.id === inv.id || String(i.name).toLowerCase() === String(inv.name || '').toLowerCase()
    );
    return found?.name_fa || '';
};

const evaluateInvocation = (inv) => {
    const effectiveWarlockLvl = props.warlockLevel > 0 ? props.warlockLevel : 1;
    const res = checkInvocationPrerequisite(inv, {
        warlockLevel: effectiveWarlockLvl,
        pactBoon: props.pactBoon || null,
        knownSpellNames: props.knownSpellNames,
    });
    return {
        eligible: Boolean(res.eligible),
        reason: (isRtl.value ? res.reason_fa : res.reason) || res.reason || res.reason_fa || null,
    };
};

const isInvNew = (inv) => (props.sheetProxy ? isInvocationNew(props.sheetProxy, inv) : false);

const newInvocationCount = computed(() =>
    props.sheetProxy ? ELDRITCH_INVOCATIONS.filter((inv) => isInvNew(inv)).length : 0
);

const filteredInvocations = computed(() => {
    const baseList = searchQuery.value
        ? searchInvocations(searchQuery.value, ELDRITCH_INVOCATIONS)
        : ELDRITCH_INVOCATIONS;

    return baseList
        .map((inv) => ({
            inv,
            ...evaluateInvocation(inv),
        }))
        .filter(({ eligible, inv }) => {
            if (onlyNew.value && !isInvNew(inv)) return false;
            if (onlyEligible.value && !eligible) return false;
            return true;
        });
});

const selectInvocation = (inv) => {
    emit('add', {
        id: inv.id,
        name: inv.name,
        name_fa: inv.name_fa || null,
        yadollah_page: inv.yadollah_page,
        grants_spell: inv.grants_spell || null,
        summary: inv.summary,
        summary_fa: inv.summary_fa || null,
    });
    pickerOpen.value = false;
};
</script>
