<template>
    <div v-if="loading" class="text-slate-400">Loading character sheet...</div>

    <form v-else @submit.prevent="saveSheet" class="space-y-6">
        <!-- بنر حالت فقط خواندنی (Read-Only) برای هم‌تیمی‌ها و DM -->
        <div
            v-if="!canEdit"
            class="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-amber-300 text-sm"
        >
            <span>👁️ <strong>View-Only Mode:</strong> You are viewing <strong>{{ ownerName }}</strong>'s character sheet. Editing is disabled.</span>
            <button type="button" @click="$router.back()" class="underline text-xs cursor-pointer">Go Back</button>
        </div>

        <!-- هدر شیت: مشخصات پایه کرکتر و اتصال به کمپین -->
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                    <h1 class="text-2xl font-bold text-amber-400">
                        {{ isCreate ? 'New Character Sheet' : form.name }}
                    </h1>
                    <p v-if="!isCreate" class="text-xs text-slate-400 mt-0.5">
                        Owner: {{ ownerName }} • Proficiency Bonus: +{{ profBonus }}
                    </p>
                </div>

                <div v-if="canEdit" class="flex items-center gap-3">
                    <span v-if="savedMessage" class="text-xs text-emerald-400 font-medium">{{ savedMessage }}</span>
                    <button
                        type="submit"
                        :disabled="saving"
                        class="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition disabled:opacity-50 cursor-pointer"
                    >
                        {{ saving ? 'Saving...' : (isCreate ? 'Create Character' : 'Save Changes') }}
                    </button>
                </div>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div class="lg:col-span-2">
                    <label class="block text-xs text-slate-400 mb-1">Character Name *</label>
                    <input
                        v-model="form.name"
                        :disabled="!canEdit"
                        type="text"
                        required
                        placeholder="e.g. Thorin Oakenshield"
                        class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm disabled:opacity-70"
                    />
                </div>

                <div>
                    <label class="block text-xs text-slate-400 mb-1">Race</label>
                    <input
                        v-model="form.race"
                        :disabled="!canEdit"
                        type="text"
                        placeholder="e.g. Dwarf"
                        class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm disabled:opacity-70"
                    />
                </div>

                <div>
                    <label class="block text-xs text-slate-400 mb-1">Class</label>
                    <input
                        v-model="form.class"
                        :disabled="!canEdit"
                        type="text"
                        placeholder="e.g. Paladin"
                        class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm disabled:opacity-70"
                    />
                </div>

                <div>
                    <label class="block text-xs text-slate-400 mb-1">Level (1–20)</label>
                    <input
                        v-model.number="form.level"
                        :disabled="!canEdit"
                        type="number"
                        min="1"
                        max="20"
                        class="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm disabled:opacity-70"
                    />
                </div>
            </div>

            <!-- انتخاب کمپین -->
            <div v-if="canEdit" class="pt-2">
                <label class="block text-xs text-slate-400 mb-1">Assigned Campaign (Party members can view this sheet)</label>
                <select
                    v-model="form.campaign_id"
                    class="w-full sm:w-80 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm"
                >
                    <option :value="null">— Private / No Campaign —</option>
                    <option v-for="camp in availableCampaigns" :key="camp.id" :value="camp.id">
                        {{ camp.name }} ({{ camp.role }})
                    </option>
                </select>
            </div>
        </div>

        <!-- بخش ۶ ویژگی اصلی (Ability Scores) -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div
                v-for="stat in abilityKeys"
                :key="stat.key"
                class="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center space-y-2"
            >
                <span class="text-xs font-bold tracking-wider text-slate-400 uppercase">{{ stat.label }}</span>
                <div class="text-2xl font-extrabold text-amber-400">
                    {{ formatMod(getMod(form.data.stats[stat.key])) }}
                </div>
                <input
                    v-model.number="form.data.stats[stat.key]"
                    :disabled="!canEdit"
                    type="number"
                    min="1"
                    max="30"
                    class="w-16 mx-auto text-center py-1 rounded bg-slate-950 border border-slate-700 text-sm font-bold disabled:opacity-70"
                />
            </div>
        </div>

        <!-- بخش نبرد (Combat & HP) + مهارت‌ها (Skills) -->
        <div class="grid lg:grid-cols-3 gap-6">
            <!-- ستون اول: آمار نبرد و مدیریت سریع HP -->
            <div class="space-y-6">
                <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Combat & Vitals</h2>

                    <div class="grid grid-cols-3 gap-3 text-center">
                        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3">
                            <span class="block text-[11px] text-slate-400">Armor Class</span>
                            <input
                                v-model.number="form.data.ac"
                                :disabled="!canEdit"
                                type="number"
                                class="w-full text-center bg-transparent text-xl font-bold text-sky-400 mt-1 focus:outline-none"
                            />
                        </div>

                        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3">
                            <span class="block text-[11px] text-slate-400">Initiative</span>
                            <div class="text-xl font-bold text-amber-400 mt-1">
                                {{ formatMod(getMod(form.data.stats.dex)) }}
                            </div>
                        </div>

                        <div class="bg-slate-950 border border-slate-800 rounded-xl p-3">
                            <span class="block text-[11px] text-slate-400">Speed (ft)</span>
                            <input
                                v-model.number="form.data.speed"
                                :disabled="!canEdit"
                                type="number"
                                class="w-full text-center bg-transparent text-xl font-bold text-emerald-400 mt-1 focus:outline-none"
                            />
                        </div>
                    </div>

                    <!-- کنترل سریع Hit Points -->
                    <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-bold text-rose-400">❤️ HIT POINTS</span>
                            <span class="text-xs text-slate-400">Proficiency: +{{ profBonus }}</span>
                        </div>

                        <div class="flex items-center justify-center gap-3">
                            <button
                                v-if="canEdit"
                                type="button"
                                @click="adjustHp(-1)"
                                class="w-9 h-9 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-lg cursor-pointer"
                            >
                                -
                            </button>

                            <div class="flex items-baseline gap-1 text-2xl font-extrabold">
                                <input
                                    v-model.number="form.data.hp.current"
                                    :disabled="!canEdit"
                                    type="number"
                                    class="w-16 text-center bg-slate-900 border border-slate-800 rounded py-1 text-white"
                                />
                                <span class="text-slate-500">/</span>
                                <input
                                    v-model.number="form.data.hp.max"
                                    :disabled="!canEdit"
                                    type="number"
                                    class="w-16 text-center bg-slate-900 border border-slate-800 rounded py-1 text-slate-300"
                                />
                            </div>

                            <button
                                v-if="canEdit"
                                type="button"
                                @click="adjustHp(1)"
                                class="w-9 h-9 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-lg cursor-pointer"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>

                <!-- یادداشت‌ها و پس‌زمینه -->
                <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
                    <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Features & Notes</h2>
                    <textarea
                        v-model="form.data.notes"
                        :disabled="!canEdit"
                        rows="6"
                        placeholder="Class features, racial traits, background notes..."
                        class="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-sm disabled:opacity-75"
                    ></textarea>
                </div>
            </div>

            <!-- ستون دوم: مهارت‌ها (Skills) با محاسبه خودکار -->
            <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Skills</h2>
                <div class="divide-y divide-slate-800/70">
                    <label
                        v-for="skill in skillList"
                        :key="skill.key"
                        class="py-1.5 flex items-center justify-between text-sm cursor-pointer"
                    >
                        <div class="flex items-center gap-2.5">
                            <input
                                type="checkbox"
                                v-model="form.data.skills[skill.key]"
                                :disabled="!canEdit"
                                class="rounded accent-amber-500"
                            />
                            <span class="text-slate-200">{{ skill.label }}</span>
                            <span class="text-[11px] text-slate-500 uppercase">({{ skill.stat }})</span>
                        </div>
                        <span class="font-mono font-bold text-amber-400">
                            {{ formatMod(getSkillBonus(skill)) }}
                        </span>
                    </label>
                </div>
            </div>

            <!-- ستون سوم: تجهیزات و جادوها (Inventory & Spells) -->
            <div class="space-y-6">
                <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
                    <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Weapons & Attacks</h2>
                    <textarea