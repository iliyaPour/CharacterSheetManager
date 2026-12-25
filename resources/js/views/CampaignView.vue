<template>
    <div v-if="loading" class="space-y-6">
        <div class="fantasy-card rounded-2xl p-8 h-44 animate-pulse"></div>
        <div class="fantasy-card rounded-2xl p-4 h-16 animate-pulse"></div>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <div v-for="n in 3" :key="n" class="fantasy-card rounded-2xl p-5 h-44 animate-pulse"></div>
        </div>
    </div>

    <div
        v-else-if="error"
        class="fantasy-card max-w-lg mx-auto mt-6 sm:mt-10 rounded-2xl p-6 sm:p-8 border-rose-500/35 text-center space-y-4"
    >
        <div class="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center mx-auto">
            <AppIcon name="alert" icon-class="w-6 h-6" />
        </div>
        <div class="space-y-1">
            <h2 class="font-display text-xl font-bold text-white">{{ t('campaign.accessDenied') }}</h2>
            <p class="text-sm text-rose-300">{{ error }}</p>
        </div>
        <router-link
            to="/"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white transition"
        >
            <AppIcon name="arrow-left" icon-class="w-4 h-4" />
            <span>{{ t('common.backToDashboard') }}</span>
        </router-link>
    </div>

    <div v-else-if="campaign" class="space-y-6 sm:space-y-8 pb-20">
        <!-- Back Navigation -->
        <div class="flex items-center justify-between">
            <router-link
                to="/"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-amber-300 transition"
            >
                <AppIcon name="arrow-left" icon-class="w-3.5 h-3.5" />
                <span>{{ t('common.backToHall') }}</span>
            </router-link>
        </div>

        <!-- Campaign Hero Banner -->
        <section
            class="fantasy-card rounded-3xl p-4 sm:p-6 lg:p-8 relative overflow-hidden"
            :class="[heroTheme.border, heroTheme.gradient]"
        >
            <div
                class="pointer-events-none absolute -top-20 -end-16 w-72 h-72 rounded-full blur-3xl opacity-25"
                :class="heroTheme.glow"
                aria-hidden="true"
            ></div>

            <div class="relative z-10 space-y-4">
                <!-- Top Badges & DM Control Bar -->
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="flex flex-wrap items-center gap-2">
                        <span
                            class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border"
                            :class="
                                isDm
                                    ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                                    : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                            "
                        >
                            <AppIcon :name="isDm ? 'crown' : 'sword'" icon-class="w-3.5 h-3.5" />
                            <span>
                                {{
                                    isDm
                                        ? t('campaign.youAreDm')
                                        : `${t('campaign.dmPrefix')} ${campaign.dm?.name || t('common.unknown')}`
                                }}
                            </span>
                        </span>

                        <span class="text-xs px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-400">
                            {{ formatTableMembers((campaign.players?.length || 0) + 1) }}
                        </span>

                        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300">
                            <AppIcon name="clock" icon-class="w-3.5 h-3.5" />
                            <span>{{ formatPlaytime(campaign.total_play_minutes, t) }}</span>
                        </span>

                        <span
                            v-if="campaign.min_level > 1 || campaign.max_level < 20"
                            dir="ltr"
                            class="inline-flex items-center gap-1 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 tabular-nums"
                        >
                            {{ t('campaign.levelRangeBadge', { min: campaign.min_level ?? 1, max: campaign.max_level ?? 20 }) }}
                        </span>

                        <span
                            v-if="campaign.is_locked"
                            class="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-200"
                        >
                            <AppIcon name="lock" icon-class="w-3.5 h-3.5 text-rose-400" />
                            <span>{{ t('campaign.tableLockedBadge') }}</span>
                        </span>
                    </div>

                    <!-- Quick Session Status & DM Gear Trigger -->
                    <div class="flex flex-wrap items-center gap-2 ms-auto">
                        <button
                            type="button"
                            @click="rulesDrawerOpen = true"
                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-amber-300 font-bold text-xs transition cursor-pointer"
                        >
                            <AppIcon name="scroll" icon-class="w-3.5 h-3.5 text-amber-400" />
                            <span>{{ t('rulesSystem.rulesDrawerBtn') }}</span>
                        </button>
                        <!-- Live Session Pill -->
                        <div
                            v-if="activeSession"
                            class="inline-flex items-center gap-2 px-3 py-1.5 min-h-[44px] sm:min-h-[38px] rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs font-bold"
                        >
                            <span class="inline-flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                                <span>{{ t('dmSettings.liveSessionBadge') }}</span>
                            </span>
                            <span dir="ltr" class="font-mono tabular-nums text-rose-100 inline-block">
                                {{ formatElapsedTimer(activeSession.started_at, tickNow) }}
                            </span>
                            <button
                                v-if="isDm"
                                type="button"
                                :disabled="endingSessionIds.has(activeSession.id)"
                                @click="quickEndSession"
                                class="ms-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-[11px] transition cursor-pointer disabled:opacity-50"
                            >
                                <AppIcon name="stop" icon-class="w-3 h-3" />
                                <span>{{ t('dmSettings.quickEndSession') }}</span>
                            </button>
                        </div>

                        <!-- Quick Start Session Button (DM when idle) -->
                        <button
                            v-else-if="isDm"
                            type="button"
                            :disabled="quickStarting"
                            @click="quickStartSession"
                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 border border-emerald-500/40 text-emerald-300 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                        >
                            <AppIcon name="play" icon-class="w-3.5 h-3.5" />
                            <span>{{ quickStarting ? t('sessions.startingBtn') : t('dmSettings.quickStartSession') }}</span>
                        </button>

                        <!-- Quick Start Fight Button (DM when combat mode enabled and idle) -->
                        <button
                            v-if="isDm && combatEnabled && !combatActive"
                            type="button"
                            @click="startCombatOpen = true"
                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/45 text-rose-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer"
                        >
                            <AppIcon name="sword" icon-class="w-3.5 h-3.5 shrink-0" />
                            <span>{{ t('combat.startFightBtn') }}</span>
                        </button>

                        <!-- Prominent DM Settings Gear Button -->
                        <button
                            v-if="isDm"
                            type="button"
                            @click="openDmSettings('campaign')"
                            class="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/45 text-amber-200 hover:text-white font-bold text-xs transition cursor-pointer shadow-sm"
                        >
                            <AppIcon name="settings" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                            <span>{{ t('dmSettings.buttonLabel') }}</span>
                        </button>
                    </div>
                </div>

                <!-- Hero Title & Invite Box -->
                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
                    <div class="space-y-2.5 text-start max-w-2xl min-w-0">
                        <h1 class="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight break-words">
                            {{ campaign.name }}
                        </h1>
                        <p class="text-sm text-slate-300 leading-relaxed">
                            {{ campaign.description || t('campaign.noDescription') }}
                        </p>
                    </div>

                    <!-- Sleek Invite Box -->
                    <div class="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-4 sm:p-5 space-y-3 w-full lg:w-auto lg:min-w-[290px] max-w-full shadow-inner shrink-0">
                        <div class="flex flex-wrap items-center justify-between gap-2.5">
                            <span class="text-xs uppercase tracking-wider font-semibold text-slate-400">
                                {{ t('campaign.inviteCodeLabel') }}
                            </span>
                            <button
                                type="button"
                                dir="ltr"
                                @click="copyInviteCode"
                                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 font-mono font-bold tabular-nums text-amber-300 text-sm sm:text-base tracking-[0.2em] transition cursor-pointer"
                                :title="t('campaign.copyCodeTitle')"
                            >
                                <span>{{ campaign.invite_code }}</span>
                                <AppIcon :name="codeCopied ? 'check' : 'copy'" icon-class="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <button
                            type="button"
                            @click="copyInviteLink"
                            class="w-full min-h-[44px] sm:min-h-[38px] py-2.5 px-4 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-2 border"
                            :class="
                                copied
                                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700/80 text-slate-100'
                            "
                        >
                            <AppIcon :name="copied ? 'check' : 'copy'" icon-class="w-4 h-4 shrink-0" />
                            <span>
                                {{ copied ? t('campaign.inviteLinkCopied') : t('campaign.copyInviteLink') }}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Live Combat Turn Queue Strip (when combat active & enabled) -->
        <CombatQueueStrip
            v-if="combatEnabled"
            :campaign-id="campaign.id"
            :combat-enabled="combatEnabled"
            :is-dm="isDm"
            :monsters="campaign.monsters || []"
            :refresh-nonce="combatRefreshNonce"
            @combat-state-change="onCombatStateChange"
            @hp-updated="fetchCampaign({ silent: true })"
        />

        <!-- Collapsible House / Table Rules Notice -->
        <section
            v-if="campaign.table_rules && campaign.table_rules.trim()"
            class="fantasy-card rounded-2xl border border-amber-500/25 overflow-hidden text-start"
        >
            <button
                type="button"
                @click="rulesExpanded = !rulesExpanded"
                class="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 bg-slate-900/50 hover:bg-slate-900/80 transition cursor-pointer min-h-[44px]"
                :aria-expanded="rulesExpanded"
            >
                <span class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-200 min-w-0">
                    <AppIcon name="scroll" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                    <span class="truncate">{{ t('campaign.houseRulesTitle') }}</span>
                </span>
                <span class="text-xs font-semibold text-amber-300 shrink-0">
                    {{ rulesExpanded ? t('campaign.houseRulesHide') : t('campaign.houseRulesShow') }}
                </span>
            </button>

            <div
                v-if="rulesExpanded"
                dir="auto"
                class="px-4 sm:px-5 py-3.5 border-t border-slate-800/80 bg-slate-950/55 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line"
            >
                {{ campaign.table_rules }}
            </div>
        </section>

        <!-- Party Roster Chips -->
        <section class="fantasy-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-2.5 text-start">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400 me-1 flex items-center gap-1.5">
                <AppIcon name="users" icon-class="w-4 h-4 text-amber-400" />
                <span>{{ t('campaign.partyRoster') }}</span>
            </span>

            <span class="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 font-semibold">
                <AppIcon name="crown" icon-class="w-3.5 h-3.5" />
                <span>{{ campaign.dm?.name }}</span>
                <span class="text-[10px] uppercase opacity-75">({{ t('campaign.dmShort') }})</span>
            </span>

            <span
                v-for="player in campaign.players"
                :key="player.id"
                class="inline-flex items-center gap-1.5 text-xs ps-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-200 font-medium"
                :class="isDm ? 'pe-1' : 'pe-3'"
            >
                <AppIcon name="sword" icon-class="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{{ player.name }}</span>
                <button
                    v-if="isDm"
                    type="button"
                    :disabled="moderatingPlayerId === player.id"
                    @click="kickPlayer(player)"
                    class="min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-full text-slate-400 hover:text-rose-400 hover:bg-rose-500/15 transition cursor-pointer shrink-0 disabled:opacity-50"
                    :title="t('campaign.kickPlayerAria', { name: player.name })"
                    :aria-label="t('campaign.kickPlayerAria', { name: player.name })"
                >
                    <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                </button>
            </span>

            <span v-if="!campaign.players || campaign.players.length === 0" class="text-xs text-slate-500 italic">
                {{ t('campaign.waitingForPlayers') }}
            </span>
        </section>

        <!-- Party Character Sheets -->
        <section class="space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="text-start">
                    <h2 class="font-display text-xl font-bold text-white flex items-center gap-2">
                        <AppIcon name="scroll" icon-class="w-5 h-5 text-amber-400" />
                        <span>{{ t('campaign.partySheetsTitle') }}</span>
                    </h2>
                    <p class="text-xs text-slate-400 mt-0.5">
                        {{ t('campaign.partySheetsSubtitle') }}
                    </p>
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                        type="button"
                        @click="wizardOpen = true"
                        class="inline-flex items-center justify-center gap-1.5 text-sm bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                    >
                        <AppIcon name="sparkles" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.launchBtn') }}</span>
                    </button>

                    <router-link
                        :to="{ name: 'sheet-create', query: { campaign_id: campaign.id } }"
                        class="inline-flex items-center justify-center gap-1.5 text-sm bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold px-3.5 py-2 rounded-xl transition"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.blankSheetBtn') }}</span>
                    </router-link>
                </div>
            </div>

            <!-- Player Privacy Info Strip -->
            <div
                v-if="!isDm && !campaign.players_can_view_sheets"
                class="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 text-xs text-amber-200 flex items-center gap-2 text-start"
            >
                <AppIcon name="lock" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                <span>{{ t('campaign.sheetsLockedBanner') }}</span>
            </div>

            <div
                v-if="!campaign.character_sheets || campaign.character_sheets.length === 0"
                class="rounded-2xl bg-slate-900/40 border border-dashed border-slate-800 p-10 text-center space-y-3"
            >
                <p class="text-slate-400 text-sm">{{ t('campaign.noPartySheets') }}</p>
                <div class="flex flex-wrap items-center justify-center gap-3">
                    <button
                        type="button"
                        @click="wizardOpen = true"
                        class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer"
                    >
                        <AppIcon name="sparkles" icon-class="w-4 h-4" />
                        <span>{{ t('wizard.launchBtn') }}</span>
                    </button>
                    <router-link
                        :to="{ name: 'sheet-create', query: { campaign_id: campaign.id } }"
                        class="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition"
                    >
                        <AppIcon name="plus" icon-class="w-4 h-4" />
                        <span>{{ t('campaign.createFirstHero') }}</span>
                    </router-link>
                </div>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div
                    v-for="sheet in campaign.character_sheets"
                    :key="sheet.id"
                    class="fantasy-card group rounded-2xl transition duration-200 flex flex-col justify-between text-start min-w-0 overflow-hidden"
                    :class="
                        sheet.can_view !== false
                            ? 'hover:border-amber-400/70 hover:-translate-y-0.5'
                            : 'border-slate-800/80 bg-slate-950/55 opacity-95'
                    "
                >
                    <component
                        :is="sheet.can_view !== false ? 'router-link' : 'div'"
                        :to="sheet.can_view !== false ? { name: 'sheet-detail', params: { id: sheet.id } } : undefined"
                        class="p-4 sm:p-5 flex-1 flex flex-col justify-between"
                    >
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-2 text-xs">
                                <span class="text-slate-400 truncate">
                                    {{ t('campaign.playerLabel') }}
                                    <strong class="text-slate-200 font-medium">{{ sheet.user?.name }}</strong>
                                </span>
                                <span class="font-mono font-bold tabular-nums px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 shrink-0">
                                    {{ t('dashboard.levelBadge', { level: sheet.level }) }}
                                </span>
                            </div>

                            <div class="flex items-start gap-3 min-w-0">
                                <button
                                    type="button"
                                    @click="sheet.avatar_url ? openPortraitLightbox(sheet.avatar_url, sheet.name) : null"
                                    class="w-12 h-12 rounded-2xl bg-slate-950 border border-amber-500/30 overflow-hidden flex items-center justify-center shrink-0"
                                    :class="sheet.avatar_url ? 'cursor-zoom-in hover:border-amber-400 transition' : 'cursor-default'"
                                >
                                    <img
                                        v-if="sheet.avatar_url"
                                        :src="sheet.avatar_url"
                                        :alt="sheet.name"
                                        class="w-full h-full object-cover"
                                    />
                                    <span v-else class="font-display text-lg font-bold text-amber-300 uppercase">
                                        {{ sheet.name?.charAt(0) || 'H' }}
                                    </span>
                                </button>
                                <div class="min-w-0 flex-1">
                                    <h3
                                        class="font-display text-lg font-bold text-white transition truncate"
                                        :class="{ 'group-hover:text-amber-300': sheet.can_view !== false }"
                                    >
                                        {{ sheet.name }}
                                    </h3>
                                    <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
                                        <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
                                            {{ localizeRace(sheet.race) }}
                                        </span>
                                        <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-amber-200/90">
                                            {{ localizeClass(sheet.class) }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- Live HP Bar & AC Shield (respecting unified player_hp_visibility + players_can_view_sheets) -->
                            <div
                                v-if="sheet.can_view !== false"
                                class="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3 flex items-center gap-3"
                            >
                                <div v-if="sheet.hp_visibility !== 'hidden' && sheet.hp_visibility !== 'status'" class="flex-1 min-w-0 space-y-1.5">
                                    <div class="flex items-center justify-between text-xs">
                                        <span class="inline-flex items-center gap-1 text-rose-400 font-semibold">
                                            <AppIcon name="heart" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('campaign.hpShort') }}</span>
                                        </span>
                                        <span dir="ltr" class="font-mono font-bold tabular-nums inline-block text-slate-200">
                                            {{ sheet.hp_current ?? sheet.data?.hp?.current ?? 10 }} / {{ sheet.hp_max ?? sheet.data?.hp?.max ?? 10 }}
                                        </span>
                                    </div>
                                    <HpBar
                                        :current="sheet.hp_current ?? sheet.data?.hp?.current ?? 10"
                                        :max="sheet.hp_max ?? sheet.data?.hp?.max ?? 10"
                                        compact
                                    />
                                </div>
                                <div v-else-if="sheet.hp_visibility === 'status'" class="flex-1 min-w-0 flex items-center justify-between gap-2">
                                    <span class="inline-flex items-center gap-1.5 text-xs text-slate-400">
                                        <AppIcon name="heart" icon-class="w-3.5 h-3.5 text-rose-400/80 shrink-0" />
                                        <span>{{ t('campaign.healthStatusLabel') }}</span>
                                    </span>
                                    <span
                                        class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                                        :class="healthStatusMeta(sheet.health_status).class"
                                    >
                                        {{ healthStatusMeta(sheet.health_status).label }}
                                    </span>
                                </div>
                                <div v-else class="flex-1 min-w-0 text-xs text-slate-500 italic">
                                    {{ t('combat.hpHiddenLabel') }}
                                </div>

                                <div class="shrink-0 w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex flex-col items-center justify-center text-sky-300">
                                    <span class="text-[9px] font-bold uppercase tracking-wider opacity-80">
                                        {{ t('campaign.acShort') }}
                                    </span>
                                    <span dir="ltr" class="font-mono text-base font-extrabold tabular-nums leading-none mt-0.5">
                                        {{ sheet.data?.ac ?? 10 }}
                                    </span>
                                </div>
                            </div>

                            <!-- Locked Sheet HP Display (strictly follows combat_settings.player_hp_visibility; AC/sheet stay hidden) -->
                            <div
                                v-else-if="sheet.hp_visibility === 'exact' && sheet.hp_max !== null && sheet.hp_max !== undefined"
                                class="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3 space-y-1.5"
                            >
                                <div class="flex items-center justify-between text-xs">
                                    <span class="inline-flex items-center gap-1 text-rose-400 font-semibold">
                                        <AppIcon name="heart" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('campaign.hpShort') }}</span>
                                    </span>
                                    <span dir="ltr" class="font-mono font-bold tabular-nums inline-block text-slate-200">
                                        {{ sheet.hp_current ?? 0 }} / {{ sheet.hp_max ?? 1 }}
                                    </span>
                                </div>
                                <HpBar
                                    :current="sheet.hp_current ?? 0"
                                    :max="sheet.hp_max ?? 1"
                                    compact
                                />
                            </div>

                            <div
                                v-else-if="sheet.hp_visibility !== 'hidden'"
                                class="rounded-xl bg-slate-950/80 border border-slate-800/80 p-3 flex items-center justify-between gap-2"
                            >
                                <span class="inline-flex items-center gap-1.5 text-xs text-slate-400">
                                    <AppIcon name="heart" icon-class="w-3.5 h-3.5 text-rose-400/80 shrink-0" />
                                    <span>{{ t('campaign.healthStatusLabel') }}</span>
                                </span>

                                <span
                                    class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                                    :class="healthStatusMeta(sheet.health_status).class"
                                >
                                    {{ healthStatusMeta(sheet.health_status).label }}
                                </span>
                            </div>
                        </div>

                        <div
                            v-if="sheet.can_view !== false"
                            class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs"
                        >
                            <span class="text-slate-500 font-mono tabular-nums">
                                {{ t('campaign.speedShort', { speed: sheet.data?.speed ?? 30 }) }}
                            </span>
                            <span class="inline-flex items-center gap-1 font-semibold text-amber-400 group-hover:text-amber-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition">
                                <span>{{ t('campaign.viewSheet') }}</span>
                                <AppIcon name="arrow-right" icon-class="w-3.5 h-3.5" />
                            </span>
                        </div>

                        <div
                            v-else
                            class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs text-slate-500"
                            :title="t('campaign.sheetHiddenByDm')"
                        >
                            <span class="inline-flex items-center gap-1.5">
                                <AppIcon name="lock" icon-class="w-3.5 h-3.5 text-amber-400/80 shrink-0" />
                                <span>{{ t('campaign.sheetHiddenByDm') }}</span>
                            </span>
                        </div>
                    </component>

                    <!-- DM Moderation Controls (outside router-link) -->
                    <div
                        v-if="isDm"
                        class="px-4 sm:px-5 py-2.5 border-t border-slate-800/80 bg-slate-950/60 flex flex-wrap items-center justify-between gap-2"
                    >
                        <button
                            type="button"
                            :disabled="moderatingSheetId === sheet.id"
                            @click="unlinkSheet(sheet)"
                            class="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-300 hover:text-amber-200 hover:bg-amber-500/10 border border-transparent hover:border-amber-500/30 transition cursor-pointer disabled:opacity-50"
                            :aria-label="t('campaign.unlinkSheetAria', { name: sheet.name })"
                            :title="t('campaign.unlinkSheetAria', { name: sheet.name })"
                        >
                            <AppIcon name="unlink" icon-class="w-3.5 h-3.5 shrink-0" />
                            <span>{{ t('campaign.unlinkSheetBtn') }}</span>
                        </button>

                        <button
                            type="button"
                            :disabled="moderatingSheetId === sheet.id"
                            @click="deletePartySheet(sheet)"
                            class="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-rose-300/90 hover:text-rose-200 hover:bg-rose-500/15 border border-transparent hover:border-rose-500/35 transition cursor-pointer disabled:opacity-50"
                            :aria-label="t('campaign.deleteSheetAria', { name: sheet.name })"
                            :title="t('campaign.deleteSheetAria', { name: sheet.name })"
                        >
                            <AppIcon name="trash" icon-class="w-3.5 h-3.5 shrink-0" />
                            <span>{{ t('campaign.deleteSheetBtn') }}</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Live Party Roll Log -->
        <CampaignRollFeed
            :campaign-id="campaign.id"
            :is-dm="isDm"
            :incoming-roll="latestBroadcastRoll"
            :clear-nonce="rollFeedClearNonce"
        />

        <!-- Active Shared Handouts & Ambience Player (hidden when empty) -->
        <CampaignMediaPanel
            viewer-only
            :campaign-id="campaign.id"
            :is-dm="isDm"
            :media="campaign.media || []"
            @refresh="fetchCampaign({ silent: true })"
        />

        <!-- Campaign Homebrew Armory (Read-only Showcase) -->
        <section class="space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="text-start">
                    <h2 class="font-display text-xl font-bold text-white flex items-center gap-2">
                        <AppIcon name="flame" icon-class="w-5 h-5 text-amber-400" />
                        <span>{{ t('armory.title') }}</span>
                    </h2>
                    <p class="text-xs text-slate-400 mt-0.5">
                        {{ isDm ? t('armory.subtitleDm') : t('armory.subtitlePlayer') }}
                    </p>
                </div>

                <button
                    v-if="isDm"
                    type="button"
                    @click="openDmSettings('armory')"
                    class="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-amber-300 hover:text-amber-200 transition shrink-0 cursor-pointer"
                >
                    <AppIcon name="settings" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('dmSettings.manageInSettingsBtn') }}</span>
                </button>
            </div>

            <div
                v-if="!campaign.items || campaign.items.length === 0"
                class="rounded-2xl bg-slate-900/40 border border-dashed border-slate-800 p-8 text-center"
            >
                <p class="text-slate-400 text-sm">
                    {{ isDm ? t('armory.emptyDm') : t('armory.emptyPlayer') }}
                </p>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div
                    v-for="item in campaign.items"
                    :key="item.id"
                    class="fantasy-card rounded-2xl p-4 sm:p-5 border-amber-500/20 hover:border-amber-400/50 transition flex flex-col justify-between gap-3 text-start min-w-0"
                >
                    <div class="space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                                {{ localizeItemType(item.type) }}
                            </span>

                            <div class="flex items-center gap-1.5">
                                <span
                                    v-if="item.magic_bonus"
                                    dir="ltr"
                                    class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums"
                                >
                                    {{ t('armory.magicTag', { bonus: item.magic_bonus }) }}
                                </span>
                                <span
                                    v-if="item.ac_bonus"
                                    dir="ltr"
                                    class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block tabular-nums"
                                >
                                    {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                                </span>
                            </div>
                        </div>

                        <div>
                            <h3 class="font-display text-lg font-bold text-amber-200 leading-snug">
                                {{ localizeItemName(item) }}
                            </h3>
                            <p
                                v-if="item.name_fa && localizeItemName(item) !== item.name"
                                dir="ltr"
                                class="text-[11px] font-mono text-slate-500 mt-0.5 inline-block"
                            >
                                {{ item.name }}
                            </p>
                        </div>

                        <!-- Mechanical Badges -->
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span
                                v-if="item.damage_dice"
                                class="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 font-medium"
                            >
                                <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                    {{ item.damage_dice }}
                                </span>
                                <span v-if="item.damage_type">{{ localizeDamageType(item.damage_type) }}</span>
                            </span>

                            <span
                                v-if="item.attack_stat && item.attack_stat !== 'none'"
                                class="text-[11px] px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-amber-300 font-medium"
                            >
                                {{ localizeAttackStat(item.attack_stat) }}
                            </span>

                            <span
                                v-for="prop in item.properties || []"
                                :key="prop"
                                class="text-[10px] px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-400"
                            >
                                {{ localizeProperty(prop) }}
                            </span>
                        </div>

                        <p v-if="localizeItemDesc(item)" class="text-xs text-slate-400 leading-relaxed line-clamp-3">
                            {{ localizeItemDesc(item) }}
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- DM Control Center Modal -->
        <DmSettingsModal
            v-if="isDm"
            :open="dmSettingsOpen"
            :initial-tab="dmSettingsTab"
            :campaign="campaign"
            :requires-force-close="requiresForceClose"
            :saving-details="savingDetails"
            :saving-rules="savingRules"
            :saving-level-range="savingLevelRange"
            :saving-combat-settings="savingCombatSettings"
            :updating-stats-lock="updatingStatsLock"
            :granting-rest="grantingRest"
            :clearing-rolls="clearingRolls"
            :updating-privacy="updatingPrivacy"
            :updating-lock="updatingLock"
            :regenerating-code="regeneratingCode"
            :deleting-campaign="deletingCampaign"
            :moderating-player-id="moderatingPlayerId"
            :suppress-escape="itemModalOpen || monsterModalOpen"
            @close="dmSettingsOpen = false"
            @refresh="fetchCampaign({ silent: true })"
            @save-details="saveCampaignDetails"
            @save-rules="saveTableRules"
            @save-level-range="saveLevelRange"
            @save-combat-settings="saveCombatSettings"
            @toggle-stats-lock="toggleStatsLock"
            @party-long-rest="grantPartyLongRest"
            @clear-rolls="clearCampaignRolls"
            @toggle-privacy="toggleSheetPrivacy"
            @toggle-lock="toggleTableLock"
            @regenerate-code="regenerateInviteCode"
            @kick-player="kickPlayer"
            @delete-campaign="deleteCampaign"
            @create-item="openCreateItem"
            @edit-item="openEditItem"
            @delete-item="deleteItem"
            @create-monster="openCreateMonster"
            @edit-monster="openEditMonster"
            @delete-monster="deleteMonster"
        />

        <!-- DM Homebrew Item Modal -->
        <CampaignItemModal
            :open="itemModalOpen"
            :campaign-id="campaign.id"
            :item="editingItem"
            @close="itemModalOpen = false"
            @saved="onItemSaved"
        />

        <!-- DM Bestiary Monster / Boss Modal -->
        <CampaignMonsterModal
            :open="monsterModalOpen"
            :campaign-id="campaign.id"
            :monster="editingMonster"
            @close="monsterModalOpen = false"
            @saved="onMonsterSaved"
        />

        <!-- Start Combat Modal -->
        <StartCombatModal
            v-if="isDm && combatEnabled"
            :open="startCombatOpen"
            :campaign-id="campaign.id"
            :monsters="campaign.monsters || []"
            :party-count="(campaign.character_sheets || []).length"
            :default-auto-roll="campaign.combat_settings?.initiative_mode === 'auto'"
            @close="startCombatOpen = false"
            @started="onCombatStarted"
        />

        <ImageLightboxModal
            :open="portraitLightbox.open"
            :src="portraitLightbox.src"
            :title="portraitLightbox.title"
            @close="portraitLightbox.open = false"
        />

        <!-- Guided Character Creation Wizard -->
        <CharacterWizardModal
            :open="wizardOpen"
            :campaign-id="campaign ? campaign.id : null"
            :min-level="isDm ? 1 : Number(campaign?.min_level) || 1"
            :max-level="isDm ? 20 : Number(campaign?.max_level) || 20"
            @close="wizardOpen = false"
        />

        <!-- Built-in Quick D20 Dice Roller -->
        <DiceRoller
            v-model:open="diceOpen"
            v-model:roll-mode="rollMode"
            :last-roll="lastRoll"
            :history="rollHistory"
            @roll-die="rollQuickDie"
            @clear-history="clearDiceHistory"
        />

        <!-- Quick Rules Reference Drawer -->
        <RulesReferenceDrawer
            :open="rulesDrawerOpen"
            @close="rulesDrawerOpen = false"
        />
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import HpBar from '../components/HpBar.vue';
import CampaignItemModal from '../components/CampaignItemModal.vue';
import CampaignMonsterModal from '../components/CampaignMonsterModal.vue';
import StartCombatModal from '../components/StartCombatModal.vue';
import ImageLightboxModal from '../components/ImageLightboxModal.vue';
import CombatQueueStrip from '../components/CombatQueueStrip.vue';
import CampaignRollFeed from '../components/CampaignRollFeed.vue';
import CampaignMediaPanel from '../components/CampaignMediaPanel.vue';
import DmSettingsModal from '../components/DmSettingsModal.vue';
import CharacterWizardModal from '../components/CharacterWizardModal.vue';
import RulesReferenceDrawer from '../components/RulesReferenceDrawer.vue';
import DiceRoller from '../components/DiceRoller.vue';
import { useI18n } from '../composables/useI18n';
import {
    useSessionHub,
    formatPlaytime,
    formatElapsedTimer,
} from '../composables/useSessionHub';
import {
    createRollEntry,
    broadcastCampaignRoll,
    isPrivateRoll,
} from '../utils/rollHelpers';

const route = useRoute();
const router = useRouter();
const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const {
    t,
    lang,
    abilityLabel,
    skillLabel,
    localizeRace,
    localizeClass,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeAttackStat,
    localizeDamageType,
    localizeProperty,
    translateApiMessage,
} = useI18n();

const rollI18nHelpers = {
    t,
    abilityLabel,
    skillLabel,
    localizeItemName,
    localizeDamageType,
};

const loading = ref(true);
const error = ref('');
const campaign = ref(null);
const isDm = ref(false);
const requiresForceClose = ref(false);
const copied = ref(false);
const codeCopied = ref(false);
const savingDetails = ref(false);
const savingRules = ref(false);
const savingLevelRange = ref(false);
const savingCombatSettings = ref(false);
const updatingStatsLock = ref(false);
const grantingRest = ref(false);
const clearingRolls = ref(false);
const rollFeedClearNonce = ref(0);
const updatingPrivacy = ref(false);
const updatingLock = ref(false);
const regeneratingCode = ref(false);
const deletingCampaign = ref(false);
const moderatingPlayerId = ref(null);
const moderatingSheetId = ref(null);
const quickStarting = ref(false);
const rulesExpanded = ref(false);

const dmSettingsOpen = ref(false);
const dmSettingsTab = ref('campaign');
const wizardOpen = ref(false);
const rulesDrawerOpen = ref(false);

const HERO_THEME_MAP = {
    amber: {
        border: 'border-amber-500/35',
        glow: 'bg-amber-500',
        gradient: 'bg-gradient-to-br from-amber-500/10 via-transparent to-amber-900/10',
    },
    crimson: {
        border: 'border-rose-500/40',
        glow: 'bg-rose-500',
        gradient: 'bg-gradient-to-br from-rose-500/15 via-transparent to-rose-950/20',
    },
    emerald: {
        border: 'border-emerald-500/35',
        glow: 'bg-emerald-500',
        gradient: 'bg-gradient-to-br from-emerald-500/12 via-transparent to-emerald-950/20',
    },
    violet: {
        border: 'border-violet-500/40',
        glow: 'bg-violet-500',
        gradient: 'bg-gradient-to-br from-violet-500/15 via-transparent to-indigo-950/25',
    },
};

const heroTheme = computed(() => {
    const key = campaign.value?.theme_color || 'amber';
    return HERO_THEME_MAP[key] || HERO_THEME_MAP.amber;
});

const {
    sessionVersion,
    tickNow,
    endingSessionIds,
    fetchReminders,
    endActiveSession,
} = useSessionHub();

const itemModalOpen = ref(false);
const editingItem = ref(null);
const monsterModalOpen = ref(false);
const editingMonster = ref(null);
const startCombatOpen = ref(false);
const combatActive = ref(false);
const combatRefreshNonce = ref(0);

const combatEnabled = computed(() => campaign.value?.combat_settings?.enabled !== false);

const portraitLightbox = reactive({ open: false, src: '', title: '' });
const openPortraitLightbox = (src, title) => {
    if (!src) return;
    portraitLightbox.src = src;
    portraitLightbox.title = title || '';
    portraitLightbox.open = true;
};

const onCombatStateChange = ({ active }) => {
    combatActive.value = Boolean(active);
};

const onCombatStarted = (data) => {
    startCombatOpen.value = false;
    combatActive.value = true;
    combatRefreshNonce.value += 1;
    if (Array.isArray(data?.created_monsters) && data.created_monsters.length > 0 && campaign.value) {
        if (!Array.isArray(campaign.value.monsters)) {
            campaign.value.monsters = [];
        }
        campaign.value.monsters = [...data.created_monsters, ...campaign.value.monsters];
    }
    toast?.success(t('combat.startedToast'));
};

const activeSession = computed(() =>
    (campaign.value?.sessions || []).find((s) => s.status === 'active') || null
);

const openDmSettings = (tab = 'campaign') => {
    dmSettingsTab.value = tab;
    dmSettingsOpen.value = true;
};

const quickStartSession = async () => {
    if (!campaign.value || !isDm.value || quickStarting.value) return;
    quickStarting.value = true;
    try {
        await api.post(`/campaigns/${campaign.value.id}/sessions/start`, {});
        toast?.success(t('sessions.startedToast'));
        await fetchReminders({ toast, t, lang: lang.value });
        await fetchCampaign({ silent: true });
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'sessions.startError'));
    } finally {
        quickStarting.value = false;
    }
};

const quickEndSession = async () => {
    if (!activeSession.value || !isDm.value) return;
    const res = await endActiveSession(activeSession.value, { toast, t, translateApiMessage });
    if (res) {
        await fetchCampaign({ silent: true });
    }
};

// Built-in Dice Roller & Live Roll Feed sync
const diceOpen = ref(false);
const rollMode = ref('normal');
const lastRoll = ref(null);
const rollHistory = ref([]);
const latestBroadcastRoll = ref(null);
let nextRollId = 1;

const healthStatusMeta = (status) => {
    switch (status) {
        case 'unconscious':
            return {
                label: t('hp.unconscious'),
                class: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
            };
        case 'critical':
            return {
                label: t('hp.critical'),
                class: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
            };
        case 'bloodied':
            return {
                label: t('hp.bloodied'),
                class: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
            };
        default:
            return {
                label: t('hp.healthy'),
                class: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
            };
    }
};

const saveCampaignDetails = async (payload) => {
    if (!campaign.value || !isDm.value || savingDetails.value) return;
    savingDetails.value = true;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, payload);
        const updated = data.campaign || payload;
        campaign.value.name = updated.name ?? payload.name;
        campaign.value.description = updated.description ?? null;
        campaign.value.theme_color = updated.theme_color || payload.theme_color || 'amber';
        toast?.success(t('dmSettings.detailsSavedToast'));
        await fetchReminders({ toast, t, lang: lang.value });
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.detailsSaveError'));
    } finally {
        savingDetails.value = false;
    }
};

const saveTableRules = async (payload) => {
    if (!campaign.value || !isDm.value || savingRules.value) return;
    savingRules.value = true;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, payload);
        const updated = data.campaign || payload;
        campaign.value.table_rules = updated.table_rules ?? null;
        toast?.success(t('dmSettings.rulesSavedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.detailsSaveError'));
    } finally {
        savingRules.value = false;
    }
};

const grantPartyLongRest = async () => {
    if (!campaign.value || !isDm.value || grantingRest.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('dmSettings.partyLongRestConfirmTitle'),
              message: t('dmSettings.partyLongRestConfirmMsg'),
              confirmLabel: t('dmSettings.partyLongRestConfirmBtn'),
              cancelLabel: t('common.cancel'),
          })
        : true;

    if (!confirmed) return;

    grantingRest.value = true;
    try {
        const { data } = await api.post(`/campaigns/${campaign.value.id}/party-long-rest`);
        await fetchCampaign({ silent: true });
        toast?.success(
            t('dmSettings.partyLongRestToast', { count: data.restored_count ?? 0 })
        );
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.partyLongRestError'));
    } finally {
        grantingRest.value = false;
    }
};

const clearCampaignRolls = async () => {
    if (!campaign.value || !isDm.value || clearingRolls.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('dmSettings.clearRollsConfirmTitle'),
              message: t('dmSettings.clearRollsConfirmMsg'),
              confirmLabel: t('dmSettings.clearRollsConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    clearingRolls.value = true;
    try {
        await api.delete(`/campaigns/${campaign.value.id}/rolls`);
        latestBroadcastRoll.value = null;
        rollFeedClearNonce.value += 1;
        toast?.success(t('dmSettings.clearRollsToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.clearRollsError'));
    } finally {
        clearingRolls.value = false;
    }
};

const saveLevelRange = async (payload) => {
    if (!campaign.value || !isDm.value || savingLevelRange.value) return;
    savingLevelRange.value = true;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, payload);
        const updated = data.campaign || payload;
        campaign.value.min_level = Number(updated.min_level ?? payload.min_level) || 1;
        campaign.value.max_level = Number(updated.max_level ?? payload.max_level) || 20;
        toast?.success(t('dmSettings.levelRangeSavedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.detailsSaveError'));
    } finally {
        savingLevelRange.value = false;
    }
};

const saveCombatSettings = async (payload) => {
    if (!campaign.value || !isDm.value || savingCombatSettings.value) return;
    savingCombatSettings.value = true;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, {
            combat_settings: payload,
        });
        campaign.value.combat_settings = data.combat_settings || payload;
        toast?.success(t('combatSettings.savedToast'));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'combatSettings.saveError'));
    } finally {
        savingCombatSettings.value = false;
    }
};

const toggleStatsLock = async () => {
    if (!campaign.value || !isDm.value || updatingStatsLock.value) return;
    updatingStatsLock.value = true;
    const nextValue = !campaign.value.lock_sheet_stats;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, {
            lock_sheet_stats: nextValue,
        });
        campaign.value.lock_sheet_stats = Boolean(data.lock_sheet_stats ?? nextValue);
        toast?.success(
            campaign.value.lock_sheet_stats
                ? t('dmSettings.statsLockUpdatedToast')
                : t('dmSettings.statsUnlockUpdatedToast')
        );
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.detailsSaveError'));
    } finally {
        updatingStatsLock.value = false;
    }
};

const toggleTableLock = async () => {
    if (!campaign.value || !isDm.value || updatingLock.value) return;
    updatingLock.value = true;
    const nextValue = !campaign.value.is_locked;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, {
            is_locked: nextValue,
        });
        campaign.value.is_locked = Boolean(data.is_locked ?? nextValue);
        toast?.success(
            campaign.value.is_locked
                ? t('dmSettings.lockedUpdatedToast')
                : t('dmSettings.unlockedUpdatedToast')
        );
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.detailsSaveError'));
    } finally {
        updatingLock.value = false;
    }
};

const regenerateInviteCode = async () => {
    if (!campaign.value || !isDm.value || regeneratingCode.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('dmSettings.regenConfirmTitle'),
              message: t('dmSettings.regenConfirmMsg'),
              confirmLabel: t('dmSettings.regenConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    regeneratingCode.value = true;
    try {
        const { data } = await api.post(`/campaigns/${campaign.value.id}/regenerate-code`);
        if (data.invite_code) {
            campaign.value.invite_code = data.invite_code;
        }
        toast?.success(t('dmSettings.regenCodeToast', { code: campaign.value.invite_code }));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.regenCodeError'));
    } finally {
        regeneratingCode.value = false;
    }
};

const toggleSheetPrivacy = async () => {
    if (!campaign.value || !isDm.value || updatingPrivacy.value) return;
    updatingPrivacy.value = true;
    const nextValue = !campaign.value.players_can_view_sheets;

    try {
        const { data } = await api.patch(`/campaigns/${campaign.value.id}/settings`, {
            players_can_view_sheets: nextValue,
        });
        campaign.value.players_can_view_sheets = Boolean(
            data.players_can_view_sheets ?? nextValue
        );
        toast?.success(
            campaign.value.players_can_view_sheets
                ? t('campaign.privacyUpdatedPublicToast')
                : t('campaign.privacyUpdatedPrivateToast')
        );
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'campaign.privacyUpdateError'));
    } finally {
        updatingPrivacy.value = false;
    }
};

const deleteCampaign = async () => {
    if (!campaign.value || !isDm.value || deletingCampaign.value) return;

    const campaignName = campaign.value.name;
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('dmSettings.deleteConfirmTitle'),
              message: t('dmSettings.deleteConfirmMsg', { name: campaignName }),
              confirmLabel: t('dmSettings.deleteConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    deletingCampaign.value = true;
    try {
        await api.delete(`/campaigns/${campaign.value.id}`);
        dmSettingsOpen.value = false;
        await fetchReminders({ toast, t, lang: lang.value });
        toast?.success(t('dmSettings.deletedCampaignToast', { name: campaignName }));
        router.push('/');
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'dmSettings.deleteCampaignError'));
    } finally {
        deletingCampaign.value = false;
    }
};

const kickPlayer = async (player) => {
    if (!campaign.value || !isDm.value || !player || moderatingPlayerId.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('campaign.kickConfirmTitle'),
              message: t('campaign.kickConfirmMsg', { name: player.name }),
              confirmLabel: t('campaign.kickConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    moderatingPlayerId.value = player.id;
    try {
        await api.delete(`/campaigns/${campaign.value.id}/players/${player.id}`);
        toast?.success(t('campaign.playerKickedToast', { name: player.name }));
        await fetchCampaign({ silent: true });
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'campaign.kickError'));
    } finally {
        moderatingPlayerId.value = null;
    }
};

const unlinkSheet = async (sheet) => {
    if (!campaign.value || !isDm.value || !sheet || moderatingSheetId.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('campaign.unlinkConfirmTitle'),
              message: t('campaign.unlinkConfirmMsg', { name: sheet.name }),
              confirmLabel: t('campaign.unlinkConfirmBtn'),
              cancelLabel: t('common.cancel'),
          })
        : true;

    if (!confirmed) return;

    moderatingSheetId.value = sheet.id;
    try {
        await api.post(`/campaigns/${campaign.value.id}/sheets/${sheet.id}/unlink`);
        toast?.success(t('campaign.sheetUnlinkedToast', { name: sheet.name }));
        await fetchCampaign({ silent: true });
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'campaign.unlinkError'));
    } finally {
        moderatingSheetId.value = null;
    }
};

const deletePartySheet = async (sheet) => {
    if (!campaign.value || !isDm.value || !sheet || moderatingSheetId.value) return;

    const confirmed = askConfirm
        ? await askConfirm({
              title: t('campaign.deleteSheetConfirmTitle'),
              message: t('campaign.deleteSheetConfirmMsg', { name: sheet.name }),
              confirmLabel: t('campaign.deleteSheetConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    moderatingSheetId.value = sheet.id;
    try {
        await api.delete(`/sheets/${sheet.id}`);
        toast?.success(t('campaign.sheetDeletedToast', { name: sheet.name }));
        await fetchCampaign({ silent: true });
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'campaign.deleteSheetError'));
    } finally {
        moderatingSheetId.value = null;
    }
};

const rollQuickDie = (sides) => {
    if (!campaign.value) return;
    const entry = createRollEntry(nextRollId++, { kind: 'die' }, sides, 0, rollMode.value);
    entry.isPrivate = isPrivateRoll.value;

    lastRoll.value = entry;
    rollHistory.value = [entry, ...rollHistory.value].slice(0, 10);
    diceOpen.value = true;

    broadcastCampaignRoll(campaign.value.id, entry, rollI18nHelpers, {
        characterName: isDm.value ? t('rollFeed.dmRoller') : '',
        isPrivate: entry.isPrivate,
    }).then((saved) => {
        if (saved) latestBroadcastRoll.value = saved;
    });
};

const clearDiceHistory = () => {
    rollHistory.value = lastRoll.value ? [lastRoll.value] : [];
};

const formatTableMembers = (count) => {
    const safeCount = Number(count) || 1;
    return safeCount === 1
        ? t('campaign.tableMembersSingular', { count: safeCount })
        : t('campaign.tableMembersPlural', { count: safeCount });
};

const fetchCampaign = async ({ silent = false } = {}) => {
    if (!silent) {
        loading.value = true;
    }
    error.value = '';
    try {
        const { data } = await api.get(`/campaigns/${route.params.id}`);
        campaign.value = data.campaign;
        if (!Array.isArray(campaign.value.items)) {
            campaign.value.items = [];
        }
        if (!Array.isArray(campaign.value.sessions)) {
            campaign.value.sessions = [];
        }
        if (!Array.isArray(campaign.value.media)) {
            campaign.value.media = [];
        }
        if (!Array.isArray(campaign.value.monsters)) {
            campaign.value.monsters = [];
        }
        isDm.value = data.is_dm;
        requiresForceClose.value = !!data.requires_force_close;
    } catch (err) {
        if (!silent) {
            error.value = translateApiMessage(err.response?.data?.message, 'campaign.loadError');
        }
    } finally {
        loading.value = false;
    }
};

const openCreateItem = () => {
    editingItem.value = null;
    itemModalOpen.value = true;
};

const openEditItem = (item) => {
    editingItem.value = item;
    itemModalOpen.value = true;
};

const onItemSaved = ({ item, isEdit }) => {
    itemModalOpen.value = false;
    if (!campaign.value) return;

    if (isEdit) {
        campaign.value.items = campaign.value.items.map((existing) =>
            existing.id === item.id ? item : existing
        );
        toast?.success(t('armory.updatedToast', { name: localizeItemName(item) }));
    } else {
        campaign.value.items = [item, ...(campaign.value.items || [])];
        toast?.success(t('armory.createdToast', { name: localizeItemName(item) }));
    }
};

const deleteItem = async (item) => {
    const displayName = localizeItemName(item);
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('armory.deleteConfirmTitle'),
              message: t('armory.deleteConfirmMsg', { name: displayName }),
              confirmLabel: t('armory.deleteConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    try {
        await api.delete(`/campaigns/${campaign.value.id}/items/${item.id}`);
        campaign.value.items = campaign.value.items.filter((i) => i.id !== item.id);
        toast?.success(t('armory.deletedToast', { name: displayName }));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'armory.deleteError'));
    }
};

const openCreateMonster = () => {
    editingMonster.value = null;
    monsterModalOpen.value = true;
};

const openEditMonster = (monster) => {
    editingMonster.value = monster;
    monsterModalOpen.value = true;
};

const onMonsterSaved = ({ monster, isEdit }) => {
    monsterModalOpen.value = false;
    if (!campaign.value) return;

    if (isEdit) {
        campaign.value.monsters = (campaign.value.monsters || []).map((existing) =>
            existing.id === monster.id ? monster : existing
        );
        toast?.success(t('bestiary.updatedToast', { name: localizeItemName(monster) }));
    } else {
        campaign.value.monsters = [monster, ...(campaign.value.monsters || [])];
        toast?.success(t('bestiary.createdToast', { name: localizeItemName(monster) }));
    }
};

const deleteMonster = async (monster) => {
    const displayName = localizeItemName(monster);
    const confirmed = askConfirm
        ? await askConfirm({
              title: t('bestiary.deleteConfirmTitle'),
              message: t('bestiary.deleteConfirmMsg', { name: displayName }),
              confirmLabel: t('bestiary.deleteConfirmBtn'),
              cancelLabel: t('common.cancel'),
              variant: 'danger',
          })
        : true;

    if (!confirmed) return;

    try {
        await api.delete(`/campaigns/${campaign.value.id}/monsters/${monster.id}`);
        campaign.value.monsters = (campaign.value.monsters || []).filter((m) => m.id !== monster.id);
        toast?.success(t('bestiary.deletedToast', { name: displayName }));
    } catch (err) {
        toast?.error(translateApiMessage(err.response?.data?.message, 'bestiary.deleteError'));
    }
};

const copyInviteCode = async () => {
    try {
        await navigator.clipboard.writeText(campaign.value.invite_code);
        codeCopied.value = true;
        toast?.success(t('campaign.codeCopied', { code: campaign.value.invite_code }));
        setTimeout(() => (codeCopied.value = false), 2000);
    } catch (_) {
        toast?.error(t('campaign.copyCodeError'));
    }
};

const copyInviteLink = async () => {
    const link = `${window.location.origin}/join/${campaign.value.invite_code}`;
    try {
        await navigator.clipboard.writeText(link);
        copied.value = true;
        toast?.success(t('campaign.linkCopied'));
        setTimeout(() => (copied.value = false), 2000);
    } catch (_) {
        toast?.error(t('campaign.copyLinkError'));
    }
};

watch(() => route.params.id, () => fetchCampaign({ silent: false }));
watch(sessionVersion, () => fetchCampaign({ silent: true }));
onMounted(() => fetchCampaign({ silent: false }));
</script>
