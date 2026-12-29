import {
    inferHitDieSides,
    normalizeSpellbook,
    inferDefaultCastingAbilityFromClasses,
} from './spellCalc.js';
import { normalizeClassEntries } from './classUtils.js';
import { normalizeItemCharges } from './itemCharges.js';

export const ABILITY_KEYS = [
    { key: 'str', short: 'STR' },
    { key: 'dex', short: 'DEX' },
    { key: 'con', short: 'CON' },
    { key: 'int', short: 'INT' },
    { key: 'wis', short: 'WIS' },
    { key: 'cha', short: 'CHA' },
];

export const SKILL_LIST = [
    { key: 'acrobatics', stat: 'dex' },
    { key: 'animal_handling', stat: 'wis' },
    { key: 'arcana', stat: 'int' },
    { key: 'athletics', stat: 'str' },
    { key: 'deception', stat: 'cha' },
    { key: 'history', stat: 'int' },
    { key: 'insight', stat: 'wis' },
    { key: 'intimidation', stat: 'cha' },
    { key: 'investigation', stat: 'int' },
    { key: 'medicine', stat: 'wis' },
    { key: 'nature', stat: 'int' },
    { key: 'perception', stat: 'wis' },
    { key: 'performance', stat: 'cha' },
    { key: 'persuasion', stat: 'cha' },
    { key: 'religion', stat: 'int' },
    { key: 'sleight_of_hand', stat: 'dex' },
    { key: 'stealth', stat: 'dex' },
    { key: 'survival', stat: 'wis' },
];

export const STANDARD_BACKGROUNDS = [
    'Acolyte',
    'Charlatan',
    'Criminal',
    'Entertainer',
    'Folk Hero',
    'Guild Artisan',
    'Hermit',
    'Noble',
    'Outlander',
    'Sage',
    'Sailor',
    'Soldier',
    'Urchin',
];

export const STANDARD_ALIGNMENTS = [
    'Lawful Good',
    'Neutral Good',
    'Chaotic Good',
    'Lawful Neutral',
    'Neutral',
    'Chaotic Neutral',
    'Lawful Evil',
    'Neutral Evil',
    'Chaotic Evil',
];

export const CONDITION_KEYS = [
    'blinded',
    'charmed',
    'deafened',
    'exhaustion',
    'frightened',
    'grappled',
    'incapacitated',
    'invisible',
    'paralyzed',
    'petrified',
    'poisoned',
    'prone',
    'restrained',
    'stunned',
    'unconscious',
];

export const CURRENCY_KEYS = ['cp', 'sp', 'ep', 'gp', 'pp'];

export const getAbilityModifier = (score) =>
    Math.floor(((Number(score) || 10) - 10) / 2);

export const formatSignedModifier = (mod) => {
    const num = Number(mod) || 0;
    return num >= 0 ? `+${num}` : `${num}`;
};

export const getProficiencyBonus = (level) => {
    const clamped = Math.max(1, Math.min(20, Number(level) || 1));
    return Math.ceil(clamped / 4) + 1;
};

export const getSavingThrowTotal = (stats, savingThrows, abilityKey, pb) => {
    const base = getAbilityModifier(stats?.[abilityKey]);
    const entry = savingThrows?.[abilityKey];
    const prof = entry && typeof entry === 'object' ? Boolean(entry.proficient) : Boolean(entry);
    const bonus = entry && typeof entry === 'object' ? Number(entry.bonus) || 0 : 0;
    return base + (prof ? pb : 0) + bonus;
};

export const getSkillTotal = (stats, skills, skillKey, statKey, pb) => {
    const base = getAbilityModifier(stats?.[statKey]);
    const entry = skills?.[skillKey];
    let prof = false;
    let expertise = false;
    let bonus = 0;

    if (entry && typeof entry === 'object') {
        prof = Boolean(entry.proficient);
        expertise = Boolean(entry.expertise);
        bonus = Number(entry.bonus) || 0;
    } else {
        prof = Boolean(entry);
    }

    const profAdd = expertise ? pb * 2 : prof ? pb : 0;
    return base + profAdd + bonus;
};

export const getPassivePerception = (stats, skills, pb, passiveBonus = 0) => {
    const perTotal = getSkillTotal(stats, skills, 'perception', 'wis', pb);
    return 10 + perTotal + (Number(passiveBonus) || 0);
};

export const getInitiativeTotal = (stats, initiativeBonus = 0) =>
    getAbilityModifier(stats?.dex) + (Number(initiativeBonus) || 0);

export const getCarryingCapacity = (stats) =>
    Math.max(0, Number(stats?.str) || 10) * 15;

export const getDefaultHitDiceTotal = (level, className = '') => {
    const clamped = Math.max(1, Math.min(20, Number(level) || 1));
    const sides = inferHitDieSides(className);
    return `${clamped}d${sides}`;
};

const clampInt = (val, min, max, fallback = 0) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(min, Math.min(max, Math.trunc(num)));
};

const defaultSavingThrows = () => {
    const out = {};
    for (const { key } of ABILITY_KEYS) {
        out[key] = { proficient: false, bonus: 0 };
    }
    return out;
};

const defaultSkills = () => {
    const out = {};
    for (const { key } of SKILL_LIST) {
        out[key] = { proficient: false, expertise: false, bonus: 0 };
    }
    return out;
};

export const createDefaultSheetData = (className = '', level = 1, ownerName = '') => {
    const normalizedClasses = normalizeClassEntries(null, className, level);
    return {
        player_name: ownerName || '',
        classes: normalizedClasses,
        class_resources_used: {},
        rage_active: false,
        feats: [],
        custom_features: [],
        selected_maneuvers: [],
        selected_disciplines: [],
        selected_metamagic: [],
        level_up_highlights: null,
        infusions: [],
        invocations: [],
        pact_boon: null,
        background: '',
    alignment: '',
    xp: 0,
    inspiration: false,
    stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    saving_throws: defaultSavingThrows(),
    skills: defaultSkills(),
    other_proficiencies_languages: '',
    passive_perception_bonus: 0,
    ac: 10,
    auto_ac: false,
    unarmored_mode: 'standard',
    ac_misc_bonus: 0,
    active_cover: 'none',
    concentration_spell: null,
    count_coin_weight: false,
    initiative_bonus: 0,
    speed: 30,
    hp: { max: 10, current: 10, temp: 0 },
    hit_dice: {
        total: getDefaultHitDiceTotal(level, className),
        spent: 0,
    },
    death_saves: { successes: 0, failures: 0 },
    conditions: [],
    exhaustion_level: 0,
    attacks: [],
    attacks_notes: '',
    currency: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 },
    equipment_items: [],
    active_weapon_buffs: [],
    equipment_notes: '',
    inventory: '',
    personality_traits: '',
    ideals: '',
    bonds: '',
    flaws: '',
    features_traits: '',
    notes: '',
    appearance: {
        age: '',
        height: '',
        weight: '',
        eyes: '',
        skin: '',
        hair: '',
        description: '',
    },
    allies_organizations: {
        name: '',
        symbol_notes: '',
        details: '',
    },
    backstory: '',
    additional_features_traits: '',
    treasure: '',
    spellbook: {
        ...normalizeSpellbook(null, className),
        spellcasting_class: className || '',
    },
    spells: '',
    };
};

export const normalizeSheetData = (
    incomingRaw,
    { className = '', level = 1, ownerName = '' } = {}
) => {
    const incoming = incomingRaw && typeof incomingRaw === 'object' ? incomingRaw : {};
    const defaults = createDefaultSheetData(className, level, ownerName);

    const savingThrows = defaultSavingThrows();
    const rawSaves = incoming.saving_throws && typeof incoming.saving_throws === 'object'
        ? incoming.saving_throws
        : {};
    for (const { key } of ABILITY_KEYS) {
        const entry = rawSaves[key];
        if (entry && typeof entry === 'object') {
            savingThrows[key] = {
                proficient: Boolean(entry.proficient),
                bonus: Number(entry.bonus) || 0,
            };
        } else if (typeof entry === 'boolean') {
            savingThrows[key] = { proficient: entry, bonus: 0 };
        }
    }

    const skills = defaultSkills();
    const rawSkills = incoming.skills && typeof incoming.skills === 'object' ? incoming.skills : {};
    for (const { key } of SKILL_LIST) {
        const entry = rawSkills[key];
        if (entry && typeof entry === 'object') {
            const expertise = Boolean(entry.expertise);
            skills[key] = {
                proficient: expertise ? true : Boolean(entry.proficient),
                expertise,
                bonus: Number(entry.bonus) || 0,
            };
        } else if (typeof entry === 'boolean') {
            skills[key] = {
                proficient: entry,
                expertise: false,
                bonus: 0,
            };
        }
    }

    const rawHp = incoming.hp && typeof incoming.hp === 'object' ? incoming.hp : {};
    const hpMax = Math.max(1, Number(rawHp.max ?? defaults.hp.max) || 10);
    const hpCurrent = Math.max(0, Number(rawHp.current ?? hpMax) || 0);
    const hpTemp = Math.max(0, Number(rawHp.temp ?? 0) || 0);

    const rawHitDice = incoming.hit_dice && typeof incoming.hit_dice === 'object' ? incoming.hit_dice : {};
    const hitDiceTotal =
        typeof rawHitDice.total === 'string' && rawHitDice.total.trim() !== ''
            ? rawHitDice.total.trim()
            : defaults.hit_dice.total;

    const rawDeath = incoming.death_saves && typeof incoming.death_saves === 'object'
        ? incoming.death_saves
        : {};

    const conditions = Array.isArray(incoming.conditions)
        ? [...new Set(incoming.conditions.filter((c) => CONDITION_KEYS.includes(c)))]
        : [];

    // Migrate legacy string `attacks` into `attacks_notes` cleanly
    const legacyAttacksText = typeof incoming.attacks === 'string' ? incoming.attacks : '';
    const attacksArray = Array.isArray(incoming.attacks)
        ? incoming.attacks.map((atk, idx) => ({
              uid: atk?.uid || `atk-loaded-${idx}-${Date.now()}`,
              name: String(atk?.name || ''),
              atk_bonus: atk?.atk_bonus ?? '',
              damage: String(atk?.damage || ''),
              damage_type: String(atk?.damage_type || ''),
          }))
        : [];

    const rawCurrency = incoming.currency && typeof incoming.currency === 'object' ? incoming.currency : null;
    const legacyGold = incoming.gold !== undefined && incoming.gold !== null ? Number(incoming.gold) || 0 : 0;
    const currency = {
        cp: Math.max(0, Number(rawCurrency?.cp ?? 0) || 0),
        sp: Math.max(0, Number(rawCurrency?.sp ?? 0) || 0),
        ep: Math.max(0, Number(rawCurrency?.ep ?? 0) || 0),
        gp: Math.max(0, Number(rawCurrency ? rawCurrency.gp : legacyGold) || 0),
        pp: Math.max(0, Number(rawCurrency?.pp ?? 0) || 0),
    };

    const rawAppearance = incoming.appearance && typeof incoming.appearance === 'object'
        ? incoming.appearance
        : {};
    const rawAllies = incoming.allies_organizations && typeof incoming.allies_organizations === 'object'
        ? incoming.allies_organizations
        : {};

    const equipmentNotes =
        typeof incoming.equipment_notes === 'string'
            ? incoming.equipment_notes
            : typeof incoming.inventory === 'string'
              ? incoming.inventory
              : '';

    const featuresTraits =
        typeof incoming.features_traits === 'string'
            ? incoming.features_traits
            : typeof incoming.notes === 'string'
              ? incoming.notes
              : '';

    const normalizedClasses = normalizeClassEntries(incoming.classes, className, level);

    const rawUsedResources =
        incoming.class_resources_used && typeof incoming.class_resources_used === 'object'
            ? incoming.class_resources_used
            : {};
    const classResourcesUsed = {};
    for (const [k, v] of Object.entries(rawUsedResources)) {
        const safe = Math.max(0, Math.floor(Number(v) || 0));
        if (safe > 0) classResourcesUsed[k] = safe;
    }

    const normalizedSpellbook = normalizeSpellbook(incoming.spellbook, className);
    if (!incoming.spellbook?.casting_ability && normalizedClasses.length > 0) {
        normalizedSpellbook.casting_ability = inferDefaultCastingAbilityFromClasses(
            normalizedClasses,
            className
        );
    }
    normalizedSpellbook.spellcasting_class =
        typeof incoming.spellbook?.spellcasting_class === 'string'
            ? incoming.spellbook.spellcasting_class
            : className || '';

    const rawConc = incoming.concentration_spell;
    let concentrationSpell = null;
    if (rawConc && typeof rawConc === 'object' && rawConc.name) {
        concentrationSpell = {
            uid: rawConc.uid || null,
            name: String(rawConc.name),
            name_fa: rawConc.name_fa || null,
        };
    } else if (typeof rawConc === 'string' && rawConc.trim()) {
        concentrationSpell = { uid: null, name: rawConc.trim(), name_fa: null };
    } else if (normalizedSpellbook.active_concentration?.name) {
        concentrationSpell = { ...normalizedSpellbook.active_concentration };
    }
    normalizedSpellbook.active_concentration = concentrationSpell ? { ...concentrationSpell } : null;

    const validCovers = ['none', 'half', 'three-quarters', 'full'];
    const activeCover = validCovers.includes(incoming.active_cover)
        ? incoming.active_cover
        : 'none';

    return {
        ...defaults,
        ...incoming,
        classes: normalizedClasses,
        class_resources_used: classResourcesUsed,
        rage_active: Boolean(incoming.rage_active),
        feats: Array.isArray(incoming.feats)
            ? incoming.feats.map((f, idx) => ({
                  ...f,
                  uid: f?.uid || `feat-loaded-${idx}-${Date.now()}`,
              }))
            : [],
        custom_features: Array.isArray(incoming.custom_features)
            ? incoming.custom_features.map((cf, idx) => ({
                  ...cf,
                  uid: cf?.uid || `cf-loaded-${idx}-${Date.now()}`,
              }))
            : [],
        selected_maneuvers: Array.isArray(incoming.selected_maneuvers)
            ? [...new Set(incoming.selected_maneuvers.map(String).filter(Boolean))]
            : [],
        selected_disciplines: Array.isArray(incoming.selected_disciplines)
            ? [...new Set(incoming.selected_disciplines.map(String).filter(Boolean))]
            : [],
        selected_metamagic: Array.isArray(incoming.selected_metamagic)
            ? [...new Set(incoming.selected_metamagic.map(String).filter(Boolean))]
            : [],
        level_up_highlights:
            incoming.level_up_highlights && typeof incoming.level_up_highlights === 'object'
                ? incoming.level_up_highlights
                : null,
        infusions: Array.isArray(incoming.infusions)
            ? incoming.infusions.map((inf, idx) => ({
                  ...inf,
                  uid: inf?.uid || `inf-loaded-${idx}-${Date.now()}`,
              }))
            : [],
        invocations: Array.isArray(incoming.invocations)
            ? incoming.invocations.map((inv, idx) => ({
                  ...inv,
                  uid: inv?.uid || `inv-loaded-${idx}-${Date.now()}`,
              }))
            : [],
        pact_boon: ['chain', 'blade', 'tome'].includes(
            String(incoming.pact_boon || '').toLowerCase()
        )
            ? String(incoming.pact_boon).toLowerCase()
            : null,
        player_name:
            typeof incoming.player_name === 'string'
                ? incoming.player_name
                : ownerName || '',
        background: typeof incoming.background === 'string' ? incoming.background : '',
        alignment: typeof incoming.alignment === 'string' ? incoming.alignment : '',
        xp: Math.max(0, Number(incoming.xp) || 0),
        inspiration: Boolean(incoming.inspiration),
        stats: {
            ...defaults.stats,
            ...(incoming.stats && typeof incoming.stats === 'object' ? incoming.stats : {}),
        },
        saving_throws: savingThrows,
        skills,
        other_proficiencies_languages:
            typeof incoming.other_proficiencies_languages === 'string'
                ? incoming.other_proficiencies_languages
                : '',
        passive_perception_bonus: Number(incoming.passive_perception_bonus) || 0,
        ac: Number(incoming.ac ?? 10) || 0,
        auto_ac: Boolean(incoming.auto_ac),
        unarmored_mode: ['standard', 'barbarian', 'monk'].includes(incoming.unarmored_mode)
            ? incoming.unarmored_mode
            : 'standard',
        ac_misc_bonus: Number(incoming.ac_misc_bonus) || 0,
        active_cover: activeCover,
        concentration_spell: concentrationSpell,
        count_coin_weight: Boolean(incoming.count_coin_weight),
        initiative_bonus: Number(incoming.initiative_bonus) || 0,
        speed: incoming.speed ?? 30,
        hp: {
            max: hpMax,
            current: hpCurrent,
            temp: hpTemp,
        },
        hit_dice: {
            total: hitDiceTotal,
            spent: Math.max(0, Number(rawHitDice.spent) || 0),
        },
        death_saves: {
            successes: clampInt(rawDeath.successes, 0, 3, 0),
            failures: clampInt(rawDeath.failures, 0, 3, 0),
        },
        conditions,
        exhaustion_level: clampInt(incoming.exhaustion_level, 0, 6, 0),
        attacks: attacksArray,
        attacks_notes:
            typeof incoming.attacks_notes === 'string'
                ? incoming.attacks_notes
                : legacyAttacksText,
        currency,
        equipment_items: Array.isArray(incoming.equipment_items)
            ? incoming.equipment_items.map((item, idx) => ({
                  ...item,
                  uid: item?.uid || `eq-loaded-${idx}-${Date.now()}`,
                  active_buffs: Array.isArray(item?.active_buffs) ? item.active_buffs : [],
                  charges: normalizeItemCharges(item?.charges),
              }))
            : [],
        active_weapon_buffs: Array.isArray(incoming.active_weapon_buffs)
            ? incoming.active_weapon_buffs
            : [],
        equipment_notes: equipmentNotes,
        inventory: typeof incoming.inventory === 'string' ? incoming.inventory : equipmentNotes,
        personality_traits:
            typeof incoming.personality_traits === 'string' ? incoming.personality_traits : '',
        ideals: typeof incoming.ideals === 'string' ? incoming.ideals : '',
        bonds: typeof incoming.bonds === 'string' ? incoming.bonds : '',
        flaws: typeof incoming.flaws === 'string' ? incoming.flaws : '',
        features_traits: featuresTraits,
        notes: typeof incoming.notes === 'string' ? incoming.notes : featuresTraits,
        appearance: {
            age: String(rawAppearance.age ?? ''),
            height: String(rawAppearance.height ?? ''),
            weight: String(rawAppearance.weight ?? ''),
            eyes: String(rawAppearance.eyes ?? ''),
            skin: String(rawAppearance.skin ?? ''),
            hair: String(rawAppearance.hair ?? ''),
            description: String(rawAppearance.description ?? ''),
        },
        allies_organizations: {
            name: String(rawAllies.name ?? ''),
            symbol_notes: String(rawAllies.symbol_notes ?? ''),
            details: String(rawAllies.details ?? ''),
        },
        backstory: typeof incoming.backstory === 'string' ? incoming.backstory : '',
        additional_features_traits:
            typeof incoming.additional_features_traits === 'string'
                ? incoming.additional_features_traits
                : '',
        treasure: typeof incoming.treasure === 'string' ? incoming.treasure : '',
        spellbook: normalizedSpellbook,
        spells: typeof incoming.spells === 'string' ? incoming.spells : '',
    };
};
