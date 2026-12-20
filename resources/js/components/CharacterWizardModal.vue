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
                class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-sm"
                @click.self="$emit('close')"
            >
                <div
                    class="fantasy-card w-full max-w-4xl max-h-[94dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/40 overflow-hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    <!-- Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-gradient-to-r from-amber-500/15 via-slate-900/75 to-slate-900/75 shrink-0 text-start">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/45 text-amber-300 flex items-center justify-center shrink-0">
                                <AppIcon name="sparkles" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug truncate">
                                    {{ t('wizard.title') }}
                                </h3>
                                <p class="text-[11px] text-slate-300 leading-snug truncate">
                                    {{ t('wizard.subtitle') }}
                                </p>
                            </div>
                        </div>

                        <div class="flex items-center gap-2 shrink-0">
                            <span
                                dir="ltr"
                                class="hidden sm:inline-block px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-[11px] font-mono font-bold text-amber-300"
                            >
                                {{ t('wizard.stepCounter', { step }) }}
                            </span>
                            <button
                                type="button"
                                @click="$emit('close')"
                                class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                                :aria-label="t('common.cancel')"
                            >
                                <AppIcon name="x" icon-class="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <!-- Step Stepper Strip -->
                    <div class="px-3 sm:px-6 py-2.5 border-b border-slate-800/80 bg-slate-950/75 flex items-center gap-1.5 overflow-x-auto shrink-0">
                        <button
                            v-for="s in stepTabs"
                            :key="s.num"
                            type="button"
                            @click="step = s.num"
                            class="flex-1 min-w-[78px] px-2.5 py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold whitespace-nowrap transition cursor-pointer text-center"
                            :class="
                                step === s.num
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                    : s.num < step
                                      ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-300'
                                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ s.label }}
                        </button>
                    </div>

                    <!-- Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-5 text-start">
                        <!-- STEP 1: RACE & SUBRACE -->
                        <div v-if="step === 1" class="space-y-4">
                            <h4 class="font-display text-base font-bold text-amber-300">
                                {{ t('wizard.step1Title') }}
                            </h4>

                            <!-- 9 Official Races + Custom Card -->
                            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                                <button
                                    v-for="r in YADOLLAH_RACES"
                                    :key="r.id"
                                    type="button"
                                    @click="selectRace(r.id)"
                                    class="rounded-2xl p-3 border text-start transition cursor-pointer flex flex-col justify-between gap-2"
                                    :class="
                                        selectedRaceId === r.id
                                            ? 'bg-amber-500/15 border-amber-400 shadow-[0_0_20px_-8px_rgba(251,191,36,0.6)]'
                                            : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                                    "
                                >
                                    <div class="flex items-start justify-between gap-1">
                                        <span class="text-xs sm:text-sm font-bold text-white leading-snug">
                                            {{ isRtl ? r.name_fa : r.name }}
                                        </span>
                                        <span dir="ltr" class="text-[9px] font-mono text-amber-300/80 bg-slate-900 px-1.5 py-0.5 rounded shrink-0 inline-block">
                                            {{ t('classSystem.pageRefPrefix') }} {{ r.yadollah_page }}
                                        </span>
                                    </div>
                                    <div class="flex flex-wrap items-center gap-1 text-[10px] text-slate-400">
                                        <span dir="ltr" class="font-mono inline-block">{{ r.speed }} ft</span>
                                        <span v-if="r.darkvision">• DV {{ r.darkvision }}</span>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    @click="selectRace('custom')"
                                    class="rounded-2xl p-3 border text-start transition cursor-pointer flex flex-col justify-between gap-2"
                                    :class="
                                        selectedRaceId === 'custom'
                                            ? 'bg-amber-500/15 border-amber-400'
                                            : 'bg-slate-950/70 border-dashed border-slate-700 hover:border-amber-500/50'
                                    "
                                >
                                    <span class="text-xs sm:text-sm font-bold text-amber-300">
                                        {{ t('wizard.customRaceCard') }}
                                    </span>
                                    <span class="text-[10px] text-slate-400">
                                        {{ t('wizard.customRaceDesc') }}
                                    </span>
                                </button>
                            </div>

                            <!-- Custom Race Name -->
                            <div v-if="selectedRaceId === 'custom'" class="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
                                <label class="block text-xs font-bold text-amber-300 mb-1.5">
                                    {{ t('wizard.customRaceCard') }}
                                </label>
                                <input
                                    v-model.trim="customRaceName"
                                    type="text"
                                    dir="auto"
                                    :placeholder="t('wizard.customRaceNamePlaceholder')"
                                    class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                                />
                            </div>

                            <!-- Official Race Details -->
                            <template v-else-if="selectedRaceObj">
                                <!-- Subrace Picker -->
                                <div v-if="selectedRaceObj.subraces?.length" class="space-y-2">
                                    <label class="block text-xs font-bold uppercase tracking-wider text-amber-300">
                                        {{ t('wizard.subraceLabel') }}
                                    </label>
                                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                        <button
                                            v-for="sub in selectedRaceObj.subraces"
                                            :key="sub.id"
                                            type="button"
                                            @click="selectedSubraceId = sub.id"
                                            class="rounded-xl p-3 border text-start transition cursor-pointer space-y-1"
                                            :class="
                                                selectedSubraceId === sub.id
                                                    ? 'bg-indigo-500/15 border-indigo-400 text-white'
                                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                            "
                                        >
                                            <div class="flex items-center justify-between gap-2">
                                                <span class="text-xs font-bold">
                                                    {{ isRtl ? sub.name_fa : sub.name }}
                                                </span>
                                                <span dir="ltr" class="text-[9px] font-mono text-indigo-300 inline-block">
                                                    {{ t('classSystem.pageRefPrefix') }} {{ sub.yadollah_page }}
                                                </span>
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                <!-- Summary Pills -->
                                <div v-if="resolvedRace" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                    <div class="flex flex-wrap gap-2 text-xs">
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.sizeLabel') }}:
                                            <strong class="ms-1 text-white">{{ isRtl ? resolvedRace.size_fa : resolvedRace.size }}</strong>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.speedLabel') }}:
                                            <strong dir="ltr" class="ms-1 font-mono text-amber-300 inline-block">{{ resolvedRace.speed }} ft</strong>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.darkvisionLabel') }}:
                                            <strong dir="ltr" class="ms-1 font-mono text-indigo-300 inline-block">
                                                {{ resolvedRace.darkvision ? `${resolvedRace.darkvision} ft` : t('wizard.noDarkvision') }}
                                            </strong>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold">
                                            {{ t('wizard.bonusesLabel') }}:
                                            <span dir="ltr" class="font-mono ms-1 inline-block">{{ racialBonusSummaryText }}</span>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                                            {{ t('wizard.languagesLabel') }}:
                                            <strong class="ms-1 text-slate-100">{{ resolvedRace.languages.join(', ') }}</strong>
                                        </span>
                                    </div>

                                    <!-- Dragonborn Ancestry -->
                                    <div v-if="selectedRaceId === 'dragonborn'" class="pt-2 border-t border-slate-800/80 space-y-2">
                                        <label class="block text-xs font-bold uppercase tracking-wider text-amber-300">
                                            {{ t('wizard.draconicAncestryLabel') }}
                                        </label>
                                        <select
                                            v-model="selectedDraconicId"
                                            class="fantasy-input w-full sm:w-80 px-3 py-2 rounded-xl text-xs"
                                        >
                                            <option v-for="da in DRACONIC_ANCESTRY" :key="da.id" :value="da.id">
                                                {{ isRtl ? da.dragon_fa : da.dragon }} — {{ da.damage_type }} ({{ isRtl ? da.breath_shape_fa : da.breath_shape }}, {{ da.save }})
                                            </option>
                                        </select>
                                    </div>

                                    <!-- Flexible Ability Bonuses (Half-Elf / Variant Human) -->
                                    <div v-if="resolvedRace.flexibleBonuses" class="pt-2 border-t border-slate-800/80 space-y-2">
                                        <p class="text-xs font-bold text-amber-300">
                                            {{
                                                t('wizard.flexibleBonusTitle', {
                                                    count: resolvedRace.flexibleBonuses.count,
                                                    amount: resolvedRace.flexibleBonuses.amount,
                                                })
                                            }}
                                        </p>
                                        <div class="flex flex-wrap gap-2">
                                            <button
                                                v-for="ab in ABILITY_KEYS"
                                                :key="'flex-' + ab"
                                                type="button"
                                                :disabled="(resolvedRace.flexibleBonuses.exclude || []).includes(ab)"
                                                @click="toggleFlexibleBonus(ab)"
                                                class="px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                                :class="
                                                    flexibleChoices.includes(ab)
                                                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400/50'
                                                "
                                            >
                                                {{ abilityDisplay(ab) }} +1
                                            </button>
                                        </div>
                                    </div>

                                    <!-- Extra Languages -->
                                    <div v-if="resolvedRace.extraLanguages > 0" class="pt-2 border-t border-slate-800/80 space-y-2">
                                        <p class="text-xs font-bold text-amber-300">
                                            {{ t('wizard.extraLanguagesTitle', { count: resolvedRace.extraLanguages }) }}
                                        </p>
                                        <div class="grid sm:grid-cols-2 gap-2">
                                            <select
                                                v-for="i in resolvedRace.extraLanguages"
                                                :key="'rlang-' + i"
                                                v-model="racialExtraLanguages[i - 1]"
                                                class="fantasy-input px-3 py-2 rounded-xl text-xs"
                                            >
                                                <option value="">{{ t('wizard.selectLanguagePlaceholder') }}</option>
                                                <optgroup :label="t('wizard.standardLanguagesGroup')">
                                                    <option
                                                        v-for="l in availableLanguageOptions(racialExtraLanguages[i - 1], 'standard')"
                                                        :key="l.id"
                                                        :value="l.name"
                                                    >
                                                        {{ isRtl ? l.name_fa : l.name }}
                                                    </option>
                                                </optgroup>
                                                <optgroup :label="t('wizard.exoticLanguagesGroup')">
                                                    <option
                                                        v-for="l in availableLanguageOptions(racialExtraLanguages[i - 1], 'exotic')"
                                                        :key="l.id"
                                                        :value="l.name"
                                                    >
                                                        {{ isRtl ? l.name_fa : l.name }}
                                                    </option>
                                                </optgroup>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Extra Racial Skills -->
                                    <div v-if="resolvedRace.extraSkills > 0" class="pt-2 border-t border-slate-800/80 space-y-2">
                                        <p class="text-xs font-bold text-amber-300">
                                            {{ t('wizard.extraSkillsTitle', { count: resolvedRace.extraSkills }) }}
                                        </p>
                                        <div class="grid sm:grid-cols-2 gap-2">
                                            <select
                                                v-for="i in resolvedRace.extraSkills"
                                                :key="'rskill-' + i"
                                                v-model="racialExtraSkills[i - 1]"
                                                class="fantasy-input px-3 py-2 rounded-xl text-xs"
                                            >
                                                <option value="">{{ t('wizard.selectSkillPlaceholder') }}</option>
                                                <option
                                                    v-for="sk in availableRacialSkillOptions(racialExtraSkills[i - 1])"
                                                    :key="sk.key"
                                                    :value="sk.key"
                                                >
                                                    {{ skillLabel(sk.key) }}
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Variant Human Bonus Feat (Level 1) -->
                                    <div v-if="resolvedRace.grantsFeat" class="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <span class="block text-xs font-bold text-emerald-300">
                                                {{ t('featsSystem.variantHumanFeatTitle') }}
                                            </span>
                                            <span v-if="variantHumanFeatPayload" class="text-xs text-white font-semibold">
                                                {{ variantHumanFeatPayload.feat.name }}
                                                <template v-if="variantHumanFeatPayload.asiAbility">
                                                    ({{ variantHumanFeatPayload.asiAbility.toUpperCase() }} +1)
                                                </template>
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            @click="wizardFeatModalOpen = true"
                                            class="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-200 hover:text-slate-950 border border-emerald-400/45 text-xs font-bold transition cursor-pointer"
                                        >
                                            {{ variantHumanFeatPayload ? t('featsSystem.variantHumanChangeBtn') : t('featsSystem.variantHumanPickBtn') }}
                                        </button>
                                    </div>

                                    <!-- Racial Tool Choice (Dwarf) -->
                                    <div v-if="resolvedRace.toolChoices?.length" class="pt-2 border-t border-slate-800/80 space-y-1.5">
                                        <label class="block text-xs font-bold text-amber-300">
                                            {{ t('wizard.racialToolChoiceLabel') }}
                                        </label>
                                        <select
                                            v-model="selectedRacialTool"
                                            class="fantasy-input w-full sm:w-72 px-3 py-2 rounded-xl text-xs"
                                        >
                                            <option v-for="tool in resolvedRace.toolChoices" :key="tool" :value="tool">
                                                {{ tool }}
                                            </option>
                                        </select>
                                    </div>

                                    <!-- Racial Traits List -->
                                    <div class="pt-2 border-t border-slate-800/80 space-y-1.5">
                                        <span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                            {{ t('wizard.traitsLabel') }}
                                        </span>
                                        <div class="grid sm:grid-cols-2 gap-2">
                                            <div
                                                v-for="tr in resolvedRace.traits"
                                                :key="tr.name"
                                                class="rounded-xl bg-slate-900/70 border border-slate-800/80 p-2.5 text-xs"
                                            >
                                                <strong class="block text-amber-200">
                                                    {{ isRtl ? tr.name_fa : tr.name }}
                                                </strong>
                                                <p v-if="tr.summary_fa" class="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                                                    {{ tr.summary_fa }}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </div>

                        <!-- STEP 2: CLASS & STARTING LEVEL -->
                        <div v-else-if="step === 2" class="space-y-4">
                            <h4 class="font-display text-base font-bold text-amber-300">
                                {{ t('wizard.step2Title') }}
                            </h4>

                            <!-- 13 Classes Grid -->
                            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                                <button
                                    v-for="cls in YADOLLAH_CLASSES"
                                    :key="cls.id"
                                    type="button"
                                    @click="selectClass(cls.id)"
                                    class="rounded-2xl p-3 border text-start transition cursor-pointer flex flex-col justify-between gap-1.5"
                                    :class="
                                        selectedClassId === cls.id
                                            ? 'bg-amber-500/15 border-amber-400 shadow-[0_0_20px_-8px_rgba(251,191,36,0.6)]'
                                            : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                                    "
                                >
                                    <div class="flex items-start justify-between gap-1">
                                        <span class="text-xs sm:text-sm font-bold text-white leading-snug">
                                            {{ isRtl ? cls.name_fa : cls.name }}
                                        </span>
                                        <span dir="ltr" class="text-[10px] font-mono font-bold text-rose-300 bg-slate-900 px-1.5 py-0.5 rounded shrink-0 inline-block">
                                            d{{ cls.hit_die }}
                                        </span>
                                    </div>
                                    <span class="text-[10px] text-slate-400 truncate">
                                        {{ isRtl ? cls.description_fa : cls.description }}
                                    </span>
                                </button>
                            </div>

                            <div v-if="selectedClassObj" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-4">
                                <div class="grid sm:grid-cols-3 gap-3 items-end">
                                    <!-- Starting Level -->
                                    <div>
                                        <div class="flex items-center justify-between gap-1 mb-1">
                                            <label class="text-xs font-bold text-amber-300">
                                                {{ t('wizard.startingLevelLabel') }}
                                            </label>
                                            <span
                                                v-if="minLevel > 1 || maxLevel < 20"
                                                dir="ltr"
                                                class="text-[10px] font-mono text-sky-300 inline-block"
                                            >
                                                {{ minLevel }}–{{ maxLevel }}
                                            </span>
                                        </div>
                                        <div dir="ltr" class="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                :disabled="startingLevel <= minLevel"
                                                @click="startingLevel = Math.max(minLevel, startingLevel - 1)"
                                                class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 font-bold text-slate-200 cursor-pointer disabled:opacity-40"
                                            >
                                                -
                                            </button>
                                            <input
                                                v-model.number="startingLevel"
                                                type="number"
                                                :min="minLevel"
                                                :max="maxLevel"
                                                class="fantasy-input w-16 text-center py-2 rounded-xl text-xs font-mono font-bold tabular-nums"
                                            />
                                            <button
                                                type="button"
                                                :disabled="startingLevel >= maxLevel"
                                                @click="startingLevel = Math.min(maxLevel, startingLevel + 1)"
                                                class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 font-bold text-slate-200 cursor-pointer disabled:opacity-40"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <!-- Subclass Picker if unlocked at starting level -->
                                    <div v-if="startingLevel >= selectedClassObj.subclass_level" class="sm:col-span-2">
                                        <label class="block text-xs font-bold text-indigo-300 mb-1">
                                            {{ isRtl ? selectedClassObj.subclass_title_fa : selectedClassObj.subclass_title }}
                                        </label>
                                        <select
                                            v-model="selectedSubclassId"
                                            class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"
                                        >
                                            <option :value="null">{{ t('classSystem.noSubclassOption') }}</option>
                                            <option
                                                v-for="sub in selectedClassObj.subclasses"
                                                :key="sub.id"
                                                :value="sub.id"
                                            >
                                                {{ isRtl ? sub.name_fa : sub.name }} ({{ t('classSystem.pageRefPrefix') }} {{ sub.yadollah_page }})
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <!-- Class Meta Pills -->
                                <div class="flex flex-wrap gap-2 text-xs">
                                    <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                        {{ t('wizard.hitDieLabel') }}:
                                        <strong dir="ltr" class="font-mono text-rose-300 ms-1 inline-block">1d{{ selectedClassObj.hit_die }}</strong>
                                    </span>
                                    <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                        {{ t('wizard.savingThrowsLabel') }}:
                                        <strong dir="ltr" class="font-mono text-amber-300 ms-1 inline-block">
                                            {{ selectedClassObj.saving_throws.join(', ') }}
                                        </strong>
                                    </span>
                                    <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                                        {{ t('wizard.proficienciesLabel') }}:
                                        <strong class="ms-1 text-slate-100">
                                            {{
                                                [
                                                    ...(selectedClassObj.armor_proficiencies || []),
                                                    ...(selectedClassObj.weapon_proficiencies || []),
                                                ].join(', ') || '—'
                                            }}
                                        </strong>
                                    </span>
                                </div>

                                <!-- Class Skill Choices -->
                                <div class="space-y-2 pt-2 border-t border-slate-800/80">
                                    <p class="text-xs font-bold text-amber-300">
                                        {{
                                            t('wizard.skillChoicesTitle', {
                                                count: selectedClassObj.skill_choices_count,
                                                selected: classSkillChoices.length,
                                            })
                                        }}
                                    </p>
                                    <div class="flex flex-wrap gap-1.5">
                                        <button
                                            v-for="skName in selectedClassObj.skill_choices"
                                            :key="skName"
                                            type="button"
                                            @click="toggleClassSkill(toSkillKey(skName))"
                                            class="px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center gap-1.5"
                                            :class="
                                                classSkillChoices.includes(toSkillKey(skName))
                                                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                                    : racialGrantedSkillKeys.includes(toSkillKey(skName))
                                                      ? 'bg-slate-900/50 border-emerald-500/30 text-emerald-300/75'
                                                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                                            "
                                        >
                                            <span>{{ skillLabel(toSkillKey(skName)) }}</span>
                                            <span
                                                v-if="racialGrantedSkillKeys.includes(toSkillKey(skName))"
                                                class="text-[9px] px-1 rounded bg-emerald-500/15 text-emerald-300"
                                            >
                                                {{ t('wizard.alreadyGrantedTag') }}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- STEP 3: ABILITY SCORES -->
                        <div v-else-if="step === 3" class="space-y-4">
                            <h4 class="font-display text-base font-bold text-amber-300">
                                {{ t('wizard.step3Title') }}
                            </h4>

                            <!-- Method Tabs -->
                            <div class="grid grid-cols-3 gap-2">
                                <button
                                    type="button"
                                    @click="abilityMethod = 'standard'"
                                    class="py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer"
                                    :class="
                                        abilityMethod === 'standard'
                                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                    "
                                >
                                    {{ t('wizard.methodStandard') }}
                                </button>
                                <button
                                    type="button"
                                    @click="abilityMethod = 'pointbuy'"
                                    class="py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer"
                                    :class="
                                        abilityMethod === 'pointbuy'
                                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                    "
                                >
                                    {{ t('wizard.methodPointBuy') }}
                                </button>
                                <button
                                    type="button"
                                    @click="abilityMethod = 'roll'"
                                    class="py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer"
                                    :class="
                                        abilityMethod === 'roll'
                                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                            : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                    "
                                >
                                    {{ t('wizard.methodRoll4d6') }}
                                </button>
                            </div>

                            <!-- Method 1: Standard Array -->
                            <div v-if="abilityMethod === 'standard'" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <div dir="ltr" class="flex flex-wrap gap-1.5">
                                        <span
                                            v-for="val in STANDARD_ARRAY"
                                            :key="'sa-' + val"
                                            class="px-2.5 py-1 rounded-lg font-mono text-xs font-bold border"
                                            :class="
                                                Object.values(standardAssign).includes(val)
                                                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                                    : 'bg-slate-900 border-slate-700 text-slate-300'
                                            "
                                        >
                                            {{ val }}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        @click="autoAssignStandard"
                                        class="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-xs font-bold transition cursor-pointer"
                                    >
                                        {{ t('wizard.autoAssignBtn') }}
                                    </button>
                                </div>

                                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                                    <div v-for="ab in ABILITY_KEYS" :key="'std-' + ab" class="space-y-1">
                                        <label class="block text-[11px] font-bold text-amber-300 text-center">
                                            {{ abilityDisplay(ab) }}
                                        </label>
                                        <select
                                            :value="standardAssign[ab]"
                                            @change="assignStandardValue(ab, Number($event.target.value))"
                                            dir="ltr"
                                            class="fantasy-input w-full py-2 px-2 rounded-xl text-center font-mono text-xs font-bold"
                                        >
                                            <option v-for="val in STANDARD_ARRAY" :key="val" :value="val">
                                                {{ val }}
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <!-- Method 2: Point Buy 27 -->
                            <div v-else-if="abilityMethod === 'pointbuy'" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-xs font-bold text-slate-200">
                                        {{ t('wizard.pointBuyBudgetLabel') }}:
                                    </span>
                                    <span
                                        dir="ltr"
                                        class="px-3 py-1 rounded-full font-mono text-xs font-extrabold border inline-block"
                                        :class="
                                            pointBuyEval.remaining >= 0
                                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                                : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                                        "
                                    >
                                        {{ pointBuyEval.remaining }} / {{ POINT_BUY_BUDGET }}
                                    </span>
                                </div>

                                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                                    <div
                                        v-for="ab in ABILITY_KEYS"
                                        :key="'pb-' + ab"
                                        class="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5 flex flex-col items-center gap-1.5"
                                    >
                                        <span class="text-[11px] font-bold text-amber-300 text-center">
                                            {{ abilityDisplay(ab) }}
                                        </span>
                                        <div dir="ltr" class="flex items-center gap-1">
                                            <button
                                                type="button"
                                                :disabled="pointBuyScores[ab] <= 8"
                                                @click="adjustPointBuy(ab, -1)"
                                                class="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 font-bold text-slate-200 cursor-pointer disabled:opacity-35"
                                            >
                                                -
                                            </button>
                                            <span class="w-8 text-center font-mono text-sm font-extrabold text-white tabular-nums">
                                                {{ pointBuyScores[ab] }}
                                            </span>
                                            <button
                                                type="button"
                                                :disabled="pointBuyScores[ab] >= 15 || !canIncrementPointBuy(ab)"
                                                @click="adjustPointBuy(ab, 1)"
                                                class="w-7 h-7 rounded-lg bg-slate-950 border border-slate-700 font-bold text-slate-200 cursor-pointer disabled:opacity-35"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <span dir="ltr" class="text-[10px] font-mono text-slate-400 inline-block">
                                            {{ t('wizard.pointCostLabel', { cost: pointBuyEval.perAbility[ab] ?? 0 }) }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- Method 3: 4d6 Drop Lowest -->
                            <div v-else class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <button
                                        type="button"
                                        @click="rollSixStats"
                                        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                                    >
                                        <AppIcon name="d20" icon-class="w-4 h-4" />
                                        <span>{{ rolledSet.length ? t('wizard.rollAgainBtn') : t('wizard.rollAll6Btn') }}</span>
                                    </button>
                                    <button
                                        v-if="rolledSet.length"
                                        type="button"
                                        @click="autoAssignRolled"
                                        class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-amber-300 cursor-pointer"
                                    >
                                        {{ t('wizard.autoAssignBtn') }}
                                    </button>
                                </div>

                                <p v-if="rolledSet.length === 0" class="text-xs text-slate-400">
                                    {{ t('wizard.rollFirstHint') }}
                                </p>

                                <template v-else>
                                    <div dir="ltr" class="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                        <div
                                            v-for="(r, idx) in rolledSet"
                                            :key="'roll-box-' + idx"
                                            class="rounded-xl bg-slate-900 border border-slate-800 p-2 text-center space-y-1"
                                        >
                                            <div class="text-[10px] font-mono text-slate-400">
                                                #{{ idx + 1 }}
                                            </div>
                                            <div class="text-base font-mono font-extrabold text-amber-300">
                                                {{ r.total }}
                                            </div>
                                            <div class="flex items-center justify-center gap-1 text-[10px] font-mono">
                                                <span
                                                    v-for="(d, di) in r.kept"
                                                    :key="'k-' + di"
                                                    class="text-emerald-300"
                                                >
                                                    {{ d }}
                                                </span>
                                                <span class="text-rose-400 line-through opacity-60">
                                                    {{ r.dropped }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1">
                                        <div v-for="ab in ABILITY_KEYS" :key="'rassign-' + ab" class="space-y-1">
                                            <label class="block text-[11px] font-bold text-amber-300 text-center">
                                                {{ abilityDisplay(ab) }}
                                            </label>
                                            <select
                                                :value="rolledAssign[ab]"
                                                @change="assignRolledSlot(ab, Number($event.target.value))"
                                                dir="ltr"
                                                class="fantasy-input w-full py-2 px-2 rounded-xl text-center font-mono text-xs font-bold"
                                            >
                                                <option v-for="(r, idx) in rolledSet" :key="'opt-' + idx" :value="idx">
                                                    {{ t('wizard.assignRollLabel', { index: idx + 1, total: r.total }) }}
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </template>
                            </div>

                            <!-- Live Final Stats Preview -->
                            <div class="rounded-2xl bg-slate-900/70 border border-amber-500/30 p-4 space-y-2.5">
                                <h5 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('wizard.finalStatsPreviewTitle') }}
                                </h5>
                                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                                    <div
                                        v-for="ab in ABILITY_KEYS"
                                        :key="'prev-' + ab"
                                        class="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5 text-center space-y-1"
                                    >
                                        <div class="text-[11px] font-bold text-slate-300">
                                            {{ abilityDisplay(ab) }}
                                        </div>
                                        <div dir="ltr" class="font-mono text-lg font-extrabold text-white">
                                            {{ racialApplied.finalScores[ab] }}
                                            <span class="text-xs text-amber-300">
                                                ({{ formatSignedModifier(getAbilityModifier(racialApplied.finalScores[ab])) }})
                                            </span>
                                        </div>
                                        <div dir="ltr" class="text-[10px] font-mono text-slate-400">
                                            {{ baseAbilityScores[ab] }}
                                            <span v-if="racialApplied.bonusBreakdown[ab] > 0" class="text-emerald-300">
                                                + {{ racialApplied.bonusBreakdown[ab] }}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- STEP 4: BACKGROUND, ALIGNMENT & IDENTITY -->
                        <div v-else-if="step === 4" class="space-y-4">
                            <h4 class="font-display text-base font-bold text-amber-300">
                                {{ t('wizard.step4Title') }}
                            </h4>

                            <div class="grid sm:grid-cols-2 gap-3.5">
                                <div>
                                    <label class="block text-xs font-bold text-amber-300 mb-1">
                                        {{ t('wizard.characterNameLabel') }} *
                                    </label>
                                    <input
                                        v-model.trim="heroName"
                                        type="text"
                                        dir="auto"
                                        :placeholder="t('wizard.characterNamePlaceholder')"
                                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-semibold"
                                    />
                                    <p v-if="!heroName" class="text-[11px] text-amber-300/90 mt-1">
                                        {{ t('wizard.nameRequiredWarning') }}
                                    </p>
                                </div>

                                <div>
                                    <label class="block text-xs font-bold text-amber-300 mb-1">
                                        {{ t('wizard.alignmentLabel') }}
                                    </label>
                                    <select
                                        v-model="selectedAlignment"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                    >
                                        <option v-for="al in YADOLLAH_ALIGNMENTS" :key="al.id" :value="al.name">
                                            {{ isRtl ? al.name_fa : al.name }} ({{ al.abbr }})
                                        </option>
                                    </select>
                                </div>
                            </div>

                            <!-- Background Selector -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <div>
                                        <label class="block text-xs font-bold text-amber-300 mb-1">
                                            {{ t('wizard.backgroundLabel') }}
                                        </label>
                                        <select
                                            v-model="selectedBackgroundId"
                                            class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                        >
                                            <option v-for="bg in YADOLLAH_BACKGROUNDS" :key="bg.id" :value="bg.id">
                                                {{ isRtl ? bg.name_fa : bg.name }} ({{ t('classSystem.pageRefPrefix') }} {{ bg.yadollah_page }})
                                            </option>
                                            <option value="custom">{{ t('wizard.customBackgroundOption') }}</option>
                                        </select>
                                    </div>

                                    <div v-if="selectedBackgroundId === 'custom'">
                                        <label class="block text-xs font-bold text-slate-300 mb-1">
                                            {{ t('wizard.customBackgroundOption') }}
                                        </label>
                                        <input
                                            v-model.trim="customBackgroundName"
                                            type="text"
                                            dir="auto"
                                            :placeholder="t('wizard.customBackgroundPlaceholder')"
                                            class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                                        />
                                    </div>
                                </div>

                                <template v-if="selectedBackgroundObj">
                                    <div class="flex flex-wrap gap-2 text-xs">
                                        <span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.bgSkillsLabel') }}:
                                            <strong class="ms-1 text-amber-200">
                                                {{ selectedBackgroundObj.skills.map((s) => skillLabel(toSkillKey(s))).join(', ') }}
                                            </strong>
                                        </span>
                                        <span v-if="selectedBackgroundObj.tools?.length" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200">
                                            {{ t('wizard.bgToolsLabel') }}:
                                            <strong class="ms-1 text-white">{{ selectedBackgroundObj.tools.join(', ') }}</strong>
                                        </span>
                                        <span class="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300">
                                            {{ t('wizard.bgGoldLabel') }}:
                                            <strong dir="ltr" class="ms-1 font-mono inline-block">{{ selectedBackgroundObj.starting_gp }} GP</strong>
                                        </span>
                                    </div>

                                    <!-- Overlap Skill Replacement (Yadollah p. 266) -->
                                    <div
                                        v-for="ov in overlappingBackgroundSkills"
                                        :key="'ov-' + ov"
                                        class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/35 space-y-1.5 text-xs"
                                    >
                                        <p class="font-semibold text-amber-200">
                                            {{ t('wizard.bgOverlapHint', { skill: skillLabel(ov) }) }}
                                        </p>
                                        <select
                                            v-model="bgSkillReplacements[ov]"
                                            class="fantasy-input w-full sm:w-64 px-3 py-1.5 rounded-xl text-xs"
                                        >
                                            <option value="">{{ t('wizard.selectSkillPlaceholder') }}</option>
                                            <option
                                                v-for="sk in availableReplacementSkills(ov)"
                                                :key="sk.key"
                                                :value="sk.key"
                                            >
                                                {{ skillLabel(sk.key) }}
                                            </option>
                                        </select>
                                    </div>

                                    <!-- Background Extra Languages -->
                                    <div v-if="selectedBackgroundObj.extra_languages > 0" class="space-y-2">
                                        <p class="text-xs font-bold text-amber-300">
                                            {{ t('wizard.extraLanguagesTitle', { count: selectedBackgroundObj.extra_languages }) }}
                                        </p>
                                        <div class="grid sm:grid-cols-2 gap-2">
                                            <select
                                                v-for="i in selectedBackgroundObj.extra_languages"
                                                :key="'blang-' + i"
                                                v-model="bgExtraLanguages[i - 1]"
                                                class="fantasy-input px-3 py-2 rounded-xl text-xs"
                                            >
                                                <option value="">{{ t('wizard.selectLanguagePlaceholder') }}</option>
                                                <option
                                                    v-for="l in availableLanguageOptions(bgExtraLanguages[i - 1])"
                                                    :key="l.id"
                                                    :value="l.name"
                                                >
                                                    {{ isRtl ? l.name_fa : l.name }}
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <div class="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1 text-xs">
                                        <div class="font-bold text-amber-200">
                                            {{ t('wizard.bgFeatureLabel') }}:
                                            {{ isRtl ? selectedBackgroundObj.feature_name_fa : selectedBackgroundObj.feature_name }}
                                        </div>
                                        <p class="text-[11px] text-slate-300 leading-relaxed">
                                            {{ selectedBackgroundObj.feature_summary_fa }}
                                        </p>
                                        <p class="text-[11px] text-slate-400 pt-1">
                                            <strong class="text-slate-300">{{ t('wizard.bgEquipmentLabel') }}:</strong>
                                            {{ isRtl ? selectedBackgroundObj.equipment_fa : selectedBackgroundObj.equipment }}
                                        </p>
                                    </div>
                                </template>
                            </div>

                            <!-- Optional Roleplay Fields -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
                                <h5 class="text-xs font-bold uppercase tracking-wider text-slate-300">
                                    {{ t('wizard.roleplayOptionalTitle') }}
                                </h5>
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <textarea
                                        v-model="roleplay.personality_traits"
                                        rows="2"
                                        dir="auto"
                                        :placeholder="t('sheet.personalityTraitsTitle')"
                                        class="fantasy-input p-2.5 rounded-xl text-xs"
                                    ></textarea>
                                    <textarea
                                        v-model="roleplay.ideals"
                                        rows="2"
                                        dir="auto"
                                        :placeholder="t('sheet.idealsTitle')"
                                        class="fantasy-input p-2.5 rounded-xl text-xs"
                                    ></textarea>
                                    <textarea
                                        v-model="roleplay.bonds"
                                        rows="2"
                                        dir="auto"
                                        :placeholder="t('sheet.bondsTitle')"
                                        class="fantasy-input p-2.5 rounded-xl text-xs"
                                    ></textarea>
                                    <textarea
                                        v-model="roleplay.flaws"
                                        rows="2"
                                        dir="auto"
                                        :placeholder="t('sheet.flawsTitle')"
                                        class="fantasy-input p-2.5 rounded-xl text-xs"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        <!-- STEP 5: EQUIPMENT & FINAL SUMMARY -->
                        <div v-else class="space-y-4">
                            <h4 class="font-display text-base font-bold text-amber-300">
                                {{ t('wizard.step5Title') }}
                            </h4>

                            <!-- Equipment Package vs Starting Gold -->
                            <div class="grid sm:grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    @click="equipmentMode = 'package'"
                                    class="rounded-2xl p-4 border text-start transition cursor-pointer space-y-1.5"
                                    :class="
                                        equipmentMode === 'package'
                                            ? 'bg-emerald-500/15 border-emerald-400'
                                            : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                                    "
                                >
                                    <div class="text-sm font-bold text-white">
                                        {{ t('wizard.packageOptionTitle') }}
                                    </div>
                                    <p class="text-xs text-slate-300">
                                        {{ t('wizard.packageOptionDesc', { gp: selectedBackgroundObj?.starting_gp || 0 }) }}
                                    </p>
                                </button>

                                <div
                                    @click="equipmentMode = 'gold'"
                                    class="rounded-2xl p-4 border text-start transition cursor-pointer space-y-2"
                                    :class="
                                        equipmentMode === 'gold'
                                            ? 'bg-amber-500/15 border-amber-400'
                                            : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                                    "
                                >
                                    <div class="text-sm font-bold text-white">
                                        {{ t('wizard.goldOptionTitle') }}
                                    </div>
                                    <p class="text-xs text-slate-300">
                                        {{ t('wizard.goldOptionDesc', { dice: selectedClassObj?.starting_gold_dice || '4d4*10' }) }}
                                    </p>
                                    <div v-if="equipmentMode === 'gold'" class="flex items-center gap-2 pt-1">
                                        <button
                                            type="button"
                                            @click.stop="rollStartingGold"
                                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                                        >
                                            <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                                            <span dir="ltr" class="font-mono inline-block">
                                                {{ t('wizard.rollGoldBtn', { dice: selectedClassObj?.starting_gold_dice || '4d4*10' }) }}
                                            </span>
                                        </button>
                                        <span dir="ltr" class="font-mono text-sm font-extrabold text-amber-300 inline-block">
                                            {{ rolledGoldGp ?? 0 }} GP
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div v-if="equipmentMode === 'package' && selectedClassObj" class="rounded-2xl bg-slate-950/75 border border-slate-800 p-3.5 text-xs space-y-1.5">
                                <div>
                                    <strong class="text-amber-300">{{ t('wizard.classGearLabel') }}:</strong>
                                    <span class="text-slate-200 ms-1">{{ selectedClassObj.starting_equipment_fa }}</span>
                                </div>
                                <div v-if="selectedBackgroundObj">
                                    <strong class="text-amber-300">{{ t('wizard.bgEquipmentLabel') }}:</strong>
                                    <span class="text-slate-200 ms-1">
                                        {{ isRtl ? selectedBackgroundObj.equipment_fa : selectedBackgroundObj.equipment }}
                                    </span>
                                </div>
                            </div>

                            <!-- Final Computed Summary Card -->
                            <div class="rounded-2xl bg-slate-900/75 border border-amber-500/35 p-4 space-y-3">
                                <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
                                    <div>
                                        <span class="text-[11px] text-slate-400 block">{{ t('wizard.summaryIdentityLabel') }}</span>
                                        <strong class="font-display text-lg text-amber-300">
                                            {{ heroName || t('sheet.unnamedHero') }}
                                        </strong>
                                        <span class="text-xs text-slate-300 ms-2">
                                            {{ finalRaceDisplay }} · {{ selectedClassObj ? (isRtl ? selectedClassObj.name_fa : selectedClassObj.name) : '' }} {{ startingLevel }}
                                        </span>
                                    </div>
                                    <span v-if="resolvedRace?.hpPerLevelBonus" class="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
                                        {{ t('wizard.hillDwarfHpNote', { bonus: resolvedRace.hpPerLevelBonus * startingLevel }) }}
                                    </span>
                                </div>

                                <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
                                    <div class="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
                                        <span class="block text-[10px] text-slate-400">{{ t('wizard.summaryHpLabel') }}</span>
                                        <strong dir="ltr" class="font-mono text-lg font-extrabold text-emerald-300 inline-block">{{ computedSummary.maxHp }}</strong>
                                    </div>
                                    <div class="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
                                        <span class="block text-[10px] text-slate-400">{{ t('wizard.summaryAcLabel') }}</span>
                                        <strong dir="ltr" class="font-mono text-lg font-extrabold text-amber-300 inline-block">{{ computedSummary.baseAc }}</strong>
                                    </div>
                                    <div class="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
                                        <span class="block text-[10px] text-slate-400">{{ t('wizard.summarySpeedLabel') }}</span>
                                        <strong dir="ltr" class="font-mono text-lg font-extrabold text-white inline-block">{{ computedSummary.speed }} ft</strong>
                                    </div>
                                    <div class="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
                                        <span class="block text-[10px] text-slate-400">{{ t('wizard.summaryPbLabel') }}</span>
                                        <strong dir="ltr" class="font-mono text-lg font-extrabold text-sky-300 inline-block">+{{ computedSummary.profBonus }}</strong>
                                    </div>
                                    <div class="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
                                        <span class="block text-[10px] text-slate-400">{{ t('wizard.summaryHitDiceLabel') }}</span>
                                        <strong dir="ltr" class="font-mono text-lg font-extrabold text-rose-300 inline-block">{{ startingLevel }}d{{ selectedClassObj?.hit_die || 8 }}</strong>
                                    </div>
                                </div>

                                <div class="grid sm:grid-cols-2 gap-3 text-xs">
                                    <div>
                                        <strong class="text-amber-300">{{ t('wizard.summarySavesLabel') }}:</strong>
                                        <span dir="ltr" class="font-mono text-slate-200 ms-1 inline-block">
                                            {{ (selectedClassObj?.saving_throws || []).join(', ') }}
                                        </span>
                                    </div>
                                    <div>
                                        <strong class="text-amber-300">{{ t('wizard.startingGoldLabel') }}:</strong>
                                        <span dir="ltr" class="font-mono text-amber-200 ms-1 inline-block">
                                            {{ computedSummary.startingGp }} GP
                                        </span>
                                    </div>
                                    <div class="sm:col-span-2">
                                        <strong class="text-amber-300">{{ t('wizard.summarySkillsLabel') }}:</strong>
                                        <span class="text-slate-200 ms-1">
                                            {{ allProficientSkillKeys.map((k) => skillLabel(k)).join(' · ') || '—' }}
                                        </span>
                                    </div>
                                    <div v-if="computedSummary.slotPreview.length > 0" class="sm:col-span-2">
                                        <strong class="text-amber-300">{{ t('wizard.summarySlotsLabel') }}:</strong>
                                        <span dir="ltr" class="font-mono text-indigo-300 ms-1 inline-block">
                                            {{ computedSummary.slotPreview.join(' · ') }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Footer -->
                    <div class="px-4 sm:px-6 py-3.5 border-t border-slate-800/90 bg-slate-900/60 flex items-center justify-between gap-2.5 shrink-0">
                        <button
                            type="button"
                            :disabled="step <= 1"
                            @click="step -= 1"
                            class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 transition cursor-pointer disabled:opacity-40"
                        >
                            {{ t('wizard.backBtn') }}
                        </button>

                        <div class="flex items-center gap-2">
                            <button
                                v-if="step < 5"
                                type="button"
                                @click="step += 1"
                                class="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                            >
                                {{ t('wizard.nextBtn') }}
                            </button>

                            <button
                                v-else
                                type="button"
                                :disabled="submitting || !heroName"
                                @click="submitCharacter"
                                class="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45"
                            >
                                {{ submitting ? t('wizard.creatingBtn') : t('wizard.createBtn') }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>

        <FeatsModal
            :open="wizardFeatModalOpen"
            :feat-context="wizardFeatContext"
            :existing-feat-ids="variantHumanFeatPayload ? [variantHumanFeatPayload.feat.id] : []"
            :total-level="startingLevel"
            :stats-locked="false"
            @close="wizardFeatModalOpen = false"
            @select="(payload) => (variantHumanFeatPayload = payload)"
        />
    </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, inject, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';
import AppIcon from './AppIcon.vue';
import FeatsModal from './FeatsModal.vue';
import { applyFeatToSheetData } from '../utils/featEffects';
import { useI18n } from '../composables/useI18n';
import {
    YADOLLAH_RACES,
    DRACONIC_ANCESTRY,
    YADOLLAH_BACKGROUNDS,
    YADOLLAH_LANGUAGES,
    YADOLLAH_ALIGNMENTS,
    STANDARD_ARRAY,
    POINT_BUY_BUDGET,
    POINT_BUY_COSTS,
    ABILITY_KEYS,
    rollAbilityScoreSet,
    evaluatePointBuy,
    resolveRaceSelection,
    applyRacialAbilityBonuses,
} from '../data/yadollahRacesBackgrounds';
import {
    YADOLLAH_CLASSES,
    findClassByIdOrName,
    getProficiencyBonus,
    calculateHitDiceAndHp,
} from '../data/yadollahClasses';
import {
    SKILL_LIST,
    createDefaultSheetData,
    getAbilityModifier,
    formatSignedModifier,
} from '../utils/sheetNormalizer';
import {
    syncSpellSlotsFromClasses,
    inferDefaultCastingAbilityFromClasses,
} from '../utils/spellCalc';
import { formatClassesSummaryString } from '../utils/classUtils';

const { isRtl, t, abilityDisplay, skillLabel, translateApiMessage } = useI18n();
const router = useRouter();
const toast = inject('toast', null);
const currentUser = inject('currentUser', ref(null));

const props = defineProps({
    open: { type: Boolean, default: false },
    campaignId: { type: Number, default: null },
    minLevel: { type: Number, default: 1 },
    maxLevel: { type: Number, default: 20 },
});

const emit = defineEmits(['close', 'created']);

const step = ref(1);
const submitting = ref(false);

const stepTabs = computed(() => [
    { num: 1, label: t('wizard.step1Short') },
    { num: 2, label: t('wizard.step2Short') },
    { num: 3, label: t('wizard.step3Short') },
    { num: 4, label: t('wizard.step4Short') },
    { num: 5, label: t('wizard.step5Short') },
]);

const toSkillKey = (name) =>
    String(name || '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '_');

// Step 1 State
const selectedRaceId = ref('dwarf');
const selectedSubraceId = ref('hill-dwarf');
const customRaceName = ref('');
const selectedDraconicId = ref('gold');
const flexibleChoices = ref([]);
const racialExtraLanguages = ref([]);
const racialExtraSkills = ref([]);
const selectedRacialTool = ref("Smith's Tools");
const wizardFeatModalOpen = ref(false);
const variantHumanFeatPayload = ref(null);

// Step 2 State
const selectedClassId = ref('fighter');
const startingLevel = ref(1);
const selectedSubclassId = ref(null);
const classSkillChoices = ref([]);

// Step 3 State
const abilityMethod = ref('standard');
const standardAssign = reactive({ str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 });
const pointBuyScores = reactive({ str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 });
const rolledSet = ref([]);
const rolledAssign = reactive({ str: 0, dex: 1, con: 2, int: 3, wis: 4, cha: 5 });

// Step 4 State
const heroName = ref('');
const selectedAlignment = ref('Neutral Good');
const selectedBackgroundId = ref('acolyte');
const customBackgroundName = ref('');
const bgSkillReplacements = reactive({});
const bgExtraLanguages = ref([]);
const roleplay = reactive({
    personality_traits: '',
    ideals: '',
    bonds: '',
    flaws: '',
});

// Step 5 State
const equipmentMode = ref('package');
const rolledGoldGp = ref(null);

const resetWizard = () => {
    step.value = 1;
    selectedRaceId.value = 'dwarf';
    selectedSubraceId.value = 'hill-dwarf';
    customRaceName.value = '';
    selectedDraconicId.value = 'gold';
    flexibleChoices.value = [];
    racialExtraLanguages.value = [];
    racialExtraSkills.value = [];
    selectedRacialTool.value = "Smith's Tools";
    variantHumanFeatPayload.value = null;

    selectedClassId.value = 'fighter';
    startingLevel.value = Math.max(1, Math.min(20, Number(props.minLevel) || 1));
    selectedSubclassId.value = null;
    classSkillChoices.value = ['athletics', 'perception'];

    abilityMethod.value = 'standard';
    Object.assign(standardAssign, { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 });
    Object.assign(pointBuyScores, { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 });
    rolledSet.value = [];
    Object.assign(rolledAssign, { str: 0, dex: 1, con: 2, int: 3, wis: 4, cha: 5 });

    heroName.value = '';
    selectedAlignment.value = 'Neutral Good';
    selectedBackgroundId.value = 'acolyte';
    customBackgroundName.value = '';
    Object.keys(bgSkillReplacements).forEach((k) => delete bgSkillReplacements[k]);
    bgExtraLanguages.value = ['', ''];
    Object.assign(roleplay, { personality_traits: '', ideals: '', bonds: '', flaws: '' });

    equipmentMode.value = 'package';
    rolledGoldGp.value = null;
};

watch(
    () => props.open,
    (isOpen) => {
        if (isOpen) resetWizard();
    }
);

const selectedRaceObj = computed(() =>
    selectedRaceId.value === 'custom'
        ? null
        : YADOLLAH_RACES.find((r) => r.id === selectedRaceId.value) || null
);

const resolvedRace = computed(() =>
    selectedRaceId.value === 'custom'
        ? null
        : resolveRaceSelection(selectedRaceId.value, selectedSubraceId.value)
);

const selectRace = (raceId) => {
    selectedRaceId.value = raceId;
    flexibleChoices.value = [];
    racialExtraSkills.value = [];
    const race = YADOLLAH_RACES.find((r) => r.id === raceId);
    selectedSubraceId.value = race?.subraces?.length ? race.subraces[0].id : null;
    const res = resolveRaceSelection(raceId, selectedSubraceId.value);
    racialExtraLanguages.value = Array.from({ length: res?.extraLanguages || 0 }, () => '');
    racialExtraSkills.value = Array.from({ length: res?.extraSkills || 0 }, () => '');
    selectedRacialTool.value = res?.toolChoices?.[0] || '';
};

watch(selectedSubraceId, (nextSub) => {
    flexibleChoices.value = [];
    variantHumanFeatPayload.value = null;
    const res = resolveRaceSelection(selectedRaceId.value, nextSub);
    racialExtraLanguages.value = Array.from({ length: res?.extraLanguages || 0 }, () => '');
    racialExtraSkills.value = Array.from({ length: res?.extraSkills || 0 }, () => '');
});

const racialBonusSummaryText = computed(() => {
    if (!resolvedRace.value) return '—';
    const parts = Object.entries(resolvedRace.value.abilityBonuses || {}).map(
        ([k, v]) => `${k.toUpperCase()} +${v}`
    );
    if (resolvedRace.value.flexibleBonuses) {
        parts.push(
            `+${resolvedRace.value.flexibleBonuses.amount} ×${resolvedRace.value.flexibleBonuses.count}`
        );
    }
    return parts.join(', ') || '—';
});

const toggleFlexibleBonus = (ab) => {
    const flex = resolvedRace.value?.flexibleBonuses;
    if (!flex) return;
    if ((flex.exclude || []).includes(ab)) return;
    if (flexibleChoices.value.includes(ab)) {
        flexibleChoices.value = flexibleChoices.value.filter((x) => x !== ab);
    } else if (flexibleChoices.value.length < flex.count) {
        flexibleChoices.value.push(ab);
    } else {
        flexibleChoices.value = [...flexibleChoices.value.slice(1), ab];
    }
};

const selectedClassObj = computed(() => findClassByIdOrName(selectedClassId.value));

const selectClass = (classId) => {
    selectedClassId.value = classId;
    selectedSubclassId.value = null;
    const cls = findClassByIdOrName(classId);
    if (cls) {
        classSkillChoices.value = cls.skill_choices
            .slice(0, cls.skill_choices_count)
            .map((s) => toSkillKey(s));
    } else {
        classSkillChoices.value = [];
    }
    rolledGoldGp.value = null;
};

const toggleClassSkill = (skillKey) => {
    if (!selectedClassObj.value) return;
    if (classSkillChoices.value.includes(skillKey)) {
        classSkillChoices.value = classSkillChoices.value.filter((s) => s !== skillKey);
    } else if (classSkillChoices.value.length < selectedClassObj.value.skill_choices_count) {
        classSkillChoices.value.push(skillKey);
    } else {
        classSkillChoices.value = [...classSkillChoices.value.slice(1), skillKey];
    }
};

const racialGrantedSkillKeys = computed(() => {
    const fixed = (resolvedRace.value?.skillProficiencies || []).map(toSkillKey);
    const extra = racialExtraSkills.value.filter(Boolean);
    return Array.from(new Set([...fixed, ...extra]));
});

const availableRacialSkillOptions = (currentVal) => {
    const taken = new Set([
        ...(resolvedRace.value?.skillProficiencies || []).map(toSkillKey),
        ...racialExtraSkills.value.filter((v) => v && v !== currentVal),
    ]);
    return SKILL_LIST.filter((s) => !taken.has(s.key));
};

const availableLanguageOptions = (currentVal, category = null) => {
    const taken = new Set([
        ...(resolvedRace.value?.languages || []),
        ...racialExtraLanguages.value.filter((v) => v && v !== currentVal),
        ...bgExtraLanguages.value.filter((v) => v && v !== currentVal),
    ]);
    return YADOLLAH_LANGUAGES.filter(
        (l) => (!category || l.category === category) && !taken.has(l.name)
    );
};

// Step 3 Helpers
const assignStandardValue = (ab, nextVal) => {
    const oldVal = standardAssign[ab];
    const owner = ABILITY_KEYS.find((k) => k !== ab && standardAssign[k] === nextVal);
    if (owner) standardAssign[owner] = oldVal;
    standardAssign[ab] = nextVal;
};

const autoAssignStandard = () => {
    const primaries = (selectedClassObj.value?.primary_abilities || ['STR', 'CON']).map((a) =>
        a.toLowerCase()
    );
    const order = Array.from(new Set([...primaries, 'con', 'dex', 'wis', 'cha', 'str', 'int']));
    order.slice(0, 6).forEach((ab, idx) => {
        standardAssign[ab] = STANDARD_ARRAY[idx];
    });
};

const pointBuyEval = computed(() => evaluatePointBuy(pointBuyScores));

const canIncrementPointBuy = (ab) => {
    const cur = pointBuyScores[ab];
    if (cur >= 15) return false;
    const diff = POINT_BUY_COSTS[cur + 1] - POINT_BUY_COSTS[cur];
    return pointBuyEval.value.remaining >= diff;
};

const adjustPointBuy = (ab, delta) => {
    const cur = pointBuyScores[ab];
    const next = cur + delta;
    if (next < 8 || next > 15) return;
    if (delta > 0 && !canIncrementPointBuy(ab)) return;
    pointBuyScores[ab] = next;
};

const rollSixStats = () => {
    rolledSet.value = rollAbilityScoreSet();
    ABILITY_KEYS.forEach((ab, idx) => {
        rolledAssign[ab] = idx;
    });
};

const assignRolledSlot = (ab, nextSlot) => {
    const oldSlot = rolledAssign[ab];
    const owner = ABILITY_KEYS.find((k) => k !== ab && rolledAssign[k] === nextSlot);
    if (owner) rolledAssign[owner] = oldSlot;
    rolledAssign[ab] = nextSlot;
};

const autoAssignRolled = () => {
    if (rolledSet.value.length < 6) return;
    const sortedIndices = rolledSet.value
        .map((r, i) => ({ total: r.total, i }))
        .sort((a, b) => b.total - a.total)
        .map((x) => x.i);
    const primaries = (selectedClassObj.value?.primary_abilities || ['STR', 'CON']).map((a) =>
        a.toLowerCase()
    );
    const order = Array.from(new Set([...primaries, 'con', 'dex', 'wis', 'cha', 'str', 'int']));
    order.slice(0, 6).forEach((ab, idx) => {
        rolledAssign[ab] = sortedIndices[idx];
    });
};

const baseAbilityScores = computed(() => {
    if (abilityMethod.value === 'pointbuy') {
        return { ...pointBuyScores };
    }
    if (abilityMethod.value === 'roll' && rolledSet.value.length === 6) {
        const out = {};
        for (const ab of ABILITY_KEYS) {
            out[ab] = rolledSet.value[rolledAssign[ab]]?.total ?? 10;
        }
        return out;
    }
    return { ...standardAssign };
});

const racialApplied = computed(() =>
    selectedRaceId.value === 'custom'
        ? {
              finalScores: { ...baseAbilityScores.value },
              bonusBreakdown: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
          }
        : applyRacialAbilityBonuses(
              baseAbilityScores.value,
              selectedRaceId.value,
              selectedSubraceId.value,
              flexibleChoices.value
          )
);

// Step 4 Helpers
const selectedBackgroundObj = computed(() =>
    selectedBackgroundId.value === 'custom'
        ? null
        : YADOLLAH_BACKGROUNDS.find((b) => b.id === selectedBackgroundId.value) || null
);

watch(selectedBackgroundObj, (bg) => {
    Object.keys(bgSkillReplacements).forEach((k) => delete bgSkillReplacements[k]);
    bgExtraLanguages.value = Array.from({ length: bg?.extra_languages || 0 }, () => '');
});

const baseNonBgSkills = computed(() =>
    Array.from(new Set([...racialGrantedSkillKeys.value, ...classSkillChoices.value]))
);

const overlappingBackgroundSkills = computed(() => {
    if (!selectedBackgroundObj.value) return [];
    return selectedBackgroundObj.value.skills
        .map(toSkillKey)
        .filter((sk) => baseNonBgSkills.value.includes(sk));
});

const availableReplacementSkills = (ovKey) => {
    const taken = new Set([
        ...baseNonBgSkills.value,
        ...(selectedBackgroundObj.value?.skills || []).map(toSkillKey),
        ...Object.entries(bgSkillReplacements)
            .filter(([k, v]) => k !== ovKey && v)
            .map(([, v]) => v),
    ]);
    return SKILL_LIST.filter((s) => !taken.has(s.key));
};

const allProficientSkillKeys = computed(() => {
    const bgSkills = (selectedBackgroundObj.value?.skills || []).map((s) => {
        const key = toSkillKey(s);
        return overlappingBackgroundSkills.value.includes(key) && bgSkillReplacements[key]
            ? bgSkillReplacements[key]
            : key;
    });
    return Array.from(new Set([...baseNonBgSkills.value, ...bgSkills])).filter(Boolean);
});

const allLanguages = computed(() =>
    Array.from(
        new Set([
            ...(resolvedRace.value?.languages || []),
            ...racialExtraLanguages.value.filter(Boolean),
            ...bgExtraLanguages.value.filter(Boolean),
        ])
    )
);

// Step 5 Helpers
const rollStartingGold = () => {
    const expr = String(selectedClassObj.value?.starting_gold_dice || '4d4*10');
    const match = expr.match(/^(\d+)d(\d+)(?:\*(\d+))?$/i);
    if (!match) {
        rolledGoldGp.value = 100;
        return;
    }
    const count = parseInt(match[1], 10);
    const sides = parseInt(match[2], 10);
    const mult = match[3] ? parseInt(match[3], 10) : 1;
    let sum = 0;
    for (let i = 0; i < count; i++) {
        sum += Math.floor(Math.random() * sides) + 1;
    }
    rolledGoldGp.value = sum * mult;
};

const finalRaceDisplay = computed(() => {
    if (selectedRaceId.value === 'custom') {
        return customRaceName.value || 'Custom';
    }
    return isRtl.value
        ? resolvedRace.value?.displayName_fa || resolvedRace.value?.displayName || ''
        : resolvedRace.value?.displayName || '';
});

const wizardFeatContext = computed(() => ({
    stats: racialApplied.value.finalScores,
    race: resolvedRace.value?.race?.name || customRaceName.value || '',
    subrace: resolvedRace.value?.subrace?.name || '',
    hasSpellcasting: Boolean(selectedClassObj.value && selectedClassObj.value.spellcasting?.type !== 'none'),
    armorProficiencies: [
        ...(selectedClassObj.value?.armor_proficiencies || []),
        ...(resolvedRace.value?.armorProficiencies || []),
    ],
    hasMartialWeaponProficiency: Boolean(
        selectedClassObj.value?.weapon_proficiencies?.some((w) => /martial/i.test(w))
    ),
}));

const computedSummary = computed(() => {
    const lvl = Math.max(props.minLevel, Math.min(props.maxLevel, Number(startingLevel.value) || 1));
    const scores = racialApplied.value.finalScores;
    const dexMod = getAbilityModifier(scores.dex);
    const conMod = getAbilityModifier(scores.con);
    const wisMod = getAbilityModifier(scores.wis);
    const cls = selectedClassObj.value;

    const hdInfo = cls
        ? calculateHitDiceAndHp([{ classId: cls.id, level: lvl }], scores.con)
        : { averageMaxHp: 10, hitDiceDisplay: `${lvl}d8` };

    const hillBonus = (resolvedRace.value?.hpPerLevelBonus || 0) * lvl;
    const maxHp = Math.max(1, hdInfo.averageMaxHp + hillBonus);

    let unarmoredMode = 'standard';
    let baseAc = 10 + dexMod;
    if (cls?.id === 'barbarian') {
        unarmoredMode = 'barbarian';
        baseAc = 10 + dexMod + conMod;
    } else if (cls?.id === 'monk') {
        unarmoredMode = 'monk';
        baseAc = 10 + dexMod + wisMod;
    }

    const classEntries = cls
        ? [
              {
                  classId: cls.id,
                  level: lvl,
                  subclassId:
                      lvl >= cls.subclass_level && selectedSubclassId.value
                          ? selectedSubclassId.value
                          : null,
              },
          ]
        : [];
    const syncedSlots = syncSpellSlotsFromClasses(classEntries);
    const slotPreview = [];
    for (let s = 1; s <= 9; s++) {
        const cnt = syncedSlots.slots[String(s)]?.max || 0;
        if (cnt > 0) slotPreview.push(`L${s}: ${cnt}`);
    }
    if (syncedSlots.hasPactMagic) {
        slotPreview.push(`Pact L${syncedSlots.pactMagic.slot_level}: ${syncedSlots.pactMagic.max}`);
    }

    const startingGp =
        equipmentMode.value === 'gold'
            ? Number(rolledGoldGp.value ?? 0)
            : Number(selectedBackgroundObj.value?.starting_gp ?? 0);

    return {
        level: lvl,
        maxHp,
        baseAc,
        unarmoredMode,
        speed: resolvedRace.value?.speed ?? 30,
        profBonus: getProficiencyBonus(lvl),
        hitDiceDisplay: hdInfo.hitDiceDisplay,
        classEntries,
        syncedSlots,
        slotPreview,
        startingGp,
    };
});

const submitCharacter = async () => {
    if (submitting.value || !heroName.value) return;
    submitting.value = true;

    try {
        const cls = selectedClassObj.value;
        const summary = computedSummary.value;
        const canonicalRaceName =
            selectedRaceId.value === 'custom'
                ? customRaceName.value || 'Custom'
                : resolvedRace.value?.displayName || 'Human';

        const canonicalBgName =
            selectedBackgroundId.value === 'custom'
                ? customBackgroundName.value
                : selectedBackgroundObj.value?.name || '';

        const baseData = createDefaultSheetData(
            cls ? cls.name : '',
            summary.level,
            currentUser.value?.name || ''
        );

        baseData.classes = summary.classEntries;
        baseData.stats = { ...racialApplied.value.finalScores };
        baseData.ac = summary.baseAc;
        baseData.auto_ac = true;
        baseData.unarmored_mode = summary.unarmoredMode;
        baseData.speed = summary.speed;
        baseData.hp = { max: summary.maxHp, current: summary.maxHp, temp: 0 };
        baseData.hit_dice = { total: summary.hitDiceDisplay, spent: 0 };
        baseData.background = canonicalBgName;
        baseData.alignment = selectedAlignment.value;
        baseData.currency.gp = summary.startingGp;
        baseData.personality_traits = roleplay.personality_traits;
        baseData.ideals = roleplay.ideals;
        baseData.bonds = roleplay.bonds;
        baseData.flaws = roleplay.flaws;

        for (const st of cls?.saving_throws || []) {
            const key = st.toLowerCase();
            if (baseData.saving_throws[key]) {
                baseData.saving_throws[key].proficient = true;
            }
        }

        for (const sk of allProficientSkillKeys.value) {
            if (baseData.skills[sk]) {
                baseData.skills[sk].proficient = true;
            }
        }

        // Proficiencies & Languages text
        const profLines = [];
        if (allLanguages.value.length > 0) {
            profLines.push(`Languages: ${allLanguages.value.join(', ')}`);
        }
        const armors = Array.from(
            new Set([
                ...(cls?.armor_proficiencies || []),
                ...(resolvedRace.value?.armorProficiencies || []),
            ])
        );
        const weapons = Array.from(
            new Set([
                ...(cls?.weapon_proficiencies || []),
                ...(resolvedRace.value?.weaponProficiencies || []),
            ])
        );
        const tools = Array.from(
            new Set([
                ...(cls?.tool_proficiencies || []),
                ...(resolvedRace.value?.toolProficiencies || []),
                ...(selectedRacialTool.value ? [selectedRacialTool.value] : []),
                ...(selectedBackgroundObj.value?.tools || []),
            ])
        );
        if (armors.length) profLines.push(`Armor: ${armors.join(', ')}`);
        if (weapons.length) profLines.push(`Weapons: ${weapons.join(', ')}`);
        if (tools.length) profLines.push(`Tools: ${tools.join(', ')}`);
        baseData.other_proficiencies_languages = profLines.join('\n');

        // Racial + Background + Class Level 1..N Features
        const featureLines = [];
        if (resolvedRace.value?.traits?.length) {
            featureLines.push(
                `[${canonicalRaceName}] ${resolvedRace.value.traits
                    .map((tr) => (isRtl.value ? tr.name_fa : tr.name))
                    .join(' · ')}`
            );
        }
        if (selectedRaceId.value === 'dragonborn') {
            const da = DRACONIC_ANCESTRY.find((d) => d.id === selectedDraconicId.value);
            if (da) {
                featureLines.push(
                    `Draconic Ancestry: ${da.dragon} (${da.damage_type} · ${da.breath_shape}, ${da.save} save)`
                );
            }
        }
        if (selectedBackgroundObj.value) {
            featureLines.push(
                `[${selectedBackgroundObj.value.name}] ${selectedBackgroundObj.value.feature_name}: ${selectedBackgroundObj.value.feature_summary_fa}`
            );
        }
        if (cls) {
            const unlocked = [];
            for (let l = 1; l <= summary.level; l++) {
                const fList = cls.features_by_level?.[l] || [];
                if (fList.length) unlocked.push(`L${l}: ${fList.join(', ')}`);
            }
            if (unlocked.length) featureLines.push(`[${cls.name}] ${unlocked.join(' | ')}`);
        }
        baseData.features_traits = featureLines.join('\n');
        baseData.notes = baseData.features_traits;

        // Equipment Notes
        if (equipmentMode.value === 'package') {
            const gearLines = [];
            if (cls?.starting_equipment_fa) gearLines.push(cls.starting_equipment_fa);
            if (selectedBackgroundObj.value) {
                gearLines.push(
                    isRtl.value
                        ? selectedBackgroundObj.value.equipment_fa
                        : selectedBackgroundObj.value.equipment
                );
            }
            baseData.equipment_notes = gearLines.join('\n');
            baseData.inventory = baseData.equipment_notes;
        }

        // Synced Spellbook
        baseData.spellbook.spellcasting_class = formatClassesSummaryString(summary.classEntries);
        baseData.spellbook.casting_ability = inferDefaultCastingAbilityFromClasses(
            summary.classEntries,
            cls?.name || ''
        );
        baseData.spellbook.slots = summary.syncedSlots.slots;
        baseData.spellbook.pact_magic = summary.syncedSlots.pactMagic;

        if (resolvedRace.value?.grantsFeat && variantHumanFeatPayload.value) {
            applyFeatToSheetData(baseData, {
                ...variantHumanFeatPayload.value,
                totalLevel: summary.level,
                statsLocked: false,
            });
        }

        const payload = {
            name: heroName.value,
            race: canonicalRaceName,
            class: formatClassesSummaryString(summary.classEntries),
            level: summary.level,
            campaign_id: props.campaignId || null,
            data: baseData,
        };

        const { data } = await api.post('/sheets', payload);
        toast?.success(t('wizard.createdToast', { name: data.name }));
        emit('created', data);
        emit('close');
        router.push({ name: 'sheet-detail', params: { id: data.id } });
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'wizard.createError'));
    } finally {
        submitting.value = false;
    }
};

const onKeyDown = (e) => {
    if (props.open && e.key === 'Escape') {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', onKeyDown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown));
</script>
