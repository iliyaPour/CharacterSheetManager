<template>
    <!-- Loading Skeleton -->
    <div v-if="loading" class="space-y-6">
        <div class="fantasy-card rounded-3xl p-6 h-48 animate-pulse"></div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div v-for="n in 6" :key="n" class="fantasy-card rounded-2xl p-4 h-32 animate-pulse"></div>
        </div>
        <div class="fantasy-card rounded-2xl p-6 h-40 animate-pulse"></div>
    </div>

    <!-- Load Error State -->
    <div
        v-else-if="loadError"
        class="fantasy-card max-w-lg mx-auto mt-10 rounded-2xl p-8 border-rose-500/35 text-center space-y-4"
    >
        <div class="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center mx-auto">
            <AppIcon name="alert" icon-class="w-6 h-6" />
        </div>
        <div class="space-y-1">
            <h2 class="font-display text-xl font-bold text-white">{{ t('sheet.unavailableTitle') }}</h2>
            <p class="text-sm text-rose-300">{{ loadError }}</p>
        </div>
        <div class="flex items-center justify-center gap-3">
            <button
                type="button"
                @click="$router.back()"
                class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white transition cursor-pointer"
            >
                {{ t('common.goBack') }}
            </button>
            <router-link
                to="/"
                class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-sm font-bold text-slate-950 transition"
            >
                {{ t('sheet.dashboardBtn') }}
            </router-link>
        </div>
    </div>

    <!-- Interactive Character Sheet -->
    <form v-else @submit.prevent="saveSheet" class="space-y-5 sm:space-y-6 pb-20">
        <!-- Live Combat Turn Queue Strip -->
        <CombatQueueStrip
            v-if="!isCreate && sheetCombatEnabled"
            :campaign-id="form.campaign_id"
            :combat-enabled="sheetCombatEnabled"
            :is-dm="isCampaignDm"
            :refresh-nonce="combatStripRefreshNonce"
            @combat-state-change="onSheetCombatChange"
            @hp-updated="init"
        />

        <!-- Active Player Combat Turn Panel -->
        <section
            v-if="isMyCombatTurn"
            class="rounded-2xl border border-amber-500/50 bg-gradient-to-br from-amber-500/15 via-slate-900/95 to-emerald-500/10 p-4 sm:p-5 shadow-xl space-y-3.5 text-start"
        >
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">
                            <AppIcon name="sword" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('combat.yourTurnTitle') }}</span>
                        </span>
                        <span
                            v-if="hasPrimaryActionDrafted"
                            class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/50 text-sky-200 text-[11px] font-semibold"
                        >
                            <AppIcon name="sparkles" icon-class="w-3.5 h-3.5 text-sky-300" />
                            <span>{{ t('combat.bonusReactionBadge') }}</span>
                        </span>
                    </div>
                    <p class="text-xs text-slate-300">
                        {{ hasPrimaryActionDrafted ? t('combat.actionLockedHint') : t('combat.yourTurnSubtitle') }}
                    </p>
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <label class="text-xs font-semibold text-slate-300">
                        {{ t('combat.targetEnemyLabel') }}:
                    </label>
                    <select
                        v-model="combatTargetId"
                        class="fantasy-input min-h-[40px] px-3 py-1.5 rounded-xl text-xs min-w-[180px]"
                    >
                        <option :value="null">{{ t('combat.noEnemyOption') }}</option>
                        <option
                            v-for="foe in enemyTargets"
                            :key="foe.id"
                            :value="foe.id"
                        >
                            {{ foe.name_fa ? localizeItemName(foe) : foe.name }}
                            <template v-if="foe.hp_current !== null && foe.hp_max !== null">
                                (HP {{ foe.hp_current }}/{{ foe.hp_max }})
                            </template>
                        </option>
                    </select>
                </div>
            </div>

            <!-- Pending Action Draft Preview Box -->
            <div
                v-if="activeCombat?.pending_action"
                class="rounded-xl border border-amber-500/35 bg-slate-950/85 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
                <div class="flex flex-wrap items-center gap-2 text-xs">
                    <span class="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                        {{ t('combat.pendingBannerPrefix') }}:
                    </span>
                    <span class="font-bold text-white">
                        {{ activeCombat.pending_action.action_name }}
                    </span>
                    <span v-if="activeCombat.pending_action.target_name" class="text-slate-300">
                        {{ t('combat.pendingTargetOn', { target: activeCombat.pending_action.target_name }) }}
                    </span>
                    <span
                        v-if="activeCombat.pending_action.attack_total !== null && activeCombat.pending_action.attack_total !== undefined"
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 font-mono font-bold text-amber-300 tabular-nums inline-block"
                    >
                        {{ t('combat.pendingHit', { total: activeCombat.pending_action.attack_total }) }}
                    </span>
                    <span
                        v-if="(activeCombat.pending_action.damage_total ?? 0) > 0"
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md border font-mono font-bold tabular-nums inline-block"
                        :class="
                            activeCombat.pending_action.roll_type === 'heal'
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                        "
                    >
                        {{
                            activeCombat.pending_action.roll_type === 'heal'
                                ? t('combat.pendingHeal', { total: activeCombat.pending_action.damage_total })
                                : t('combat.pendingDamage', { total: activeCombat.pending_action.damage_total })
                        }}
                    </span>
                    <span
                        v-if="activeCombat.pending_action.status === 'reroll_requested'"
                        class="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/60 text-amber-200 font-bold text-[11px] animate-pulse"
                    >
                        {{ t('combat.rerollRequestedBadge') }}
                    </span>
                    <span
                        v-else-if="activeCombat.reroll_allowed"
                        class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/60 text-emerald-200 font-bold text-[11px]"
                    >
                        {{ t('combat.rerollApprovedBadge') }}
                    </span>
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                        v-if="activeCombat.pending_action.status !== 'reroll_requested' && !activeCombat.reroll_allowed"
                        type="button"
                        :disabled="submittingTurn"
                        @click="requestCombatReroll"
                        class="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-200 font-bold text-xs transition cursor-pointer disabled:opacity-45"
                    >
                        <AppIcon name="refresh" icon-class="w-3.5 h-3.5" />
                        <span>{{ t('combat.requestRerollBtn') }}</span>
                    </button>
                </div>
            </div>

            <!-- Turn Completion Controls -->
            <div class="flex flex-wrap items-center justify-end gap-2.5">
                <button
                    type="button"
                    :disabled="submittingTurn"
                    @click="skipCombatTurn"
                    class="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs transition cursor-pointer disabled:opacity-45"
                >
                    <AppIcon name="arrow-right" icon-class="w-4 h-4 rtl:rotate-180" />
                    <span>{{ t('combat.skipTurnBtn') }}</span>
                </button>

                <button
                    type="button"
                    :disabled="submittingTurn || !activeCombat?.pending_action"
                    @click="endCombatTurn"
                    class="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                    <AppIcon name="check" icon-class="w-4 h-4" />
                    <span>{{ t('combat.endTurnBtn') }}</span>
                </button>
            </div>
        </section>

        <!-- Read-Only Spectator Banner -->
        <div
            v-if="!canEdit"
            class="rounded-2xl p-3.5 sm:p-4 bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-amber-500/10 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_10px_30px_-15px_rgba(245,158,11,0.35)]"
            role="status"
        >
            <div class="flex items-start sm:items-center gap-3 text-start">
                <span class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center shrink-0">
                    <AppIcon name="lock" icon-class="w-4 h-4" />
                </span>
                <div>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-[11px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                            {{ t('sheet.spectatorBadge') }}
                        </span>
                        <span class="text-xs font-semibold text-amber-200 uppercase tracking-wider">
                            {{ t('sheet.readOnlyBadge') }}
                        </span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-200 mt-1">
                        {{ t('sheet.spectatorMessage', { name: ownerName }) }}
                    </p>
                </div>
            </div>

            <button
                type="button"
                @click="$router.back()"
                class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 text-xs font-semibold text-amber-200 transition cursor-pointer shrink-0"
            >
                <AppIcon name="arrow-left" icon-class="w-3.5 h-3.5" />
                <span>{{ t('common.goBack') }}</span>
            </button>
        </div>

        <!-- Top Identity Header -->
        <section class="fantasy-card rounded-3xl p-4 sm:p-6 lg:p-7 space-y-5 relative overflow-hidden">
            <div
                class="pointer-events-none absolute -top-24 -end-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl"
                aria-hidden="true"
            ></div>

            <!-- Title & Save Bar -->
            <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                <div class="space-y-2 text-start min-w-0">
                    <div class="flex flex-wrap items-center gap-2 text-xs">
                        <router-link
                            :to="form.campaign_id ? { name: 'campaign', params: { id: form.campaign_id } } : { name: 'dashboard' }"
                            class="inline-flex items-center gap-1 text-slate-400 hover:text-amber-300 transition"
                        >
                            <AppIcon name="arrow-left" icon-class="w-3.5 h-3.5" />
                            <span>{{ form.campaign_id ? t('sheet.backToCampaign') : t('common.backToHall') }}</span>
                        </router-link>

                        <span v-if="!isCreate" class="text-slate-700">•</span>
                        <span v-if="!isCreate" class="text-slate-400">
                            {{ t('sheet.ownerLabel') }}
                            <strong class="text-slate-200 font-medium">{{ ownerName }}</strong>
                        </span>
                        <span v-if="!canEdit && campaignTitle" class="text-slate-700">•</span>
                        <span
                            v-if="!canEdit && campaignTitle"
                            class="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-medium"
                        >
                            {{ campaignTitle }}
                        </span>
                    </div>

                    <h1 class="font-display text-2xl sm:text-3xl font-bold text-amber-300 leading-tight break-words">
                        {{ form.name?.trim() || (isCreate ? t('sheet.newSheetTitle') : t('sheet.unnamedHero')) }}
                    </h1>

                    <div class="flex flex-wrap items-center gap-2 pt-0.5">
                        <span class="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300">
                            <span>{{ localizeRace(form.race) }}</span>
                            <span class="text-slate-600">•</span>
                            <span class="text-amber-200">{{ localizeClass(form.class) }}</span>
                            <span class="text-slate-600">•</span>
                            <span class="font-mono text-amber-400 tabular-nums">
                                {{ t('sheet.lvlInline', { level: form.level || 1 }) }}
                            </span>
                        </span>

                        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300">
                            <span>{{ t('sheet.proficiencyBadge') }}</span>
                            <span dir="ltr" class="inline-block tabular-nums">+{{ profBonus }}</span>
                        </span>

                        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300">
                            <AppIcon name="eye" icon-class="w-3.5 h-3.5 text-slate-400" />
                            <span>{{ t('sheet.passivePerBadge') }}</span>
                            <span dir="ltr" class="inline-block tabular-nums text-amber-300">{{ passivePerception }}</span>
                        </span>
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full lg:w-auto shrink-0">
                    <button
                        v-if="form.campaign_id"
                        type="button"
                        @click="toggleRollFeed"
                        class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer"
                        :class="
                            rollFeedOpen
                                ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-300'
                                : 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-emerald-300'
                        "
                    >
                        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                        <span>{{ t('rollFeed.drawerBtn') }}</span>
                    </button>

                    <button
                        type="button"
                        @click="toggleDiceTray"
                        class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-amber-300 transition cursor-pointer"
                    >
                        <AppIcon name="d20" icon-class="w-4 h-4" />
                        <span>{{ diceOpen ? t('sheet.hideDiceTray') : t('sheet.showDiceRoller') }}</span>
                    </button>

                    <template v-if="canEdit">
                        <span
                            v-if="savedMessage"
                            class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25"
                        >
                            <AppIcon name="check" icon-class="w-3.5 h-3.5" />
                            <span>{{ savedMessage }}</span>
                        </span>

                        <button
                            type="submit"
                            :disabled="saving"
                            class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm shadow-[0_8px_24px_-8px_rgba(245,158,11,0.65)] transition disabled:opacity-50 cursor-pointer"
                        >
                            <AppIcon name="save" icon-class="w-4 h-4" />
                            <span>
                                {{
                                    saving
                                        ? t('sheet.savingBtn')
                                        : isCreate
                                          ? t('sheet.createCharacterBtn')
                                          : t('sheet.saveChangesBtn')
                                }}
                            </span>
                        </button>
                    </template>
                </div>
            </div>

            <!-- Identity Fields Grid -->
            <div class="relative z-10 grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-3.5 text-start">
                <div class="sm:col-span-6 lg:col-span-6">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        {{ t('sheet.fieldName') }}
                    </label>
                    <input
                        v-model="form.name"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        required
                        :placeholder="t('sheet.fieldNamePlaceholder')"
                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-medium"
                    />
                </div>

                <!-- Race Selector with Custom Text Support -->
                <div class="sm:col-span-3 lg:col-span-3">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        {{ t('sheet.fieldRace') }}
                    </label>

                    <div v-if="!customRaceMode">
                        <select
                            v-model="selectedRaceOption"
                            :disabled="!canEdit"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                        >
                            <option value="">{{ t('sheet.fieldRaceSelectPlaceholder') }}</option>
                            <option v-for="opt in raceOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                            <option v-if="canEdit" value="__custom__">{{ t('sheet.customOption') }}</option>
                        </select>
                    </div>

                    <div v-else class="flex items-center gap-1.5">
                        <input
                            v-model="form.race"
                            :disabled="!canEdit"
                            type="text"
                            dir="auto"
                            :placeholder="t('sheet.fieldRaceCustomPlaceholder')"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                        />
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="exitCustomRace"
                            class="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-amber-300 transition cursor-pointer shrink-0"
                            :title="t('sheet.backToListTitle')"
                        >
                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <!-- Class Selector with Custom Text Support -->
                <div class="sm:col-span-3 lg:col-span-3">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        {{ t('sheet.fieldClass') }}
                    </label>

                    <div v-if="!customClassMode">
                        <select
                            v-model="selectedClassOption"
                            :disabled="!canEdit"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                        >
                            <option value="">{{ t('sheet.fieldClassSelectPlaceholder') }}</option>
                            <option v-for="opt in classOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                            <option v-if="canEdit" value="__custom__">{{ t('sheet.customOption') }}</option>
                        </select>
                    </div>

                    <div v-else class="flex items-center gap-1.5">
                        <input
                            v-model="form.class"
                            :disabled="!canEdit"
                            type="text"
                            dir="auto"
                            :placeholder="t('sheet.fieldClassCustomPlaceholder')"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                        />
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="exitCustomClass"
                            class="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-amber-300 transition cursor-pointer shrink-0"
                            :title="t('sheet.backToListTitle')"
                        >
                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <div :class="canEdit ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-6 lg:col-span-12'">
                    <div class="flex items-center justify-between gap-1 mb-1.5">
                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            {{ t('sheet.fieldLevel') }}
                        </label>
                        <span
                            v-if="statsLocked"
                            class="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300 shrink-0"
                            :title="t('sheet.statsLockedHint')"
                        >
                            <AppIcon name="lock" icon-class="w-2.5 h-2.5" />
                            <span>{{ t('sheet.statsLockedBadge') }}</span>
                        </span>
                        <span
                            v-else-if="showLevelRangeHint"
                            dir="ltr"
                            class="text-[10px] font-mono font-semibold text-sky-300/90 tabular-nums shrink-0"
                        >
                            {{ activeCampaignMeta.min_level }}–{{ activeCampaignMeta.max_level }}
                        </span>
                    </div>
                    <input
                        v-model.number="form.level"
                        :disabled="!canEdit || statsLocked"
                        type="number"
                        dir="ltr"
                        :min="levelInputBounds.min"
                        :max="levelInputBounds.max"
                        class="fantasy-input w-full px-2.5 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center disabled:opacity-70"
                    />
                </div>

                <div v-if="canEdit" class="sm:col-span-4 lg:col-span-10">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        {{ t('sheet.fieldCampaign') }}
                    </label>
                    <select
                        v-model="form.campaign_id"
                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                    >
                        <option :value="null">{{ t('sheet.noCampaignOption') }}</option>
                        <option v-for="camp in availableCampaigns" :key="camp.id" :value="camp.id">
                            {{ camp.name }} ({{ camp.role === 'DM' ? t('dashboard.dmBadge') : t('dashboard.playerBadge') }})
                        </option>
                    </select>
                </div>
            </div>
        </section>

        <!-- Ability Scores Bar (6 D&D Stat Medallions) -->
        <section :aria-label="t('sheet.abilityScoresTitle')">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
                <div class="flex flex-wrap items-center gap-2">
                    <h2 class="text-xs font-bold uppercase tracking-widest text-slate-400">
                        {{ t('sheet.abilityScoresTitle') }}
                    </h2>
                    <span
                        v-if="statsLocked"
                        class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300"
                    >
                        <AppIcon name="lock" icon-class="w-3 h-3 shrink-0" />
                        <span>{{ t('sheet.statsLockedBadge') }}</span>
                    </span>
                </div>
                <span class="text-[11px] text-slate-500">
                    <template v-if="statsLocked">
                        <span class="text-amber-300/85">{{ t('sheet.statsLockedHint') }}</span>
                    </template>
                    <template v-else>
                        {{ t('sheet.abilityHintPrefix') }}
                        <span dir="ltr" class="font-mono text-amber-400 inline-block tabular-nums">1d20 + mod</span>
                    </template>
                </span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
                <div
                    v-for="stat in abilityKeys"
                    :key="stat.key"
                    class="fantasy-card rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-between gap-2 sm:gap-2.5 border border-slate-800/90 hover:border-amber-500/40 transition group"
                >
                    <div class="text-center">
                        <span class="block text-xs font-extrabold tracking-widest text-amber-400">
                            {{ isRtl ? `${abilityLabel(stat.key)} (${stat.short})` : stat.short }}
                        </span>
                        <span v-if="!isRtl" class="block text-[11px] text-slate-400">
                            {{ abilityLabel(stat.key) }}
                        </span>
                    </div>

                    <button
                        type="button"
                        @click="rollCheck({ kind: 'ability', key: stat.key }, getMod(form.data.stats[stat.key]))"
                        class="w-full py-2 px-3 rounded-xl bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/60 transition cursor-pointer flex flex-col items-center group/roll"
                        :title="t('sheet.rollAbilityTitle', { label: abilityLabel(stat.key), mod: formatMod(getMod(form.data.stats[stat.key])) })"
                    >
                        <span
                            dir="ltr"
                            class="font-mono text-2xl sm:text-3xl font-extrabold tabular-nums inline-block text-white group-hover/roll:text-amber-300 transition leading-none"
                        >
                            {{ formatMod(getMod(form.data.stats[stat.key])) }}
                        </span>
                        <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 group-hover/roll:text-amber-300 transition">
                            <AppIcon name="d20" icon-class="w-3 h-3" />
                            <span>{{ t('sheet.rollTag') }}</span>
                        </span>
                    </button>

                    <div class="flex items-center gap-1.5">
                        <AppIcon
                            v-if="statsLocked"
                            name="lock"
                            icon-class="w-3 h-3 text-amber-400/85 shrink-0"
                        />
                        <span class="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                            {{ t('sheet.scoreTag') }}
                        </span>
                        <input
                            v-model.number="form.data.stats[stat.key]"
                            :disabled="!canEdit || statsLocked"
                            type="number"
                            dir="ltr"
                            min="1"
                            max="30"
                            class="fantasy-input w-14 text-center py-1 rounded-full text-xs font-mono font-bold tabular-nums disabled:opacity-70"
                        />
                    </div>
                </div>
            </div>
        </section>

        <!-- Combat & Vitals Strip -->
        <section class="grid grid-cols-1 xl:grid-cols-12 gap-4" :aria-label="t('sheet.combatVitalsLabel')">
            <!-- AC Shield, Initiative & Speed -->
            <div class="xl:col-span-5 fantasy-card rounded-2xl p-3 sm:p-5 grid grid-cols-3 gap-2 sm:gap-3 items-stretch">
                <!-- Shield-Shaped Armor Class -->
                <div class="relative rounded-2xl bg-slate-950/85 border border-sky-500/25 p-2 sm:p-3 flex flex-col items-center justify-center text-center overflow-hidden min-h-[96px]">
                    <svg
                        class="w-12 h-14 sm:w-16 sm:h-18 text-sky-500/15 pointer-events-none"
                        viewBox="0 0 64 72"
                        fill="currentColor"
                        stroke="currentColor"
                        stroke-width="2"
                        aria-hidden="true"
                    >
                        <path
                            d="M32 3L8 12.5V31c0 16.5 10.2 29.8 24 37 13.8-7.2 24-20.5 24-37V12.5L32 3Z"
                            fill-opacity="0.35"
                            stroke="#38bdf8"
                            stroke-opacity="0.55"
                        />
                    </svg>
                    <div class="absolute inset-0 flex flex-col items-center justify-center p-1.5 sm:p-2">
                        <span class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-sky-300/85 mt-0.5 leading-tight">
                            {{ t('sheet.acLabel') }}
                        </span>
                        <input
                            v-model.number="form.data.ac"
                            :disabled="!canEdit"
                            type="number"
                            dir="ltr"
                            min="0"
                            max="50"
                            class="w-12 sm:w-14 text-center bg-transparent font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-sky-300 focus:outline-none focus:ring-1 focus:ring-sky-400/50 rounded-lg"
                            :aria-label="t('sheet.acAria')"
                        />
                    </div>
                </div>

                <!-- Clickable Initiative Badge -->
                <button
                    type="button"
                    @click="rollCheck({ kind: 'initiative' }, getMod(form.data.stats.dex))"
                    class="rounded-2xl bg-slate-950/85 hover:bg-amber-500/10 border border-slate-800 hover:border-amber-500/50 p-2 sm:p-3 flex flex-col items-center justify-center text-center transition cursor-pointer group min-h-[96px]"
                    :title="t('sheet.initTitle')"
                >
                    <span class="inline-flex items-center justify-center gap-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-amber-300 leading-tight">
                        <AppIcon name="zap" icon-class="w-3 h-3 text-amber-400 shrink-0" />
                        <span>{{ t('sheet.initLabel') }}</span>
                    </span>
                    <span
                        dir="ltr"
                        class="font-mono text-xl sm:text-2xl font-extrabold tabular-nums inline-block text-amber-300 mt-1 leading-none"
                    >
                        {{ formatMod(getMod(form.data.stats.dex)) }}
                    </span>
                    <span class="text-[9px] sm:text-[10px] text-slate-500 group-hover:text-amber-200/80 mt-1.5 inline-flex items-center gap-1">
                        <AppIcon name="d20" icon-class="w-3 h-3" />
                        <span>{{ t('sheet.rollTag') }}</span>
                    </span>
                </button>

                <!-- Speed Box -->
                <div class="rounded-2xl bg-slate-950/85 border border-slate-800 p-2 sm:p-3 flex flex-col items-center justify-center text-center min-h-[96px]">
                    <span class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400 leading-tight">
                        {{ t('sheet.speedLabel') }}
                    </span>
                    <div class="flex items-baseline justify-center gap-0.5 mt-1">
                        <input
                            v-model.number="form.data.speed"
                            :disabled="!canEdit"
                            type="number"
                            dir="ltr"
                            min="0"
                            step="5"
                            class="w-12 text-center bg-transparent font-mono text-xl sm:text-2xl font-extrabold tabular-nums text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400/50 rounded-lg"
                            :aria-label="t('sheet.speedAria')"
                        />
                    </div>
                    <span class="text-[9px] sm:text-[10px] font-mono text-slate-500 mt-1 leading-tight">{{ t('sheet.speedUnit') }}</span>
                </div>
            </div>

            <!-- Interactive Hit Points Console -->
            <div class="xl:col-span-7 fantasy-card rounded-2xl p-4 sm:p-5 border-rose-500/20 flex flex-col justify-between gap-3.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center">
                            <AppIcon name="heart" icon-class="w-4 h-4" />
                        </span>
                        <span class="text-xs font-bold uppercase tracking-widest text-rose-300">
                            {{ t('sheet.hitPointsLabel') }}
                        </span>
                        <span
                            class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                            :class="hpStatusBadge.class"
                        >
                            {{ hpStatusBadge.label }}
                        </span>
                    </div>

                    <div class="flex flex-wrap items-center gap-2">
                        <span dir="ltr" class="text-xs font-mono tabular-nums text-slate-400 inline-block">
                            {{ hpPercentage }}%
                        </span>
                        <template v-if="canEdit">
                            <button
                                type="button"
                                @click="shortRestOpen = true"
                                class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-300 transition cursor-pointer"
                                :title="t('rest.shortRestTitle')"
                            >
                                <AppIcon name="d20" icon-class="w-3 h-3" />
                                <span>{{ t('rest.shortRestBtn') }}</span>
                            </button>
                            <button
                                type="button"
                                @click="longRest"
                                class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 transition cursor-pointer"
                                :title="t('rest.longRestTitle')"
                            >
                                <AppIcon name="refresh" icon-class="w-3 h-3" />
                                <span>{{ t('rest.longRestBtn') }}</span>
                            </button>
                        </template>
                    </div>
                </div>

                <!-- Visual HP Bar -->
                <HpBar
                    :current="form.data.hp.current"
                    :max="form.data.hp.max"
                />

                <!-- Quick & Custom Damage/Heal Controls -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <!-- -1 / Current / Max / +1 -->
                    <div class="flex items-center justify-center sm:justify-start gap-2">
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="adjustHp(-1)"
                            class="w-9 h-9 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/35 text-rose-300 font-bold flex items-center justify-center transition cursor-pointer"
                            :title="t('sheet.decreaseHpTitle')"
                        >
                            <AppIcon name="minus" icon-class="w-4 h-4" />
                        </button>

                        <div
                            dir="ltr"
                            class="flex items-center gap-1.5 bg-slate-950/90 border border-slate-800 rounded-xl px-2.5 py-1"
                        >
                            <input
                                v-model.number="form.data.hp.current"
                                :disabled="!canEdit"
                                type="number"
                                min="0"
                                class="w-14 text-center bg-transparent font-mono text-lg font-extrabold tabular-nums text-white focus:outline-none"
                                :aria-label="t('sheet.currentHpAria')"
                            />
                            <span class="text-slate-600 font-mono text-base">/</span>
                            <input
                                v-model.number="form.data.hp.max"
                                :disabled="!canEdit"
                                type="number"
                                min="1"
                                class="w-14 text-center bg-transparent font-mono text-lg font-bold tabular-nums text-slate-300 focus:outline-none"
                                :aria-label="t('sheet.maxHpAria')"
                            />
                        </div>

                        <button
                            v-if="canEdit"
                            type="button"
                            @click="adjustHp(1)"
                            class="w-9 h-9 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/35 text-emerald-300 font-bold flex items-center justify-center transition cursor-pointer"
                            :title="t('sheet.increaseHpTitle')"
                        >
                            <AppIcon name="plus" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Custom Damage / Heal Input -->
                    <div v-if="canEdit" class="w-full sm:w-auto flex items-center gap-1.5 bg-slate-950/90 border border-slate-800 rounded-xl p-1">
                        <button
                            type="button"
                            @click="applyHpDelta('damage')"
                            class="flex-1 sm:flex-initial px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 text-xs font-bold transition cursor-pointer"
                        >
                            {{ t('sheet.damageBtn') }}
                        </button>
                        <input
                            v-model.number="hpDelta"
                            type="number"
                            dir="ltr"
                            min="1"
                            max="999"
                            class="w-14 text-center bg-slate-900 border border-slate-800 rounded-lg py-1 font-mono text-xs font-bold tabular-nums text-white focus:outline-none focus:border-amber-500"
                            :aria-label="t('sheet.hpDeltaAria')"
                        />
                        <button
                            type="button"
                            @click="applyHpDelta('heal')"
                            class="flex-1 sm:flex-initial px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 text-xs font-bold transition cursor-pointer"
                        >
                            {{ t('sheet.healBtn') }}
                        </button>
                    </div>
                </div>

                <!-- Automatic Death Saving Throws HUD (when HP <= 0) -->
                <div
                    v-if="(Number(form.data.hp.current) || 0) <= 0"
                    class="mt-1 pt-3 border-t border-rose-500/30 space-y-2.5 text-start"
                >
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="w-6 h-6 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300 flex items-center justify-center shrink-0">
                                <AppIcon name="alert" icon-class="w-3.5 h-3.5" />
                            </span>
                            <span class="text-xs font-bold uppercase tracking-wider text-rose-300">
                                {{ t('deathSaves.title') }}
                            </span>
                            <span
                                v-if="form.data.death_saves.successes >= 3"
                                class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300"
                            >
                                {{ t('deathSaves.stabilizedBadge') }}
                            </span>
                            <span
                                v-else-if="form.data.death_saves.failures >= 3"
                                class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-rose-500/25 border border-rose-500/50 text-rose-200"
                            >
                                {{ t('deathSaves.deadBadge') }}
                            </span>
                        </div>

                        <button
                            type="button"
                            @click="rollDeathSave"
                            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500 border border-rose-500/40 text-rose-200 hover:text-white text-xs font-bold transition cursor-pointer"
                        >
                            <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('deathSaves.rollBtn') }}</span>
                        </button>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-950/80 border border-slate-800/80 px-3.5 py-2.5">
                        <!-- Successes -->
                        <div class="flex items-center gap-2">
                            <span class="text-[11px] font-semibold text-emerald-300">
                                {{ t('deathSaves.successesLabel') }}
                            </span>
                            <div dir="ltr" class="flex items-center gap-1.5">
                                <button
                                    v-for="idx in 3"
                                    :key="'ds-s-' + idx"
                                    type="button"
                                    :disabled="!canEdit"
                                    @click="toggleDeathSavePip('successes', idx)"
                                    class="w-5 h-5 rounded-full border transition cursor-pointer disabled:cursor-default"
                                    :class="
                                        idx <= form.data.death_saves.successes
                                            ? 'bg-emerald-400 border-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.65)]'
                                            : 'bg-slate-900 border-slate-700 hover:border-emerald-500/50'
                                    "
                                    :aria-label="`${t('deathSaves.successesLabel')} ${idx}`"
                                ></button>
                            </div>
                        </div>

                        <!-- Failures -->
                        <div class="flex items-center gap-2">
                            <span class="text-[11px] font-semibold text-rose-300">
                                {{ t('deathSaves.failuresLabel') }}
                            </span>
                            <div dir="ltr" class="flex items-center gap-1.5">
                                <button
                                    v-for="idx in 3"
                                    :key="'ds-f-' + idx"
                                    type="button"
                                    :disabled="!canEdit"
                                    @click="toggleDeathSavePip('failures', idx)"
                                    class="w-5 h-5 rounded-full border transition cursor-pointer disabled:cursor-default"
                                    :class="
                                        idx <= form.data.death_saves.failures
                                            ? 'bg-rose-500 border-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.65)]'
                                            : 'bg-slate-900 border-slate-700 hover:border-rose-500/50'
                                    "
                                    :aria-label="`${t('deathSaves.failuresLabel')} ${idx}`"
                                ></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Tabbed Lower Workspace -->
        <section class="fantasy-card rounded-3xl overflow-hidden border border-slate-800/90">
            <!-- Tab Bar -->
            <div
                class="grid grid-cols-2 sm:flex sm:overflow-x-auto no-scrollbar border-b border-slate-800/90 bg-slate-950/60 p-2 sm:px-5 sm:pb-0 sm:pt-3 gap-1.5"
                role="tablist"
            >
                <button
                    v-for="tab in workspaceTabs"
                    :key="tab.key"
                    type="button"
                    role="tab"
                    :aria-selected="activeTab === tab.key"
                    @click="activeTab = tab.key"
                    class="inline-flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 lg:gap-2 px-2 sm:px-2.5 lg:px-4 py-2 lg:py-2.5 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-[11px] sm:text-xs lg:text-sm font-semibold border sm:border-0 sm:border-b-2 transition cursor-pointer min-w-0 sm:shrink-0"
                    :class="
                        activeTab === tab.key
                            ? 'bg-slate-900/90 border-amber-500/40 sm:border-amber-400 text-amber-300'
                            : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    "
                >
                    <AppIcon :name="tab.icon" icon-class="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0" />
                    <span class="leading-tight text-center sm:text-start sm:whitespace-nowrap">{{ tab.label }}</span>
                    <span
                        v-if="tab.badge"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold tabular-nums px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-300 inline-block shrink-0"
                    >
                        {{ tab.badge }}
                    </span>
                </button>
            </div>

            <!-- Tab Content -->
            <div class="p-4 sm:p-6">
                <!-- Tab 1: Combat & Skills -->
                <div v-show="activeTab === 'skills'" class="space-y-6">
                    <!-- Mirrored Equipped Weapons Quick-Combat Strip -->
                    <div class="rounded-2xl bg-slate-950/55 border border-slate-800/80 p-4 space-y-3 text-start">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 class="font-display text-sm sm:text-base font-bold text-amber-300 flex items-center gap-2">
                                    <AppIcon name="sword" icon-class="w-4 h-4 text-rose-400" />
                                    <span>{{ t('equipment.equippedWeaponsTitle') }}</span>
                                </h3>
                                <p class="text-[11px] text-slate-400 mt-0.5">
                                    {{ t('equipment.quickAttackHint') }}
                                </p>
                            </div>

                            <button
                                v-if="canEdit"
                                type="button"
                                @click="itemPickerOpen = true"
                                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-xs font-bold transition cursor-pointer"
                            >
                                <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                <span>{{ t('equipment.addBtn') }}</span>
                            </button>
                        </div>

                        <div
                            v-if="equippedWeapons.length === 0"
                            class="text-xs text-slate-500 py-2"
                        >
                            {{ t('equipment.equippedWeaponsEmpty') }}
                        </div>

                        <div v-else class="space-y-2.5">
                            <EquipmentItemCard
                                v-for="item in equippedWeapons"
                                :key="'combat-skill-' + item.uid"
                                :item="item"
                                :stats="form.data.stats"
                                :prof-bonus="profBonus"
                                :can-edit="canEdit"
                                compact
                                @roll-attack="rollWeaponAttack"
                                @roll-damage="rollWeaponDamage"
                            />
                        </div>
                    </div>

                    <!-- Filter & Passive Senses Toolbar -->
                    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                            <div class="relative w-full sm:w-56">
                                <AppIcon
                                    name="search"
                                    icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                />
                                <input
                                    v-model.trim="skillSearch"
                                    type="text"
                                    :placeholder="t('sheet.filterSkillsPlaceholder')"
                                    class="fantasy-input w-full ps-8 pe-3 py-1.5 rounded-xl text-xs"
                                />
                            </div>

                            <button
                                type="button"
                                @click="proficientOnly = !proficientOnly"
                                class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                :class="
                                    proficientOnly
                                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                                        : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                "
                            >
                                {{ t('sheet.proficientFilterBtn', { count: proficientCount }) }}
                            </button>
                        </div>

                        <!-- Passive Senses -->
                        <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                {{ t('sheet.passivePer') }}
                                <strong dir="ltr" class="text-amber-300 ms-1 inline-block tabular-nums">{{ passivePerception }}</strong>
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                {{ t('sheet.passiveInv') }}
                                <strong dir="ltr" class="text-amber-300 ms-1 inline-block tabular-nums">{{ passiveInvestigation }}</strong>
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                {{ t('sheet.passiveIns') }}
                                <strong dir="ltr" class="text-amber-300 ms-1 inline-block tabular-nums">{{ passiveInsight }}</strong>
                            </span>
                        </div>
                    </div>

                    <div
                        v-if="filteredSkills.length === 0"
                        class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400"
                    >
                        {{ t('sheet.noSkillsMatch') }}
                    </div>

                    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                        <div
                            v-for="skill in filteredSkills"
                            :key="skill.key"
                            class="flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2 rounded-xl border transition"
                            :class="
                                form.data.skills[skill.key]
                                    ? 'bg-amber-500/[0.06] border-amber-500/30'
                                    : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                            "
                        >
                            <label
                                class="flex items-center gap-2.5 flex-1 min-w-0 py-0.5 text-start"
                                :class="canEdit ? 'cursor-pointer' : 'cursor-default'"
                            >
                                <input
                                    type="checkbox"
                                    v-model="form.data.skills[skill.key]"
                                    :disabled="!canEdit"
                                    class="w-4 h-4 rounded accent-amber-500 cursor-pointer disabled:cursor-not-allowed shrink-0"
                                />
                                <span
                                    class="text-sm font-medium truncate"
                                    :class="form.data.skills[skill.key] ? 'text-amber-200' : 'text-slate-200'"
                                >
                                    {{ skillLabel(skill.key) }}
                                </span>
                                <span
                                    dir="ltr"
                                    class="text-[10px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0 inline-block"
                                >
                                    {{ skill.stat }}
                                </span>
                            </label>

                            <button
                                type="button"
                                @click="rollCheck({ kind: 'skill', key: skill.key }, getSkillBonus(skill))"
                                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/50 font-mono text-xs font-bold text-amber-300 transition cursor-pointer shrink-0 group"
                                :title="t('sheet.rollSkillTitle', { label: skillLabel(skill.key), mod: formatMod(getSkillBonus(skill)) })"
                            >
                                <AppIcon name="d20" icon-class="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300 transition" />
                                <span dir="ltr" class="inline-block tabular-nums">{{ formatMod(getSkillBonus(skill)) }}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Tab 2: Attacks & Spells -->
                <div v-show="activeTab === 'combat'" class="space-y-6 text-start">
                    <!-- Equipped Weapons & Smart Attacks -->
                    <div class="rounded-2xl bg-slate-950/60 border border-slate-800/80 p-4 sm:p-5 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                                    <AppIcon name="sword" icon-class="w-4 h-4 text-rose-400" />
                                    <span>{{ t('equipment.equippedWeaponsTitle') }}</span>
                                </h3>
                                <p class="text-[11px] text-slate-400 mt-0.5">
                                    {{ t('equipment.quickAttackHint') }}
                                </p>
                            </div>

                            <button
                                v-if="canEdit"
                                type="button"
                                @click="itemPickerOpen = true"
                                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 text-xs font-bold transition cursor-pointer"
                            >
                                <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                <span>{{ t('equipment.addBtn') }}</span>
                            </button>
                        </div>

                        <div
                            v-if="equippedWeapons.length === 0"
                            class="rounded-xl border border-dashed border-slate-800 p-5 text-center text-xs text-slate-400"
                        >
                            {{ t('equipment.equippedWeaponsEmpty') }}
                        </div>

                        <div v-else class="space-y-2.5">
                            <EquipmentItemCard
                                v-for="item in equippedWeapons"
                                :key="'attacks-tab-' + item.uid"
                                :item="item"
                                :stats="form.data.stats"
                                :prof-bonus="profBonus"
                                :can-edit="canEdit"
                                :primary-action-locked="hasPrimaryActionDrafted"
                                compact
                                @roll-attack="rollWeaponAttack"
                                @roll-damage="rollWeaponDamage"
                            />
                        </div>
                    </div>

                    <!-- Smart Spellcasting, Slots & Prepared Spellbook -->
                    <div class="rounded-2xl bg-slate-950/60 border border-slate-800/80 p-4 sm:p-5 space-y-5">
                        <!-- Spellcasting Header & Medallions -->
                        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                            <div>
                                <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                                    <AppIcon name="sparkles" icon-class="w-4 h-4 text-amber-400" />
                                    <span>{{ t('spells.sectionTitle') }}</span>
                                </h3>
                                <p class="text-[11px] text-slate-400 mt-0.5">
                                    {{ t('spells.sectionSubtitle') }}
                                </p>
                            </div>

                            <div class="flex flex-wrap items-center gap-2.5">
                                <!-- Casting Ability Selector -->
                                <div class="inline-flex items-center gap-1.5 rounded-xl bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        {{ t('spells.castingAbilityLabel') }}
                                    </span>
                                    <div dir="ltr" class="inline-flex rounded-lg bg-slate-950 border border-slate-800 p-0.5 gap-0.5">
                                        <button
                                            v-for="ab in CASTING_ABILITIES"
                                            :key="ab"
                                            type="button"
                                            :disabled="!canEdit"
                                            @click="selectCastingAbility(ab)"
                                            class="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold uppercase transition cursor-pointer disabled:cursor-default"
                                            :class="
                                                spellStats.castingAbility === ab
                                                    ? 'bg-amber-500 text-slate-950'
                                                    : 'text-slate-400 hover:text-slate-200'
                                            "
                                        >
                                            {{ ab }}
                                        </button>
                                    </div>
                                </div>

                                <!-- Spell Save DC -->
                                <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
                                    <span class="text-slate-400 font-semibold">{{ t('spells.spellSaveDcLabel') }}</span>
                                    <strong dir="ltr" class="font-mono text-sm font-extrabold text-amber-300 inline-block tabular-nums">
                                        {{ spellStats.spellSaveDc }}
                                    </strong>
                                </div>

                                <!-- Clickable Spell Attack Roll -->
                                <button
                                    type="button"
                                    @click="rollSpellAttackBonus"
                                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-slate-700/80 hover:border-amber-400/60 text-xs font-semibold transition cursor-pointer group"
                                    :title="t('spells.spellAttackTitle')"
                                >
                                    <AppIcon name="d20" icon-class="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-300 transition" />
                                    <span class="text-slate-300">{{ t('spells.spellAttackLabel') }}</span>
                                    <strong dir="ltr" class="font-mono text-sm font-extrabold text-amber-300 inline-block tabular-nums">
                                        {{ spellStats.formattedSpellAttack }}
                                    </strong>
                                </button>

                                <button
                                    v-if="canEdit"
                                    type="button"
                                    @click="spellPickerOpen = true"
                                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                    <span>{{ t('spells.addSpellBtn') }}</span>
                                </button>
                            </div>
                        </div>

                        <!-- Interactive Spell Slots Grid (Levels 1-9) -->
                        <div class="space-y-2.5">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300">
                                        {{ t('spells.slotsTitle') }}
                                    </h4>
                                    <p class="text-[11px] text-slate-500">{{ t('spells.slotsHint') }}</p>
                                </div>
                                <button
                                    v-if="canEdit"
                                    type="button"
                                    @click="autoFillSpellSlots"
                                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-semibold text-amber-300 transition cursor-pointer"
                                >
                                    <AppIcon name="sparkles" icon-class="w-3 h-3" />
                                    <span>{{ t('spells.autoFillSlotsBtn') }}</span>
                                </button>
                            </div>

                            <div class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
                                <div
                                    v-for="lvl in 9"
                                    :key="'slot-' + lvl"
                                    class="rounded-xl border p-2.5 flex flex-col justify-between gap-2 transition"
                                    :class="
                                        getSlot(lvl).max > 0
                                            ? 'bg-slate-900/75 border-amber-500/25'
                                            : 'bg-slate-950/60 border-slate-800/70 opacity-75'
                                    "
                                >
                                    <div class="flex items-center justify-between gap-1 text-[11px]">
                                        <span class="font-bold text-slate-300">
                                            {{ t('spells.slotLevelShort', { level: lvl }) }}
                                        </span>
                                        <select
                                            v-if="canEdit"
                                            :value="getSlot(lvl).max"
                                            @change="setSlotMax(lvl, Number($event.target.value))"
                                            :aria-label="t('spells.slotMaxAria', { level: lvl })"
                                            dir="ltr"
                                            class="bg-slate-950 border border-slate-800 rounded px-1 py-0.5 text-[10px] font-mono font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                                        >
                                            <option v-for="n in 5" :key="'m-' + (n - 1)" :value="n - 1">
                                                {{ n - 1 }}
                                            </option>
                                        </select>
                                        <span
                                            v-else
                                            dir="ltr"
                                            class="font-mono text-[10px] font-bold text-slate-400 tabular-nums inline-block"
                                        >
                                            {{ Math.max(0, getSlot(lvl).max - getSlot(lvl).used) }}/{{ getSlot(lvl).max }}
                                        </span>
                                    </div>

                                    <!-- Clickable Arcane Slot Pips -->
                                    <div
                                        v-if="getSlot(lvl).max > 0"
                                        dir="ltr"
                                        class="flex items-center justify-center gap-1 min-h-[20px]"
                                    >
                                        <button
                                            v-for="pipIdx in getSlot(lvl).max"
                                            :key="`slot-${lvl}-pip-${pipIdx}`"
                                            type="button"
                                            :disabled="!canEdit"
                                            @click="toggleSpellSlotPip(lvl, pipIdx)"
                                            class="w-4 h-4 rounded-full border transition cursor-pointer disabled:cursor-default"
                                            :class="
                                                pipIdx <= getSlot(lvl).max - getSlot(lvl).used
                                                    ? 'bg-amber-400 border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.55)] hover:bg-amber-300'
                                                    : 'bg-slate-950 border-slate-700 hover:border-amber-500/50'
                                            "
                                            :aria-label="t('spells.slotPipAria', { level: lvl, index: pipIdx })"
                                        ></button>
                                    </div>
                                    <div v-else class="text-center text-[11px] font-mono text-slate-600 min-h-[20px]">
                                        —
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Prepared & Known Spells List -->
                        <div
                            v-if="sortedSpells.length === 0"
                            class="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-6 text-center text-xs text-slate-400"
                        >
                            {{ t('spells.emptySpellbook') }}
                        </div>

                        <div v-else class="space-y-2.5">
                            <SpellCard
                                v-for="spell in sortedSpells"
                                :key="spell.uid"
                                :spell="spell"
                                :spell-stats="spellStats"
                                :slot-info="Number(spell.level) >= 1 ? getSlot(Number(spell.level)) : null"
                                :can-edit="canEdit"
                                :primary-action-locked="hasPrimaryActionDrafted"
                                @cast="castSpell"
                                @roll-damage="rollSpellDamage"
                                @remove="removeSpell"
                            />
                        </div>
                    </div>

                    <div class="grid lg:grid-cols-2 gap-6">
                        <div class="space-y-2.5">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                                    <AppIcon name="sword" icon-class="w-4 h-4 text-rose-400" />
                                    <span>{{ t('equipment.legacyAttacksTitle') }}</span>
                                </h3>
                                <span class="text-[11px] text-slate-500">{{ t('sheet.weaponsAttacksHint') }}</span>
                            </div>
                            <textarea
                                v-model="form.data.attacks"
                                :disabled="!canEdit"
                                dir="auto"
                                rows="8"
                                :placeholder="t('sheet.weaponsAttacksPlaceholder')"
                                class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed font-mono"
                            ></textarea>
                        </div>

                        <div class="space-y-2.5">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                                    <AppIcon name="sparkles" icon-class="w-4 h-4 text-amber-400" />
                                    <span>{{ t('sheet.spellsMagicTitle') }}</span>
                                </h3>
                                <span class="text-[11px] text-slate-500">{{ t('sheet.spellsMagicHint') }}</span>
                            </div>
                            <textarea
                                v-model="form.data.spells"
                                :disabled="!canEdit"
                                dir="auto"
                                rows="8"
                                :placeholder="t('sheet.spellsMagicPlaceholder')"
                                class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed font-mono"
                            ></textarea>
                        </div>
                    </div>
                </div>

                <!-- Tab 3: Inventory & Gear -->
                <div v-show="activeTab === 'inventory'" class="space-y-6 text-start">
                    <!-- Structured Equipment & Smart Gear -->
                    <div class="space-y-3.5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h3 class="font-display text-base sm:text-lg font-bold text-white flex items-center gap-2">
                                    <AppIcon name="backpack" icon-class="w-4 h-4 text-emerald-400" />
                                    <span>{{ t('equipment.smartGearTitle') }}</span>
                                </h3>
                                <p class="text-xs text-slate-400 mt-0.5">
                                    {{ t('equipment.smartGearSubtitle') }}
                                </p>
                            </div>

                            <button
                                v-if="canEdit"
                                type="button"
                                @click="itemPickerOpen = true"
                                class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition cursor-pointer shrink-0"
                            >
                                <AppIcon name="plus" icon-class="w-4 h-4" />
                                <span>{{ t('equipment.addBtn') }}</span>
                            </button>
                        </div>

                        <div
                            v-if="!form.data.equipment_items || form.data.equipment_items.length === 0"
                            class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-7 text-center text-sm text-slate-400"
                        >
                            {{ t('equipment.emptyGear') }}
                        </div>

                        <div v-else class="space-y-3">
                            <EquipmentItemCard
                                v-for="item in form.data.equipment_items"
                                :key="item.uid"
                                :item="item"
                                :stats="form.data.stats"
                                :prof-bonus="profBonus"
                                :can-edit="canEdit"
                                :primary-action-locked="hasPrimaryActionDrafted"
                                @roll-attack="rollWeaponAttack"
                                @roll-damage="rollWeaponDamage"
                                @adjust-qty="adjustEquipmentQty"
                                @toggle-equipped="toggleEquipmentEquipped"
                                @toggle-proficient="toggleEquipmentProficient"
                                @remove="removeEquipmentItem"
                            />
                        </div>
                    </div>

                    <!-- Legacy Free-Text Inventory Notes -->
                    <div class="space-y-2.5 pt-2 border-t border-slate-800/80">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                                <AppIcon name="scroll" icon-class="w-4 h-4 text-slate-400" />
                                <span>{{ t('equipment.legacyInventoryTitle') }}</span>
                            </h3>
                            <span class="text-[11px] text-slate-500">{{ t('sheet.inventoryHint') }}</span>
                        </div>
                        <textarea
                            v-model="form.data.inventory"
                            :disabled="!canEdit"
                            dir="auto"
                            rows="6"
                            :placeholder="t('sheet.inventoryPlaceholder')"
                            class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed"
                        ></textarea>
                    </div>
                </div>

                <!-- Tab 4: Features & Notes -->
                <div v-show="activeTab === 'notes'" class="space-y-2.5 text-start">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                            <AppIcon name="scroll" icon-class="w-4 h-4 text-amber-400" />
                            <span>{{ t('sheet.notesTitle') }}</span>
                        </h3>
                        <span class="text-[11px] text-slate-500">{{ t('sheet.notesHint') }}</span>
                    </div>
                    <textarea
                        v-model="form.data.notes"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="11"
                        :placeholder="t('sheet.notesPlaceholder')"
                        class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed"
                    ></textarea>
                </div>
            </div>
        </section>

        <!-- Live Party Roll Feed Quick Drawer -->
        <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-3 scale-95"
            enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-2 scale-95"
        >
            <div
                v-if="form.campaign_id && rollFeedOpen"
                class="fixed bottom-16 sm:bottom-4 start-3 sm:start-4 z-30 w-[min(calc(100vw-1.5rem),22.5rem)] max-h-[75dvh]"
            >
                <CampaignRollFeed
                    :campaign-id="form.campaign_id"
                    :incoming-roll="latestBroadcastRoll"
                    compact
                    closable
                    @close="rollFeedOpen = false"
                />
            </div>
        </Transition>

        <!-- Built-in Quick D20 Dice Roller -->
        <DiceRoller
            v-model:open="diceOpen"
            v-model:roll-mode="rollMode"
            :last-roll="lastRoll"
            :history="rollHistory"
            @roll-die="rollQuickDie"
            @clear-history="clearDiceHistory"
        />

        <!-- Item Picker Modal -->
        <ItemPickerModal
            :open="itemPickerOpen"
            :campaign-id="form.campaign_id"
            @close="itemPickerOpen = false"
            @add="addEquipmentItem"
        />

        <!-- Spell Picker Modal -->
        <SpellPickerModal
            :open="spellPickerOpen"
            :character-class="form.class"
            :character-level="Number(form.level) || 1"
            @close="spellPickerOpen = false"
            @add="addSpell"
        />

        <!-- Short Rest Hit Die Modal -->
        <ShortRestModal
            :open="shortRestOpen"
            :default-sides="inferredHitDie"
            :con-mod="getMod(form.data.stats.con)"
            @close="shortRestOpen = false"
            @confirm="applyShortRest"
        />
    </form>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import HpBar from '../components/HpBar.vue';
import CombatQueueStrip from '../components/CombatQueueStrip.vue';
import DiceRoller from '../components/DiceRoller.vue';
import CampaignRollFeed from '../components/CampaignRollFeed.vue';
import EquipmentItemCard from '../components/EquipmentItemCard.vue';
import ItemPickerModal from '../components/ItemPickerModal.vue';
import SpellCard from '../components/SpellCard.vue';
import SpellPickerModal from '../components/SpellPickerModal.vue';
import ShortRestModal from '../components/ShortRestModal.vue';
import { useI18n } from '../composables/useI18n';
import { calculateWeaponStats } from '../utils/combatCalc';
import {
    CASTING_ABILITIES,
    inferDefaultCastingAbility,
    getDefaultSpellSlots,
    inferHitDieSides,
    normalizeSpellbook,
    calculateSpellcastingStats,
    calculateSpellEffects,
} from '../utils/spellCalc';
import {
    randomDie,
    rollDiceExpression,
    createRollEntry,
    broadcastCampaignRoll,
    isPrivateRoll,
} from '../utils/rollHelpers';

const route = useRoute();
const router = useRouter();
const toast = inject('toast', null);
const currentUser = inject('currentUser', ref(null));
const {
    isRtl,
    t,
    abilityLabel,
    skillLabel,
    localizeRace,
    localizeClass,
    localizeItemName,
    localizeDamageType,
    canonicalRace,
    canonicalClass,
    raceOptions,
    classOptions,
    translateApiMessage,
} = useI18n();

const rollI18nHelpers = {
    t,
    abilityLabel,
    skillLabel,
    localizeItemName,
    localizeDamageType,
};

const isCreate = computed(() => route.name === 'sheet-create');
const loading = ref(true);
const loadError = ref('');
const saving = ref(false);
const savedMessage = ref('');
const canEdit = ref(true);
const ownerName = ref('');
const campaignTitle = ref('');
const sheetCampaignMeta = ref(null);
const availableCampaigns = ref([]);

const activeTab = ref('skills');
const skillSearch = ref('');
const proficientOnly = ref(false);
const hpDelta = ref(5);
const itemPickerOpen = ref(false);
const spellPickerOpen = ref(false);
const shortRestOpen = ref(false);
const manualCastingAbility = ref(false);

const customRaceMode = ref(false);
const customClassMode = ref(false);

// Built-in D20 Dice Roller & Campaign Roll Feed State
const diceOpen = ref(false);
const rollFeedOpen = ref(false);
const rollMode = ref('normal');
const lastRoll = ref(null);
const rollHistory = ref([]);
const latestBroadcastRoll = ref(null);
let nextRollId = 1;

const toggleRollFeed = () => {
    rollFeedOpen.value = !rollFeedOpen.value;
    if (rollFeedOpen.value && typeof window !== 'undefined' && window.innerWidth < 640) {
        diceOpen.value = false;
    }
};

const toggleDiceTray = () => {
    diceOpen.value = !diceOpen.value;
    if (diceOpen.value && typeof window !== 'undefined' && window.innerWidth < 640) {
        rollFeedOpen.value = false;
    }
};

const abilityKeys = [
    { key: 'str', short: 'STR' },
    { key: 'dex', short: 'DEX' },
    { key: 'con', short: 'CON' },
    { key: 'int', short: 'INT' },
    { key: 'wis', short: 'WIS' },
    { key: 'cha', short: 'CHA' },
];

const skillList = [
    { key: 'acrobatics', stat: 'dex' },
    { key: 'animal_handling', stat: 'wis' },
    { key: 'arcana', stat: 'int' },
    { key: 'athletics', stat: 'str' },
    { key: 'deception', stat: 'cha' },
    { key: 'history', stat: 'int' },
    { key: 'insight', stat: 'wis' },
    { key: 'intimidation', stat: 'cha' },
    { key: 'investigation', stat: 'int' },
    { key: 'medicine', stat: 'wis' },
    { key: 'nature', stat: 'int' },
    { key: 'perception', stat: 'wis' },
    { key: 'performance', stat: 'cha' },
    { key: 'persuasion', stat: 'cha' },
    { key: 'religion', stat: 'int' },
    { key: 'sleight_of_hand', stat: 'dex' },
    { key: 'stealth', stat: 'dex' },
    { key: 'survival', stat: 'wis' },
];

const defaultData = () => ({
    stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    ac: 10,
    speed: 30,
    hp: { current: 10, max: 10 },
    skills: {},
    equipment_items: [],
    spellbook: normalizeSpellbook(null, ''),
    death_saves: { successes: 0, failures: 0 },
    attacks: '',
    inventory: '',
    spells: '',
    notes: '',
});

const form = reactive({
    name: '',
    race: '',
    class: '',
    level: 1,
    campaign_id: route.query.campaign_id ? Number(route.query.campaign_id) : null,
    data: defaultData(),
});

const selectedRaceOption = computed({
    get() {
        return canonicalRace(form.race) || '';
    },
    set(val) {
        if (val === '__custom__') {
            customRaceMode.value = true;
            return;
        }
        form.race = val;
    },
});

const selectedClassOption = computed({
    get() {
        return canonicalClass(form.class) || '';
    },
    set(val) {
        if (val === '__custom__') {
            customClassMode.value = true;
            return;
        }
        form.class = val;
    },
});

const exitCustomRace = () => {
    const matched = canonicalRace(form.race);
    form.race = matched || '';
    customRaceMode.value = false;
};

const exitCustomClass = () => {
    const matched = canonicalClass(form.class);
    form.class = matched || '';
    customClassMode.value = false;
};

const resetForm = () => {
    form.name = '';
    form.race = '';
    form.class = '';
    form.level = 1;
    form.campaign_id = route.query.campaign_id ? Number(route.query.campaign_id) : null;
    form.data = defaultData();
    ownerName.value = '';
    campaignTitle.value = '';
    savedMessage.value = '';
    customRaceMode.value = false;
    customClassMode.value = false;
    manualCastingAbility.value = false;
};

const profBonus = computed(() => Math.ceil((form.level || 1) / 4) + 1);

const getMod = (score) => Math.floor(((score || 10) - 10) / 2);

const formatMod = (mod) => (mod >= 0 ? `+${mod}` : `${mod}`);

const getSkillBonus = (skill) => {
    const base = getMod(form.data.stats[skill.stat]);
    return form.data.skills[skill.key] ? base + profBonus.value : base;
};

const findSkillBonusByKey = (key) => {
    const skill = skillList.find((s) => s.key === key);
    return skill ? getSkillBonus(skill) : 0;
};

const passivePerception = computed(() => 10 + findSkillBonusByKey('perception'));
const passiveInvestigation = computed(() => 10 + findSkillBonusByKey('investigation'));
const passiveInsight = computed(() => 10 + findSkillBonusByKey('insight'));

const proficientCount = computed(() => {
    return skillList.filter((s) => !!form.data.skills[s.key]).length;
});

const workspaceTabs = computed(() => {
    const combatCount = equippedWeapons.value.length + sortedSpells.value.length;
    return [
        { key: 'skills', label: t('sheet.tabSkills'), icon: 'd20', badge: `${proficientCount.value}/18` },
        { key: 'combat', label: t('sheet.tabCombat'), icon: 'sword', badge: combatCount ? String(combatCount) : '' },
        { key: 'inventory', label: t('sheet.tabInventory'), icon: 'backpack', badge: form.data.equipment_items?.length ? String(form.data.equipment_items.length) : '' },
        { key: 'notes', label: t('sheet.tabNotes'), icon: 'scroll', badge: '' },
    ];
});

const spellStats = computed(() =>
    calculateSpellcastingStats({
        class: canonicalClass(form.class) || form.class,
        level: form.level,
        data: form.data,
    })
);

const inferredHitDie = computed(() =>
    inferHitDieSides(canonicalClass(form.class) || form.class)
);

const sortedSpells = computed(() => {
    const list = Array.isArray(form.data.spellbook?.prepared_spells)
        ? [...form.data.spellbook.prepared_spells]
        : [];
    return list.sort((a, b) => {
        const lvlDiff = (Number(a.level) || 0) - (Number(b.level) || 0);
        if (lvlDiff !== 0) return lvlDiff;
        return String(a.name || '').localeCompare(String(b.name || ''));
    });
});

const equippedWeapons = computed(() => {
    const items = Array.isArray(form.data.equipment_items) ? form.data.equipment_items : [];
    return items.filter(
        (item) => item.equipped && (item.type === 'weapon' || (item.attack_stat && item.attack_stat !== 'none'))
    );
});

const filteredSkills = computed(() => {
    const query = skillSearch.value.toLowerCase();
    return skillList.filter((skill) => {
        if (proficientOnly.value && !form.data.skills[skill.key]) return false;
        if (!query) return true;
        const localized = skillLabel(skill.key).toLowerCase();
        return (
            localized.includes(query) ||
            skill.key.toLowerCase().includes(query) ||
            skill.stat.toLowerCase().includes(query)
        );
    });
});

const hpPercentage = computed(() => {
    const max = Math.max(1, Number(form.data.hp.max) || 1);
    const cur = Math.max(0, Number(form.data.hp.current) || 0);
    return Math.min(100, Math.round((cur / max) * 100));
});

const hpStatusBadge = computed(() => {
    const cur = Number(form.data.hp.current) || 0;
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

const adjustHp = (delta) => {
    form.data.hp.current = Math.max(0, (Number(form.data.hp.current) || 0) + delta);
};

const applyHpDelta = (mode) => {
    const amount = Math.max(1, Math.floor(Number(hpDelta.value) || 0));
    const current = Number(form.data.hp.current) || 0;
    const max = Math.max(1, Number(form.data.hp.max) || 1);

    if (mode === 'damage') {
        form.data.hp.current = Math.max(0, current - amount);
    } else {
        const cap = Math.max(max, current);
        form.data.hp.current = Math.min(cap, current + amount);
    }
};

const longRest = () => {
    const max = Math.max(1, Number(form.data.hp.max) || 1);
    form.data.hp.current = max;

    if (form.data.spellbook?.slots) {
        for (let lvl = 1; lvl <= 9; lvl++) {
            const slot = form.data.spellbook.slots[String(lvl)];
            if (slot) slot.used = 0;
        }
    }

    if (form.data.death_saves) {
        form.data.death_saves.successes = 0;
        form.data.death_saves.failures = 0;
    }

    toast?.success(
        t('rest.longRestToastMsg', { current: max, max }),
        t('rest.longRestToastTitle')
    );
};

const applyShortRest = ({ count, sides }) => {
    const rolls = Array.from({ length: count }, () => randomDie(sides));
    const diceSum = rolls.reduce((sum, val) => sum + val, 0);
    const totalMod = count * getMod(form.data.stats.con);
    const total = Math.max(0, diceSum + totalMod);

    const max = Math.max(1, Number(form.data.hp.max) || 1);
    const cur = Math.max(0, Number(form.data.hp.current) || 0);
    const cap = Math.max(max, cur);
    form.data.hp.current = Math.min(cap, cur + total);

    commitSheetRoll({
        id: nextRollId++,
        kind: 'hit_die',
        sides,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: diceSum,
        modifier: totalMod,
        total,
        isCrit: false,
        isFumble: false,
    });

    toast?.success(
        t('rest.shortRestToastMsg', {
            rolled: total,
            current: form.data.hp.current,
            max,
        }),
        t('rest.shortRestToastTitle')
    );
};

const toggleDeathSavePip = (field, index) => {
    if (!canEdit.value || !form.data.death_saves) return;
    const current = Number(form.data.death_saves[field]) || 0;
    form.data.death_saves[field] = current === index ? index - 1 : index;
};

const rollDeathSave = () => {
    const entry = createRollEntry(nextRollId++, { kind: 'death_save' }, 20, 0, 'normal');
    commitSheetRoll(entry);

    if (!canEdit.value || !form.data.death_saves) return;

    const rolled = entry.natural;
    if (rolled === 20) {
        form.data.hp.current = 1;
        form.data.death_saves.successes = 0;
        form.data.death_saves.failures = 0;
        toast?.success(t('deathSaves.nat20Toast'));
    } else if (rolled === 1) {
        form.data.death_saves.failures = Math.min(3, (form.data.death_saves.failures || 0) + 2);
        toast?.error(t('deathSaves.nat1Toast'));
    } else if (rolled >= 10) {
        form.data.death_saves.successes = Math.min(3, (form.data.death_saves.successes || 0) + 1);
        if (form.data.death_saves.successes === 3) {
            toast?.success(t('deathSaves.stabilizedToast'));
        }
    } else {
        form.data.death_saves.failures = Math.min(3, (form.data.death_saves.failures || 0) + 1);
        if (form.data.death_saves.failures === 3) {
            toast?.error(t('deathSaves.failedToast'));
        }
    }
};

const selectCastingAbility = (ability) => {
    if (!canEdit.value || !form.data.spellbook) return;
    form.data.spellbook.casting_ability = ability;
    manualCastingAbility.value = true;
};

const getSlot = (lvl) => {
    const key = String(lvl);
    if (!form.data.spellbook?.slots?.[key]) {
        return { max: 0, used: 0 };
    }
    return form.data.spellbook.slots[key];
};

const setSlotMax = (lvl, nextMax) => {
    if (!canEdit.value || !form.data.spellbook?.slots) return;
    const key = String(lvl);
    const safeMax = Math.max(0, Math.min(4, Number(nextMax) || 0));
    const currentUsed = Number(form.data.spellbook.slots[key]?.used) || 0;
    form.data.spellbook.slots[key] = {
        max: safeMax,
        used: Math.min(currentUsed, safeMax),
    };
};

const toggleSpellSlotPip = (lvl, pipIdx) => {
    if (!canEdit.value || !form.data.spellbook?.slots) return;
    const slot = form.data.spellbook.slots[String(lvl)];
    if (!slot || slot.max <= 0) return;

    const available = Math.max(0, slot.max - slot.used);
    if (pipIdx <= available) {
        // Spend down to (pipIdx - 1) available
        slot.used = slot.max - (pipIdx - 1);
    } else {
        // Restore up to pipIdx available
        slot.used = slot.max - pipIdx;
    }
};

const autoFillSpellSlots = () => {
    if (!canEdit.value || !form.data.spellbook) return;
    const canonCls = canonicalClass(form.class) || form.class;
    form.data.spellbook.slots = getDefaultSpellSlots(canonCls, Number(form.level) || 1);
    toast?.success(
        t('spells.autoFillSlotsToast', {
            class: localizeClass(form.class),
            level: form.level || 1,
        })
    );
};

const addSpell = (spellPayload) => {
    if (!form.data.spellbook) {
        form.data.spellbook = normalizeSpellbook(null, form.class);
    }
    if (!Array.isArray(form.data.spellbook.prepared_spells)) {
        form.data.spellbook.prepared_spells = [];
    }

    const uid = `sp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    form.data.spellbook.prepared_spells.push({
        uid,
        id: spellPayload.id || null,
        source: spellPayload.source || 'srd',
        name: spellPayload.name,
        name_fa: spellPayload.name_fa || null,
        level: Number(spellPayload.level) || 0,
        school: spellPayload.school || 'evocation',
        casting_time: spellPayload.casting_time || '1 Action',
        range: spellPayload.range || '60 ft',
        concentration: !!spellPayload.concentration,
        ritual: !!spellPayload.ritual,
        roll_type: spellPayload.roll_type || 'utility',
        save_ability: spellPayload.save_ability || null,
        damage_dice: spellPayload.damage_dice || null,
        damage_type: spellPayload.damage_type || null,
        add_casting_mod: !!spellPayload.add_casting_mod,
        description: spellPayload.description || null,
        description_fa: spellPayload.description_fa || null,
    });

    toast?.success(t('spells.addedToast', { name: localizeItemName(spellPayload) }));
};

const removeSpell = (uid) => {
    if (!form.data.spellbook?.prepared_spells) return;
    form.data.spellbook.prepared_spells = form.data.spellbook.prepared_spells.filter(
        (sp) => sp.uid !== uid
    );
};

const rollSpellAttackBonus = () => {
    recordRoll({ kind: 'spell_cast_attack' }, 20, spellStats.value.spellAttackBonus);
};

const rollSpellDamage = async (spell) => {
    const effects = calculateSpellEffects(spell, spellStats.value);
    if (!effects.parsedDice) return;

    const isPrimaryCombatAction =
        isMyCombatTurn.value && !isBonusOrReactionSpell(spell);
    if (isPrimaryCombatAction && hasPrimaryActionDrafted.value) {
        return;
    }

    const rolls = Array.from({ length: effects.parsedDice.count }, () =>
        randomDie(effects.parsedDice.sides)
    );
    const diceSum = rolls.reduce((sum, val) => sum + val, 0);
    const modifier = effects.totalFlatBonus;
    const total = Math.max(0, diceSum + modifier);

    const entry = {
        id: nextRollId++,
        kind: effects.isHealing ? 'spell_heal' : 'spell_damage',
        spell,
        damageType: spell.damage_type || '',
        sides: effects.parsedDice.sides,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: diceSum,
        modifier,
        total,
        isCrit: false,
        isFumble: false,
    };

    if (isPrimaryCombatAction) {
        commitSheetRoll(entry, { skipBroadcast: true });
        const modStr =
            modifier === 0 ? '' : modifier > 0 ? ` + ${modifier}` : ` - ${Math.abs(modifier)}`;
        const formula = `${effects.parsedDice.count}d${effects.parsedDice.sides} [${rolls.join(', ')}]${modStr}`;
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: localizeItemName(spell),
            roll_type: effects.isHealing ? 'heal' : spell.roll_type === 'save' ? 'save' : 'damage',
            attack_total: null,
            damage_total: total,
            damage_type: spell.damage_type || null,
            formula,
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    commitSheetRoll(entry);
};

const castSpell = async (spell) => {
    const isPrimaryCombatAction =
        isMyCombatTurn.value && !isBonusOrReactionSpell(spell);
    if (isPrimaryCombatAction && hasPrimaryActionDrafted.value) {
        return;
    }

    const spellLvl = Number(spell.level) || 0;
    if (canEdit.value && spellLvl >= 1 && form.data.spellbook?.slots) {
        const slot = form.data.spellbook.slots[String(spellLvl)];
        if (slot && slot.max > 0 && slot.used < slot.max) {
            slot.used += 1;
        } else {
            toast?.warning(t('spells.noSlotsRemainingToast', { level: spellLvl }));
        }
    }

    const effects = calculateSpellEffects(spell, spellStats.value);
    if (effects.hasAttackRoll) {
        if (isPrimaryCombatAction) {
            const attackEntry = createRollEntry(
                nextRollId++,
                { kind: 'spell_attack', spell },
                20,
                spellStats.value.spellAttackBonus,
                rollMode.value
            );
            commitSheetRoll(attackEntry, { skipBroadcast: true });

            let dmgRoll = null;
            if (effects.parsedDice) {
                const flat = effects.totalFlatBonus;
                const expr = `${effects.parsedDice.count}d${effects.parsedDice.sides}${
                    flat === 0 ? '' : flat > 0 ? `+${flat}` : `-${Math.abs(flat)}`
                }`;
                dmgRoll = rollDiceExpression(expr, { isCrit: attackEntry.isCrit });
            }

            const atkMod = spellStats.value.spellAttackBonus;
            const atkSign = atkMod === 0 ? '' : atkMod > 0 ? ` + ${atkMod}` : ` - ${Math.abs(atkMod)}`;
            const formula = `1d20 [${attackEntry.rolls.join(', ')}]${atkSign}${
                dmgRoll ? ` | ${dmgRoll.formula} = ${dmgRoll.total}` : ''
            }`;

            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: localizeItemName(spell),
                roll_type: 'attack',
                attack_total: attackEntry.total,
                damage_total: dmgRoll ? dmgRoll.total : 0,
                damage_type: spell.damage_type || null,
                formula,
                is_crit: attackEntry.isCrit,
                is_fumble: attackEntry.isFumble,
            });
            return;
        }

        recordRoll({ kind: 'spell_attack', spell }, 20, spellStats.value.spellAttackBonus);
        return;
    }

    if (effects.parsedDice) {
        await rollSpellDamage(spell);
        return;
    }

    if (isPrimaryCombatAction) {
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: localizeItemName(spell),
            roll_type: 'utility',
            attack_total: null,
            damage_total: 0,
            damage_type: null,
            formula: t('spells.utilityCastToast', { name: localizeItemName(spell) }),
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    toast?.info(t('spells.utilityCastToast', { name: localizeItemName(spell) }));
};

const commitSheetRoll = (entry, { skipBroadcast = false } = {}) => {
    entry.isPrivate = isPrivateRoll.value;
    lastRoll.value = entry;
    rollHistory.value = [entry, ...rollHistory.value].slice(0, 10);
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
        rollFeedOpen.value = false;
    }
    diceOpen.value = true;

    if (form.campaign_id && !skipBroadcast) {
        broadcastCampaignRoll(form.campaign_id, entry, rollI18nHelpers, {
            characterName: canEdit.value ? (form.name?.trim() || ownerName.value) : '',
            isPrivate: entry.isPrivate,
        }).then((saved) => {
            if (saved) latestBroadcastRoll.value = saved;
        });
    }
};

const recordRoll = (meta, sides, modifier = 0) => {
    const entry = createRollEntry(nextRollId++, meta, sides, modifier, rollMode.value);
    commitSheetRoll(entry);
};

const rollCheck = (meta, modifier) => {
    recordRoll(meta, 20, modifier);
};

const rollQuickDie = (sides) => {
    recordRoll({ kind: 'die' }, sides, 0);
};

const clearDiceHistory = () => {
    rollHistory.value = lastRoll.value ? [lastRoll.value] : [];
};

const rollWeaponAttack = async (item) => {
    const calc = calculateWeaponStats(item, form.data.stats, profBonus.value);
    if (calc.attackBonus === null) return;

    const isPrimaryCombatAction =
        isMyCombatTurn.value && !isBonusOrReactionItem(item);
    if (isPrimaryCombatAction) {
        if (hasPrimaryActionDrafted.value) return;

        const entry = createRollEntry(
            nextRollId++,
            { kind: 'weapon_attack', item },
            20,
            calc.attackBonus,
            rollMode.value
        );
        commitSheetRoll(entry, { skipBroadcast: true });

        let dmgRoll = null;
        if (calc.parsedDice) {
            const flat = calc.totalFlatBonus;
            const expr = `${calc.parsedDice.count}d${calc.parsedDice.sides}${
                flat === 0 ? '' : flat > 0 ? `+${flat}` : `-${Math.abs(flat)}`
            }`;
            dmgRoll = rollDiceExpression(expr, { isCrit: entry.isCrit });
        }

        const atkSign =
            calc.attackBonus === 0
                ? ''
                : calc.attackBonus > 0
                  ? ` + ${calc.attackBonus}`
                  : ` - ${Math.abs(calc.attackBonus)}`;
        const formula = `1d20 [${entry.rolls.join(', ')}]${atkSign}${
            dmgRoll ? ` | ${dmgRoll.formula} = ${dmgRoll.total}` : ''
        }`;

        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: localizeItemName(item),
            roll_type: 'attack',
            attack_total: entry.total,
            damage_total: dmgRoll ? dmgRoll.total : 0,
            damage_type: item.damage_type || null,
            formula,
            is_crit: entry.isCrit,
            is_fumble: entry.isFumble,
        });
        return;
    }

    recordRoll({ kind: 'weapon_attack', item }, 20, calc.attackBonus);
};

const rollWeaponDamage = async (item) => {
    const calc = calculateWeaponStats(item, form.data.stats, profBonus.value);
    if (!calc.parsedDice) return;

    const isPrimaryCombatAction =
        isMyCombatTurn.value && !isBonusOrReactionItem(item);
    if (isPrimaryCombatAction && hasPrimaryActionDrafted.value) {
        return;
    }

    const rolls = Array.from({ length: calc.parsedDice.count }, () =>
        randomDie(calc.parsedDice.sides)
    );
    const diceSum = rolls.reduce((sum, val) => sum + val, 0);
    const modifier = calc.totalFlatBonus;
    const total = Math.max(0, diceSum + modifier);

    const entry = {
        id: nextRollId++,
        kind: 'weapon_damage',
        item,
        damageType: item.damage_type || '',
        sides: calc.parsedDice.sides,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: diceSum,
        modifier,
        total,
        isCrit: false,
        isFumble: false,
    };

    if (isPrimaryCombatAction) {
        commitSheetRoll(entry, { skipBroadcast: true });
        const modStr =
            modifier === 0 ? '' : modifier > 0 ? ` + ${modifier}` : ` - ${Math.abs(modifier)}`;
        const formula = `${calc.parsedDice.count}d${calc.parsedDice.sides} [${rolls.join(', ')}]${modStr}`;
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: localizeItemName(item),
            roll_type: 'damage',
            attack_total: null,
            damage_total: total,
            damage_type: item.damage_type || null,
            formula,
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    commitSheetRoll(entry);
};

const addEquipmentItem = (catalogItem) => {
    if (!Array.isArray(form.data.equipment_items)) {
        form.data.equipment_items = [];
    }

    const uid = `eq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    form.data.equipment_items.push({
        uid,
        source: catalogItem.source || 'custom',
        source_id: catalogItem.source_id ?? null,
        name: catalogItem.name,
        name_fa: catalogItem.name_fa || null,
        type: catalogItem.type || 'weapon',
        damage_dice: catalogItem.damage_dice || null,
        damage_type: catalogItem.damage_type || null,
        attack_stat: catalogItem.attack_stat || 'none',
        magic_bonus: Number(catalogItem.magic_bonus) || 0,
        ac_bonus: Number(catalogItem.ac_bonus) || 0,
        properties: Array.isArray(catalogItem.properties) ? [...catalogItem.properties] : [],
        description: catalogItem.description || null,
        description_fa: catalogItem.description_fa || null,
        quantity: 1,
        equipped: catalogItem.type === 'weapon' || catalogItem.type === 'armor',
        proficient: true,
    });

    toast?.success(t('equipment.addedToast', { name: localizeItemName(catalogItem) }));
};

const adjustEquipmentQty = ({ uid, delta }) => {
    const target = form.data.equipment_items.find((i) => i.uid === uid);
    if (!target) return;
    target.quantity = Math.max(1, (Number(target.quantity) || 1) + delta);
};

const toggleEquipmentEquipped = (uid) => {
    const target = form.data.equipment_items.find((i) => i.uid === uid);
    if (!target) return;
    target.equipped = !target.equipped;
};

const toggleEquipmentProficient = (uid) => {
    const target = form.data.equipment_items.find((i) => i.uid === uid);
    if (!target) return;
    target.proficient = target.proficient === false;
};

const removeEquipmentItem = (uid) => {
    form.data.equipment_items = form.data.equipment_items.filter((i) => i.uid !== uid);
};

const loadCampaignOptions = async () => {
    const { data } = await api.get('/campaigns');
    availableCampaigns.value = [
        ...data.hosted.map((c) => ({
            id: c.id,
            name: c.name,
            dm_id: c.dm_id,
            lock_sheet_stats: Boolean(c.lock_sheet_stats),
            min_level: Number(c.min_level) || 1,
            max_level: Number(c.max_level) || 20,
            combat_settings: c.combat_settings || null,
            role: 'DM',
        })),
        ...data.joined.map((c) => ({
            id: c.id,
            name: c.name,
            dm_id: c.dm_id,
            lock_sheet_stats: Boolean(c.lock_sheet_stats),
            min_level: Number(c.min_level) || 1,
            max_level: Number(c.max_level) || 20,
            combat_settings: c.combat_settings || null,
            role: 'Player',
        })),
    ];
};

const activeCampaignMeta = computed(() => {
    if (!form.campaign_id) return null;
    const fromAvailable = availableCampaigns.value.find(
        (c) => Number(c.id) === Number(form.campaign_id)
    );
    if (fromAvailable) return fromAvailable;
    if (sheetCampaignMeta.value && Number(sheetCampaignMeta.value.id) === Number(form.campaign_id)) {
        return sheetCampaignMeta.value;
    }
    return null;
});

const isCampaignDm = computed(() => {
    const meta = activeCampaignMeta.value;
    if (!meta) return false;
    if (meta.role === 'DM') return true;
    return currentUser.value?.id != null && Number(currentUser.value.id) === Number(meta.dm_id);
});

const statsLocked = computed(() =>
    Boolean(!isCreate.value && activeCampaignMeta.value?.lock_sheet_stats && !isCampaignDm.value)
);

const showLevelRangeHint = computed(() => {
    const meta = activeCampaignMeta.value;
    if (!meta || isCampaignDm.value) return false;
    const min = Number(meta.min_level) || 1;
    const max = Number(meta.max_level) || 20;
    return min > 1 || max < 20;
});

const levelInputBounds = computed(() => {
    const meta = activeCampaignMeta.value;
    if (!meta || isCampaignDm.value) {
        return { min: 1, max: 20 };
    }
    return {
        min: Number(meta.min_level) || 1,
        max: Number(meta.max_level) || 20,
    };
});

const sheetCombatEnabled = computed(() =>
    Boolean(form.campaign_id && activeCampaignMeta.value?.combat_settings?.enabled !== false)
);

const combatStripRefreshNonce = ref(0);
const activeCombat = ref(null);
const combatantsList = ref([]);
const activeCombatantId = ref(null);
const combatTargetId = ref(null);
const submittingTurn = ref(false);

const selfCombatant = computed(() => {
    if (!activeCombat.value || isCreate.value) return null;
    return (
        combatantsList.value.find(
            (c) => Number(c.character_sheet_id) === Number(route.params.id)
        ) || null
    );
});

const isMyCombatTurn = computed(() =>
    Boolean(
        activeCombat.value &&
            selfCombatant.value &&
            activeCombatantId.value !== null &&
            Number(selfCombatant.value.id) === Number(activeCombatantId.value) &&
            canEdit.value
    )
);

const enemyTargets = computed(() => combatantsList.value.filter((c) => c.is_monster));

const hasPrimaryActionDrafted = computed(() =>
    Boolean(
        isMyCombatTurn.value &&
            activeCombat.value?.pending_action &&
            !activeCombat.value?.reroll_allowed
    )
);

watch(
    enemyTargets,
    (targets) => {
        if (targets.length === 0) {
            combatTargetId.value = null;
            return;
        }
        const exists = targets.some((f) => Number(f.id) === Number(combatTargetId.value));
        if (!exists) {
            const standing =
                targets.find((f) => f.hp_current === null || f.hp_current > 0) || targets[0];
            combatTargetId.value = standing.id;
        }
    },
    { immediate: true }
);

const isBonusOrReactionItem = (item) => {
    const propsList = Array.isArray(item?.properties) ? item.properties : [];
    return (
        propsList.some((p) => /bonus|reaction/i.test(String(p))) ||
        /bonus|reaction/i.test(String(item?.name || ''))
    );
};

const isBonusOrReactionSpell = (spell) =>
    /bonus|reaction/i.test(String(spell?.casting_time || ''));

const submitCombatDraft = async (payload) => {
    if (!form.campaign_id) return;
    submittingTurn.value = true;
    try {
        const { data } = await api.post(`/campaigns/${form.campaign_id}/combat/draft-action`, payload);
        activeCombat.value = data.combat || null;
        combatantsList.value = data.combatants || [];
        activeCombatantId.value = data.active_combatant_id ?? null;
        combatStripRefreshNonce.value += 1;
        toast?.success(t('combat.actionDraftedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err, 'combat.draftError'));
    } finally {
        submittingTurn.value = false;
    }
};

const requestCombatReroll = async () => {
    if (!form.campaign_id || submittingTurn.value) return;
    submittingTurn.value = true;
    try {
        const { data } = await api.post(`/campaigns/${form.campaign_id}/combat/draft-action`, {
            status: 'reroll_requested',
        });
        activeCombat.value = data.combat || null;
        combatantsList.value = data.combatants || [];
        activeCombatantId.value = data.active_combatant_id ?? null;
        combatStripRefreshNonce.value += 1;
        toast?.info(t('combat.rerollRequestedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err, 'combat.draftError'));
    } finally {
        submittingTurn.value = false;
    }
};

const endCombatTurn = async () => {
    if (!form.campaign_id || submittingTurn.value || !activeCombat.value?.pending_action) return;
    submittingTurn.value = true;
    try {
        const { data } = await api.post(`/campaigns/${form.campaign_id}/combat/end-turn`);
        activeCombat.value = data.combat || null;
        combatantsList.value = data.combatants || [];
        activeCombatantId.value = data.active_combatant_id ?? null;
        combatStripRefreshNonce.value += 1;
        toast?.success(t('combat.turnCommittedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err, 'combat.endTurnError'));
    } finally {
        submittingTurn.value = false;
    }
};

const skipCombatTurn = async () => {
    if (!form.campaign_id || submittingTurn.value) return;
    submittingTurn.value = true;
    try {
        const { data } = await api.post(`/campaigns/${form.campaign_id}/combat/skip-turn`);
        activeCombat.value = data.combat || null;
        combatantsList.value = data.combatants || [];
        activeCombatantId.value = data.active_combatant_id ?? null;
        combatStripRefreshNonce.value += 1;
        toast?.info(t('combat.turnSkippedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err, 'combat.skipTurnError'));
    } finally {
        submittingTurn.value = false;
    }
};

let lastRemoteCombatHp = null;

const onSheetCombatChange = ({ active, combat, combatants, activeCombatantId: activeId }) => {
    if (!active || isCreate.value) {
        activeCombat.value = null;
        combatantsList.value = [];
        activeCombatantId.value = null;
        lastRemoteCombatHp = null;
        return;
    }
    activeCombat.value = combat || null;
    combatantsList.value = combatants || [];
    activeCombatantId.value = activeId ?? null;

    const selfUnit = (combatants || []).find(
        (c) => Number(c.character_sheet_id) === Number(route.params.id)
    );
    if (!selfUnit || selfUnit.hp_current === null) return;

    if (lastRemoteCombatHp !== null && selfUnit.hp_current !== lastRemoteCombatHp) {
        form.data.hp.current = selfUnit.hp_current;
    }
    lastRemoteCombatHp = selfUnit.hp_current;
};

const init = async () => {
    loading.value = true;
    loadError.value = '';
    savedMessage.value = '';
    latestBroadcastRoll.value = null;
    rollFeedOpen.value = false;

    try {
        if (isCreate.value) {
            resetForm();
            sheetCampaignMeta.value = null;
            await loadCampaignOptions();
            canEdit.value = true;
        } else {
            const { data } = await api.get(`/sheets/${route.params.id}`);
            const sheet = data.sheet;
            canEdit.value = data.can_edit;
            ownerName.value = sheet.user?.name || t('common.unknown');
            campaignTitle.value = sheet.campaign?.name || '';
            sheetCampaignMeta.value = sheet.campaign || null;

            const incoming = sheet.data || {};
            const defaults = defaultData();

            const rawClass = sheet.class || '';
            const canonClass = canonicalClass(rawClass) || rawClass;
            const hasExplicitAbility = Boolean(incoming.spellbook?.casting_ability);
            manualCastingAbility.value =
                hasExplicitAbility &&
                incoming.spellbook.casting_ability !== inferDefaultCastingAbility(canonClass);

            form.name = sheet.name;
            form.race = sheet.race || '';
            form.class = rawClass;
            form.level = sheet.level;
            form.campaign_id = sheet.campaign_id;
            form.data = {
                ...defaults,
                ...incoming,
                stats: { ...defaults.stats, ...(incoming.stats || {}) },
                hp: { ...defaults.hp, ...(incoming.hp || {}) },
                skills: { ...(incoming.skills || {}) },
                equipment_items: Array.isArray(incoming.equipment_items)
                    ? incoming.equipment_items.map((item, idx) => ({
                          ...item,
                          uid: item.uid || `eq-loaded-${idx}-${Date.now()}`,
                      }))
                    : [],
                spellbook: normalizeSpellbook(incoming.spellbook, canonClass),
                death_saves: {
                    successes: Math.max(0, Math.min(3, Number(incoming.death_saves?.successes) || 0)),
                    failures: Math.max(0, Math.min(3, Number(incoming.death_saves?.failures) || 0)),
                },
            };

            customRaceMode.value = Boolean(form.race && !canonicalRace(form.race));
            customClassMode.value = Boolean(form.class && !canonicalClass(form.class));

            if (canEdit.value) {
                await loadCampaignOptions();
            }
        }
    } catch (err) {
        loadError.value = translateApiMessage(err.response?.data?.message, 'sheet.loadError');
    } finally {
        loading.value = false;
    }
};

const saveSheet = async () => {
    if (!canEdit.value) return;
    saving.value = true;
    savedMessage.value = '';

    try {
        if (isCreate.value) {
            const { data } = await api.post('/sheets', form);
            toast?.success(t('sheet.characterCreatedToast', { name: data.name }));
            router.replace({ name: 'sheet-detail', params: { id: data.id } });
        } else {
            const { data } = await api.put(`/sheets/${route.params.id}`, form);
            sheetCampaignMeta.value = data.campaign || null;
            campaignTitle.value = data.campaign?.name || '';
            savedMessage.value = t('sheet.savedBadge');
            toast?.success(t('sheet.characterSavedToast'));
            setTimeout(() => (savedMessage.value = ''), 2500);
        }
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sheet.saveErrorToast'));
    } finally {
        saving.value = false;
    }
};

watch(
    () => form.class,
    (nextClass) => {
        if (!manualCastingAbility.value && form.data.spellbook) {
            form.data.spellbook.casting_ability = inferDefaultCastingAbility(
                canonicalClass(nextClass) || nextClass
            );
        }
    }
);

watch(
    () => Number(form.data.hp.current) || 0,
    (nextHp, prevHp) => {
        if (prevHp <= 0 && nextHp > 0 && form.data.death_saves) {
            form.data.death_saves.successes = 0;
            form.data.death_saves.failures = 0;
        }
    }
);

watch(
    () => [route.name, route.params.id],
    () => {
        init();
    }
);

onMounted(init);
</script>
