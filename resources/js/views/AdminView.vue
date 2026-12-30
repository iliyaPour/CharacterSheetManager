<template>
    <div class="space-y-6 text-start">
        <!-- Hero Header -->
        <section class="fantasy-card rounded-3xl p-5 sm:p-6 border border-violet-500/35 bg-gradient-to-br from-violet-950/35 via-slate-950/90 to-slate-950 relative overflow-hidden">
            <div class="pointer-events-none absolute -top-16 -end-16 w-64 h-64 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true"></div>
            <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="space-y-1.5 min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/50 text-violet-200 text-[10px] font-extrabold tracking-widest uppercase">
                            <AppIcon name="shield" icon-class="w-3.5 h-3.5 text-violet-300" />
                            <span dir="ltr">{{ t('admin.badge') }}</span>
                        </span>
                    </div>
                    <h1 class="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">
                        {{ t('admin.title') }}
                    </h1>
                    <p class="text-xs sm:text-sm text-slate-400">
                        {{ t('admin.subtitle') }}
                    </p>
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                        type="button"
                        :disabled="loadingOverview || loadingTab"
                        @click="refreshAll"
                        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-bold text-slate-200 transition cursor-pointer disabled:opacity-50"
                    >
                        <AppIcon name="refresh" icon-class="w-3.5 h-3.5" :class="loadingOverview || loadingTab ? 'animate-spin' : ''" />
                        <span>{{ t('admin.refreshBtn') }}</span>
                    </button>

                    <button
                        type="button"
                        :disabled="purgingMedia"
                        @click="handlePurgeMedia"
                        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer disabled:opacity-50"
                        :class="
                            overview.expired_media_count > 0
                                ? 'bg-rose-500/20 hover:bg-rose-500 border-rose-400/60 text-rose-200 hover:text-slate-950'
                                : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700/80 text-slate-300'
                        "
                    >
                        <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                        <span>{{ purgingMedia ? t('admin.stats.purgingBtn') : t('admin.stats.purgeBtn') }}</span>
                    </button>
                </div>
            </div>
        </section>

        <!-- Overview & Storage Metrics Bar -->
        <section class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div
                v-for="card in statCards"
                :key="card.key"
                class="fantasy-card rounded-2xl p-3.5 sm:p-4 border border-slate-800/90 flex flex-col justify-between gap-2"
            >
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-semibold text-slate-400 truncate">
                        {{ card.label }}
                    </span>
                    <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" :class="card.iconBg">
                        <AppIcon :name="card.icon" icon-class="w-3.5 h-3.5" />
                    </span>
                </div>
                <div class="flex items-baseline gap-2 flex-wrap">
                    <strong dir="ltr" class="font-mono text-2xl font-extrabold tabular-nums inline-block" :class="card.valueClass">
                        {{ card.value }}
                    </strong>
                    <span
                        v-if="card.badge"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-300 inline-block"
                    >
                        {{ card.badge }}
                    </span>
                </div>
            </div>
        </section>

        <!-- Tabs Switcher -->
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex flex-wrap p-1 rounded-2xl bg-slate-950/90 border border-slate-800 gap-1" role="tablist">
                <button
                    v-for="tab in tabs"
                    :key="tab.key"
                    type="button"
                    role="tab"
                    :aria-selected="activeTab === tab.key"
                    @click="switchTab(tab.key)"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer"
                    :class="
                        activeTab === tab.key
                            ? 'bg-violet-500 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    "
                >
                    <AppIcon :name="tab.icon" icon-class="w-4 h-4" />
                    <span>{{ tab.label }}</span>
                    <span
                        dir="ltr"
                        class="font-mono text-[10px] px-1.5 py-0.5 rounded-full inline-block tabular-nums"
                        :class="activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'"
                    >
                        {{ tab.count }}
                    </span>
                </button>
            </div>
        </div>

        <!-- TAB 1: USERS (DMs & Players) -->
        <section v-show="activeTab === 'users'" class="fantasy-card rounded-3xl border border-slate-800/90 overflow-hidden">
            <div class="p-4 border-b border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-slate-900/40">
                <div class="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1 min-w-0">
                    <div class="relative flex-1 max-w-md">
                        <AppIcon name="search" icon-class="w-4 h-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                        <input
                            v-model.trim="userSearch"
                            type="text"
                            :placeholder="t('admin.searchUsersPlaceholder')"
                            class="fantasy-input w-full ps-9 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                            @input="debouncedLoadUsers"
                        />
                    </div>

                    <div class="flex flex-wrap items-center gap-1.5">
                        <button
                            v-for="f in userFilters"
                            :key="f.key"
                            type="button"
                            @click="userRoleFilter = f.key; loadUsers()"
                            class="px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                            :class="
                                userRoleFilter === f.key
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                            "
                        >
                            {{ f.label }}
                        </button>
                    </div>
                </div>

                <button
                    type="button"
                    @click="openCreateUserModal"
                    class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition cursor-pointer shrink-0"
                >
                    <AppIcon name="plus" icon-class="w-4 h-4" />
                    <span>{{ t('admin.createUserBtn') }}</span>
                </button>
            </div>

            <div class="overflow-x-auto">
                <table v-if="usersList.length > 0" class="w-full text-xs sm:text-sm">
                    <thead class="bg-slate-950/70 border-b border-slate-800/80 text-[11px] uppercase tracking-wider text-slate-400">
                        <tr>
                            <th class="px-4 py-3 text-start">{{ t('admin.usersCol.user') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.usersCol.campaigns') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.usersCol.sheets') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.usersCol.items') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.usersCol.status') }}</th>
                            <th class="px-4 py-3 text-end">{{ t('admin.usersCol.actions') }}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800/60">
                        <tr v-for="u in usersList" :key="u.id" class="hover:bg-slate-900/50 transition">
                            <td class="px-4 py-3 min-w-[200px]">
                                <div class="flex items-center gap-2.5">
                                    <span
                                        class="w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center uppercase shrink-0 border"
                                        :class="
                                            u.is_admin
                                                ? 'bg-violet-500/20 border-violet-400/50 text-violet-200'
                                                : u.is_banned
                                                  ? 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                                                  : 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                                        "
                                    >
                                        {{ u.name?.charAt(0) || 'U' }}
                                    </span>
                                    <div class="min-w-0">
                                        <div class="font-bold text-white truncate flex items-center gap-1.5">
                                            <span>{{ u.name }}</span>
                                            <span dir="ltr" class="text-[10px] font-mono text-slate-500">#{{ u.id }}</span>
                                        </div>
                                        <div dir="ltr" class="text-[11px] font-mono text-slate-400 truncate text-start">
                                            {{ u.email }}
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 tabular-nums inline-block">
                                    {{ u.campaigns_owned_count }} / {{ u.campaigns_joined_count }}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 tabular-nums inline-block">
                                    {{ u.sheets_count }}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 tabular-nums inline-block">
                                    {{ u.total_items_count }}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <div class="flex flex-wrap items-center gap-1">
                                    <span
                                        v-if="u.is_admin"
                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-400/50 text-violet-200"
                                    >
                                        {{ t('admin.status.admin') }}
                                    </span>
                                    <span
                                        v-if="u.is_banned"
                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-200"
                                    >
                                        {{ t('admin.status.banned') }}
                                    </span>
                                    <span
                                        v-else
                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300"
                                    >
                                        {{ t('admin.status.active') }}
                                    </span>
                                </div>
                            </td>
                            <td class="px-4 py-3 text-end">
                                <div class="inline-flex items-center gap-1.5 justify-end">
                                    <button
                                        type="button"
                                        @click="openEditUserModal(u)"
                                        class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400/50 text-[11px] font-semibold text-slate-200 hover:text-amber-200 transition cursor-pointer whitespace-nowrap"
                                    >
                                        {{ t('admin.actions.editResetPassword') }}
                                    </button>
                                    <button
                                        v-if="!isSelf(u)"
                                        type="button"
                                        @click="handleToggleBan(u)"
                                        class="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
                                        :class="
                                            u.is_banned
                                                ? 'bg-emerald-500/15 hover:bg-emerald-500/30 border-emerald-500/40 text-emerald-300'
                                                : 'bg-rose-500/15 hover:bg-rose-500/30 border-rose-500/40 text-rose-300'
                                        "
                                    >
                                        {{ u.is_banned ? t('admin.actions.unban') : t('admin.actions.ban') }}
                                    </button>
                                    <button
                                        v-if="!isSelf(u)"
                                        type="button"
                                        @click="handleDeleteUser(u)"
                                        class="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                                        :title="t('admin.actions.delete')"
                                        :aria-label="t('admin.actions.delete')"
                                    >
                                        <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div v-else class="p-10 text-center text-xs sm:text-sm text-slate-400">
                    {{ loadingTab ? t('common.loading') : t('admin.empty.users') }}
                </div>
            </div>
        </section>

        <!-- TAB 2: CAMPAIGNS -->
        <section v-show="activeTab === 'campaigns'" class="fantasy-card rounded-3xl border border-slate-800/90 overflow-hidden">
            <div class="p-4 border-b border-slate-800/80 flex items-center justify-between gap-3 bg-slate-900/40">
                <div class="relative flex-1 max-w-md">
                    <AppIcon name="search" icon-class="w-4 h-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                    <input
                        v-model.trim="campaignSearch"
                        type="text"
                        :placeholder="t('admin.searchCampaignsPlaceholder')"
                        class="fantasy-input w-full ps-9 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                        @input="debouncedLoadCampaigns"
                    />
                </div>
            </div>

            <div class="overflow-x-auto">
                <table v-if="campaignsList.length > 0" class="w-full text-xs sm:text-sm">
                    <thead class="bg-slate-950/70 border-b border-slate-800/80 text-[11px] uppercase tracking-wider text-slate-400">
                        <tr>
                            <th class="px-4 py-3 text-start">{{ t('admin.campaignsCol.campaign') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.campaignsCol.dm') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.campaignsCol.members') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.campaignsCol.sheets') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.campaignsCol.status') }}</th>
                            <th class="px-4 py-3 text-end">{{ t('admin.campaignsCol.actions') }}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800/60">
                        <tr v-for="c in campaignsList" :key="c.id" class="hover:bg-slate-900/50 transition">
                            <td class="px-4 py-3 min-w-[200px]">
                                <div class="font-bold text-white flex items-center gap-1.5">
                                    <span class="truncate">{{ c.name }}</span>
                                    <span dir="ltr" class="text-[10px] font-mono text-slate-500">#{{ c.id }}</span>
                                </div>
                                <div v-if="c.invite_code" dir="ltr" class="text-[11px] font-mono text-amber-300/80 inline-block">
                                    {{ c.invite_code }}
                                </div>
                            </td>
                            <td class="px-3 py-3">
                                <div class="font-medium text-slate-200">{{ c.dm?.name || t('common.unknown') }}</div>
                                <div v-if="c.dm?.email" dir="ltr" class="text-[10px] font-mono text-slate-400 inline-block">
                                    {{ c.dm.email }}
                                </div>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 tabular-nums inline-block">
                                    {{ c.members_count }}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 tabular-nums inline-block">
                                    {{ c.sheets_count }}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <div class="flex flex-wrap items-center gap-1">
                                    <span
                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full border"
                                        :class="
                                            c.is_locked
                                                ? 'bg-rose-500/15 border-rose-400/40 text-rose-300'
                                                : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                                        "
                                    >
                                        {{ c.is_locked ? t('admin.status.locked') : t('admin.status.open') }}
                                    </span>
                                    <span
                                        v-if="c.active_combat"
                                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200"
                                    >
                                        {{ t('admin.status.inCombat', { round: c.active_combat.round }) }}
                                    </span>
                                </div>
                            </td>
                            <td class="px-4 py-3 text-end">
                                <div class="inline-flex items-center gap-1.5 justify-end">
                                    <router-link
                                        :to="`/campaigns/${c.id}`"
                                        class="px-2.5 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500 border border-violet-400/50 text-[11px] font-bold text-violet-200 hover:text-white transition whitespace-nowrap"
                                    >
                                        {{ t('admin.actions.openGodMode') }}
                                    </router-link>
                                    <button
                                        type="button"
                                        @click="openEditCampaignModal(c)"
                                        class="px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-400/50 text-[11px] font-semibold text-slate-200 hover:text-amber-200 transition cursor-pointer whitespace-nowrap"
                                    >
                                        {{ t('admin.actions.editTransferDm') }}
                                    </button>
                                    <button
                                        type="button"
                                        @click="handleDeleteCampaign(c)"
                                        class="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                                        :title="t('admin.actions.delete')"
                                        :aria-label="t('admin.actions.delete')"
                                    >
                                        <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div v-else class="p-10 text-center text-xs sm:text-sm text-slate-400">
                    {{ loadingTab ? t('common.loading') : t('admin.empty.campaigns') }}
                </div>
            </div>
        </section>

        <!-- TAB 3: CHARACTER SHEETS -->
        <section v-show="activeTab === 'sheets'" class="fantasy-card rounded-3xl border border-slate-800/90 overflow-hidden">
            <div class="p-4 border-b border-slate-800/80 flex items-center justify-between gap-3 bg-slate-900/40">
                <div class="relative flex-1 max-w-md">
                    <AppIcon name="search" icon-class="w-4 h-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                    <input
                        v-model.trim="sheetSearch"
                        type="text"
                        :placeholder="t('admin.searchSheetsPlaceholder')"
                        class="fantasy-input w-full ps-9 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                        @input="debouncedLoadSheets"
                    />
                </div>
            </div>

            <div class="overflow-x-auto">
                <table v-if="sheetsList.length > 0" class="w-full text-xs sm:text-sm">
                    <thead class="bg-slate-950/70 border-b border-slate-800/80 text-[11px] uppercase tracking-wider text-slate-400">
                        <tr>
                            <th class="px-4 py-3 text-start">{{ t('admin.sheetsCol.character') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.sheetsCol.owner') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.sheetsCol.campaign') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.sheetsCol.classLevel') }}</th>
                            <th class="px-3 py-3 text-start">{{ t('admin.sheetsCol.items') }}</th>
                            <th class="px-4 py-3 text-end">{{ t('admin.sheetsCol.actions') }}</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800/60">
                        <tr v-for="s in sheetsList" :key="s.id" class="hover:bg-slate-900/50 transition">
                            <td class="px-4 py-3 min-w-[180px]">
                                <div class="font-bold text-white flex items-center gap-1.5">
                                    <span class="truncate">{{ s.name }}</span>
                                    <span dir="ltr" class="text-[10px] font-mono text-slate-500">#{{ s.id }}</span>
                                </div>
                                <div v-if="s.race" class="text-[11px] text-slate-400 truncate">{{ s.race }}</div>
                            </td>
                            <td class="px-3 py-3">
                                <span class="text-slate-200 font-medium">{{ s.owner_name || t('common.unknown') }}</span>
                            </td>
                            <td class="px-3 py-3">
                                <span v-if="s.campaign_title" class="text-amber-200/90 font-medium">{{ s.campaign_title }}</span>
                                <span v-else class="text-slate-500 text-xs">{{ t('admin.status.unassigned') }}</span>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 inline-block">
                                    {{ s.class || '—' }} · L{{ s.level }}
                                </span>
                            </td>
                            <td class="px-3 py-3">
                                <span dir="ltr" class="font-mono text-xs text-slate-200 tabular-nums inline-block">
                                    {{ s.items_count }} / {{ s.spells_count }}
                                </span>
                            </td>
                            <td class="px-4 py-3 text-end">
                                <div class="inline-flex items-center gap-1.5 justify-end">
                                    <router-link
                                        :to="`/sheets/${s.id}`"
                                        class="px-2.5 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500 border border-violet-400/50 text-[11px] font-bold text-violet-200 hover:text-white transition whitespace-nowrap"
                                    >
                                        {{ t('admin.actions.inspectGodMode') }}
                                    </router-link>
                                    <button
                                        type="button"
                                        @click="handleDeleteSheet(s)"
                                        class="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                                        :title="t('admin.actions.delete')"
                                        :aria-label="t('admin.actions.delete')"
                                    >
                                        <AppIcon name="trash" icon-class="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div v-else class="p-10 text-center text-xs sm:text-sm text-slate-400">
                    {{ loadingTab ? t('common.loading') : t('admin.empty.sheets') }}
                </div>
            </div>
        </section>

        <!-- Create / Edit User Modal -->
        <Teleport to="body">
            <div
                v-if="userModal.open"
                class="fixed inset-0 z-[65] flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
                @click.self="userModal.open = false"
            >
                <form
                    @submit.prevent="saveUserModal"
                    class="fantasy-card w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl p-5 sm:p-6 space-y-4 border border-violet-500/35 text-start"
                >
                    <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                        <h3 class="font-display text-lg font-bold text-white">
                            {{ userModal.isEdit ? t('admin.modals.editUserTitle') : t('admin.modals.createUserTitle') }}
                        </h3>
                        <button type="button" @click="userModal.open = false" class="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer">
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div class="space-y-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">{{ t('admin.modals.nameLabel') }}</label>
                            <input v-model.trim="userModal.name" type="text" required class="fantasy-input w-full px-3 py-2 rounded-xl text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">{{ t('admin.modals.emailLabel') }}</label>
                            <input v-model.trim="userModal.email" type="email" dir="ltr" required class="fantasy-input w-full px-3 py-2 rounded-xl text-sm text-start" />
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">
                                {{ userModal.isEdit ? t('admin.modals.newPasswordLabel') : t('admin.modals.passwordLabel') }}
                            </label>
                            <input
                                v-model="userModal.password"
                                type="password"
                                dir="ltr"
                                :required="!userModal.isEdit"
                                minlength="4"
                                class="fantasy-input w-full px-3 py-2 rounded-xl text-sm text-start"
                            />
                            <p v-if="userModal.isEdit" class="text-[11px] text-slate-500 mt-1">{{ t('admin.modals.passwordHint') }}</p>
                        </div>

                        <label v-if="!userModal.isSelf" class="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer pt-1">
                            <input v-model="userModal.is_admin" type="checkbox" class="w-4 h-4 accent-violet-500" />
                            <span>{{ t('admin.modals.isAdminLabel') }}</span>
                        </label>
                        <label v-if="userModal.isEdit && !userModal.isSelf" class="flex items-center gap-2.5 text-xs text-rose-300 cursor-pointer">
                            <input v-model="userModal.is_banned" type="checkbox" class="w-4 h-4 accent-rose-500" />
                            <span>{{ t('admin.modals.isBannedLabel') }}</span>
                        </label>
                    </div>

                    <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-800/80">
                        <button type="button" @click="userModal.open = false" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer">
                            {{ t('common.cancel') }}
                        </button>
                        <button type="submit" :disabled="savingModal" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-50">
                            {{ userModal.isEdit ? t('admin.modals.saveBtn') : t('admin.modals.createBtn') }}
                        </button>
                    </div>
                </form>
            </div>
        </Teleport>

        <!-- Edit Campaign / Transfer DM Modal -->
        <Teleport to="body">
            <div
                v-if="campaignModal.open"
                class="fixed inset-0 z-[65] flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
                @click.self="campaignModal.open = false"
            >
                <form
                    @submit.prevent="saveCampaignModal"
                    class="fantasy-card w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-2xl p-5 sm:p-6 space-y-4 border border-violet-500/35 text-start"
                >
                    <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                        <h3 class="font-display text-lg font-bold text-white">
                            {{ t('admin.modals.editCampaignTitle') }}
                        </h3>
                        <button type="button" @click="campaignModal.open = false" class="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer">
                            <AppIcon name="x" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <div class="space-y-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">{{ t('admin.modals.campaignNameLabel') }}</label>
                            <input v-model.trim="campaignModal.name" type="text" required class="fantasy-input w-full px-3 py-2 rounded-xl text-sm" />
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-300 mb-1">{{ t('admin.modals.campaignDescLabel') }}</label>
                            <textarea v-model="campaignModal.description" rows="2" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"></textarea>
                        </div>

                        <div class="space-y-1.5">
                            <label class="block text-xs font-semibold text-amber-300">{{ t('admin.modals.transferDmLabel') }}</label>
                            <input
                                v-model.trim="campaignModal.dmSearch"
                                type="text"
                                :placeholder="t('admin.modals.searchDmPlaceholder')"
                                class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                            />
                            <div class="max-h-40 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/90 divide-y divide-slate-800/60">
                                <button
                                    v-for="u in filteredDmCandidates"
                                    :key="'dm-pick-' + u.id"
                                    type="button"
                                    @click="campaignModal.dm_id = u.id"
                                    class="w-full px-3 py-2 flex items-center justify-between gap-2 text-start text-xs transition cursor-pointer"
                                    :class="
                                        Number(campaignModal.dm_id) === Number(u.id)
                                            ? 'bg-violet-500/25 text-white'
                                            : 'hover:bg-slate-900 text-slate-300'
                                    "
                                >
                                    <div class="min-w-0">
                                        <span class="font-bold">{{ u.name }}</span>
                                        <span dir="ltr" class="font-mono text-[10px] text-slate-400 ms-2 inline-block">{{ u.email }}</span>
                                    </div>
                                    <span v-if="Number(campaignModal.originalDmId) === Number(u.id)" class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 shrink-0">
                                        {{ t('admin.modals.currentDmTag') }}
                                    </span>
                                    <AppIcon v-else-if="Number(campaignModal.dm_id) === Number(u.id)" name="check" icon-class="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                </button>
                                <div v-if="filteredDmCandidates.length === 0" class="px-3 py-3 text-center text-[11px] text-slate-500">
                                    {{ t('admin.modals.noUserMatches') }}
                                </div>
                            </div>
                        </div>

                        <label class="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer pt-1">
                            <input v-model="campaignModal.is_locked" type="checkbox" class="w-4 h-4 accent-rose-500" />
                            <span>{{ t('admin.modals.campaignLockLabel') }}</span>
                        </label>
                        <label class="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                            <input v-model="campaignModal.players_can_view_sheets" type="checkbox" class="w-4 h-4 accent-amber-500" />
                            <span>{{ t('admin.modals.campaignPrivacyLabel') }}</span>
                        </label>
                        <label class="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                            <input v-model="campaignModal.lock_sheet_stats" type="checkbox" class="w-4 h-4 accent-amber-500" />
                            <span>{{ t('admin.modals.campaignStatLockLabel') }}</span>
                        </label>
                    </div>

                    <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-800/80">
                        <button type="button" @click="campaignModal.open = false" class="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer">
                            {{ t('common.cancel') }}
                        </button>
                        <button type="submit" :disabled="savingModal" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-50">
                            {{ t('admin.modals.saveBtn') }}
                        </button>
                    </div>
                </form>
            </div>
        </Teleport>
    </div>
</template>

<script setup>
import { ref, reactive, computed, inject, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const router = useRouter();
const toast = inject('toast', null);
const askConfirm = inject('confirm', null);
const currentUser = inject('currentUser', ref(null));
const { t } = useI18n();

const activeTab = ref('users');
const loadingOverview = ref(false);
const loadingTab = ref(false);
const purgingMedia = ref(false);
const savingModal = ref(false);

const overview = reactive({
    users: 0,
    dms: 0,
    campaigns: 0,
    sheets: 0,
    active_combats: 0,
    media_files: 0,
    media_size_mb: 0,
    expired_media_count: 0,
});

const usersList = ref([]);
const allUsersForDmPicker = ref([]);
const campaignsList = ref([]);
const sheetsList = ref([]);

const userSearch = ref('');
const userRoleFilter = ref('all');
const campaignSearch = ref('');
const sheetSearch = ref('');

let userSearchTimer = null;
let campaignSearchTimer = null;
let sheetSearchTimer = null;

const isSelf = (u) => Number(u?.id) === Number(currentUser.value?.id);

const statCards = computed(() => [
    {
        key: 'users',
        label: t('admin.stats.users'),
        value: overview.users,
        icon: 'users',
        iconBg: 'bg-sky-500/15 text-sky-300',
        valueClass: 'text-white',
    },
    {
        key: 'dms',
        label: t('admin.stats.dms'),
        value: overview.dms,
        icon: 'crown',
        iconBg: 'bg-amber-500/15 text-amber-300',
        valueClass: 'text-amber-300',
    },
    {
        key: 'campaigns',
        label: t('admin.stats.campaigns'),
        value: overview.campaigns,
        icon: 'compass',
        iconBg: 'bg-violet-500/15 text-violet-300',
        valueClass: 'text-violet-200',
    },
    {
        key: 'sheets',
        label: t('admin.stats.sheets'),
        value: overview.sheets,
        icon: 'scroll',
        iconBg: 'bg-emerald-500/15 text-emerald-300',
        valueClass: 'text-emerald-300',
    },
    {
        key: 'active_combats',
        label: t('admin.stats.activeCombats'),
        value: overview.active_combats,
        icon: 'sword',
        iconBg: 'bg-rose-500/15 text-rose-300',
        valueClass: overview.active_combats > 0 ? 'text-rose-300' : 'text-slate-300',
    },
    {
        key: 'media',
        label: t('admin.stats.mediaStorage'),
        value: `${overview.media_size_mb} MB`,
        icon: 'image',
        iconBg: 'bg-cyan-500/15 text-cyan-300',
        valueClass: 'text-cyan-200',
        badge:
            overview.expired_media_count > 0
                ? t('admin.stats.expiredBadge', { count: overview.expired_media_count })
                : '',
    },
]);

const tabs = computed(() => [
    { key: 'users', label: t('admin.tabs.users'), icon: 'users', count: overview.users },
    { key: 'campaigns', label: t('admin.tabs.campaigns'), icon: 'compass', count: overview.campaigns },
    { key: 'sheets', label: t('admin.tabs.sheets'), icon: 'scroll', count: overview.sheets },
]);

const userFilters = computed(() => [
    { key: 'all', label: t('admin.filters.all') },
    { key: 'dm', label: t('admin.filters.dms') },
    { key: 'banned', label: t('admin.filters.banned') },
    { key: 'admin', label: t('admin.filters.admins') },
]);

const userModal = reactive({
    open: false,
    isEdit: false,
    isSelf: false,
    id: null,
    name: '',
    email: '',
    password: '',
    is_admin: false,
    is_banned: false,
});

const campaignModal = reactive({
    open: false,
    id: null,
    originalDmId: null,
    name: '',
    description: '',
    dm_id: null,
    dmSearch: '',
    is_locked: false,
    players_can_view_sheets: true,
    lock_sheet_stats: false,
});

const filteredDmCandidates = computed(() => {
    const q = campaignModal.dmSearch.trim().toLowerCase();
    const base = allUsersForDmPicker.value.length > 0 ? allUsersForDmPicker.value : usersList.value;
    if (!q) return base;
    return base.filter(
        (u) =>
            String(u.name || '').toLowerCase().includes(q) ||
            String(u.email || '').toLowerCase().includes(q)
    );
});

const handleForbidden = (err) => {
    if (err?.response?.status === 403) {
        toast?.error(t('admin.toasts.forbidden'));
        router.replace({ name: 'dashboard' });
        return true;
    }
    return false;
};

const loadOverview = async () => {
    loadingOverview.value = true;
    try {
        const { data } = await api.get('/admin/overview');
        Object.assign(overview, data);
    } catch (err) {
        if (!handleForbidden(err)) {
            toast?.error(t('admin.toasts.loadError'));
        }
    } finally {
        loadingOverview.value = false;
    }
};

const loadUsers = async () => {
    loadingTab.value = true;
    try {
        const params = {};
        if (userSearch.value) params.search = userSearch.value;
        if (userRoleFilter.value !== 'all') params.role = userRoleFilter.value;
        const { data } = await api.get('/admin/users', { params });
        usersList.value = data.users || [];
        if (userRoleFilter.value === 'all' && !userSearch.value) {
            allUsersForDmPicker.value = usersList.value;
        }
    } catch (err) {
        if (!handleForbidden(err)) toast?.error(t('admin.toasts.loadError'));
    } finally {
        loadingTab.value = false;
    }
};

const loadCampaigns = async () => {
    loadingTab.value = true;
    try {
        const params = campaignSearch.value ? { search: campaignSearch.value } : {};
        const { data } = await api.get('/admin/campaigns', { params });
        campaignsList.value = data.campaigns || [];
    } catch (err) {
        if (!handleForbidden(err)) toast?.error(t('admin.toasts.loadError'));
    } finally {
        loadingTab.value = false;
    }
};

const loadSheets = async () => {
    loadingTab.value = true;
    try {
        const params = sheetSearch.value ? { search: sheetSearch.value } : {};
        const { data } = await api.get('/admin/sheets', { params });
        sheetsList.value = data.sheets || [];
    } catch (err) {
        if (!handleForbidden(err)) toast?.error(t('admin.toasts.loadError'));
    } finally {
        loadingTab.value = false;
    }
};

const refreshAll = async () => {
    await Promise.all([
        loadOverview(),
        loadUsers(),
        activeTab.value === 'campaigns' ? loadCampaigns() : Promise.resolve(),
        activeTab.value === 'sheets' ? loadSheets() : Promise.resolve(),
    ]);
};

const switchTab = (tab) => {
    activeTab.value = tab;
    if (tab === 'users') loadUsers();
    else if (tab === 'campaigns') loadCampaigns();
    else if (tab === 'sheets') loadSheets();
};

const debouncedLoadUsers = () => {
    clearTimeout(userSearchTimer);
    userSearchTimer = setTimeout(loadUsers, 250);
};
const debouncedLoadCampaigns = () => {
    clearTimeout(campaignSearchTimer);
    campaignSearchTimer = setTimeout(loadCampaigns, 250);
};
const debouncedLoadSheets = () => {
    clearTimeout(sheetSearchTimer);
    sheetSearchTimer = setTimeout(loadSheets, 250);
};

const openCreateUserModal = () => {
    userModal.open = true;
    userModal.isEdit = false;
    userModal.isSelf = false;
    userModal.id = null;
    userModal.name = '';
    userModal.email = '';
    userModal.password = '';
    userModal.is_admin = false;
    userModal.is_banned = false;
};

const openEditUserModal = (u) => {
    userModal.open = true;
    userModal.isEdit = true;
    userModal.isSelf = isSelf(u);
    userModal.id = u.id;
    userModal.name = u.name;
    userModal.email = u.email;
    userModal.password = '';
    userModal.is_admin = Boolean(u.is_admin);
    userModal.is_banned = Boolean(u.is_banned);
};

const saveUserModal = async () => {
    savingModal.value = true;
    try {
        if (userModal.isEdit) {
            const payload = {
                name: userModal.name,
                email: userModal.email,
                is_admin: userModal.is_admin,
                is_banned: userModal.is_banned,
            };
            if (userModal.password) payload.password = userModal.password;
            await api.put(`/admin/users/${userModal.id}`, payload);
            toast?.success(t('admin.toasts.userUpdated'));
        } else {
            await api.post('/admin/users', {
                name: userModal.name,
                email: userModal.email,
                password: userModal.password,
                is_admin: userModal.is_admin,
            });
            toast?.success(t('admin.toasts.userCreated'));
        }
        userModal.open = false;
        await Promise.all([loadOverview(), loadUsers()]);
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    } finally {
        savingModal.value = false;
    }
};

const handleToggleBan = async (u) => {
    const banning = !u.is_banned;
    const ok = await askConfirm?.({
        title: banning ? t('admin.confirm.banTitle') : t('admin.confirm.unbanTitle'),
        message: banning
            ? t('admin.confirm.banMsg', { name: u.name })
            : t('admin.confirm.unbanMsg', { name: u.name }),
        variant: banning ? 'danger' : 'primary',
    });
    if (!ok) return;

    try {
        await api.put(`/admin/users/${u.id}`, { is_banned: banning });
        toast?.success(banning ? t('admin.toasts.userBanned') : t('admin.toasts.userUnbanned'));
        await loadUsers();
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    }
};

const handleDeleteUser = async (u) => {
    const ok = await askConfirm?.({
        title: t('admin.confirm.deleteUserTitle'),
        message: t('admin.confirm.deleteUserMsg', { name: u.name }),
        variant: 'danger',
    });
    if (!ok) return;

    try {
        await api.delete(`/admin/users/${u.id}`);
        toast?.success(t('admin.toasts.userDeleted'));
        await Promise.all([loadOverview(), loadUsers()]);
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    }
};

const openEditCampaignModal = async (c) => {
    if (allUsersForDmPicker.value.length === 0) {
        try {
            const { data } = await api.get('/admin/users');
            allUsersForDmPicker.value = data.users || [];
        } catch (_) {
            // fallback to current usersList
        }
    }
    campaignModal.open = true;
    campaignModal.id = c.id;
    campaignModal.originalDmId = c.dm_id;
    campaignModal.name = c.name;
    campaignModal.description = c.description || '';
    campaignModal.dm_id = c.dm_id;
    campaignModal.dmSearch = '';
    campaignModal.is_locked = Boolean(c.is_locked);
    campaignModal.players_can_view_sheets = Boolean(c.players_can_view_sheets);
    campaignModal.lock_sheet_stats = Boolean(c.lock_sheet_stats);
};

const saveCampaignModal = async () => {
    savingModal.value = true;
    try {
        await api.put(`/admin/campaigns/${campaignModal.id}`, {
            name: campaignModal.name,
            description: campaignModal.description,
            dm_id: campaignModal.dm_id,
            is_locked: campaignModal.is_locked,
            players_can_view_sheets: campaignModal.players_can_view_sheets,
            lock_sheet_stats: campaignModal.lock_sheet_stats,
        });
        toast?.success(t('admin.toasts.campaignUpdated'));
        campaignModal.open = false;
        await Promise.all([loadOverview(), loadCampaigns()]);
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    } finally {
        savingModal.value = false;
    }
};

const handleDeleteCampaign = async (c) => {
    const ok = await askConfirm?.({
        title: t('admin.confirm.deleteCampaignTitle'),
        message: t('admin.confirm.deleteCampaignMsg', { name: c.name }),
        variant: 'danger',
    });
    if (!ok) return;

    try {
        await api.delete(`/admin/campaigns/${c.id}`);
        toast?.success(t('admin.toasts.campaignDeleted'));
        await Promise.all([loadOverview(), loadCampaigns()]);
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    }
};

const handleDeleteSheet = async (s) => {
    const ok = await askConfirm?.({
        title: t('admin.confirm.deleteSheetTitle'),
        message: t('admin.confirm.deleteSheetMsg', { name: s.name }),
        variant: 'danger',
    });
    if (!ok) return;

    try {
        await api.delete(`/admin/sheets/${s.id}`);
        toast?.success(t('admin.toasts.sheetDeleted'));
        await Promise.all([loadOverview(), loadSheets()]);
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    }
};

const handlePurgeMedia = async () => {
    if (overview.expired_media_count <= 0) {
        toast?.info(t('admin.stats.purgeNoneToast'));
        return;
    }
    const ok = await askConfirm?.({
        title: t('admin.stats.purgeConfirmTitle'),
        message: t('admin.stats.purgeConfirmMsg', { count: overview.expired_media_count }),
        variant: 'danger',
    });
    if (!ok) return;

    purgingMedia.value = true;
    try {
        const { data } = await api.post('/admin/maintenance/purge-media');
        toast?.success(
            t('admin.stats.purgeSuccessToast', {
                count: data.purged_count,
                mb: data.freed_mb,
            })
        );
        await loadOverview();
    } catch (err) {
        toast?.error(err?.response?.data?.message || t('admin.toasts.actionError'));
    } finally {
        purgingMedia.value = false;
    }
};

const handleEscape = (e) => {
    if (e.key === 'Escape') {
        userModal.open = false;
        campaignModal.open = false;
    }
};

onMounted(() => {
    window.addEventListener('keydown', handleEscape);
    loadOverview();
    loadUsers();
});

onUnmounted(() => {
    window.removeEventListener('keydown', handleEscape);
    clearTimeout(userSearchTimer);
    clearTimeout(campaignSearchTimer);
    clearTimeout(sheetSearchTimer);
});
</script>
