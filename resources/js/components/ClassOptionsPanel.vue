<template>
    <div v-if="hasAnySection" class="space-y-3 text-start">
        <!-- 1. Battle Master Maneuvers -->
        <section
            v-if="showManeuvers"
            class="rounded-2xl bg-slate-950/60 border border-amber-500/35 p-3.5 sm:p-4 space-y-3 min-w-0"
        >
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2 min-w-0">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                        <AppIcon name="sword" icon-class="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{{ t('classOptions.maneuversTitle') }}</span>
                    </h3>
                    <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-200 inline-block">
                        {{ selectedManeuverIds.length }} / {{ maneuverMax }}
                    </span>
                    <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-200 inline-block">
                        DC {{ maneuverDc }}
                    </span>
                    <span
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border inline-block"
                        :class="
                            superiorityRemaining <= 0
                                ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                                : 'bg-sky-500/15 border-sky-500/35 text-sky-200'
                        "
                    >
                        {{ superiorityDie }}: {{ superiorityRemaining }}/{{ superiorityMax }}
                    </span>
                    <NewUnlockBadge v-if="newManeuverPicks > 0" :count="newManeuverPicks" :pulse="true" />
                </div>

                <div class="flex items-center gap-1.5 shrink-0">
                    <button
                        v-if="newManeuverPicks > 0 && canEdit"
                        type="button"
                        @click="$emit('clearUnlockCategory', 'maneuvers')"
                        class="text-[10px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                    >
                        {{ t('unlocks.markAllSeenBtn') }}
                    </button>
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="openPicker('maneuvers')"
                        class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 transition cursor-pointer"
                    >
                        {{ t('classOptions.pickManeuversBtn') }}
                    </button>
                </div>
            </div>

            <div v-if="selectedManeuvers.length === 0" class="text-xs text-slate-500 italic">
                {{ t('classOptions.emptyManeuvers') }}
            </div>

            <div v-else class="space-y-2">
                <div
                    v-for="m in selectedManeuvers"
                    :key="m.id"
                    class="rounded-xl bg-slate-900/75 border border-slate-800/90 p-2.5 space-y-1.5 min-w-0"
                >
                    <div class="flex items-start justify-between gap-2 min-w-0">
                        <div class="min-w-0">
                            <span dir="ltr" class="text-xs font-bold text-white inline-block">{{ m.name }}</span>
                            <p v-if="isRtl && m.name_fa" class="text-[11px] text-slate-300 mt-0.5">{{ m.name_fa }}</p>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            <span
                                v-if="m.uses_save && m.save_ability"
                                dir="ltr"
                                class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-amber-200 inline-block"
                            >
                                {{ m.save_ability }} DC {{ maneuverDc }}
                            </span>
                            <span dir="ltr" class="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 inline-block">
                                {{ t('classSystem.pageRefPrefix') }} {{ m.yadollah_page }}
                            </span>
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="toggleOption('maneuvers', m.id)"
                                class="p-1 rounded text-slate-500 hover:text-rose-400 transition cursor-pointer"
                                :aria-label="t('common.delete')"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/70">
                        <button
                            type="button"
                            @click="toggleExpand(`man-${m.id}`)"
                            class="text-[10px] font-semibold text-slate-400 hover:text-amber-300 cursor-pointer"
                        >
                            {{ expanded[`man-${m.id}`] ? t('features.hideDetailsBtn') : t('features.showDetailsBtn') }}
                        </button>
                        <button
                            type="button"
                            :disabled="superiorityRemaining <= 0"
                            @click="rollManeuver(m)"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-[10px] font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <AppIcon name="d20" icon-class="w-3 h-3" />
                            <span dir="ltr" class="font-mono inline-block">{{ t('features.rollBtn') }} ({{ superiorityDie }})</span>
                        </button>
                    </div>
                    <p v-if="expanded[`man-${m.id}`]" class="text-[11px] text-slate-300 leading-relaxed pt-1">
                        {{ isRtl ? (m.summary_fa || m.summary) : m.summary }}
                    </p>
                </div>
            </div>
        </section>

        <!-- 2. Way of the Four Elements Disciplines -->
        <section
            v-if="showDisciplines"
            class="rounded-2xl bg-slate-950/60 border border-cyan-500/35 p-3.5 sm:p-4 space-y-3 min-w-0"
        >
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2 min-w-0">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-cyan-300 flex items-center gap-1.5">
                        <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{{ t('classOptions.disciplinesTitle') }}</span>
                    </h3>
                    <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-200 inline-block">
                        {{ chosenDisciplineCount }} / {{ disciplineMax }}
                    </span>
                    <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-cyan-200 inline-block">
                        {{ t('classOptions.maxKiPerSpellLabel') }}: {{ maxElementalKi }}
                    </span>
                    <span
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border inline-block"
                        :class="
                            kiRemaining <= 0
                                ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                                : 'bg-sky-500/15 border-sky-500/35 text-sky-200'
                        "
                    >
                        Ki: {{ kiRemaining }}/{{ kiMax }}
                    </span>
                    <NewUnlockBadge v-if="newDisciplineTierList.length > 0" :count="newDisciplineCount" :pulse="true" />
                </div>

                <div class="flex items-center gap-1.5 shrink-0">
                    <button
                        v-if="newDisciplineTierList.length > 0 && canEdit"
                        type="button"
                        @click="$emit('clearUnlockCategory', 'disciplines')"
                        class="text-[10px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                    >
                        {{ t('unlocks.markAllSeenBtn') }}
                    </button>
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="openPicker('disciplines')"
                        class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500 text-cyan-200 hover:text-slate-950 border border-cyan-500/35 transition cursor-pointer"
                    >
                        {{ t('classOptions.pickDisciplinesBtn') }}
                    </button>
                </div>
            </div>

            <div class="space-y-2">
                <div
                    v-for="d in selectedDisciplines"
                    :key="d.id"
                    class="rounded-xl bg-slate-900/75 border p-2.5 space-y-1.5 min-w-0"
                    :class="isDisciplineNew(d) ? 'border-emerald-400/55' : 'border-slate-800/90'"
                >
                    <div class="flex items-start justify-between gap-2 min-w-0">
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span dir="ltr" class="text-xs font-bold text-white inline-block">{{ d.name }}</span>
                                <span
                                    v-if="d.id === 'elemental-attunement'"
                                    class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-200"
                                >
                                    {{ t('classOptions.autoKnownTag') }}
                                </span>
                                <NewUnlockBadge v-if="isDisciplineNew(d)" />
                            </div>
                            <p v-if="isRtl && d.name_fa" class="text-[11px] text-slate-300 mt-0.5">{{ d.name_fa }}</p>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            <span
                                dir="ltr"
                                class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-200 inline-block"
                            >
                                {{ d.ki_cost > 0 ? `${d.ki_cost} Ki` : t('classOptions.freeTag') }}
                            </span>
                            <span dir="ltr" class="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 inline-block">
                                {{ t('classSystem.pageRefPrefix') }} {{ d.yadollah_page }}
                            </span>
                            <button
                                v-if="canEdit && d.id !== 'elemental-attunement'"
                                type="button"
                                @click="toggleOption('disciplines', d.id)"
                                class="p-1 rounded text-slate-500 hover:text-rose-400 transition cursor-pointer"
                                :aria-label="t('common.delete')"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/70">
                        <button
                            type="button"
                            @click="toggleExpand(`disc-${d.id}`)"
                            class="text-[10px] font-semibold text-slate-400 hover:text-cyan-300 cursor-pointer"
                        >
                            {{ expanded[`disc-${d.id}`] ? t('features.hideDetailsBtn') : t('features.showDetailsBtn') }}
                        </button>
                        <button
                            v-if="d.roll_config || d.ki_cost > 0"
                            type="button"
                            :disabled="d.ki_cost > kiRemaining"
                            @click="rollDiscipline(d)"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500 text-cyan-200 hover:text-slate-950 border border-cyan-500/35 text-[10px] font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <AppIcon :name="d.roll_config?.dice ? 'd20' : 'sparkles'" icon-class="w-3 h-3" />
                            <span>{{ d.roll_config?.dice ? t('features.rollBtn') : t('features.useBtn') }}</span>
                            <span v-if="d.ki_cost > 0" dir="ltr" class="font-mono inline-block">({{ d.ki_cost }} Ki)</span>
                        </button>
                    </div>
                    <p v-if="expanded[`disc-${d.id}`]" class="text-[11px] text-slate-300 leading-relaxed pt-1">
                        {{ isRtl ? (d.summary_fa || d.summary) : d.summary }}
                    </p>
                </div>
            </div>
        </section>

        <!-- 3. Sorcerer Metamagic -->
        <section
            v-if="showMetamagic"
            class="rounded-2xl bg-slate-950/60 border border-fuchsia-500/35 p-3.5 sm:p-4 space-y-3 min-w-0"
        >
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2 min-w-0">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-fuchsia-300 flex items-center gap-1.5">
                        <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                        <span>{{ t('classOptions.metamagicTitle') }}</span>
                    </h3>
                    <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-200 inline-block">
                        {{ selectedMetamagicIds.length }} / {{ metamagicMax }}
                    </span>
                    <span
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border inline-block"
                        :class="
                            spRemaining <= 0
                                ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                                : 'bg-fuchsia-500/15 border-fuchsia-500/35 text-fuchsia-200'
                        "
                    >
                        SP: {{ spRemaining }}/{{ spMax }}
                    </span>
                    <NewUnlockBadge v-if="newMetamagicPicks > 0" :count="newMetamagicPicks" :pulse="true" />
                </div>

                <div class="flex items-center gap-1.5 shrink-0">
                    <button
                        v-if="newMetamagicPicks > 0 && canEdit"
                        type="button"
                        @click="$emit('clearUnlockCategory', 'metamagic')"
                        class="text-[10px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                    >
                        {{ t('unlocks.markAllSeenBtn') }}
                    </button>
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="openPicker('metamagic')"
                        class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-fuchsia-500/15 hover:bg-fuchsia-500 text-fuchsia-200 hover:text-slate-950 border border-fuchsia-500/35 transition cursor-pointer"
                    >
                        {{ t('classOptions.pickMetamagicBtn') }}
                    </button>
                </div>
            </div>

            <div v-if="selectedMetamagic.length === 0" class="text-xs text-slate-500 italic">
                {{ t('classOptions.emptyMetamagic') }}
            </div>

            <div v-else class="space-y-2">
                <div
                    v-for="mm in selectedMetamagic"
                    :key="mm.id"
                    class="rounded-xl bg-slate-900/75 border border-slate-800/90 p-2.5 space-y-1.5 min-w-0"
                >
                    <div class="flex items-start justify-between gap-2 min-w-0">
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span dir="ltr" class="text-xs font-bold text-white inline-block">{{ mm.name }}</span>
                                <span
                                    v-if="mm.stackable"
                                    class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300"
                                >
                                    {{ t('classOptions.stackableBadge') }}
                                </span>
                            </div>
                            <p v-if="isRtl && mm.name_fa" class="text-[11px] text-slate-300 mt-0.5">{{ mm.name_fa }}</p>
                        </div>
                        <div class="flex items-center gap-1 shrink-0">
                            <span
                                dir="ltr"
                                class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-200 inline-block"
                            >
                                {{ isRtl ? (mm.sorcery_cost_text_fa || mm.sorcery_cost_text) : mm.sorcery_cost_text }}
                            </span>
                            <span dir="ltr" class="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 inline-block">
                                {{ t('classSystem.pageRefPrefix') }} {{ mm.yadollah_page }}
                            </span>
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="toggleOption('metamagic', mm.id)"
                                class="p-1 rounded text-slate-500 hover:text-rose-400 transition cursor-pointer"
                                :aria-label="t('common.delete')"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/70">
                        <button
                            type="button"
                            @click="toggleExpand(`mm-${mm.id}`)"
                            class="text-[10px] font-semibold text-slate-400 hover:text-fuchsia-300 cursor-pointer"
                        >
                            {{ expanded[`mm-${mm.id}`] ? t('features.hideDetailsBtn') : t('features.showDetailsBtn') }}
                        </button>

                        <div v-if="canEdit" class="flex items-center gap-1.5">
                            <select
                                v-if="mm.sorcery_cost === 'spell_level'"
                                v-model.number="twinnedLevel"
                                dir="ltr"
                                class="fantasy-input px-1.5 py-0.5 rounded-lg text-[10px] font-mono font-bold text-fuchsia-200"
                            >
                                <option v-for="l in 9" :key="'tw-' + l" :value="l">L{{ l }}</option>
                            </select>
                            <button
                                type="button"
                                :disabled="getMetamagicCost(mm) > spRemaining"
                                @click="spendSp(mm)"
                                class="px-2.5 py-1 rounded-lg bg-fuchsia-500/15 hover:bg-fuchsia-500 text-fuchsia-200 hover:text-slate-950 border border-fuchsia-500/35 text-[10px] font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <span dir="ltr" class="font-mono inline-block">
                                    {{ t('classOptions.spendSpBtn', { cost: getMetamagicCost(mm) }) }}
                                </span>
                            </button>
                        </div>
                    </div>
                    <p v-if="expanded[`mm-${mm.id}`]" class="text-[11px] text-slate-300 leading-relaxed pt-1">
                        {{ isRtl ? (mm.summary_fa || mm.summary) : mm.summary }}
                    </p>
                </div>
            </div>
        </section>

        <!-- Shared Bilingual Picker Modal -->
        <Teleport to="body">
            <div
                v-if="activePicker"
                class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
                @click.self="activePicker = null"
            >
                <div
                    class="fantasy-card w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/40 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <div class="px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0 text-start">
                        <h3 class="font-display text-sm sm:text-lg font-bold text-amber-300">
                            {{ pickerTitle }}
                        </h3>
                        <button
                            type="button"
                            @click="activePicker = null"
                            class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div class="px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-950/70 flex flex-wrap items-center gap-2 shrink-0 text-start">
                        <input
                            v-model.trim="pickerSearch"
                            type="text"
                            dir="auto"
                            :placeholder="t('classOptions.searchPlaceholder')"
                            class="fantasy-input flex-1 min-w-[180px] px-3 py-1.5 rounded-xl text-xs sm:text-sm"
                        />
                        <button
                            v-if="activePicker === 'disciplines' && newDisciplineCount > 0"
                            type="button"
                            @click="onlyNewDisciplines = !onlyNewDisciplines"
                            class="px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                            :class="
                                onlyNewDisciplines
                                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                    : 'bg-slate-900 border-emerald-500/40 text-emerald-300'
                            "
                        >
                            <span dir="ltr" class="font-mono inline-block">{{ t('unlocks.newOnlyBtn', { count: newDisciplineCount }) }}</span>
                        </button>
                    </div>

                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-2.5 text-start">
                        <div
                            v-for="item in pickerItems"
                            :key="item.id"
                            class="rounded-2xl bg-slate-950/75 border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            :class="
                                isItemSelected(item.id)
                                    ? 'border-emerald-400/50 bg-emerald-500/[0.06]'
                                    : activePicker === 'disciplines' && isDisciplineNew(item)
                                      ? 'border-emerald-400/45'
                                      : isItemLocked(item)
                                        ? 'border-amber-500/30 opacity-70'
                                        : 'border-slate-800'
                            "
                        >
                            <div class="min-w-0 space-y-1">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    <strong dir="ltr" class="text-sm text-white inline-block">{{ item.name }}</strong>
                                    <span v-if="isRtl && item.name_fa" class="text-xs text-slate-300">· {{ item.name_fa }}</span>
                                    <NewUnlockBadge v-if="activePicker === 'disciplines' && isDisciplineNew(item)" />
                                    <span
                                        v-if="item.min_level && item.min_level > 3"
                                        dir="ltr"
                                        class="text-[10px] font-mono px-1.5 py-0.5 rounded border inline-block"
                                        :class="isItemLocked(item) ? 'bg-amber-500/15 border-amber-500/35 text-amber-200' : 'bg-slate-900 border-slate-700 text-slate-300'"
                                    >
                                        Lvl {{ item.min_level }}
                                    </span>
                                    <span
                                        v-if="item.ki_cost !== undefined"
                                        dir="ltr"
                                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-200 inline-block"
                                    >
                                        {{ item.ki_cost > 0 ? `${item.ki_cost} Ki` : t('classOptions.freeTag') }}
                                    </span>
                                    <span
                                        v-if="item.sorcery_cost_text"
                                        dir="ltr"
                                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-200 inline-block"
                                    >
                                        {{ isRtl ? (item.sorcery_cost_text_fa || item.sorcery_cost_text) : item.sorcery_cost_text }}
                                    </span>
                                    <span
                                        v-if="item.stackable"
                                        class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-emerald-300"
                                    >
                                        {{ t('classOptions.stackableBadge') }}
                                    </span>
                                </div>
                                <p class="text-xs text-slate-300 leading-relaxed">
                                    {{ isRtl ? (item.summary_fa || item.summary) : item.summary }}
                                </p>
                            </div>

                            <button
                                type="button"
                                :disabled="item.id === 'elemental-attunement' || (!isItemSelected(item.id) && (isItemLocked(item) || isAtMaxCap))"
                                @click="toggleOption(activePicker, item.id)"
                                class="px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                                :class="
                                    isItemSelected(item.id)
                                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 hover:bg-rose-500/20 hover:border-rose-400 hover:text-rose-200'
                                        : 'bg-amber-500/20 border-amber-400/50 text-amber-200 hover:bg-amber-500 hover:text-slate-950'
                                "
                            >
                                {{ isItemSelected(item.id) ? t('classOptions.selectedBtn') : t('classOptions.selectBtn') }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { useI18n } from '../composables/useI18n';
import {
    BATTLE_MASTER_MANEUVERS,
    ELEMENTAL_DISCIPLINES,
    SORCERER_METAMAGIC,
    getManeuverMaxCount,
    getDisciplineMaxCount,
    getElementalMaxKi,
    getMetamagicMaxCount,
    searchClassOptions,
} from '../data/yadollahClassOptions';
import { getAbilityModifier } from '../utils/sheetNormalizer';

const { isRtl, t } = useI18n();

const props = defineProps({
    data: { type: Object, required: true },
    profBonus: { type: Number, default: 2 },
    canEdit: { type: Boolean, default: false },
});

const emit = defineEmits(['rollFeature', 'spendSorceryPoints', 'clearUnlockCategory']);

const expanded = reactive({});
const activePicker = ref(null);
const pickerSearch = ref('');
const onlyNewDisciplines = ref(false);
const twinnedLevel = ref(1);

const toggleExpand = (k) => {
    expanded[k] = !expanded[k];
};

const classEntries = computed(() => (Array.isArray(props.data?.classes) ? props.data.classes : []));
const featIds = computed(() => (Array.isArray(props.data?.feats) ? props.data.feats.map((f) => f?.id) : []));

const fighterEntry = computed(() => classEntries.value.find((e) => e.classId === 'fighter'));
const monkEntry = computed(() => classEntries.value.find((e) => e.classId === 'monk'));
const sorcEntry = computed(() => classEntries.value.find((e) => e.classId === 'sorcerer'));

const battleMasterLevel = computed(() =>
    fighterEntry.value?.subclassId === 'battle-master' ? Number(fighterEntry.value.level) || 0 : 0
);
const fourElementsLevel = computed(() =>
    monkEntry.value?.subclassId === 'four-elements' ? Number(monkEntry.value.level) || 0 : 0
);
const sorcererLevel = computed(() => Number(sorcEntry.value?.level) || 0);

const hasMartialAdept = computed(() => featIds.value.includes('martial-adept'));
const hasMetamagicAdept = computed(() => featIds.value.includes('metamagic-adept'));

const showManeuvers = computed(() => battleMasterLevel.value >= 3 || hasMartialAdept.value);
const showDisciplines = computed(() => fourElementsLevel.value >= 3);
const showMetamagic = computed(() => sorcererLevel.value >= 3 || hasMetamagicAdept.value);
const hasAnySection = computed(() => showManeuvers.value || showDisciplines.value || showMetamagic.value);

const highlights = computed(() => props.data?.level_up_highlights || null);
const newManeuverPicks = computed(() => Number(highlights.value?.new_maneuver_picks) || 0);
const newMetamagicPicks = computed(() => Number(highlights.value?.new_metamagic_picks) || 0);
const newDisciplineTierList = computed(() =>
    Array.isArray(highlights.value?.new_discipline_tiers) ? highlights.value.new_discipline_tiers : []
);

const isDisciplineNew = (d) =>
    newDisciplineTierList.value.includes(Number(d?.min_level) || 3);

const newDisciplineCount = computed(() =>
    newDisciplineTierList.value.length > 0
        ? ELEMENTAL_DISCIPLINES.filter((d) => isDisciplineNew(d)).length
        : 0
);

// Battle Master math
const maneuverMax = computed(() => getManeuverMaxCount(battleMasterLevel.value, hasMartialAdept.value));
const maneuverDc = computed(() => {
    const strMod = getAbilityModifier(props.data?.stats?.str);
    const dexMod = getAbilityModifier(props.data?.stats?.dex);
    return 8 + props.profBonus + Math.max(strMod, dexMod);
});
const superiorityDie = computed(() => {
    if (battleMasterLevel.value >= 18) return '1d12';
    if (battleMasterLevel.value >= 10) return '1d10';
    if (battleMasterLevel.value >= 3) return '1d8';
    return '1d6';
});
const superiorityMax = computed(() => {
    let base = 0;
    if (battleMasterLevel.value >= 15) base = 6;
    else if (battleMasterLevel.value >= 7) base = 5;
    else if (battleMasterLevel.value >= 3) base = 4;
    return base + (hasMartialAdept.value ? 1 : 0);
});
const superiorityRemaining = computed(() =>
    Math.max(0, superiorityMax.value - (Number(props.data?.class_resources_used?.superiority_dice) || 0))
);

// Four Elements math
const disciplineMax = computed(() => getDisciplineMaxCount(fourElementsLevel.value));
const maxElementalKi = computed(() => getElementalMaxKi(fourElementsLevel.value));
const kiMax = computed(() => Math.max(0, fourElementsLevel.value));
const kiRemaining = computed(() =>
    Math.max(0, kiMax.value - (Number(props.data?.class_resources_used?.ki_points) || 0))
);

// Sorcerer Metamagic math
const metamagicMax = computed(() => getMetamagicMaxCount(sorcererLevel.value, hasMetamagicAdept.value));
const spMax = computed(() =>
    (sorcererLevel.value >= 2 ? sorcererLevel.value : 0) + (hasMetamagicAdept.value ? 2 : 0)
);
const spRemaining = computed(() =>
    Math.max(0, spMax.value - (Number(props.data?.class_resources_used?.sorcery_points) || 0))
);

const selectedManeuverIds = computed(() =>
    Array.isArray(props.data?.selected_maneuvers) ? props.data.selected_maneuvers : []
);
const selectedDisciplineIds = computed(() => {
    const raw = Array.isArray(props.data?.selected_disciplines) ? props.data.selected_disciplines : [];
    return showDisciplines.value ? ['elemental-attunement', ...raw.filter((id) => id !== 'elemental-attunement')] : raw;
});
const chosenDisciplineCount = computed(() =>
    selectedDisciplineIds.value.filter((id) => id !== 'elemental-attunement').length
);
const selectedMetamagicIds = computed(() =>
    Array.isArray(props.data?.selected_metamagic) ? props.data.selected_metamagic : []
);

const selectedManeuvers = computed(() =>
    selectedManeuverIds.value.map((id) => BATTLE_MASTER_MANEUVERS.find((x) => x.id === id)).filter(Boolean)
);
const selectedDisciplines = computed(() =>
    selectedDisciplineIds.value.map((id) => ELEMENTAL_DISCIPLINES.find((x) => x.id === id)).filter(Boolean)
);
const selectedMetamagic = computed(() =>
    selectedMetamagicIds.value.map((id) => SORCERER_METAMAGIC.find((x) => x.id === id)).filter(Boolean)
);

const openPicker = (kind) => {
    activePicker.value = kind;
    pickerSearch.value = '';
    onlyNewDisciplines.value = false;
};

const pickerTitle = computed(() => {
    if (activePicker.value === 'maneuvers') return t('classOptions.maneuversTitle');
    if (activePicker.value === 'disciplines') return t('classOptions.disciplinesTitle');
    return t('classOptions.metamagicTitle');
});

const pickerItems = computed(() => {
    const base =
        activePicker.value === 'maneuvers'
            ? BATTLE_MASTER_MANEUVERS
            : activePicker.value === 'disciplines'
              ? ELEMENTAL_DISCIPLINES
              : SORCERER_METAMAGIC;
    const searched = pickerSearch.value ? searchClassOptions(pickerSearch.value, base) : base;
    if (activePicker.value === 'disciplines' && onlyNewDisciplines.value) {
        return searched.filter((d) => isDisciplineNew(d));
    }
    return searched;
});

const isItemSelected = (id) => {
    if (activePicker.value === 'maneuvers') return selectedManeuverIds.value.includes(id);
    if (activePicker.value === 'disciplines') return selectedDisciplineIds.value.includes(id);
    return selectedMetamagicIds.value.includes(id);
};

const isItemLocked = (item) =>
    activePicker.value === 'disciplines' && Number(item?.min_level || 3) > fourElementsLevel.value;

const isAtMaxCap = computed(() => {
    if (activePicker.value === 'maneuvers') return selectedManeuverIds.value.length >= maneuverMax.value;
    if (activePicker.value === 'disciplines') return chosenDisciplineCount.value >= disciplineMax.value;
    return selectedMetamagicIds.value.length >= metamagicMax.value;
});

const toggleOption = (kind, id) => {
    if (!props.canEdit) return;
    const field =
        kind === 'maneuvers'
            ? 'selected_maneuvers'
            : kind === 'disciplines'
              ? 'selected_disciplines'
              : 'selected_metamagic';
    if (!Array.isArray(props.data[field])) props.data[field] = [];
    if (kind === 'disciplines' && id === 'elemental-attunement') return;

    const idx = props.data[field].indexOf(id);
    if (idx >= 0) {
        props.data[field].splice(idx, 1);
    } else {
        const cap =
            kind === 'maneuvers'
                ? maneuverMax.value
                : kind === 'disciplines'
                  ? disciplineMax.value
                  : metamagicMax.value;
        if (props.data[field].length >= cap) return;
        props.data[field].push(id);
    }
};

const getMetamagicCost = (mm) =>
    mm.sorcery_cost === 'spell_level' ? Math.max(1, Number(twinnedLevel.value) || 1) : Number(mm.sorcery_cost) || 1;

const spendSp = (mm) => {
    const cost = getMetamagicCost(mm);
    emit('spendSorceryPoints', { option: mm, cost, max: spMax.value });
};

const rollManeuver = (m) => {
    emit('rollFeature', {
        feature: {
            id: m.id,
            name: m.name,
            name_fa: m.name_fa,
            uses_key: 'superiority_dice',
            uses_max: superiorityMax.value,
            roll_config: {
                kind: 'damage',
                label: m.name,
                dice: superiorityDie.value,
                mod_value: 0,
                dc: m.uses_save ? maneuverDc.value : null,
                save_ability: m.save_ability || null,
                resource_key: 'superiority_dice',
                resource_cost: 1,
                action_economy: m.action_type || 'special',
            },
        },
        applySelfHeal: false,
    });
};

const rollDiscipline = (d) => {
    const kiDc = 8 + props.profBonus + getAbilityModifier(props.data?.stats?.wis);
    emit('rollFeature', {
        feature: {
            id: d.id,
            name: d.name,
            name_fa: d.name_fa,
            uses_key: 'ki_points',
            uses_max: kiMax.value,
            roll_config: {
                kind: d.roll_config?.dice ? 'damage' : 'use_save',
                label: d.name,
                dice: d.roll_config?.dice || '',
                mod_value: 0,
                damage_type: d.roll_config?.damage_type ? String(d.roll_config.damage_type).toLowerCase() : null,
                dc: d.save_ability ? kiDc : null,
                save_ability: d.save_ability || null,
                resource_key: 'ki_points',
                resource_cost: Number(d.ki_cost) || 0,
                action_economy: d.action_type || 'action',
            },
        },
        applySelfHeal: false,
    });
};
</script>
