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

export const calculateWeaponStats = (item, stats = {}, profBonus = 2) => {
    const attackStat = item?.attack_stat || 'none';
    const strMod = getAbilityMod(stats.str);
    const dexMod = getAbilityMod(stats.dex);
    const intMod = getAbilityMod(stats.int);
    const wisMod = getAbilityMod(stats.wis);
    const chaMod = getAbilityMod(stats.cha);

    const magicBonus = Number(item?.magic_bonus) || 0;
    const styleDamageBonus = Number(item?.damage_bonus) || 0;
    const twoHanded = Boolean(item?.two_handed);
    const isProficient = item?.proficient !== false;
    const isYadollahWeapon =
        (item?.type === 'weapon' || item?.type === undefined) &&
        (item?.is_ranged !== undefined || item?.versatile_dice !== undefined);

    if (isYadollahWeapon && attackStat !== 'spell') {
        const yRoll = calculateWeaponRoll(item, {
            stats,
            proficiencyBonus: Number(profBonus) || 2,
            proficient: isProficient,
            twoHanded,
            magicBonus,
            damageBonus: styleDamageBonus,
        });

        const usedStat = yRoll.abilityUsed.toLowerCase();
        const abilityMod = usedStat === 'dex' ? dexMod : strMod;
        const parsedDice = parseDiceExpression(yRoll.damageDice || '');
        const totalFlatBonus = parsedDice
            ? parsedDice.flatBonus + yRoll.damageBonus
            : yRoll.damageBonus;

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
            attackBonus: yRoll.attackBonus,
            formattedAttack: formatSignedMod(yRoll.attackBonus),
            damageBonus: yRoll.damageBonus,
            totalFlatBonus,
            baseDice,
            damageFormula,
            parsedDice,
        };
    }

    let abilityMod = 0;
    let usedStat = attackStat;

    if (attackStat === 'finesse') {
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
    } else if (attackStat === 'spell') {
        abilityMod = Math.max(intMod, wisMod, chaMod);
    }

    const isWeaponLike = item?.type === 'weapon' || (attackStat && attackStat !== 'none');
    const profAdd = isProficient ? Number(profBonus) || 2 : 0;

    const attackBonus = isWeaponLike ? abilityMod + profAdd + magicBonus : null;
    const formattedAttack = attackBonus !== null ? formatSignedMod(attackBonus) : null;

    const damageBonus = isWeaponLike ? abilityMod + magicBonus + styleDamageBonus : 0;
    const effectiveDiceStr =
        twoHanded && item?.versatile_dice ? item.versatile_dice : item?.damage_dice || '';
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
        attackBonus,
        formattedAttack,
        damageBonus,
        totalFlatBonus,
        baseDice,
        damageFormula,
        parsedDice,
    };
};
