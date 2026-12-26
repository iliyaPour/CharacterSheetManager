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
                    <!-- Modal Header -->
                    <div class="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-800/90 flex items-center justify-between gap-3 bg-slate-900/60 shrink-0">
                        <div class="flex items-center gap-2.5 text-start min-w-0">
                            <span class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-400 flex items-center justify-center shrink-0">
                                <AppIcon name="backpack" icon-class="w-5 h-5" />
                            </span>
                            <h3 class="font-display text-sm sm:text-lg font-bold text-white leading-snug">
                                {{ t('equipment.pickerTitle') }}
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

                    <!-- Source Tabs -->
                    <div
                        class="flex flex-wrap sm:flex-nowrap sm:overflow-x-auto no-scrollbar border-b border-slate-800/90 bg-slate-950/70 p-2 sm:px-4 sm:pb-0 sm:pt-3 gap-1.5 shrink-0"
                        role="tablist"
                    >
                        <button
                            v-for="tab in pickerTabs"
                            :key="tab.key"
                            type="button"
                            role="tab"
                            :aria-selected="activeTab === tab.key"
                            @click="activeTab = tab.key"
                            class="flex-1 sm:flex-initial inline-flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl sm:rounded-b-none sm:rounded-t-xl text-xs font-semibold whitespace-nowrap border sm:border-0 sm:border-b-2 transition cursor-pointer"
                            :class="
                                activeTab === tab.key
                                    ? 'bg-slate-900/90 border-amber-500/40 sm:border-amber-400 text-amber-300'
                                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                            "
                        >
                            <AppIcon :name="tab.icon" icon-class="w-3.5 h-3.5 shrink-0" />
                            <span>{{ tab.label }}</span>
                        </button>
                    </div>

                    <!-- Modal Body -->
                    <div class="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4 text-start">
                        <!-- Tab 1: Weapons -->
                        <div v-if="activeTab === 'weapons'" class="space-y-3.5">
                            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="searchQuery"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        v-for="opt in [
                                            { key: 'all', label: t('equipment.filterAll') },
                                            { key: 'simple', label: t('equipment.filterSimple') },
                                            { key: 'martial', label: t('equipment.filterMartial') },
                                        ]"
                                        :key="'wt-' + opt.key"
                                        type="button"
                                        @click="weaponTier = opt.key"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            weaponTier === opt.key
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ opt.label }}
                                    </button>

                                    <button
                                        v-for="opt in [
                                            { key: 'all', label: t('equipment.filterAll') },
                                            { key: 'melee', label: t('equipment.filterMelee') },
                                            { key: 'ranged', label: t('equipment.filterRanged') },
                                        ]"
                                        :key="'wr-' + opt.key"
                                        type="button"
                                        @click="weaponRange = opt.key"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            weaponRange === opt.key
                                                ? 'bg-sky-500/20 border-sky-400/60 text-sky-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ opt.label }}
                                    </button>
                                </div>
                            </div>

                            <div
                                v-if="filteredWeapons.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400"
                            >
                                {{ t('equipment.noMatches') }}
                            </div>

                            <div v-else class="grid sm:grid-cols-2 gap-3">
                                <div
                                    v-for="w in filteredWeapons"
                                    :key="w.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/40 p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition"
                                >
                                    <div class="space-y-2">
                                        <div class="flex items-start justify-between gap-2">
                                            <div class="min-w-0">
                                                <h4 class="font-display font-bold text-sm text-white">
                                                    {{ localizeItemName(w) }}
                                                </h4>
                                                <p
                                                    v-if="w.name_fa && localizeItemName(w) !== w.name"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono text-slate-500 inline-block"
                                                >
                                                    {{ w.name }}
                                                </p>
                                            </div>
                                            <div class="flex items-center gap-1 shrink-0">
                                                <span
                                                    v-if="w.yadollah_page"
                                                    class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                                                >
                                                    <span v-if="isRtl">ص </span>
                                                    <span v-else>p. </span>
                                                    <span dir="ltr" class="inline-block tabular-nums">{{ w.yadollah_page }}</span>
                                                </span>
                                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                                                    {{ weaponCategoryLabel(w.category) }}
                                                </span>
                                            </div>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <span
                                                v-if="w.damage_dice"
                                                class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300 font-medium"
                                            >
                                                <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                                    {{ w.damage_dice }}
                                                </span>
                                                <span v-if="w.damage_type">{{ localizeDamageType(w.damage_type) }}</span>
                                            </span>

                                            <span
                                                v-if="w.versatile_dice"
                                                dir="ltr"
                                                class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-300 inline-block"
                                            >
                                                2H: {{ w.versatile_dice }}
                                            </span>

                                            <span
                                                v-if="w.range_normal"
                                                class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-sky-300"
                                            >
                                                {{ t('equipment.rangeLabel', { normal: w.range_normal, long: w.range_long || w.range_normal }) }}
                                            </span>
                                        </div>

                                        <div v-if="w.properties?.length" class="flex flex-wrap gap-1">
                                            <span
                                                v-for="prop in w.properties"
                                                :key="prop"
                                                :title="propertyDescription(prop)"
                                                class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 cursor-help"
                                            >
                                                {{ propertyName(prop) }}
                                            </span>
                                        </div>

                                        <p v-if="localizedSpecialNote(w)" class="text-[11px] text-amber-200/80 leading-relaxed">
                                            {{ localizedSpecialNote(w) }}
                                        </p>

                                        <div class="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                                            <span dir="ltr" class="inline-block">{{ w.cost }}</span>
                                            <span>•</span>
                                            <span>{{ t('equipment.weightLb', { weight: w.weight_lb }) }}</span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        @click="selectWeapon(w)"
                                        class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                    >
                                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('equipment.addToSheetBtn') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 2: Armor & Shield -->
                        <div v-else-if="activeTab === 'armors'" class="space-y-3.5">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="searchQuery"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        v-for="cat in [
                                            { key: 'all', label: t('equipment.filterAll') },
                                            { key: 'light', label: t('equipment.armorLight') },
                                            { key: 'medium', label: t('equipment.armorMedium') },
                                            { key: 'heavy', label: t('equipment.armorHeavy') },
                                            { key: 'shield', label: t('equipment.armorShield') },
                                        ]"
                                        :key="'ac-' + cat.key"
                                        type="button"
                                        @click="armorCategory = cat.key"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            armorCategory === cat.key
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ cat.label }}
                                    </button>
                                </div>
                            </div>

                            <div class="grid sm:grid-cols-2 gap-3">
                                <div
                                    v-for="a in filteredArmors"
                                    :key="a.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/40 p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition"
                                >
                                    <div class="space-y-2">
                                        <div class="flex items-start justify-between gap-2">
                                            <div>
                                                <h4 class="font-display font-bold text-sm text-white">
                                                    {{ localizeItemName(a) }}
                                                </h4>
                                                <p
                                                    v-if="a.name_fa && localizeItemName(a) !== a.name"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono text-slate-500 inline-block"
                                                >
                                                    {{ a.name }}
                                                </p>
                                            </div>
                                            <div class="flex items-center gap-1 shrink-0">
                                                <span
                                                    v-if="a.yadollah_page"
                                                    class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                                                >
                                                    <span v-if="isRtl">ص </span>
                                                    <span v-else>p. </span>
                                                    <span dir="ltr" class="inline-block tabular-nums">{{ a.yadollah_page }}</span>
                                                </span>
                                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                                                    {{ armorCategoryLabel(a.category) }}
                                                </span>
                                            </div>
                                        </div>

                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <span
                                                dir="ltr"
                                                class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block tabular-nums"
                                            >
                                                {{ armorAcFormulaText(a) }}
                                            </span>

                                            <span
                                                v-if="a.str_min"
                                                class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300"
                                            >
                                                {{ t('equipment.strMinTag', { min: a.str_min }) }}
                                            </span>

                                            <span
                                                v-if="a.stealth_disadvantage"
                                                class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-500/15 border border-rose-500/35 text-rose-300"
                                            >
                                                <AppIcon name="alert" icon-class="w-3 h-3" />
                                                <span>{{ t('equipment.stealthDisadvBadge') }}</span>
                                            </span>
                                        </div>

                                        <p class="text-[11px] text-slate-400">
                                            {{ armorDonDoffText(a.category) }}
                                        </p>

                                        <div class="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                                            <span dir="ltr" class="inline-block">{{ a.cost }}</span>
                                            <span>•</span>
                                            <span>{{ t('equipment.weightLb', { weight: a.weight_lb }) }}</span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        @click="selectArmor(a)"
                                        class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                    >
                                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('equipment.addToSheetBtn') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 3: Packs & Gear -->
                        <div v-else-if="activeTab === 'gear'" class="space-y-3.5">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="searchQuery"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        v-for="sub in [
                                            { key: 'all', label: t('equipment.filterAll') },
                                            { key: 'packs', label: t('equipment.filterPacks') },
                                            { key: 'consumables', label: t('equipment.filterConsumables') },
                                            { key: 'gear', label: t('equipment.filterGearFocus') },
                                        ]"
                                        :key="'pg-' + sub.key"
                                        type="button"
                                        @click="gearFilter = sub.key"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            gearFilter === sub.key
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ sub.label }}
                                    </button>
                                </div>
                            </div>

                            <!-- Equipment Packs Section -->
                            <div v-if="(gearFilter === 'all' || gearFilter === 'packs') && filteredPacks.length > 0" class="space-y-2.5">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-300">
                                    {{ t('equipment.filterPacks') }}
                                </h4>
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <div
                                        v-for="p in filteredPacks"
                                        :key="p.id"
                                        class="rounded-2xl bg-slate-950/80 border border-amber-500/25 hover:border-amber-400/60 p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition"
                                    >
                                        <div class="space-y-2">
                                            <div class="flex items-start justify-between gap-2">
                                                <div>
                                                    <h5 class="font-display font-bold text-sm text-amber-200">
                                                        {{ localizeItemName(p) }}
                                                    </h5>
                                                    <p
                                                        v-if="p.name_fa && localizeItemName(p) !== p.name"
                                                        dir="ltr"
                                                        class="text-[11px] font-mono text-slate-500 inline-block"
                                                    >
                                                        {{ p.name }}
                                                    </p>
                                                </div>
                                                <div class="flex items-center gap-1 shrink-0">
                                                    <span
                                                        v-if="p.yadollah_page"
                                                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                                                    >
                                                        <span v-if="isRtl">ص </span>
                                                        <span v-else>p. </span>
                                                        <span dir="ltr" class="inline-block tabular-nums">{{ p.yadollah_page }}</span>
                                                    </span>
                                                    <span dir="ltr" class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 inline-block">
                                                        {{ p.cost }}
                                                    </span>
                                                </div>
                                            </div>

                                            <p class="text-xs text-slate-400 leading-relaxed">
                                                {{ isRtl && p.contents_fa ? p.contents_fa : p.contents }}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            @click="selectPack(p)"
                                            class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('equipment.addToSheetBtn') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- Key Gear & Consumables -->
                            <div v-if="gearFilter !== 'packs' && filteredGearItems.length > 0" class="space-y-2.5">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-300">
                                    {{ t('equipment.filterGearFocus') }}
                                </h4>
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <div
                                        v-for="g in filteredGearItems"
                                        :key="g.id"
                                        class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/40 p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition"
                                    >
                                        <div class="space-y-2">
                                            <div class="flex items-start justify-between gap-2">
                                                <div>
                                                    <h5 class="font-display font-bold text-sm text-white">
                                                        {{ localizeItemName(g) }}
                                                    </h5>
                                                    <p
                                                        v-if="g.name_fa && localizeItemName(g) !== g.name"
                                                        dir="ltr"
                                                        class="text-[11px] font-mono text-slate-500 inline-block"
                                                    >
                                                        {{ g.name }}
                                                    </p>
                                                </div>
                                                <span
                                                    v-if="g.yadollah_page"
                                                    class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0"
                                                >
                                                    <span v-if="isRtl">ص </span>
                                                    <span v-else>p. </span>
                                                    <span dir="ltr" class="inline-block tabular-nums">{{ g.yadollah_page }}</span>
                                                </span>
                                            </div>

                                            <div v-if="g.effect_dice" class="flex flex-wrap items-center gap-1.5">
                                                <span
                                                    class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md font-medium"
                                                    :class="
                                                        String(g.effect_type || '').toLowerCase() === 'healing'
                                                            ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-300'
                                                            : 'bg-rose-500/10 border border-rose-500/25 text-rose-300'
                                                    "
                                                >
                                                    <span dir="ltr" class="font-mono font-bold inline-block">{{ g.effect_dice }}</span>
                                                    <span v-if="g.effect_type">{{ localizeDamageType(g.effect_type) }}</span>
                                                </span>
                                            </div>

                                            <div class="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                                                <span dir="ltr" class="inline-block">{{ g.cost }}</span>
                                                <span>•</span>
                                                <span>{{ t('equipment.weightLb', { weight: g.weight_lb }) }}</span>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            @click="selectGear(g)"
                                            class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('equipment.addToSheetBtn') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 4: Tools -->
                        <div v-else-if="activeTab === 'tools'" class="space-y-3.5">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div class="relative flex-1">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="searchQuery"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div class="flex flex-wrap items-center gap-1.5">
                                    <button
                                        v-for="sub in [
                                            { key: 'all', label: t('equipment.filterAll') },
                                            { key: 'artisan', label: t('equipment.filterArtisan') },
                                            { key: 'kit', label: t('equipment.filterKits') },
                                            { key: 'instrument', label: t('equipment.filterInstruments') },
                                            { key: 'gaming', label: t('equipment.filterGaming') },
                                        ]"
                                        :key="'tl-' + sub.key"
                                        type="button"
                                        @click="toolCategory = sub.key"
                                        class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer"
                                        :class="
                                            toolCategory === sub.key
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ sub.label }}
                                    </button>
                                </div>
                            </div>

                            <div class="grid sm:grid-cols-2 gap-3">
                                <div
                                    v-for="tl in filteredTools"
                                    :key="tl.id"
                                    class="rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-amber-500/40 p-3.5 sm:p-4 flex flex-col justify-between gap-3 transition"
                                >
                                    <div class="space-y-2">
                                        <div class="flex items-start justify-between gap-2">
                                            <div>
                                                <h5 class="font-display font-bold text-sm text-white">
                                                    {{ localizeItemName(tl) }}
                                                </h5>
                                                <p
                                                    v-if="tl.name_fa && localizeItemName(tl) !== tl.name"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono text-slate-500 inline-block"
                                                >
                                                    {{ tl.name }}
                                                </p>
                                            </div>
                                            <span
                                                v-if="tl.yadollah_page"
                                                class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0"
                                            >
                                                <span v-if="isRtl">ص </span>
                                                <span v-else>p. </span>
                                                <span dir="ltr" class="inline-block tabular-nums">{{ tl.yadollah_page }}</span>
                                            </span>
                                        </div>

                                        <div class="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                                            <span dir="ltr" class="inline-block">{{ tl.cost }}</span>
                                            <span>•</span>
                                            <span>{{ t('equipment.weightLb', { weight: tl.weight_lb }) }}</span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        @click="selectTool(tl)"
                                        class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                    >
                                        <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                        <span>{{ t('equipment.addToSheetBtn') }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Tab 5: Campaign Homebrew -->
                        <div v-else-if="activeTab === 'homebrew'" class="space-y-4">
                            <div
                                v-if="!campaignId"
                                class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-8 text-center text-sm text-slate-400"
                            >
                                {{ t('equipment.noCampaignAssigned') }}
                            </div>

                            <div v-else-if="loadingHomebrew" class="space-y-3">
                                <p class="text-xs text-slate-400">{{ t('equipment.loadingHomebrew') }}</p>
                                <div class="grid sm:grid-cols-2 gap-3">
                                    <div v-for="n in 2" :key="n" class="h-32 rounded-2xl bg-slate-900/70 animate-pulse"></div>
                                </div>
                            </div>

                            <div
                                v-else-if="homebrewError"
                                class="p-4 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-300 text-sm"
                            >
                                {{ homebrewError }}
                            </div>

                            <div
                                v-else-if="homebrewItems.length === 0"
                                class="rounded-2xl border border-dashed border-slate-800 bg-slate-950/50 p-8 text-center text-sm text-slate-400"
                            >
                                {{ t('equipment.homebrewEmpty') }}
                            </div>

                            <template v-else>
                                <div class="relative">
                                    <AppIcon
                                        name="search"
                                        icon-class="w-3.5 h-3.5 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                                    />
                                    <input
                                        v-model.trim="homebrewSearch"
                                        type="text"
                                        :placeholder="t('equipment.searchPlaceholder')"
                                        class="fantasy-input w-full ps-8 pe-3 py-2 rounded-xl text-xs sm:text-sm"
                                    />
                                </div>

                                <div
                                    v-if="filteredHomebrewItems.length === 0"
                                    class="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-sm text-slate-400"
                                >
                                    {{ t('equipment.noMatches') }}
                                </div>

                                <div v-else class="grid sm:grid-cols-2 gap-3">
                                    <div
                                        v-for="item in filteredHomebrewItems"
                                        :key="item.id"
                                        class="rounded-2xl bg-slate-950/80 border border-amber-500/25 hover:border-amber-400/60 p-4 flex flex-col justify-between gap-3 transition"
                                    >
                                        <div class="space-y-2">
                                            <div class="flex items-start justify-between gap-2">
                                                <div>
                                                    <h4 class="font-display font-bold text-sm text-amber-200">
                                                        {{ localizeItemName(item) }}
                                                    </h4>
                                                    <p
                                                        v-if="item.name_fa && localizeItemName(item) !== item.name"
                                                        dir="ltr"
                                                        class="text-[11px] font-mono text-slate-500 inline-block"
                                                    >
                                                        {{ item.name }}
                                                    </p>
                                                </div>
                                                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 shrink-0">
                                                    {{ localizeItemType(item.type) }}
                                                </span>
                                            </div>

                                            <div class="flex flex-wrap items-center gap-1.5">
                                                <span
                                                    v-if="item.magic_bonus"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums"
                                                >
                                                    {{ t('armory.magicTag', { bonus: item.magic_bonus }) }}
                                                </span>

                                                <span
                                                    v-if="item.damage_dice"
                                                    class="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-300 font-medium"
                                                >
                                                    <span dir="ltr" class="font-mono font-bold tabular-nums inline-block">
                                                        {{ item.damage_dice }}
                                                    </span>
                                                    <span v-if="item.damage_type">{{ localizeDamageType(item.damage_type) }}</span>
                                                </span>

                                                <span
                                                    v-if="item.ac_bonus"
                                                    dir="ltr"
                                                    class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/25 text-sky-300 inline-block tabular-nums"
                                                >
                                                    {{ t('armory.acTag', { ac: item.ac_bonus }) }}
                                                </span>

                                                <span
                                                    v-if="item.attack_stat && item.attack_stat !== 'none'"
                                                    class="text-[11px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-amber-300"
                                                >
                                                    {{ localizeAttackStat(item.attack_stat) }}
                                                </span>
                                            </div>

                                            <p v-if="localizeItemDesc(item)" class="text-xs text-slate-400 leading-relaxed">
                                                {{ localizeItemDesc(item) }}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            @click="selectHomebrewItem(item)"
                                            class="w-full py-2 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/35 font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <AppIcon name="plus" icon-class="w-3.5 h-3.5" />
                                            <span>{{ t('equipment.addToSheetBtn') }}</span>
                                        </button>
                                    </div>
                                </div>
                            </template>
                        </div>

                        <!-- Tab 6: Custom Quick Entry -->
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
                                        :placeholder="t('armory.nameEnPlaceholder')"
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
                                        {{ t('armory.typeLabel') }}
                                    </label>
                                    <select v-model="customForm.type" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="type in ITEM_TYPES" :key="type" :value="type">
                                            {{ localizeItemType(type) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.attackStatLabel') }}
                                    </label>
                                    <select v-model="customForm.attack_stat" class="fantasy-input w-full px-3 py-2 rounded-xl text-sm">
                                        <option v-for="stat in ATTACK_STATS" :key="stat" :value="stat">
                                            {{ localizeAttackStat(stat) }}
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.magicBonusLabel') }}
                                    </label>
                                    <input
                                        v-model.number="customForm.magic_bonus"
                                        type="number"
                                        dir="ltr"
                                        min="-5"
                                        max="10"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                    />
                                </div>

                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.acBonusLabel') }}
                                    </label>
                                    <input
                                        v-model.number="customForm.ac_bonus"
                                        type="number"
                                        dir="ltr"
                                        min="-5"
                                        max="15"
                                        class="fantasy-input w-full px-3 py-2 rounded-xl text-sm font-mono font-bold tabular-nums text-center"
                                    />
                                </div>
                            </div>

                            <div class="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                                        {{ t('armory.damageDiceLabel') }}
                                    </label>
                                    <input
                                        v-model.trim="customForm.damage_dice"
                                        type="text"
                                        dir="ltr"
                                        :placeholder="t('armory.damageDicePlaceholder')"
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
                            </div>

                            <div>
                                <label class="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                    {{ t('armory.propertiesLabel') }}
                                </label>
                                <div class="flex flex-wrap gap-1.5">
                                    <button
                                        v-for="prop in COMMON_PROPERTIES"
                                        :key="prop"
                                        type="button"
                                        @click="toggleCustomProperty(prop)"
                                        class="px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer"
                                        :class="
                                            customForm.properties.includes(prop)
                                                ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                                                : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                                        "
                                    >
                                        {{ propertyName(prop) }}
                                    </button>
                                </div>
                            </div>

                            <!-- Charges & Recharge Tracking -->
                            <div class="rounded-2xl bg-slate-950/65 border border-slate-800/90 p-3.5 space-y-3">
                                <label class="inline-flex items-center gap-2 text-xs font-bold text-amber-200 cursor-pointer">
                                    <input
                                        v-model="customForm.has_charges"
                                        type="checkbox"
                                        class="w-4 h-4 rounded accent-amber-500"
                                    />
                                    <span>{{ t('charges.hasChargesLabel') }}</span>
                                </label>

                                <div v-if="customForm.has_charges" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                    <div>
                                        <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                            {{ t('charges.maxLabel') }}
                                        </label>
                                        <input
                                            v-model.number="customForm.charges_max"
                                            type="number"
                                            dir="ltr"
                                            min="1"
                                            max="999"
                                            class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold text-center"
                                        />
                                    </div>
                                    <div>
                                        <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                            {{ t('charges.currentLabel') }}
                                        </label>
                                        <input
                                            v-model.number="customForm.charges_current"
                                            type="number"
                                            dir="ltr"
                                            min="0"
                                            :max="Math.max(1, Number(customForm.charges_max) || 1)"
                                            class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold text-center"
                                        />
                                    </div>
                                    <div>
                                        <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                            {{ t('charges.rechargeRuleLabel') }}
                                        </label>
                                        <select
                                            v-model="customForm.charges_rule"
                                            class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs"
                                        >
                                            <option value="none">{{ t('charges.rules.none') }}</option>
                                            <option value="short_rest">{{ t('charges.rules.short_rest') }}</option>
                                            <option value="long_rest">{{ t('charges.rules.long_rest') }}</option>
                                            <option value="dawn">{{ t('charges.rules.dawn') }}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                            {{ t('charges.rechargeDiceLabel') }}
                                        </label>
                                        <input
                                            v-model.trim="customForm.charges_dice"
                                            type="text"
                                            dir="ltr"
                                            :placeholder="t('charges.rechargeDicePlaceholder')"
                                            class="fantasy-input w-full px-2.5 py-1.5 rounded-xl text-xs font-mono"
                                        />
                                    </div>
                                </div>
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
                                    @click="submitCustomItem"
                                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-sm font-bold transition cursor-pointer"
                                >
                                    <AppIcon name="plus" icon-class="w-4 h-4" />
                                    <span>{{ t('equipment.customAddBtn') }}</span>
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
import api from '../api';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import {
    YADOLLAH_WEAPONS,
    YADOLLAH_ARMORS,
    YADOLLAH_PACKS,
    YADOLLAH_GEAR,
    YADOLLAH_TOOLS,
    WEAPON_PROPERTIES,
    ARMOR_DON_DOFF,
} from '../data/yadollahEquipment';
import { ITEM_TYPES, ATTACK_STATS, DAMAGE_TYPES, COMMON_PROPERTIES } from '../utils/combatCalc';

const {
    isRtl,
    t,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeAttackStat,
    localizeDamageType,
    localizeProperty,
    translateApiMessage,
} = useI18n();

const props = defineProps({
    open: {
        type: Boolean,
        default: false,
    },
    campaignId: {
        type: [Number, String, null],
        default: null,
    },
});

const emit = defineEmits(['close', 'add']);

const activeTab = ref('weapons');
const searchQuery = ref('');
const weaponTier = ref('all');
const weaponRange = ref('all');
const armorCategory = ref('all');
const gearFilter = ref('all');
const toolCategory = ref('all');

const homebrewItems = ref([]);
const homebrewSearch = ref('');
const loadingHomebrew = ref(false);
const homebrewError = ref('');

const customError = ref('');
const customForm = reactive({
    name: '',
    name_fa: '',
    type: 'weapon',
    attack_stat: 'str',
    damage_dice: '',
    damage_type: '',
    magic_bonus: 0,
    ac_bonus: 0,
    properties: [],
    has_charges: false,
    charges_max: 10,
    charges_current: 10,
    charges_rule: 'dawn',
    charges_dice: '1d6+1',
    description: '',
});

const pickerTabs = computed(() => [
    { key: 'weapons', label: t('equipment.tabWeapons'), icon: 'sword' },
    { key: 'armors', label: t('equipment.tabArmors'), icon: 'shield' },
    { key: 'gear', label: t('equipment.tabPacksGear'), icon: 'backpack' },
    { key: 'tools', label: t('equipment.tabTools'), icon: 'settings' },
    { key: 'homebrew', label: t('equipment.tabHomebrew'), icon: 'flame' },
    { key: 'custom', label: t('equipment.tabCustom'), icon: 'plus' },
]);

const matchesQuery = (item, q) => {
    if (!q) return true;
    const text = [
        item.name,
        item.name_fa,
        item.description,
        item.description_fa,
        item.contents,
        item.contents_fa,
        item.damage_type,
        item.effect_type,
        localizeDamageType(item.damage_type || item.effect_type),
    ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
    return text.includes(q);
};

const filteredWeapons = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return YADOLLAH_WEAPONS.filter((w) => {
        if (weaponTier.value === 'simple' && w.is_martial) return false;
        if (weaponTier.value === 'martial' && !w.is_martial) return false;
        if (weaponRange.value === 'melee' && w.is_ranged) return false;
        if (weaponRange.value === 'ranged' && !w.is_ranged) return false;
        return matchesQuery(w, q);
    });
});

const filteredArmors = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return YADOLLAH_ARMORS.filter((a) => {
        if (armorCategory.value !== 'all' && a.category !== armorCategory.value) return false;
        return matchesQuery(a, q);
    });
});

const filteredPacks = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return YADOLLAH_PACKS.filter((p) => matchesQuery(p, q));
});

const filteredGearItems = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return YADOLLAH_GEAR.filter((g) => {
        if (gearFilter.value === 'consumables' && g.category !== 'consumable') return false;
        if (gearFilter.value === 'gear' && g.category === 'consumable') return false;
        return matchesQuery(g, q);
    });
});

const filteredTools = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return YADOLLAH_TOOLS.filter((tl) => {
        if (toolCategory.value !== 'all' && tl.category !== toolCategory.value) return false;
        return matchesQuery(tl, q);
    });
});

const filteredHomebrewItems = computed(() => {
    const q = homebrewSearch.value.toLowerCase();
    return homebrewItems.value.filter((item) => matchesQuery(item, q));
});

const weaponCategoryLabel = (cat) => {
    if (cat === 'simple_melee') return t('equipment.simpleMelee');
    if (cat === 'simple_ranged') return t('equipment.simpleRanged');
    if (cat === 'martial_melee') return t('equipment.martialMelee');
    return t('equipment.martialRanged');
};

const armorCategoryLabel = (cat) => {
    if (cat === 'light') return t('equipment.armorLight');
    if (cat === 'medium') return t('equipment.armorMedium');
    if (cat === 'heavy') return t('equipment.armorHeavy');
    return t('equipment.armorShield');
};

const armorAcFormulaText = (a) => {
    if (a.category === 'shield') return `+${a.ac_bonus} AC`;
    if (!a.add_dex) return `AC ${a.ac_base}`;
    if (a.dex_cap !== null && a.dex_cap !== undefined) {
        return `AC ${a.ac_base} + DEX (max ${a.dex_cap})`;
    }
    return `AC ${a.ac_base} + DEX`;
};

const armorDonDoffText = (cat) => {
    const entry = ARMOR_DON_DOFF[cat];
    if (!entry) return '';
    return t('equipment.donDoffLabel', {
        don: isRtl.value ? entry.don_fa : entry.don,
        doff: isRtl.value ? entry.doff_fa : entry.doff,
    });
};

const propertyName = (prop) => {
    const def = WEAPON_PROPERTIES[prop];
    if (def) return isRtl.value ? def.name_fa : def.name;
    return localizeProperty(prop);
};

const propertyDescription = (prop) => {
    const def = WEAPON_PROPERTIES[prop];
    if (!def) return '';
    return isRtl.value ? def.description_fa : def.description;
};

const localizedSpecialNote = (w) =>
    isRtl.value && w.special_note_fa ? w.special_note_fa : w.special_note || '';

const fetchHomebrewItems = async () => {
    if (!props.campaignId) {
        homebrewItems.value = [];
        return;
    }

    loadingHomebrew.value = true;
    homebrewError.value = '';
    try {
        const { data } = await api.get(`/campaigns/${props.campaignId}/items`);
        homebrewItems.value = Array.isArray(data) ? data : [];
    } catch (err) {
        homebrewError.value = translateApiMessage(
            err.response?.data?.message,
            'equipment.homebrewLoadError'
        );
    } finally {
        loadingHomebrew.value = false;
    }
};

watch(
    () => [props.open, props.campaignId],
    ([isOpen]) => {
        if (isOpen) {
            searchQuery.value = '';
            fetchHomebrewItems();
        }
    }
);

const selectWeapon = (w) => {
    const isFinesse = (w.properties || []).includes('finesse');
    emit('add', {
        source: 'yadollah',
        source_id: w.id,
        name: w.name,
        name_fa: w.name_fa || null,
        type: 'weapon',
        category: w.category,
        is_ranged: Boolean(w.is_ranged),
        is_martial: Boolean(w.is_martial),
        damage_dice: w.damage_dice || null,
        damage_type: w.damage_type || null,
        versatile_dice: w.versatile_dice || null,
        range_normal: w.range_normal ?? null,
        range_long: w.range_long ?? null,
        attack_stat: w.is_ranged ? 'dex' : isFinesse ? 'finesse' : 'str',
        magic_bonus: 0,
        damage_bonus: 0,
        two_handed: false,
        ac_bonus: 0,
        properties: Array.isArray(w.properties) ? [...w.properties] : [],
        weight_lb: Number(w.weight_lb) || 0,
        cost: w.cost || null,
        yadollah_page: w.yadollah_page || null,
        description: w.special_note || null,
        description_fa: w.special_note_fa || null,
    });
};

const selectArmor = (a) => {
    emit('add', {
        source: 'yadollah',
        source_id: a.id,
        name: a.name,
        name_fa: a.name_fa || null,
        type: 'armor',
        category: a.category,
        ac_base: Number(a.ac_base) || 0,
        ac_bonus: Number(a.ac_bonus) || 0,
        add_dex: Boolean(a.add_dex),
        dex_cap: a.dex_cap ?? null,
        str_min: a.str_min ?? null,
        stealth_disadvantage: Boolean(a.stealth_disadvantage),
        attack_stat: 'none',
        magic_bonus: 0,
        properties: a.category === 'shield' ? ['shield'] : [a.category],
        weight_lb: Number(a.weight_lb) || 0,
        cost: a.cost || null,
        yadollah_page: a.yadollah_page || null,
    });
};

const selectPack = (p) => {
    emit('add', {
        source: 'yadollah',
        source_id: p.id,
        name: p.name,
        name_fa: p.name_fa || null,
        type: 'wondrous',
        category: 'pack',
        attack_stat: 'none',
        magic_bonus: 0,
        ac_bonus: 0,
        properties: [],
        weight_lb: Number(p.weight_lb) || 0,
        cost: p.cost || null,
        yadollah_page: p.yadollah_page || null,
        description: p.contents || null,
        description_fa: p.contents_fa || null,
    });
};

const selectGear = (g) => {
    emit('add', {
        source: 'yadollah',
        source_id: g.id,
        name: g.name,
        name_fa: g.name_fa || null,
        type: g.category === 'consumable' ? 'consumable' : 'wondrous',
        category: g.category,
        effect_dice: g.effect_dice || null,
        effect_type: g.effect_type || null,
        attack_stat: 'none',
        magic_bonus: 0,
        ac_bonus: 0,
        properties: g.category === 'consumable' ? ['consumable'] : [],
        weight_lb: Number(g.weight_lb) || 0,
        cost: g.cost || null,
        yadollah_page: g.yadollah_page || null,
    });
};

const selectTool = (tl) => {
    emit('add', {
        source: 'yadollah',
        source_id: tl.id,
        name: tl.name,
        name_fa: tl.name_fa || null,
        type: 'wondrous',
        category: tl.category,
        attack_stat: 'none',
        magic_bonus: 0,
        ac_bonus: 0,
        properties: [],
        weight_lb: Number(tl.weight_lb) || 0,
        cost: tl.cost || null,
        yadollah_page: tl.yadollah_page || null,
    });
};

const selectHomebrewItem = (item) => {
    emit('add', {
        source: 'homebrew',
        source_id: item.id ?? null,
        name: item.name,
        name_fa: item.name_fa || null,
        type: item.type || 'weapon',
        category: item.type === 'armor' && (item.properties || []).includes('shield') ? 'shield' : undefined,
        damage_dice: item.damage_dice || null,
        damage_type: item.damage_type || null,
        attack_stat: item.attack_stat || 'none',
        magic_bonus: Number(item.magic_bonus) || 0,
        ac_bonus: Number(item.ac_bonus) || 0,
        properties: Array.isArray(item.properties) ? [...item.properties] : [],
        charges:
            item.charges && Number(item.charges.max) > 0
                ? {
                      max: Math.max(1, Math.min(999, Math.floor(Number(item.charges.max)))),
                      current: Math.max(
                          0,
                          Math.min(
                              Math.max(1, Math.floor(Number(item.charges.max))),
                              Math.floor(Number(item.charges.current ?? item.charges.max))
                          )
                      ),
                      recharge_rule: item.charges.recharge_rule || 'dawn',
                      recharge_dice: item.charges.recharge_dice || null,
                  }
                : null,
        description: item.description || null,
        description_fa: item.description_fa || null,
    });
};

const toggleCustomProperty = (prop) => {
    const idx = customForm.properties.indexOf(prop);
    if (idx === -1) {
        customForm.properties.push(prop);
    } else {
        customForm.properties.splice(idx, 1);
    }
};

const submitCustomItem = () => {
    customError.value = '';
    if (!customForm.name.trim()) {
        customError.value = t('equipment.customNameRequired');
        return;
    }

    const maxCh = Math.max(1, Math.min(999, Math.floor(Number(customForm.charges_max) || 1)));
    const curCh = Math.max(0, Math.min(maxCh, Math.floor(Number(customForm.charges_current ?? maxCh))));

    emit('add', {
        source: 'custom',
        source_id: null,
        name: customForm.name.trim(),
        name_fa: customForm.name_fa.trim() || null,
        type: customForm.type,
        damage_dice: customForm.damage_dice.trim() || null,
        damage_type: customForm.damage_type || null,
        attack_stat: customForm.attack_stat,
        magic_bonus: Number(customForm.magic_bonus) || 0,
        ac_bonus: Number(customForm.ac_bonus) || 0,
        properties: [...customForm.properties],
        charges: customForm.has_charges
            ? {
                  max: maxCh,
                  current: curCh,
                  recharge_rule: customForm.charges_rule || 'dawn',
                  recharge_dice: customForm.charges_dice || null,
              }
            : null,
        description: customForm.description.trim() || null,
        description_fa: null,
    });

    customForm.name = '';
    customForm.name_fa = '';
    customForm.damage_dice = '';
    customForm.damage_type = '';
    customForm.magic_bonus = 0;
    customForm.ac_bonus = 0;
    customForm.properties = [];
    customForm.has_charges = false;
    customForm.charges_max = 10;
    customForm.charges_current = 10;
    customForm.charges_rule = 'dawn';
    customForm.charges_dice = '1d6+1';
    customForm.description = '';
};

const handleKeydown = (e) => {
    if (e.key === 'Escape' && props.open) {
        emit('close');
    }
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>
