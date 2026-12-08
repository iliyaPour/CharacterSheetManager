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
            <h2 class="font-display text-xl font-bold text-white">Character Scroll Unavailable</h2>
            <p class="text-sm text-rose-300">{{ loadError }}</p>
        </div>
        <div class="flex items-center justify-center gap-3">
            <button
                type="button"
                @click="$router.back()"
                class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white transition cursor-pointer"
            >
                Go Back
            </button>
            <router-link
                to="/"
                class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-sm font-bold text-slate-950 transition"
            >
                Dashboard
            </router-link>
        </div>
    </div>

    <!-- Interactive Character Sheet -->
    <form v-else @submit.prevent="saveSheet" class="space-y-6 pb-20">
        <!-- Read-Only Spectator Banner -->
        <div
            v-if="!canEdit"
            class="rounded-2xl p-4 bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-amber-500/10 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_10px_30px_-15px_rgba(245,158,11,0.35)]"
            role="status"
        >
            <div class="flex items-start sm:items-center gap-3 text-start">
                <span class="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center shrink-0">
                    <AppIcon name="lock" icon-class="w-4 h-4" />
                </span>
                <div>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-[11px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                            Spectator Mode
                        </span>
                        <span class="text-xs font-semibold text-amber-200 uppercase tracking-wider">
                            Read-Only Sheet
                        </span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-200 mt-1">
                        You are viewing <strong class="text-amber-300">{{ ownerName }}</strong>'s character sheet. Editing is disabled, though you can inspect tabs and test D20 rolls.
                    </p>
                </div>
            </div>

            <button
                type="button"
                @click="$router.back()"
                class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 text-xs font-semibold text-amber-200 transition cursor-pointer shrink-0"
            >
                <AppIcon name="arrow-left" icon-class="w-3.5 h-3.5" />
                <span>Go Back</span>
            </button>
        </div>

        <!-- Top Identity Header -->
        <section class="fantasy-card rounded-3xl p-5 sm:p-7 space-y-5 relative overflow-hidden">
            <div
                class="pointer-events-none absolute -top-24 -end-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl"
                aria-hidden="true"
            ></div>

            <!-- Title & Save Bar -->
            <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                <div class="space-y-2 text-start">
                    <div class="flex flex-wrap items-center gap-2 text-xs">
                        <router-link
                            :to="form.campaign_id ? { name: 'campaign', params: { id: form.campaign_id } } : { name: 'dashboard' }"
                            class="inline-flex items-center gap-1 text-slate-400 hover:text-amber-300 transition"
                        >
                            <AppIcon name="arrow-left" icon-class="w-3.5 h-3.5" />
                            <span>{{ form.campaign_id ? 'Back to Campaign' : 'Back to Hall' }}</span>
                        </router-link>

                        <span v-if="!isCreate" class="text-slate-700">•</span>
                        <span v-if="!isCreate" class="text-slate-400">
                            Owner: <strong class="text-slate-200 font-medium">{{ ownerName }}</strong>
                        </span>
                        <span v-if="!canEdit && campaignTitle" class="text-slate-700">•</span>
                        <span
                            v-if="!canEdit && campaignTitle"
                            class="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-medium"
                        >
                            {{ campaignTitle }}
                        </span>
                    </div>

                    <h1 class="font-display text-2xl sm:text-3xl font-bold text-amber-300 leading-tight">
                        {{ form.name?.trim() || (isCreate ? 'New Character Sheet' : 'Unnamed Adventurer') }}
                    </h1>

                    <div class="flex flex-wrap items-center gap-2 pt-0.5">
                        <span class="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300">
                            <span>{{ form.race || 'Unknown Race' }}</span>
                            <span class="text-slate-600">•</span>
                            <span class="text-amber-200">{{ form.class || 'Adventurer' }}</span>
                            <span class="text-slate-600">•</span>
                            <span class="font-mono text-amber-400">Lvl {{ form.level || 1 }}</span>
                        </span>

                        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300">
                            <span>PROFICIENCY</span>
                            <span>+{{ profBonus }}</span>
                        </span>

                        <span class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300">
                            <AppIcon name="eye" icon-class="w-3.5 h-3.5 text-slate-400" />
                            <span>PASSIVE PER {{ passivePerception }}</span>
                        </span>
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                        type="button"
                        @click="diceOpen = !diceOpen"
                        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-amber-300 transition cursor-pointer"
                    >
                        <AppIcon name="d20" icon-class="w-4 h-4" />
                        <span>{{ diceOpen ? 'Hide Dice Tray' : 'Dice Roller' }}</span>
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
                            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm shadow-[0_8px_24px_-8px_rgba(245,158,11,0.65)] transition disabled:opacity-50 cursor-pointer"
                        >
                            <AppIcon name="save" icon-class="w-4 h-4" />
                            <span>{{ saving ? 'Saving...' : (isCreate ? 'Create Character' : 'Save Changes') }}</span>
                        </button>
                    </template>
                </div>
            </div>

            <!-- Identity Fields Grid -->
            <div class="relative z-10 grid sm:grid-cols-2 lg:grid-cols-12 gap-3.5 text-start">
                <div class="sm:col-span-2 lg:col-span-4">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Character Name *
                    </label>
                    <input
                        v-model="form.name"
                        :disabled="!canEdit"
                        type="text"
                        required
                        placeholder="e.g. Thorin Oakenshield"
                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm font-medium"
                    />
                </div>

                <div class="lg:col-span-2">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Race
                    </label>
                    <input
                        v-model="form.race"
                        :disabled="!canEdit"
                        type="text"
                        placeholder="e.g. Dwarf"
                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                    />
                </div>

                <div class="lg:col-span-2">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Class
                    </label>
                    <input
                        v-model="form.class"
                        :disabled="!canEdit"
                        type="text"
                        placeholder="e.g. Paladin"
                        class="fantasy-input w-full px-3.5 py-2 rounded-xl text-sm"
                    />
                </div>

                <div class="lg:col-span-1">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Level
                    </label>
                    <input
                        v-model.number="form.level"
                        :disabled="!canEdit"
                        type="number"
                        min="1"
                        max="20"
                        class="fantasy-input w-full px-2.5 py-2 rounded-xl text-sm font-mono font-bold text-center"
                    />
                </div>

                <div v-if="canEdit" class="sm:col-span-2 lg:col-span-3">
                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Assigned Campaign
                    </label>
                    <select
                        v-model="form.campaign_id"
                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm"
                    >
                        <option :value="null">— Private / No Campaign —</option>
                        <option v-for="camp in availableCampaigns" :key="camp.id" :value="camp.id">
                            {{ camp.name }} ({{ camp.role }})
                        </option>
                    </select>
                </div>
            </div>
        </section>

        <!-- Ability Scores Bar (6 D&D Stat Medallions) -->
        <section aria-label="Ability Scores">
            <div class="flex items-center justify-between mb-2.5 px-1">
                <h2 class="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Ability Scores
                </h2>
                <span class="text-[11px] text-slate-500">
                    Click any modifier to roll <span class="font-mono text-amber-400">1d20 + mod</span>
                </span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                <div
                    v-for="stat in abilityKeys"
                    :key="stat.key"
                    class="fantasy-card rounded-2xl p-4 flex flex-col items-center justify-between gap-2.5 border border-slate-800/90 hover:border-amber-500/40 transition group"
                >
                    <div class="text-center">
                        <span class="block text-xs font-extrabold tracking-widest text-amber-400 uppercase">
                            {{ stat.short }}
                        </span>
                        <span class="block text-[11px] text-slate-400">
                            {{ stat.label }}
                        </span>
                    </div>

                    <button
                        type="button"
                        @click="rollCheck(`${stat.label} Check`, getMod(form.data.stats[stat.key]))"
                        class="w-full py-2 px-3 rounded-xl bg-slate-950/90 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400/60 transition cursor-pointer flex flex-col items-center group/roll"
                        :title="`Roll ${stat.label} check (1d20 ${formatMod(getMod(form.data.stats[stat.key]))})`"
                    >
                        <span class="font-mono text-2xl sm:text-3xl font-extrabold text-white group-hover/roll:text-amber-300 transition leading-none">
                            {{ formatMod(getMod(form.data.stats[stat.key])) }}
                        </span>
                        <span class="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 group-hover/roll:text-amber-300 transition">
                            <AppIcon name="d20" icon-class="w-3 h-3" />
                            <span>Roll</span>
                        </span>
                    </button>

                    <div class="flex items-center gap-1.5">
                        <span class="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Score</span>
                        <input
                            v-model.number="form.data.stats[stat.key]"
                            :disabled="!canEdit"
                            type="number"
                            min="1"
                            max="30"
                            class="fantasy-input w-14 text-center py-1 rounded-full text-xs font-mono font-bold"
                        />
                    </div>
                </div>
            </div>
        </section>

        <!-- Combat & Vitals Strip -->
        <section class="grid lg:grid-cols-12 gap-4" aria-label="Combat and Vitals">
            <!-- AC Shield, Initiative & Speed -->
            <div class="lg:col-span-5 fantasy-card rounded-2xl p-4 sm:p-5 grid grid-cols-3 gap-3 items-stretch">
                <!-- Shield-Shaped Armor Class -->
                <div class="relative rounded-2xl bg-slate-950/85 border border-sky-500/25 p-3 flex flex-col items-center justify-center text-center overflow-hidden">
                    <svg
                        class="w-16 h-18 text-sky-500/15 pointer-events-none"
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
                    <div class="absolute inset-0 flex flex-col items-center justify-center p-2">
                        <span class="text-[10px] font-bold uppercase tracking-widest text-sky-300/85 mt-0.5">
                            AC
                        </span>
                        <input
                            v-model.number="form.data.ac"
                            :disabled="!canEdit"
                            type="number"
                            min="0"
                            max="50"
                            class="w-14 text-center bg-transparent font-mono text-2xl font-extrabold text-sky-300 focus:outline-none focus:ring-1 focus:ring-sky-400/50 rounded-lg"
                            aria-label="Armor Class"
                        />
                    </div>
                </div>

                <!-- Clickable Initiative Badge -->
                <button
                    type="button"
                    @click="rollCheck('Initiative', getMod(form.data.stats.dex))"
                    class="rounded-2xl bg-slate-950/85 hover:bg-amber-500/10 border border-slate-800 hover:border-amber-500/50 p-3 flex flex-col items-center justify-center text-center transition cursor-pointer group"
                    title="Click to roll Initiative"
                >
                    <span class="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-amber-300">
                        <AppIcon name="zap" icon-class="w-3 h-3 text-amber-400" />
                        <span>Init</span>
                    </span>
                    <span class="font-mono text-2xl font-extrabold text-amber-300 mt-1 leading-none">
                        {{ formatMod(getMod(form.data.stats.dex)) }}
                    </span>
                    <span class="text-[10px] text-slate-500 group-hover:text-amber-200/80 mt-1.5 inline-flex items-center gap-1">
                        <AppIcon name="d20" icon-class="w-3 h-3" />
                        <span>Roll</span>
                    </span>
                </button>

                <!-- Speed Box -->
                <div class="rounded-2xl bg-slate-950/85 border border-slate-800 p-3 flex flex-col items-center justify-center text-center">
                    <span class="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Speed
                    </span>
                    <div class="flex items-baseline justify-center gap-0.5 mt-1">
                        <input
                            v-model.number="form.data.speed"
                            :disabled="!canEdit"
                            type="number"
                            min="0"
                            step="5"
                            class="w-12 text-center bg-transparent font-mono text-2xl font-extrabold text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400/50 rounded-lg"
                            aria-label="Speed in feet"
                        />
                    </div>
                    <span class="text-[10px] font-mono text-slate-500 mt-1">ft / round</span>
                </div>
            </div>

            <!-- Interactive Hit Points Console -->
            <div class="lg:col-span-7 fantasy-card rounded-2xl p-4 sm:p-5 border-rose-500/20 flex flex-col justify-between gap-3.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center">
                            <AppIcon name="heart" icon-class="w-4 h-4" />
                        </span>
                        <span class="text-xs font-bold uppercase tracking-widest text-rose-300">
                            Hit Points
                        </span>
                        <span
                            class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                            :class="hpStatusBadge.class"
                        >
                            {{ hpStatusBadge.label }}
                        </span>
                    </div>

                    <div class="flex items-center gap-2">
                        <span class="text-xs font-mono text-slate-400">
                            {{ hpPercentage }}%
                        </span>
                        <button
                            v-if="canEdit && (form.data.hp.current < form.data.hp.max)"
                            type="button"
                            @click="fullRest"
                            class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 transition cursor-pointer"
                            title="Restore Current HP to Max HP"
                        >
                            <AppIcon name="refresh" icon-class="w-3 h-3" />
                            <span>Full Rest</span>
                        </button>
                    </div>
                </div>

                <!-- Visual HP Bar -->
                <HpBar
                    :current="form.data.hp.current"
                    :max="form.data.hp.max"
                />

                <!-- Quick & Custom Damage/Heal Controls -->
                <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <!-- -1 / Current / Max / +1 -->
                    <div class="flex items-center gap-2">
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="adjustHp(-1)"
                            class="w-9 h-9 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/35 text-rose-300 font-bold flex items-center justify-center transition cursor-pointer"
                            title="Decrease HP by 1"
                        >
                            <AppIcon name="minus" icon-class="w-4 h-4" />
                        </button>

                        <div class="flex items-center gap-1.5 bg-slate-950/90 border border-slate-800 rounded-xl px-2.5 py-1">
                            <input
                                v-model.number="form.data.hp.current"
                                :disabled="!canEdit"
                                type="number"
                                min="0"
                                class="w-14 text-center bg-transparent font-mono text-lg font-extrabold text-white focus:outline-none"
                                aria-label="Current Hit Points"
                            />
                            <span class="text-slate-600 font-mono text-base">/</span>
                            <input
                                v-model.number="form.data.hp.max"
                                :disabled="!canEdit"
                                type="number"
                                min="1"
                                class="w-14 text-center bg-transparent font-mono text-lg font-bold text-slate-300 focus:outline-none"
                                aria-label="Max Hit Points"
                            />
                        </div>

                        <button
                            v-if="canEdit"
                            type="button"
                            @click="adjustHp(1)"
                            class="w-9 h-9 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/35 text-emerald-300 font-bold flex items-center justify-center transition cursor-pointer"
                            title="Increase HP by 1"
                        >
                            <AppIcon name="plus" icon-class="w-4 h-4" />
                        </button>
                    </div>

                    <!-- Custom Damage / Heal Input -->
                    <div v-if="canEdit" class="flex items-center gap-1.5 bg-slate-950/90 border border-slate-800 rounded-xl p-1">
                        <button
                            type="button"
                            @click="applyHpDelta('damage')"
                            class="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 text-xs font-bold transition cursor-pointer"
                        >
                            − Damage
                        </button>
                        <input
                            v-model.number="hpDelta"
                            type="number"
                            min="1"
                            max="999"
                            class="w-12 text-center bg-slate-900 border border-slate-800 rounded-lg py-1 font-mono text-xs font-bold text-white focus:outline-none focus:border-amber-500"
                            aria-label="Damage or Heal amount"
                        />
                        <button
                            type="button"
                            @click="applyHpDelta('heal')"
                            class="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-300 text-xs font-bold transition cursor-pointer"
                        >
                            + Heal
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Tabbed Lower Workspace -->
        <section class="fantasy-card rounded-3xl overflow-hidden border border-slate-800/90">
            <!-- Tab Bar -->
            <div
                class="flex overflow-x-auto border-b border-slate-800/90 bg-slate-950/60 px-3 sm:px-5 pt-3 gap-1.5"
                role="tablist"
            >
                <button
                    v-for="tab in workspaceTabs"
                    :key="tab.key"
                    type="button"
                    role="tab"
                    :aria-selected="activeTab === tab.key"
                    @click="activeTab = tab.key"
                    class="inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition cursor-pointer"
                    :class="
                        activeTab === tab.key
                            ? 'bg-slate-900/90 border-amber-400 text-amber-300'
                            : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    "
                >
                    <AppIcon :name="tab.icon" icon-class="w-4 h-4" />
                    <span>{{ tab.label }}</span>
                    <span
                        v-if="tab.badge"
                        class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-300"
                    >
                        {{ tab.badge }}
                    </span>
                </button>
            </div>

            <!-- Tab Content -->
            <div class="p-5 sm:p-6">
                <!-- Tab 1: Combat & Skills -->
                <div v-show="activeTab === 'skills'" class="space-y-5">
                    <!-- Filter & Passive Senses Toolbar -->
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2">
                            <div class="relative flex-1 sm:flex-initial sm:w-56">
                                <AppIcon
                                    name="search"
                                    icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                />
                                <input
                                    v-model.trim="skillSearch"
                                    type="text"
                                    placeholder="Filter 18 skills..."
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
                                Proficient ({{ proficientCount }})
                            </button>
                        </div>

                        <!-- Passive Senses -->
                        <div class="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                Passive PER <strong class="text-amber-300 ms-1">{{ passivePerception }}</strong>
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                Passive INV <strong class="text-amber-300 ms-1">{{ passiveInvestigation }}</strong>
                            </span>
                            <span class="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300">
                                Passive INS <strong class="text-amber-300 ms-1">{{ passiveInsight }}</strong>
                            </span>
                        </div>
                    </div>

                    <div
                        v-if="filteredSkills.length === 0"
                        class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400"
                    >
                        No skills match your current filter.
                    </div>

                    <div v-else class="grid md:grid-cols-2 gap-2.5">
                        <div
                            v-for="skill in filteredSkills"
                            :key="skill.key"
                            class="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border transition"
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
                                    {{ skill.label }}
                                </span>
                                <span class="text-[10px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                                    {{ skill.stat }}
                                </span>
                            </label>

                            <button
                                type="button"
                                @click="rollCheck(`${skill.label} Check`, getSkillBonus(skill))"
                                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-500/50 font-mono text-xs font-bold text-amber-300 transition cursor-pointer shrink-0 group"
                                :title="`Roll ${skill.label} (1d20 ${formatMod(getSkillBonus(skill))})`"
                            >
                                <AppIcon name="d20" icon-class="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300 transition" />
                                <span>{{ formatMod(getSkillBonus(skill)) }}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Tab 2: Attacks & Spells -->
                <div v-show="activeTab === 'combat'" class="grid lg:grid-cols-2 gap-6 text-start">
                    <div class="space-y-2.5">
                        <div class="flex items-center justify-between">
                            <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                                <AppIcon name="sword" icon-class="w-4 h-4 text-rose-400" />
                                <span>Weapons &amp; Attacks</span>
                            </h3>
                            <span class="text-[11px] text-slate-500">Hit bonus, damage dice &amp; properties</span>
                        </div>
                        <textarea
                            v-model="form.data.attacks"
                            :disabled="!canEdit"
                            rows="10"
                            placeholder="Longsword: +5 to hit, 1d8+3 slashing (Versatile 1d10)&#10;Javelin (30/120 ft): +5 to hit, 1d6+3 piercing&#10;Divine Smite: +2d8 radiant on hit"
                            class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed font-mono"
                        ></textarea>
                    </div>

                    <div class="space-y-2.5">
                        <div class="flex items-center justify-between">
                            <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                                <AppIcon name="sparkles" icon-class="w-4 h-4 text-amber-400" />
                                <span>Spells &amp; Magic</span>
                            </h3>
                            <span class="text-[11px] text-slate-500">Spell slots, DC, cantrips &amp; prepared</span>
                        </div>
                        <textarea
                            v-model="form.data.spells"
                            :disabled="!canEdit"
                            rows="10"
                            placeholder="Spell Save DC: 13 | Spell Attack: +5&#10;&#10;Cantrips: Sacred Flame, Guidance&#10;1st Level (3 slots): Bless, Cure Wounds, Shield of Faith"
                            class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed font-mono"
                        ></textarea>
                    </div>
                </div>

                <!-- Tab 3: Inventory & Gear -->
                <div v-show="activeTab === 'inventory'" class="space-y-2.5 text-start">
                    <div class="flex items-center justify-between">
                        <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                            <AppIcon name="backpack" icon-class="w-4 h-4 text-emerald-400" />
                            <span>Equipment &amp; Inventory</span>
                        </h3>
                        <span class="text-[11px] text-slate-500">Armor, packs, potions &amp; coin purse</span>
                    </div>
                    <textarea
                        v-model="form.data.inventory"
                        :disabled="!canEdit"
                        rows="11"
                        placeholder="• Chain Mail (AC 16)&#10;• Shield (+2 AC)&#10;• Explorer's Pack, 10 Torches, 50 ft Hempen Rope&#10;• 2x Potion of Healing&#10;• Coin Purse: 75 GP, 14 SP"
                        class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed"
                    ></textarea>
                </div>

                <!-- Tab 4: Features & Notes -->
                <div v-show="activeTab === 'notes'" class="space-y-2.5 text-start">
                    <div class="flex items-center justify-between">
                        <h3 class="font-display text-base font-bold text-white flex items-center gap-2">
                            <AppIcon name="scroll" icon-class="w-4 h-4 text-amber-400" />
                            <span>Features, Traits &amp; Session Notes</span>
                        </h3>
                        <span class="text-[11px] text-slate-500">Class features, ancestry traits &amp; lore</span>
                    </div>
                    <textarea
                        v-model="form.data.notes"
                        :disabled="!canEdit"
                        rows="11"
                        placeholder="• Darkvision 60 ft, Dwarven Resilience&#10;• Fighting Style: Defense (+1 AC while wearing armor)&#10;• Lay on Hands Pool: 5 × Level HP&#10;• Background & Session Notes..."
                        class="fantasy-input w-full p-4 rounded-2xl text-sm leading-relaxed"
                    ></textarea>
                </div>
            </div>
        </section>

        <!-- Built-in Quick D20 Dice Roller -->
        <DiceRoller
            v-model:open="diceOpen"
            v-model:roll-mode="rollMode"
            :last-roll="lastRoll"
            :history="rollHistory"
            @roll-die="rollQuickDie"
            @clear-history="clearDiceHistory"
        />
    </form>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import AppIcon from '../components/AppIcon.vue';
import HpBar from '../components/HpBar.vue';
import DiceRoller from '../components/DiceRoller.vue';

const route = useRoute();
const router = useRouter();
const toast = inject('toast', null);

const isCreate = computed(() => route.name === 'sheet-create');
const loading = ref(true);
const loadError = ref('');
const saving = ref(false);
const savedMessage = ref('');
const canEdit = ref(true);
const ownerName = ref('');
const campaignTitle = ref('');
const availableCampaigns = ref([]);

const activeTab = ref('skills');
const skillSearch = ref('');
const proficientOnly = ref(false);
const hpDelta = ref(5);

// Built-in D20 Dice Roller State
const diceOpen = ref(false);
const rollMode = ref('normal');
const lastRoll = ref(null);
const rollHistory = ref([]);
let nextRollId = 1;

const abilityKeys = [
    { key: 'str', short: 'STR', label: 'Strength' },
    { key: 'dex', short: 'DEX', label: 'Dexterity' },
    { key: 'con', short: 'CON', label: 'Constitution' },
    { key: 'int', short: 'INT', label: 'Intelligence' },
    { key: 'wis', short: 'WIS', label: 'Wisdom' },
    { key: 'cha', short: 'CHA', label: 'Charisma' },
];

const skillList = [
    { key: 'acrobatics', label: 'Acrobatics', stat: 'dex' },
    { key: 'animal_handling', label: 'Animal Handling', stat: 'wis' },
    { key: 'arcana', label: 'Arcana', stat: 'int' },
    { key: 'athletics', label: 'Athletics', stat: 'str' },
    { key: 'deception', label: 'Deception', stat: 'cha' },
    { key: 'history', label: 'History', stat: 'int' },
    { key: 'insight', label: 'Insight', stat: 'wis' },
    { key: 'intimidation', label: 'Intimidation', stat: 'cha' },
    { key: 'investigation', label: 'Investigation', stat: 'int' },
    { key: 'medicine', label: 'Medicine', stat: 'wis' },
    { key: 'nature', label: 'Nature', stat: 'int' },
    { key: 'perception', label: 'Perception', stat: 'wis' },
    { key: 'performance', label: 'Performance', stat: 'cha' },
    { key: 'persuasion', label: 'Persuasion', stat: 'cha' },
    { key: 'religion', label: 'Religion', stat: 'int' },
    { key: 'sleight_of_hand', label: 'Sleight of Hand', stat: 'dex' },
    { key: 'stealth', label: 'Stealth', stat: 'dex' },
    { key: 'survival', label: 'Survival', stat: 'wis' },
];

const defaultData = () => ({
    stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    ac: 10,
    speed: 30,
    hp: { current: 10, max: 10 },
    skills: {},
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

const workspaceTabs = computed(() => [
    { key: 'skills', label: 'Combat & Skills', icon: 'd20', badge: `${proficientCount.value}/18` },
    { key: 'combat', label: 'Attacks & Spells', icon: 'sword', badge: '' },
    { key: 'inventory', label: 'Inventory & Gear', icon: 'backpack', badge: '' },
    { key: 'notes', label: 'Features & Notes', icon: 'scroll', badge: '' },
]);

const filteredSkills = computed(() => {
    const query = skillSearch.value.toLowerCase();
    return skillList.filter((skill) => {
        if (proficientOnly.value && !form.data.skills[skill.key]) return false;
        if (!query) return true;
        return (
            skill.label.toLowerCase().includes(query) ||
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
            label: 'Unconscious',
            class: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
        };
    }
    if (hpPercentage.value <= 25) {
        return {
            label: 'Critical',
            class: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
        };
    }
    if (hpPercentage.value <= 50) {
        return {
            label: 'Bloodied',
            class: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
        };
    }
    return {
        label: 'Healthy',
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

const fullRest = () => {
    const max = Math.max(1, Number(form.data.hp.max) || 1);
    form.data.hp.current = max;
    toast?.success(`HP restored to ${max}/${max}.`, 'Full Rest');
};

const randomDie = (sides) => Math.floor(Math.random() * sides) + 1;

const recordRoll = (label, sides, modifier = 0) => {
    const useAdvantage = sides === 20 && rollMode.value !== 'normal';
    const rolls = useAdvantage ? [randomDie(sides), randomDie(sides)] : [randomDie(sides)];

    let chosenIndex = 0;
    if (useAdvantage) {
        if (rollMode.value === 'adv') {
            chosenIndex = rolls[1] > rolls[0] ? 1 : 0;
        } else {
            chosenIndex = rolls[1] < rolls[0] ? 1 : 0;
        }
    }

    const natural = rolls[chosenIndex];
    const total = natural + modifier;

    const entry = {
        id: nextRollId++,
        label,
        sides,
        mode: rollMode.value,
        rolls,
        chosenIndex,
        natural,
        modifier,
        total,
        isCrit: sides === 20 && natural === 20,
        isFumble: sides === 20 && natural === 1,
    };

    lastRoll.value = entry;
    rollHistory.value = [entry, ...rollHistory.value].slice(0, 10);
    diceOpen.value = true;
};

const rollCheck = (label, modifier) => {
    recordRoll(label, 20, modifier);
};

const rollQuickDie = (sides) => {
    recordRoll(`d${sides} Roll`, sides, 0);
};

const clearDiceHistory = () => {
    rollHistory.value = lastRoll.value ? [lastRoll.value] : [];
};

const loadCampaignOptions = async () => {
    const { data } = await api.get('/campaigns');
    availableCampaigns.value = [
        ...data.hosted.map((c) => ({ id: c.id, name: c.name, role: 'DM' })),
        ...data.joined.map((c) => ({ id: c.id, name: c.name, role: 'Player' })),
    ];
};

const init = async () => {
    loading.value = true;
    loadError.value = '';
    savedMessage.value = '';

    try {
        if (isCreate.value) {
            resetForm();
            await loadCampaignOptions();
            canEdit.value = true;
        } else {
            const { data } = await api.get(`/sheets/${route.params.id}`);
            const sheet = data.sheet;
            canEdit.value = data.can_edit;
            ownerName.value = sheet.user?.name || 'Unknown';
            campaignTitle.value = sheet.campaign?.name || '';

            const incoming = sheet.data || {};
            const defaults = defaultData();

            form.name = sheet.name;
            form.race = sheet.race;
            form.class = sheet.class;
            form.level = sheet.level;
            form.campaign_id = sheet.campaign_id;
            form.data = {
                ...defaults,
                ...incoming,
                stats: { ...defaults.stats, ...(incoming.stats || {}) },
                hp: { ...defaults.hp, ...(incoming.hp || {}) },
                skills: { ...(incoming.skills || {}) },
            };

            if (canEdit.value) {
                await loadCampaignOptions();
            }
        }
    } catch (err) {
        loadError.value = err.response?.data?.message || 'Unable to load this character sheet.';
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
            toast?.success(`"${data.name}" created!`);
            router.replace({ name: 'sheet-detail', params: { id: data.id } });
        } else {
            await api.put(`/sheets/${route.params.id}`, form);
            savedMessage.value = 'Saved';
            toast?.success('Character sheet saved.');
            setTimeout(() => (savedMessage.value = ''), 2500);
        }
    } catch (err) {
        toast?.error(err.response?.data?.message || 'Could not save character sheet.');
    } finally {
        saving.value = false;
    }
};

watch(
    () => [route.name, route.params.id],
    () => {
        init();
    }
);

onMounted(init);
</script>
