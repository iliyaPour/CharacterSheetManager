export const ITEM_TYPES = ['weapon', 'armor', 'consumable', 'wondrous'];

export const ATTACK_STATS = ['str', 'dex', 'finesse', 'spell', 'none'];

export const DAMAGE_TYPES = [
    'slashing',
    'piercing',
    'bludgeoning',
    'fire',
    'radiant',
    'necrotic',
    'force',
    'lightning',
    'cold',
    'poison',
    'psychic',
    'thunder',
    'acid',
    'healing',
];

export const COMMON_PROPERTIES = [
    'finesse',
    'light',
    'heavy',
    'versatile',
    'two-handed',
    'thrown',
    'ammunition',
    'loading',
    'reach',
    'magic',
];

export const getAbilityMod = (score) => Math.floor(((Number(score) || 10) - 10) / 2);

export const formatSignedMod = (mod) => (mod >= 0 ? `+${mod}` : `${mod}`);

export const QUICK_DICE_CHIPS = ['1d4', '1d6', '1d8', '1d10', '1d12', '2d6'];

export const SAVE_ABILITIES = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];

export const ACTION_DICE_REGEX = /^\s*(\d+\s*d\s*\d+|\d+)(\s*[+-]\s*\d+)?\s*$/i;

export const isValidDamageDice = (expr) => {
    const trimmed = String(expr ?? '').trim();
    if (!trimmed) return true;
    return ACTION_DICE_REGEX.test(trimmed);
};

export const inferActionRollType = (action = {}) => {
    const explicit = action?.roll_type;
    if (['attack', 'save', 'damage', 'heal', 'utility'].includes(explicit)) {
        return explicit;
    }
    if (action?.save_dc !== null && action?.save_dc !== undefined && action?.save_dc !== '') {
        return 'save';
    }
    if (String(action?.damage_type || '').toLowerCase() === 'healing') {
        return 'heal';
    }
    if (action?.hit_bonus !== null && action?.hit_bonus !== undefined && action?.hit_bonus !== '') {
        return 'attack';
    }
    if (String(action?.damage_dice || '').trim() !== '') {
        return 'damage';
    }
    return 'utility';
};

export const normalizeMonsterAction = (raw = {}) => {
    const type = ['action', 'bonus', 'reaction'].includes(raw.type || raw.action_type)
        ? raw.type || raw.action_type
        : 'action';
    const rollType = inferActionRollType(raw);
    const hitRaw = raw.hit_bonus !== undefined ? raw.hit_bonus : raw.attack_bonus;
    const hasHit = hitRaw !== null && hitRaw !== undefined && hitRaw !== '';
    const damageDice = String(raw.damage_dice || '').trim() || null;
    const damageType =
        rollType === 'heal'
            ? 'healing'
            : String(raw.damage_type || '').trim().toLowerCase() || null;
    const saveAbility = String(raw.save_ability || 'DEX').trim().toUpperCase() || 'DEX';
    const saveDcRaw = raw.save_dc;
    const saveDc =
        saveDcRaw !== null && saveDcRaw !== undefined && saveDcRaw !== ''
            ? Math.max(1, Math.min(35, Number(saveDcRaw) || 12))
            : 12;

    return {
        name: String(raw.name || '').trim(),
        name_fa: String(raw.name_fa || '').trim() || null,
        type,
        roll_type: rollType,
        hit_bonus: rollType === 'attack' ? (hasHit ? Number(hitRaw) : 0) : null,
        damage_dice: rollType === 'utility' ? null : damageDice,
        damage_type: rollType === 'utility' ? null : damageType,
        save_ability: rollType === 'save' ? saveAbility : null,
        save_dc: rollType === 'save' ? saveDc : null,
        save_half_on_success: rollType === 'save' ? Boolean(raw.save_half_on_success) : false,
        description: String(raw.description || '').trim() || null,
    };
};

export const deepCloneActions = (actions = []) =>
    Array.isArray(actions) ? actions.map((a) => normalizeMonsterAction(a)) : [];

export const parseDiceExpression = (expr) => {
    if (!expr || typeof expr !== 'string') return null;
    const match = expr.trim().match(/^(\d+)d(\d+)(?:\s*([+-])\s*(\d+))?$/i);
    if (!match) return null;

    const count = Math.max(1, parseInt(match[1], 10));
    const sides = Math.max(2, parseInt(match[2], 10));
    let flatBonus = 0;

    if (match[3] && match[4]) {
        const num = parseInt(match[4], 10);
        flatBonus = match[3] === '-' ? -num : num;
    }

    return { count, sides, flatBonus };
};

import { calculateWeaponRoll } from '../data/yadollahEquipment.js';
import { getEffectiveBuffsForWeapon } from './weaponBuffs.js';
import { normalizeClassEntries } from './classUtils.js';

export const getBarbarianRageDamageBonus = (sheetData = null, fallbackClass = '', fallbackLevel = 1) => {
    if (!sheetData?.rage_active) return 0;
    const entries = normalizeClassEntries(sheetData?.classes, fallbackClass, fallbackLevel);
    const barb = entries.find((e) => String(e.classId || '').toLowerCase() === 'barbarian');
    if (!barb) return 0;
    const lvl = Math.max(1, Math.min(20, Number(barb.level) || 1));
    if (lvl >= 16) return 4;
    if (lvl >= 9) return 3;
    return 2;
};

const isMeleeWeaponItem = (item) => {
    if (item?.is_ranged === true) return false;
    const cat = String(item?.category || item?.weapon_category || '').toLowerCase();
    if (cat.includes('ranged')) return false;
    return true;
};

export const calculateWeaponStats = (item, stats = {}, profBonus = 2, options = null) => {
    const attackStat = item?.attack_stat || 'none';
    const strMod = getAbilityMod(stats.str);
    const dexMod = getAbilityMod(stats.dex);
    const intMod = getAbilityMod(stats.int);
    const wisMod = getAbilityMod(stats.wis);
    const chaMod = getAbilityMod(stats.cha);

    const sheetData = options?.sheetData || null;
    const activeBuffs = getEffectiveBuffsForWeapon(item, sheetData, options?.globalBuffs || null);

    let buffAttackBonus = 0;
    let buffDamageBonus = 0;
    let buffGrantsMagic = false;
    let buffUseSpellMod = false;
    let buffOverrideDice = null;
    const extraDamageComponents = [];

    for (const b of activeBuffs) {
        if (!b) continue;
        buffAttackBonus += Number(b.attack_bonus) || 0;
        buffDamageBonus += Number(b.damage_bonus) || 0;
        if (b.is_magical) buffGrantsMagic = true;
        if (b.use_spell_mod) buffUseSpellMod = true;
        if (b.override_dice) buffOverrideDice = String(b.override_dice);
        if (b.dice) {
            extraDamageComponents.push({
                id: b.id,
                label: b.label || 'Buff',
                label_fa: b.label_fa || null,
                dice: String(b.dice).trim(),
                bonus: 0,
                damage_type: b.damage_type || item?.damage_type || null,
                is_magical: Boolean(b.is_magical),
                consume_on_hit: Boolean(b.consume_on_hit),
                source_spell_id: b.source_spell_id || null,
                is_passive: Boolean(b.is_passive),
            });
        }
    }

    const baseMagicBonus = Number(item?.magic_bonus) || 0;
    const magicBonus = baseMagicBonus + buffAttackBonus;
    const styleDamageBonus = (Number(item?.damage_bonus) || 0) + (buffDamageBonus - buffAttackBonus);
    const twoHanded = Boolean(item?.two_handed);
    const isProficient = item?.proficient !== false;
    const isMagical =
        baseMagicBonus > 0 ||
        Boolean(item?.is_magical) ||
        (Array.isArray(item?.properties) && item.properties.some((p) => String(p).toLowerCase() === 'magic')) ||
        buffGrantsMagic;
    const isYadollahWeapon =
        (item?.type === 'weapon' || item?.type === undefined) &&
        (item?.is_ranged !== undefined || item?.versatile_dice !== undefined);

    const effectiveItem = buffOverrideDice ? { ...item, damage_dice: buffOverrideDice } : item;

    if (isYadollahWeapon && attackStat !== 'spell' && !buffUseSpellMod) {
        const yRoll = calculateWeaponRoll(effectiveItem, {
            stats,
            proficiencyBonus: Number(profBonus) || 2,
            proficient: isProficient,
            twoHanded,
            magicBonus,
            damageBonus: styleDamageBonus,
        });

        const usedStat = yRoll.abilityUsed.toLowerCase();
        const abilityMod = usedStat === 'dex' ? dexMod : strMod;
        const rageDamageBonus =
            usedStat === 'str' && isMeleeWeaponItem(item)
                ? getBarbarianRageDamageBonus(sheetData)
                : 0;
        const effectiveDamageBonus = yRoll.damageBonus + rageDamageBonus;
        const parsedDice = parseDiceExpression(yRoll.damageDice || '');
        const totalFlatBonus = parsedDice
            ? parsedDice.flatBonus + effectiveDamageBonus
            : effectiveDamageBonus;

        let baseDice = '';
        let damageFormula = '';
        if (parsedDice) {
            baseDice = `${parsedDice.count}d${parsedDice.sides}`;
            if (totalFlatBonus > 0) damageFormula = `${baseDice} + ${totalFlatBonus}`;
            else if (totalFlatBonus < 0) damageFormula = `${baseDice} - ${Math.abs(totalFlatBonus)}`;
            else damageFormula = baseDice;
        } else if (yRoll.damageDice) {
            baseDice = String(yRoll.damageDice).trim();
            damageFormula = yRoll.damageFormula || baseDice;
        }

        return {
            isWeaponLike: true,
            usedStat,
            abilityMod,
            magicBonus,
            styleDamageBonus,
            rageDamageBonus,
            attackBonus: yRoll.attackBonus,
            formattedAttack: formatSignedMod(yRoll.attackBonus),
            damageBonus: effectiveDamageBonus,
            totalFlatBonus,
            baseDice,
            damageFormula,
            parsedDice,
            isMagical,
            activeBuffs,
            extra_damage_components: extraDamageComponents,
        };
    }

    let abilityMod = 0;
    let usedStat = attackStat;

    if (buffUseSpellMod || attackStat === 'spell') {
        const castAb = sheetData?.spellbook?.casting_ability || '';
        if (castAb === 'int') {
            abilityMod = intMod;
            usedStat = 'int';
        } else if (castAb === 'wis') {
            abilityMod = wisMod;
            usedStat = 'wis';
        } else if (castAb === 'cha') {
            abilityMod = chaMod;
            usedStat = 'cha';
        } else {
            abilityMod = Math.max(intMod, wisMod, chaMod);
            usedStat = 'spell';
        }
    } else if (attackStat === 'finesse') {
        if (dexMod >= strMod) {
            abilityMod = dexMod;
            usedStat = 'dex';
        } else {
            abilityMod = strMod;
            usedStat = 'str';
        }
    } else if (attackStat === 'dex') {
        abilityMod = dexMod;
    } else if (attackStat === 'str') {
        abilityMod = strMod;
    }

    const isWeaponLike = item?.type === 'weapon' || (attackStat && attackStat !== 'none');
    const profAdd = isProficient ? Number(profBonus) || 2 : 0;

    const attackBonus = isWeaponLike ? abilityMod + profAdd + magicBonus : null;
    const formattedAttack = attackBonus !== null ? formatSignedMod(attackBonus) : null;

    const rageDamageBonus =
        isWeaponLike && usedStat === 'str' && isMeleeWeaponItem(item)
            ? getBarbarianRageDamageBonus(sheetData)
            : 0;
    const damageBonus = isWeaponLike ? abilityMod + magicBonus + styleDamageBonus + rageDamageBonus : 0;
    const effectiveDiceStr =
        buffOverrideDice ||
        (twoHanded && item?.versatile_dice ? item.versatile_dice : item?.damage_dice || '');
    const parsedDice = parseDiceExpression(effectiveDiceStr);

    let baseDice = '';
    let totalFlatBonus = damageBonus;
    let damageFormula = '';

    if (parsedDice) {
        baseDice = `${parsedDice.count}d${parsedDice.sides}`;
        totalFlatBonus = parsedDice.flatBonus + damageBonus;
        if (totalFlatBonus > 0) {
            damageFormula = `${baseDice} + ${totalFlatBonus}`;
        } else if (totalFlatBonus < 0) {
            damageFormula = `${baseDice} - ${Math.abs(totalFlatBonus)}`;
        } else {
            damageFormula = baseDice;
        }
    } else if (effectiveDiceStr) {
        baseDice = String(effectiveDiceStr).trim();
        damageFormula = baseDice;
    }

    return {
        isWeaponLike,
        usedStat,
        abilityMod,
        magicBonus,
        styleDamageBonus,
        rageDamageBonus,
        attackBonus,
        formattedAttack,
        damageBonus,
        totalFlatBonus,
        baseDice,
        damageFormula,
        parsedDice,
        isMagical,
        activeBuffs,
        extra_damage_components: extraDamageComponents,
    };
};
