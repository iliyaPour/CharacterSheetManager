<template>
    <div class="space-y-5 text-start">
        <!-- Character Appearance Card -->
        <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-4">
            <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                <AppIcon name="eye" icon-class="w-4 h-4" />
                <span>{{ t('sheet.appearanceTitle') }}</span>
            </h3>

            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.ageLabel') }}
                    </label>
                    <input
                        v-model="data.appearance.age"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                    />
                </div>
                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.heightLabel') }}
                    </label>
                    <input
                        v-model="data.appearance.height"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                    />
                </div>
                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.weightLabel') }}
                    </label>
                    <input
                        v-model="data.appearance.weight"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                    />
                </div>
                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.eyesLabel') }}
                    </label>
                    <input
                        v-model="data.appearance.eyes"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                    />
                </div>
                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.skinLabel') }}
                    </label>
                    <input
                        v-model="data.appearance.skin"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                    />
                </div>
                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.hairLabel') }}
                    </label>
                    <input
                        v-model="data.appearance.hair"
                        :disabled="!canEdit"
                        type="text"
                        dir="auto"
                        class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                    />
                </div>
            </div>

            <div class="space-y-1.5">
                <label class="block text-[11px] font-semibold text-slate-400">
                    {{ t('sheet.appearanceDescLabel') }}
                </label>
                <textarea
                    v-model="data.appearance.description"
                    :disabled="!canEdit"
                    dir="auto"
                    rows="3"
                    :placeholder="t('sheet.appearanceDescPlaceholder')"
                    class="fantasy-input w-full p-3 rounded-xl text-sm leading-relaxed"
                ></textarea>
            </div>
        </section>

        <!-- 2-Column Lore Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <!-- Character Backstory -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-2.5">
                <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                    <AppIcon name="scroll" icon-class="w-4 h-4" />
                    <span>{{ t('sheet.backstoryTitle') }}</span>
                </h3>
                <textarea
                    v-model="data.backstory"
                    :disabled="!canEdit"
                    dir="auto"
                    rows="9"
                    :placeholder="t('sheet.backstoryPlaceholder')"
                    class="fantasy-input w-full p-3.5 rounded-xl text-sm leading-relaxed"
                ></textarea>
            </section>

            <!-- Allies & Organizations -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-3">
                <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                    <AppIcon name="users" icon-class="w-4 h-4" />
                    <span>{{ t('sheet.alliesOrgsTitle') }}</span>
                </h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                            {{ t('sheet.orgNameLabel') }}
                        </label>
                        <input
                            v-model="data.allies_organizations.name"
                            :disabled="!canEdit"
                            type="text"
                            dir="auto"
                            class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                        />
                    </div>
                    <div>
                        <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                            {{ t('sheet.symbolLabel') }}
                        </label>
                        <input
                            v-model="data.allies_organizations.symbol_notes"
                            :disabled="!canEdit"
                            type="text"
                            dir="auto"
                            :placeholder="t('sheet.symbolPlaceholder')"
                            class="fantasy-input w-full px-3 py-1.5 rounded-xl text-xs"
                        />
                    </div>
                </div>

                <div>
                    <label class="block text-[11px] font-semibold text-slate-400 mb-1">
                        {{ t('sheet.alliesDetailsLabel') }}
                    </label>
                    <textarea
                        v-model="data.allies_organizations.details"
                        :disabled="!canEdit"
                        dir="auto"
                        rows="5"
                        :placeholder="t('sheet.alliesDetailsPlaceholder')"
                        class="fantasy-input w-full p-3 rounded-xl text-sm leading-relaxed"
                    ></textarea>
                </div>
            </section>

            <!-- Additional Features & Traits -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-2.5">
                <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                    <AppIcon name="sparkles" icon-class="w-4 h-4" />
                    <span>{{ t('sheet.additionalFeaturesTitle') }}</span>
                </h3>
                <textarea
                    v-model="data.additional_features_traits"
                    :disabled="!canEdit"
                    dir="auto"
                    rows="6"
                    :placeholder="t('sheet.additionalFeaturesPlaceholder')"
                    class="fantasy-input w-full p-3.5 rounded-xl text-sm leading-relaxed"
                ></textarea>
            </section>

            <!-- Treasure -->
            <section class="rounded-2xl bg-slate-950/60 border border-slate-800/90 p-4 sm:p-5 space-y-2.5">
                <h3 class="font-display text-base font-bold text-amber-300 flex items-center gap-2">
                    <AppIcon name="crown" icon-class="w-4 h-4" />
                    <span>{{ t('sheet.treasureTitle') }}</span>
                </h3>
                <textarea
                    v-model="data.treasure"
                    :disabled="!canEdit"
                    dir="auto"
                    rows="6"
                    :placeholder="t('sheet.treasurePlaceholder')"
                    class="fantasy-input w-full p-3.5 rounded-xl text-sm leading-relaxed"
                ></textarea>
            </section>
        </div>
    </div>
</template>

<script setup>
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();

defineProps({
    data: {
        type: Object,
        required: true,
    },
    canEdit: {
        type: Boolean,
        default: false,
    },
});
</script>
