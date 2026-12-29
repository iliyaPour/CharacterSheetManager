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

    <!-- Interactive 3-Page Character Sheet -->
    <form v-else @submit.prevent="saveSheet" class="space-y-5 pb-20">
        <!-- Live Combat Turn Queue Strip -->
        <CombatQueueStrip
            v-if="!isCreate && sheetCombatEnabled"
            :campaign-id="form.campaign_id"
            :combat-enabled="sheetCombatEnabled"
            :is-dm="isCampaignDm"
            :refresh-nonce="combatStripRefreshNonce"
            @combat-state-change="onSheetCombatChange"
            @hp-updated="init"
            @concentration-check="onCombatConcentrationCheck"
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
                            v-if="attacksPerAction > 1"
                            class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold"
                            :class="
                                attacksUsedThisTurn >= attacksPerAction
                                    ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                                    : attacksUsedThisTurn > 0
                                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                      : 'bg-slate-900/90 border-slate-700 text-slate-300'
                            "
                        >
                            <span>{{ t('combat.attacksCounterLabel') }}:</span>
                            <span dir="ltr" class="font-mono tabular-nums inline-block">
                                {{ attacksUsedThisTurn }} / {{ attacksPerAction }}
                            </span>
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
                        {{
                            hasRemainingExtraAttacks
                                ? t('combat.extraAttackReadyHint')
                                : hasPrimaryActionDrafted
                                  ? t('combat.actionLockedHint')
                                  : t('combat.yourTurnSubtitle')
                        }}
                    </p>
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <label class="text-xs font-semibold text-slate-300">
                        {{ t('rulesSystem.coverLabel') }}:
                    </label>
                    <select
                        :value="form.data.active_cover"
                        @change="updateSelfCover($event.target.value)"
                        class="fantasy-input min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs"
                    >
                        <option value="none">{{ t('rulesSystem.coverNone') }}</option>
                        <option value="half">{{ t('rulesSystem.coverHalf') }}</option>
                        <option value="three-quarters">{{ t('rulesSystem.coverThreeQuarters') }}</option>
                        <option value="full">{{ t('rulesSystem.coverFull') }}</option>
                    </select>

                    <!-- Compact Normal / Adv / Disadv Toggle -->
                    <div class="flex items-center gap-1.5">
                        <div dir="ltr" class="inline-flex rounded-xl bg-slate-950 border border-slate-800 p-0.5 text-[11px] font-bold">
                            <button
                                v-for="m in [{ k: 'normal', l: 'dice.modeNormal' }, { k: 'adv', l: 'dice.modeAdv' }, { k: 'dis', l: 'dice.modeDis' }]"
                                :key="m.k"
                                type="button"
                                @click="rollMode = m.k"
                                class="px-2 py-1.5 rounded-lg transition cursor-pointer"
                                :class="
                                    rollMode === m.k
                                        ? m.k === 'adv'
                                            ? 'bg-emerald-500/25 text-emerald-300'
                                            : m.k === 'dis'
                                              ? 'bg-rose-500/25 text-rose-300'
                                              : 'bg-amber-500/25 text-amber-300'
                                        : 'text-slate-400 hover:text-slate-200'
                                "
                            >
                                {{ t(m.l) }}
                            </button>
                        </div>
                        <span
                            v-if="conditionRollHint"
                            class="px-2 py-0.5 rounded-full text-[10px] font-bold border"
                            :class="conditionRollHint.type === 'adv' ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300' : 'bg-rose-500/15 border-rose-400/40 text-rose-300'"
                        >
                            {{ conditionRollHint.label }}
                        </span>
                    </div>

                    <label class="text-xs font-semibold text-slate-300">
                        {{ t('combat.targetEnemyLabel') }}:
                    </label>
                    <select
                        v-model="combatTargetId"
                        class="fantasy-input min-h-[40px] px-3 py-1.5 rounded-xl text-xs min-w-[190px] transition"
                        :class="targetHighlight ? 'ring-2 ring-rose-500 border-rose-400 animate-pulse' : ''"
                    >
                        <option :value="null">{{ t('combat.noEnemyOption') }}</option>
                        <optgroup v-if="monsterTargets.length > 0" :label="t('combat.targetGroupMonsters')">
                            <option v-for="foe in monsterTargets" :key="'foe-' + foe.id" :value="foe.id">
                                {{ foe.name_fa ? localizeItemName(foe) : foe.name }}
                                <template v-if="foe.hp_current !== null && foe.hp_max !== null">
                                    (HP {{ foe.hp_current }}/{{ foe.hp_max }})
                                </template>
                            </option>
                        </optgroup>
                        <optgroup v-if="allyTargets.length > 0" :label="t('combat.targetGroupAllies')">
                            <option v-for="ally in allyTargets" :key="'ally-' + ally.id" :value="ally.id">
                                {{ ally.name }}{{ selfCombatant && ally.id === selfCombatant.id ? ` (${t('combat.youTag')})` : '' }}
                                <template v-if="ally.hp_current !== null && ally.hp_max !== null">
                                    (HP {{ ally.hp_current }}/{{ ally.hp_max }})
                                </template>
                            </option>
                        </optgroup>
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
                        v-if="activeCombat.pending_action.outcome && pendingOutcomeBadge"
                        class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border"
                        :class="pendingOutcomeBadge.cls"
                    >
                        {{ pendingOutcomeBadge.label }}
                    </span>
                    <span
                        v-if="activeCombat.pending_action.roll_type === 'save' && activeCombat.pending_action.save_dc"
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md bg-violet-500/15 border border-violet-400/40 font-mono font-bold text-violet-200 inline-block"
                    >
                        {{ t('combat.saveDcBadge', { ability: activeCombat.pending_action.save_ability || 'SAVE', dc: activeCombat.pending_action.save_dc }) }}
                    </span>
                    <span
                        v-if="activeCombat.pending_action.attack_total !== null && activeCombat.pending_action.attack_total !== undefined"
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 font-mono font-bold text-amber-300 tabular-nums inline-block"
                    >
                        {{ t('combat.pendingHit', { total: activeCombat.pending_action.attack_total }) }}
                    </span>
                    <span
                        dir="ltr"
                        class="px-2 py-0.5 rounded-md border font-mono font-bold tabular-nums inline-block"
                        :class="
                            activeCombat.pending_action.roll_type === 'heal'
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : ['miss', 'fumble_miss', 'save_zero'].includes(activeCombat.pending_action.outcome)
                                  ? 'bg-slate-900 border-slate-700 text-slate-400 line-through'
                                  : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                        "
                    >
                        {{
                            activeCombat.pending_action.roll_type === 'heal'
                                ? t('combat.pendingHeal', { total: activeCombat.pending_action.resolved_damage ?? activeCombat.pending_action.damage_total ?? 0 })
                                : t('combat.pendingDamage', { total: activeCombat.pending_action.resolved_damage ?? activeCombat.pending_action.damage_total ?? 0 })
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
                    class="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-xl font-extrabold text-xs shadow-lg transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    :class="endTurnButtonClass"
                >
                    <AppIcon name="check" icon-class="w-4 h-4" />
                    <span>{{ endTurnButtonLabel }}</span>
                </button>
            </div>
        </section>

        <!-- Creation Mode Choice Banner (Guided Wizard vs Quick/Blank Sheet) -->
        <div
            v-if="isCreate"
            class="rounded-2xl p-3.5 sm:p-4 bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-emerald-500/10 border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-start"
        >
            <div class="flex items-start sm:items-center gap-3 min-w-0">
                <span class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                    <AppIcon name="sparkles" icon-class="w-4 h-4" />
                </span>
                <div class="min-w-0">
                    <strong class="block text-xs sm:text-sm font-bold text-amber-200">
                        {{ t('wizard.createChoiceTitle') }}
                    </strong>
                    <p class="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                        {{ t('wizard.createChoiceSubtitle') }}
                    </p>
                </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <button
                    type="button"
                    @click="wizardOpen = true"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer"
                >
                    <AppIcon name="sparkles" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('wizard.launchBtn') }}</span>
                </button>
                <span class="text-[11px] px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold">
                    {{ t('wizard.blankSheetBtn') }}
                </span>
            </div>
        </div>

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

        <!-- Top Classic Character Header Banner -->
        <section class="fantasy-card rounded-3xl p-4 sm:p-6 space-y-5 relative overflow-hidden">
            <div
                class="pointer-events-none absolute -top-24 -end-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl"
                aria-hidden="true"
            ></div>

            <!-- Title & Action Toolbar -->
            <div class="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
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

                    <div class="flex items-start gap-3.5 min-w-0">
                        <!-- Character Portrait -->
                        <div class="shrink-0 flex flex-col items-center gap-1.5">
                            <button
                                type="button"
                                @click="avatarUrl ? (avatarPreviewOpen = true) : (canManageAvatar && avatarInputRef?.click())"
                                class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-950 border-2 border-amber-500/40 hover:border-amber-400 overflow-hidden flex items-center justify-center transition shadow-lg cursor-pointer"
                                :title="avatarUrl ? t('sheet.portraitPreviewTitle') : (canManageAvatar ? t('sheet.portraitUploadBtn') : form.name)"
                            >
                                <img
                                    v-if="avatarUrl"
                                    :src="avatarUrl"
                                    :alt="form.name || 'Character portrait'"
                                    class="w-full h-full object-cover"
                                />
                                <span v-else class="font-display text-2xl font-bold text-amber-300 uppercase">
                                    {{ (form.name?.trim() || 'H').charAt(0) }}
                                </span>
                            </button>
                            <div v-if="canManageAvatar" class="flex items-center gap-1">
                                <label
                                    class="px-2 py-0.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-semibold text-amber-300 cursor-pointer transition whitespace-nowrap"
                                >
                                    <span>{{ uploadingAvatar ? '...' : (avatarUrl ? t('sheet.portraitChangeBtn') : t('sheet.portraitUploadBtn')) }}</span>
                                    <input
                                        ref="avatarInputRef"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        class="sr-only"
                                        :disabled="uploadingAvatar"
                                        @change="onAvatarPicked"
                                    />
                                </label>
                                <button
                                    v-if="avatarUrl"
                                    type="button"
                                    :disabled="uploadingAvatar"
                                    @click="removeAvatar"
                                    class="p-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 cursor-pointer transition disabled:opacity-45"
                                    :title="t('sheet.portraitRemoveBtn')"
                                    :aria-label="t('sheet.portraitRemoveBtn')"
                                >
                                    <AppIcon name="trash" icon-class="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        <div class="min-w-0 flex-1 space-y-2">
                            <h1 class="font-display text-2xl sm:text-3xl font-bold text-amber-300 leading-tight break-words">
                                {{ form.name?.trim() || (isCreate ? t('sheet.newSheetTitle') : t('sheet.unnamedHero')) }}
                            </h1>

                    <div class="flex flex-wrap items-center gap-2 pt-0.5">
                        <span class="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300">
                            <span>{{ localizeRace(form.race) }}</span>
                            <span class="text-slate-600">•</span>
                            <span class="text-amber-200">{{ localizeClass(form.class) }}</span>
                            <span class="text-slate-600">•</span>
                            <span dir="ltr" class="font-mono text-amber-400 tabular-nums inline-block">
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

                        <!-- Active Concentration Pill -->
                        <span
                            v-if="form.data.concentration_spell"
                            class="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-violet-500/20 border border-violet-400/50 text-violet-200 shadow-[0_0_16px_-6px_rgba(167,139,250,0.75)]"
                        >
                            <span class="w-2 h-2 rounded-full bg-violet-400 animate-pulse shrink-0"></span>
                            <span>{{ t('rulesSystem.concentratingLabel') }}:</span>
                            <strong class="text-white">{{ localizeItemName(form.data.concentration_spell) }}</strong>
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="dropConcentration"
                                class="ms-1 px-1.5 py-0.5 rounded bg-slate-950/70 hover:bg-rose-500/30 text-[10px] text-slate-200 hover:text-rose-200 transition cursor-pointer"
                            >
                                × {{ t('rulesSystem.dropConcBtn') }}
                            </button>
                        </span>
                    </div>
                    </div>
                    </div>
                </div>

                <!-- Action Toolbar -->
                <div class="flex flex-wrap items-center gap-2 w-full xl:w-auto shrink-0">
                    <button
                        type="button"
                        @click="rulesDrawerOpen = true"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-slate-200 hover:text-amber-300 transition cursor-pointer"
                    >
                        <AppIcon name="scroll" icon-class="w-4 h-4 text-amber-400" />
                        <span>{{ t('rulesSystem.rulesDrawerBtn') }}</span>
                    </button>
                    <button
                        v-if="form.campaign_id"
                        type="button"
                        @click="toggleRollFeed"
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer"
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
                        class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-amber-300 transition cursor-pointer"
                    >
                        <AppIcon name="d20" icon-class="w-4 h-4" />
                        <span>{{ diceOpen ? t('sheet.hideDiceTray') : t('sheet.showDiceRoller') }}</span>
                    </button>

                    <template v-if="canEdit">
                        <button
                            type="button"
                            @click="openRestModal('short')"
                            class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-xs font-semibold text-sky-300 transition cursor-pointer"
                            :title="t('rest.shortRestTitle')"
                        >
                            <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('rest.shortRestBtn') }}</span>
                        </button>

                        <button
                            type="button"
                            @click="openRestModal('long')"
                            class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-xs font-semibold text-emerald-300 transition cursor-pointer"
                            :title="t('rest.longRestTitle')"
                        >
                            <AppIcon name="refresh" icon-class="w-3.5 h-3.5" />
                            <span>{{ t('rest.longRestBtn') }}</span>
                        </button>

                        <template v-if="!isCreate && isHydrated">
                            <span
                                v-if="saveStatus === 'unsaved'"
                                class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 whitespace-nowrap"
                            >
                                <span class="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
                                <span>{{ t('sheet.autoSaveUnsaved') }}</span>
                            </span>
                            <span
                                v-else-if="saveStatus === 'saving'"
                                class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 whitespace-nowrap"
                            >
                                <span class="w-3 h-3 rounded-full border-2 border-sky-400 border-t-transparent animate-spin shrink-0"></span>
                                <span>{{ t('sheet.autoSaveSaving') }}</span>
                            </span>
                            <span
                                v-else-if="saveStatus === 'saved'"
                                class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 whitespace-nowrap"
                            >
                                <AppIcon name="check" icon-class="w-3.5 h-3.5 shrink-0" />
                                <span>{{ t('sheet.autoSaveSaved') }}</span>
                            </span>
                            <button
                                v-else-if="saveStatus === 'error'"
                                type="button"
                                @click="retryAutoSave"
                                class="inline-flex items-center gap-1 text-[11px] font-bold text-rose-200 hover:text-white px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/45 transition cursor-pointer whitespace-nowrap"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3 shrink-0" />
                                <span>{{ t('sheet.autoSaveErrorRetry') }}</span>
                            </button>
                        </template>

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

            <!-- Official D&D 5e Character Header Grid (Name + 2x3 Metadata) -->
            <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 text-start items-start">
                <!-- Left: Character Name & Campaign -->
                <div class="lg:col-span-4 space-y-3">
                    <div>
                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                            {{ t('sheet.fieldName') }}
                        </label>
                        <input
                            v-model="form.name"
                            :disabled="!canEdit"
                            type="text"
                            dir="auto"
                            required
                            :placeholder="t('sheet.fieldNamePlaceholder')"
                            class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-semibold"
                        />
                    </div>

                    <div v-if="canEdit">
                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                            {{ t('sheet.fieldCampaign') }}
                        </label>
                        <select
                            v-model="form.campaign_id"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"
                        >
                            <option :value="null">{{ t('sheet.noCampaignOption') }}</option>
                            <option v-for="camp in availableCampaigns" :key="camp.id" :value="camp.id">
                                {{ camp.name }} ({{ camp.role === 'DM' ? t('dashboard.dmBadge') : t('dashboard.playerBadge') }})
                            </option>
                        </select>
                    </div>
                </div>

                <!-- Right: 2x3 Official Metadata Grid -->
                <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <!-- Row 1, Col 1: Class & Level (Interactive 13-Class & Multiclass Badges) -->
                    <div>
                        <div class="flex items-center justify-between gap-1 mb-1">
                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                {{ t('sheet.fieldClassLevel') }}
                            </label>
                            <span
                                v-if="statsLocked"
                                class="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-300"
                            >
                                <AppIcon name="lock" icon-class="w-2.5 h-2.5" />
                                <span>{{ t('sheet.statsLockedBadge') }}</span>
                            </span>
                            <span
                                v-else-if="showLevelRangeHint"
                                dir="ltr"
                                class="text-[10px] font-mono font-semibold text-sky-300 tabular-nums"
                            >
                                {{ activeCampaignMeta.min_level }}–{{ activeCampaignMeta.max_level }}
                            </span>
                        </div>

                        <component
                            :is="canEdit ? 'button' : 'div'"
                            :type="canEdit ? 'button' : undefined"
                            @click="canEdit && (classManagerOpen = true)"
                            class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs text-start flex flex-wrap items-center justify-between gap-1.5 transition min-h-[36px]"
                            :class="canEdit ? 'hover:border-amber-400/60 cursor-pointer' : ''"
                            :title="canEdit ? t('classSystem.manageClassesBtn') : undefined"
                        >
                            <div v-if="classDisplayBadges.length > 0" class="flex flex-wrap items-center gap-1.5 min-w-0">
                                <span
                                    v-for="badge in classDisplayBadges"
                                    :key="'hdr-cls-' + badge.classId"
                                    class="inline-flex items-center flex-wrap gap-1 px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-200 text-[11px] font-semibold"
                                >
                                    <span>{{ badge.className }}</span>
                                    <span dir="ltr" class="font-mono font-bold text-white inline-block">{{ badge.level }}</span>
                                    <span v-if="badge.subclassName" class="text-indigo-200">
                                        · {{ badge.subclassName }}
                                    </span>
                                    <span
                                        dir="ltr"
                                        class="text-[9px] font-mono text-amber-300/80 bg-slate-950/60 px-1 rounded inline-block"
                                    >
                                        {{ t('classSystem.pageRefPrefix') }} {{ badge.page }}
                                    </span>
                                </span>
                            </div>

                            <div v-else-if="form.class" class="flex items-center gap-1.5 min-w-0">
                                <span class="font-semibold text-slate-100 truncate">{{ form.class }}</span>
                                <span dir="ltr" class="font-mono font-bold px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 text-[11px] inline-block">
                                    L{{ form.level }}
                                </span>
                            </div>

                            <span v-else class="text-slate-400 text-xs">
                                {{ t('classSystem.selectClassPrompt') }}
                            </span>

                            <span
                                v-if="canEdit"
                                class="text-[10px] font-bold text-amber-400 shrink-0 ms-auto"
                            >
                                {{ t('classSystem.manageClassesBtn') }}
                            </span>
                        </component>
                    </div>

                    <!-- Row 1, Col 2: Background -->
                    <div>
                        <div class="flex items-center justify-between gap-1 mb-1">
                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                {{ t('sheet.fieldBackground') }}
                            </label>
                            <button
                                type="button"
                                @click="openRaceBgPicker('backgrounds')"
                                class="text-[10px] font-semibold text-amber-300 hover:text-amber-200 underline cursor-pointer"
                            >
                                {{ t('raceBgPicker.browseBtn') }}
                            </button>
                        </div>
                        <select
                            v-if="!customBackgroundMode"
                            v-model="selectedBackgroundOption"
                            :disabled="!canEdit"
                            class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                        >
                            <option value="">{{ t('sheet.fieldBackgroundSelectPlaceholder') }}</option>
                            <option v-for="opt in backgroundOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                            <option v-if="canEdit" value="__custom__">{{ t('sheet.customOption') }}</option>
                        </select>
                        <div v-else class="flex items-center gap-1">
                            <input
                                v-model="form.data.background"
                                :disabled="!canEdit"
                                type="text"
                                dir="auto"
                                :placeholder="t('sheet.fieldBackgroundCustomPlaceholder')"
                                class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                            />
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="exitCustomBackground"
                                class="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-amber-300 cursor-pointer shrink-0"
                                :title="t('sheet.backToListTitle')"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <!-- Row 1, Col 3: Player Name -->
                    <div>
                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                            {{ t('sheet.fieldPlayerName') }}
                        </label>
                        <input
                            v-model="form.data.player_name"
                            :disabled="!canEdit"
                            type="text"
                            dir="auto"
                            :placeholder="t('sheet.fieldPlayerNamePlaceholder')"
                            class="fantasy-input w-full px-3 py-2 rounded-xl text-xs"
                        />
                    </div>

                    <!-- Row 2, Col 1: Race -->
                    <div>
                        <div class="flex items-center justify-between gap-1 mb-1">
                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                {{ t('sheet.fieldRace') }}
                            </label>
                            <button
                                type="button"
                                @click="openRaceBgPicker('races')"
                                class="text-[10px] font-semibold text-amber-300 hover:text-amber-200 underline cursor-pointer"
                            >
                                {{ t('raceBgPicker.browseBtn') }}
                            </button>
                        </div>
                        <select
                            v-if="!customRaceMode"
                            v-model="selectedRaceOption"
                            :disabled="!canEdit"
                            class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                        >
                            <option value="">{{ t('sheet.fieldRaceSelectPlaceholder') }}</option>
                            <option v-for="opt in raceOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                            <option v-if="canEdit" value="__custom__">{{ t('sheet.customOption') }}</option>
                        </select>
                        <div v-else class="flex items-center gap-1">
                            <input
                                v-model="form.race"
                                :disabled="!canEdit"
                                type="text"
                                dir="auto"
                                :placeholder="t('sheet.fieldRaceCustomPlaceholder')"
                                class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                            />
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="exitCustomRace"
                                class="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-amber-300 cursor-pointer shrink-0"
                                :title="t('sheet.backToListTitle')"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <!-- Row 2, Col 2: Alignment -->
                    <div>
                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                            {{ t('sheet.fieldAlignment') }}
                        </label>
                        <select
                            v-if="!customAlignmentMode"
                            v-model="selectedAlignmentOption"
                            :disabled="!canEdit"
                            class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                        >
                            <option value="">{{ t('sheet.fieldAlignmentSelectPlaceholder') }}</option>
                            <option v-for="opt in alignmentOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                            <option v-if="canEdit" value="__custom__">{{ t('sheet.customOption') }}</option>
                        </select>
                        <div v-else class="flex items-center gap-1">
                            <input
                                v-model="form.data.alignment"
                                :disabled="!canEdit"
                                type="text"
                                dir="auto"
                                :placeholder="t('sheet.fieldAlignmentCustomPlaceholder')"
                                class="fantasy-input w-full px-2.5 py-2 rounded-xl text-xs"
                            />
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="exitCustomAlignment"
                                class="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-amber-300 cursor-pointer shrink-0"
                                :title="t('sheet.backToListTitle')"
                            >
                                <AppIcon name="x" icon-class="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    <!-- Row 2, Col 3: Experience Points (XP) & Progress Bar -->
                    <div class="space-y-1.5">
                        <div class="flex items-center justify-between gap-1.5">
                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                {{ t('sheet.fieldXp') }}
                            </label>
                            <span class="text-[10px] font-semibold text-amber-300">
                                {{ isRtl ? xpInfo.tier_fa : t('classSystem.tierLabel', { tier: xpInfo.tier }) }}
                            </span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <input
                                v-model.number="form.data.xp"
                                :disabled="!canEdit"
                                type="number"
                                dir="ltr"
                                min="0"
                                step="10"
                                class="fantasy-input flex-1 min-w-0 px-3 py-1.5 rounded-xl text-xs font-mono font-bold tabular-nums"
                            />
                            <button
                                v-if="canEdit && !statsLocked && totalCharacterLevel < levelInputBounds.max"
                                type="button"
                                @click="levelUpOpen = true"
                                class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer shrink-0 flex items-center gap-1"
                                :class="
                                    isXpLevelUpReady
                                        ? 'bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 shadow-[0_0_15px_rgba(52,211,153,0.55)] animate-pulse'
                                        : 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300'
                                "
                            >
                                <AppIcon name="sparkles" icon-class="w-3 h-3" />
                                <span>
                                    {{ isXpLevelUpReady ? t('classSystem.levelUpReadyBtn') : t('classSystem.levelUpManualBtn') }}
                                </span>
                            </button>
                        </div>
                        <!-- Slim XP Bar -->
                        <div class="space-y-1">
                            <div dir="ltr" class="w-full h-1.5 rounded-full bg-slate-900 border border-slate-800/80 overflow-hidden">
                                <div
                                    class="h-full rounded-full transition-all duration-300"
                                    :class="isXpLevelUpReady ? 'bg-emerald-400' : 'bg-gradient-to-r from-amber-500 to-amber-300'"
                                    :style="{ width: xpInfo.progressPercent + '%' }"
                                ></div>
                            </div>
                            <div class="flex items-center justify-between gap-2 text-[10px] text-slate-400">
                                <span v-if="xpInfo.nextLevelXp !== null" dir="ltr" class="font-mono tabular-nums inline-block">
                                    {{ t('classSystem.xpNextLabel', { remaining: xpInfo.xpToNextLevel, next: xpInfo.level + 1 }) }}
                                </span>
                                <span v-else class="text-amber-300 font-semibold">
                                    {{ t('classSystem.xpMaxLevel') }}
                                </span>
                                <span dir="ltr" class="font-mono tabular-nums text-slate-500 inline-block">
                                    {{ xpInfo.progressPercent }}%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Active Conditions Bar (All 15 Official D&D 5e Conditions) -->
            <div class="relative z-10 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-start">
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
                    {{ t('sheet.conditionsLabel') }}:
                </span>

                <select
                    v-if="canEdit && availableConditions.length > 0"
                    :value="''"
                    @change="addCondition($event.target.value); $event.target.value = ''"
                    class="fantasy-input px-2.5 py-1 rounded-xl text-xs bg-slate-950/90 border-slate-700/80"
                >
                    <option value="" disabled>{{ t('sheet.addConditionPlaceholder') }}</option>
                    <option v-for="cond in availableConditions" :key="cond" :value="cond">
                        {{ conditionLabel(cond) }}
                    </option>
                </select>

                <!-- Quick Exhaustion Level 0–6 Stepper -->
                <div
                    v-if="canEdit"
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs"
                >
                    <span class="text-[11px] font-semibold text-slate-300">
                        {{ t('rulesSystem.exhaustionQuickLabel') }}
                    </span>
                    <div dir="ltr" class="inline-flex items-center gap-1 font-mono text-[11px]">
                        <button
                            type="button"
                            :disabled="(form.data.exhaustion_level || 0) <= 0"
                            @click="setExhaustionLevel((form.data.exhaustion_level || 0) - 1)"
                            class="px-1 text-slate-300 hover:text-white cursor-pointer disabled:opacity-35"
                        >
                            −
                        </button>
                        <strong class="text-amber-300 tabular-nums">
                            {{ form.data.exhaustion_level || 0 }}
                        </strong>
                        <button
                            type="button"
                            :disabled="(form.data.exhaustion_level || 0) >= 6"
                            @click="setExhaustionLevel((form.data.exhaustion_level || 0) + 1)"
                            class="px-1 text-slate-300 hover:text-white cursor-pointer disabled:opacity-35"
                        >
                            +
                        </button>
                    </div>
                </div>

                <span
                    v-if="form.data.conditions.length === 0"
                    class="text-xs text-slate-500 italic"
                >
                    {{ t('sheet.noConditionsActive') }}
                </span>

                <div
                    v-for="cond in form.data.conditions"
                    :key="cond"
                    :title="conditionEffect(cond)"
                    class="group relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs font-semibold"
                >
                    <span>{{ conditionLabel(cond) }}</span>

                    <div
                        v-if="cond === 'exhaustion'"
                        dir="ltr"
                        class="inline-flex items-center gap-1 ps-1 border-s border-rose-500/35 font-mono text-[10px]"
                    >
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="adjustExhaustion(-1)"
                            class="hover:text-white px-0.5 cursor-pointer"
                        >
                            −
                        </button>
                        <span class="font-bold text-amber-300 tabular-nums">
                            {{ t('sheet.exhaustionLevelLabel', { level: form.data.exhaustion_level || 1 }) }}
                        </span>
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="adjustExhaustion(1)"
                            class="hover:text-white px-0.5 cursor-pointer"
                        >
                            +
                        </button>
                    </div>

                    <button
                        v-if="canEdit"
                        type="button"
                        @click="removeCondition(cond)"
                        class="text-rose-300 hover:text-white cursor-pointer"
                        :aria-label="conditionLabel(cond)"
                    >
                        <AppIcon name="x" icon-class="w-3 h-3" />
                    </button>
                </div>
            </div>
        </section>

        <!-- Concentration Save Required Prompt -->
        <section
            v-if="concentrationPrompt && form.data.concentration_spell"
            class="rounded-2xl p-4 bg-gradient-to-r from-violet-500/20 via-slate-900/95 to-amber-500/10 border border-violet-400/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-start shadow-[0_12px_30px_-14px_rgba(167,139,250,0.5)]"
            role="alert"
        >
            <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="text-xs font-extrabold uppercase tracking-wider text-violet-200">
                        {{ t('rulesSystem.concCheckTitle') }}
                    </span>
                    <span
                        dir="ltr"
                        class="text-[11px] font-mono font-extrabold px-2 py-0.5 rounded-full bg-violet-500/25 border border-violet-300/50 text-white inline-block"
                    >
                        {{ t('rulesSystem.concDcBadge', { dc: concentrationPrompt.dc }) }}
                    </span>
                    <span
                        v-if="concentrationPrompt.advantage"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-200"
                    >
                        {{ t('rulesSystem.concWarCasterAdv') }}
                    </span>
                </div>
                <p class="text-xs text-slate-200">
                    {{
                        t('rulesSystem.concCheckSubtitle', {
                            dmg: concentrationPrompt.damageTaken,
                            spell: localizeItemName(form.data.concentration_spell),
                        })
                    }}
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <button
                    type="button"
                    @click="rollConcentrationSave"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-slate-950 font-bold text-xs transition cursor-pointer"
                >
                    <AppIcon name="d20" icon-class="w-4 h-4" />
                    <span>{{ t('rulesSystem.concRollBtn') }}</span>
                </button>
                <button
                    v-if="concentrationPrompt.failed"
                    type="button"
                    @click="dropConcentration"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs transition cursor-pointer"
                >
                    <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('rulesSystem.concFailedDropBtn') }}</span>
                </button>
                <button
                    type="button"
                    @click="concentrationPrompt = null"
                    class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                    :aria-label="t('common.cancel')"
                >
                    <AppIcon name="x" icon-class="w-4 h-4" />
                </button>
            </div>
        </section>

        <!-- 3-Page Official D&D 5e Tabs -->
        <section class="fantasy-card rounded-3xl overflow-hidden border border-slate-800/90">
            <div
                class="grid grid-cols-1 sm:grid-cols-3 border-b border-slate-800/90 bg-slate-950/60 p-2 sm:px-5 sm:pb-0 sm:pt-3 gap-1.5"
                role="tablist"
            >
                <button
                    v-for="tab in pageTabs"
                    :key="tab.key"
                    type="button"
                    role="tab"
                    :aria-selected="activeTab === tab.key"
                    @click="activeTab = tab.key"
                    class="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-xs sm:text-sm font-bold border sm:border-0 sm:border-b-2 transition cursor-pointer"
                    :class="
                        activeTab === tab.key
                            ? 'bg-slate-900/90 border-amber-500/40 sm:border-amber-400 text-amber-300'
                            : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    "
                >
                    <AppIcon :name="tab.icon" icon-class="w-4 h-4 shrink-0" />
                    <span>{{ tab.label }}</span>
                    <span
                        v-if="tab.badge"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold tabular-nums px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-300 inline-block shrink-0"
                    >
                        {{ tab.badge }}
                    </span>
                    <NewUnlockBadge
                        v-if="tab.newCount > 0"
                        :count="tab.newCount"
                        :pulse="true"
                    />
                </button>
            </div>

            <!-- Post-Level-Up Summary Banner -->
            <div
                v-if="postLevelUpBanner"
                class="mx-4 sm:mx-6 mt-4 rounded-2xl bg-emerald-500/12 border border-emerald-400/45 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 text-start"
            >
                <div class="flex items-center gap-2 min-w-0">
                    <NewUnlockBadge :pulse="true" />
                    <span class="text-xs sm:text-sm font-bold text-emerald-100 leading-snug">
                        {{ postLevelUpBanner.message }}
                    </span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <button
                        v-if="postLevelUpBanner.spellCount > 0"
                        type="button"
                        @click="openNewSpellsPicker"
                        class="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition cursor-pointer"
                    >
                        {{ t('unlocks.viewNewSpellsBtn') }}
                    </button>
                    <button
                        v-if="postLevelUpBanner.featureCount > 0"
                        type="button"
                        @click="activeTab = 'core'; postLevelUpBanner = null"
                        class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition cursor-pointer"
                    >
                        {{ t('unlocks.viewNewFeaturesBtn') }}
                    </button>
                    <button
                        type="button"
                        @click="postLevelUpBanner = null"
                        class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                        :aria-label="t('common.cancel')"
                    >
                        <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            <div class="p-4 sm:p-6">
                <!-- Page 1: Core Character Sheet -->
                <SheetCoreTab
                    v-show="activeTab === 'core'"
                    :data="form.data"
                    :level="Number(form.level) || 1"
                    :prof-bonus="profBonus"
                    :can-edit="canEdit"
                    :stats-locked="statsLocked"
                    :equipped-weapons="equippedWeapons"
                    :primary-action-locked="hasPrimaryActionDrafted"
                    :race="form.race"
                    :sheet-proxy="sheetProxy"
                    :in-active-combat="Boolean(activeCombat)"
                    :can-draft-combat-action="isMyCombatTurn && !hasPrimaryActionDrafted"
                    @dismiss-unlock="handleDismissUnlock"
                    @clear-unlock-category="handleClearUnlockCategory"
                    @roll-ability="rollAbility"
                    @roll-saving-throw="rollSavingThrow"
                    @roll-skill="rollSkill"
                    @roll-initiative="rollInitiative"
                    @adjust-hp="adjustHp"
                    @apply-hp-delta="applyHpDelta"
                    @open-short-rest="shortRestOpen = true"
                    @roll-death-save="rollDeathSave"
                    @toggle-death-save="toggleDeathSavePip"
                    @roll-weapon="rollWeapon"
                    @roll-custom="rollCustom"
                    @open-item-picker="itemPickerOpen = true"
                    @adjust-equipment-qty="adjustEquipmentQty"
                    @toggle-equipment-equipped="toggleEquipmentEquipped"
                    @toggle-equipment-proficient="toggleEquipmentProficient"
                    @toggle-equipment-silvered="toggleEquipmentSilvered"
                    @toggle-two-handed="toggleEquipmentTwoHanded"
                    @use-consumable="useConsumableItem"
                    @remove-equipment-item="removeEquipmentItem"
                    @add-weapon-buff="handleAddWeaponBuff"
                    @remove-weapon-buff="handleRemoveWeaponBuff"
                    @adjust-item-charge="adjustItemCharge"
                    @recharge-item="rechargeItem"
                    @roll-class-resource="rollClassResource"
                    @toggle-rage="toggleBarbarianRage"
                    @roll-unarmed-strike="rollUnarmedStrike"
                    @use-lay-on-hands="useLayOnHands"
                    @roll-divine-smite="rollDivineSmite"
                    @roll-breath-weapon="rollBreathWeapon"
                    @open-feats-modal="featsOpen = true"
                    @remove-feat="removeFeat"
                    @roll-feature="handleRollFeature"
                    @spend-sorcery-points="spendSorceryPoints"
                    @open-class-manager="canEdit && (classManagerOpen = true)"
                    @add-infusion="addInfusion"
                    @remove-infusion="removeInfusion"
                    @toggle-infusion-active="toggleInfusionActive"
                    @update-infusion-target="updateInfusionTarget"
                    @update-pact-boon="updatePactBoon"
                    @add-invocation="addInvocation"
                    @remove-invocation="removeInvocation"
                    @add-at-will-spell="addAtWillSpellFromInvocation"
                />

                <!-- Page 2: Appearance & Backstory -->
                <SheetLoreTab
                    v-show="activeTab === 'lore'"
                    :data="form.data"
                    :can-edit="canEdit"
                />

                <!-- Page 3: Spellcasting -->
                <SheetSpellcastingTab
                    v-show="activeTab === 'spellcasting'"
                    :data="form.data"
                    :spell-stats="spellStats"
                    :sorted-spells="sortedSpells"
                    :total-level="Number(form.level) || 1"
                    :sheet-proxy="sheetProxy"
                    :can-edit="canEdit"
                    :primary-action-locked="hasPrimaryActionDrafted || hasRemainingExtraAttacks"
                    @dismiss-unlock="handleDismissUnlock"
                    @clear-unlock-category="handleClearUnlockCategory"
                    @select-casting-ability="selectCastingAbility"
                    @set-slot-max="setSlotMax"
                    @toggle-slot-pip="toggleSpellSlotPip"
                    @toggle-pact-slot-pip="togglePactSlotPip"
                    @auto-fill-slots="autoFillSpellSlots"
                    @sync-slots-from-classes="syncSlotsFromClasses"
                    @open-spell-picker="spellPickerOpen = true"
                    @roll-spell-attack-bonus="rollSpellAttackBonus"
                    @cast-spell="castSpell"
                    @remove-spell="removeSpell"
                    @drop-concentration="dropConcentration"
                />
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
            :spellcasting-class="form.data.spellbook?.spellcasting_class || ''"
            :character-level="Number(form.level) || 1"
            :class-entries="form.data.classes || []"
            :sheet-proxy="sheetProxy"
            :initial-filter-new="spellPickerFilterNew"
            @close="spellPickerOpen = false; spellPickerFilterNew = false"
            @add="addSpell"
            @dismiss-unlock="handleDismissUnlock"
            @clear-unlock-category="handleClearUnlockCategory"
        />

        <!-- Short & Long Rest Modal -->
        <RestModal
            :open="restModalOpen"
            :initial-tab="restModalTab"
            :default-sides="inferredHitDie"
            :con-mod="getAbilityModifier(form.data.stats.con)"
            :total-hit-dice="totalHitDiceCount"
            :spent-hit-dice="Number(form.data.hit_dice?.spent) || 0"
            :current-hp="Number(form.data.hp?.current) || 0"
            :max-hp="Number(form.data.hp?.max) || 1"
            :exhaustion-level="Number(form.data.exhaustion_level) || 0"
            :has-durable="existingFeatIds.includes('durable')"
            @close="restModalOpen = false"
            @roll-one-hit-die="rollOneShortRestHitDie"
            @finish-short-rest="completeShortRestResources"
            @confirm-long-rest="executeLongRest"
        />

        <!-- Quick Rules Reference Drawer -->
        <RulesReferenceDrawer
            :open="rulesDrawerOpen"
            @close="rulesDrawerOpen = false"
        />

        <!-- Class & Multiclass Manager Modal -->
        <ClassManagerModal
            :open="classManagerOpen"
            :classes="form.data.classes || []"
            :custom-class-text="form.class"
            :stats="form.data.stats"
            :can-edit="canEdit"
            :stats-locked="statsLocked"
            :min-level="levelInputBounds.min"
            :max-level="levelInputBounds.max"
            @close="classManagerOpen = false"
            @apply="applyClassSetup"
        />

        <!-- Guided Level-Up Assistant Modal -->
        <LevelUpModal
            :open="levelUpOpen"
            :classes="form.data.classes || []"
            :stats="form.data.stats"
            :hp="form.data.hp"
            :can-edit="canEdit"
            :stats-locked="statsLocked"
            :max-level="levelInputBounds.max"
            :feat-context="featContext"
            :existing-feat-ids="existingFeatIds"
            @close="levelUpOpen = false"
            @confirm="applyLevelUp"
            @roll-hit-die="rollLevelUpHitDie"
        />

        <!-- Guided Character Creation Wizard -->
        <CharacterWizardModal
            :open="wizardOpen"
            :campaign-id="form.campaign_id ? Number(form.campaign_id) : null"
            :min-level="levelInputBounds.min"
            :max-level="levelInputBounds.max"
            @close="wizardOpen = false"
        />

        <!-- Race, Background & Languages Reference / Quick Picker -->
        <RaceBackgroundPickerModal
            :open="raceBgPickerOpen"
            :initial-tab="raceBgPickerTab"
            :can-edit="canEdit"
            @close="raceBgPickerOpen = false"
            @apply-race="applyPickedRace"
            @apply-background="applyPickedBackground"
        />

        <!-- Official Feats Compendium Modal -->
        <FeatsModal
            :open="featsOpen"
            :feat-context="featContext"
            :existing-feat-ids="existingFeatIds"
            :total-level="totalCharacterLevel"
            :stats-locked="statsLocked"
            :sheet-proxy="sheetProxy"
            @close="featsOpen = false"
            @select="handleSelectFeat"
            @dismiss-unlock="handleDismissUnlock"
            @clear-unlock-category="handleClearUnlockCategory"
        />
        <!-- Portrait Lightbox Preview -->
        <ImageLightboxModal
            :open="avatarPreviewOpen && Boolean(avatarUrl)"
            :src="avatarUrl || ''"
            :title="form.name || ''"
            @close="avatarPreviewOpen = false"
        />

        <!-- Multi-Element Spell Damage Picker Modal (e.g. Chromatic Orb) -->
        <Teleport to="body">
            <div
                v-if="elementPicker.open"
                class="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                @click.self="closeElementPicker"
            >
                <div class="fantasy-card w-full max-w-sm rounded-2xl border border-violet-400/45 bg-slate-950 p-5 space-y-4 text-start shadow-2xl">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <h3 class="font-display text-base font-bold text-violet-200">
                                {{ t('traits.multiElementTitle') }}
                            </h3>
                            <p class="text-xs text-slate-400 mt-0.5">
                                {{ t('traits.multiElementSubtitle', { name: elementPicker.spellName }) }}
                            </p>
                        </div>
                        <button
                            type="button"
                            @click="closeElementPicker"
                            class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                        >
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        <button
                            v-for="el in elementPicker.options"
                            :key="el"
                            type="button"
                            @click="confirmElementChoice(el)"
                            class="px-3.5 py-2 rounded-xl bg-violet-500/15 hover:bg-violet-500 border border-violet-400/45 text-violet-200 hover:text-white text-xs font-bold transition cursor-pointer"
                        >
                            {{ localizeDamageType(el) }}
                        </button>
                    </div>
                </div>
            </div>
        </Teleport>

        <!-- Single-Weapon Buff Target & Element Picker Modal -->
        <Teleport to="body">
            <div
                v-if="weaponBuffPicker.open"
                class="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                @click.self="weaponBuffPicker.open = false"
            >
                <div class="fantasy-card w-full max-w-sm rounded-2xl border border-orange-400/45 bg-slate-950 p-5 space-y-3 text-start shadow-2xl">
                    <div class="flex items-center justify-between gap-2">
                        <h3 class="text-sm font-bold text-orange-300">{{ weaponBuffPicker.title }}</h3>
                        <button type="button" @click="weaponBuffPicker.open = false" class="p-1 text-slate-400 hover:text-white cursor-pointer">
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div v-if="weaponBuffPicker.elements.length > 0" class="space-y-1.5">
                        <span class="text-[11px] font-semibold text-slate-300">{{ t('weaponBuffs.chooseElementLabel') }}</span>
                        <div class="flex flex-wrap gap-1.5">
                            <button
                                v-for="el in weaponBuffPicker.elements"
                                :key="'wb-el-' + el"
                                type="button"
                                @click="weaponBuffPicker.chosenElement = el"
                                class="px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer transition"
                                :class="
                                    weaponBuffPicker.chosenElement === el
                                        ? 'bg-orange-500/25 border-orange-400 text-orange-200'
                                        : 'bg-slate-900 border-slate-700 text-slate-300'
                                "
                            >
                                {{ localizeDamageType(el) }}
                            </button>
                        </div>
                    </div>

                    <div class="space-y-1.5">
                        <span class="text-[11px] font-semibold text-slate-300">{{ t('weaponBuffs.chooseWeaponLabel') }}</span>
                        <div class="space-y-1.5">
                            <button
                                v-for="wp in equippedWeapons"
                                :key="'wb-wp-' + wp.uid"
                                type="button"
                                @click="confirmWeaponBuffPicker(wp.uid)"
                                class="w-full text-start px-3 py-2 rounded-xl bg-slate-900 hover:bg-orange-500/20 border border-slate-700 hover:border-orange-400/60 text-xs font-bold text-white transition cursor-pointer"
                            >
                                {{ localizeItemName(wp) }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    </form>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, onBeforeUnmount, onUnmounted, watch, inject } from 'vue';
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router';
import api from '../api';
import { compressImageForUpload } from '../utils/imageCompress';
import AppIcon from '../components/AppIcon.vue';
import CombatQueueStrip from '../components/CombatQueueStrip.vue';
import SheetCoreTab from '../components/SheetCoreTab.vue';
import SheetLoreTab from '../components/SheetLoreTab.vue';
import SheetSpellcastingTab from '../components/SheetSpellcastingTab.vue';
import DiceRoller from '../components/DiceRoller.vue';
import CampaignRollFeed from '../components/CampaignRollFeed.vue';
import ItemPickerModal from '../components/ItemPickerModal.vue';
import SpellPickerModal from '../components/SpellPickerModal.vue';
import RestModal from '../components/RestModal.vue';
import RulesReferenceDrawer from '../components/RulesReferenceDrawer.vue';
import ClassManagerModal from '../components/ClassManagerModal.vue';
import LevelUpModal from '../components/LevelUpModal.vue';
import CharacterWizardModal from '../components/CharacterWizardModal.vue';
import RaceBackgroundPickerModal from '../components/RaceBackgroundPickerModal.vue';
import FeatsModal from '../components/FeatsModal.vue';
import ImageLightboxModal from '../components/ImageLightboxModal.vue';
import NewUnlockBadge from '../components/NewUnlockBadge.vue';
import { applyFeatToSheetData } from '../utils/featEffects';
import {
    getWeaponBuffFromSpell,
    removeBuffsForSpell,
    consumeOnHitBuffs,
} from '../utils/weaponBuffs';
import {
    normalizeItemCharges,
    rechargeSingleItem,
    rechargeItemsForRest,
} from '../utils/itemCharges';
import {
    computeLevelUpHighlights,
    getNewCounts,
    dismissSingle,
    clearCategory,
} from '../utils/newUnlocks';
import { YADOLLAH_SPELLS } from '../data/yadollahSpells';
import { YADOLLAH_RACES } from '../data/yadollahRacesBackgrounds';
import {
    calculateConcentrationSave,
    doesConditionBreakConcentration,
    calculateLongRestRecovery,
} from '../data/yadollahRules';
import { useI18n } from '../composables/useI18n';
import {
    findClassByIdOrName,
    getLevelFromXp,
    calculateHitDiceAndHp,
    calculateSpellSlots,
} from '../data/yadollahClasses';
import {
    parseClassStringToEntries,
    formatClassesSummaryString,
    getTotalClassLevel,
    getClassDisplayBadges,
    buildClassResources,
    computeAttacksPerAction,
} from '../utils/classUtils';
import { calculateWeaponStats, parseDiceExpression } from '../utils/combatCalc';
import {
    CONDITION_KEYS,
    createDefaultSheetData,
    normalizeSheetData,
    getAbilityModifier,
    getProficiencyBonus,
    getSavingThrowTotal,
    getSkillTotal,
    getPassivePerception,
    getInitiativeTotal,
} from '../utils/sheetNormalizer';
import {
    inferDefaultCastingAbility,
    inferDefaultCastingAbilityFromClasses,
    getDefaultSpellSlots,
    inferHitDieSides,
    normalizeSpellbook,
    resolveEffectivePactMagic,
    resolveSpellSlotUsage,
    syncSpellSlotsFromClasses,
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
    canonicalBackground,
    canonicalAlignment,
    conditionLabel,
    conditionEffect,
    raceOptions,
    classOptions,
    backgroundOptions,
    alignmentOptions,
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
const isHydrated = ref(false);
const saveStatus = ref('saved'); // 'saved' | 'unsaved' | 'saving' | 'error'
const lastSavedSnapshot = ref('');
let autoSaveTimer = null;
let pendingResave = false;
let activeSavePromise = null;
let lastSaveRejected422 = false;

const syncLegacyMirrors = () => {
    if (Array.isArray(form.data.classes) && form.data.classes.length > 0) {
        form.class = formatClassesSummaryString(form.data.classes, form.class);
        form.level = getTotalClassLevel(form.data.classes, form.level);
    }
    form.data.notes = form.data.features_traits;
    form.data.inventory = form.data.equipment_notes;
};

const serializeEditableSheet = () => {
    return JSON.stringify({
        name: form.name,
        race: form.race,
        class: form.class,
        level: Number(form.level) || 1,
        campaign_id: form.campaign_id ?? null,
        data: form.data,
    });
};

const isSheetDirty = computed(
    () =>
        !isCreate.value &&
        isHydrated.value &&
        canEdit.value &&
        serializeEditableSheet() !== lastSavedSnapshot.value
);

const clearAutoSaveTimer = () => {
    if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
        autoSaveTimer = null;
    }
};

const scheduleAutoSave = (delayMs = 1500) => {
    clearAutoSaveTimer();
    if (isCreate.value || !isHydrated.value || !canEdit.value) return;
    autoSaveTimer = setTimeout(() => {
        autoSaveTimer = null;
        if (serializeEditableSheet() !== lastSavedSnapshot.value) {
            performSave({ silent: true });
        } else if (saveStatus.value === 'unsaved') {
            saveStatus.value = 'saved';
        }
    }, delayMs);
};
const canEdit = ref(true);
const ownerName = ref('');
const campaignTitle = ref('');
const sheetCampaignMeta = ref(null);
const avatarUrl = ref(null);
const uploadingAvatar = ref(false);
const avatarPreviewOpen = ref(false);
const avatarInputRef = ref(null);
const availableCampaigns = ref([]);

const activeTab = ref('core');
const itemPickerOpen = ref(false);
const spellPickerOpen = ref(false);
const spellPickerFilterNew = ref(false);
const postLevelUpBanner = ref(null);
let highlightsSaveTimer = null;
const restModalOpen = ref(false);
const restModalTab = ref('short');
const rulesDrawerOpen = ref(false);
const concentrationPrompt = ref(null);
const classManagerOpen = ref(false);
const levelUpOpen = ref(false);
const wizardOpen = ref(false);
const raceBgPickerOpen = ref(false);
const raceBgPickerTab = ref('races');
const featsOpen = ref(false);
const manualCastingAbility = ref(false);

const customRaceMode = ref(false);
const customClassMode = ref(false);
const customBackgroundMode = ref(false);
const customAlignmentMode = ref(false);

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

const form = reactive({
    name: '',
    race: '',
    class: '',
    level: 1,
    campaign_id: route.query.campaign_id ? Number(route.query.campaign_id) : null,
    data: createDefaultSheetData('', 1, ''),
});

const selectedRaceOption = computed({
    get: () => canonicalRace(form.race) || '',
    set(val) {
        if (val === '__custom__') {
            customRaceMode.value = true;
            return;
        }
        form.race = val;
    },
});

const selectedClassOption = computed({
    get: () => canonicalClass(form.class) || '',
    set(val) {
        if (val === '__custom__') {
            customClassMode.value = true;
            return;
        }
        form.class = val;
    },
});

const selectedBackgroundOption = computed({
    get: () => canonicalBackground(form.data.background) || '',
    set(val) {
        if (val === '__custom__') {
            customBackgroundMode.value = true;
            return;
        }
        form.data.background = val;
    },
});

const selectedAlignmentOption = computed({
    get: () => canonicalAlignment(form.data.alignment) || '',
    set(val) {
        if (val === '__custom__') {
            customAlignmentMode.value = true;
            return;
        }
        form.data.alignment = val;
    },
});

const exitCustomRace = () => {
    form.race = canonicalRace(form.race) || '';
    customRaceMode.value = false;
};

const exitCustomClass = () => {
    form.class = canonicalClass(form.class) || '';
    customClassMode.value = false;
};

const exitCustomBackground = () => {
    form.data.background = canonicalBackground(form.data.background) || '';
    customBackgroundMode.value = false;
};

const exitCustomAlignment = () => {
    form.data.alignment = canonicalAlignment(form.data.alignment) || '';
    customAlignmentMode.value = false;
};

const availableConditions = computed(() =>
    CONDITION_KEYS.filter((c) => !form.data.conditions.includes(c))
);

const addCondition = (cond) => {
    if (!canEdit.value || !cond || form.data.conditions.includes(cond)) return;
    form.data.conditions.push(cond);
    if (cond === 'exhaustion' && (Number(form.data.exhaustion_level) || 0) < 1) {
        form.data.exhaustion_level = 1;
    }
};

const removeCondition = (cond) => {
    if (!canEdit.value) return;
    form.data.conditions = form.data.conditions.filter((c) => c !== cond);
    if (cond === 'exhaustion') {
        form.data.exhaustion_level = 0;
    }
};

const adjustExhaustion = (delta) => {
    if (!canEdit.value) return;
    const next = Math.max(1, Math.min(6, (Number(form.data.exhaustion_level) || 1) + delta));
    form.data.exhaustion_level = next;
};

const setExhaustionLevel = (nextRaw) => {
    if (!canEdit.value) return;
    const next = Math.max(0, Math.min(6, Math.trunc(Number(nextRaw) || 0)));
    form.data.exhaustion_level = next;
    if (next > 0 && !form.data.conditions.includes('exhaustion')) {
        form.data.conditions.push('exhaustion');
    } else if (next === 0 && form.data.conditions.includes('exhaustion')) {
        form.data.conditions = form.data.conditions.filter((c) => c !== 'exhaustion');
    }
};

const resetForm = () => {
    const defaultPlayer = currentUser.value?.name || '';
    form.name = '';
    form.race = '';
    form.class = '';
    form.level = 1;
    form.campaign_id = route.query.campaign_id ? Number(route.query.campaign_id) : null;
    form.data = createDefaultSheetData('', 1, defaultPlayer);
    ownerName.value = defaultPlayer;
    campaignTitle.value = '';
    savedMessage.value = '';
    customRaceMode.value = false;
    customClassMode.value = false;
    customBackgroundMode.value = false;
    customAlignmentMode.value = false;
    manualCastingAbility.value = false;
};

const profBonus = computed(() => getProficiencyBonus(form.level));

const classDisplayBadges = computed(() =>
    getClassDisplayBadges(form.data.classes || [], { isRtl: isRtl.value })
);

const totalCharacterLevel = computed(() =>
    Array.isArray(form.data.classes) && form.data.classes.length > 0
        ? getTotalClassLevel(form.data.classes, form.level)
        : Math.max(1, Math.min(20, Number(form.level) || 1))
);

const xpInfo = computed(() => getLevelFromXp(form.data.xp));

const isXpLevelUpReady = computed(
    () => xpInfo.value.level > totalCharacterLevel.value && totalCharacterLevel.value < 20
);

const passivePerception = computed(() =>
    getPassivePerception(
        form.data.stats,
        form.data.skills,
        profBonus.value,
        form.data.passive_perception_bonus
    )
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

const sheetProxy = computed(() => ({
    class: form.class,
    level: Number(form.level) || 1,
    race: form.race,
    data: form.data,
}));

const newUnlockCounts = computed(() => getNewCounts(sheetProxy.value));

const scheduleHighlightsSave = () => {
    if (isCreate.value || !canEdit.value || !route.params.id) return;
    scheduleAutoSave(450);
};

const handleDismissUnlock = ({ category, id }) => {
    if (!canEdit.value) return;
    dismissSingle(sheetProxy.value, category, id);
    scheduleHighlightsSave();
};

const handleClearUnlockCategory = (category) => {
    if (!canEdit.value) return;
    clearCategory(sheetProxy.value, category);
    scheduleHighlightsSave();
};

const openNewSpellsPicker = () => {
    spellPickerFilterNew.value = true;
    spellPickerOpen.value = true;
    postLevelUpBanner.value = null;
};

const pageTabs = computed(() => {
    const spellCount = sortedSpells.value.length;
    const c = newUnlockCounts.value;
    return [
        {
            key: 'core',
            label: t('sheet.tabPage1'),
            icon: 'shield',
            badge: '',
            newCount: c.features + c.infusions + c.invocations + c.disciplines + c.maneuvers + c.metamagic,
        },
        { key: 'lore', label: t('sheet.tabPage2'), icon: 'scroll', badge: '', newCount: 0 },
        {
            key: 'spellcasting',
            label: t('sheet.tabPage3'),
            icon: 'sparkles',
            badge: spellCount ? String(spellCount) : '',
            newCount: c.spells,
        },
    ];
});

const spellStats = computed(() =>
    calculateSpellcastingStats({
        class: form.data.classes?.[0]?.classId || canonicalClass(form.class) || form.class,
        level: totalCharacterLevel.value,
        data: form.data,
    })
);

const inferredHitDie = computed(() =>
    inferHitDieSides(
        form.data.classes?.[0]?.classId || canonicalClass(form.class) || form.class
    )
);

const adjustHp = (delta) => {
    form.data.hp.current = Math.max(0, (Number(form.data.hp.current) || 0) + delta);
    scheduleCombatHpSync({ immediate: false });
};

const triggerConcentrationCheck = (damageTaken) => {
    if (!canEdit.value || !form.data.concentration_spell || damageTaken <= 0) return;
    const res = calculateConcentrationSave(damageTaken, {
        hasWarCaster: existingFeatIds.value.includes('war-caster'),
    });
    if (res.triggered) {
        concentrationPrompt.value = {
            ...res,
            failed: false,
        };
    }
};

const rollConcentrationSave = () => {
    if (!concentrationPrompt.value) return;
    const bonus = getSavingThrowTotal(
        form.data.stats,
        form.data.saving_throws,
        'con',
        profBonus.value
    );
    const mode = concentrationPrompt.value.advantage ? 'adv' : rollMode.value;
    const entry = createRollEntry(
        nextRollId++,
        { kind: 'saving_throw', key: 'con' },
        20,
        bonus,
        mode
    );
    commitSheetRoll(entry);

    if (entry.total >= concentrationPrompt.value.dc) {
        toast?.success(
            t('rulesSystem.concPassedToast', {
                total: entry.total,
                dc: concentrationPrompt.value.dc,
            })
        );
        concentrationPrompt.value = null;
    } else {
        concentrationPrompt.value.failed = true;
        toast?.error(
            t('rulesSystem.concFailedToast', {
                total: entry.total,
                dc: concentrationPrompt.value.dc,
            })
        );
    }
};

const applyHpDelta = ({ mode, amount }) => {
    const safeAmount = Math.max(1, Math.floor(Number(amount) || 0));
    const current = Number(form.data.hp.current) || 0;
    const max = Math.max(1, Number(form.data.hp.max) || 1);

    if (mode === 'damage') {
        // Temporary HP absorbs damage first per official D&D 5e rules
        const temp = Math.max(0, Number(form.data.hp.temp) || 0);
        const absorbed = Math.min(temp, safeAmount);
        const overflow = safeAmount - absorbed;
        form.data.hp.temp = temp - absorbed;
        form.data.hp.current = Math.max(0, current - overflow);
        triggerConcentrationCheck(safeAmount);
    } else {
        const cap = Math.max(max, current);
        form.data.hp.current = Math.min(cap, current + safeAmount);
    }
    scheduleCombatHpSync({ immediate: true });
};

const totalHitDiceCount = computed(() => {
    const matches = [...String(form.data.hit_dice?.total || '').matchAll(/(\d+)d\d+/gi)];
    if (matches.length > 0) {
        return Math.max(
            1,
            matches.reduce((sum, m) => sum + (parseInt(m[1], 10) || 0), 0)
        );
    }
    return Math.max(1, Number(form.level) || 1);
});

const openRestModal = (tab = 'short') => {
    restModalTab.value = tab;
    restModalOpen.value = true;
};

const executeLongRest = ({ fedAndHydrated = true, rechargeDawnItems = true } = {}) => {
    const recovery = calculateLongRestRecovery({
        totalHitDice: totalHitDiceCount.value,
        spentHitDice: Number(form.data.hit_dice?.spent) || 0,
        exhaustionLevel: Number(form.data.exhaustion_level) || 0,
        currentHp: Number(form.data.hp?.current) || 0,
        fedAndHydrated,
    });
    if (!recovery.canBenefit) {
        toast?.warning(t('rulesSystem.longRestZeroHpWarning'));
        return;
    }

    const max = Math.max(1, Number(form.data.hp.max) || 1);
    form.data.hp.current = max;
    form.data.hp.temp = 0;
    form.data.rage_active = false;

    if (form.data.hit_dice) {
        form.data.hit_dice.spent = recovery.newSpentHitDice;
    }

    if (recovery.newExhaustionLevel !== (Number(form.data.exhaustion_level) || 0)) {
        setExhaustionLevel(recovery.newExhaustionLevel);
    }

    if (form.data.spellbook?.slots) {
        for (let lvl = 1; lvl <= 9; lvl++) {
            const slot = form.data.spellbook.slots[String(lvl)];
            if (slot) slot.used = 0;
        }
    }
    if (form.data.spellbook?.pact_magic) {
        form.data.spellbook.pact_magic.used = 0;
    }
    if (form.data.spellbook) {
        form.data.spellbook.active_concentration = null;
    }
    form.data.concentration_spell = null;
    concentrationPrompt.value = null;
    form.data.class_resources_used = {};

    if (form.data.death_saves) {
        form.data.death_saves.successes = 0;
        form.data.death_saves.failures = 0;
    }

    const restRules = rechargeDawnItems ? ['short_rest', 'long_rest', 'dawn'] : ['short_rest', 'long_rest'];
    const recharged = rechargeItemsForRest(form.data.equipment_items, { rules: restRules });
    const rechargedLine = recharged.length
        ? ` — ${t('charges.restRechargedSummary', {
              items: recharged.map((r) => `${localizeItemName(r.item)} +${r.recovered}`).join(', '),
          })}`
        : '';

    toast?.success(
        `${t('rulesSystem.longRestExactToast', { recovered: recovery.hitDiceRecovered })}${rechargedLine}`,
        t('rest.longRestToastTitle')
    );
    scheduleCombatHpSync({ immediate: true });
};

const rollOneShortRestHitDie = ({ sides, rolled, gain }) => {
    const max = Math.max(1, Number(form.data.hp.max) || 1);
    const cur = Math.max(0, Number(form.data.hp.current) || 0);
    const cap = Math.max(max, cur);
    form.data.hp.current = Math.min(cap, cur + gain);

    if (form.data.hit_dice) {
        form.data.hit_dice.spent = Math.min(
            totalHitDiceCount.value,
            (Number(form.data.hit_dice.spent) || 0) + 1
        );
    }

    commitSheetRoll({
        id: nextRollId++,
        kind: 'hit_die',
        sides,
        mode: 'normal',
        rolls: [rolled],
        chosenIndex: 0,
        natural: rolled,
        modifier: gain - rolled,
        total: gain,
        isCrit: false,
        isFumble: false,
    });
    scheduleCombatHpSync({ immediate: true });
};

const completeShortRestResources = () => {
    if (form.data.spellbook?.pact_magic) {
        form.data.spellbook.pact_magic.used = 0;
    }

    if (form.data.class_resources_used && Array.isArray(form.data.classes)) {
        const activeRes = buildClassResources(form.data.classes, form.data.stats);
        for (const r of activeRes) {
            if (r.resetsOn === 'short_rest') {
                form.data.class_resources_used[r.key] = 0;
            }
        }
        form.data.class_resources_used.breath_weapon = 0;
        form.data.class_resources_used.hexblades_curse = 0;
        form.data.class_resources_used.superiority_dice = 0;
        for (const cf of form.data.custom_features || []) {
            if (cf?.resets_on === 'short_rest' && (cf.uid || cf.id)) {
                form.data.class_resources_used[`custom_${cf.uid || cf.id}`] = 0;
            }
        }
    }

    const rechargedShort = rechargeItemsForRest(form.data.equipment_items, { rules: ['short_rest'] });
    const rechargedShortLine = rechargedShort.length
        ? ` — ${t('charges.restRechargedSummary', {
              items: rechargedShort.map((r) => `${localizeItemName(r.item)} +${r.recovered}`).join(', '),
          })}`
        : '';

    toast?.success(`${t('rulesSystem.shortRestResourcesDoneToast')}${rechargedShortLine}`);
};

const adjustItemCharge = ({ uid, delta, value }) => {
    if (!canEdit.value || !Array.isArray(form.data.equipment_items)) return;
    const item = form.data.equipment_items.find((i) => i.uid === uid);
    if (!item?.charges) return;
    const ch = normalizeItemCharges(item.charges);
    if (!ch) return;
    const next = value !== undefined ? Number(value) : ch.current + (Number(delta) || 0);
    ch.current = Math.max(0, Math.min(ch.max, Math.floor(next)));
    item.charges = ch;
};

const rechargeItem = (uid) => {
    if (!canEdit.value || !Array.isArray(form.data.equipment_items)) return;
    const item = form.data.equipment_items.find((i) => i.uid === uid);
    if (!item?.charges) return;
    const res = rechargeSingleItem(item);
    if (!res || res.recovered <= 0) return;

    if (res.rolls.length > 0) {
        commitSheetRoll({
            id: nextRollId++,
            kind: 'class_resource',
            label: `${localizeItemName(item)} (${t('charges.rechargeBtn')})`,
            sides: res.sides || 6,
            mode: 'normal',
            rolls: res.rolls,
            chosenIndex: 0,
            natural: res.rolls.reduce((a, b) => a + b, 0),
            modifier: res.flatBonus || 0,
            total: res.rolledTotal,
            isCrit: false,
            isFumble: false,
        });
    }

    toast?.success(
        t('charges.rechargedToast', {
            name: localizeItemName(item),
            amount: res.recovered,
            current: res.after,
            max: item.charges.max,
        })
    );
};

const toggleDeathSavePip = ({ field, index }) => {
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

const setSlotMax = ({ level, max }) => {
    if (!canEdit.value || !form.data.spellbook?.slots) return;
    const key = String(level);
    const safeMax = Math.max(0, Math.min(4, Number(max) || 0));
    const currentUsed = Number(form.data.spellbook.slots[key]?.used) || 0;
    form.data.spellbook.slots[key] = {
        max: safeMax,
        used: Math.min(currentUsed, safeMax),
    };
};

const toggleSpellSlotPip = ({ level, index }) => {
    if (!canEdit.value || !form.data.spellbook?.slots) return;
    const slot = form.data.spellbook.slots[String(level)];
    if (!slot || slot.max <= 0) return;

    const available = Math.max(0, slot.max - slot.used);
    if (index <= available) {
        slot.used = slot.max - (index - 1);
    } else {
        slot.used = slot.max - index;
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

const syncSlotsFromClasses = () => {
    if (!canEdit.value || !form.data.spellbook) return;
    let entries = Array.isArray(form.data.classes) ? form.data.classes : [];
    if (entries.length === 0 && form.class) {
        entries = parseClassStringToEntries(form.class, form.level);
        if (entries.length > 0) {
            form.data.classes = entries;
        }
    }
    if (entries.length === 0) {
        autoFillSpellSlots();
        return;
    }
    const synced = syncSpellSlotsFromClasses(
        entries,
        form.data.spellbook.slots,
        form.data.spellbook.pact_magic
    );
    form.data.spellbook.slots = synced.slots;
    form.data.spellbook.pact_magic = synced.pactMagic;

    const hasStandard = Object.values(synced.slots || {}).some((s) => Number(s?.max) > 0);
    if (synced.hasPactMagic && synced.pactMagic.max > 0) {
        if (hasStandard) {
            toast?.success(
                t('spells.multiclassPactSyncedToast', {
                    count: synced.pactMagic.max,
                    level: synced.pactMagic.slot_level,
                })
            );
        } else {
            toast?.success(
                t('spells.warlockPactSyncedToast', {
                    count: synced.pactMagic.max,
                    level: synced.pactMagic.slot_level,
                })
            );
        }
        return;
    }
    toast?.success(t('classSystem.slotsSyncedToast'));
};

const togglePactSlotPip = (pipIdx) => {
    if (!canEdit.value || !form.data.spellbook) return;
    if (!form.data.spellbook.pact_magic || Number(form.data.spellbook.pact_magic.max) <= 0) {
        const resolved = resolveEffectivePactMagic(
            form.data.spellbook,
            form.data.classes,
            form.class,
            form.level
        );
        if (resolved.max > 0) {
            form.data.spellbook.pact_magic = { ...resolved };
        }
    }
    const pact = form.data.spellbook.pact_magic;
    if (!pact || pact.max <= 0) return;

    const available = Math.max(0, pact.max - (Number(pact.used) || 0));
    if (pipIdx <= available) {
        pact.used = pact.max - (pipIdx - 1);
    } else {
        pact.used = pact.max - pipIdx;
    }
};

const applyClassSetup = ({ classes, customClassText }) => {
    if (!canEdit.value) return;
    if (Array.isArray(classes) && classes.length > 0) {
        form.data.classes = classes;
        form.class = formatClassesSummaryString(classes);
        form.level = getTotalClassLevel(classes, form.level);
        if (form.data.hit_dice) {
            form.data.hit_dice.total = calculateHitDiceAndHp(
                classes,
                form.data.stats?.con ?? 10
            ).hitDiceDisplay;
        }
        if (!manualCastingAbility.value && form.data.spellbook) {
            form.data.spellbook.casting_ability = inferDefaultCastingAbilityFromClasses(
                classes,
                form.class
            );
        }
    } else {
        form.data.classes = [];
        form.class = String(customClassText || '').trim();
    }
};

const rollLevelUpHitDie = ({ sides, rolled, conMod, gain }) => {
    commitSheetRoll({
        id: nextRollId++,
        kind: 'level_up_hp',
        sides,
        mode: 'normal',
        rolls: [rolled],
        chosenIndex: 0,
        natural: rolled,
        modifier: conMod,
        total: gain,
        isCrit: false,
        isFumble: false,
    });
};

const applyLevelUp = ({
    updatedClasses,
    className,
    newClassLevel,
    hpGain,
    newMaxHp,
    newCurrentHp,
    hitDiceDisplay,
    appendFeaturesText,
    asiAlloc,
    pickedFeatPayload,
}) => {
    if (!canEdit.value || statsLocked.value) return;

    // Snapshot BEFORE mutating for v1.6.1 NEW unlock diff
    const beforeSheetSnap = {
        class: form.class,
        level: Number(form.level) || 1,
        race: form.race,
        data: JSON.parse(JSON.stringify(form.data || {})),
    };
    const beforeFeatCtxSnap = { ...featContext.value };

    form.data.classes = updatedClasses;
    form.class = formatClassesSummaryString(updatedClasses);
    form.level = getTotalClassLevel(updatedClasses, form.level);

    if (asiAlloc && typeof asiAlloc === 'object' && form.data.stats) {
        const hasBarb20 = updatedClasses.some(
            (e) => e.classId === 'barbarian' && Number(e.level) >= 20
        );
        for (const [stat, add] of Object.entries(asiAlloc)) {
            const delta = Math.max(0, Number(add) || 0);
            if (!delta || form.data.stats[stat] === undefined) continue;
            const cap = hasBarb20 && (stat === 'str' || stat === 'con') ? 24 : 20;
            form.data.stats[stat] = Math.min(cap, (Number(form.data.stats[stat]) || 10) + delta);
        }
    }

    form.data.hp.max = newMaxHp;
    form.data.hp.current = newCurrentHp;
    if (form.data.hit_dice) {
        form.data.hit_dice.total = hitDiceDisplay;
    }
    if (appendFeaturesText) {
        const existing = String(form.data.features_traits || '').trim();
        form.data.features_traits = existing
            ? `${existing}\n${appendFeaturesText}`
            : appendFeaturesText;
    }
    if (!manualCastingAbility.value && form.data.spellbook) {
        form.data.spellbook.casting_ability = inferDefaultCastingAbilityFromClasses(
            updatedClasses,
            form.class
        );
    }
    if (pickedFeatPayload) {
        handleSelectFeat(pickedFeatPayload);
    }

    // Compute & store v1.6.1 NEW unlock highlights (latest level-up only)
    const highlights = computeLevelUpHighlights({
        beforeSheet: beforeSheetSnap,
        afterSheet: {
            class: form.class,
            level: Number(form.level) || 1,
            race: form.race,
            data: form.data,
        },
        beforeFeatContext: beforeFeatCtxSnap,
        afterFeatContext: { ...featContext.value },
        pickedFeatPayload,
    });
    form.data.level_up_highlights = highlights;

    const counts = getNewCounts(sheetProxy.value);
    if (counts.total > 0) {
        const parts = [];
        if (counts.spells > 0) parts.push(t('unlocks.summarySpells', { count: counts.spells }));
        if (counts.features > 0) parts.push(t('unlocks.summaryFeatures', { count: counts.features }));
        if (counts.infusions > 0) parts.push(t('unlocks.summaryInfusions', { count: counts.infusions }));
        if (counts.invocations > 0) parts.push(t('unlocks.summaryInvocations', { count: counts.invocations }));
        if (counts.feats > 0) parts.push(t('unlocks.summaryFeats', { count: counts.feats }));
        postLevelUpBanner.value = {
            spellCount: counts.spells,
            featureCount: counts.features,
            message: t('unlocks.levelUpSummaryBanner', {
                level: form.level,
                details: parts.join(' · '),
            }),
        };
    }

    scheduleHighlightsSave();

    toast?.success(
        t('classSystem.levelUpDoneToast', {
            name: className,
            level: newClassLevel,
            gain: hpGain,
        })
    );
};

const existingFeatIds = computed(() =>
    (form.data.feats || []).map((f) => f.id).filter(Boolean)
);

const featContext = computed(() => {
    const entries = form.data.classes || [];
    const resolvedClasses = entries.map((e) => findClassByIdOrName(e.classId)).filter(Boolean);
    const hasSubSpell = entries.some((e) =>
        ['eldritch-knight', 'arcane-trickster'].includes(e.subclassId)
    );
    const hasSlot = Object.values(form.data.spellbook?.slots || {}).some(
        (s) => Number(s?.max) > 0
    );
    const hasSpellcasting =
        resolvedClasses.some((c) => c.spellcasting?.type && c.spellcasting.type !== 'none') ||
        hasSubSpell ||
        hasSlot ||
        (form.data.spellbook?.prepared_spells?.length || 0) > 0;

    const armors = [];
    for (const c of resolvedClasses) {
        armors.push(...(c.armor_proficiencies || []));
    }
    const raceLower = String(form.race || '').toLowerCase();
    for (const r of YADOLLAH_RACES) {
        if (raceLower.includes(r.name.toLowerCase())) {
            armors.push(...(r.armor_proficiencies || []));
        }
        for (const s of r.subraces || []) {
            if (raceLower.includes(s.name.toLowerCase())) {
                armors.push(...(s.armor_proficiencies || []));
            }
        }
    }
    const profText = String(form.data.other_proficiencies_languages || '').toLowerCase();
    if (profText.includes('light armor')) armors.push('Light Armor');
    if (profText.includes('medium armor')) armors.push('Medium Armor');
    if (profText.includes('heavy armor')) armors.push('Heavy Armor');
    if (existingFeatIds.value.includes('lightly-armored')) armors.push('Light Armor');
    if (existingFeatIds.value.includes('moderately-armored')) armors.push('Medium Armor');
    if (existingFeatIds.value.includes('heavily-armored')) armors.push('Heavy Armor');

    const hasMartialWeaponProficiency =
        resolvedClasses.some((c) =>
            (c.weapon_proficiencies || []).some((w) => /martial/i.test(w))
        ) ||
        profText.includes('martial') ||
        existingFeatIds.value.includes('weapon-master');

    return {
        stats: form.data.stats,
        race: form.race,
        subrace: form.data.subrace || '',
        size: form.data.size || '',
        hasSpellcasting,
        armorProficiencies: Array.from(new Set(armors)),
        hasMartialWeaponProficiency,
    };
});

const handleSelectFeat = (payload) => {
    if (!canEdit.value || !payload?.feat) return;
    applyFeatToSheetData(form.data, {
        ...payload,
        totalLevel: totalCharacterLevel.value,
        statsLocked: statsLocked.value,
    });
    toast?.success(t('featsSystem.addedToast', { name: payload.feat.name }));
};

const removeFeat = (uid) => {
    if (!canEdit.value || !Array.isArray(form.data.feats)) return;
    form.data.feats = form.data.feats.filter((f) => f.uid !== uid);
};

const addInfusion = (payload) => {
    if (!canEdit.value) return;
    if (!Array.isArray(form.data.infusions)) form.data.infusions = [];
    const uid = `inf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    form.data.infusions.push({
        uid,
        id: payload.id,
        name: payload.name,
        name_fa: payload.name_fa || null,
        yadollah_page: payload.yadollah_page,
        requires_attunement: Boolean(payload.requires_attunement),
        replicated_item: payload.replicated_item || null,
        replicated_item_fa: payload.replicated_item_fa || null,
        target_item: '',
        active: false,
        summary: payload.summary,
        summary_fa: payload.summary_fa || null,
    });
    toast?.success(t('featsSystem.infusionAddedToast', { name: payload.replicated_item || payload.name }));
};

const removeInfusion = (uid) => {
    if (!canEdit.value || !Array.isArray(form.data.infusions)) return;
    form.data.infusions = form.data.infusions.filter((i) => i.uid !== uid);
};

const toggleInfusionActive = (uid) => {
    if (!canEdit.value || !Array.isArray(form.data.infusions)) return;
    const target = form.data.infusions.find((i) => i.uid === uid);
    if (target) target.active = !target.active;
};

const updateInfusionTarget = ({ uid, targetItem }) => {
    if (!canEdit.value || !Array.isArray(form.data.infusions)) return;
    const target = form.data.infusions.find((i) => i.uid === uid);
    if (target) target.target_item = targetItem;
};

const updatePactBoon = (nextBoon) => {
    if (!canEdit.value) return;
    form.data.pact_boon = nextBoon || null;
};

const addInvocation = (payload) => {
    if (!canEdit.value) return;
    if (!Array.isArray(form.data.invocations)) form.data.invocations = [];
    const uid = `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    form.data.invocations.push({
        uid,
        id: payload.id,
        name: payload.name,
        name_fa: payload.name_fa || null,
        yadollah_page: payload.yadollah_page,
        grants_spell: payload.grants_spell || null,
        summary: payload.summary,
        summary_fa: payload.summary_fa || null,
    });
    toast?.success(t('featsSystem.invocationAddedToast', { name: payload.name }));
};

const spendSorceryPoints = ({ option, cost, max }) => {
    if (!canEdit.value || !option) return;
    const spend = Math.max(1, Number(cost) || 1);
    const poolMax = Math.max(0, Number(max) || 0);
    if (!form.data.class_resources_used || typeof form.data.class_resources_used !== 'object') {
        form.data.class_resources_used = {};
    }
    const used = Math.max(0, Number(form.data.class_resources_used.sorcery_points) || 0);
    const rem = Math.max(0, poolMax - used);
    if (rem < spend) {
        toast?.warning(t('classOptions.insufficientSpToast', { cost: spend }));
        return;
    }
    form.data.class_resources_used.sorcery_points = used + spend;
    const label = isRtl.value && option.name_fa ? `${option.name} (${option.name_fa})` : option.name;
    toast?.success(t('classOptions.spentSpToast', { name: label, cost: spend }));
};

const removeInvocation = (uid) => {
    if (!canEdit.value || !Array.isArray(form.data.invocations)) return;
    form.data.invocations = form.data.invocations.filter((i) => i.uid !== uid);
};

const addAtWillSpellFromInvocation = (inv) => {
    if (!canEdit.value || !inv?.grants_spell) return;
    const targetName = String(inv.grants_spell).trim().toLowerCase();
    const match = YADOLLAH_SPELLS.find(
        (sp) => sp.name.toLowerCase() === targetName
    );
    const spellObj = match
        ? { ...match, at_will: true, source: 'invocation' }
        : {
              name: inv.grants_spell,
              level: 1,
              school: 'evocation',
              casting_time: '1 Action',
              range: 'Self',
              roll_type: 'utility',
              at_will: true,
              source: 'invocation',
              description: inv.summary,
              description_fa: inv.summary_fa,
          };

    addSpell(spellObj);
    const added = form.data.spellbook?.prepared_spells?.at(-1);
    if (added) added.at_will = true;
    toast?.success(t('featsSystem.spellAddedFromInvToast', { name: inv.grants_spell }));
};

const openRaceBgPicker = (tab = 'races') => {
    raceBgPickerTab.value = tab;
    raceBgPickerOpen.value = true;
};

const applyPickedRace = ({ resolved, appendTraits }) => {
    if (!canEdit.value || !resolved) return;
    form.race = resolved.displayName;
    customRaceMode.value = !canonicalRace(form.race);
    form.data.speed = resolved.speed;

    if (appendTraits && resolved.traits?.length) {
        const line = `[${resolved.displayName}] ${resolved.traits
            .map((tr) => (isRtl.value ? tr.name_fa : tr.name))
            .join(' · ')}`;
        const existing = String(form.data.features_traits || '').trim();
        form.data.features_traits = existing ? `${existing}\n${line}` : line;
    }
    toast?.success(
        t('raceBgPicker.appliedRaceToast', {
            name: isRtl.value ? resolved.displayName_fa : resolved.displayName,
        })
    );
};

const applyPickedBackground = ({ background, appendTraits }) => {
    if (!canEdit.value || !background) return;
    form.data.background = background.name;
    customBackgroundMode.value = !canonicalBackground(background.name);

    if (appendTraits) {
        const line = `[${background.name}] ${background.feature_name}: ${background.feature_summary_fa}`;
        const existing = String(form.data.features_traits || '').trim();
        form.data.features_traits = existing ? `${existing}\n${line}` : line;
    }
    toast?.success(
        t('raceBgPicker.appliedBackgroundToast', {
            name: isRtl.value ? background.name_fa : background.name,
        })
    );
};

const toggleBarbarianRage = (res) => {
    if (!canEdit.value) return;
    if (form.data.rage_active) {
        form.data.rage_active = false;
        toast?.info(t('classSystem.resources.rage_ended_toast'));
        scheduleCombatHpSync({ immediate: true });
        return;
    }

    if (!form.data.class_resources_used || typeof form.data.class_resources_used !== 'object') {
        form.data.class_resources_used = {};
    }
    const isUnlimited = res?.kind === 'unlimited';
    const maxUses = Number(res?.max) || 0;
    const used = Math.max(0, Number(form.data.class_resources_used.barbarian_rages) || 0);
    if (!isUnlimited && maxUses > 0 && used >= maxUses) {
        toast?.warning(t('classSystem.resources.rage_depleted_toast'));
        return;
    }

    if (!isUnlimited && maxUses > 0) {
        form.data.class_resources_used.barbarian_rages = used + 1;
    }
    form.data.rage_active = true;
    const bonus = Math.max(2, parseInt(String(res?.badgeValue || '2').replace(/[^\d]/g, ''), 10) || 2);
    toast?.success(t('classSystem.resources.rage_activated_toast', { bonus }));
    scheduleCombatHpSync({ immediate: true });
};

const rollUnarmedStrike = async () => {
    const monkEntry = (form.data.classes || []).find(
        (e) => String(e?.classId || '').toLowerCase() === 'monk'
    );
    const monkLvl = monkEntry ? Math.max(1, Math.min(20, Number(monkEntry.level) || 1)) : 1;
    const maRes = buildClassResources(form.data.classes || [], form.data.stats || {}).find(
        (r) => r.key === 'martial_arts'
    );
    const maDie = maRes?.die || '1d4';
    const parsed = parseDiceExpression(maDie);
    if (!parsed) return;

    const isPrimaryCombatAction = isMyCombatTurn.value;
    if (isPrimaryCombatAction && hasPrimaryActionDrafted.value) return;
    if (isPrimaryCombatAction && !requireCombatTargetForAttack()) return;

    const strMod = getAbilityModifier(form.data.stats?.str);
    const dexMod = getAbilityModifier(form.data.stats?.dex);
    const mod = Math.max(strMod, dexMod);
    const atkBonus = mod + profBonus.value;
    const isMagical = monkLvl >= 6;
    const label = t('classSystem.resources.unarmed_strike');

    const entry = createRollEntry(
        nextRollId++,
        { kind: 'custom_attack', label },
        20,
        atkBonus,
        rollMode.value
    );
    const expr = `${parsed.count}d${parsed.sides}${mod === 0 ? '' : mod > 0 ? `+${mod}` : `-${Math.abs(mod)}`}`;
    const dmgInfo = computeNormalAndCritDamage(expr, { isCrit: entry.isCrit });
    if (dmgInfo.display) {
        entry.pairedDamage = {
            formula: dmgInfo.display.formula,
            total: dmgInfo.display.total,
            damageType: 'Bludgeoning',
            isHealing: false,
        };
    }

    if (isPrimaryCombatAction) {
        commitSheetRoll(entry, { skipBroadcast: true });
        const atkSign = atkBonus === 0 ? '' : atkBonus > 0 ? ` + ${atkBonus}` : ` - ${Math.abs(atkBonus)}`;
        const formula = `1d20 [${entry.rolls.join(', ')}]${atkSign}${
            dmgInfo.display ? ` | ${dmgInfo.display.formula} = ${dmgInfo.display.total}` : ''
        }`;
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: label,
            action_type: 'action',
            roll_type: 'attack',
            is_weapon_attack: true,
            advantage_state: advantageStateForPayload(),
            attack_natural_d20: entry.natural,
            attack_bonus: atkBonus,
            attack_total: entry.total,
            damage_total: dmgInfo.normal ? dmgInfo.normal.total : 0,
            crit_damage_total: dmgInfo.critTotal,
            damage_type: 'Bludgeoning',
            is_magical: isMagical,
            formula,
            is_crit: entry.isCrit,
            is_fumble: entry.isFumble,
        });
        return;
    }

    commitSheetRoll(entry);
};

const rollClassResource = (res) => {
    if (!res?.die) return;
    const parsed = parseDiceExpression(String(res.die));
    if (!parsed) return;
    const isMartialArts = res.key === 'martial_arts';
    const extraMod = isMartialArts
        ? Math.max(
              getAbilityModifier(form.data.stats?.str),
              getAbilityModifier(form.data.stats?.dex)
          )
        : 0;
    const modifier = parsed.flatBonus + extraMod;
    const rolls = Array.from({ length: parsed.count }, () => randomDie(parsed.sides));
    const diceSum = rolls.reduce((sum, val) => sum + val, 0);
    const total = Math.max(0, diceSum + modifier);
    commitSheetRoll({
        id: nextRollId++,
        kind: 'class_resource',
        label: isMartialArts
            ? t('classSystem.resources.martial_arts_roll_title')
            : t('classSystem.resources.' + res.key),
        sides: parsed.sides,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: diceSum,
        modifier,
        total,
        ...(isMartialArts ? { damageType: 'Bludgeoning' } : {}),
        isCrit: false,
        isFumble: false,
    });
};

const handleRollFeature = async ({ feature, applySelfHeal = false } = {}) => {
    if (!feature?.roll_config) return;
    const cfg = feature.roll_config;
    const label = isRtl.value && feature.name_fa ? `${feature.name} (${feature.name_fa})` : feature.name;

    // Resource gate & deduction
    const cost = Math.max(0, Number(cfg.resource_cost) || 0);
    const resKey = cfg.resource_key || feature.uses_key || null;
    if (cost > 0 && resKey && feature.uses_max > 0) {
        if (!form.data.class_resources_used || typeof form.data.class_resources_used !== 'object') {
            form.data.class_resources_used = {};
        }
        const curUsed = Math.max(0, Number(form.data.class_resources_used[resKey]) || 0);
        const rem = Math.max(0, Number(feature.uses_max) - curUsed);
        if (rem < cost) {
            toast?.warning(t('features.depletedToast', { name: feature.name }));
            return;
        }
        if (canEdit.value) {
            form.data.class_resources_used[resKey] = curUsed + cost;
        }
    }

    if (cfg.kind === 'use' || cfg.kind === 'use_save') {
        const msg = cfg.dc
            ? t('features.usedWithDcToast', { name: label, ability: String(cfg.save_ability || '').toUpperCase(), dc: cfg.dc })
            : t('features.usedToast', { name: label });
        toast?.success(msg);
        if (form.campaign_id && cost > 0) {
            const costTag = resKey === 'ki_points' ? `-${cost} Ki` : `-${cost} ${resKey}`;
            api.post(`/campaigns/${form.campaign_id}/rolls`, {
                character_name: canEdit.value ? (form.name?.trim() || ownerName.value) : null,
                roll_label: label,
                formula: cfg.dc ? `${costTag} • ${String(cfg.save_ability || '').toUpperCase()} DC ${cfg.dc}` : costTag,
                total: Number(cfg.dc) || 0,
                is_crit: false,
                is_fumble: false,
                is_private: isPrivateRoll.value,
            }).then(({ data }) => {
                if (data) latestBroadcastRoll.value = data;
            }).catch(() => {});
        }
        return;
    }

    if (cfg.kind === 'flurry') {
        const parsed = cfg.dice ? parseDiceExpression(String(cfg.dice)) : null;
        if (!parsed) return;
        const mod = Number(cfg.mod_value) || 0;
        const hitBonus = Number(cfg.hit_bonus) || (mod + profBonus.value);
        const monkEntry = (form.data.classes || []).find(
            (e) => String(e?.classId || '').toLowerCase() === 'monk'
        );
        const isMagical = (Number(monkEntry?.level) || 0) >= 6;
        const dmgExpr = `${parsed.count}d${parsed.sides}${mod === 0 ? '' : mod > 0 ? `+${mod}` : `-${Math.abs(mod)}`}`;

        const strike1 = createRollEntry(nextRollId++, { kind: 'custom_attack', label: `${label} (#1)` }, 20, hitBonus, rollMode.value);
        const dmg1 = computeNormalAndCritDamage(dmgExpr, { isCrit: strike1.isCrit });
        if (dmg1.display) {
            strike1.pairedDamage = { formula: dmg1.display.formula, total: dmg1.display.total, damageType: 'Bludgeoning', isHealing: false };
        }
        commitSheetRoll(strike1);

        const strike2 = createRollEntry(nextRollId++, { kind: 'custom_attack', label: `${label} (#2)` }, 20, hitBonus, rollMode.value);
        const dmg2 = computeNormalAndCritDamage(dmgExpr, { isCrit: strike2.isCrit });
        if (dmg2.display) {
            strike2.pairedDamage = { formula: dmg2.display.formula, total: dmg2.display.total, damageType: 'Bludgeoning', isHealing: false };
        }
        commitSheetRoll(strike2);

        if (isMyCombatTurn.value && combatTargetId.value && !activeCombat.value?.pending_action) {
            const combined = (dmg1.display?.total || 0) + (dmg2.display?.total || 0);
            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: t('classSystem.resources.flurry_of_blows_label'),
                action_type: 'bonus',
                roll_type: 'damage',
                is_weapon_attack: false,
                damage_total: combined,
                damage_type: 'Bludgeoning',
                is_magical: isMagical,
                formula: `#1: d20(${strike1.natural})+${hitBonus}=${strike1.total} (${dmg1.display?.total || 0}) | #2: d20(${strike2.natural})+${hitBonus}=${strike2.total} (${dmg2.display?.total || 0})`,
                is_crit: strike1.isCrit || strike2.isCrit,
                is_fumble: strike1.isFumble && strike2.isFumble,
            });
        }
        return;
    }

    const parsed = cfg.dice ? parseDiceExpression(String(cfg.dice)) : null;
    const mod = Number(cfg.mod_value) || 0;
    const rolls = parsed ? Array.from({ length: parsed.count }, () => randomDie(parsed.sides)) : [];
    const diceSum = rolls.reduce((sum, v) => sum + v, 0);
    const flatMod = (parsed?.flatBonus || 0) + mod;
    const total = Math.max(0, diceSum + flatMod);

    if (cfg.kind === 'attack_damage') {
        const atkRoll = randomDie(20);
        const hitBonus = Number(cfg.hit_bonus) || 0;
        const atkTotal = atkRoll + hitBonus;
        const isCrit = atkRoll === 20;
        const isFumble = atkRoll === 1;
        const dmgRolls = isCrit && parsed
            ? [...rolls, ...Array.from({ length: parsed.count }, () => randomDie(parsed.sides))]
            : rolls;
        const dmgSum = dmgRolls.reduce((sum, v) => sum + v, 0);
        const dmgTotal = Math.max(0, dmgSum + flatMod);

        const entry = {
            id: nextRollId++,
            kind: 'attack_roll',
            label,
            sides: 20,
            mode: 'normal',
            rolls: [atkRoll],
            chosenIndex: 0,
            natural: atkRoll,
            modifier: hitBonus,
            total: atkTotal,
            damageTotal: dmgTotal,
            damageType: cfg.damage_type || null,
            isCrit,
            isFumble,
        };
        if (isMyCombatTurn.value && (cfg.action_economy === 'bonus' || !hasPrimaryActionDrafted.value)) {
            commitSheetRoll(entry, { skipBroadcast: true });
            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: feature.name,
                action_type: cfg.action_economy || 'action',
                action_economy: cfg.action_economy || 'action',
                roll_type: 'attack',
                is_weapon_attack: (cfg.action_economy || 'action') === 'action',
                attack_total: atkTotal,
                damage_total: dmgTotal,
                damage_type: cfg.damage_type || 'bludgeoning',
                formula: `1d20+${hitBonus} → ${cfg.dice}${flatMod >= 0 ? '+' : ''}${flatMod}`,
                is_crit: isCrit,
                is_fumble: isFumble,
            });
            return;
        }
        commitSheetRoll(entry);
        return;
    }

    if (cfg.kind === 'heal' || cfg.kind === 'pool_heal') {
        const healAmount = Math.max(1, total || mod);
        if (applySelfHeal && canEdit.value && form.data.hp) {
            const hpMax = Math.max(1, Number(form.data.hp.max) || 1);
            const cur = Math.max(0, Number(form.data.hp.current) || 0);
            form.data.hp.current = Math.min(Math.max(hpMax, cur), cur + healAmount);
            scheduleCombatHpSync({ immediate: true });
            toast?.success(t('features.healedToast', { name: feature.name, amount: healAmount }));
        }
        commitSheetRoll({
            id: nextRollId++,
            kind: 'class_resource',
            label,
            sides: parsed?.sides || 10,
            mode: 'normal',
            rolls: rolls.length ? rolls : [healAmount],
            chosenIndex: 0,
            natural: rolls.length ? diceSum : healAmount,
            modifier: rolls.length ? flatMod : 0,
            total: healAmount,
            damageType: 'Healing',
            isCrit: false,
            isFumble: false,
        });
        return;
    }

    const entry = {
        id: nextRollId++,
        kind: 'class_resource',
        label,
        sides: parsed?.sides || 6,
        mode: 'normal',
        rolls: rolls.length ? rolls : [total],
        chosenIndex: 0,
        natural: rolls.length ? diceSum : total,
        modifier: rolls.length ? flatMod : 0,
        total,
        damageType: cfg.damage_type || null,
        isCrit: false,
        isFumble: false,
    };

    if (
        cfg.kind === 'damage' &&
        isMyCombatTurn.value &&
        !hasPrimaryActionDrafted.value &&
        cfg.dc
    ) {
        commitSheetRoll(entry, { skipBroadcast: true });
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: feature.name,
            action_economy: cfg.action_economy || 'action',
            roll_type: 'save',
            attack_total: null,
            damage_total: total,
            damage_type: cfg.damage_type || null,
            save_ability: cfg.save_ability || null,
            save_dc: Number(cfg.dc) || null,
            formula: `${cfg.dice || total}${rolls.length ? ` [${rolls.join(', ')}]` : ''} • ${String(cfg.save_ability || '').toUpperCase()} DC ${cfg.dc}`,
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    commitSheetRoll(entry);
};

const addSpell = (spellPayload) => {
    if (!form.data.spellbook) {
        form.data.spellbook = normalizeSpellbook(null, form.class);
    }
    if (!Array.isArray(form.data.spellbook.prepared_spells)) {
        form.data.spellbook.prepared_spells = [];
    }

    const uid = `sp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const usesSpellMod = Boolean(spellPayload.add_casting_mod || spellPayload.add_spell_mod);
    form.data.spellbook.prepared_spells.push({
        uid,
        id: spellPayload.id || null,
        source: spellPayload.source || 'yadollah',
        name: spellPayload.name,
        name_fa: spellPayload.name_fa || null,
        level: Number(spellPayload.level) || 0,
        school: spellPayload.school || 'evocation',
        casting_time: spellPayload.casting_time || '1 Action',
        casting_time_fa: spellPayload.casting_time_fa || null,
        action_type: spellPayload.action_type || 'action',
        range: spellPayload.range || '60 ft',
        range_fa: spellPayload.range_fa || null,
        duration: spellPayload.duration || null,
        duration_fa: spellPayload.duration_fa || null,
        components: Array.isArray(spellPayload.components) ? [...spellPayload.components] : null,
        subclasses: Array.isArray(spellPayload.subclasses) ? [...spellPayload.subclasses] : null,
        concentration: !!spellPayload.concentration,
        ritual: !!spellPayload.ritual,
        roll_type: spellPayload.roll_type || 'utility',
        save_ability: spellPayload.save_ability || null,
        damage_dice: spellPayload.damage_dice || null,
        damage_type: spellPayload.damage_type || null,
        upcast_dice: spellPayload.upcast_dice || null,
        yadollah_page: spellPayload.yadollah_page || null,
        add_casting_mod: usesSpellMod,
        add_spell_mod: usesSpellMod,
        description: spellPayload.description || null,
        description_fa: spellPayload.description_fa || null,
    });

    toast?.success(t('spells.addedToast', { name: localizeItemName(spellPayload) }));
};

const removeSpell = (uid) => {
    if (!form.data.spellbook?.prepared_spells) return;
    if (form.data.spellbook.active_concentration?.uid === uid) {
        form.data.spellbook.active_concentration = null;
    }
    form.data.spellbook.prepared_spells = form.data.spellbook.prepared_spells.filter(
        (sp) => sp.uid !== uid
    );
};

const dropConcentration = () => {
    if (!canEdit.value) return;
    const prev = form.data.concentration_spell || form.data.spellbook?.active_concentration;
    if (prev) {
        removeBuffsForSpell(form.data, prev);
    }
    if (form.data.spellbook) {
        form.data.spellbook.active_concentration = null;
    }
    form.data.concentration_spell = null;
    concentrationPrompt.value = null;
};

const weaponBuffPicker = reactive({
    open: false,
    title: '',
    elements: [],
    chosenElement: 'fire',
    pendingBuff: null,
});

const handleAddWeaponBuff = ({ itemUid, buff }) => {
    if (!canEdit.value || !buff) return;
    const target = (form.data.equipment_items || []).find((i) => i.uid === itemUid);
    if (!target) return;
    if (!Array.isArray(target.active_buffs)) target.active_buffs = [];
    target.active_buffs.push(buff);
    toast?.success(
        t('weaponBuffs.addedToast', {
            buff: isRtl.value && buff.label_fa ? buff.label_fa : buff.label,
            weapon: localizeItemName(target),
        })
    );
};

const handleRemoveWeaponBuff = ({ itemUid, buffId, scope }) => {
    if (!canEdit.value || !buffId) return;
    if (scope === 'global') {
        if (Array.isArray(form.data.active_weapon_buffs)) {
            form.data.active_weapon_buffs = form.data.active_weapon_buffs.filter((b) => b.id !== buffId);
        }
        return;
    }
    const target = (form.data.equipment_items || []).find((i) => i.uid === itemUid);
    if (target && Array.isArray(target.active_buffs)) {
        target.active_buffs = target.active_buffs.filter((b) => b.id !== buffId);
    }
};

const confirmWeaponBuffPicker = (weaponUid) => {
    const target = (form.data.equipment_items || []).find((i) => i.uid === weaponUid);
    if (!target || !weaponBuffPicker.pendingBuff) {
        weaponBuffPicker.open = false;
        return;
    }
    const buff = {
        ...weaponBuffPicker.pendingBuff,
        ...(weaponBuffPicker.elements.length > 0 ? { damage_type: weaponBuffPicker.chosenElement } : {}),
    };
    if (!Array.isArray(target.active_buffs)) target.active_buffs = [];
    if (buff.source_spell_id) {
        target.active_buffs = target.active_buffs.filter((b) => b.source_spell_id !== buff.source_spell_id);
    }
    target.active_buffs.push(buff);
    toast?.success(
        t('weaponBuffs.appliedSpellToWeaponToast', {
            spell: isRtl.value && buff.label_fa ? buff.label_fa : buff.label,
            weapon: localizeItemName(target),
        })
    );
    weaponBuffPicker.open = false;
    weaponBuffPicker.pendingBuff = null;
};

let pendingConsumeOnHitItemUid = null;

const rollAbility = (abilityKey) => {
    recordRoll({ kind: 'ability', key: abilityKey }, 20, getAbilityModifier(form.data.stats[abilityKey]));
};

const rollSavingThrow = (abilityKey) => {
    const bonus = getSavingThrowTotal(
        form.data.stats,
        form.data.saving_throws,
        abilityKey,
        profBonus.value
    );
    recordRoll({ kind: 'saving_throw', key: abilityKey }, 20, bonus);
};

const rollSkill = (skill) => {
    const bonus = getSkillTotal(
        form.data.stats,
        form.data.skills,
        skill.key,
        skill.stat,
        profBonus.value
    );
    recordRoll({ kind: 'skill', key: skill.key }, 20, bonus);
};

const rollInitiative = () => {
    const bonus = getInitiativeTotal(form.data.stats, form.data.initiative_bonus);
    recordRoll({ kind: 'initiative' }, 20, bonus);
};

const rollSpellAttackBonus = () => {
    recordRoll({ kind: 'spell_cast_attack' }, 20, spellStats.value.spellAttackBonus);
};

const useLayOnHands = async ({ amount, max, mode }) => {
    if (!canEdit.value) return;
    if (!form.data.class_resources_used || typeof form.data.class_resources_used !== 'object') {
        form.data.class_resources_used = {};
    }
    const poolMax = Math.max(0, Number(max) || 0);
    const used = Math.max(0, Number(form.data.class_resources_used.lay_on_hands) || 0);
    const remaining = Math.max(0, poolMax - used);
    const spend = mode === 'cure' ? 5 : Math.max(1, Math.floor(Number(amount) || 0));

    if (spend > remaining) {
        toast?.warning(t('classSystem.resources.lay_on_hands_insufficient_toast'));
        return;
    }

    form.data.class_resources_used.lay_on_hands = used + spend;

    if (mode === 'cure') {
        toast?.success(t('classSystem.resources.lay_on_hands_cured_toast'));
        scheduleCombatHpSync({ immediate: true });
        return;
    }

    if (mode === 'combat' && isMyCombatTurn.value && !hasPrimaryActionDrafted.value) {
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: t('classSystem.resources.lay_on_hands'),
            roll_type: 'heal',
            attack_total: null,
            damage_total: spend,
            damage_type: 'Healing',
            formula: `Lay on Hands (${spend} HP)`,
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    const hpMax = Math.max(1, Number(form.data.hp.max) || 1);
    const cur = Math.max(0, Number(form.data.hp.current) || 0);
    form.data.hp.current = Math.min(Math.max(hpMax, cur), cur + spend);
    toast?.success(t('classSystem.resources.lay_on_hands_healed_toast', { amount: spend }));
    scheduleCombatHpSync({ immediate: true });
};

const rollDivineSmite = ({ slotLevel, vsFiendUndead }) => {
    const lvl = Math.max(1, Math.min(5, Number(slotLevel) || 1));
    if (canEdit.value && form.data.spellbook?.slots) {
        const slot = form.data.spellbook.slots[String(lvl)];
        if (slot && slot.max > 0 && slot.used < slot.max) {
            slot.used += 1;
        } else {
            toast?.warning(t('classSystem.resources.divine_smite_no_slot', { level: lvl }));
        }
    }
    const diceCount = Math.min(5, 1 + lvl) + (vsFiendUndead ? 1 : 0);
    const rolls = Array.from({ length: diceCount }, () => randomDie(8));
    const total = rolls.reduce((sum, val) => sum + val, 0);
    commitSheetRoll({
        id: nextRollId++,
        kind: 'class_resource',
        label: t('classSystem.resources.divine_smite'),
        sides: 8,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: total,
        modifier: 0,
        total,
        damageType: 'Radiant',
        isCrit: false,
        isFumble: false,
    });
};

const rollBreathWeapon = async ({ dice, dc }) => {
    const parsed = parseDiceExpression(String(dice || '2d6'));
    if (!parsed) return;

    if (canEdit.value) {
        if (!form.data.class_resources_used || typeof form.data.class_resources_used !== 'object') {
            form.data.class_resources_used = {};
        }
        form.data.class_resources_used.breath_weapon = 1;
    }

    const rolls = Array.from({ length: parsed.count }, () => randomDie(parsed.sides));
    const total = rolls.reduce((sum, val) => sum + val, 0);
    const notice = t('classSystem.resources.breath_weapon_notice', { dice, dc });
    toast?.info(notice);

    const entry = {
        id: nextRollId++,
        kind: 'class_resource',
        label: t('classSystem.resources.breath_weapon'),
        sides: parsed.sides,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: total,
        modifier: 0,
        total,
        isCrit: false,
        isFumble: false,
    };

    if (isMyCombatTurn.value && !hasPrimaryActionDrafted.value) {
        commitSheetRoll(entry, { skipBroadcast: true });
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: t('classSystem.resources.breath_weapon'),
            roll_type: 'save',
            attack_total: null,
            damage_total: total,
            damage_type: null,
            formula: `${dice} [${rolls.join(', ')}] • CON DC ${dc}`,
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    commitSheetRoll(entry);
};

const HALF_ON_SAVE_SLUGS = new Set([
    'burning-hands', 'fireball', 'lightning-bolt', 'cone-of-cold', 'spirit-guardians',
    'call-lightning', 'shatter', 'thunderwave', 'ice-storm', 'blight', 'flame-strike',
    'chain-lightning', 'meteor-swarm', 'sunburst', 'destructive-wave', 'moonbeam',
    'spirit-shroud', 'synaptic-static', 'circle-of-death', 'finger-of-death', 'fire-storm',
    'cloudkill', 'insect-plague', 'blade-barrier', 'wall-of-fire', 'vitriolic-sphere',
    'tidal-wave', 'erupting-earth', 'sickening-radiance', 'dawn', 'dissonant-whispers',
    'arms-of-hadar', 'hellish-rebuke',
]);

const inferSaveHalfOnSuccess = (spell) => {
    if (!spell) return false;
    if (typeof spell.save_half_on_success === 'boolean') return spell.save_half_on_success;
    if (Number(spell.level) === 0) return false;
    const slug = String(spell.id || spell.name || '').trim().toLowerCase().replace(/\s+/g, '-');
    return HALF_ON_SAVE_SLUGS.has(slug);
};

const computeNormalAndCritDamage = (expr, { isCrit = false } = {}) => {
    const normalRoll = expr ? rollDiceExpression(expr, { isCrit: false }) : null;
    if (!normalRoll) return { normal: null, critTotal: 0, display: null };
    const extraCrit = rollDiceExpression(expr, { isCrit: false });
    const extraSum = extraCrit ? extraCrit.rolls.reduce((s, v) => s + v, 0) : 0;
    const critTotal = Math.max(0, normalRoll.total + extraSum);
    return {
        normal: normalRoll,
        critTotal,
        display: isCrit
            ? {
                  ...normalRoll,
                  total: critTotal,
                  formula: `${normalRoll.formula} + CRIT [${extraCrit?.rolls.join(', ') || ''}]`,
              }
            : normalRoll,
    };
};

const advantageStateForPayload = () =>
    rollMode.value === 'adv' ? 'advantage' : rollMode.value === 'dis' ? 'disadvantage' : 'normal';

const requireCombatTargetForAttack = () => {
    if (!isMyCombatTurn.value) return true;
    if (combatTargetId.value !== null && combatTargetId.value !== undefined) return true;
    targetHighlight.value = true;
    toast?.warning(t('combat.selectTargetRequiredToast'));
    setTimeout(() => {
        targetHighlight.value = false;
    }, 2200);
    return false;
};

const rollSpellDamage = async (payload) => {
    const spell = payload?.spell || payload;
    const castLevel = payload?.castLevel ?? spell?.level;
    const actionType = payload?.actionType || resolveSpellActionType(spell);
    const totalLvl = Math.max(1, Number(form.level) || 1);
    const effects = calculateSpellEffects(spell, spellStats.value, castLevel, totalLvl, form.data);

    const isPrimaryCombatAction = isMyCombatTurn.value && actionType === 'action';
    if (isPrimaryCombatAction && hasPrimaryActionDrafted.value) return;

    if (effects.isFixedHeal) {
        const selectedTarget = allCombatTargets.value.find(
            (u) => Number(u.id) === Number(combatTargetId.value)
        );
        const healAmount = effects.isFixedHealFull
            ? Math.max(1, Number(selectedTarget?.hp_max || form.data.hp.max) || 1)
            : Number(effects.fixedHealAmount) || 0;

        if (effects.isFixedHealPool) {
            toast?.success(t('spells.fixedHealPoolToast', { name: localizeItemName(spell), amount: healAmount }));
        } else {
            toast?.success(t('spells.fixedHealToast', { name: localizeItemName(spell), amount: healAmount }));
        }

        if (isPrimaryCombatAction) {
            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: localizeItemName(spell),
                action_type: actionType,
                roll_type: 'heal',
                attack_total: null,
                damage_total: healAmount,
                damage_type: 'Healing',
                formula: effects.isFixedHealFull
                    ? `Full HP (${healAmount})`
                    : `${healAmount} HP`,
                is_crit: false,
                is_fumble: false,
            });
        }
        return;
    }

    if (!effects.parsedDice) return;

    const totalBaseDice = effects.parsedDice.count * (effects.dartCount || 1);
    const baseRolls = Array.from({ length: totalBaseDice }, () =>
        randomDie(effects.parsedDice.sides)
    );
    const extraRolls = effects.extraUpcastParsed
        ? Array.from({ length: effects.extraUpcastParsed.count }, () =>
              randomDie(effects.extraUpcastParsed.sides)
          )
        : [];
    const rolls = [...baseRolls, ...extraRolls];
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
        const extraTerm = effects.extraUpcastParsed
            ? ` + ${effects.extraUpcastParsed.count}d${effects.extraUpcastParsed.sides}`
            : '';
        const prefix =
            (effects.dartCount || 1) > 1
                ? `${effects.dartCount} × (${effects.parsedDice.count}d${effects.parsedDice.sides}${
                      effects.parsedDice.flatBonus ? `+${effects.parsedDice.flatBonus}` : ''
                  })`
                : `${effects.parsedDice.count}d${effects.parsedDice.sides}${extraTerm}`;
        const formula =
            (effects.dartCount || 1) > 1
                ? `${prefix} [${rolls.join(', ')}]${modStr}`
                : `${prefix} [${rolls.join(', ')}]${modStr}`;
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: localizeItemName(spell),
            action_type: actionType,
            roll_type: effects.isHealing ? 'heal' : spell.roll_type === 'save' ? 'save' : 'damage',
            attack_total: null,
            damage_total: total,
            damage_type: spell.damage_type || null,
            is_magical: true,
            save_ability: spell.roll_type === 'save' ? String(spell.save_ability || '').toUpperCase() : null,
            save_dc: spell.roll_type === 'save' ? spellStats.value.spellSaveDc : null,
            save_half_on_success: spell.roll_type === 'save' ? inferSaveHalfOnSuccess(spell) : false,
            formula,
            is_crit: false,
            is_fumble: false,
        });
        return;
    }

    commitSheetRoll(entry);
};

const resolveSpellActionType = (spell) => {
    if (spell?.action_type === 'bonus' || /bonus/i.test(String(spell?.casting_time || ''))) {
        return 'bonus';
    }
    if (spell?.action_type === 'reaction' || /reaction/i.test(String(spell?.casting_time || ''))) {
        return 'reaction';
    }
    return 'action';
};

const resolveItemActionType = (item) => {
    const propsList = Array.isArray(item?.properties) ? item.properties : [];
    const combined = `${propsList.join(' ')} ${item?.name || ''}`;
    if (/reaction/i.test(combined)) return 'reaction';
    if (/bonus/i.test(combined)) return 'bonus';
    return 'action';
};

const castSpell = async (payload) => {
    const spell = payload?.spell || payload;
    // Multi-element prompt (e.g. Chromatic Orb "Acid/Cold/Fire/Lightning/Poison/Thunder")
    if (
        !payload?._chosenElement &&
        typeof spell?.damage_type === 'string' &&
        spell.damage_type.includes('/')
    ) {
        const opts = spell.damage_type
            .split('/')
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean);
        if (opts.length > 1) {
            elementPicker.open = true;
            elementPicker.spellName = localizeItemName(spell);
            elementPicker.options = opts;
            elementPicker.pendingPayload = payload;
            return;
        }
    }
    const baseLevel = Math.max(0, Number(spell?.level) || 0);
    const asRitual = Boolean(payload?.asRitual) && Boolean(spell?.ritual);
    const isFree = baseLevel === 0 || Boolean(spell?.at_will) || Boolean(spell?.free_cast) || asRitual;
    const requestedLevel =
        baseLevel === 0 ? 0 : Math.max(baseLevel, Math.min(9, Number(payload?.castLevel ?? baseLevel) || baseLevel));

    const spellActionType = resolveSpellActionType(spell);
    const isPrimaryCombatAction = isMyCombatTurn.value && spellActionType === 'action';
    if (isPrimaryCombatAction && (hasPrimaryActionDrafted.value || hasRemainingExtraAttacks.value)) return;

    const pactState = resolveEffectivePactMagic(
        form.data.spellbook,
        form.data.classes,
        form.class,
        form.level
    );
    const slotResolution = isFree
        ? { canCast: true, source: null, effectiveCastLevel: requestedLevel, max: 0, left: 0, isPact: false }
        : resolveSpellSlotUsage({
              baseLevel,
              requestedLevel,
              slotsMap: form.data.spellbook?.slots,
              pactState,
              preferPact: Boolean(payload?.usePactSlot),
          });

    const effectiveLevel = slotResolution.effectiveCastLevel;
    const deductSource = canEdit.value && !isFree && baseLevel >= 1 ? slotResolution.source : null;

    // Zero-slot cast guard for leveled spells (runs BEFORE dice roll, slot deduction, concentration, or combat draft)
    if (canEdit.value && !isFree && baseLevel >= 1 && !slotResolution.canCast) {
        toast?.warning(t('spells.noSlotsWarningToast', { level: effectiveLevel }));
        return;
    }

    const totalLvl = Math.max(1, Number(form.level) || 1);
    const effects = calculateSpellEffects(spell, spellStats.value, effectiveLevel, totalLvl, form.data);

    // Ensure Fight Mode attack target is selected before spending any slot or setting concentration
    if (isPrimaryCombatAction && effects.hasAttackRoll && !requireCombatTargetForAttack()) return;

    if (canEdit.value && deductSource === 'pact' && form.data.spellbook) {
        if (!form.data.spellbook.pact_magic || Number(form.data.spellbook.pact_magic.max) <= 0) {
            form.data.spellbook.pact_magic = { ...pactState };
        }
        form.data.spellbook.pact_magic.used = Math.min(
            Number(form.data.spellbook.pact_magic.max) || 0,
            (Number(form.data.spellbook.pact_magic.used) || 0) + 1
        );
    } else if (canEdit.value && deductSource === 'standard' && form.data.spellbook?.slots) {
        const slot = form.data.spellbook.slots[String(effectiveLevel)];
        if (slot) slot.used += 1;
    }

    // Track active Concentration spell on sheet
    if (canEdit.value && spell.concentration) {
        const concObj = {
            uid: spell.uid || null,
            name: spell.name,
            name_fa: spell.name_fa || null,
        };
        const prev = form.data.concentration_spell || form.data.spellbook?.active_concentration;
        const isDifferent = prev && prev.name && prev.name !== spell.name;
        if (isDifferent) {
            removeBuffsForSpell(form.data, prev);
        }
        form.data.concentration_spell = { ...concObj };
        if (form.data.spellbook) {
            form.data.spellbook.active_concentration = { ...concObj };
        }
        concentrationPrompt.value = null;
        if (isDifferent) {
            toast?.info(t('spells.concentrationReplacedToast', { name: localizeItemName(spell) }));
        }
    }

    // Auto-apply weapon buff spells (Divine Favor, Hex, Smites, Magic Weapon, Elemental Weapon, Shillelagh)
    if (canEdit.value) {
        const mappedBuff = getWeaponBuffFromSpell(spell, effectiveLevel, payload?._chosenElement);
        if (mappedBuff) {
            if (mappedBuff.scope === 'global') {
                if (!Array.isArray(form.data.active_weapon_buffs)) form.data.active_weapon_buffs = [];
                if (mappedBuff.buff.source_spell_id) {
                    form.data.active_weapon_buffs = form.data.active_weapon_buffs.filter(
                        (b) => b.source_spell_id !== mappedBuff.buff.source_spell_id
                    );
                }
                form.data.active_weapon_buffs.push(mappedBuff.buff);
                toast?.success(
                    t('weaponBuffs.appliedGlobalSpellToast', {
                        spell: localizeItemName(spell),
                    })
                );
            } else if (mappedBuff.scope === 'weapon') {
                const weapons = equippedWeapons.value || [];
                if (weapons.length === 1 && !mappedBuff.requiresElement) {
                    const target = weapons[0];
                    if (!Array.isArray(target.active_buffs)) target.active_buffs = [];
                    if (mappedBuff.buff.source_spell_id) {
                        target.active_buffs = target.active_buffs.filter(
                            (b) => b.source_spell_id !== mappedBuff.buff.source_spell_id
                        );
                    }
                    target.active_buffs.push(mappedBuff.buff);
                    toast?.success(
                        t('weaponBuffs.appliedSpellToWeaponToast', {
                            spell: localizeItemName(spell),
                            weapon: localizeItemName(target),
                        })
                    );
                } else if (weapons.length >= 1) {
                    weaponBuffPicker.title = localizeItemName(spell);
                    weaponBuffPicker.elements = mappedBuff.requiresElement ? mappedBuff.elementOptions || [] : [];
                    weaponBuffPicker.chosenElement = weaponBuffPicker.elements[0] || 'fire';
                    weaponBuffPicker.pendingBuff = mappedBuff.buff;
                    weaponBuffPicker.open = true;
                }
            }
        }
    }

    // 1. Spell Attack (+ optional paired damage rolled together in a single card)
    if (effects.hasAttackRoll) {
        const attackEntry = createRollEntry(
            nextRollId++,
            { kind: 'spell_attack', spell },
            20,
            spellStats.value.spellAttackBonus,
            rollMode.value
        );

        let dmgInfo = { normal: null, critTotal: 0, display: null };
        if (effects.parsedDice) {
            const totalBaseDice = effects.parsedDice.count * (effects.dartCount || 1);
            const flat = effects.totalFlatBonus;
            const expr = `${totalBaseDice}d${effects.parsedDice.sides}${
                flat === 0 ? '' : flat > 0 ? `+${flat}` : `-${Math.abs(flat)}`
            }`;
            dmgInfo = computeNormalAndCritDamage(expr, { isCrit: attackEntry.isCrit });
            if (dmgInfo.display) {
                attackEntry.pairedDamage = {
                    formula: dmgInfo.display.formula,
                    total: dmgInfo.display.total,
                    damageType: spell.damage_type || '',
                    isHealing: false,
                };
            }
        }

        if (isPrimaryCombatAction) {
            commitSheetRoll(attackEntry, { skipBroadcast: true });
            const atkMod = spellStats.value.spellAttackBonus;
            const atkSign = atkMod === 0 ? '' : atkMod > 0 ? ` + ${atkMod}` : ` - ${Math.abs(atkMod)}`;
            const formula = `1d20 [${attackEntry.rolls.join(', ')}]${atkSign}${
                dmgInfo.display ? ` | ${dmgInfo.display.formula} = ${dmgInfo.display.total}` : ''
            }`;

            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: localizeItemName(spell),
                action_type: spellActionType,
                roll_type: 'attack',
                is_weapon_attack: false,
                advantage_state: advantageStateForPayload(),
                attack_natural_d20: attackEntry.natural,
                attack_bonus: atkMod,
                attack_total: attackEntry.total,
                damage_total: dmgInfo.normal ? dmgInfo.normal.total : 0,
                crit_damage_total: dmgInfo.critTotal,
                damage_type: spell.damage_type || null,
                is_magical: true,
                formula,
                is_crit: attackEntry.isCrit,
                is_fumble: attackEntry.isFumble,
            });
            return;
        }

        commitSheetRoll(attackEntry);
        return;
    }

    // 2. Save Spell notice + optional damage/heal
    if (effects.hasSave) {
        const saveNotice = t('spells.saveDcNoticeToast', {
            name: localizeItemName(spell),
            ability: String(spell.save_ability || '').toUpperCase(),
            dc: spellStats.value.spellSaveDc,
        });
        toast?.info(saveNotice);

        if (effects.parsedDice) {
            await rollSpellDamage({ spell, castLevel: effectiveLevel, actionType: spellActionType });
            return;
        }

        if (isPrimaryCombatAction) {
            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: localizeItemName(spell),
                action_type: spellActionType,
                roll_type: 'save',
                attack_total: null,
                damage_total: 0,
                damage_type: spell.damage_type || null,
                is_magical: true,
                save_ability: String(spell.save_ability || '').toUpperCase(),
                save_dc: spellStats.value.spellSaveDc,
                save_half_on_success: inferSaveHalfOnSuccess(spell),
                formula: saveNotice,
                is_crit: false,
                is_fumble: false,
            });
        }
        return;
    }

    // 3. Direct damage, heal, or fixed-heal spell
    if (effects.parsedDice || effects.isFixedHeal) {
        await rollSpellDamage({ spell, castLevel: effectiveLevel, actionType: spellActionType });
        return;
    }

    // 4. Utility spell
    if (isPrimaryCombatAction) {
        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: localizeItemName(spell),
            action_type: spellActionType,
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

const rollQuickDie = (sides) => {
    recordRoll({ kind: 'die' }, sides, 0);
};

const clearDiceHistory = () => {
    rollHistory.value = lastRoll.value ? [lastRoll.value] : [];
};

const rollWeapon = async (item) => {
    const calc = calculateWeaponStats(item, form.data.stats, profBonus.value, {
        globalBuffs: form.data.active_weapon_buffs || [],
        sheetData: form.data,
    });
    const actionType = resolveItemActionType(item);
    const isPrimaryCombatAction = isMyCombatTurn.value && actionType === 'action';
    if (isPrimaryCombatAction && hasPrimaryActionDrafted.value) return;

    const baseMagical = isWeaponMagical(item) || Boolean(calc.isMagical);
    const baseSilvered = isWeaponSilvered(item);

    // Weapon with attack bonus: roll attack + base damage + all buff components together
    if (calc.attackBonus !== null) {
        if (isPrimaryCombatAction && !requireCombatTargetForAttack()) return;

        const entry = createRollEntry(
            nextRollId++,
            { kind: 'weapon_attack', item },
            20,
            calc.attackBonus,
            rollMode.value
        );

        let dmgInfo = { normal: null, critTotal: 0, display: null };
        const damageComponents = [];
        const breakdownParts = [];
        let combinedNormalTotal = 0;
        let combinedCritTotal = 0;
        let combinedDisplayTotal = 0;

        if (calc.parsedDice) {
            const flat = calc.totalFlatBonus;
            const expr = `${calc.parsedDice.count}d${calc.parsedDice.sides}${
                flat === 0 ? '' : flat > 0 ? `+${flat}` : `-${Math.abs(flat)}`
            }`;
            dmgInfo = computeNormalAndCritDamage(expr, { isCrit: entry.isCrit });
            if (dmgInfo.display) {
                const baseNormal = dmgInfo.normal ? dmgInfo.normal.total : 0;
                const baseCrit = dmgInfo.critTotal || baseNormal;
                combinedNormalTotal += baseNormal;
                combinedCritTotal += baseCrit;
                combinedDisplayTotal += dmgInfo.display.total;

                damageComponents.push({
                    label: localizeItemName(item),
                    damage_total: baseNormal,
                    crit_damage_total: baseCrit,
                    damage_type: item.damage_type || null,
                    is_magical: baseMagical,
                    is_silvered: baseSilvered,
                });

                const typeTxt = item.damage_type ? ` ${item.damage_type}` : '';
                breakdownParts.push(`${dmgInfo.display.formula}${typeTxt} (${dmgInfo.display.total})`);
            }
        }

        // Roll each extra buff damage component (crit doubles buff dice too!)
        for (const comp of calc.extra_damage_components || []) {
            if (!comp?.dice) continue;
            const cInfo = computeNormalAndCritDamage(comp.dice, { isCrit: entry.isCrit });
            if (!cInfo.display) continue;
            const cNormal = cInfo.normal ? cInfo.normal.total : 0;
            const cCrit = cInfo.critTotal || cNormal;
            combinedNormalTotal += cNormal;
            combinedCritTotal += cCrit;
            combinedDisplayTotal += cInfo.display.total;

            damageComponents.push({
                label: comp.label || 'Buff',
                damage_total: cNormal,
                crit_damage_total: cCrit,
                damage_type: comp.damage_type || item.damage_type || null,
                is_magical: Boolean(comp.is_magical),
                is_silvered: false,
            });

            const cType = comp.damage_type ? ` ${comp.damage_type}` : '';
            breakdownParts.push(`${cInfo.display.formula}${cType} (${cInfo.display.total})`);
        }

        if (breakdownParts.length > 0) {
            const fullFormula =
                breakdownParts.length > 1
                    ? `${breakdownParts.join(' + ')} = ${combinedDisplayTotal}`
                    : dmgInfo.display.formula;
            entry.pairedDamage = {
                formula: fullFormula,
                total: combinedDisplayTotal,
                damageType: item.damage_type || '',
                isHealing: false,
            };
        }

        const hasOneShot = (calc.activeBuffs || []).some((b) => b?.consume_on_hit);

        if (isPrimaryCombatAction) {
            if (hasOneShot) {
                pendingConsumeOnHitItemUid = item.uid;
            }
            commitSheetRoll(entry, { skipBroadcast: true });
            const atkSign =
                calc.attackBonus === 0
                    ? ''
                    : calc.attackBonus > 0
                      ? ` + ${calc.attackBonus}`
                      : ` - ${Math.abs(calc.attackBonus)}`;
            const formula = `1d20 [${entry.rolls.join(', ')}]${atkSign}${
                breakdownParts.length > 0 ? ` | ${breakdownParts.join(' + ')} = ${combinedDisplayTotal}` : ''
            }`;

            await submitCombatDraft({
                actor_name: form.name?.trim() || ownerName.value,
                target_id: combatTargetId.value,
                action_name: localizeItemName(item),
                action_type: actionType,
                roll_type: 'attack',
                is_weapon_attack: true,
                advantage_state: advantageStateForPayload(),
                attack_natural_d20: entry.natural,
                attack_bonus: calc.attackBonus,
                attack_total: entry.total,
                damage_total: combinedNormalTotal,
                crit_damage_total: combinedCritTotal,
                damage_type: item.damage_type || null,
                damage_components: damageComponents.length > 0 ? damageComponents : null,
                is_magical: baseMagical,
                is_silvered: baseSilvered,
                formula,
                is_crit: entry.isCrit,
                is_fumble: entry.isFumble,
            });
            return;
        }

        // Outside active Fight Mode, auto-consume one-shot buffs immediately
        if (hasOneShot && canEdit.value) {
            const consumed = consumeOnHitBuffs(item, form.data);
            if (consumed.length > 0) {
                toast?.info(t('weaponBuffs.consumedToast', { name: consumed.join(', ') }));
            }
        }

        commitSheetRoll(entry);
        return;
    }

    // Fallback: damage-only item
    if (!calc.parsedDice) return;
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
            action_type: actionType,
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

const rollCustom = async (row) => {
    const atkBonus = parseInt(String(row.atk_bonus || '0').replace(/\s+/g, ''), 10) || 0;
    const actionLabel = row.name?.trim() || t('equipment.attackLabel');
    if (isMyCombatTurn.value && hasPrimaryActionDrafted.value) return;
    if (isMyCombatTurn.value && !requireCombatTargetForAttack()) return;

    const entry = createRollEntry(
        nextRollId++,
        { kind: 'custom_attack', label: actionLabel },
        20,
        atkBonus,
        rollMode.value
    );

    const dmgInfo = row.damage
        ? computeNormalAndCritDamage(row.damage, { isCrit: entry.isCrit })
        : { normal: null, critTotal: 0, display: null };
    if (dmgInfo.display) {
        entry.pairedDamage = {
            formula: dmgInfo.display.formula,
            total: dmgInfo.display.total,
            damageType: row.damage_type || '',
            isHealing: false,
        };
    }

    if (isMyCombatTurn.value) {
        commitSheetRoll(entry, { skipBroadcast: true });
        const atkSign = atkBonus === 0 ? '' : atkBonus > 0 ? ` + ${atkBonus}` : ` - ${Math.abs(atkBonus)}`;
        const formula = `1d20 [${entry.rolls.join(', ')}]${atkSign}${
            dmgInfo.display ? ` | ${dmgInfo.display.formula} = ${dmgInfo.display.total}` : ''
        }`;

        await submitCombatDraft({
            actor_name: form.name?.trim() || ownerName.value,
            target_id: combatTargetId.value,
            action_name: actionLabel,
            action_type: 'action',
            roll_type: 'attack',
            is_weapon_attack: true,
            advantage_state: advantageStateForPayload(),
            attack_natural_d20: entry.natural,
            attack_bonus: atkBonus,
            attack_total: entry.total,
            damage_total: dmgInfo.normal ? dmgInfo.normal.total : 0,
            crit_damage_total: dmgInfo.critTotal,
            damage_type: row.damage_type || null,
            formula,
            is_crit: entry.isCrit,
            is_fumble: entry.isFumble,
        });
        return;
    }

    commitSheetRoll(entry);
};

const isShieldItem = (item) =>
    item?.category === 'shield' ||
    (Array.isArray(item?.properties) && item.properties.includes('shield')) ||
    String(item?.source_id || '') === 'shield';

const addEquipmentItem = (catalogItem) => {
    if (!Array.isArray(form.data.equipment_items)) {
        form.data.equipment_items = [];
    }

    const uid = `eq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const isArmorBody = catalogItem.type === 'armor' && !isShieldItem(catalogItem);
    const hasEquippedArmor =
        isArmorBody &&
        form.data.equipment_items.some(
            (i) => i.type === 'armor' && !isShieldItem(i) && i.equipped
        );

    const shouldAutoEquip =
        catalogItem.type === 'weapon' ||
        (catalogItem.type === 'armor' && (!isArmorBody || !hasEquippedArmor));

    form.data.equipment_items.push({
        uid,
        source: catalogItem.source || 'custom',
        source_id: catalogItem.source_id ?? null,
        name: catalogItem.name,
        name_fa: catalogItem.name_fa || null,
        type: catalogItem.type || 'weapon',
        category: catalogItem.category || null,
        is_ranged: Boolean(catalogItem.is_ranged),
        is_martial: Boolean(catalogItem.is_martial),
        active_buffs: [],
        charges: normalizeItemCharges(catalogItem.charges),
        damage_dice: catalogItem.damage_dice || null,
        damage_type: catalogItem.damage_type || null,
        versatile_dice: catalogItem.versatile_dice || null,
        range_normal:
            catalogItem.range_normal !== undefined && catalogItem.range_normal !== null
                ? Number(catalogItem.range_normal)
                : null,
        range_long:
            catalogItem.range_long !== undefined && catalogItem.range_long !== null
                ? Number(catalogItem.range_long)
                : null,
        attack_stat: catalogItem.attack_stat || 'none',
        magic_bonus: Number(catalogItem.magic_bonus) || 0,
        damage_bonus: Number(catalogItem.damage_bonus) || 0,
        two_handed: Boolean(catalogItem.two_handed),
        ac_base:
            catalogItem.ac_base !== undefined && catalogItem.ac_base !== null
                ? Number(catalogItem.ac_base)
                : null,
        ac_bonus: Number(catalogItem.ac_bonus) || 0,
        add_dex: catalogItem.add_dex !== undefined ? Boolean(catalogItem.add_dex) : undefined,
        dex_cap:
            catalogItem.dex_cap !== undefined && catalogItem.dex_cap !== null
                ? Number(catalogItem.dex_cap)
                : null,
        str_min:
            catalogItem.str_min !== undefined && catalogItem.str_min !== null
                ? Number(catalogItem.str_min)
                : null,
        stealth_disadvantage: Boolean(catalogItem.stealth_disadvantage),
        effect_dice: catalogItem.effect_dice || null,
        effect_type: catalogItem.effect_type || null,
        weight_lb: Number(catalogItem.weight_lb) || 0,
        cost: catalogItem.cost || null,
        yadollah_page: catalogItem.yadollah_page || null,
        properties: Array.isArray(catalogItem.properties) ? [...catalogItem.properties] : [],
        description: catalogItem.description || null,
        description_fa: catalogItem.description_fa || null,
        quantity: 1,
        equipped: shouldAutoEquip,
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
    const nextState = !target.equipped;
    if (nextState && target.type === 'armor' && !isShieldItem(target)) {
        form.data.equipment_items.forEach((item) => {
            if (item.uid !== uid && item.type === 'armor' && !isShieldItem(item)) {
                item.equipped = false;
            }
        });
    }
    target.equipped = nextState;
};

const toggleEquipmentProficient = (uid) => {
    const target = form.data.equipment_items.find((i) => i.uid === uid);
    if (!target) return;
    target.proficient = target.proficient === false;
};

const toggleEquipmentSilvered = (uid) => {
    const target = form.data.equipment_items.find((i) => i.uid === uid);
    if (!target) return;
    target.silvered = !target.silvered;
};

const elementPicker = reactive({
    open: false,
    spellName: '',
    options: [],
    pendingPayload: null,
});

const closeElementPicker = () => {
    elementPicker.open = false;
    elementPicker.pendingPayload = null;
};

const confirmElementChoice = async (element) => {
    const pending = elementPicker.pendingPayload;
    closeElementPicker();
    if (!pending) return;
    const baseSpell = pending.spell || pending;
    const nextSpell = { ...baseSpell, damage_type: element };
    await castSpell({ ...(typeof pending === 'object' ? pending : {}), spell: nextSpell, _chosenElement: element });
};

const isWeaponMagical = (item) => {
    if (!item) return false;
    if ((Number(item.magic_bonus) || 0) > 0) return true;
    if (Array.isArray(item.properties) && item.properties.some((p) => String(p).toLowerCase() === 'magic')) {
        return true;
    }
    const lowerName = String(item.name || '').toLowerCase();
    if (lowerName.includes('shillelagh')) return true;
    const hasEnhancedWeapon = (form.data.infusions || []).some(
        (inf) =>
            inf?.active &&
            String(inf?.id || '').toLowerCase() === 'enhanced-weapon' &&
            String(inf?.target || '').toLowerCase().includes(lowerName)
    );
    if (hasEnhancedWeapon) return true;
    const hasImprovedPact = (form.data.invocations || []).some(
        (inv) => String(inv?.id || inv || '').toLowerCase() === 'improved-pact-weapon'
    );
    return hasImprovedPact && lowerName.includes('pact');
};

const isWeaponSilvered = (item) => {
    if (!item) return false;
    if (item.silvered) return true;
    return Array.isArray(item.properties) && item.properties.some((p) => String(p).toLowerCase() === 'silvered');
};

const attackerIgnoreResistances = computed(() => {
    const list = [];
    for (const f of form.data.feats || []) {
        const fid = String(f?.id || f || '').toLowerCase();
        if (fid === 'poisoner') {
            list.push('poison');
        }
        if (fid === 'elemental-adept') {
            const el = String(f?.choice || f?.element || f?.selected_option || '').trim().toLowerCase();
            if (el) list.push(el);
        }
    }
    return [...new Set(list)];
});

const toggleEquipmentTwoHanded = (uid) => {
    const target = form.data.equipment_items.find((i) => i.uid === uid);
    if (!target) return;
    target.two_handed = !target.two_handed;
};

const useConsumableItem = (item) => {
    if (!item || !item.effect_dice) return;
    const parsed = parseDiceExpression(String(item.effect_dice));
    const isHeal = item.effect_type === 'healing';

    let rolls = [];
    let sides = 6;
    let diceSum = 0;
    let modifier = 0;
    let total = 0;

    if (parsed) {
        sides = parsed.sides;
        rolls = Array.from({ length: parsed.count }, () => randomDie(parsed.sides));
        diceSum = rolls.reduce((sum, val) => sum + val, 0);
        modifier = parsed.flatBonus;
        total = Math.max(0, diceSum + modifier);
    } else {
        const flat = Number(item.effect_dice) || 0;
        rolls = [flat];
        sides = 6;
        diceSum = flat;
        modifier = 0;
        total = flat;
    }

    commitSheetRoll({
        id: nextRollId++,
        kind: isHeal ? 'consumable_heal' : 'consumable_effect',
        item,
        damageType: item.effect_type || '',
        sides,
        mode: 'normal',
        rolls,
        chosenIndex: 0,
        natural: diceSum,
        modifier,
        total,
        isCrit: false,
        isFumble: false,
    });

    if (canEdit.value) {
        const target = form.data.equipment_items.find((i) => i.uid === item.uid);
        if (target) {
            const currentQty = Number(target.quantity) || 1;
            const remaining = currentQty - 1;
            const itemName = localizeItemName(target);
            if (remaining <= 0) {
                form.data.equipment_items = form.data.equipment_items.filter(
                    (i) => i.uid !== item.uid
                );
                toast?.info(t('equipment.usedDepletedToast', { name: itemName }));
            } else {
                target.quantity = remaining;
                toast?.info(t('equipment.usedConsumableToast', { name: itemName, remaining }));
            }
        }
    }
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

const monsterTargets = computed(() => combatantsList.value.filter((c) => c.is_monster));
const allyTargets = computed(() => combatantsList.value.filter((c) => !c.is_monster));
const allCombatTargets = computed(() => [...monsterTargets.value, ...allyTargets.value]);

const attacksPerAction = computed(() => {
    const serverMax = Number(activeCombat.value?.attacks_max_this_turn ?? 0);
    const localMax = computeAttacksPerAction({
        class: form.class,
        level: form.level,
        data: form.data,
    });
    return isMyCombatTurn.value && serverMax > 0 ? Math.max(serverMax, localMax) : localMax;
});

const attacksUsedThisTurn = computed(() => {
    if (!isMyCombatTurn.value) return 0;
    const raw = activeCombat.value?.pending_action?.attacks_used_this_turn ?? activeCombat.value?.attacks_used_this_turn ?? 0;
    return Math.max(0, Number(raw) || 0);
});

const hasRemainingExtraAttacks = computed(() =>
    Boolean(
        isMyCombatTurn.value &&
            activeCombat.value?.pending_action &&
            !activeCombat.value?.reroll_allowed &&
            attacksPerAction.value > 1 &&
            attacksUsedThisTurn.value > 0 &&
            attacksUsedThisTurn.value < attacksPerAction.value &&
            !selfCombatant.value?.action_used
    )
);

const hasPrimaryActionDrafted = computed(() => {
    if (!isMyCombatTurn.value || !activeCombat.value?.pending_action) return false;
    if (activeCombat.value?.reroll_allowed) return false;
    if (hasRemainingExtraAttacks.value) return false;
    return true;
});

watch(
    allCombatTargets,
    (targets) => {
        if (targets.length === 0) {
            combatTargetId.value = null;
            return;
        }
        const exists = targets.some((f) => Number(f.id) === Number(combatTargetId.value));
        if (!exists) {
            const standingMonster = monsterTargets.value.find(
                (f) => f.hp_current === null || f.hp_current > 0
            );
            combatTargetId.value = standingMonster?.id ?? targets[0].id;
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
    ['bonus', 'reaction'].includes(spell?.action_type) ||
    /bonus|reaction/i.test(String(spell?.casting_time || ''));

const targetHighlight = ref(false);

const conditionRollHint = computed(() => {
    const conds = Array.isArray(form.data.conditions) ? form.data.conditions : [];
    const hasDisadv = conds.some((c) => ['poisoned', 'prone', 'blinded', 'restrained', 'frightened'].includes(c));
    const hasAdv = conds.includes('invisible');
    if (hasDisadv && !hasAdv) return { type: 'dis', label: t('combat.conditionDisadvHint') };
    if (hasAdv && !hasDisadv) return { type: 'adv', label: t('combat.conditionAdvHint') };
    return null;
});

const pendingOutcomeBadge = computed(() => {
    const outcome = activeCombat.value?.pending_action?.outcome;
    switch (outcome) {
        case 'crit':
            return { label: t('combat.outcomeCrit'), cls: 'bg-amber-400 text-slate-950 border-amber-300' };
        case 'hit':
            return { label: t('combat.outcomeHit'), cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50' };
        case 'miss':
            return { label: t('combat.outcomeMiss'), cls: 'bg-slate-800 text-slate-300 border-slate-600' };
        case 'fumble_miss':
            return { label: t('combat.outcomeFumble'), cls: 'bg-rose-600/25 text-rose-200 border-rose-500/50' };
        case 'auto_hit':
            return { label: t('combat.outcomeAutoHit'), cls: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/50' };
        case 'heal':
            return { label: t('combat.outcomeHeal'), cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50' };
        case 'pending_save':
            return { label: t('combat.outcomePendingSave'), cls: 'bg-violet-500/20 text-violet-200 border-violet-400/50' };
        case 'save_fail':
            return { label: t('combat.outcomeSaveFail'), cls: 'bg-rose-500/20 text-rose-200 border-rose-400/50' };
        case 'save_half':
            return { label: t('combat.outcomeSaveHalf'), cls: 'bg-amber-500/20 text-amber-200 border-amber-400/50' };
        case 'save_zero':
            return { label: t('combat.outcomeSaveZero'), cls: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50' };
        default:
            return null;
    }
});

const endTurnButtonClass = computed(() => {
    const outcome = activeCombat.value?.pending_action?.outcome;
    if (['miss', 'fumble_miss', 'save_zero'].includes(outcome)) {
        return 'bg-slate-700 hover:bg-slate-600 text-slate-100 shadow-none';
    }
    if (outcome === 'pending_save') {
        return 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20';
    }
    return 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20';
});

const endTurnButtonLabel = computed(() => {
    const outcome = activeCombat.value?.pending_action?.outcome;
    return ['miss', 'fumble_miss', 'save_zero'].includes(outcome)
        ? t('combat.endTurnMissBtn')
        : t('combat.endTurnBtn');
});

const updateSelfCover = async (nextCover) => {
    form.data.active_cover = nextCover;
    if (selfCombatant.value && form.campaign_id) {
        try {
            const { data } = await api.patch(
                `/campaigns/${form.campaign_id}/combat/combatants/${selfCombatant.value.id}`,
                { active_cover: nextCover }
            );
            activeCombat.value = data.combat || null;
            combatantsList.value = data.combatants || [];
            activeCombatantId.value = data.active_combatant_id ?? null;
            combatStripRefreshNonce.value += 1;
        } catch (_) {
            // Keep local value and retry on manual save
        }
    }
};

const onCombatConcentrationCheck = (check) => {
    if (!check || Number(check.character_sheet_id) !== Number(route.params.id)) return;
    if (!form.data.concentration_spell) return;
    toast?.warning(t('combat.concPromptAlert', { dc: check.dc, damage: check.damage_taken }));
    triggerConcentrationCheck(check.damage_taken);
};

const submitCombatDraft = async (payload) => {
    if (!form.campaign_id) return;
    submittingTurn.value = true;
    try {
        const enriched = {
            ...payload,
            ...(attackerIgnoreResistances.value.length > 0 && !payload.ignore_resistances
                ? { ignore_resistances: attackerIgnoreResistances.value }
                : {}),
        };
        const { data } = await api.post(`/campaigns/${form.campaign_id}/combat/draft-action`, enriched);
        activeCombat.value = data.combat || null;
        combatantsList.value = data.combatants || [];
        activeCombatantId.value = data.active_combatant_id ?? null;
        combatStripRefreshNonce.value += 1;
        toast?.success(t('combat.actionDraftedToast'));
    } catch (err) {
        if (err?.response?.data?.error_code === 'FULL_COVER_BLOCKED') {
            toast?.warning(t('combat.fullCoverBlockedToast'));
        } else {
            toast?.error(translateApiMessage(err, 'combat.draftError'));
        }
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
    const prevOutcome = activeCombat.value?.pending_action?.outcome || '';
    try {
        const { data } = await api.post(`/campaigns/${form.campaign_id}/combat/end-turn`);
        activeCombat.value = data.combat || null;
        combatantsList.value = data.combatants || [];
        activeCombatantId.value = data.active_combatant_id ?? null;
        combatStripRefreshNonce.value += 1;
        // Consume one-shot smite/coating buffs ONLY after a confirmed hit/crit
        if (pendingConsumeOnHitItemUid && (prevOutcome === 'hit' || prevOutcome === 'crit')) {
            const targetItem = (form.data.equipment_items || []).find((i) => i.uid === pendingConsumeOnHitItemUid);
            const consumed = consumeOnHitBuffs(targetItem, form.data);
            if (consumed.length > 0) {
                toast?.info(t('weaponBuffs.consumedToast', { name: consumed.join(', ') }));
            }
        }
        pendingConsumeOnHitItemUid = null;
        if (data?.concentration_check) {
            onCombatConcentrationCheck(data.concentration_check);
        }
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
let pendingLocalHpEdit = false;
let hpSyncTimer = null;

const performCombatHpSave = async () => {
    if (isCreate.value || !canEdit.value || !activeCombat.value || !form.campaign_id) {
        pendingLocalHpEdit = false;
        return;
    }
    try {
        await performSave({ silent: true });
    } finally {
        pendingLocalHpEdit = false;
    }
};

const scheduleCombatHpSync = ({ immediate = false } = {}) => {
    if (isCreate.value || !canEdit.value || !activeCombat.value || !form.campaign_id) return;
    pendingLocalHpEdit = true;
    if (hpSyncTimer) {
        clearTimeout(hpSyncTimer);
        hpSyncTimer = null;
    }
    if (immediate) {
        performCombatHpSave();
        return;
    }
    hpSyncTimer = setTimeout(() => {
        hpSyncTimer = null;
        performCombatHpSave();
    }, 400);
};

const onSheetCombatChange = ({ active, combat, combatants, activeCombatantId: activeId }) => {
    if (!active || isCreate.value) {
        if (activeCombat.value && canEdit.value && form.data.active_cover !== 'none') {
            form.data.active_cover = 'none';
        }
        activeCombat.value = null;
        combatantsList.value = [];
        activeCombatantId.value = null;
        lastRemoteCombatHp = null;
        pendingLocalHpEdit = false;
        return;
    }
    activeCombat.value = combat || null;
    combatantsList.value = combatants || [];
    activeCombatantId.value = activeId ?? null;

    // Guard against stale combat poll overwriting an in-flight local HP edit
    if (pendingLocalHpEdit) return;

    const selfUnit = (combatants || []).find(
        (c) => Number(c.character_sheet_id) === Number(route.params.id)
    );
    if (!selfUnit || selfUnit.hp_current === null) return;

    if (lastRemoteCombatHp !== null && selfUnit.hp_current !== lastRemoteCombatHp) {
        const dmgTaken = lastRemoteCombatHp - selfUnit.hp_current;
        const wasClean = isHydrated.value && serializeEditableSheet() === lastSavedSnapshot.value;
        form.data.hp.current = selfUnit.hp_current;
        if (wasClean) {
            // Keep snapshot aligned with authoritative server combat HP so polling never triggers a pointless PUT
            lastSavedSnapshot.value = serializeEditableSheet();
            if (saveStatus.value === 'unsaved') saveStatus.value = 'saved';
        }
        if (dmgTaken > 0) {
            triggerConcentrationCheck(dmgTaken);
        }
    }
    lastRemoteCombatHp = selfUnit.hp_current;
};

const canManageAvatar = computed(() => !isCreate.value && (canEdit.value || isCampaignDm.value));

const onAvatarPicked = async (e) => {
    const file = e.target?.files?.[0] || null;
    if (!file || isCreate.value || uploadingAvatar.value) return;
    uploadingAvatar.value = true;
    try {
        const compressed = await compressImageForUpload(file, { maxDimension: 512, quality: 0.84 });
        const fd = new FormData();
        fd.append('avatar', compressed, compressed.name);
        const { data } = await api.post(`/sheets/${route.params.id}/avatar`, fd, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        avatarUrl.value = data.avatar_url || data.sheet?.avatar_url || null;
        if (activeCombat.value) combatStripRefreshNonce.value += 1;
        toast?.success(t('sheet.portraitUploadedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sheet.portraitErrorToast'));
    } finally {
        uploadingAvatar.value = false;
        if (avatarInputRef.value) avatarInputRef.value.value = '';
    }
};

const removeAvatar = async () => {
    if (isCreate.value || uploadingAvatar.value || !avatarUrl.value) return;
    uploadingAvatar.value = true;
    try {
        await api.delete(`/sheets/${route.params.id}/avatar`);
        avatarUrl.value = null;
        if (activeCombat.value) combatStripRefreshNonce.value += 1;
        toast?.success(t('sheet.portraitRemovedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sheet.portraitErrorToast'));
    } finally {
        uploadingAvatar.value = false;
    }
};

const init = async () => {
    loading.value = true;
    loadError.value = '';
    savedMessage.value = '';
    isHydrated.value = false;
    clearAutoSaveTimer();
    pendingResave = false;
    lastSaveRejected422 = false;
    saveStatus.value = 'saved';
    latestBroadcastRoll.value = null;
    rollFeedOpen.value = false;
    concentrationPrompt.value = null;

    try {
        if (isCreate.value) {
            resetForm();
            avatarUrl.value = null;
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
            avatarUrl.value = sheet.avatar_url || null;

            const incoming = sheet.data || {};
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
            form.data = normalizeSheetData(incoming, {
                className: canonClass,
                level: sheet.level,
                ownerName: ownerName.value,
            });

            customRaceMode.value = Boolean(form.race && !canonicalRace(form.race));
            customClassMode.value = Boolean(form.class && !canonicalClass(form.class));
            customBackgroundMode.value = Boolean(
                form.data.background && !canonicalBackground(form.data.background)
            );
            customAlignmentMode.value = Boolean(
                form.data.alignment && !canonicalAlignment(form.data.alignment)
            );

            if (canEdit.value) {
                await loadCampaignOptions();
            }

            await nextTick();
            lastSavedSnapshot.value = serializeEditableSheet();
            saveStatus.value = 'saved';
            isHydrated.value = true;
        }
    } catch (err) {
        loadError.value = translateApiMessage(err.response?.data?.message, 'sheet.loadError');
    } finally {
        loading.value = false;
    }
};

const performSave = async ({ silent = false } = {}) => {
    if (!canEdit.value) return;

    if (saveStatus.value === 'saving' && activeSavePromise) {
        pendingResave = true;
        await activeSavePromise;
        return;
    }

    clearAutoSaveTimer();
    pendingResave = false;
    lastSaveRejected422 = false;
    saving.value = true;
    saveStatus.value = 'saving';
    savedMessage.value = '';

    syncLegacyMirrors();
    const sentSnapshot = serializeEditableSheet();

    const run = (async () => {
        try {
            if (isCreate.value) {
                const { data } = await api.post('/sheets', form);
                lastSavedSnapshot.value = sentSnapshot;
                saveStatus.value = 'saved';
                toast?.success(t('sheet.characterCreatedToast', { name: data.name }));
                router.replace({ name: 'sheet-detail', params: { id: data.id } });
            } else {
                const { data } = await api.put(`/sheets/${route.params.id}`, form);
                sheetCampaignMeta.value = data.campaign || null;
                campaignTitle.value = data.campaign?.name || '';
                lastRemoteCombatHp = Math.max(0, Number(form.data.hp.current) || 0);
                lastSavedSnapshot.value = sentSnapshot;
                if (activeCombat.value) {
                    combatStripRefreshNonce.value += 1;
                }
                const stillDirty = serializeEditableSheet() !== lastSavedSnapshot.value;
                saveStatus.value = stillDirty ? 'unsaved' : 'saved';
                if (!silent) {
                    savedMessage.value = t('sheet.savedBadge');
                    toast?.success(t('sheet.characterSavedToast'));
                    setTimeout(() => (savedMessage.value = ''), 2500);
                }
            }
        } catch (err) {
            const status = err?.response?.status;
            saveStatus.value = 'error';
            if (status === 422) {
                // Respect server lock / level validation: do NOT loop-retry automatically
                lastSaveRejected422 = true;
                pendingResave = false;
            }
            toast?.error(translateApiMessage(err.response?.data?.message, 'sheet.saveErrorToast'));
        } finally {
            saving.value = false;
            activeSavePromise = null;
        }
    })();

    activeSavePromise = run;
    await run;

    if (
        pendingResave &&
        !lastSaveRejected422 &&
        !isCreate.value &&
        serializeEditableSheet() !== lastSavedSnapshot.value
    ) {
        pendingResave = false;
        await performSave({ silent: true });
    }
};

const saveSheet = async () => {
    await performSave({ silent: false });
};

const retryAutoSave = async () => {
    lastSaveRejected422 = false;
    await performSave({ silent: false });
};

watch(
    () => [form.name, form.race, form.class, form.level, form.campaign_id, form.data],
    () => {
        if (isCreate.value || !isHydrated.value || !canEdit.value) return;
        const current = serializeEditableSheet();
        if (current === lastSavedSnapshot.value) {
            if (saveStatus.value === 'unsaved') saveStatus.value = 'saved';
            return;
        }
        if (saveStatus.value === 'saving') {
            pendingResave = true;
            return;
        }
        lastSaveRejected422 = false;
        saveStatus.value = 'unsaved';
        scheduleAutoSave(1500);
    },
    { deep: true }
);

const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden' && isSheetDirty.value && !lastSaveRejected422) {
        performSave({ silent: true });
    }
};

const handleBeforeUnload = (e) => {
    if (
        !isCreate.value &&
        canEdit.value &&
        isHydrated.value &&
        (saveStatus.value === 'unsaved' || saveStatus.value === 'saving' || saveStatus.value === 'error')
    ) {
        e.preventDefault();
        e.returnValue = '';
    }
};

onBeforeRouteLeave(async () => {
    if (!isCreate.value && canEdit.value && isHydrated.value && !lastSaveRejected422) {
        if (saveStatus.value === 'saving' && activeSavePromise) {
            await activeSavePromise;
        }
        if (isSheetDirty.value) {
            await performSave({ silent: true });
        }
    }
    return true;
});

watch(
    () => form.class,
    (nextClass, prevClass) => {
        if (!manualCastingAbility.value && form.data.spellbook) {
            form.data.spellbook.casting_ability = inferDefaultCastingAbility(
                canonicalClass(nextClass) || nextClass
            );
        }
        if (
            form.data.spellbook &&
            (!form.data.spellbook.spellcasting_class || form.data.spellbook.spellcasting_class === prevClass)
        ) {
            form.data.spellbook.spellcasting_class = nextClass || '';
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
    () => [...(form.data.conditions || [])],
    (nextConds) => {
        if (!canEdit.value || !form.data.concentration_spell) return;
        if (doesConditionBreakConcentration(nextConds)) {
            const brokenName = localizeItemName(form.data.concentration_spell);
            form.data.concentration_spell = null;
            if (form.data.spellbook) {
                form.data.spellbook.active_concentration = null;
            }
            concentrationPrompt.value = null;
            toast?.warning(t('rulesSystem.concBrokenConditionToast', { spell: brokenName }));
        }
    }
);

watch(
    () => [route.name, route.params.id],
    () => {
        init();
    }
);

onMounted(() => {
    init();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);
});
onBeforeUnmount(() => {
    clearAutoSaveTimer();
    if (hpSyncTimer) {
        clearTimeout(hpSyncTimer);
        hpSyncTimer = null;
    }
});
onUnmounted(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('beforeunload', handleBeforeUnload);
});
</script>
