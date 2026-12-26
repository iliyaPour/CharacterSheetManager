<template>
    <div
        class="rounded-2xl border p-3.5 sm:p-4 transition text-start min-w-0 max-w-full overflow-hidden @container"
        :class="
            primaryActionLocked && isBonusOrReaction
                ? 'bg-sky-950/25 border-sky-400/80 ring-2 ring-sky-400/65 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)]'
                : primaryActionLocked
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-50'
                  : item.equipped
                    ? 'bg-slate-950/90 border-amber-500/35 shadow-[0_6px_24px_-12px_rgba(245,158,11,0.25)]'
                    : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-700'
        "
    >
        <div class="flex flex-col gap-3 min-w-0">
            <!-- Band 1: Item Identity, Badges & Calculated Stats -->
            <div class="space-y-2 min-w-0 w-full">
                <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                    <h4 class="font-display font-bold text-sm sm:text-base text-white break-words min-w-0 max-w-full">
                        {{ localizeItemName(item) }}
                    </h4>

                    <span
                        v-if="item.magic_bonus"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 inline-block tabular-nums whitespace-nowrap shrink-0"
                    >
                        {{ formatSignedMod(item.magic_bonus) }}
                    </span>

                    <span
                        v-if="item.silvered || (item.properties || []).includes('silvered')"
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200/15 border border-slate-300/40 text-slate-200 whitespace-nowrap shrink-0"
                    >
                        {{ t('traits.silveredLabel') }}
                    </span>

                    <span
                        v-if="!compact"
                        class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 whitespace-nowrap shrink-0"
                    >
                        {{ localizeItemType(item.type) }}
                    </span>

                    <span
                        v-if="!compact"
                        class="text-[10px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0"
                        :class="sourceBadgeClass"
                    >
                        {{ sourceLabel }}
                    </span>

                    <span
                        v-if="armorFormulaBadge"
                        dir="ltr"
                        class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-300 inline-block tabular-nums whitespace-nowrap shrink-0"
                    >
                        {{ armorFormulaBadge }}
                    </span>

                    <span
                        v-if="item.stealth_disadvantage"
                        class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 whitespace-nowrap shrink-0"
                    >
                        <AppIcon name="alert" icon-class="w-3 h-3 shrink-0" />
                        <span>{{ t('equipment.stealthDisadvBadge') }}</span>
                    </span>

                    <span
                        v-if="lowStrWarning"
                        class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 whitespace-nowrap shrink-0"
                    >
                        <AppIcon name="alert" icon-class="w-3 h-3 shrink-0" />
                        <span>{{ t('equipment.strMinTag', { min: item.str_min }) }}</span>
                    </span>

                    <span
                        v-if="item.yadollah_page && !compact"
                        class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 whitespace-nowrap shrink-0"
                    >
                        <span v-if="isRtl">ص </span>
                        <span v-else>p. </span>
                        <span dir="ltr" class="inline-block tabular-nums">{{ item.yadollah_page }}</span>
                    </span>
                </div>

                <!-- Live Calculated Combat / Consumable Readout -->
                <div
                    v-if="calc.isWeaponLike || calc.damageFormula || item.effect_dice"
                    class="flex flex-wrap items-center gap-2 text-xs min-w-0"
                >
                    <span
                        v-if="calc.isWeaponLike"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 whitespace-nowrap shrink-0"
                    >
                        <span class="text-slate-400">{{ t('equipment.attackLabel') }}:</span>
                        <strong dir="ltr" class="font-mono font-bold text-amber-300 inline-block tabular-nums">
                            {{ calc.formattedAttack }}
                        </strong>
                        <span dir="ltr" class="text-[10px] font-mono uppercase text-slate-400">
                            ({{ calc.usedStat }})
                        </span>
                    </span>

                    <span
                        v-if="calc.damageFormula"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200 whitespace-nowrap shrink-0"
                    >
                        <span class="text-rose-300/80">{{ t('equipment.damageLabel') }}:</span>
                        <strong dir="ltr" class="font-mono font-bold text-rose-300 inline-block tabular-nums">
                            {{ calc.damageFormula }}
                        </strong>
                        <span v-if="item.damage_type" class="text-rose-200/90">
                            {{ localizeDamageType(item.damage_type) }}
                        </span>
                    </span>

                    <!-- Active Weapon Buff Pills -->
                    <span
                        v-for="buff in calc.activeBuffs"
                        :key="buff.id"
                        dir="ltr"
                        class="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0"
                        :class="buffPillColorClass(buff.damage_type, buff.is_magical)"
                        :title="isRtl && buff.label_fa ? buff.label_fa : buff.label"
                    >
                        <span>{{ formatBuffPill(buff) }}</span>
                        <button
                            v-if="canEdit && !buff.is_passive"
                            type="button"
                            @click.stop="$emit('removeBuff', { itemUid: item.uid, buffId: buff.id, scope: buff.scope })"
                            class="ms-0.5 -me-0.5 px-0.5 rounded hover:bg-white/15 cursor-pointer leading-none"
                            :aria-label="t('weaponBuffs.removeAria')"
                        >
                            ×
                        </button>
                    </span>

                    <span
                        v-if="item.effect_dice"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium whitespace-nowrap shrink-0"
                        :class="
                            isHealingConsumable
                                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
                                : 'bg-rose-500/10 border-rose-500/25 text-rose-200'
                        "
                    >
                        <strong dir="ltr" class="font-mono font-bold inline-block tabular-nums">
                            {{ item.effect_dice }}
                        </strong>
                        <span v-if="item.effect_type">{{ localizeDamageType(item.effect_type) }}</span>
                    </span>

                    <span
                        v-if="item.range_normal"
                        class="text-[11px] font-mono text-sky-300 px-2 py-0.5 rounded bg-slate-900 border border-slate-800 whitespace-nowrap shrink-0"
                    >
                        {{ t('equipment.rangeLabel', { normal: item.range_normal, long: item.range_long || item.range_normal }) }}
                    </span>
                </div>

                <!-- Properties, Weight & Description -->
                <div
                    v-if="(item.properties?.length || item.weight_lb || localizeItemDesc(item)) && (!compact || item.properties?.length)"
                    class="space-y-1.5 min-w-0"
                >
                    <div v-if="item.properties?.length || (!compact && item.weight_lb)" class="flex flex-wrap items-center gap-1">
                        <span
                            v-for="prop in item.properties || []"
                            :key="prop"
                            :title="propertyDescription(prop)"
                            class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 cursor-help whitespace-nowrap shrink-0"
                        >
                            {{ propertyName(prop) }}
                        </span>

                        <span
                            v-if="!compact && item.weight_lb"
                            class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 whitespace-nowrap shrink-0"
                        >
                            {{ t('equipment.weightLb', { weight: Number(((Number(item.weight_lb) || 0) * (Number(item.quantity) || 1)).toFixed(2)) }) }}
                        </span>
                    </div>

                    <p v-if="!compact && localizeItemDesc(item)" class="text-xs text-slate-400 leading-relaxed break-words">
                        {{ localizeItemDesc(item) }}
                    </p>
                </div>
            </div>

            <!-- Band 2: Action Controls Bar (wraps cleanly inside narrow columns) -->
            <div class="w-full min-w-0 flex flex-wrap items-center gap-2 pt-2.5 border-t border-slate-800/75">
                <!-- Single Unified Roll Button (Attack + Damage) -->
                <button
                    v-if="calc.isWeaponLike || calc.parsedDice"
                    type="button"
                    :disabled="primaryActionLocked && !isBonusOrReaction"
                    @click="$emit('roll', item)"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 border border-amber-500/40 text-amber-300 hover:text-slate-950 text-xs font-bold transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                    <AppIcon name="d20" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('equipment.unifiedRollBtn') }}</span>
                    <span dir="ltr" class="font-mono text-[11px] tabular-nums inline-block opacity-90">
                        ({{ unifiedSummary }})
                    </span>
                </button>

                <!-- + Buff / Coating Dropdown Toggle -->
                <button
                    v-if="canEdit && calc.isWeaponLike"
                    type="button"
                    @click="buffMenuOpen = !buffMenuOpen; customBuffOpen = false"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                    :class="
                        buffMenuOpen
                            ? 'bg-orange-500/25 border-orange-400/70 text-orange-200'
                            : 'bg-slate-900 border-slate-700 text-orange-300 hover:border-orange-400/60'
                    "
                >
                    <span>{{ t('weaponBuffs.addBuffBtn') }}</span>
                </button>

                <!-- 2H Versatile Toggle -->
                <button
                    v-if="canEdit && item.versatile_dice"
                    type="button"
                    @click="$emit('toggleTwoHanded', item.uid)"
                    :aria-pressed="!!item.two_handed"
                    class="px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition cursor-pointer"
                    :class="
                        item.two_handed
                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    "
                >
                    {{ t('equipment.twoHandedToggle') }} ({{ item.versatile_dice }})
                </button>

                <!-- Consumable Use & Roll -->
                <button
                    v-if="canEdit && item.effect_dice"
                    type="button"
                    @click="$emit('useConsumable', item)"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer"
                    :class="
                        isHealingConsumable
                            ? 'bg-emerald-500/15 hover:bg-emerald-500 border-emerald-500/40 text-emerald-300 hover:text-slate-950'
                            : 'bg-rose-500/15 hover:bg-rose-500 border-rose-500/40 text-rose-300 hover:text-white'
                    "
                >
                    <AppIcon :name="isHealingConsumable ? 'heart' : 'flame'" icon-class="w-3.5 h-3.5" />
                    <span>{{ t('equipment.useRollBtn') }}</span>
                </button>

                <!-- Interactive Charges Strip -->
                <div
                    v-if="item.charges && item.charges.max > 0"
                    class="inline-flex flex-wrap items-center gap-1.5 px-2 py-1 rounded-xl bg-slate-900/90 border max-w-full min-w-0"
                    :class="item.charges.current <= 0 ? 'border-rose-500/45' : 'border-sky-500/35'"
                >
                    <!-- Optional clickable pips for max <= 10 -->
                    <div
                        v-if="item.charges.max <= 10"
                        dir="ltr"
                        class="hidden sm:inline-flex items-center gap-0.5 shrink-0"
                    >
                        <button
                            v-for="pip in item.charges.max"
                            :key="`${item.uid}-ch-${pip}`"
                            type="button"
                            :disabled="!canEdit"
                            @click="$emit('adjustCharge', { uid: item.uid, value: pip === item.charges.current ? pip - 1 : pip })"
                            class="w-2.5 h-2.5 rounded-full border transition cursor-pointer disabled:cursor-default"
                            :class="
                                pip <= item.charges.current
                                    ? 'bg-sky-400 border-sky-300'
                                    : 'bg-slate-950 border-slate-700 hover:border-sky-400/50'
                            "
                            :aria-label="`${pip}/${item.charges.max}`"
                        ></button>
                    </div>

                    <!-- Compact numeric stepper (works cleanly for any max incl. 50+) -->
                    <div dir="ltr" class="inline-flex items-center gap-1 text-[11px] font-mono font-bold tabular-nums shrink-0">
                        <button
                            v-if="canEdit"
                            type="button"
                            :disabled="item.charges.current <= 0"
                            @click="$emit('adjustCharge', { uid: item.uid, delta: -1 })"
                            class="w-5 h-5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                            :aria-label="t('charges.decreaseAria')"
                        >
                            −
                        </button>
                        <span
                            class="px-1 whitespace-nowrap"
                            :class="item.charges.current <= 0 ? 'text-rose-300' : 'text-sky-200'"
                        >
                            {{ item.charges.current }} / {{ item.charges.max }}
                        </span>
                        <button
                            v-if="canEdit"
                            type="button"
                            :disabled="item.charges.current >= item.charges.max"
                            @click="$emit('adjustCharge', { uid: item.uid, delta: 1 })"
                            class="w-5 h-5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                            :aria-label="t('charges.increaseAria')"
                        >
                            +
                        </button>
                    </div>

                    <!-- Recharge hint pill -->
                    <span
                        v-if="item.charges.recharge_rule !== 'none'"
                        class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-slate-300 whitespace-nowrap"
                    >
                        {{ t('charges.ruleShort.' + item.charges.recharge_rule) }}:
                        <span dir="ltr" class="font-mono text-sky-300 inline-block">
                            {{ item.charges.recharge_dice || t('charges.fullLabel') }}
                        </span>
                    </span>

                    <!-- Recharge Button -->
                    <button
                        v-if="canEdit && item.charges.current < item.charges.max"
                        type="button"
                        @click="$emit('rechargeItem', item.uid)"
                        class="px-2 py-0.5 rounded-lg bg-sky-500/20 hover:bg-sky-500 border border-sky-400/50 text-sky-200 hover:text-slate-950 text-[10px] font-bold transition cursor-pointer whitespace-nowrap"
                    >
                        {{ t('charges.rechargeBtn') }}
                    </button>
                </div>

                <!-- Gear Management Controls (Full Inventory View) -->
                <template v-if="!compact">
                    <!-- Quantity Stepper -->
                    <div
                        dir="ltr"
                        class="inline-flex items-center rounded-xl bg-slate-900 border border-slate-800 px-1 py-0.5 text-xs font-mono font-bold tabular-nums"
                    >
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('adjustQty', { uid: item.uid, delta: -1 })"
                            class="w-6 h-6 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition cursor-pointer"
                            :aria-label="t('equipment.decreaseQtyAria')"
                        >
                            −
                        </button>
                        <span class="px-2 text-slate-200">×{{ item.quantity || 1 }}</span>
                        <button
                            v-if="canEdit"
                            type="button"
                            @click="$emit('adjustQty', { uid: item.uid, delta: 1 })"
                            class="w-6 h-6 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition cursor-pointer"
                            :aria-label="t('equipment.increaseQtyAria')"
                        >
                            +
                        </button>
                    </div>

                    <!-- Equipped Toggle -->
                    <label
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 select-none"
                        :class="canEdit ? 'cursor-pointer hover:border-amber-500/40' : 'opacity-75 cursor-default'"
                    >
                        <input
                            type="checkbox"
                            :checked="!!item.equipped"
                            :disabled="!canEdit"
                            @change="$emit('toggleEquipped', item.uid)"
                            class="w-3.5 h-3.5 rounded accent-amber-500"
                        />
                        <span>{{ t('equipment.equippedToggle') }}</span>
                    </label>

                    <!-- Proficient Toggle -->
                    <label
                        v-if="calc.isWeaponLike"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 select-none"
                        :class="canEdit ? 'cursor-pointer hover:border-amber-500/40' : 'opacity-75 cursor-default'"
                    >
                        <input
                            type="checkbox"
                            :checked="item.proficient !== false"
                            :disabled="!canEdit"
                            @change="$emit('toggleProficient', item.uid)"
                            class="w-3.5 h-3.5 rounded accent-amber-500"
                        />
                        <span>{{ t('equipment.proficientToggle') }}</span>
                    </label>

                    <!-- Silvered Toggle -->
                    <label
                        v-if="calc.isWeaponLike"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 select-none"
                        :class="canEdit ? 'cursor-pointer hover:border-slate-500' : 'opacity-75 cursor-default'"
                    >
                        <input
                            type="checkbox"
                            :checked="!!item.silvered"
                            :disabled="!canEdit"
                            @change="$emit('toggleSilvered', item.uid)"
                            class="w-3.5 h-3.5 rounded accent-slate-300"
                        />
                        <span>{{ t('traits.silveredLabel') }}</span>
                    </label>

                    <!-- Style / Damage Bonus Input -->
                    <div
                        v-if="calc.isWeaponLike && canEdit"
                        class="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-slate-900 border border-slate-800 text-[11px]"
                    >
                        <span class="text-slate-400">{{ t('equipment.styleBonusLabel') }}</span>
                        <input
                            v-model.number="item.damage_bonus"
                            type="number"
                            dir="ltr"
                            min="-5"
                            max="20"
                            class="w-16 text-center bg-slate-950 border border-slate-800 rounded py-0.5 text-[11px] font-mono text-amber-300 focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <!-- Remove Button -->
                    <button
                        v-if="canEdit"
                        type="button"
                        @click="$emit('remove', item.uid)"
                        class="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                        :title="t('equipment.removeTitle')"
                    >
                        <AppIcon name="trash" icon-class="w-4 h-4" />
                    </button>
                </template>
            </div>

            <!-- Inline Weapon Buff / Coating Picker Tray (no overflow clipping) -->
            <div
                v-if="buffMenuOpen && canEdit && calc.isWeaponLike"
                class="rounded-xl bg-slate-900/90 border border-orange-400/35 p-2.5 space-y-2"
            >
                <div class="flex flex-wrap gap-1.5">
                    <button
                        v-for="preset in WEAPON_BUFF_PRESETS"
                        :key="preset.key"
                        type="button"
                        @click="applyPreset(preset)"
                        class="px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer hover:brightness-125"
                        :class="buffPillColorClass(preset.damage_type, preset.is_magical)"
                    >
                        <span>{{ isRtl ? preset.label_fa : preset.label }}</span>
                        <span v-if="preset.dice" dir="ltr" class="font-mono ms-1 inline-block opacity-90">+{{ preset.dice }}</span>
                    </button>
                    <button
                        type="button"
                        @click="customBuffOpen = !customBuffOpen"
                        class="px-2 py-1 rounded-lg border border-dashed border-amber-400/60 bg-slate-950 text-amber-300 text-[10px] font-bold transition cursor-pointer hover:bg-amber-500/15"
                    >
                        {{ t('weaponBuffs.customBtn') }}
                    </button>
                </div>

                <!-- Mini Custom Buff Form -->
                <div v-if="customBuffOpen" class="pt-2 border-t border-slate-800 space-y-2">
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        <input
                            v-model.trim="customBuff.label"
                            type="text"
                            dir="auto"
                            :placeholder="t('weaponBuffs.customLabelPlaceholder')"
                            class="fantasy-input px-2 py-1 rounded-lg text-[11px] col-span-2 sm:col-span-1"
                        />
                        <input
                            v-model.number="customBuff.attack_bonus"
                            type="number"
                            dir="ltr"
                            min="-5"
                            max="10"
                            :placeholder="t('weaponBuffs.hitBonusPlaceholder')"
                            class="fantasy-input px-2 py-1 rounded-lg text-[11px] font-mono"
                        />
                        <input
                            v-model.trim="customBuff.dice"
                            type="text"
                            dir="ltr"
                            :placeholder="t('weaponBuffs.dicePlaceholder')"
                            class="fantasy-input px-2 py-1 rounded-lg text-[11px] font-mono"
                        />
                        <select
                            v-model="customBuff.damage_type"
                            class="fantasy-input px-2 py-1 rounded-lg text-[11px]"
                        >
                            <option value="fire">{{ localizeDamageType('fire') }}</option>
                            <option value="cold">{{ localizeDamageType('cold') }}</option>
                            <option value="lightning">{{ localizeDamageType('lightning') }}</option>
                            <option value="poison">{{ localizeDamageType('poison') }}</option>
                            <option value="acid">{{ localizeDamageType('acid') }}</option>
                            <option value="radiant">{{ localizeDamageType('radiant') }}</option>
                            <option value="necrotic">{{ localizeDamageType('necrotic') }}</option>
                            <option value="thunder">{{ localizeDamageType('thunder') }}</option>
                            <option value="force">{{ localizeDamageType('force') }}</option>
                            <option value="psychic">{{ localizeDamageType('psychic') }}</option>
                        </select>
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div class="flex flex-wrap items-center gap-3 text-slate-300">
                            <label class="inline-flex items-center gap-1 cursor-pointer">
                                <input v-model="customBuff.is_magical" type="checkbox" class="rounded accent-amber-500" />
                                <span>{{ t('weaponBuffs.magicalLabel') }}</span>
                            </label>
                            <label class="inline-flex items-center gap-1 cursor-pointer">
                                <input v-model="customBuff.consume_on_hit" type="checkbox" class="rounded accent-orange-500" />
                                <span>{{ t('weaponBuffs.consumeOnHitLabel') }}</span>
                            </label>
                        </div>
                        <button
                            type="button"
                            @click="applyCustomBuff"
                            class="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] cursor-pointer"
                        >
                            {{ t('weaponBuffs.applyBtn') }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AppIcon from './AppIcon.vue';
import { useI18n } from '../composables/useI18n';
import { WEAPON_PROPERTIES } from '../data/yadollahEquipment';
import { calculateWeaponStats, formatSignedMod } from '../utils/combatCalc';
import { WEAPON_BUFF_PRESETS, createBuffObject, buffPillColorClass } from '../utils/weaponBuffs';

const {
    isRtl,
    t,
    localizeItemName,
    localizeItemDesc,
    localizeItemType,
    localizeDamageType,
    localizeProperty,
} = useI18n();

const props = defineProps({
    item: {
        type: Object,
        required: true,
    },
    stats: {
        type: Object,
        required: true,
    },
    profBonus: {
        type: Number,
        default: 2,
    },
    canEdit: {
        type: Boolean,
        default: false,
    },
    compact: {
        type: Boolean,
        default: false,
    },
    primaryActionLocked: {
        type: Boolean,
        default: false,
    },
    globalBuffs: {
        type: Array,
        default: () => [],
    },
    sheetData: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits([
    'roll',
    'adjustQty',
    'toggleEquipped',
    'toggleProficient',
    'toggleSilvered',
    'toggleTwoHanded',
    'useConsumable',
    'remove',
    'addBuff',
    'removeBuff',
    'adjustCharge',
    'rechargeItem',
]);

const buffMenuOpen = ref(false);
const customBuffOpen = ref(false);
const customBuff = reactive({
    label: '',
    attack_bonus: 0,
    dice: '1d6',
    damage_type: 'fire',
    is_magical: true,
    consume_on_hit: false,
});

const calc = computed(() =>
    calculateWeaponStats(props.item, props.stats, props.profBonus, {
        globalBuffs: props.globalBuffs,
        sheetData: props.sheetData,
    })
);

const formatBuffPill = (buff) => {
    const parts = [];
    if (buff.attack_bonus) parts.push(`${buff.attack_bonus > 0 ? '+' : ''}${buff.attack_bonus}`);
    if (buff.dice) parts.push(`+${buff.dice}`);
    if (buff.damage_type) {
        parts.push(buff.damage_type.charAt(0).toUpperCase() + buff.damage_type.slice(1));
    } else if (buff.label && parts.length === 0) {
        parts.push(buff.label);
    }
    return parts.join(' ') + (buff.consume_on_hit ? ' 1×' : '');
};

const applyPreset = (preset) => {
    emit('addBuff', {
        itemUid: props.item.uid,
        buff: createBuffObject(preset),
    });
    buffMenuOpen.value = false;
};

const applyCustomBuff = () => {
    emit('addBuff', {
        itemUid: props.item.uid,
        buff: createBuffObject({
            label: customBuff.label || 'Custom Buff',
            attack_bonus: Number(customBuff.attack_bonus) || 0,
            damage_bonus: Number(customBuff.attack_bonus) || 0,
            dice: customBuff.dice || '',
            damage_type: customBuff.dice ? customBuff.damage_type : null,
            is_magical: Boolean(customBuff.is_magical),
            consume_on_hit: Boolean(customBuff.consume_on_hit),
        }),
    });
    customBuff.label = '';
    customBuff.attack_bonus = 0;
    customBuff.dice = '1d6';
    customBuffOpen.value = false;
    buffMenuOpen.value = false;
};

const unifiedSummary = computed(() => {
    const parts = [];
    if (calc.value.isWeaponLike) parts.push(calc.value.formattedAttack);
    if (calc.value.damageFormula) parts.push(calc.value.damageFormula);
    return parts.join(' · ') || '1d20';
});

const isBonusOrReaction = computed(() => {
    const propsList = Array.isArray(props.item?.properties) ? props.item.properties : [];
    const hasTag = propsList.some((p) => /bonus|reaction/i.test(String(p)));
    const nameHasTag = /bonus|reaction/i.test(String(props.item?.name || ''));
    return hasTag || nameHasTag;
});

const isHealingConsumable = computed(
    () => String(props.item?.effect_type || '').toLowerCase() === 'healing'
);

const armorFormulaBadge = computed(() => {
    if (props.item.ac_bonus) return t('armory.acTag', { ac: props.item.ac_bonus });
    if (props.item.type === 'armor' && props.item.ac_base) {
        if (!props.item.add_dex) return `AC ${props.item.ac_base}`;
        if (props.item.dex_cap !== null && props.item.dex_cap !== undefined) {
            return `AC ${props.item.ac_base} + DEX (max ${props.item.dex_cap})`;
        }
        return `AC ${props.item.ac_base} + DEX`;
    }
    return '';
});

const lowStrWarning = computed(() =>
    Boolean(
        props.item?.str_min &&
            (Number(props.stats?.str) || 10) < Number(props.item.str_min)
    )
);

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

const sourceLabel = computed(() => {
    if (props.item.source === 'homebrew') return t('equipment.sourceHomebrew');
    if (props.item.source === 'custom') return t('equipment.sourceCustom');
    return t('equipment.sourceSrd');
});

const sourceBadgeClass = computed(() => {
    if (props.item.source === 'homebrew') {
        return 'bg-amber-500/10 border-amber-500/30 text-amber-300';
    }
    if (props.item.source === 'custom') {
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300';
    }
    return 'bg-slate-900 border-slate-800 text-slate-400';
});
</script>
