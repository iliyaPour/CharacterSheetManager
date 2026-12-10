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

export const calculateWeaponStats = (item, stats = {}, profBonus = 2) => {
    const attackStat = item?.attack_stat || 'none';
    const strMod = getAbilityMod(stats.str);
    const dexMod = getAbilityMod(stats.dex);
    const intMod = getAbilityMod(stats.int);
    const wisMod = getAbilityMod(stats.wis);
    const chaMod = getAbilityMod(stats.cha);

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

    const magicBonus = Number(item?.magic_bonus) || 0;
    const isWeaponLike = item?.type === 'weapon' || (attackStat && attackStat !== 'none');
    const isProficient = item?.proficient !== false;
    const profAdd = isProficient ? Number(profBonus) || 2 : 0;

    const attackBonus = isWeaponLike ? abilityMod + profAdd + magicBonus : null;
    const formattedAttack = attackBonus !== null ? formatSignedMod(attackBonus) : null;

    const damageBonus = isWeaponLike ? abilityMod + magicBonus : 0;
    const parsedDice = parseDiceExpression(item?.damage_dice || '');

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
    } else if (item?.damage_dice) {
        baseDice = String(item.damage_dice).trim();
        damageFormula = baseDice;
    }

    return {
        isWeaponLike,
        usedStat,
        abilityMod,
        magicBonus,
        attackBonus,
        formattedAttack,
        damageBonus,
        totalFlatBonus,
        baseDice,
        damageFormula,
        parsedDice,
    };
};
