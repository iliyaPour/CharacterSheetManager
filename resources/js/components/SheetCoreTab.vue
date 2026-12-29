<template>
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 text-start">
        <!-- LEFT COLUMN: Abilities, Inspiration, Proficiency, Saves, Skills & Languages -->
        <div class="lg:col-span-4 space-y-4">
            <!-- 6 Ability Score Medallions -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                        <span>{{ t('sheet.abilityScoresTitle') }}</span>
                        <span
                            v-if="exhaustionEffects.disadvantageAbilityChecks"
                            class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-200 normal-case tracking-normal"
                        >
                            {{ t('rulesSystem.disadvShort') }}
                        </span>
                    </h3>
                    <span
                        v-if="statsLocked"
                        class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300"
                        :title="t('sheet.statsLockedHint')"
                    >
                        <AppIcon name="lock" icon-class="w-3 h-3 shrink-0" />
                        <span>{{ t('sheet.statsLockedBadge') }}</span>
                    </span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
                    <div
                        v-for="stat in ABILITY_KEYS"
                        :key="stat.key"
                        class="rounded-2xl p-2.5 bg-slate-900/80 border border-slate-800/90 hover:border-amber-500/40 transition flex flex-col items-center gap-2"
                    >
                        <span class="text-[11px] font-extrabold tracking-wider text-amber-400 text-center">
                            {{ isRtl ? `${abilityLabel(stat.key)} (${stat.short})` : `${stat.short} · ${abilityLabel(stat.key)}` }}
                        </span>

                        <button
                            type="button"
                            @click="$emit('rollAbility', stat.key)"
                            class="w-full py-1.5 px-2 rounded-xl bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/60 transition cursor-pointer flex flex-col items-center group"
                            :title="t('sheet.rollAbilityTitle', { label: abilityLabel(stat.key), mod: formatSignedModifier(getAbilityModifier(data.stats[stat.key])) })"
                        >
                            <span
                                dir="ltr"
                                class="font-mono text-2xl font-extrabold tabular-nums inline-block text-white group-hover:text-amber-300 leading-none"
                            >
                                {{ formatSignedModifier(getAbilityModifier(data.stats[stat.key])) }}
                            </span>
                            <span class="mt-1 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500 group-hover:text-amber-300">
                                <AppIcon name="d20" icon-class="w-2.5 h-2.5" />
                                <span>{{ t('sheet.rollTag') }}</span>
                            </span>
                        </button>

                        <div class="flex items-center gap-1.5">
                            <AppIcon
                                v-if="statsLocked"
                                name="lock"
                                icon-class="w-3 h-3 text-amber-400/85 shrink-0"
                            />
                            <input
                                v-model.number="data.stats[stat.key]"
                                :disabled="!canEdit || statsLocked"
                                type="number"
                                dir="ltr"
                                min="1"
                                max="30"
                                class="fantasy-input w-14 text-center py-0.5 rounded-full text-xs font-mono font-bold tabular-nums disabled:opacity-70"
                                :aria-label="abilityLabel(stat.key)"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <!-- Inspiration & Proficiency Bonus -->
            <div class="grid grid-cols-2 gap-2.5">
                <button
                    type="button"
                    :disabled="!canEdit"
                    @click="data.inspiration = !data.inspiration"
                    class="rounded-2xl p-3 border flex items-center justify-between gap-2 transition cursor-pointer disabled:cursor-default text-start"
                    :class="
                        data.inspiration
                            ? 'bg-amber-500/15 border-amber-400/60 shadow-[0_0_20px_-8px_rgba(251,191,36,0.65)]'
                            : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-700'
                    "
                >
                    <div class="min-w-0">
                        <span class="block text-[11px] font-bold uppercase tracking-wider text-amber-300 truncate">
                            {{ t('sheet.inspirationLabel') }}
                        </span>
                        <span class="block text-[10px] text-slate-400 mt-0.5">
                            {{ data.inspiration ? t('sheet.inspirationActive') : t('sheet.inspirationInactive') }}
                        </span>
                    </div>
                    <span
                        class="w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 transition"
                        :class="
                            data.inspiration
                                ? 'bg-amber-400 border-amber-300 text-slate-950'
                                : 'bg-slate-900 border-slate-700 text-slate-600'
                        "
                    >
                        <AppIcon name="sparkles" icon-class="w-4 h-4" />
                    </span>
                </button>

                <div class="rounded-2xl p-3 bg-slate-950/60 border border-slate-800/90 flex items-center justify-between gap-2">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-slate-300 leading-tight">
                        {{ t('sheet.proficiencyBadge') }}
                    </span>
                    <span
                        dir="ltr"
                        class="font-mono text-xl font-extrabold text-amber-300 tabular-nums inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/15 border border-amber-500/35"
                    >
                        +{{ profBonus }}
                    </span>
                </div>
            </div>

            <!-- Saving Throws -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300">
                        {{ t('sheet.savingThrowsTitle') }}
                    </h3>
                    <span
                        v-if="exhaustionEffects.disadvantageAttacksAndSaves"
                        class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-200"
                    >
                        {{ t('rulesSystem.disadvShort') }}
                    </span>
                </div>

                <div class="space-y-1.5">
                    <div
                        v-for="stat in ABILITY_KEYS"
                        :key="'save-' + stat.key"
                        class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border transition"
                        :class="
                            data.saving_throws[stat.key]?.proficient
                                ? 'bg-amber-500/[0.06] border-amber-500/30'
                                : 'bg-slate-900/60 border-slate-800/80'
                        "
                    >
                        <div class="flex items-center gap-2 min-w-0 flex-1">
                            <button
                                type="button"
                                :disabled="!canEdit"
                                @click="toggleSavingThrowProf(stat.key)"
                                class="w-4 h-4 rounded-full border flex items-center justify-center transition cursor-pointer disabled:cursor-default shrink-0"
                                :class="
                                    data.saving_throws[stat.key]?.proficient
                                        ? 'bg-amber-400 border-amber-300'
                                        : 'bg-slate-950 border-slate-600 hover:border-amber-400/60'
                                "
                                :aria-label="`${abilityLabel(stat.key)} ${t('sheet.savingThrowsTitle')}`"
                            ></button>
                            <span
                                class="text-xs font-medium truncate"
                                :class="data.saving_throws[stat.key]?.proficient ? 'text-amber-200' : 'text-slate-200'"
                            >
                                {{ abilityLabel(stat.key) }}
                            </span>
                            <span
                                v-if="stat.key === 'dex' && coverBonusInfo.dexSaveBonus > 0"
                                dir="ltr"
                                class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-400/35 text-sky-300 shrink-0 inline-block"
                            >
                                +{{ coverBonusInfo.dexSaveBonus }}
                            </span>
                        </div>

                        <div class="flex items-center gap-1.5 shrink-0">
                            <input
                                v-if="canEdit"
                                v-model.number="data.saving_throws[stat.key].bonus"
                                type="number"
                                dir="ltr"
                                min="-20"
                                max="20"
                                :placeholder="t('sheet.bonusPlaceholder')"
                                :title="t('sheet.bonusPlaceholder')"
                                class="w-11 text-center bg-slate-950/90 border border-slate-800 rounded-lg py-0.5 text-[10px] font-mono text-slate-300 focus:outline-none focus:border-amber-500"
                            />
                            <button
                                type="button"
                                @click="$emit('rollSavingThrow', stat.key)"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/50 font-mono text-xs font-bold text-amber-300 transition cursor-pointer"
                            >
                                <AppIcon name="d20" icon-class="w-3 h-3 text-slate-500" />
                                <span dir="ltr" class="inline-block tabular-nums">
                                    {{ formatSignedModifier(savingThrowBonus(stat.key)) }}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 18 Skills -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                            <span>{{ t('sheet.skillsSectionTitle') }}</span>
                            <span
                                v-if="exhaustionEffects.disadvantageAbilityChecks"
                                class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-200 normal-case tracking-normal"
                            >
                                {{ t('rulesSystem.disadvShort') }}
                            </span>
                        </h3>
                        <p class="text-[10px] text-slate-500 mt-0.5">
                            {{ t('sheet.proficiencyCycleHint') }}
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-2">
                    <div class="relative flex-1">
                        <AppIcon
                            name="search"
                            icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-2.5 pointer-events-none"
                        />
                        <input
                            v-model.trim="skillSearch"
                            type="text"
                            :placeholder="t('sheet.filterSkillsPlaceholder')"
                            class="fantasy-input w-full ps-8 pe-2.5 py-1.5 rounded-xl text-xs"
                        />
                    </div>
                    <button
                        type="button"
                        @click="proficientOnly = !proficientOnly"
                        class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition cursor-pointer shrink-0"
                        :class="
                            proficientOnly
                                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        "
                    >
                        {{ t('sheet.proficientFilterBtn', { count: proficientCount }) }}
                    </button>
                </div>

                <div
                    v-if="filteredSkills.length === 0"
                    class="rounded-xl border border-dashed border-slate-800 p-4 text-center text-xs text-slate-400"
                >
                    {{ t('sheet.noSkillsMatch') }}
                </div>

                <div v-else class="space-y-1.5">
                    <div
                        v-for="skill in filteredSkills"
                        :key="skill.key"
                        class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border transition"
                        :class="
                            data.skills[skill.key]?.expertise
                                ? 'bg-amber-500/10 border-amber-400/45'
                                : data.skills[skill.key]?.proficient
                                  ? 'bg-amber-500/[0.05] border-amber-500/30'
                                  : 'bg-slate-900/60 border-slate-800/80'
                        "
                    >
                        <div class="flex items-center gap-2 min-w-0 flex-1">
                            <button
                                type="button"
                                :disabled="!canEdit"
                                @click="cycleSkillProficiency(skill.key)"
                                class="w-5 h-5 rounded-full border flex items-center justify-center transition cursor-pointer disabled:cursor-default shrink-0"
                                :class="
                                    data.skills[skill.key]?.expertise
                                        ? 'bg-amber-300 border-amber-200 text-slate-950 ring-2 ring-amber-400/45'
                                        : data.skills[skill.key]?.proficient
                                          ? 'bg-amber-400 border-amber-300 text-slate-950'
                                          : 'bg-slate-950 border-slate-600 hover:border-amber-400/60'
                                "
                                :title="skillStateTitle(skill.key)"
                                :aria-label="`${skillLabel(skill.key)}: ${skillStateTitle(skill.key)}`"
                            >
                                <span
                                    v-if="data.skills[skill.key]?.expertise"
                                    dir="ltr"
                                    class="text-[8px] font-mono font-black leading-none"
                                >
                                    2×
                                </span>
                            </button>

                            <span
                                class="text-xs font-medium truncate"
                                :class="
                                    data.skills[skill.key]?.proficient || data.skills[skill.key]?.expertise
                                        ? 'text-amber-200'
                                        : 'text-slate-200'
                                "
                            >
                                {{ skillLabel(skill.key) }}
                            </span>
                            <span
                                dir="ltr"
                                class="text-[9px] font-mono uppercase px-1 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 shrink-0 inline-block"
                            >
                                {{ skill.stat }}
                            </span>
                            <span
                                v-if="skill.key === 'stealth' && autoAcInfo.stealthDisadvantage"
                                :title="t('equipment.stealthDisadvBadge')"
                                class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[9px] font-bold shrink-0"
                            >
                                <AppIcon name="alert" icon-class="w-2.5 h-2.5" />
                                <span class="hidden sm:inline">{{ t('equipment.stealthDisadvBadge') }}</span>
                            </span>
                        </div>

                        <div class="flex items-center gap-1.5 shrink-0">
                            <input
                                v-if="canEdit"
                                v-model.number="data.skills[skill.key].bonus"
                                type="number"
                                dir="ltr"
                                min="-20"
                                max="20"
                                :placeholder="t('sheet.bonusPlaceholder')"
                                :title="t('sheet.bonusPlaceholder')"
                                class="w-10 text-center bg-slate-950/90 border border-slate-800 rounded-lg py-0.5 text-[10px] font-mono text-slate-300 focus:outline-none focus:border-amber-500"
                            />
                            <button
                                type="button"
                                @click="$emit('rollSkill', skill)"
                                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/50 font-mono text-xs font-bold text-amber-300 transition cursor-pointer"
                                :title="t('sheet.rollSkillTitle', { label: skillLabel(skill.key), mod: formatSignedModifier(skillBonus(skill)) })"
                            >
                                <AppIcon name="d20" icon-class="w-3 h-3 text-slate-500" />
                                <span dir="ltr" class="inline-block tabular-nums">
                                    {{ formatSignedModifier(skillBonus(skill)) }}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Passive Wisdom (Perception) & Passive Senses -->
            <section class="rounded-2xl bg-slate-950/60 border border-amber-500/30 p-3.5 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300 flex items-center justify-center shrink-0">
                            <AppIcon name="eye" icon-class="w-4 h-4" />
                        </span>
                        <span class="text-xs font-bold text-amber-200 leading-tight">
                            {{ t('sheet.passiveWisdomTitle') }}
                        </span>
                    </div>
                    <span
                        dir="ltr"
                        class="font-mono text-xl font-extrabold text-amber-300 tabular-nums inline-block shrink-0"
                    >
                        {{ passivePerception }}
                    </span>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80 text-[11px]">
                    <div class="flex items-center gap-2 text-slate-400">
                        <span>{{ t('sheet.passiveInv') }}: <strong dir="ltr" class="font-mono text-slate-200 inline-block">{{ passiveInvestigation }}</strong></span>
                        <span>•</span>
                        <span>{{ t('sheet.passiveIns') }}: <strong dir="ltr" class="font-mono text-slate-200 inline-block">{{ passiveInsight }}</strong></span>
                    </div>

                    <div v-if="canEdit" class="flex items-center gap-1.5">
                        <label class="text-[10px] text-slate-400">{{ t('sheet.passiveBonusLabel') }}</label>
                        <input
                            v-model.number="data.passive_perception_bonus"
                            type="number"
                            dir="ltr"
                            min="-10"
                            max="20"
                            class="w-12 text-center bg-slate-900 border border-slate-800 rounded-lg py-0.5 text-[11px] font-mono text-amber-300 focus:outline-none focus:border-amber-500"
                        />
                    </div>
                </div>
            </section>

            <!-- Other Proficiencies & Languages -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-2">
                <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300">
                    {{ t('sheet.otherProfLanguagesTitle') }}
                </h3>
                <textarea
                    v-model="data.other_proficiencies_languages"
                    :disabled="!canEdit"
                    dir="auto"
                    rows="5"
                    :placeholder="t('sheet.otherProfLanguagesPlaceholder')"
                    class="fantasy-input w-full p-3 rounded-xl text-xs leading-relaxed"
                ></textarea>
            </section>
        </div>

        <!-- CENTER COLUMN: Combat Vitals, Hit Dice, Death Saves, Attacks, Equipment & Currency -->
        <div class="lg:col-span-4 space-y-4">
            <!-- AC Shield, Initiative & Speed -->
            <div class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 space-y-2.5">
                <div class="grid grid-cols-3 gap-2.5 items-stretch">
                    <!-- Armor Class -->
                    <div class="relative rounded-2xl bg-slate-900/90 border border-sky-500/30 p-2.5 flex flex-col items-center justify-center text-center min-h-[104px]">
                        <AppIcon name="shield" icon-class="w-5 h-5 text-sky-400/70 mb-1" />
                        <span class="text-[9px] font-bold uppercase tracking-wider text-sky-300 leading-tight">
                            {{ t('sheet.acLabel') }}
                        </span>
                        <input
                            v-model.number="data.ac"
                            :disabled="!canEdit || !!data.auto_ac"
                            type="number"
                            dir="ltr"
                            min="0"
                            max="50"
                            class="w-14 text-center bg-transparent font-mono text-2xl font-extrabold tabular-nums text-sky-300 focus:outline-none focus:ring-1 focus:ring-sky-400/50 rounded-lg mt-0.5 disabled:opacity-90"
                            :aria-label="t('sheet.acAria')"
                        />
                        <span
                            v-if="coverBonusInfo.acBonus > 0"
                            dir="ltr"
                            class="mt-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-sky-500/20 border border-sky-400/45 text-sky-200 inline-block"
                        >
                            {{ t('rulesSystem.coverAcDexPill', { bonus: coverBonusInfo.acBonus }) }}
                        </span>
                        <span
                            v-else-if="coverBonusInfo.blocksDirectTarget"
                            class="mt-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/45 text-indigo-200"
                        >
                            {{ t('rulesSystem.coverFullPill') }}
                        </span>
                    </div>

                    <!-- Initiative -->
                    <div class="rounded-2xl bg-slate-900/90 border border-slate-800 p-2.5 flex flex-col items-center justify-between text-center min-h-[104px]">
                        <button
                            type="button"
                            @click="$emit('rollInitiative')"
                            class="w-full flex-1 flex flex-col items-center justify-center rounded-xl hover:bg-amber-500/10 transition cursor-pointer group"
                            :title="t('sheet.initTitle')"
                        >
                            <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-amber-300 leading-tight">
                                {{ t('sheet.initLabel') }}
                            </span>
                            <span
                                dir="ltr"
                                class="font-mono text-2xl font-extrabold tabular-nums inline-block text-amber-300 mt-1 leading-none"
                            >
                                {{ formatSignedModifier(initiativeTotal) }}
                            </span>
                        </button>
                        <div v-if="canEdit" class="flex items-center gap-1 pt-1">
                            <span class="text-[9px] text-slate-500">{{ t('sheet.bonusPlaceholder') }}</span>
                            <input
                                v-model.number="data.initiative_bonus"
                                type="number"
                                dir="ltr"
                                min="-10"
                                max="20"
                                class="w-10 text-center bg-slate-950 border border-slate-800 rounded py-0.5 text-[10px] font-mono text-slate-300 focus:outline-none focus:border-amber-500"
                            />
                        </div>
                    </div>

                    <!-- Speed -->
                    <div class="rounded-2xl bg-slate-900/90 border border-slate-800 p-2.5 flex flex-col items-center justify-center text-center min-h-[104px]">
                        <span class="text-[9px] font-bold uppercase tracking-wider text-slate-400 leading-tight">
                            {{ t('sheet.speedLabel') }}
                        </span>
                        <input
                            v-model="data.speed"
                            :disabled="!canEdit"
                            type="text"
                            dir="ltr"
                            class="w-16 text-center bg-transparent font-mono text-xl font-extrabold tabular-nums text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400/50 rounded-lg mt-1"
                            :aria-label="t('sheet.speedAria')"
                            :title="speedTooltipText"
                        />
                        <span class="text-[9px] font-mono text-slate-500 mt-0.5">{{ t('sheet.speedUnit') }}</span>
                        <span
                            v-if="derivedStats.effectiveSpeed !== derivedStats.baseSpeed"
                            dir="ltr"
                            class="mt-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border inline-block"
                            :class="
                                derivedStats.effectiveSpeed < derivedStats.baseSpeed
                                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-200'
                                    : 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200'
                            "
                            :title="speedTooltipText"
                        >
                            {{ derivedStats.effectiveSpeed }} {{ t('sheet.speedUnit') }}
                        </span>
                    </div>
                </div>

                <!-- Tactical Cover Quick Selector -->
                <div class="pt-2 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                    <span class="font-bold uppercase tracking-wider text-slate-400">
                        {{ t('rulesSystem.coverLabel') }}:
                    </span>
                    <div class="flex flex-wrap items-center gap-1">
                        <button
                            v-for="cov in coverOptions"
                            :key="cov.id"
                            type="button"
                            :disabled="!canEdit"
                            @click="data.active_cover = cov.id"
                            class="px-2 py-0.5 rounded-lg border font-semibold transition cursor-pointer disabled:cursor-default"
                            :class="
                                (data.active_cover || 'none') === cov.id
                                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ cov.label }}
                        </button>
                    </div>
                </div>

                <!-- Auto-AC Controls & Armor Warnings -->
                <div class="pt-2 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <label
                        class="inline-flex items-center gap-1.5 font-semibold text-sky-300 select-none"
                        :class="canEdit ? 'cursor-pointer' : 'opacity-80 cursor-default'"
                    >
                        <input
                            v-model="data.auto_ac"
                            :disabled="!canEdit"
                            type="checkbox"
                            class="w-3.5 h-3.5 rounded accent-sky-400"
                        />
                        <span>{{ t('equipment.autoAcToggle') }}</span>
                    </label>

                    <div v-if="data.auto_ac" class="flex flex-wrap items-center gap-1.5">
                        <select
                            v-if="!equippedArmor"
                            v-model="data.unarmored_mode"
                            :disabled="!canEdit"
                            :aria-label="t('equipment.unarmoredModeLabel')"
                            class="fantasy-input px-2 py-0.5 rounded-lg text-[10px] bg-slate-900 border-slate-700"
                        >
                            <option value="standard">{{ t('equipment.unarmoredModes.standard') }}</option>
                            <option value="barbarian">{{ t('equipment.unarmoredModes.barbarian') }}</option>
                            <option value="monk">{{ t('equipment.unarmoredModes.monk') }}</option>
                        </select>

                        <div class="inline-flex items-center gap-1">
                            <span class="text-[10px] text-slate-400">{{ t('equipment.miscAcLabel') }}</span>
                            <input
                                v-model.number="data.ac_misc_bonus"
                                :disabled="!canEdit"
                                type="number"
                                dir="ltr"
                                min="-10"
                                max="20"
                                class="w-11 text-center bg-slate-900 border border-slate-800 rounded py-0.5 text-[10px] font-mono text-sky-300 focus:outline-none focus:border-sky-400"
                            />
                        </div>
                    </div>
                </div>

                <div
                    v-if="autoAcInfo.strWarning && equippedArmor?.str_min"
                    class="rounded-xl bg-rose-500/10 border border-rose-500/35 px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] text-rose-200 font-semibold"
                >
                    <AppIcon name="alert" icon-class="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>{{ t('equipment.lowStrWarning', { min: equippedArmor.str_min }) }}</span>
                </div>

                <!-- Player Damage Traits Pill Strip -->
                <div class="pt-2 border-t border-slate-800/70 space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                            <AppIcon name="shield" icon-class="w-3 h-3 text-amber-400" />
                            <span>{{ t('traits.playerTraitsTitle') }}</span>
                        </span>
                        <button
                            v-if="canEdit && isBarbarian"
                            type="button"
                            @click="toggleRageBps"
                            class="px-2 py-0.5 rounded-full border text-[10px] font-bold transition cursor-pointer"
                            :class="
                                hasRageBps
                                    ? 'bg-rose-500/25 border-rose-400 text-rose-200'
                                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-rose-400/50 hover:text-rose-200'
                            "
                        >
                            {{ t('traits.rageBpsToggle') }}
                        </button>
                    </div>
                    <div v-if="effectiveTraitPills.length > 0" class="flex flex-wrap gap-1">
                        <span
                            v-for="pill in effectiveTraitPills"
                            :key="pill.key"
                            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold"
                            :class="pill.cls"
                        >
                            <span>{{ pill.label }}</span>
                            <button
                                v-if="canEdit && !pill.auto"
                                type="button"
                                @click="removeManualTrait(pill.kind, pill.token)"
                                class="hover:text-white cursor-pointer"
                                :aria-label="t('common.delete')"
                            >
                                ×
                            </button>
                        </span>
                    </div>
                    <p v-else class="text-[10px] text-slate-500 italic">
                        {{ t('traits.emptyTraitsHint') }}
                    </p>
                </div>
            </div>

            <!-- Hit Points Card (Max, Current, Temp) -->
            <section class="rounded-2xl bg-slate-950/60 border border-rose-500/25 p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center">
                            <AppIcon name="heart" icon-class="w-4 h-4" />
                        </span>
                        <span class="text-xs font-bold uppercase tracking-wider text-rose-300">
                            {{ t('sheet.hitPointsLabel') }}
                        </span>
                        <span
                            class="text-[10px] font-bold px-2 py-0.5 rounded-full border"
                            :class="hpStatusBadge.class"
                        >
                            {{ hpStatusBadge.label }}
                        </span>
                        <span
                            v-if="exhaustionEffects.isDead"
                            class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-600/30 border border-rose-500 text-rose-200 animate-pulse"
                        >
                            {{ t('rulesSystem.exhaustionDeadBadge') }}
                        </span>
                    </div>
                    <span dir="ltr" class="text-xs font-mono tabular-nums text-slate-400 inline-block">
                        {{ hpPercentage }}%
                    </span>
                </div>

                <HpBar :current="data.hp.current" :max="data.hp.max" />

                <!-- Current / Max / Temp HP -->
                <div class="grid grid-cols-3 gap-2 text-center">
                    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-2">
                        <span class="block text-[9px] font-bold uppercase text-slate-400">
                            {{ t('sheet.currentHpAria') }}
                        </span>
                        <input
                            v-model.number="data.hp.current"
                            :disabled="!canEdit"
                            type="number"
                            dir="ltr"
                            min="0"
                            class="w-full text-center bg-transparent font-mono text-lg font-extrabold tabular-nums text-white focus:outline-none mt-0.5"
                        />
                    </div>
                    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-2">
                        <span class="block text-[9px] font-bold uppercase text-slate-400">
                            {{ t('sheet.maxHpAria') }}
                        </span>
                        <input
                            v-model.number="data.hp.max"
                            :disabled="!canEdit"
                            type="number"
                            dir="ltr"
                            min="1"
                            class="w-full text-center bg-transparent font-mono text-lg font-bold tabular-nums text-slate-200 focus:outline-none mt-0.5"
                        />
                        <span
                            v-if="exhaustionEffects.maxHpMultiplier < 1"
                            dir="ltr"
                            class="block mt-0.5 text-[9px] font-mono font-bold text-rose-300"
                        >
                            {{ t('rulesSystem.effectiveMaxHpLabel') }}: {{ Math.floor((Number(data.hp.max) || 1) * exhaustionEffects.maxHpMultiplier) }}
                        </span>
                    </div>
                    <div class="rounded-xl bg-slate-900/90 border border-sky-500/30 p-2">
                        <span class="block text-[9px] font-bold uppercase text-sky-300">
                            {{ t('sheet.tempHpLabel') }}
                        </span>
                        <input
                            v-model.number="data.hp.temp"
                            :disabled="!canEdit"
                            type="number"
                            dir="ltr"
                            min="0"
                            class="w-full text-center bg-transparent font-mono text-lg font-bold tabular-nums text-sky-300 focus:outline-none mt-0.5"
                        />
                    </div>
                </div>

                <!-- Quick Damage / Heal Bar -->
                <div v-if="canEdit" class="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 rounded-xl p-1">
                    <button
                        type="button"
                        @click="$emit('adjustHp', -1)"
                        class="w-8 h-8 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 font-bold flex items-center justify-center transition cursor-pointer shrink-0"
                        :title="t('sheet.decreaseHpTitle')"
                    >
                        <AppIcon name="minus" icon-class="w-3.5 h-3.5" />
                    </button>
                    <button
                        type="button"
                        @click="$emit('applyHpDelta', { mode: 'damage', amount: hpDelta })"
                        class="flex-1 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 text-xs font-bold transition cursor-pointer"
                    >
                        {{ t('sheet.damageBtn') }}
                    </button>
                    <input
                        v-model.number="hpDelta"
                        type="number"
                        dir="ltr"
                        min="1"
                        max="999"
                        class="w-14 text-center bg-slate-950 border border-slate-800 rounded-lg py-1 font-mono text-xs font-bold tabular-nums text-white focus:outline-none focus:border-amber-500"
                        :aria-label="t('sheet.hpDeltaAria')"
                    />
                    <button
                        type="button"
                        @click="$emit('applyHpDelta', { mode: 'heal', amount: hpDelta })"
                        class="flex-1 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 text-xs font-bold transition cursor-pointer"
                    >
                        {{ t('sheet.healBtn') }}
                    </button>
                    <button
                        type="button"
                        @click="$emit('adjustHp', 1)"
                        class="w-8 h-8 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 font-bold flex items-center justify-center transition cursor-pointer shrink-0"
                        :title="t('sheet.increaseHpTitle')"
                    >
                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                    </button>
                </div>
            </section>

            <!-- 2-Column Split: Hit Dice & Death Saves -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <!-- Hit Dice Card -->
                <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 space-y-2.5 flex flex-col justify-between">
                    <div class="flex items-center justify-between gap-2">
                        <h3 class="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                            {{ t('sheet.hitDiceTitle') }}
                        </h3>
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('openShortRest')"
                            class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 border border-sky-500/35 text-sky-300 transition cursor-pointer"
                        >
                            <AppIcon name="d20" icon-class="w-3 h-3" />
                            <span>{{ t('sheet.hitDiceRollBtn') }}</span>
                        </button>
                    </div>

                    <div class="grid grid-cols-2 gap-2">
                        <div>
                            <label class="block text-[9px] text-slate-400 mb-1">
                                {{ t('sheet.hitDiceTotalLabel') }}
                            </label>
                            <input
                                v-model.trim="data.hit_dice.total"
                                :disabled="!canEdit"
                                type="text"
                                dir="ltr"
                                placeholder="3d10"
                                class="fantasy-input w-full px-2 py-1 rounded-lg text-xs font-mono font-bold text-center"
                            />
                        </div>
                        <div>
                            <label class="block text-[9px] text-slate-400 mb-1">
                                {{ t('sheet.hitDiceRemainingLabel') }}
                            </label>
                            <div dir="ltr" class="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-lg px-1.5 py-0.5">
                                <button
                                    v-if="canEdit"
                                    type="button"
                                    @click="adjustHitDiceSpent(1)"
                                    class="text-slate-400 hover:text-white px-1 cursor-pointer font-bold"
                                >
                                    −
                                </button>
                                <span class="font-mono text-xs font-extrabold text-amber-300 tabular-nums">
                                    {{ hitDiceRemaining }}
                                </span>
                                <button
                                    v-if="canEdit"
                                    type="button"
                                    @click="adjustHitDiceSpent(-1)"
                                    class="text-slate-400 hover:text-white px-1 cursor-pointer font-bold"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Death Saves Card -->
                <section class="rounded-2xl bg-slate-950/60 border border-rose-500/25 p-3.5 space-y-2.5 flex flex-col justify-between">
                    <div class="flex items-center justify-between gap-2">
                        <h3 class="text-[11px] font-bold uppercase tracking-wider text-rose-300">
                            {{ t('deathSaves.rollTitle') }}
                        </h3>
                        <button
                            type="button"
                            @click="$emit('rollDeathSave')"
                            class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/35 text-rose-300 transition cursor-pointer"
                        >
                            <AppIcon name="d20" icon-class="w-3 h-3" />
                            <span>1d20</span>
                        </button>
                    </div>

                    <div class="space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold text-emerald-300">
                                {{ t('sheet.deathSavesSuccessShort') }}
                            </span>
                            <div dir="ltr" class="flex items-center gap-1.5">
                                <button
                                    v-for="idx in 3"
                                    :key="'core-ds-s-' + idx"
                                    type="button"
                                    :disabled="!canEdit"
                                    @click="$emit('toggleDeathSave', { field: 'successes', index: idx })"
                                    class="w-4 h-4 rounded-full border transition cursor-pointer disabled:cursor-default"
                                    :class="
                                        idx <= data.death_saves.successes
                                            ? 'bg-emerald-400 border-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.65)]'
                                            : 'bg-slate-900 border-slate-700 hover:border-emerald-500/50'
                                    "
                                    :aria-label="`${t('sheet.deathSavesSuccessShort')} ${idx}`"
                                ></button>
                            </div>
                        </div>

                        <div class="flex items-center justify-between gap-2">
                            <span class="text-[11px] font-semibold text-rose-300">
                                {{ t('sheet.deathSavesFailureShort') }}
                            </span>
                            <div dir="ltr" class="flex items-center gap-1.5">
                                <button
                                    v-for="idx in 3"
                                    :key="'core-ds-f-' + idx"
                                    type="button"
                                    :disabled="!canEdit"
                                    @click="$emit('toggleDeathSave', { field: 'failures', index: idx })"
                                    class="w-4 h-4 rounded-full border transition cursor-pointer disabled:cursor-default"
                                    :class="
                                        idx <= data.death_saves.failures
                                            ? 'bg-rose-500 border-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.65)]'
                                            : 'bg-slate-900 border-slate-700 hover:border-rose-500/50'
                                    "
                                    :aria-label="`${t('sheet.deathSavesFailureShort')} ${idx}`"
                                ></button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <!-- Dynamic Class Resources Tracker -->
            <!-- Class Resources & Special Feature Pools -->
            <section
                v-if="classResources.length > 0 || hasDivineSmite || isDragonborn"
                class="rounded-2xl bg-slate-950/60 border border-amber-500/25 p-3.5 sm:p-4 space-y-2.5"
            >
                <div class="flex items-center justify-between gap-2">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                        <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-amber-400" />
                        <span>{{ t('classSystem.resourcesTitle') }}</span>
                    </h3>
                </div>

                <div class="space-y-2">
                    <div
                        v-for="res in classResources"
                        :key="res.key"
                        class="rounded-xl bg-slate-900/75 border border-slate-800/90 px-3 py-2.5 space-y-2"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                                <span class="text-xs font-bold text-slate-100">
                                    {{ t('classSystem.resources.' + res.key) }}
                                </span>

                                <span
                                    v-if="res.resetsOn === 'short_rest'"
                                    class="text-[9px] px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 font-semibold"
                                >
                                    {{ t('classSystem.shortRestTag') }}
                                </span>
                                <span
                                    v-else-if="res.resetsOn === 'long_rest'"
                                    class="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-semibold"
                                >
                                    {{ t('classSystem.longRestTag') }}
                                </span>

                                <span
                                    v-if="res.badgeValue && res.key === 'barbarian_rages'"
                                    dir="ltr"
                                    class="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono font-bold inline-block"
                                >
                                    {{ t('classSystem.resources.rage_damage') }} {{ res.badgeValue }}
                                </span>
                                <span
                                    v-if="res.key === 'barbarian_rages' && data.rage_active"
                                    class="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/25 border border-rose-400/60 text-rose-100 font-bold"
                                >
                                    {{ t('classSystem.resources.rage_bps_tag') }}
                                </span>
                                <span
                                    v-else-if="res.badgeValue && res.key === 'artificer' || (res.badgeValue && res.key === 'infused_items')"
                                    class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold"
                                >
                                    {{ t('classSystem.resources.infusions_known', { count: res.badgeValue }) }}
                                </span>
                                <span
                                    v-else-if="res.badgeValue && res.key === 'arcane_recovery'"
                                    class="text-[10px] px-1.5 py-0.5 rounded bg-violet-500/15 border border-violet-500/30 text-violet-300 font-semibold"
                                >
                                    {{ t('classSystem.resources.arcane_recovery_levels', { count: res.badgeValue }) }}
                                </span>
                                <span
                                    v-else-if="res.badgeValue && res.key === 'martial_arts'"
                                    dir="ltr"
                                    class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono font-bold inline-block"
                                >
                                    {{ res.badgeValue }}
                                </span>
                            </div>

                            <!-- Roll button / Rage Toggle / Unlimited badge / Counter -->
                            <div class="flex items-center gap-1.5 shrink-0">
                                <button
                                    v-if="res.key === 'barbarian_rages' && canEdit"
                                    type="button"
                                    @click="emit('toggleRage', res)"
                                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer"
                                    :class="
                                        data.rage_active
                                            ? 'bg-rose-500 hover:bg-rose-400 border-rose-300 text-white shadow-[0_0_14px_-2px_rgba(244,63,94,0.8)]'
                                            : 'bg-rose-500/15 hover:bg-rose-500/30 border-rose-500/40 text-rose-200'
                                    "
                                >
                                    <AppIcon name="flame" icon-class="w-3 h-3" />
                                    <span>
                                        {{
                                            data.rage_active
                                                ? t('classSystem.resources.rage_on_btn')
                                                : t('classSystem.resources.rage_off_btn')
                                        }}
                                    </span>
                                    <span
                                        v-if="data.rage_active && res.badgeValue"
                                        dir="ltr"
                                        class="font-mono text-[10px] inline-block opacity-95"
                                    >
                                        ({{ res.badgeValue }})
                                    </span>
                                </button>

                                <span
                                    v-if="res.kind === 'unlimited'"
                                    class="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold"
                                >
                                    {{ t('classSystem.unlimitedTag') }}
                                </span>

                                <button
                                    v-if="res.die"
                                    type="button"
                                    @click="triggerResourceRoll(res)"
                                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-[11px] font-bold transition cursor-pointer"
                                >
                                    <AppIcon name="d20" icon-class="w-3 h-3" />
                                    <span dir="ltr" class="font-mono inline-block">
                                        {{ t('classSystem.useRollBtn', { die: resourceRollDieLabel(res) }) }}
                                    </span>
                                </button>
                            </div>
                        </div>

                        <!-- Pips (<= 8 max) -->
                        <div
                            v-if="(res.kind === 'pips' || res.kind === 'pips_roll') && res.max > 0"
                            dir="ltr"
                            class="flex flex-wrap items-center gap-1.5"
                        >
                            <button
                                v-for="pipIdx in res.max"
                                :key="`${res.key}-pip-${pipIdx}`"
                                type="button"
                                :disabled="!canEdit"
                                @click="toggleResourcePip(res, pipIdx)"
                                class="w-5 h-5 rounded-full border transition cursor-pointer disabled:cursor-default"
                                :class="
                                    pipIdx <= resourceRemaining(res)
                                        ? 'bg-amber-400 border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.45)] hover:bg-amber-300'
                                        : 'bg-slate-950 border-slate-700 hover:border-amber-500/50'
                                "
                                :aria-label="`${t('classSystem.resources.' + res.key)} ${pipIdx}`"
                            ></button>
                            <span class="text-[11px] font-mono text-slate-400 ms-auto tabular-nums">
                                {{ resourceRemaining(res) }}/{{ res.max }}
                            </span>
                        </div>

                        <!-- Pool counter (Ki, Sorcery Points, Lay on Hands) -->
                        <div
                            v-else-if="res.kind === 'pool'"
                            class="space-y-2"
                        >
                            <div dir="ltr" class="flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center gap-1.5">
                                    <button
                                        v-if="canEdit"
                                        type="button"
                                        @click="adjustResourceUsed(res, res.step || 1)"
                                        class="px-2 py-0.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-rose-300 cursor-pointer"
                                    >
                                        -{{ res.step || 1 }}
                                    </button>
                                    <span class="font-mono text-sm font-extrabold text-amber-300 tabular-nums px-1.5">
                                        {{ resourceRemaining(res) }} / {{ res.max }}
                                    </span>
                                    <button
                                        v-if="canEdit"
                                        type="button"
                                        @click="adjustResourceUsed(res, -(res.step || 1))"
                                        class="px-2 py-0.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-emerald-300 cursor-pointer"
                                    >
                                        +{{ res.step || 1 }}
                                    </button>
                                </div>
                                <button
                                    v-if="canEdit && resourceRemaining(res) < res.max"
                                    type="button"
                                    @click="resetResource(res)"
                                    class="text-[10px] font-semibold text-slate-400 hover:text-amber-300 underline cursor-pointer"
                                >
                                    {{ t('classSystem.resetUsedBtn') }}
                                </button>
                            </div>

                            <!-- Paladin Lay on Hands Interactive Controls -->
                            <div
                                v-if="canEdit && res.key === 'lay_on_hands'"
                                class="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5"
                            >
                                <input
                                    v-model.number="layOnHandsAmount"
                                    type="number"
                                    dir="ltr"
                                    min="1"
                                    :max="Math.max(1, resourceRemaining(res))"
                                    class="w-16 h-7 text-center bg-slate-950 border border-slate-700 rounded-lg text-xs font-mono font-bold text-emerald-300 focus:outline-none focus:border-emerald-400"
                                    :aria-label="t('classSystem.resources.lay_on_hands_amount')"
                                />
                                <button
                                    type="button"
                                    :disabled="resourceRemaining(res) < 1"
                                    @click="$emit('useLayOnHands', { amount: layOnHandsAmount, max: res.max, mode: 'self' })"
                                    class="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500 border border-emerald-500/40 text-emerald-300 hover:text-slate-950 text-[11px] font-bold transition cursor-pointer disabled:opacity-40"
                                >
                                    <AppIcon name="heart" icon-class="w-3 h-3" />
                                    <span>{{ t('classSystem.resources.lay_on_hands_heal_self') }}</span>
                                </button>
                                <button
                                    v-if="inActiveCombat"
                                    type="button"
                                    :disabled="resourceRemaining(res) < 1 || !canDraftCombatAction"
                                    @click="$emit('useLayOnHands', { amount: layOnHandsAmount, max: res.max, mode: 'combat' })"
                                    class="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-[11px] font-bold transition cursor-pointer disabled:opacity-40"
                                >
                                    <AppIcon name="sparkles" icon-class="w-3 h-3" />
                                    <span>{{ t('classSystem.resources.lay_on_hands_heal_target') }}</span>
                                </button>
                                <button
                                    type="button"
                                    :disabled="resourceRemaining(res) < 5"
                                    @click="$emit('useLayOnHands', { amount: 5, max: res.max, mode: 'cure' })"
                                    class="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-sky-500/15 hover:bg-sky-500 border border-sky-500/40 text-sky-300 hover:text-slate-950 text-[11px] font-bold transition cursor-pointer disabled:opacity-40"
                                >
                                    <span>{{ t('classSystem.resources.lay_on_hands_cure') }}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Paladin Divine Smite Quick Roll Chip -->
                    <div
                        v-if="hasDivineSmite"
                        class="rounded-xl bg-amber-950/20 border border-amber-500/35 px-3 py-2.5 space-y-2"
                    >
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                                <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-amber-400" />
                                <span>{{ t('classSystem.resources.divine_smite') }}</span>
                            </span>
                            <span dir="ltr" class="text-[11px] font-mono font-bold text-amber-300 inline-block">
                                {{ divineSmiteDice }} Radiant
                            </span>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <select
                                v-model.number="smiteSlotLevel"
                                dir="ltr"
                                :aria-label="t('classSystem.resources.divine_smite_slot')"
                                class="fantasy-input h-7 px-2 rounded-lg text-[11px] font-mono font-bold text-amber-300 bg-slate-900 border-slate-700"
                            >
                                <option v-for="lvl in [1, 2, 3, 4, 5]" :key="'smite-lvl-' + lvl" :value="lvl">
                                    L{{ lvl }} ({{ Math.min(5, 1 + lvl) }}d8)
                                </option>
                            </select>
                            <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                                <input v-model="smiteVsFiend" type="checkbox" class="w-3.5 h-3.5 accent-amber-400" />
                                <span>{{ t('classSystem.resources.divine_smite_fiend') }}</span>
                            </label>
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="$emit('rollDivineSmite', { slotLevel: smiteSlotLevel, vsFiendUndead: smiteVsFiend })"
                                class="ms-auto inline-flex items-center gap-1 h-7 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500 border border-amber-400/50 text-amber-200 hover:text-slate-950 text-[11px] font-bold transition cursor-pointer"
                            >
                                <AppIcon name="flame" icon-class="w-3 h-3" />
                                <span>{{ t('classSystem.resources.divine_smite_btn') }}</span>
                            </button>
                        </div>
                    </div>

                    <!-- Dragonborn Breath Weapon Quick Roll Chip -->
                    <div
                        v-if="isDragonborn"
                        class="rounded-xl bg-rose-950/20 border border-rose-500/35 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2"
                    >
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                                <AppIcon name="flame" icon-class="w-3.5 h-3.5 text-rose-400" />
                                <span>{{ t('classSystem.resources.breath_weapon') }}</span>
                            </span>
                            <span class="text-[9px] px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 font-semibold">
                                {{ t('classSystem.shortRestTag') }}
                            </span>
                            <span dir="ltr" class="text-[11px] font-mono text-amber-300 inline-block">
                                CON DC {{ breathSaveDc }}
                            </span>
                        </div>
                        <div class="flex items-center gap-2">
                            <button
                                v-if="canEdit"
                                type="button"
                                :disabled="breathWeaponUsed >= 1"
                                @click="breathWeaponUsed = 1"
                                class="w-5 h-5 rounded-full border transition cursor-pointer"
                                :class="
                                    breathWeaponUsed === 0
                                        ? 'bg-amber-400 border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.45)]'
                                        : 'bg-slate-950 border-slate-700'
                                "
                                :title="t('classSystem.resources.breath_weapon')"
                            ></button>
                            <button
                                v-if="canEdit && breathWeaponUsed >= 1"
                                type="button"
                                @click="breathWeaponUsed = 0"
                                class="text-[10px] font-semibold text-slate-400 hover:text-amber-300 underline cursor-pointer"
                            >
                                {{ t('classSystem.resetUsedBtn') }}
                            </button>
                            <button
                                type="button"
                                :disabled="primaryActionLocked || (canEdit && breathWeaponUsed >= 1)"
                                @click="$emit('rollBreathWeapon', { dice: breathWeaponDice, dc: breathSaveDc })"
                                class="inline-flex items-center gap-1 h-7 px-3 rounded-lg bg-rose-500/20 hover:bg-rose-500 border border-rose-400/50 text-rose-200 hover:text-white text-[11px] font-bold transition cursor-pointer disabled:opacity-45"
                            >
                                <AppIcon name="d20" icon-class="w-3 h-3" />
                                <span dir="ltr" class="font-mono inline-block">
                                    {{ t('classSystem.resources.breath_weapon_btn', { dice: breathWeaponDice }) }}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Attacks & Spellcasting Card -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                        <AppIcon name="sword" icon-class="w-3.5 h-3.5 text-rose-400" />
                        <span>{{ t('sheet.attacksSpellcastingTitle') }}</span>
                    </h3>
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="addAttackRow"
                        class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 transition cursor-pointer"
                    >
                        {{ t('sheet.addAttackRowBtn') }}
                    </button>
                </div>

                <!-- Structured Attacks Rows -->
                <div v-if="data.attacks.length > 0" class="space-y-2">
                    <div
                        v-for="row in data.attacks"
                        :key="row.uid"
                        class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5 space-y-2"
                    >
                        <div class="grid grid-cols-12 gap-1.5">
                            <input
                                v-model="row.name"
                                :disabled="!canEdit"
                                type="text"
                                dir="auto"
                                :placeholder="t('sheet.attackNameCol')"
                                class="col-span-5 fantasy-input px-2 py-1 rounded-lg text-xs font-semibold"
                            />
                            <input
                                v-model="row.atk_bonus"
                                :disabled="!canEdit"
                                type="text"
                                dir="ltr"
                                :placeholder="'+5'"
                                class="col-span-3 fantasy-input px-2 py-1 rounded-lg text-xs font-mono text-center text-amber-300"
                            />
                            <input
                                v-model="row.damage"
                                :disabled="!canEdit"
                                type="text"
                                dir="ltr"
                                :placeholder="'1d8+3'"
                                class="col-span-4 fantasy-input px-2 py-1 rounded-lg text-xs font-mono text-center text-rose-300"
                            />
                        </div>

                        <div class="flex items-center justify-between gap-2">
                            <input
                                v-model="row.damage_type"
                                :disabled="!canEdit"
                                type="text"
                                dir="auto"
                                :placeholder="t('armory.damageTypeLabel')"
                                class="fantasy-input px-2 py-1 rounded-lg text-[11px] flex-1 min-w-0"
                            />

                            <div class="flex items-center gap-1 shrink-0">
                                <button
                                    type="button"
                                    :disabled="primaryActionLocked"
                                    @click="$emit('rollCustom', row)"
                                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-[11px] font-bold transition cursor-pointer disabled:opacity-45"
                                >
                                    <AppIcon name="d20" icon-class="w-3 h-3" />
                                    <span>{{ t('equipment.unifiedRollBtn') }}</span>
                                    <span v-if="row.atk_bonus || row.damage" dir="ltr" class="font-mono text-[10px] opacity-85 inline-block">
                                        ({{ [row.atk_bonus, row.damage].filter(Boolean).join(' · ') }})
                                    </span>
                                </button>
                                <button
                                    v-if="canEdit"
                                    type="button"
                                    @click="removeAttackRow(row.uid)"
                                    class="p-1 rounded-lg text-slate-500 hover:text-rose-400 transition cursor-pointer"
                                    :aria-label="t('sheet.removeRowAria')"
                                >
                                    <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Built-in 1-Click Monk Unarmed Strike -->
                <div
                    v-if="monkUnarmedStrike"
                    class="rounded-xl bg-emerald-950/20 border border-emerald-500/35 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2"
                >
                    <div class="flex flex-wrap items-center gap-2 min-w-0">
                        <span class="text-xs font-bold text-emerald-200">
                            {{ t('classSystem.resources.unarmed_strike') }}
                        </span>
                        <span
                            v-if="monkUnarmedStrike.isMagical"
                            class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-violet-500/20 border border-violet-400/40 text-violet-200"
                        >
                            {{ t('classSystem.resources.ki_empowered_tag') }}
                        </span>
                        <span
                            dir="ltr"
                            class="text-[11px] font-mono text-slate-300 inline-block tabular-nums"
                        >
                            {{ monkUnarmedStrike.formattedAttack }} · {{ monkUnarmedStrike.damageFormula }}
                        </span>
                    </div>

                    <button
                        type="button"
                        :disabled="primaryActionLocked"
                        @click="emit('rollUnarmedStrike')"
                        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 border border-emerald-400/50 text-emerald-200 hover:text-slate-950 text-[11px] font-bold transition cursor-pointer disabled:opacity-45 shrink-0"
                    >
                        <AppIcon name="d20" icon-class="w-3 h-3" />
                        <span>{{ t('equipment.unifiedRollBtn') }}</span>
                    </button>
                </div>

                <!-- Equipped Smart Weapons -->
                <div v-if="equippedWeapons.length > 0" class="space-y-2">
                    <EquipmentItemCard
                        v-for="item in equippedWeapons"
                        :key="'core-weapon-' + item.uid"
                        :item="item"
                        :stats="data.stats"
                        :prof-bonus="profBonus"
                        :can-edit="canEdit"
                        :primary-action-locked="primaryActionLocked"
                        :global-buffs="data.active_weapon_buffs || []"
                        :sheet-data="data"
                        compact
                        @roll="$emit('rollWeapon', $event)"
                        @toggle-two-handed="$emit('toggleTwoHanded', $event)"
                        @use-consumable="$emit('useConsumable', $event)"
                        @add-buff="$emit('addWeaponBuff', $event)"
                        @remove-buff="$emit('removeWeaponBuff', $event)"
                        @adjust-charge="$emit('adjustItemCharge', $event)"
                        @recharge-item="$emit('rechargeItem', $event)"
                    />
                </div>

                <!-- Attacks & Combat Notes -->
                <div class="space-y-1">
                    <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {{ t('sheet.attackNotesLabel') }}
                    </label>
                    <textarea
                        v-model="data.attacks_notes"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="3"
                        :placeholder="t('sheet.attackNotesPlaceholder')"
                        class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                    ></textarea>
                </div>
            </section>

            <!-- Equipment & Currency Card -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h3 class="text-xs font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-1.5">
                            <AppIcon name="backpack" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('sheet.inventoryTitle') }}</span>
                        </h3>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <button
                            type="button"
                            @click="currencyInfoOpen = !currencyInfoOpen"
                            :aria-expanded="currencyInfoOpen"
                            :title="t('equipment.currencyInfoTitle')"
                            class="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-amber-300 text-xs font-mono font-bold flex items-center justify-center transition cursor-pointer"
                        >
                            ?
                        </button>
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('openItemPicker')"
                            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-[11px] font-bold transition cursor-pointer"
                        >
                            <AppIcon name="plus" icon-class="w-3 h-3" />
                            <span>{{ t('equipment.addBtn') }}</span>
                        </button>
                    </div>
                </div>

                <!-- Carrying Capacity & Total Weight Progress Bar -->
                <div class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5 space-y-1.5">
                    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span class="font-semibold text-slate-300">
                            {{ t('equipment.carriedWeightLabel') }}:
                            <strong
                                dir="ltr"
                                class="font-mono inline-block tabular-nums"
                                :class="weightRatio >= 1 ? 'text-rose-400' : weightRatio >= 0.75 ? 'text-amber-300' : 'text-emerald-300'"
                            >
                                {{ carriedWeightLb }} / {{ carryingCapacity }}
                            </strong>
                            {{ t('sheet.carryingCapacityUnit') }}
                        </span>

                        <span
                            v-if="weightRatio >= 1"
                            class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300"
                        >
                            {{ t('equipment.encumberedBadge') }}
                        </span>
                    </div>

                    <div class="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                        <div
                            class="h-full transition-all duration-300 rounded-full"
                            :class="weightRatio >= 1 ? 'bg-rose-500' : weightRatio >= 0.75 ? 'bg-amber-400' : 'bg-emerald-400'"
                            :style="{ width: `${Math.min(100, Math.round(weightRatio * 100))}%` }"
                        ></div>
                    </div>

                    <label class="inline-flex items-center gap-1.5 text-[10px] text-slate-400 select-none cursor-pointer">
                        <input
                            v-model="data.count_coin_weight"
                            :disabled="!canEdit"
                            type="checkbox"
                            class="w-3 h-3 rounded accent-amber-500"
                        />
                        <span>{{ t('equipment.countCoinWeightToggle') }}</span>
                    </label>
                </div>

                <!-- Coin Exchange Rates Popover -->
                <div
                    v-if="currencyInfoOpen"
                    class="rounded-xl bg-slate-900/95 border border-amber-500/35 p-3 space-y-2 text-[11px]"
                >
                    <div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-1.5">
                        <span class="font-bold text-amber-300">{{ t('equipment.currencyInfoTitle') }}</span>
                        <span class="text-slate-300">
                            {{ t('equipment.totalWealthGp') }}:
                            <strong dir="ltr" class="font-mono text-amber-300 inline-block tabular-nums">
                                {{ totalWealthGp }}
                            </strong>
                            {{ t('equipment.gpUnit') }}
                        </span>
                    </div>
                    <div dir="ltr" class="font-mono text-[10px] text-slate-300 flex flex-wrap items-center gap-2">
                        <span
                            v-for="rate in CURRENCY_RATES"
                            :key="rate.id"
                            class="px-2 py-0.5 rounded bg-slate-950 border border-slate-800"
                        >
                            1 {{ rate.id.toUpperCase() }} = {{ rate.gp_value }} GP
                        </span>
                    </div>
                </div>

                <!-- 5 Coin Fields (CP, SP, EP, GP, PP) -->
                <div class="grid grid-cols-5 gap-1.5">
                    <div
                        v-for="coin in CURRENCY_KEYS"
                        :key="coin"
                        class="rounded-xl bg-slate-900/90 border p-1.5 text-center"
                        :class="coinBorderClass(coin)"
                    >
                        <label class="block text-[9px] font-bold uppercase tracking-tight truncate" :class="coinTextClass(coin)">
                            {{ t(`currency.${coin}`) }}
                        </label>
                        <input
                            v-model.number="data.currency[coin]"
                            :disabled="!canEdit"
                            type="number"
                            dir="ltr"
                            min="0"
                            class="w-full text-center bg-transparent font-mono text-xs font-extrabold tabular-nums text-white focus:outline-none mt-0.5"
                        />
                    </div>
                </div>

                <!-- Smart Inventory List -->
                <div v-if="data.equipment_items && data.equipment_items.length > 0" class="space-y-2">
                    <EquipmentItemCard
                        v-for="item in data.equipment_items"
                        :key="item.uid"
                        :item="item"
                        :stats="data.stats"
                        :prof-bonus="profBonus"
                        :can-edit="canEdit"
                        :primary-action-locked="primaryActionLocked"
                        :global-buffs="data.active_weapon_buffs || []"
                        :sheet-data="data"
                        @roll="$emit('rollWeapon', $event)"
                        @adjust-qty="$emit('adjustEquipmentQty', $event)"
                        @toggle-equipped="$emit('toggleEquipmentEquipped', $event)"
                        @toggle-proficient="$emit('toggleEquipmentProficient', $event)"
                        @toggle-silvered="$emit('toggleEquipmentSilvered', $event)"
                        @toggle-two-handed="$emit('toggleTwoHanded', $event)"
                        @use-consumable="$emit('useConsumable', $event)"
                        @remove="$emit('removeEquipmentItem', $event)"
                        @add-buff="$emit('addWeaponBuff', $event)"
                        @remove-buff="$emit('removeWeaponBuff', $event)"
                        @adjust-charge="$emit('adjustItemCharge', $event)"
                        @recharge-item="$emit('rechargeItem', $event)"
                    />
                </div>

                <div class="space-y-1">
                    <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {{ t('sheet.equipmentNotesLabel') }}
                    </label>
                    <textarea
                        v-model="data.equipment_notes"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="4"
                        :placeholder="t('sheet.inventoryPlaceholder')"
                        class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                    ></textarea>
                </div>
            </section>
        </div>

        <!-- RIGHT COLUMN: Personality Traits, Ideals, Bonds, Flaws & Features & Traits -->
        <div class="lg:col-span-4 space-y-4">
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-3">
                <div class="space-y-1">
                    <label class="block text-xs font-bold uppercase tracking-wider text-amber-300">
                        {{ t('sheet.personalityTraitsTitle') }}
                    </label>
                    <textarea
                        v-model="data.personality_traits"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="3"
                        :placeholder="t('sheet.personalityTraitsPlaceholder')"
                        class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                    ></textarea>
                </div>

                <div class="space-y-1">
                    <label class="block text-xs font-bold uppercase tracking-wider text-amber-300">
                        {{ t('sheet.idealsTitle') }}
                    </label>
                    <textarea
                        v-model="data.ideals"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="3"
                        :placeholder="t('sheet.idealsPlaceholder')"
                        class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                    ></textarea>
                </div>

                <div class="space-y-1">
                    <label class="block text-xs font-bold uppercase tracking-wider text-amber-300">
                        {{ t('sheet.bondsTitle') }}
                    </label>
                    <textarea
                        v-model="data.bonds"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="3"
                        :placeholder="t('sheet.bondsPlaceholder')"
                        class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                    ></textarea>
                </div>

                <div class="space-y-1">
                    <label class="block text-xs font-bold uppercase tracking-wider text-amber-300">
                        {{ t('sheet.flawsTitle') }}
                    </label>
                    <textarea
                        v-model="data.flaws"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="3"
                        :placeholder="t('sheet.flawsPlaceholder')"
                        class="fantasy-input w-full p-2.5 rounded-xl text-xs leading-relaxed"
                    ></textarea>
                </div>
            </section>

            <!-- Feats (فیت‌ها) Card -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-3.5 sm:p-4 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                        <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-amber-400" />
                        <span>{{ t('featsSystem.sectionTitle') }}</span>
                    </h3>
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('openFeatsModal')"
                        class="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 transition cursor-pointer"
                    >
                        {{ t('featsSystem.addFeatBtn') }}
                    </button>
                </div>

                <div v-if="!data.feats || data.feats.length === 0" class="text-xs text-slate-500 italic">
                    {{ t('featsSystem.emptyFeats') }}
                </div>

                <div v-else class="space-y-2">
                    <div
                        v-for="feat in data.feats"
                        :key="feat.uid"
                        class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5 space-y-1.5"
                    >
                        <div class="flex items-start justify-between gap-2">
                            <button
                                type="button"
                                @click="toggleFeatExpand(feat.uid)"
                                class="flex flex-wrap items-center gap-1.5 min-w-0 text-start cursor-pointer"
                            >
                                <strong class="text-xs font-bold text-white">
                                    <span dir="ltr" class="inline-block">{{ feat.name }}</span>
                                    <span
                                        v-if="isRtl && featNameFa(feat)"
                                        class="text-[11px] font-normal text-slate-400 ms-1.5"
                                    >
                                        · {{ featNameFa(feat) }}
                                    </span>
                                </strong>
                                <span
                                    v-if="feat.source"
                                    class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300"
                                >
                                    {{ feat.source }}
                                </span>
                                <span
                                    v-if="feat.yadollah_page"
                                    dir="ltr"
                                    class="text-[9px] font-mono text-amber-300/80 inline-block"
                                >
                                    {{ t('classSystem.pageRefPrefix') }} {{ feat.yadollah_page }}
                                </span>
                                <span
                                    v-if="feat.asi_ability"
                                    dir="ltr"
                                    class="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 inline-block"
                                >
                                    {{ feat.asi_ability.toUpperCase() }} +1
                                </span>
                            </button>

                            <button
                                v-if="canEdit"
                                type="button"
                                @click="$emit('removeFeat', feat.uid)"
                                class="p-1 rounded-lg text-slate-500 hover:text-rose-400 transition cursor-pointer shrink-0"
                                :aria-label="t('featsSystem.removeFeatAria')"
                            >
                                <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <!-- Lucky 3 / 3 Tracker Pill (resets on Long Rest) -->
                        <div
                            v-if="feat.id === 'lucky'"
                            class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950/75 border border-amber-500/25 px-2.5 py-1.5"
                        >
                            <span class="text-[11px] font-semibold text-amber-200">
                                {{ t('featsSystem.luckPointsLabel') }}
                            </span>
                            <div dir="ltr" class="flex items-center gap-1.5">
                                <button
                                    v-for="pipIdx in 3"
                                    :key="'luck-pip-' + pipIdx"
                                    type="button"
                                    :disabled="!canEdit"
                                    @click="toggleLuckPip(pipIdx)"
                                    class="w-4 h-4 rounded-full border transition cursor-pointer disabled:cursor-default"
                                    :class="
                                        pipIdx <= luckRemaining
                                            ? 'bg-amber-400 border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.55)]'
                                            : 'bg-slate-900 border-slate-700 hover:border-amber-500/50'
                                    "
                                    :aria-label="`${t('featsSystem.luckPointsLabel')} ${pipIdx}`"
                                ></button>
                                <span class="font-mono text-[10px] font-bold text-amber-300 ms-1 tabular-nums">
                                    {{ luckRemaining }}/3
                                </span>
                            </div>
                        </div>

                        <p
                            v-if="expandedFeats[feat.uid] || data.feats.length <= 3"
                            class="text-[11px] text-slate-400 leading-relaxed"
                        >
                            {{ isRtl && feat.summary_fa ? feat.summary_fa : feat.summary }}
                        </p>
                    </div>
                </div>
            </section>

            <!-- Artificer Infusions Manager (Artificer Lvl >= 2) -->
            <ArtificerInfusionsPanel
                v-if="artificerLevel >= 2"
                :artificer-level="artificerLevel"
                :infusions="data.infusions || []"
                :can-edit="canEdit"
                :sheet-proxy="sheetProxy"
                @add="$emit('addInfusion', $event)"
                @remove="$emit('removeInfusion', $event)"
                @toggle-active="$emit('toggleInfusionActive', $event)"
                @update-target="$emit('updateInfusionTarget', $event)"
                @clear-unlock-category="$emit('clearUnlockCategory', $event)"
            />

            <!-- Warlock Eldritch Invocations Manager (Warlock Lvl >= 2 or Eldritch Adept) -->
            <WarlockInvocationsPanel
                v-if="warlockLevel >= 2 || hasEldritchAdept"
                :warlock-level="warlockLevel"
                :has-eldritch-adept="hasEldritchAdept"
                :pact-boon="data.pact_boon || null"
                :invocations="data.invocations || []"
                :known-spell-names="knownSpellNames"
                :can-edit="canEdit"
                :sheet-proxy="sheetProxy"
                @update-pact-boon="$emit('updatePactBoon', $event)"
                @add="$emit('addInvocation', $event)"
                @remove="$emit('removeInvocation', $event)"
                @add-at-will-spell="$emit('addAtWillSpell', $event)"
                @clear-unlock-category="$emit('clearUnlockCategory', $event)"
            />

            <!-- Selectable Class Sub-Options (Battle Master Maneuvers, Four Elements Disciplines, Sorcerer Metamagic) -->
            <ClassOptionsPanel
                :data="data"
                :prof-bonus="profBonus"
                :can-edit="canEdit"
                @roll-feature="$emit('rollFeature', $event)"
                @spend-sorcery-points="$emit('spendSorceryPoints', $event)"
                @clear-unlock-category="$emit('clearUnlockCategory', $event)"
            />

            <!-- Features & Traits (Structured, Rollable, Bilingual Cards) -->
            <FeaturesTraitsPanel
                :data="data"
                :level="level"
                :race="race"
                :can-edit="canEdit"
                :sheet-proxy="sheetProxy"
                @roll-feature="$emit('rollFeature', $event)"
                @open-class-manager="$emit('openClassManager')"
                @dismiss-unlock="$emit('dismissUnlock', $event)"
                @clear-unlock-category="$emit('clearUnlockCategory', $event)"
            />
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import AppIcon from './AppIcon.vue';
import HpBar from './HpBar.vue';
import EquipmentItemCard from './EquipmentItemCard.vue';
import ArtificerInfusionsPanel from './ArtificerInfusionsPanel.vue';
import WarlockInvocationsPanel from './WarlockInvocationsPanel.vue';
import ClassOptionsPanel from './ClassOptionsPanel.vue';
import FeaturesTraitsPanel from './FeaturesTraitsPanel.vue';
import { useI18n } from '../composables/useI18n';
import { YADOLLAH_FEATS } from '../data/yadollahFeats';
import { parseDiceExpression } from '../utils/combatCalc';
import { buildClassResources, computeDerivedClassStats } from '../utils/classUtils';
import { CURRENCY_RATES, calculateArmorClass } from '../data/yadollahEquipment';
import { getExhaustionEffects, getCoverBonus } from '../data/yadollahRules';
import {
    ABILITY_KEYS,
    SKILL_LIST,
    CURRENCY_KEYS,
    getAbilityModifier,
    formatSignedModifier,
    getSavingThrowTotal,
    getSkillTotal,
    getPassivePerception,
    getInitiativeTotal,
    getCarryingCapacity,
} from '../utils/sheetNormalizer';

const { isRtl, t, abilityLabel, skillLabel, localizeDamageType } = useI18n();

const props = defineProps({
    data: {
        type: Object,
        required: true,
    },
    level: {
        type: Number,
        default: 1,
    },
    profBonus: {
        type: Number,
        default: 2,
    },
    canEdit: {
        type: Boolean,
        default: false,
    },
    statsLocked: {
        type: Boolean,
        default: false,
    },
    equippedWeapons: {
        type: Array,
        default: () => [],
    },
    primaryActionLocked: {
        type: Boolean,
        default: false,
    },
    race: {
        type: String,
        default: '',
    },
    sheetProxy: {
        type: Object,
        default: null,
    },
    inActiveCombat: {
        type: Boolean,
        default: false,
    },
    canDraftCombatAction: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits([
    'rollAbility',
    'rollSavingThrow',
    'rollSkill',
    'rollInitiative',
    'adjustHp',
    'applyHpDelta',
    'openShortRest',
    'rollDeathSave',
    'toggleDeathSave',
    'rollWeapon',
    'rollCustom',
    'openItemPicker',
    'adjustEquipmentQty',
    'toggleEquipmentEquipped',
    'toggleEquipmentProficient',
    'toggleEquipmentSilvered',
    'toggleTwoHanded',
    'useConsumable',
    'removeEquipmentItem',
    'addWeaponBuff',
    'removeWeaponBuff',
    'adjustItemCharge',
    'rechargeItem',
    'rollClassResource',
    'toggleRage',
    'rollUnarmedStrike',
    'useLayOnHands',
    'rollDivineSmite',
    'rollBreathWeapon',
    'openFeatsModal',
    'removeFeat',
    'rollFeature',
    'spendSorceryPoints',
    'openClassManager',
    'dismissUnlock',
    'clearUnlockCategory',
    'addInfusion',
    'removeInfusion',
    'toggleInfusionActive',
    'updateInfusionTarget',
    'updatePactBoon',
    'addInvocation',
    'removeInvocation',
    'addAtWillSpell',
]);

const expandedFeats = ref({});
const toggleFeatExpand = (uid) => {
    expandedFeats.value[uid] = !expandedFeats.value[uid];
};

const luckRemaining = computed(() => {
    const used = Math.max(0, Number(props.data.class_resources_used?.lucky_points) || 0);
    return Math.max(0, 3 - used);
});

const toggleLuckPip = (pipIdx) => {
    if (!props.canEdit) return;
    const map = ensureUsedMap();
    const avail = luckRemaining.value;
    map.lucky_points = pipIdx <= avail ? 3 - (pipIdx - 1) : 3 - pipIdx;
};

const artificerLevel = computed(() => {
    const entry = (props.data.classes || []).find((c) => c.classId === 'artificer');
    return entry ? Number(entry.level) || 0 : 0;
});

const warlockLevel = computed(() => {
    const entry = (props.data.classes || []).find((c) => c.classId === 'warlock');
    return entry ? Number(entry.level) || 0 : 0;
});

const paladinLevel = computed(() => {
    const entry = (props.data.classes || []).find((c) => c.classId === 'paladin');
    return entry ? Number(entry.level) || 0 : 0;
});

const hasDivineSmite = computed(() => paladinLevel.value >= 2);
const layOnHandsAmount = ref(5);
const smiteSlotLevel = ref(1);
const smiteVsFiend = ref(false);
const divineSmiteDice = computed(() => {
    const count = Math.min(5, 1 + (Number(smiteSlotLevel.value) || 1)) + (smiteVsFiend.value ? 1 : 0);
    return `${count}d8`;
});

const isDragonborn = computed(() => /dragonborn|دراگون|اژدها/i.test(String(props.race || '')));
const breathWeaponDice = computed(() => {
    const lvl = Math.max(1, Number(props.level) || 1);
    if (lvl >= 16) return '5d6';
    if (lvl >= 11) return '4d6';
    if (lvl >= 6) return '3d6';
    return '2d6';
});
const breathSaveDc = computed(
    () => 8 + getAbilityModifier(props.data.stats?.con) + (Number(props.profBonus) || 2)
);
const breathWeaponUsed = computed({
    get: () => (Number(props.data.class_resources_used?.breath_weapon) || 0) >= 1 ? 1 : 0,
    set: (val) => {
        const map = ensureUsedMap();
        map.breath_weapon = val ? 1 : 0;
    },
});

const derivedStats = computed(() =>
    computeDerivedClassStats({ data: props.data, level: props.level })
);

const speedTooltipText = computed(() =>
    derivedStats.value.speedBreakdown
        .map((row) => `${row.label}: ${row.source === 'base' ? row.value : (row.value >= 0 ? `+${row.value}` : row.value)} ft`)
        .join(' | ')
);

const hasEldritchAdept = computed(() =>
    (props.data.feats || []).some((f) => f.id === 'eldritch-adept')
);

const featNameFa = (feat) => {
    if (feat?.name_fa) return feat.name_fa;
    const match = YADOLLAH_FEATS.find(
        (yf) =>
            (feat?.id && yf.id === feat.id) ||
            (feat?.name && yf.name.toLowerCase() === String(feat.name).toLowerCase())
    );
    return match?.name_fa || '';
};

const RAGE_BPS_TOKENS = ['bludgeoning', 'piercing', 'slashing'];
const isBarbarian = computed(() =>
    (props.data.classes || []).some((c) => c.classId === 'barbarian')
);
const ensureDamageTraits = () => {
    if (!props.data.damage_traits || typeof props.data.damage_traits !== 'object') {
        props.data.damage_traits = {
            resistances: [],
            immunities: [],
            vulnerabilities: [],
            condition_immunities: [],
        };
    }
    for (const k of ['resistances', 'immunities', 'vulnerabilities', 'condition_immunities']) {
        if (!Array.isArray(props.data.damage_traits[k])) {
            props.data.damage_traits[k] = [];
        }
    }
    return props.data.damage_traits;
};

const hasRageBps = computed(() => {
    const res = props.data.damage_traits?.resistances || [];
    return RAGE_BPS_TOKENS.every((tk) => res.includes(tk));
});

const toggleRageBps = () => {
    const dt = ensureDamageTraits();
    if (hasRageBps.value) {
        dt.resistances = dt.resistances.filter((tk) => !RAGE_BPS_TOKENS.includes(tk));
    } else {
        for (const tk of RAGE_BPS_TOKENS) {
            if (!dt.resistances.includes(tk)) dt.resistances.push(tk);
        }
    }
};

const removeManualTrait = (kind, token) => {
    const dt = ensureDamageTraits();
    dt[kind] = dt[kind].filter((tk) => tk !== token);
};

const effectiveTraitPills = computed(() => {
    const pills = [];
    const seen = new Set();
    const pushPill = (kind, token, auto) => {
        const key = `${kind}:${token}`;
        if (seen.has(key)) return;
        seen.add(key);
        const typeLabel =
            token === 'all' ? 'ALL' : localizeDamageType(token.replace(/_(nonmagical|nonsilvered)$/, ''));
        const suffix = auto ? ` (${t('traits.playerTraitsAutoTag')})` : '';
        const cls =
            kind === 'immunities'
                ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-200'
                : kind === 'vulnerabilities'
                  ? 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                  : 'bg-amber-500/15 border-amber-400/40 text-amber-200';
        const prefix = kind === 'immunities' ? '×0 ' : kind === 'vulnerabilities' ? '×2 ' : '×½ ';
        pills.push({ key, kind, token, auto, cls, label: `${prefix}${typeLabel}${suffix}` });
    };

    const raceText = `${props.race || ''} ${props.data.subrace || ''}`.toLowerCase();
    if (raceText.includes('tiefling')) pushPill('resistances', 'fire', true);
    if (raceText.includes('dwarf') || raceText.includes('stout')) pushPill('resistances', 'poison', true);
    if (raceText.includes('dragonborn') && props.data.draconic_ancestry) {
        const dragonMap = {
            black: 'acid', blue: 'lightning', brass: 'fire', bronze: 'lightning',
            copper: 'acid', gold: 'fire', green: 'poison', red: 'fire', silver: 'cold', white: 'cold',
        };
        const el = dragonMap[String(props.data.draconic_ancestry).toLowerCase()];
        if (el) pushPill('resistances', el, true);
    }
    if ((props.data.feats || []).some((f) => String(f?.id || f || '').toLowerCase() === 'infernal-constitution')) {
        pushPill('resistances', 'cold', true);
        pushPill('resistances', 'poison', true);
    }
    if ((props.data.conditions || []).some((c) => String(c).toLowerCase() === 'petrified')) {
        pushPill('resistances', 'all', true);
        pushPill('immunities', 'poison', true);
    }
    for (const tk of derivedStats.value.passiveResistances || []) pushPill('resistances', tk, true);
    for (const tk of derivedStats.value.passiveImmunities || []) pushPill('immunities', tk, true);
    for (const tk of props.data.damage_traits?.immunities || []) pushPill('immunities', tk, false);
    for (const tk of props.data.damage_traits?.resistances || []) pushPill('resistances', tk, false);
    for (const tk of props.data.damage_traits?.vulnerabilities || []) pushPill('vulnerabilities', tk, false);
    return pills;
});

const knownSpellNames = computed(() =>
    (props.data.spellbook?.prepared_spells || []).map((s) => s.name).filter(Boolean)
);

const skillSearch = ref('');
const proficientOnly = ref(false);
const hpDelta = ref(5);
const currencyInfoOpen = ref(false);

const exhaustionEffects = computed(() =>
    getExhaustionEffects(props.data.exhaustion_level || 0)
);

const effectiveSpeed = computed(() => {
    const base = parseInt(String(props.data.speed ?? 30), 10);
    if (!Number.isFinite(base)) return 0;
    return Math.floor(base * exhaustionEffects.value.speedMultiplier);
});

const coverBonusInfo = computed(() =>
    getCoverBonus(props.data.active_cover || 'none')
);

const coverOptions = computed(() => [
    { id: 'none', label: t('rulesSystem.coverNone') },
    { id: 'half', label: t('rulesSystem.coverHalf') },
    { id: 'three-quarters', label: t('rulesSystem.coverThreeQuarters') },
    { id: 'full', label: t('rulesSystem.coverFull') },
]);

const isShieldItem = (item) =>
    item?.category === 'shield' ||
    (Array.isArray(item?.properties) && item.properties.includes('shield')) ||
    String(item?.source_id || '') === 'shield';

const equippedArmor = computed(() => {
    const items = Array.isArray(props.data.equipment_items) ? props.data.equipment_items : [];
    return items.find((i) => i.equipped && i.type === 'armor' && !isShieldItem(i)) || null;
});

const autoAcInfo = computed(() => {
    const items = Array.isArray(props.data.equipment_items) ? props.data.equipment_items : [];
    const shieldBonus = items
        .filter((i) => i.equipped && isShieldItem(i))
        .reduce((sum, s) => sum + (Number(s.ac_bonus) || 2) + (Number(s.magic_bonus) || 0), 0);
    const gearBonus = items
        .filter((i) => i.equipped && i.type !== 'armor' && !isShieldItem(i) && Number(i.ac_bonus))
        .reduce((sum, g) => sum + (Number(g.ac_bonus) || 0), 0);
    const armorMagic = Number(equippedArmor.value?.magic_bonus) || 0;
    const miscBonus = armorMagic + gearBonus + (Number(props.data.ac_misc_bonus) || 0);

    return calculateArmorClass({
        stats: props.data.stats,
        equippedArmor: equippedArmor.value,
        shieldBonus,
        unarmoredMode: props.data.unarmored_mode || 'standard',
        miscBonus,
    });
});

watch(
    () => [props.data.auto_ac, autoAcInfo.value.totalAc, props.canEdit],
    ([isAuto, nextAc, editable]) => {
        if (isAuto && editable) {
            props.data.ac = nextAc;
        }
    },
    { immediate: true }
);

const totalCoinCount = computed(() => {
    const cur = props.data.currency || {};
    return (
        (Number(cur.cp) || 0) +
        (Number(cur.sp) || 0) +
        (Number(cur.ep) || 0) +
        (Number(cur.gp) || 0) +
        (Number(cur.pp) || 0)
    );
});

const totalWealthGp = computed(() => {
    const cur = props.data.currency || {};
    const gp = CURRENCY_RATES.reduce(
        (sum, r) => sum + (Number(cur[r.id]) || 0) * r.gp_value,
        0
    );
    return Number(gp.toFixed(2));
});

const carriedWeightLb = computed(() => {
    const items = Array.isArray(props.data.equipment_items) ? props.data.equipment_items : [];
    const itemsWeight = items.reduce(
        (sum, i) => sum + (Number(i.weight_lb) || 0) * (Number(i.quantity) || 1),
        0
    );
    const coinWeight = props.data.count_coin_weight ? totalCoinCount.value / 50 : 0;
    return Number((itemsWeight + coinWeight).toFixed(2));
});

const weightRatio = computed(() => {
    const cap = Math.max(1, carryingCapacity.value || 1);
    return carriedWeightLb.value / cap;
});

const savingThrowBonus = (abilityKey) =>
    getSavingThrowTotal(props.data.stats, props.data.saving_throws, abilityKey, props.profBonus);

const skillBonus = (skill) =>
    getSkillTotal(props.data.stats, props.data.skills, skill.key, skill.stat, props.profBonus);

const passivePerception = computed(() =>
    getPassivePerception(
        props.data.stats,
        props.data.skills,
        props.profBonus,
        props.data.passive_perception_bonus
    )
);

const passiveInvestigation = computed(
    () => 10 + getSkillTotal(props.data.stats, props.data.skills, 'investigation', 'int', props.profBonus)
);

const passiveInsight = computed(
    () => 10 + getSkillTotal(props.data.stats, props.data.skills, 'insight', 'wis', props.profBonus)
);

const initiativeTotal = computed(() =>
    getInitiativeTotal(props.data.stats, props.data.initiative_bonus)
);

const carryingCapacity = computed(() => getCarryingCapacity(props.data.stats));

const proficientCount = computed(() =>
    SKILL_LIST.filter((s) => Boolean(props.data.skills[s.key]?.proficient)).length
);

const filteredSkills = computed(() => {
    const query = skillSearch.value.toLowerCase();
    return SKILL_LIST.filter((skill) => {
        if (proficientOnly.value && !props.data.skills[skill.key]?.proficient) return false;
        if (!query) return true;
        return (
            skillLabel(skill.key).toLowerCase().includes(query) ||
            skill.key.toLowerCase().includes(query) ||
            skill.stat.toLowerCase().includes(query)
        );
    });
});

const toggleSavingThrowProf = (abilityKey) => {
    if (!props.canEdit || !props.data.saving_throws[abilityKey]) return;
    props.data.saving_throws[abilityKey].proficient =
        !props.data.saving_throws[abilityKey].proficient;
};

const cycleSkillProficiency = (skillKey) => {
    if (!props.canEdit || !props.data.skills[skillKey]) return;
    const target = props.data.skills[skillKey];
    if (!target.proficient && !target.expertise) {
        target.proficient = true;
        target.expertise = false;
    } else if (target.proficient && !target.expertise) {
        target.proficient = true;
        target.expertise = true;
    } else {
        target.proficient = false;
        target.expertise = false;
    }
};

const skillStateTitle = (skillKey) => {
    const target = props.data.skills[skillKey];
    if (target?.expertise) return t('sheet.profStateExp');
    if (target?.proficient) return t('sheet.profStateProf');
    return t('sheet.profStateNone');
};

const hpPercentage = computed(() => {
    const max = Math.max(1, Number(props.data.hp.max) || 1);
    const cur = Math.max(0, Number(props.data.hp.current) || 0);
    return Math.min(100, Math.round((cur / max) * 100));
});

const hpStatusBadge = computed(() => {
    const cur = Number(props.data.hp.current) || 0;
    if (cur <= 0) {
        return {
            label: t('hp.unconscious'),
            class: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
        };
    }
    if (hpPercentage.value <= 25) {
        return {
            label: t('hp.critical'),
            class: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
        };
    }
    if (hpPercentage.value <= 50) {
        return {
            label: t('hp.bloodied'),
            class: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
        };
    }
    return {
        label: t('hp.healthy'),
        class: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    };
});

const parsedHitDiceMax = computed(() => {
    const matches = [...String(props.data.hit_dice?.total || '').matchAll(/(\d+)d\d+/gi)];
    if (matches.length > 0) {
        return Math.max(
            1,
            matches.reduce((sum, m) => sum + (parseInt(m[1], 10) || 0), 0)
        );
    }
    return Math.max(1, Number(props.level) || 1);
});

const classResources = computed(() =>
    buildClassResources(props.data.classes || [], props.data.stats || {})
);

const monkUnarmedStrike = computed(() => {
    const monkEntry = (props.data.classes || []).find(
        (e) => String(e?.classId || '').toLowerCase() === 'monk'
    );
    if (!monkEntry) return null;
    const monkLvl = Math.max(1, Math.min(20, Number(monkEntry.level) || 1));
    const maRes = classResources.value.find((r) => r.key === 'martial_arts');
    const maDie = maRes?.die || '1d4';
    const mod = Math.max(
        getAbilityModifier(props.data.stats?.str),
        getAbilityModifier(props.data.stats?.dex)
    );
    const atkBonus = mod + (Number(props.profBonus) || 2);
    const modStr = mod === 0 ? '' : mod > 0 ? `+${mod}` : `${mod}`;
    return {
        monkLvl,
        die: maDie,
        mod,
        atkBonus,
        formattedAttack: formatSignedModifier(atkBonus),
        damageFormula: `${maDie}${modStr}`,
        isMagical: monkLvl >= 6,
    };
});

const ensureUsedMap = () => {
    if (!props.data.class_resources_used || typeof props.data.class_resources_used !== 'object') {
        props.data.class_resources_used = {};
    }
    return props.data.class_resources_used;
};

const resourceRemaining = (res) => {
    const used = Math.max(0, Number(props.data.class_resources_used?.[res.key]) || 0);
    return Math.max(0, res.max - used);
};

const toggleResourcePip = (res, pipIdx) => {
    if (!props.canEdit || res.max <= 0) return;
    const map = ensureUsedMap();
    const available = resourceRemaining(res);
    if (pipIdx <= available) {
        map[res.key] = res.max - (pipIdx - 1);
    } else {
        map[res.key] = res.max - pipIdx;
    }
};

const adjustResourceUsed = (res, deltaUsed) => {
    if (!props.canEdit || res.max <= 0) return;
    const map = ensureUsedMap();
    const currentUsed = Math.max(0, Number(map[res.key]) || 0);
    map[res.key] = Math.max(0, Math.min(res.max, currentUsed + deltaUsed));
};

const resetResource = (res) => {
    if (!props.canEdit) return;
    const map = ensureUsedMap();
    map[res.key] = 0;
};

const resourceRollDieLabel = (res) => {
    if (!res?.die) return '';
    if (res.key === 'martial_arts') {
        const mod = Math.max(
            getAbilityModifier(props.data.stats?.str),
            getAbilityModifier(props.data.stats?.dex)
        );
        if (mod > 0) return `${res.die}+${mod}`;
        if (mod < 0) return `${res.die}${mod}`;
    }
    return res.die;
};

const triggerResourceRoll = (res) => {
    if (props.canEdit && res.kind === 'pips_roll' && resourceRemaining(res) > 0) {
        adjustResourceUsed(res, 1);
    }
    emit('rollClassResource', res);
};

const hitDiceRemaining = computed(() =>
    Math.max(0, parsedHitDiceMax.value - (Number(props.data.hit_dice?.spent) || 0))
);

const adjustHitDiceSpent = (delta) => {
    if (!props.canEdit || !props.data.hit_dice) return;
    const nextSpent = (Number(props.data.hit_dice.spent) || 0) + delta;
    props.data.hit_dice.spent = Math.max(0, Math.min(parsedHitDiceMax.value, nextSpent));
};

const addAttackRow = () => {
    if (!props.canEdit) return;
    props.data.attacks.push({
        uid: `atk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: '',
        atk_bonus: '+0',
        damage: '1d8',
        damage_type: '',
    });
};

const removeAttackRow = (uid) => {
    if (!props.canEdit) return;
    props.data.attacks = props.data.attacks.filter((row) => row.uid !== uid);
};

const hasDiceExpression = (expr) => Boolean(parseDiceExpression(expr || ''));

const coinBorderClass = (coin) => {
    if (coin === 'gp') return 'border-amber-500/45';
    if (coin === 'pp') return 'border-sky-400/40';
    if (coin === 'ep') return 'border-indigo-400/35';
    if (coin === 'sp') return 'border-slate-500/45';
    return 'border-orange-500/35';
};

const coinTextClass = (coin) => {
    if (coin === 'gp') return 'text-amber-300';
    if (coin === 'pp') return 'text-sky-300';
    if (coin === 'ep') return 'text-indigo-300';
    if (coin === 'sp') return 'text-slate-300';
    return 'text-orange-300';
};
</script>
