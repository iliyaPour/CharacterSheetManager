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
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0">
                        <div class="flex items-center gap-2.5 text-start min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="sparkles" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug">
                                {{ t('spells.pickerTitle') }}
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

                    <!-- Tabs -->
                    <div
                        class="flex flex-wrap sm:flex-nowrap border-b border-slate-800/90 bg-slate-950/70 p-2 sm:px-4 sm:pb-0 sm:pt-3 gap-1.5 shrink-0"
                        role="tablist"
                    >
                        <button
                            v-for="tab in pickerTabs"
                            :key="tab.key"
                            type="button"
                            role="tab"
                            :aria-selected="activeTab === tab.key"
                            @click="activeTab = tab.key"
                            class="flex-1 sm:flex-initial inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap border sm:border-0 sm:border-b-2 transition cursor-pointer"
                            :class="
                                activeTab === tab.key
                                    ? 'bg-slate-900/90 border-amber-500/40 sm:border-amber-400 text-amber-300'
                                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                            "
                        >
                            <AppIcon :name="tab.icon" icon-class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span>{{ tab.label }}</span>
                        </button>
                    </div>

                    <!-- Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- Tab 1: Yadollah 361-Spell Compendium -->
                        <div v-if="activeTab === 'srd'" class="space-y-3.5">
                            <!-- Search + Show All (361) Toggle -->
                            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="searchQuery"
                                        type="text"
                                        :placeholder="t('spells.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <button
                                    type="button"
                                    @click="showAllSpells = !showAllSpells"
                                    :aria-pressed="showAllSpells"
                                    class="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0"
                                    :class="
                                        showAllSpells
                                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                            : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                                    "
                                >
                                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-amber-400" />
                                    <span>{{ t('spells.multiclassToggle') }}</span>
                                </button>
                            </div>

                            <!-- Active Class/Subclass Context -->
                            <div
                                v-if="!showAllSpells"
                                class="text-[11px] text-slate-400 flex flex-wrap items-center gap-1.5"
                            >
                                <span class="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-semibold">
                                    {{ t('spells.classFilterBadge', { class: activeClassBadgeLabel, maxLevel: maxAccessibleLevel }) }}
                                </span>
                                <span v-if="maxAccessibleLevel === 0" class="text-amber-300">
                                    {{ t('spells.noLeveledAccessHint') }}
                                </span>
                            </div>

                            <!-- Cantrip Gained Inline Hint Banner -->
                            <div
                                v-if="cantripHints.length > 0"
                                class="rounded-xl bg-emerald-500/10 border border-emerald-400/35 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-200"
                            >
                                <div class="flex flex-wrap items-center gap-2">
                                    <NewUnlockBadge />
                                    <span v-for="hint in cantripHints" :key="hint.className">
                                        {{ t('unlocks.cantripSlotHint', { count: hint.count, class: localizeClass(hint.className) }) }}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    @click="selectedLevel = 0"
                                    class="text-[11px] font-bold text-emerald-300 hover:underline cursor-pointer"
                                >
                                    {{ t('unlocks.browseCantripsBtn') }}
                                </button>
                            </div>

                            <!-- Level Filter Pills -->
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button
                                    v-if="newSpellMatchCount > 0"
                                    type="button"
                                    @click="onlyNew = !onlyNew"
                                    :aria-pressed="onlyNew"
                                    class="px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1"
                                    :class="
                                        onlyNew
                                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                                            : 'bg-slate-950/70 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/15'
                                    "
                                >
                                    <span dir="ltr" class="inline-block font-mono">{{ t('unlocks.newFilterPill', { count: newSpellMatchCount }) }}</span>
                                </button>
                                <button
                                    v-if="newSpellMatchCount > 0"
                                    type="button"
                                    @click="$emit('clearUnlockCategory', 'spells'); onlyNew = false"
                                    class="px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-emerald-300 transition cursor-pointer"
                                >
                                    {{ t('unlocks.markAllSeenBtn') }}
                                </button>
                                <button
                                    type="button"
                                    @click="selectedLevel = 'all'"
                                    class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer"
                                    :class="
                                        selectedLevel === 'all'
                                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                    "
                                >
                                    {{ t('equipment.filterAll') }}
                                </button>
                                <button
                                    v-for="lvl in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]"
                                    :key="lvl"
                                    type="button"
                                    @click="selectedLevel = lvl"
                                    class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer"
                                    :class="[
                                        selectedLevel === lvl
                                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200',
                                        !showAllSpells && lvl > maxAccessibleLevel ? 'opacity-45' : '',
                                    ]"
                                >
                                    {{ lvl === 0 ? `${t('spells.cantripLabel')} (0)` : lvl }}
                                </button>
                            </div>

                            <!-- School, Action Type, Ritual, Concentration & Count Row -->
                            <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                                <div class="flex flex-wrap items-center gap-2">
                                    <select
                                        v-model="selectedSchool"
                                        :aria-label="t('spells.schoolFilterLabel')"
                                        class="fantasy-input px-2.5 py-1.5 rounded-xl text-xs"
                                    >
                                        <option value="all">{{ t('spells.allSchools') }}</option>
                                        <option
                                            v-for="sch in YADOLLAH_SCHOOLS"
                                            :key="sch.id"
                                            :value="sch.id.toLowerCase()"
                                        >
                                            {{ isRtl ? sch.name_fa : sch.name }}
                                        </option>
                                    </select>

                                    <select
                                        v-model="selectedActionType"
                                        :aria-label="t('spells.actionTypeFilterLabel')"
                                        class="fantasy-input px-2.5 py-1.5 rounded-xl text-xs"
                                    >
                                        <option value="all">{{ t('spells.allActionTypes') }}</option>
                                        <option value="action">{{ t('spells.actionTypeAction') }}</option>
                                        <option value="bonus">{{ t('spells.actionTypeBonus') }}</option>
                                        <option value="reaction">{{ t('spells.actionTypeReaction') }}</option>
                                        <option value="other">{{ t('spells.actionTypeOther') }}</option>
                                    </select>

                                    <button
                                        type="button"
                                        @click="ritualOnly = !ritualOnly"
                                        :aria-pressed="ritualOnly"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            ritualOnly
                                                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('spells.ritualOnlyToggle') }}
                                    </button>

                                    <button
                                        type="button"
                                        @click="concOnly = !concOnly"
                                        :aria-pressed="concOnly"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            concOnly
                                                ? 'bg-sky-500/20 border-sky-400/60 text-sky-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ t('spells.concOnlyToggle') }}
                                    </button>
                                </div>

                                <div class="flex items-center gap-2 text-[11px] text-slate-400">
                                    <span>
                                        {{ t('spells.showingCount', { shown: filteredSpells.length, total: YADOLLAH_SPELLS.length }) }}
                                    </span>
                                    <button
                                        v-if="hasActiveSecondaryFilters"
                                        type="button"
                                        @click="resetSecondaryFilters"
                                        class="text-amber-300 hover:underline font-semibold cursor-pointer"
                                    >
                                        {{ t('spells.resetFiltersBtn') }}
                                    </button>
                                </div>
                            </div>

                            <!-- Empty State -->
                            <div
                                v-if="filteredSpells.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 p-8 text-center space-y-3"
                            >
                                <p class="text-sm text-slate-400">{{ t('spells.noMatches') }}</p>
                                <div class="flex flex-wrap items-center justify-center gap-2">
                                    <button
                                        v-if="hasActiveSecondaryFilters"
                                        type="button"
                                        @click="resetSecondaryFilters"
                                        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition cursor-pointer"
                                    >
                                        {{ t('spells.resetFiltersBtn') }}
                                    </button>
                                    <button
                                        v-if="!showAllSpells"
                                        type="button"
                                        @click="showAllSpells = true"
                                        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition cursor-pointer"
                                    >
                                        <AppIcon name="sparkles" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('spells.multiclassToggle') }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Filtered Spells Grid -->
                            <template v-else>
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <div
                                        v-for="spell in visibleSpells"
                                        :key="spell.id"
                                        class="rounded-2xl bg-slate-950/80 border p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition"
                                        :class="
                                            isSpellHighlighted(spell)
                                                ? 'border-emerald-400/55 shadow-[0_0_16px_-10px_rgba(52,211,153,0.65)]'
                                                : 'border-slate-800/90 hover:border-amber-500/40'
                                        "
                                    >
                                        <div class="space-y-2">
                                            <div class="flex items-start justify-between gap-2">
                                                <div class="min-w-0">
                                                    <div class="flex flex-wrap items-center gap-1.5">
                                                        <h4 class="font-display font-bold text-sm text-white break-words">
                                                            <span dir="ltr" class="inline-block">{{ spell.name }}</span>
                                                        </h4>
                                                        <NewUnlockBadge
                                                            v-if="isSpellHighlighted(spell)"
                                                            :dismissible="true"
                                                            @dismiss="$emit('dismissUnlock', { category: 'spell', id: spell.id })"
                                                        />
                                                    </div>
                                                    <p
                                                        v-if="isRtl && spell.name_fa"
                                                        class="text-[11px] text-slate-400 mt-0.5"
                                                    >
                                                        {{ spell.name_fa }}
                                                    </p>
                                                </div>

                                                <div class="flex items-center gap-1 shrink-0">
                                                    <span
                                                        v-if="spell.yadollah_page"
                                                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                                                    >
                                                        <span v-if="isRtl">ص </span>
                                                        <span v-else>p. </span>
                                                        <span dir="ltr" class="inline-block tabular-nums">{{ spell.yadollah_page }}</span>
                                                    </span>
                                                    <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                                                        {{ spell.level === 0 ? t('spells.cantripLabel') : t('spells.levelTag', { level: spell.level }) }}
                                                    </span>
                                                </div>
                                            </div>

                                            <!-- School, Dice, Tags -->
                                            <div class="flex flex-wrap items-center gap-1.5">
                                                <span class="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                                                    {{ schoolLabel(spell.school) }}
                                                </span>

                                                <span
                                                    v-if="spell.damage_dice"
                                                    class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded font-medium"
                                                    :class="
                                                        spell.roll_type === 'heal'
                                                            ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-300'
                                                            : 'bg-rose-500/10 border border-rose-500/25 text-rose-300'
                                                    "
                                                >
                                                    <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                                        {{ spell.damage_dice }}{{ spell.add_spell_mod || spell.add_casting_mod ? ' + mod' : '' }}
                                                    </span>
                                                    <span v-if="spell.damage_type && String(spell.damage_type).toLowerCase() !== 'healing'">
                                                        {{ localizeDamageType(spell.damage_type) }}
                                                    </span>
                                                </span>

                                                <span
                                                    v-if="spell.upcast_dice"
                                                    dir="ltr"
                                                    class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-300 inline-block"
                                                >
                                                    +{{ spell.upcast_dice }}/lvl
                                                </span>

                                                <span
                                                    v-if="spell.aoe?.shape && spell.aoe?.size_ft"
                                                    dir="ltr"
                                                    class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-400/35 text-indigo-200 inline-block"
                                                >
                                                    {{ spell.aoe.size_ft }} ft {{ aoeShapeLabel(spell.aoe.shape) }}
                                                </span>

                                                <span
                                                    v-if="spell.material_cost_gp"
                                                    dir="ltr"
                                                    class="text-[10px] font-mono px-1.5 py-0.5 rounded border inline-block"
                                                    :class="
                                                        spell.material_consumed
                                                            ? 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                                                            : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                                                    "
                                                >
                                                    {{ spell.material_cost_gp }} gp{{ spell.material_consumed ? ` (${t('spells.materialConsumedTag')})` : '' }}
                                                </span>

                                                <span
                                                    v-if="!spell.upcast_dice && localizedUpcastEffect(spell)"
                                                    class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-200 inline-block"
                                                >
                                                    {{ localizedUpcastEffect(spell) }}
                                                </span>

                                                <span
                                                    v-if="spell.concentration"
                                                    class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold"
                                                    :title="t('spells.concentrationBadge')"
                                                >
                                                    {{ isRtl ? `${t('spells.concentrationBadge')} (C)` : 'C' }}
                                                </span>

                                                <span
                                                    v-if="spell.ritual"
                                                    class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold"
                                                    :title="t('spells.ritualBadge')"
                                                >
                                                    {{ isRtl ? `${t('spells.ritualBadge')} (R)` : 'R' }}
                                                </span>

                                                <span
                                                    v-if="spell.action_type === 'bonus'"
                                                    class="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/15 border border-violet-500/30 text-violet-300 font-bold"
                                                >
                                                    {{ t('spells.actionTypeBonus') }}
                                                </span>
                                                <span
                                                    v-else-if="spell.action_type === 'reaction'"
                                                    class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/35 text-sky-200 font-bold"
                                                >
                                                    {{ t('spells.actionTypeReaction') }}
                                                </span>

                                                <span
                                                    v-if="!showAllSpells && isSubclassOnlyMatch(spell)"
                                                    class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-semibold"
                                                >
                                                    {{ t('spells.subclassTag') }}
                                                </span>
                                            </div>

                                            <!-- Casting Time, Range, Duration & Components -->
                                            <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400">
                                                <span>{{ localizedCastingTime(spell) }}</span>
                                                <span>•</span>
                                                <span>{{ localizedRange(spell) }}</span>
                                                <template v-if="localizedDuration(spell)">
                                                    <span>•</span>
                                                    <span>{{ localizedDuration(spell) }}</span>
                                                </template>
                                                <template v-if="formatComponents(spell.components)">
                                                    <span>•</span>
                                                    <span dir="ltr" class="font-mono text-slate-300 inline-block">
                                                        {{ formatComponents(spell.components) }}
                                                    </span>
                                                </template>
                                            </div>

                                            <!-- Bilingual Description Preview -->
                                            <p
                                                v-if="getSpellDescription(spell)"
                                                :dir="getSpellDescriptionDir(spell)"
                                                class="text-[11px] leading-relaxed text-start line-clamp-3"
                                                :class="isRtl ? 'text-slate-300/90' : 'text-slate-400'"
                                            >
                                                {{ getSpellDescription(spell) }}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            @click="selectCompendiumSpell(spell)"
                                            class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('spells.addToSpellbookBtn') }}</span>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    v-if="filteredSpells.length > visibleCount"
                                    class="pt-2 flex justify-center"
                                >
                                    <button
                                        type="button"
                                        @click="visibleCount += 40"
                                        class="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-amber-300 transition cursor-pointer"
                                    >
                                        {{ t('spells.showMoreBtn', { remaining: filteredSpells.length - visibleCount }) }}
                                    </button>
                                </div>
                            </template>
                        </div>

                        <!-- Tab 2: Custom Spell Entry -->
                        <div v-else class="space-y-4">
                            <div
                                v-if="customError"
                                class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs"
                            >
                                {{ customError }}
                            </div>

                            <div class="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.nameEn') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.name"
                                        type="text"
                                        dir="auto"
                                        :placeholder="t('spells.customNamePlaceholder')"
                                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.nameFa') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.name_fa"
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
                                        {{ t('spells.levelField') }}
                                    </label>
                                    <select v-model.number="customForm.level" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option :value="0">{{ t('spells.cantripLabel') }} (0)</option>
                                        <option v-for="lvl in 9" :key="lvl" :value="lvl">{{ lvl }}</option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.schoolField') }}
                                    </label>
                                    <select v-model="customForm.school" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="sch in SPELL_SCHOOLS" :key="sch" :value="sch">
                                            {{ schoolLabel(sch) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.rollTypeField') }}
                                    </label>
                                    <select v-model="customForm.roll_type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="rt in CUSTOM_ROLL_TYPES" :key="rt" :value="rt">
                                            {{ t('spells.rollTypes.' + rt) }}
                                        </option>
                                    </select>
                                </div>

                                <div v-if="customForm.roll_type === 'save'">
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.saveAbilityField') }}
                                    </label>
                                    <select v-model="customForm.save_ability" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="ab in SAVE_ABILITIES" :key="ab" :value="ab">
                                            {{ ab.toUpperCase() }}
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.damageDiceLabel') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.damage_dice"
                                        type="text"
                                        dir="ltr"
                                        placeholder="e.g. 3d6"
                                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-mono text-start"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.damageTypeLabel') }}
                                    </label>
                                    <select v-model="customForm.damage_type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option value="">{{ t('armory.damageTypeNone') }}</option>
                                        <option v-for="dtype in DAMAGE_TYPES" :key="dtype" :value="dtype">
                                            {{ localizeDamageType(dtype) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.castingTimeField') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.casting_time"
                                        type="text"
                                        dir="auto"
                                        placeholder="1 Action"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('spells.rangeField') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.range"
                                        type="text"
                                        dir="auto"
                                        placeholder="60 ft"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                    />
                                </div>
                            </div>

                            <div class="flex flex-wrap items-center gap-4 pt-1">
                                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                    <input type="checkbox" v-model="customForm.add_casting_mod" class="w-4 h-4 rounded accent-amber-500" />
                                    <span>{{ t('spells.addCastingModToggle') }}</span>
                                </label>
                                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                    <input type="checkbox" v-model="customForm.concentration" class="w-4 h-4 rounded accent-sky-500" />
                                    <span>{{ t('spells.concentrationBadge') }}</span>
                                </label>
                                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                                    <input type="checkbox" v-model="customForm.ritual" class="w-4 h-4 rounded accent-emerald-500" />
                                    <span>{{ t('spells.ritualBadge') }}</span>
                                </label>
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                    {{ t('armory.descEnLabel') }}
                                </label>
                                <textarea
                                    v-model="customForm.description"
                                    dir="auto"
                                    rows="2"
                                    :placeholder="t('armory.descEnPlaceholder')"
                                    class="fantasy-input w-full p-3 rounded-xl text-xs leading-relaxed"
                                ></textarea>
                            </div>

                            <div class="flex justify-end pt-2 border-t border-slate-800/80">
                                <button
                                    type="button"
                                    @click="submitCustomSpell"
                                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-4 h-4" />
                                    <span>{{ t('spells.addCustomBtn') }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue';
import AppIcon from './AppIcon.vue';
import NewUnlockBadge from './NewUnlockBadge.vue';
import { STANDARD_CLASSES, useI18n } from '../composables/useI18n';
import { isSpellNew, getGainedCantripHints } from '../utils/newUnlocks';
import {
    YADOLLAH_SPELLS,
    SPELL_CLASSES,
    SPELL_SCHOOLS as YADOLLAH_SCHOOLS,
} from '../data/yadollahSpells';
import { findClassByIdOrName } from '../data/yadollahClasses';
import { DAMAGE_TYPES } from '../utils/combatCalc';
import {
    SPELL_SCHOOLS,
    SAVE_ABILITIES,
    getMaxAccessibleSpellLevel,
} from '../utils/spellCalc';

const {
    isRtl,
    t,
    canonicalClass,
    localizeClass,
    localizeItemName,
    localizeDamageType,
} = useI18n();

const CUSTOM_ROLL_TYPES = ['attack', 'save', 'heal', 'damage', 'utility'];

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    characterClass: {
        type: String,
        default: '',
    },
    spellcastingClass: {
        type: String,
        default: '',
    },
    characterLevel: {
        type: Number,
        default: 1,
    },
    classEntries: {
        type: Array,
        default: () => [],
    },
    sheetProxy: {
        type: Object,
        default: null,
    },
    initialFilterNew: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(['close', 'add', 'dismissUnlock', 'clearUnlockCategory']);

const activeTab = ref('srd');
const searchQuery = ref('');
const selectedLevel = ref('all');
const selectedSchool = ref('all');
const selectedActionType = ref('all');
const ritualOnly = ref(false);
const concOnly = ref(false);
const onlyNew = ref(false);
const showAllSpells = ref(false);
const visibleCount = ref(40);
const customError = ref('');

const customForm = reactive({
    name: '',
    name_fa: '',
    level: 1,
    school: 'evocation',
    roll_type: 'attack',
    save_ability: 'dex',
    damage_dice: '',
    damage_type: '',
    add_casting_mod: false,
    casting_time: '1 Action',
    range: '60 ft',
    concentration: false,
    ritual: false,
    description: '',
});

const pickerTabs = computed(() => [
    { key: 'srd', label: t('spells.tabSrd'), icon: 'sparkles' },
    { key: 'custom', label: t('spells.tabCustom'), icon: 'plus' },
]);

const matchedClassInfo = computed(() => {
    const combined = `${props.characterClass || ''} ${props.spellcastingClass || ''}`
        .trim()
        .toLowerCase();

    const matchedFromEntries = (props.classEntries || [])
        .map((e) => findClassByIdOrName(e.classId))
        .filter(Boolean)
        .map((c) => c.id);

    const matchedStandard = Array.from(
        new Set([
            ...matchedFromEntries,
            ...STANDARD_CLASSES.filter((cls) =>
                new RegExp(`\\b${cls.toLowerCase()}\\b`, 'i').test(combined)
            ).map((c) => c.toLowerCase()),
        ])
    );

    const subclassTokens = (props.classEntries || []).flatMap((e) => {
        const cls = findClassByIdOrName(e.classId);
        const sub = cls?.subclasses?.find((s) => s.id === e.subclassId);
        return sub ? sub.name.toLowerCase().split(/\s+/).filter((t) => t.length >= 4) : [];
    });

    const rawTokens = Array.from(
        new Set([
            ...subclassTokens,
            ...combined
                .split(/[\s/,;|()]+/)
                .map((tok) => tok.trim())
                .filter((tok) => tok.length >= 3),
        ])
    );

    const matchedCasters = SPELL_CLASSES.filter((c) =>
        matchedStandard.includes(c.toLowerCase())
    );

    const hasClassOrSubclassSignal =
        matchedStandard.length > 0 ||
        YADOLLAH_SPELLS.some((sp) =>
            (sp.subclasses || []).some((sc) =>
                rawTokens.some((tok) => sc.toLowerCase().includes(tok))
            )
        );

    return {
        matchedStandard,
        matchedCasters,
        rawTokens,
        hasClassOrSubclassSignal,
    };
});

const maxAccessibleLevel = computed(() => {
    if (Array.isArray(props.classEntries) && props.classEntries.length > 0) {
        const levels = props.classEntries.map((e) => {
            const cls = findClassByIdOrName(e.classId);
            const sub = cls?.subclasses?.find((s) => s.id === e.subclassId);
            if (sub && sub.caster_type === 'third') {
                return Math.min(4, Math.ceil((Number(e.level) || 1) / 6));
            }
            if (!cls || cls.spellcasting?.type === 'none') return 0;
            return getMaxAccessibleSpellLevel(cls.id, Number(e.level) || 1);
        });
        return Math.max(0, ...levels);
    }

    const list = matchedClassInfo.value.matchedStandard;
    if (list.length === 0) {
        const canon = canonicalClass(props.characterClass) || props.characterClass;
        return getMaxAccessibleSpellLevel(canon, props.characterLevel);
    }
    return Math.max(
        ...list.map((cls) => getMaxAccessibleSpellLevel(cls, props.characterLevel))
    );
});

const activeClassBadgeLabel = computed(() => {
    const list = matchedClassInfo.value.matchedStandard;
    if (list.length > 1) {
        return list.map((c) => localizeClass(c)).join(' / ');
    }
    return localizeClass(props.spellcastingClass || props.characterClass);
});

const matchesSpellClassOrSubclass = (spell) => {
    const { matchedStandard, rawTokens } = matchedClassInfo.value;
    const baseMatch = (spell.classes || []).some((c) =>
        matchedStandard.includes(c.toLowerCase())
    );
    if (baseMatch) return true;

    return (spell.subclasses || []).some((sc) => {
        const lowerSc = sc.toLowerCase();
        if (matchedStandard.some((cls) => lowerSc.includes(cls))) return true;
        return rawTokens.some((tok) => tok.length >= 4 && lowerSc.includes(tok));
    });
};

const isSubclassOnlyMatch = (spell) => {
    const { matchedStandard } = matchedClassInfo.value;
    if (matchedStandard.length === 0) return false;
    const baseMatch = (spell.classes || []).some((c) =>
        matchedStandard.includes(c.toLowerCase())
    );
    return !baseMatch;
};

const isSpellHighlighted = (spell) =>
    props.sheetProxy ? isSpellNew(props.sheetProxy, spell) : false;

const cantripHints = computed(() =>
    props.sheetProxy ? getGainedCantripHints(props.sheetProxy) : []
);

const newSpellMatchCount = computed(() => {
    if (!props.sheetProxy) return 0;
    return YADOLLAH_SPELLS.filter((sp) => isSpellNew(props.sheetProxy, sp)).length;
});

const filteredSpells = computed(() => {
    const q = searchQuery.value.toLowerCase();

    const list = YADOLLAH_SPELLS.filter((spell) => {
        if (onlyNew.value && !isSpellHighlighted(spell)) return false;

        if (!showAllSpells.value && !onlyNew.value) {
            if (!matchesSpellClassOrSubclass(spell)) return false;
            if (spell.level > maxAccessibleLevel.value) return false;
        }

        if (selectedLevel.value !== 'all' && spell.level !== Number(selectedLevel.value)) {
            return false;
        }

        if (
            selectedSchool.value !== 'all' &&
            String(spell.school || '').toLowerCase() !== selectedSchool.value
        ) {
            return false;
        }

        if (
            selectedActionType.value !== 'all' &&
            String(spell.action_type || 'action').toLowerCase() !== selectedActionType.value
        ) {
            return false;
        }

        if (ritualOnly.value && !spell.ritual) return false;
        if (concOnly.value && !spell.concentration) return false;

        if (!q) return true;

        const schoolMeta = YADOLLAH_SCHOOLS.find(
            (s) => s.id.toLowerCase() === String(spell.school || '').toLowerCase()
        );

        return (
            spell.name.toLowerCase().includes(q) ||
            (spell.name_fa && spell.name_fa.toLowerCase().includes(q)) ||
            (spell.description_fa && spell.description_fa.toLowerCase().includes(q)) ||
            (spell.description && spell.description.toLowerCase().includes(q)) ||
            String(spell.school || '').toLowerCase().includes(q) ||
            (schoolMeta?.name_fa && schoolMeta.name_fa.toLowerCase().includes(q)) ||
            (spell.casting_time && spell.casting_time.toLowerCase().includes(q)) ||
            (spell.casting_time_fa && spell.casting_time_fa.toLowerCase().includes(q)) ||
            (spell.yadollah_page && String(spell.yadollah_page).includes(q)) ||
            (Array.isArray(spell.subclasses) &&
                spell.subclasses.some((sc) => sc.toLowerCase().includes(q)))
        );
    });

    if (onlyNew.value || props.initialFilterNew) {
        return [...list].sort((a, b) => Number(isSpellHighlighted(b)) - Number(isSpellHighlighted(a)));
    }
    return list;
});

const visibleSpells = computed(() =>
    filteredSpells.value.slice(0, visibleCount.value)
);

const hasActiveSecondaryFilters = computed(
    () =>
        Boolean(searchQuery.value) ||
        selectedLevel.value !== 'all' ||
        selectedSchool.value !== 'all' ||
        selectedActionType.value !== 'all' ||
        ritualOnly.value ||
        concOnly.value ||
        onlyNew.value
);

const resetSecondaryFilters = () => {
    searchQuery.value = '';
    selectedLevel.value = 'all';
    selectedSchool.value = 'all';
    selectedActionType.value = 'all';
    ritualOnly.value = false;
    concOnly.value = false;
    onlyNew.value = false;
};

watch(
    [
        searchQuery,
        selectedLevel,
        selectedSchool,
        selectedActionType,
        ritualOnly,
        concOnly,
        showAllSpells,
    ],
    () => {
        visibleCount.value = 40;
    }
);

const schoolLabel = (school) => {
    const norm = String(school || '').trim().toLowerCase();
    const key = `spells.schools.${norm}`;
    const resolved = t(key);
    return resolved === key ? school : resolved;
};

const localizedCastingTime = (spell) =>
    isRtl.value && spell.casting_time_fa ? spell.casting_time_fa : spell.casting_time || '';

const localizedRange = (spell) =>
    isRtl.value && spell.range_fa ? spell.range_fa : spell.range || '';

const localizedDuration = (spell) =>
    isRtl.value && spell.duration_fa ? spell.duration_fa : spell.duration || '';

const getSpellDescription = (spell) => {
    if (isRtl.value) {
        return spell?.description_fa || spell?.description || '';
    }
    return spell?.description || spell?.description_fa || '';
};

const getSpellDescriptionDir = (spell) => {
    if (isRtl.value && spell?.description_fa) return 'rtl';
    if (!isRtl.value && spell?.description) return 'ltr';
    if (spell?.description_fa && !spell?.description) return 'rtl';
    return 'ltr';
};

const formatComponents = (comps) => {
    if (Array.isArray(comps)) return comps.join(', ');
    if (typeof comps === 'string') return comps;
    return '';
};

const aoeShapeLabel = (shape) => {
    const key = `spells.aoeShapes.${String(shape || '').toLowerCase()}`;
    const resolved = t(key);
    return resolved === key ? shape : resolved;
};

const localizedUpcastEffect = (spell) =>
    isRtl.value
        ? spell?.upcast_effect_fa || spell?.upcast_effect || ''
        : spell?.upcast_effect || spell?.upcast_effect_fa || '';

const selectCompendiumSpell = (spell) => {
    emit('add', {
        ...spell,
        source: 'yadollah',
    });
    emit('close');
};

const submitCustomSpell = () => {
    customError.value = '';
    if (!customForm.name.trim()) {
        customError.value = t('spells.customNameRequired');
        return;
    }

    emit('add', {
        source: 'custom',
        id: null,
        name: customForm.name.trim(),
        name_fa: customForm.name_fa.trim() || null,
        level: Number(customForm.level) || 0,
        school: customForm.school,
        casting_time: customForm.casting_time.trim() || '1 Action',
        action_type: /bonus/i.test(customForm.casting_time)
            ? 'bonus'
            : /reaction/i.test(customForm.casting_time)
              ? 'reaction'
              : 'action',
        range: customForm.range.trim() || '60 ft',
        concentration: !!customForm.concentration,
        ritual: !!customForm.ritual,
        roll_type: customForm.roll_type,
        save_ability: customForm.roll_type === 'save' ? customForm.save_ability : null,
        damage_dice: customForm.damage_dice.trim() || null,
        damage_type: customForm.damage_type || null,
        add_casting_mod: !!customForm.add_casting_mod,
        add_spell_mod: !!customForm.add_casting_mod,
        description: customForm.description.trim() || null,
        description_fa: null,
    });
    emit('close');
};

const resetCustomForm = () => {
    customError.value = '';
    customForm.name = '';
    customForm.name_fa = '';
    customForm.level = 1;
    customForm.school = 'evocation';
    customForm.roll_type = 'attack';
    customForm.save_ability = 'dex';
    customForm.damage_dice = '';
    customForm.damage_type = '';
    customForm.add_casting_mod = false;
    customForm.casting_time = '1 Action';
    customForm.range = '60 ft';
    customForm.concentration = false;
    customForm.ritual = false;
    customForm.description = '';
};

watch(
    () => props.open,
    (isOpen) => {
        if (!isOpen) return;
        activeTab.value = 'srd';
        resetSecondaryFilters();
        onlyNew.value = Boolean(props.initialFilterNew && newSpellMatchCount.value > 0);
        visibleCount.value = 40;
        showAllSpells.value = !matchedClassInfo.value.hasClassOrSubclassSignal;
        resetCustomForm();
    }
);

const handleEsc = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', handleEsc));
onUnmounted(() => window.removeEventListener('keydown', handleEsc));
</script>
