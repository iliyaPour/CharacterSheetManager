import { ref } from 'vue';
import api from '../api';

const PRIVATE_ROLL_STORAGE_KEY = 'dnd_private_roll';

const readInitialPrivateRoll = () => {
    try {
        return localStorage.getItem(PRIVATE_ROLL_STORAGE_KEY) === 'true';
    } catch (_) {
        return false;
    }
};

export const isPrivateRoll = ref(readInitialPrivateRoll());

export const setPrivateRoll = (nextValue) => {
    isPrivateRoll.value = Boolean(nextValue);
    try {
        localStorage.setItem(PRIVATE_ROLL_STORAGE_KEY, String(isPrivateRoll.value));
    } catch (_) {
        // Ignore storage restrictions
    }
};

export const MULTI_DIE_ROLL_KINDS = [
    'weapon_damage',
    'custom_damage',
    'spell_damage',
    'spell_heal',
    'consumable_heal',
    'consumable_effect',
    'hit_die',
    'class_resource',
    'level_up_hp',
];

export const isMultiDieRollKind = (kind) => MULTI_DIE_ROLL_KINDS.includes(kind);

export const randomDie = (sides) => Math.floor(Math.random() * sides) + 1;

export const rollDiceExpression = (expr, { isCrit = false } = {}) => {
    const match = String(expr || '')
        .trim()
        .match(/^(\d+)d(\d+)(?:\s*([+-])\s*(\d+))?$/i);
    if (!match) return null;

    const baseCount = Math.max(1, Math.min(30, parseInt(match[1], 10) || 1));
    const count = isCrit ? baseCount * 2 : baseCount;
    const sides = Math.max(2, Math.min(100, parseInt(match[2], 10) || 6));
    const sign = match[3] === '-' ? -1 : 1;
    const flat = match[4] ? sign * parseInt(match[4], 10) : 0;

    const rolls = Array.from({ length: count }, () => randomDie(sides));
    const sum = rolls.reduce((acc, v) => acc + v, 0);
    const total = Math.max(0, sum + flat);
    const modStr = flat === 0 ? '' : flat > 0 ? ` + ${flat}` : ` - ${Math.abs(flat)}`;

    return {
        total,
        rolls,
        sides,
        bonus: flat,
        formula: `${count}d${sides} [${rolls.join(', ')}]${modStr}`,
    };
};

export const buildRollTitle = (entry, helpers) => {
    if (!entry) return '';
    const { t, abilityLabel, skillLabel, localizeItemName, localizeDamageType } = helpers;

    if (entry.kind === 'ability') {
        return t('dice.checkTitle', { label: abilityLabel(entry.key) });
    }
    if (entry.kind === 'saving_throw') {
        return t('dice.saveThrowTitle', { label: abilityLabel(entry.key) });
    }
    if (entry.kind === 'skill') {
        return t('dice.checkTitle', { label: skillLabel(entry.key) });
    }
    if (entry.kind === 'custom_attack') {
        return `${entry.label} — ${t('dice.attackSuffix')}`;
    }
    if (entry.kind === 'custom_damage') {
        const dmgLabel = entry.damageType ? ` (${localizeDamageType(entry.damageType)})` : '';
        return `${entry.label} — ${t('dice.damageSuffix')}${dmgLabel}`;
    }
    if (entry.kind === 'initiative') {
        return t('dice.initiativeTitle');
    }
    if (entry.kind === 'spell_cast_attack') {
        return t('spells.spellAttackTitle');
    }
    if (entry.kind === 'death_save') {
        return t('deathSaves.rollTitle');
    }
    if (entry.kind === 'hit_die') {
        return t('rest.hitDieRollTitle', { die: `d${entry.sides}` });
    }
    if (entry.kind === 'class_resource') {
        return entry.label || t('classSystem.resourceRollTitle');
    }
    if (entry.kind === 'level_up_hp') {
        return t('classSystem.levelUpHpRollTitle', { die: `d${entry.sides}` });
    }
    if (entry.kind === 'weapon_attack') {
        return `${localizeItemName(entry.item)} — ${t('dice.attackSuffix')}`;
    }
    if (entry.kind === 'weapon_damage') {
        const dmgLabel = entry.damageType ? ` (${localizeDamageType(entry.damageType)})` : '';
        return `${localizeItemName(entry.item)} — ${t('dice.damageSuffix')}${dmgLabel}`;
    }
    if (entry.kind === 'spell_attack') {
        return `${localizeItemName(entry.spell)} — ${t('dice.attackSuffix')}`;
    }
    if (entry.kind === 'spell_heal' || entry.kind === 'consumable_heal') {
        const targetItem = entry.spell || entry.item;
        return `${localizeItemName(targetItem)} — ${t('spells.healSuffix')}`;
    }
    if (entry.kind === 'consumable_effect') {
        const dmgLabel = entry.damageType ? ` (${localizeDamageType(entry.damageType)})` : '';
        return `${localizeItemName(entry.item)} — ${t('equipment.useEffectSuffix')}${dmgLabel}`;
    }
    if (entry.kind === 'spell_damage') {
        const dmgLabel = entry.damageType ? ` (${localizeDamageType(entry.damageType)})` : '';
        return `${localizeItemName(entry.spell)} — ${t('dice.damageSuffix')}${dmgLabel}`;
    }
    if (entry.kind === 'die') {
        return t('dice.quickDieTitle', { sides: entry.sides });
    }
    return entry.label || '';
};

export const buildRollFormula = (entry) => {
    if (!entry) return '';

    const modifier = Number(entry.modifier) || 0;
    const modPart =
        modifier === 0
            ? ''
            : modifier > 0
              ? ` + ${modifier}`
              : ` - ${Math.abs(modifier)}`;

    if (isMultiDieRollKind(entry.kind)) {
        return `${entry.rolls.length}d${entry.sides} [${entry.rolls.join(', ')}]${modPart}`;
    }

    if (Array.isArray(entry.rolls) && entry.rolls.length > 1) {
        const base = `2d${entry.sides} [${entry.rolls.join(', ')}]${modPart}`;
        return entry.pairedDamage
            ? `${base} | ${entry.pairedDamage.formula} = ${entry.pairedDamage.total}`
            : base;
    }

    const base = `1d${entry.sides} (${entry.natural})${modPart}`;
    return entry.pairedDamage
        ? `${base} | ${entry.pairedDamage.formula} = ${entry.pairedDamage.total}`
        : base;
};

export const createRollEntry = (id, meta, sides, modifier = 0, rollMode = 'normal') => {
    const useAdvantage = sides === 20 && rollMode !== 'normal';
    const rolls = useAdvantage ? [randomDie(sides), randomDie(sides)] : [randomDie(sides)];

    let chosenIndex = 0;
    if (useAdvantage) {
        if (rollMode === 'adv') {
            chosenIndex = rolls[1] > rolls[0] ? 1 : 0;
        } else {
            chosenIndex = rolls[1] < rolls[0] ? 1 : 0;
        }
    }

    const natural = rolls[chosenIndex];
    const total = natural + modifier;

    return {
        id,
        kind: meta.kind,
        key: meta.key || '',
        label: meta.label || '',
        item: meta.item || null,
        spell: meta.spell || null,
        damageType: meta.damageType || '',
        sides,
        mode: rollMode,
        rolls,
        chosenIndex,
        natural,
        modifier,
        total,
        isCrit: sides === 20 && natural === 20,
        isFumble: sides === 20 && natural === 1,
    };
};

export const broadcastCampaignRoll = async (
    campaignId,
    entry,
    helpers,
    { characterName = '', isPrivate = isPrivateRoll.value } = {}
) => {
    if (!campaignId || !entry) return null;

    try {
        const { data } = await api.post(`/campaigns/${campaignId}/rolls`, {
            character_name: characterName || null,
            roll_label: buildRollTitle(entry, helpers),
            formula: buildRollFormula(entry),
            total: entry.total,
            is_crit: !!entry.isCrit,
            is_fumble: !!entry.isFumble,
            is_private: !!isPrivate,
        });
        return data;
    } catch (_) {
        // Fail silently so rolling never feels sluggish when offline
        return null;
    }
};
