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

export const randomDie = (sides) => Math.floor(Math.random() * sides) + 1;

export const buildRollTitle = (entry, helpers) => {
    if (!entry) return '';
    const { t, abilityLabel, skillLabel, localizeItemName, localizeDamageType } = helpers;

    if (entry.kind === 'ability') {
        return t('dice.checkTitle', { label: abilityLabel(entry.key) });
    }
    if (entry.kind === 'skill') {
        return t('dice.checkTitle', { label: skillLabel(entry.key) });
    }
    if (entry.kind === 'initiative') {
        return t('dice.initiativeTitle');
    }
    if (entry.kind === 'weapon_attack') {
        return `${localizeItemName(entry.item)} — ${t('dice.attackSuffix')}`;
    }
    if (entry.kind === 'weapon_damage') {
        const dmgLabel = entry.damageType ? ` (${localizeDamageType(entry.damageType)})` : '';
        return `${localizeItemName(entry.item)} — ${t('dice.damageSuffix')}${dmgLabel}`;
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

    if (entry.kind === 'weapon_damage') {
        return `${entry.rolls.length}d${entry.sides} [${entry.rolls.join(', ')}]${modPart}`;
    }

    if (Array.isArray(entry.rolls) && entry.rolls.length > 1) {
        return `2d${entry.sides} [${entry.rolls.join(', ')}]${modPart}`;
    }

    return `1d${entry.sides} (${entry.natural})${modPart}`;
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
