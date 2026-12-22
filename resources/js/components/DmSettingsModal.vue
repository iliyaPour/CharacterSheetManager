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
                    class="fantasy-card w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl border border-amber-500/35 overflow-hidden shadow-2xl"
                    role="dialog"
                    aria-modal="true"
                    :aria-label="t('dmSettings.modalTitle')"
                >
                    <!-- Modal Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 bg-slate-900/75 flex items-center justify-between gap-3 shrink-0">
                        <div class="flex items-center gap-3 text-start min-w-0">
                            <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="settings" icon-class="w-5 h-5" />
                            </span>
                            <div class="min-w-0">
                                <h2 class="font-display text-base sm:text-lg font-bold text-white truncate">
                                    {{ t('dmSettings.modalTitle') }}
                                </h2>
                                <p class="text-[11px] sm:text-xs text-slate-400 truncate">
                                    {{ t('dmSettings.modalSubtitle') }}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            @click="$emit('close')"
                            class="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer shrink-0"
                            :aria-label="t('dmSettings.closeAria')"
                        >
                            <AppIcon name="x" icon-class="w-5 h-5" />
                        </button>
                    </div>

                    <!-- 4-Tab Bar -->
                    <div class="px-3 sm:px-6 py-2.5 border-b border-slate-800/80 bg-slate-950/60 shrink-0 overflow-x-auto">
                        <div class="flex items-center gap-1.5 min-w-max" role="tablist">
                            <button
                                v-for="tab in tabs"
                                :key="tab.key"
                                type="button"
                                role="tab"
                                :aria-selected="activeTab === tab.key"
                                @click="activeTab = tab.key"
                                class="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer whitespace-nowrap"
                                :class="
                                    activeTab === tab.key
                                        ? 'bg-amber-500/20 border-amber-400/60 text-amber-200 shadow-sm'
                                        : 'bg-slate-900/60 border-slate-800/90 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                                "
                            >
                                <AppIcon :name="tab.icon" icon-class="w-4 h-4 shrink-0" />
                                <span>{{ tab.label }}</span>
                                <span
                                    v-if="tab.badge"
                                    dir="ltr"
                                    class="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-mono font-bold tabular-nums"
                                    :class="
                                        tab.badgeTone === 'live'
                                            ? 'bg-rose-500 text-white'
                                            : 'bg-slate-800 text-slate-300'
                                    "
                                >
                                    {{ tab.badge }}
                                </span>
                            </button>
                        </div>
                    </div>

                    <!-- Scrollable Tab Body -->
                    <div class="p-4 sm:p-6 flex-1 min-h-0 overflow-y-auto space-y-5 text-start">
                        <!-- Tab 1: Campaign & Invites -->
                        <div v-if="activeTab === 'campaign'" class="space-y-5">
                            <!-- Campaign Identity, Theme & House Rules -->
                            <form
                                @submit.prevent="submitDetails"
                                class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4"
                            >
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="crown" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('dmSettings.identityTitle') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.identityDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <div class="space-y-3.5 pt-2 border-t border-slate-800/80">
                                    <div>
                                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                            {{ t('dmSettings.nameLabel') }}
                                        </label>
                                        <input
                                            v-model.trim="detailsForm.name"
                                            type="text"
                                            dir="auto"
                                            required
                                            maxlength="255"
                                            :placeholder="t('dmSettings.namePlaceholder')"
                                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                                        />
                                    </div>

                                    <div>
                                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                            {{ t('dmSettings.descLabel') }}
                                        </label>
                                        <textarea
                                            v-model="detailsForm.description"
                                            rows="2"
                                            dir="auto"
                                            maxlength="1000"
                                            :placeholder="t('dmSettings.descPlaceholder')"
                                            class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed"
                                        ></textarea>
                                    </div>

                                    <!-- Banner Theme Color Selector -->
                                    <div>
                                        <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                            {{ t('dmSettings.themeLabel') }}
                                        </label>
                                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                            <button
                                                v-for="theme in themeOptions"
                                                :key="theme.key"
                                                type="button"
                                                @click="detailsForm.theme_color = theme.key"
                                                class="min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer"
                                                :class="
                                                    detailsForm.theme_color === theme.key
                                                        ? theme.activeClass
                                                        : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                                "
                                            >
                                                <span
                                                    class="w-3.5 h-3.5 rounded-full shrink-0 ring-2 ring-white/15"
                                                    :class="theme.swatchClass"
                                                ></span>
                                                <span class="truncate">{{ theme.label }}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div class="pt-3 border-t border-slate-800/80 flex justify-end">
                                    <button
                                        type="submit"
                                        :disabled="savingDetails || !detailsForm.name"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="save" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                savingDetails
                                                    ? t('dmSettings.savingDetailsBtn')
                                                    : t('dmSettings.saveDetailsBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </form>

                            <!-- Invite Security & Table Privacy -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4">
                                <div class="flex items-start gap-3">
                                    <span
                                        class="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                                        :class="
                                            campaign.is_locked
                                                ? 'bg-rose-500/15 border-rose-500/35 text-rose-400'
                                                : 'bg-sky-500/15 border-sky-500/35 text-sky-400'
                                        "
                                    >
                                        <AppIcon :name="campaign.is_locked ? 'lock' : 'shield'" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('dmSettings.invitesSecurityTitle') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.invitesSecurityDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <!-- Lock Table / Close Invites Toggle -->
                                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-100">
                                            {{ t('dmSettings.lockTableLabel') }}
                                        </p>
                                        <p class="text-xs text-slate-400 mt-0.5">
                                            {{
                                                updatingLock
                                                    ? t('campaign.privacySaving')
                                                    : campaign.is_locked
                                                      ? t('dmSettings.lockTableLockedHint')
                                                      : t('dmSettings.lockTableOpenHint')
                                            }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        :aria-checked="!!campaign.is_locked"
                                        :disabled="updatingLock"
                                        @click="$emit('toggle-lock')"
                                        class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer disabled:opacity-50"
                                        :aria-label="t('dmSettings.lockTableLabel')"
                                    >
                                        <span
                                            class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                            :class="
                                                campaign.is_locked
                                                    ? 'bg-rose-500/85 border-rose-400'
                                                    : 'bg-slate-800 border-slate-700'
                                            "
                                        >
                                            <span
                                                class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                                :class="
                                                    campaign.is_locked
                                                        ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                                                "
                                            ></span>
                                        </span>
                                    </button>
                                </div>

                                <!-- Regenerate Invite Code -->
                                <div class="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div class="flex items-center gap-2.5 flex-wrap">
                                        <span class="text-xs font-semibold text-slate-400">
                                            {{ t('dmSettings.currentCodeLabel') }}:
                                        </span>
                                        <span
                                            dir="ltr"
                                            class="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 font-mono font-bold tabular-nums text-amber-300 text-sm tracking-[0.2em] inline-block"
                                        >
                                            {{ campaign.invite_code }}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        :disabled="regeneratingCode"
                                        @click="$emit('regenerate-code')"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-amber-500/15 border border-slate-700 hover:border-amber-500/40 text-xs font-bold text-slate-200 hover:text-amber-200 transition cursor-pointer shrink-0 disabled:opacity-50"
                                    >
                                        <AppIcon name="refresh" icon-class="w-3.5 h-3.5 shrink-0" />
                                        <span>{{ t('dmSettings.regenCodeBtn') }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Party Members Moderation -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-3.5">
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="users" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('dmSettings.partyMembersTitle') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.partyMembersDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <div
                                    v-if="!campaign.players || campaign.players.length === 0"
                                    class="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-4 text-center text-xs text-slate-400"
                                >
                                    {{ t('dmSettings.noPlayersYet') }}
                                </div>

                                <div v-else class="space-y-2 max-h-56 overflow-y-auto pe-1">
                                    <div
                                        v-for="player in campaign.players"
                                        :key="player.id"
                                        class="rounded-xl bg-slate-900/75 border border-slate-800 px-3 py-2 flex items-center justify-between gap-2.5"
                                    >
                                        <div class="flex items-center gap-2 min-w-0">
                                            <AppIcon name="sword" icon-class="w-4 h-4 text-emerald-400 shrink-0" />
                                            <span class="text-xs sm:text-sm font-semibold text-slate-100 truncate">
                                                {{ player.name }}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            :disabled="moderatingPlayerId === player.id"
                                            @click="$emit('kick-player', player)"
                                            class="inline-flex items-center justify-center gap-1 min-w-[32px] min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-rose-500/15 border border-slate-800 hover:border-rose-500/40 text-xs font-semibold text-slate-300 hover:text-rose-300 transition cursor-pointer shrink-0 disabled:opacity-50"
                                            :aria-label="t('campaign.kickPlayerAria', { name: player.name })"
                                            :title="t('campaign.kickPlayerAria', { name: player.name })"
                                        >
                                            <AppIcon name="x" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('dmSettings.kickBtn') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Danger Zone -->
                            <div class="rounded-2xl bg-rose-950/20 border border-rose-500/35 p-4 sm:p-5 space-y-4">
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="alert" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-rose-200">
                                            {{ t('dmSettings.dangerZoneTitle') }}
                                        </h3>
                                        <p class="text-xs text-rose-200/80 leading-relaxed">
                                            {{ t('dmSettings.dangerZoneDesc', { name: campaign.name }) }}
                                        </p>
                                    </div>
                                </div>

                                <div class="pt-3 border-t border-rose-500/20 flex justify-end">
                                    <button
                                        type="button"
                                        :disabled="deletingCampaign"
                                        @click="$emit('delete-campaign')"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/45 text-rose-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="trash" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                deletingCampaign
                                                    ? t('dmSettings.deletingCampaignBtn')
                                                    : t('dmSettings.deleteCampaignBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 2: Table Rules & Quick Actions -->
                        <div v-else-if="activeTab === 'actions'" class="space-y-5">
                            <!-- Sheet Stat/Level Locks, Visibility & Level Range -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4">
                                <!-- Lock Core Stats & Level During Play -->
                                <div class="flex items-center justify-between gap-4">
                                    <div class="flex items-start gap-3 min-w-0">
                                        <span
                                            class="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                                            :class="
                                                campaign.lock_sheet_stats
                                                    ? 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                                                    : 'bg-slate-900 border-slate-800 text-slate-400'
                                            "
                                        >
                                            <AppIcon :name="campaign.lock_sheet_stats ? 'lock' : 'shield'" icon-class="w-5 h-5" />
                                        </span>
                                        <div class="min-w-0">
                                            <p class="text-sm font-semibold text-slate-100">
                                                {{ t('dmSettings.lockStatsLabel') }}
                                            </p>
                                            <p class="text-xs text-slate-400 mt-0.5 leading-relaxed">
                                                {{
                                                    updatingStatsLock
                                                        ? t('campaign.privacySaving')
                                                        : campaign.lock_sheet_stats
                                                          ? t('dmSettings.lockStatsLockedHint')
                                                          : t('dmSettings.lockStatsOpenHint')
                                                }}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        :aria-checked="!!campaign.lock_sheet_stats"
                                        :disabled="updatingStatsLock"
                                        @click="$emit('toggle-stats-lock')"
                                        class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer disabled:opacity-50"
                                        :aria-label="t('dmSettings.lockStatsLabel')"
                                    >
                                        <span
                                            class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                            :class="
                                                campaign.lock_sheet_stats
                                                    ? 'bg-amber-500/85 border-amber-400'
                                                    : 'bg-slate-800 border-slate-700'
                                            "
                                        >
                                            <span
                                                class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                                :class="
                                                    campaign.lock_sheet_stats
                                                        ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                                                "
                                            ></span>
                                        </span>
                                    </button>
                                </div>

                                <!-- Allow Players to View Party Sheets Toggle -->
                                <div class="pt-3.5 border-t border-slate-800/80 flex items-center justify-between gap-4">
                                    <div class="flex items-start gap-3 min-w-0">
                                        <span
                                            class="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                                            :class="
                                                campaign.players_can_view_sheets
                                                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                                                    : 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                                            "
                                        >
                                            <AppIcon
                                                :name="campaign.players_can_view_sheets ? 'eye' : 'lock'"
                                                icon-class="w-5 h-5"
                                            />
                                        </span>
                                        <div class="min-w-0">
                                            <p class="text-sm font-semibold text-slate-100">
                                                {{ t('campaign.privacyToggleLabel') }}
                                            </p>
                                            <p class="text-xs text-slate-400 mt-0.5 leading-relaxed">
                                                {{
                                                    updatingPrivacy
                                                        ? t('campaign.privacySaving')
                                                        : campaign.players_can_view_sheets
                                                          ? t('campaign.privacyPublicHint')
                                                          : t('campaign.privacyPrivateHint')
                                                }}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        :aria-checked="!!campaign.players_can_view_sheets"
                                        :disabled="updatingPrivacy"
                                        @click="$emit('toggle-privacy')"
                                        class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer disabled:opacity-50"
                                        :aria-label="t('campaign.privacyToggleLabel')"
                                    >
                                        <span
                                            class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                            :class="
                                                campaign.players_can_view_sheets
                                                    ? 'bg-emerald-500/85 border-emerald-400'
                                                    : 'bg-slate-800 border-slate-700'
                                            "
                                        >
                                            <span
                                                class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                                :class="
                                                    campaign.players_can_view_sheets
                                                        ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                                                "
                                            ></span>
                                        </span>
                                    </button>
                                </div>

                                <!-- Allowed Character Level Range -->
                                <form
                                    @submit.prevent="submitLevelRange"
                                    class="pt-3.5 border-t border-slate-800/80 space-y-3"
                                >
                                    <div class="space-y-0.5">
                                        <p class="text-sm font-semibold text-slate-100">
                                            {{ t('dmSettings.levelRangeTitle') }}
                                        </p>
                                        <p class="text-xs text-slate-400">
                                            {{ t('dmSettings.levelRangeDesc') }}
                                        </p>
                                    </div>

                                    <div class="grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end">
                                        <div class="sm:col-span-4">
                                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('dmSettings.minLevelLabel') }}
                                            </label>
                                            <input
                                                v-model.number="detailsForm.min_level"
                                                type="number"
                                                dir="ltr"
                                                min="1"
                                                max="20"
                                                required
                                                class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                            />
                                        </div>

                                        <div class="sm:col-span-4">
                                            <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                                {{ t('dmSettings.maxLevelLabel') }}
                                            </label>
                                            <input
                                                v-model.number="detailsForm.max_level"
                                                type="number"
                                                dir="ltr"
                                                min="1"
                                                max="20"
                                                required
                                                class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                            />
                                        </div>

                                        <div class="col-span-2 sm:col-span-4">
                                            <button
                                                type="submit"
                                                :disabled="savingLevelRange"
                                                class="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
                                            >
                                                <AppIcon name="save" icon-class="w-3.5 h-3.5 shrink-0" />
                                                <span>
                                                    {{
                                                        savingLevelRange
                                                            ? t('dmSettings.savingDetailsBtn')
                                                            : t('dmSettings.saveLevelRangeBtn')
                                                    }}
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <!-- House / Table Rules Editor -->
                            <form
                                @submit.prevent="submitRules"
                                class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4"
                            >
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="scroll" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('dmSettings.rulesEditorTitle') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.rulesEditorDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <textarea
                                        v-model="detailsForm.table_rules"
                                        rows="4"
                                        dir="auto"
                                        maxlength="5000"
                                        :placeholder="t('dmSettings.rulesPlaceholder')"
                                        class="fantasy-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed"
                                    ></textarea>
                                </div>

                                <div class="pt-3 border-t border-slate-800/80 flex justify-end">
                                    <button
                                        type="submit"
                                        :disabled="savingRules"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="save" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                savingRules
                                                    ? t('dmSettings.savingDetailsBtn')
                                                    : t('dmSettings.saveRulesBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </form>

                            <!-- One-Click Party Quick Actions -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4">
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="zap" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('dmSettings.quickActionsTitle') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.quickActionsDesc') }}
                                        </p>
                                    </div>
                                </div>

                                <!-- Grant Party Long Rest -->
                                <div class="rounded-xl bg-emerald-950/20 border border-emerald-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                                    <div class="min-w-0 space-y-1">
                                        <p class="text-sm font-bold text-emerald-200 flex items-center gap-2">
                                            <AppIcon name="sparkles" icon-class="w-4 h-4 text-amber-300 shrink-0" />
                                            <span>{{ t('dmSettings.partyLongRestTitle') }}</span>
                                        </p>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.partyLongRestDesc') }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        :disabled="grantingRest"
                                        @click="$emit('party-long-rest')"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer shrink-0 disabled:opacity-50 w-full sm:w-auto shadow-sm"
                                    >
                                        <AppIcon name="refresh" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                grantingRest
                                                    ? t('dmSettings.partyLongRestWorking')
                                                    : t('dmSettings.partyLongRestBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>

                                <!-- Clear Party Roll Log -->
                                <div class="rounded-xl bg-rose-950/20 border border-rose-500/30 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                                    <div class="min-w-0 space-y-1">
                                        <p class="text-sm font-bold text-rose-200 flex items-center gap-2">
                                            <AppIcon name="d20" icon-class="w-4 h-4 text-amber-400 shrink-0" />
                                            <span>{{ t('dmSettings.clearRollsTitle') }}</span>
                                        </p>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('dmSettings.clearRollsDesc') }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        :disabled="clearingRolls"
                                        @click="$emit('clear-rolls')"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 border border-rose-500/45 text-rose-200 hover:text-slate-950 font-bold text-xs transition cursor-pointer shrink-0 disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="trash" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                clearingRolls
                                                    ? t('dmSettings.clearRollsWorking')
                                                    : t('dmSettings.clearRollsBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 3: Session & Schedule -->
                        <div v-else-if="activeTab === 'sessions'">
                            <CampaignSessionPanel
                                embedded
                                :campaign-id="campaign.id"
                                :is-dm="true"
                                :sessions="campaign.sessions || []"
                                :requires-force-close="requiresForceClose"
                                @refresh="$emit('refresh')"
                            />
                        </div>

                        <!-- Tab 3: Handouts & Ambience -->
                        <div v-else-if="activeTab === 'media'">
                            <CampaignMediaPanel
                                embedded
                                :campaign-id="campaign.id"
                                :is-dm="true"
                                :media="campaign.media || []"
                                @refresh="$emit('refresh')"
                            />
                        </div>

                        <!-- Tab 4: Homebrew Armory -->
                        <div v-else-if="activeTab === 'armory'" class="space-y-4">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-slate-950/75 border border-slate-800/80 p-4">
                                <p class="text-xs text-slate-400 leading-relaxed min-w-0">
                                    {{ t('dmSettings.armoryHint') }}
                                </p>
                                <button
                                    type="button"
                                    @click="$emit('create-item')"
                                    class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition shrink-0 cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-4 h-4" />
                                    <span>{{ t('armory.createBtn') }}</span>
                                </button>
                            </div>

                            <div
                                v-if="!campaign.items || campaign.items.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/40 p-8 text-center text-xs text-slate-400"
                            >
                                {{ t('armory.emptyDm') }}
                            </div>

                            <div v-else class="space-y-2.5">
                                <div
                                    v-for="item in campaign.items"
                                    :key="item.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/35 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
                                >
                                    <div class="min-w-0 space-y-1.5">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <span class="font-display text-sm sm:text-base font-bold text-amber-200 truncate">
                                                {{ localizeItemName(item) }}
                                            </span>
                                            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                                                {{ localizeItemType(item.type) }}
                                            </span>
                                            <span
                                                v-if="item.magic_bonus"
                                                dir="ltr"
                                                class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums"
                                            >
                                                {{ t('armory.magicTag', { bonus: item.magic_bonus }) }}
                                            </span>
                                            <span
                                                v-if="item.ac_bonus"
                                                dir="ltr"
                                                class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block tabular-nums"
                                            >
                                                {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                                            </span>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                                            <span
                                                v-if="item.damage_dice"
                                                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300"
                                            >
                                                <span dir="ltr" class="font-mono font-bold tabular-nums">{{ item.damage_dice }}</span>
                                                <span v-if="item.damage_type">{{ localizeDamageType(item.damage_type) }}</span>
                                            </span>
                                            <span
                                                v-if="item.attack_stat && item.attack_stat !== 'none'"
                                                class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-amber-300"
                                            >
                                                {{ localizeAttackStat(item.attack_stat) }}
                                            </span>
                                            <span v-if="localizeItemDesc(item)" class="truncate max-w-md text-slate-500">
                                                {{ localizeItemDesc(item) }}
                                            </span>
                                        </div>
                                    </div>

                                    <div class="flex items-center justify-end gap-2 shrink-0">
                                        <button
                                            type="button"
                                            @click="$emit('edit-item', item)"
                                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-semibold text-amber-300 transition cursor-pointer"
                                        >
                                            <AppIcon name="edit" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('armory.editBtn') }}</span>
                                        </button>
                                        <button
                                            type="button"
                                            @click="$emit('delete-item', item)"
                                            class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-500/15 border border-slate-800 hover:border-rose-500/35 text-xs font-semibold text-slate-400 hover:text-rose-300 transition cursor-pointer"
                                        >
                                            <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('common.delete') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 6: Combat Settings & Bestiary -->
                        <div v-else-if="activeTab === 'combat'" class="space-y-5">
                            <!-- Combat Settings Form -->
                            <form
                                @submit.prevent="submitCombatSettings"
                                class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4"
                            >
                                <div class="flex items-start gap-3">
                                    <span class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0">
                                        <AppIcon name="sword" icon-class="w-5 h-5" />
                                    </span>
                                    <div class="min-w-0 space-y-1">
                                        <h3 class="font-display text-base font-bold text-white">
                                            {{ t('combatSettings.title') }}
                                        </h3>
                                        <p class="text-xs text-slate-400 leading-relaxed">
                                            {{ t('combatSettings.subtitle') }}
                                        </p>
                                    </div>
                                </div>

                                <!-- Enable Combat Mode Toggle -->
                                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-100">
                                            {{ t('combatSettings.enableLabel') }}
                                        </p>
                                        <p class="text-xs text-slate-400 mt-0.5 leading-relaxed">
                                            {{
                                                combatForm.enabled
                                                    ? t('combatSettings.enableOnHint')
                                                    : t('combatSettings.enableOffHint')
                                            }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        :aria-checked="combatForm.enabled"
                                        @click="combatForm.enabled = !combatForm.enabled"
                                        class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer"
                                        :aria-label="t('combatSettings.enableLabel')"
                                    >
                                        <span
                                            class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                            :class="
                                                combatForm.enabled
                                                    ? 'bg-emerald-500/85 border-emerald-400'
                                                    : 'bg-slate-800 border-slate-700'
                                            "
                                        >
                                            <span
                                                class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                                :class="
                                                    combatForm.enabled
                                                        ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                                                "
                                            ></span>
                                        </span>
                                    </button>
                                </div>

                                <!-- Monster HP Visibility -->
                                <div class="pt-3 border-t border-slate-800/80 space-y-2">
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                        {{ t('combatSettings.hpVisibilityLabel') }}
                                    </label>
                                    <div class="grid sm:grid-cols-3 gap-2">
                                        <button
                                            v-for="opt in hpVisibilityOptions"
                                            :key="opt.key"
                                            type="button"
                                            @click="combatForm.monster_hp_visibility = opt.key"
                                            class="min-h-[44px] p-2.5 rounded-xl border text-start transition cursor-pointer space-y-0.5"
                                            :class="
                                                combatForm.monster_hp_visibility === opt.key
                                                    ? 'bg-amber-500/15 border-amber-400/65 text-amber-200'
                                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                            "
                                        >
                                            <span class="block text-xs font-bold">{{ opt.label }}</span>
                                            <span class="block text-[10px] text-slate-400 leading-snug">{{ opt.hint }}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Fellow Player HP Visibility -->
                                <div class="pt-3 border-t border-slate-800/80 space-y-2">
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                        {{ t('combatSettings.playerHpVisibilityLabel') }}
                                    </label>
                                    <div class="grid sm:grid-cols-3 gap-2">
                                        <button
                                            v-for="opt in playerHpVisibilityOptions"
                                            :key="'player-hp-' + opt.key"
                                            type="button"
                                            @click="combatForm.player_hp_visibility = opt.key"
                                            class="min-h-[44px] p-2.5 rounded-xl border text-start transition cursor-pointer space-y-0.5"
                                            :class="
                                                combatForm.player_hp_visibility === opt.key
                                                    ? 'bg-emerald-500/15 border-emerald-400/65 text-emerald-200'
                                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                            "
                                        >
                                            <span class="block text-xs font-bold">{{ opt.label }}</span>
                                            <span class="block text-[10px] text-slate-400 leading-snug">{{ opt.hint }}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Initiative Mode -->
                                <div class="pt-3 border-t border-slate-800/80 space-y-2">
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                        {{ t('combatSettings.initiativeModeLabel') }}
                                    </label>
                                    <div class="grid sm:grid-cols-2 gap-2">
                                        <button
                                            v-for="opt in initiativeModeOptions"
                                            :key="opt.key"
                                            type="button"
                                            @click="combatForm.initiative_mode = opt.key"
                                            class="min-h-[44px] p-2.5 rounded-xl border text-start transition cursor-pointer space-y-0.5"
                                            :class="
                                                combatForm.initiative_mode === opt.key
                                                    ? 'bg-sky-500/15 border-sky-400/65 text-sky-200'
                                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                            "
                                        >
                                            <span class="block text-xs font-bold">{{ opt.label }}</span>
                                            <span class="block text-[10px] text-slate-400 leading-snug">{{ opt.hint }}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Combat Resolution Mode -->
                                <div class="pt-3 border-t border-slate-800/80 space-y-2">
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                        {{ t('combatSettings.resolutionModeLabel') }}
                                    </label>
                                    <div class="grid sm:grid-cols-2 gap-2">
                                        <button
                                            v-for="opt in resolutionModeOptions"
                                            :key="opt.key"
                                            type="button"
                                            @click="combatForm.resolution_mode = opt.key"
                                            class="min-h-[44px] p-2.5 rounded-xl border text-start transition cursor-pointer space-y-0.5"
                                            :class="
                                                combatForm.resolution_mode === opt.key
                                                    ? 'bg-amber-500/15 border-amber-400/65 text-amber-200'
                                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                            "
                                        >
                                            <span class="block text-xs font-bold">{{ opt.label }}</span>
                                            <span class="block text-[10px] text-slate-400 leading-snug">{{ opt.hint }}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Show Monster AC Toggle -->
                                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-100">
                                            {{ t('combatSettings.showMonsterAcLabel') }}
                                        </p>
                                        <p class="text-xs text-slate-400 mt-0.5 leading-relaxed">
                                            {{
                                                combatForm.show_monster_ac
                                                    ? t('combatSettings.showMonsterAcOnHint')
                                                    : t('combatSettings.showMonsterAcOffHint')
                                            }}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        :aria-checked="combatForm.show_monster_ac"
                                        @click="combatForm.show_monster_ac = !combatForm.show_monster_ac"
                                        class="inline-flex items-center justify-center min-w-[52px] min-h-[44px] shrink-0 cursor-pointer"
                                        :aria-label="t('combatSettings.showMonsterAcLabel')"
                                    >
                                        <span
                                            class="relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200"
                                            :class="
                                                combatForm.show_monster_ac
                                                    ? 'bg-sky-500/85 border-sky-400'
                                                    : 'bg-slate-800 border-slate-700'
                                            "
                                        >
                                            <span
                                                class="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                                                :class="
                                                    combatForm.show_monster_ac
                                                        ? 'ltr:translate-x-6 rtl:-translate-x-6'
                                                        : 'ltr:translate-x-1 rtl:-translate-x-1'
                                                "
                                            ></span>
                                        </span>
                                    </button>
                                </div>

                                <div class="pt-3 border-t border-slate-800/80 flex justify-end">
                                    <button
                                        type="submit"
                                        :disabled="savingCombatSettings"
                                        class="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                                    >
                                        <AppIcon name="save" icon-class="w-4 h-4 shrink-0" />
                                        <span>
                                            {{
                                                savingCombatSettings
                                                    ? t('combatSettings.savingBtn')
                                                    : t('combatSettings.saveBtn')
                                            }}
                                        </span>
                                    </button>
                                </div>
                            </form>

                            <!-- Campaign Bestiary Manager -->
                            <div class="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-4 sm:p-5 space-y-4">
                                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div class="flex items-start gap-3 min-w-0">
                                        <span class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0">
                                            <AppIcon name="skull" icon-class="w-5 h-5" />
                                        </span>
                                        <div class="min-w-0 space-y-0.5">
                                            <h3 class="font-display text-base font-bold text-white">
                                                {{ t('bestiary.title') }}
                                            </h3>
                                            <p class="text-xs text-slate-400 leading-relaxed">
                                                {{ t('bestiary.subtitle') }}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        @click="$emit('create-monster')"
                                        class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-slate-950 font-bold text-xs transition shrink-0 cursor-pointer"
                                    >
                                        <AppIcon name="plus" icon-class="w-4 h-4" />
                                        <span>{{ t('bestiary.createBtn') }}</span>
                                    </button>
                                </div>

                                <div
                                    v-if="!campaign.monsters || campaign.monsters.length === 0"
                                    class="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-7 text-center text-xs text-slate-400"
                                >
                                    {{ t('bestiary.empty') }}
                                </div>

                                <div v-else class="space-y-2.5">
                                    <div
                                        v-for="monster in campaign.monsters"
                                        :key="monster.id"
                                        class="rounded-2xl bg-slate-900/75 border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
                                        :class="
                                            monster.is_boss
                                                ? 'border-rose-500/40 hover:border-rose-400/65'
                                                : 'border-slate-800/90 hover:border-amber-500/35'
                                        "
                                    >
                                        <div class="flex items-center gap-3 min-w-0">
                                            <div class="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shrink-0">
                                                <img
                                                    v-if="monster.image_url"
                                                    :src="monster.image_url"
                                                    :alt="monster.name"
                                                    class="w-full h-full object-cover"
                                                />
                                                <AppIcon v-else name="skull" icon-class="w-5 h-5 text-rose-400/75" />
                                            </div>
                                            <div class="min-w-0 space-y-1.5">
                                                <div class="flex flex-wrap items-center gap-2">
                                                    <span class="font-display text-sm sm:text-base font-bold text-white truncate">
                                                        {{ localizeItemName(monster) }}
                                                    </span>
                                                    <span
                                                        v-if="monster.is_boss"
                                                        class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/45 text-rose-200"
                                                    >
                                                        <AppIcon name="crown" icon-class="w-3 h-3 text-amber-300" />
                                                        <span>{{ t('bestiary.bossBadge') }}</span>
                                                    </span>
                                                </div>

                                                <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                                                    <span
                                                        dir="ltr"
                                                        class="px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300 font-mono font-bold tabular-nums inline-block"
                                                    >
                                                        {{ t('bestiary.hpShort') }} {{ monster.hp_max }}
                                                    </span>
                                                    <span
                                                        dir="ltr"
                                                        class="px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/25 text-sky-300 font-mono font-bold tabular-nums inline-block"
                                                    >
                                                        {{ t('bestiary.acShort') }} {{ monster.ac }}
                                                    </span>
                                                    <span
                                                        dir="ltr"
                                                        class="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/25 text-amber-300 font-mono font-bold tabular-nums inline-block"
                                                    >
                                                        {{ t('bestiary.initShort') }} {{ monster.initiative_bonus >= 0 ? `+${monster.initiative_bonus}` : monster.initiative_bonus }}
                                                    </span>
                                                    <span class="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
                                                        {{ t('bestiary.actionsCount', { count: (monster.actions || []).length }) }}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="flex items-center justify-end gap-2 shrink-0">
                                            <button
                                                type="button"
                                                @click="$emit('edit-monster', monster)"
                                                class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs font-semibold text-amber-300 transition cursor-pointer"
                                            >
                                                <AppIcon name="edit" icon-class="w-3.5 h-3.5" />
                                                <span>{{ t('bestiary.editBtn') }}</span>
                                            </button>
                                            <button
                                                type="button"
                                                @click="$emit('delete-monster', monster)"
                                                class="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-rose-500/15 border border-slate-800 hover:border-rose-500/35 text-xs font-semibold text-slate-400 hover:text-rose-300 transition cursor-pointer"
                                            >
                                                <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                                <span>{{ t('common.delete') }}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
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
import CampaignSessionPanel from './CampaignSessionPanel.vue';
import CampaignMediaPanel from './CampaignMediaPanel.vue';
import { useI18n } from '../composables/useI18n';

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    initialTab: {
        type: String,
        default: 'campaign',
    },
    campaign: {
        type: Object,
        required: true,
    },
    requiresForceClose: {
        type: Boolean,
        default: false,
    },
    savingDetails: {
        type: Boolean,
        default: false,
    },
    savingRules: {
        type: Boolean,
        default: false,
    },
    savingLevelRange: {
        type: Boolean,
        default: false,
    },
    savingCombatSettings: {
        type: Boolean,
        default: false,
    },
    updatingStatsLock: {
        type: Boolean,
        default: false,
    },
    grantingRest: {
        type: Boolean,
        default: false,
    },
    clearingRolls: {
        type: Boolean,
        default: false,
    },
    updatingPrivacy: {
        type: Boolean,
        default: false,
    },
    updatingLock: {
        type: Boolean,
        default: false,
    },
    regeneratingCode: {
        type: Boolean,
        default: false,
    },
    deletingCampaign: {
        type: Boolean,
        default: false,
    },
    moderatingPlayerId: {
        type: [Number, String, null],
        default: null,
    },
    suppressEscape: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits([
    'close',
    'refresh',
    'save-details',
    'save-rules',
    'save-level-range',
    'save-combat-settings',
    'toggle-stats-lock',
    'party-long-rest',
    'clear-rolls',
    'toggle-privacy',
    'toggle-lock',
    'regenerate-code',
    'kick-player',
    'delete-campaign',
    'create-item',
    'edit-item',
    'delete-item',
    'create-monster',
    'edit-monster',
    'delete-monster',
]);

const {
    t,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeAttackStat,
    localizeDamageType,
} = useI18n();

const activeTab = ref(props.initialTab || 'campaign');

const detailsForm = reactive({
    name: '',
    description: '',
    table_rules: '',
    theme_color: 'amber',
    min_level: 1,
    max_level: 20,
});

const combatForm = reactive({
    enabled: true,
    monster_hp_visibility: 'status',
    player_hp_visibility: 'exact',
    initiative_mode: 'manual',
    resolution_mode: 'semi_auto',
    show_monster_ac: false,
});

const syncDetailsForm = () => {
    if (!props.campaign) return;
    detailsForm.name = props.campaign.name || '';
    detailsForm.description = props.campaign.description || '';
    detailsForm.table_rules = props.campaign.table_rules || '';
    detailsForm.theme_color = props.campaign.theme_color || 'amber';
    detailsForm.min_level = Number(props.campaign.min_level) || 1;
    detailsForm.max_level = Number(props.campaign.max_level) || 20;

    const cs = props.campaign.combat_settings || {};
    combatForm.enabled = cs.enabled !== undefined ? Boolean(cs.enabled) : true;
    combatForm.monster_hp_visibility = cs.monster_hp_visibility || 'status';
    combatForm.player_hp_visibility = cs.player_hp_visibility || 'exact';
    combatForm.initiative_mode = cs.initiative_mode || 'manual';
    combatForm.resolution_mode = cs.resolution_mode || 'semi_auto';
    combatForm.show_monster_ac = Boolean(cs.show_monster_ac);
};

watch(
    () => [props.open, props.initialTab],
    ([isOpen, nextTab]) => {
        if (isOpen) {
            syncDetailsForm();
            if (nextTab) {
                activeTab.value = nextTab;
            }
        }
    }
);

watch(
    () => props.campaign,
    () => {
        if (props.open) syncDetailsForm();
    },
    { deep: true }
);

const themeOptions = computed(() => [
    {
        key: 'amber',
        label: t('dmSettings.themes.amber'),
        swatchClass: 'bg-amber-400',
        activeClass: 'bg-amber-500/20 border-amber-400/70 text-amber-200',
    },
    {
        key: 'crimson',
        label: t('dmSettings.themes.crimson'),
        swatchClass: 'bg-rose-500',
        activeClass: 'bg-rose-500/20 border-rose-400/70 text-rose-200',
    },
    {
        key: 'emerald',
        label: t('dmSettings.themes.emerald'),
        swatchClass: 'bg-emerald-400',
        activeClass: 'bg-emerald-500/20 border-emerald-400/70 text-emerald-200',
    },
    {
        key: 'violet',
        label: t('dmSettings.themes.violet'),
        swatchClass: 'bg-violet-400',
        activeClass: 'bg-violet-500/20 border-violet-400/70 text-violet-200',
    },
]);

const submitDetails = () => {
    if (!detailsForm.name) return;
    emit('save-details', {
        name: detailsForm.name,
        description: detailsForm.description || null,
        theme_color: detailsForm.theme_color || 'amber',
    });
};

const submitRules = () => {
    emit('save-rules', {
        table_rules: detailsForm.table_rules || null,
    });
};

const submitLevelRange = () => {
    emit('save-level-range', {
        min_level: Number(detailsForm.min_level) || 1,
        max_level: Number(detailsForm.max_level) || 20,
    });
};

const hpVisibilityOptions = computed(() => [
    {
        key: 'hidden',
        label: t('combatSettings.hpHidden'),
        hint: t('combatSettings.hpHiddenHint'),
    },
    {
        key: 'status',
        label: t('combatSettings.hpStatus'),
        hint: t('combatSettings.hpStatusHint'),
    },
    {
        key: 'exact',
        label: t('combatSettings.hpExact'),
        hint: t('combatSettings.hpExactHint'),
    },
]);

const playerHpVisibilityOptions = computed(() => [
    {
        key: 'hidden',
        label: t('combatSettings.hpHidden'),
        hint: t('combatSettings.playerHpHiddenHint'),
    },
    {
        key: 'status',
        label: t('combatSettings.hpStatus'),
        hint: t('combatSettings.playerHpStatusHint'),
    },
    {
        key: 'exact',
        label: t('combatSettings.hpExact'),
        hint: t('combatSettings.playerHpExactHint'),
    },
]);

const initiativeModeOptions = computed(() => [
    {
        key: 'manual',
        label: t('combatSettings.initManual'),
        hint: t('combatSettings.initManualHint'),
    },
    {
        key: 'auto',
        label: t('combatSettings.initAuto'),
        hint: t('combatSettings.initAutoHint'),
    },
]);

const resolutionModeOptions = computed(() => [
    {
        key: 'semi_auto',
        label: t('combatSettings.resSemiAuto'),
        hint: t('combatSettings.resSemiAutoHint'),
    },
    {
        key: 'manual',
        label: t('combatSettings.resManual'),
        hint: t('combatSettings.resManualHint'),
    },
]);

const submitCombatSettings = () => {
    emit('save-combat-settings', {
        enabled: Boolean(combatForm.enabled),
        monster_hp_visibility: combatForm.monster_hp_visibility || 'status',
        player_hp_visibility: combatForm.player_hp_visibility || 'exact',
        initiative_mode: combatForm.initiative_mode || 'manual',
        resolution_mode: combatForm.resolution_mode || 'semi_auto',
        show_monster_ac: Boolean(combatForm.show_monster_ac),
    });
};

const monsterCount = computed(() => (props.campaign?.monsters || []).length);

const hasLiveSession = computed(() =>
    (props.campaign?.sessions || []).some((s) => s.status === 'active')
);

const scheduledCount = computed(() =>
    (props.campaign?.sessions || []).filter((s) => s.status === 'scheduled').length
);

const mediaCount = computed(() => (props.campaign?.media || []).length);
const itemCount = computed(() => (props.campaign?.items || []).length);

const tabs = computed(() => [
    {
        key: 'campaign',
        label: t('dmSettings.tabCampaign'),
        icon: 'crown',
        badge: '',
        badgeTone: 'neutral',
    },
    {
        key: 'actions',
        label: t('dmSettings.tabActions'),
        icon: 'zap',
        badge: '',
        badgeTone: 'neutral',
    },
    {
        key: 'sessions',
        label: t('dmSettings.tabSessions'),
        icon: 'calendar',
        badge: hasLiveSession.value
            ? t('reminders.liveBadge')
            : scheduledCount.value > 0
              ? String(scheduledCount.value)
              : '',
        badgeTone: hasLiveSession.value ? 'live' : 'neutral',
    },
    {
        key: 'media',
        label: t('dmSettings.tabMedia'),
        icon: 'image',
        badge: mediaCount.value > 0 ? String(mediaCount.value) : '',
        badgeTone: 'neutral',
    },
    {
        key: 'armory',
        label: t('dmSettings.tabArmory'),
        icon: 'flame',
        badge: itemCount.value > 0 ? String(itemCount.value) : '',
        badgeTone: 'neutral',
    },
    {
        key: 'combat',
        label: t('dmSettings.tabCombat'),
        icon: 'skull',
        badge: monsterCount.value > 0 ? String(monsterCount.value) : '',
        badgeTone: 'neutral',
    },
]);

const handleKeydown = (e) => {
    if (e.key !== 'Escape' || !props.open || props.suppressEscape) return;
    if (document.querySelector('[data-media-lightbox="true"]')) return;
    emit('close');
};

onMounted(() => {
    syncDetailsForm();
    window.addEventListener('keydown', handleKeydown);
});
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>
