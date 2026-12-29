import { getAbilityMod, formatSignedMod, parseDiceExpression } from './combatCalc.js';
import { calculateSpellSlots, findClassByIdOrName } from '../data/yadollahClasses.js';
import { findSpellByIdOrName } from '../data/yadollahSpells.js';

export const SPELL_SCHOOLS = [
    'abjuration',
    'conjuration',
    'divination',
    'enchantment',
    'evocation',
    'illusion',
    'necromancy',
    'transmutation',
];

export const CASTING_ABILITIES = ['int', 'wis', 'cha'];

export const ROLL_TYPES = ['attack', 'save', 'heal', 'utility'];

export const SAVE_ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

const FULL_CASTERS = ['wizard', 'cleric', 'druid', 'sorcerer', 'bard', 'warlock'];
const HALF_CASTERS = ['paladin', 'ranger', 'artificer'];

const FULL_CASTER_SLOT_TABLE = [
    [2],
    [3],
    [4, 2],
    [4, 3],
    [4, 3, 2],
    [4, 3, 3],
    [4, 3, 3, 1],
    [4, 3, 3, 2],
    [4, 3, 3, 3, 1],
    [4, 3, 3, 3, 2],
    [4, 3, 3, 3, 2, 1],
    [4, 3, 3, 3, 2, 1],
    [4, 3, 3, 3, 2, 1, 1],
    [4, 3, 3, 3, 2, 1, 1],
    [4, 3, 3, 3, 2, 1, 1, 1],
    [4, 3, 3, 3, 2, 1, 1, 1],
    [4, 3, 3, 3, 2, 1, 1, 1, 1],
    [4, 3, 3, 3, 3, 1, 1, 1, 1],
    [4, 3, 3, 3, 3, 2, 1, 1, 1],
    [4, 3, 3, 3, 3, 2, 2, 1, 1],
];

export const inferDefaultCastingAbility = (className) => {
    const cls = String(className || '').trim().toLowerCase();
    if (['wizard', 'artificer'].includes(cls)) return 'int';
    if (['cleric', 'druid', 'ranger'].includes(cls)) return 'wis';
    if (['bard', 'paladin', 'sorcerer', 'warlock'].includes(cls)) return 'cha';
    return 'int';
};

export const isKnownCasterClass = (className) => {
    const cls = String(className || '').trim().toLowerCase();
    return FULL_CASTERS.includes(cls) || HALF_CASTERS.includes(cls);
};

export const getMaxAccessibleSpellLevel = (className, characterLevel) => {
    const lvl = Math.max(1, Math.min(20, Number(characterLevel) || 1));
    const cls = String(className || '').trim().toLowerCase();

    if (FULL_CASTERS.includes(cls)) {
        return Math.min(9, Math.ceil(lvl / 2));
    }
    if (HALF_CASTERS.includes(cls)) {
        return lvl < 2 ? 0 : Math.min(5, Math.ceil(lvl / 4));
    }
    return Math.min(4, Math.ceil(lvl / 6));
};

export const inferHitDieSides = (className) => {
    const cls = String(className || '').trim().toLowerCase();
    if (cls === 'barbarian') return 12;
    if (['fighter', 'paladin', 'ranger'].includes(cls)) return 10;
    if (['sorcerer', 'wizard'].includes(cls)) return 6;
    return 8;
};

export const createEmptySlots = () => {
    const slots = {};
    for (let lvl = 1; lvl <= 9; lvl++) {
        slots[String(lvl)] = { max: 0, used: 0 };
    }
    return slots;
};

export const getDefaultSpellSlots = (className, characterLevel) => {
    const lvl = Math.max(1, Math.min(20, Number(characterLevel) || 1));
    const cls = String(className || '').trim().toLowerCase();
    const slots = createEmptySlots();

    if (cls === 'warlock') {
        const pactLevel = Math.min(5, Math.ceil(lvl / 2));
        const pactCount = lvl === 1 ? 1 : lvl <= 10 ? 2 : lvl <= 16 ? 3 : 4;
        slots[String(pactLevel)] = { max: pactCount, used: 0 };
        return slots;
    }

    let effLevel = 0;
    if (FULL_CASTERS.includes(cls)) {
        effLevel = lvl;
    } else if (HALF_CASTERS.includes(cls)) {
        effLevel = lvl < 2 ? 0 : Math.ceil(lvl / 2);
    }

    if (effLevel <= 0) return slots;

    const row = FULL_CASTER_SLOT_TABLE[effLevel - 1] || [];
    row.forEach((maxCount, idx) => {
        slots[String(idx + 1)] = { max: Math.min(4, maxCount), used: 0 };
    });

    return slots;
};

export const normalizePactMagic = (rawPact) => {
    const incoming = rawPact && typeof rawPact === 'object' ? rawPact : {};
    const max = Math.max(0, Math.min(4, Number(incoming.max) || 0));
    const slotLevel = Math.max(1, Math.min(5, Number(incoming.slot_level) || 1));
    const used = Math.max(0, Math.min(max, Number(incoming.used) || 0));
    return { max, slot_level: slotLevel, used };
};

export const resolveEffectivePactMagic = (
    spellbook,
    classEntries = [],
    fallbackClass = '',
    fallbackLevel = 1
) => {
    const stored = spellbook?.pact_magic;
    if (stored && Number(stored.max) > 0) {
        return normalizePactMagic(stored);
    }

    let entries = Array.isArray(classEntries) ? classEntries : [];
    if (entries.length === 0 && typeof fallbackClass === 'string' && /warlock/i.test(fallbackClass)) {
        const match = fallbackClass.match(/warlock\s*(\d+)/i);
        const warlockLvl = match
            ? Math.max(1, Math.min(20, Number(match[1]) || 1))
            : Math.max(1, Math.min(20, Number(fallbackLevel) || 1));
        entries = [{ classId: 'warlock', level: warlockLvl }];
    }

    if (entries.length > 0) {
        const derived = calculateSpellSlots(entries)?.pactMagic;
        if (derived && derived.slots > 0) {
            const max = Math.max(0, Math.min(4, Number(derived.slots) || 0));
            const slotLevel = Math.max(1, Math.min(5, Number(derived.slotLevel) || 1));
            const used = Math.max(0, Math.min(max, Number(stored?.used) || 0));
            return { max, slot_level: slotLevel, used };
        }
    }

    return { max: 0, slot_level: 1, used: 0 };
};

export const canCastSpellWithPact = (baseLevel, pactState) => {
    const lvl = Math.max(0, Number(baseLevel) || 0);
    const max = Math.max(0, Number(pactState?.max) || 0);
    const slotLevel = Math.max(0, Number(pactState?.slot_level) || 0);
    const used = Math.max(0, Number(pactState?.used) || 0);
    return lvl >= 1 && max > 0 && lvl <= slotLevel && max - used > 0;
};

export const resolveSpellSlotUsage = ({
    baseLevel,
    requestedLevel = null,
    slotsMap = null,
    pactState = null,
    preferPact = false,
} = {}) => {
    const base = Math.max(0, Number(baseLevel) || 0);
    if (base === 0) {
        return {
            canCast: true,
            source: null,
            effectiveCastLevel: 0,
            max: 0,
            left: 0,
            isPact: false,
        };
    }

    const req = Math.max(base, Math.min(9, Number(requestedLevel ?? base) || base));
    const std = slotsMap?.[String(req)];
    const stdMax = Math.max(0, Number(std?.max) || 0);
    const stdLeft = Math.max(0, stdMax - (Number(std?.used) || 0));

    const pactMax = Math.max(0, Number(pactState?.max) || 0);
    const pactLevel = Math.max(0, Number(pactState?.slot_level) || 0);
    const pactLeft = Math.max(0, pactMax - (Number(pactState?.used) || 0));
    const pactEligible = pactMax > 0 && req <= pactLevel;

    if (preferPact && pactEligible && pactLeft > 0) {
        return {
            canCast: true,
            source: 'pact',
            effectiveCastLevel: pactLevel,
            max: pactMax,
            left: pactLeft,
            isPact: true,
        };
    }

    if (stdLeft > 0) {
        return {
            canCast: true,
            source: 'standard',
            effectiveCastLevel: req,
            max: stdMax,
            left: stdLeft,
            isPact: false,
        };
    }

    if (pactEligible && pactLeft > 0) {
        return {
            canCast: true,
            source: 'pact',
            effectiveCastLevel: pactLevel,
            max: pactMax,
            left: pactLeft,
            isPact: true,
        };
    }

    if (stdMax > 0) {
        return {
            canCast: false,
            source: 'standard',
            effectiveCastLevel: req,
            max: stdMax,
            left: 0,
            isPact: false,
        };
    }

    if (pactEligible) {
        return {
            canCast: false,
            source: 'pact',
            effectiveCastLevel: pactLevel,
            max: pactMax,
            left: 0,
            isPact: true,
        };
    }

    return {
        canCast: false,
        source: null,
        effectiveCastLevel: req,
        max: 0,
        left: 0,
        isPact: false,
    };
};

export const inferDefaultCastingAbilityFromClasses = (classEntries = [], fallbackClass = '') => {
    if (Array.isArray(classEntries) && classEntries.length > 0) {
        const sorted = [...classEntries]
            .map((e) => ({
                cls: findClassByIdOrName(e.classId || e.class),
                level: Number(e.level) || 0,
            }))
            .filter((e) => e.cls && e.cls.spellcasting?.ability)
            .sort((a, b) => b.level - a.level);

        if (sorted.length > 0) {
            return String(sorted[0].cls.spellcasting.ability).toLowerCase();
        }
    }
    return inferDefaultCastingAbility(fallbackClass);
};

export const syncSpellSlotsFromClasses = (
    classEntries = [],
    existingSlots = {},
    existingPact = null
) => {
    const result = calculateSpellSlots(classEntries);
    const nextSlots = createEmptySlots();

    for (let lvl = 1; lvl <= 9; lvl++) {
        const key = String(lvl);
        const nextMax = Math.max(0, Math.min(4, Number(result.slots?.[lvl]) || 0));
        const prevUsed = Number(existingSlots?.[key]?.used) || 0;
        nextSlots[key] = {
            max: nextMax,
            used: Math.min(prevUsed, nextMax),
        };
    }

    const prevPactUsed = Number(existingPact?.used) || 0;
    const pactMagic = result.pactMagic
        ? {
              max: result.pactMagic.slots,
              slot_level: result.pactMagic.slotLevel,
              used: Math.min(prevPactUsed, result.pactMagic.slots),
          }
        : { max: 0, slot_level: 1, used: 0 };

    return {
        slots: nextSlots,
        pactMagic,
        isMulticlassCaster: result.isMulticlassCaster,
        effectiveCasterLevel: result.effectiveCasterLevel,
        hasPactMagic: Boolean(result.pactMagic),
    };
};

export const normalizeSpellbook = (rawSpellbook, className = '') => {
    const incoming = rawSpellbook && typeof rawSpellbook === 'object' ? rawSpellbook : {};
    const ability = CASTING_ABILITIES.includes(incoming.casting_ability)
        ? incoming.casting_ability
        : inferDefaultCastingAbility(className);

    const slots = createEmptySlots();
    const incomingSlots = incoming.slots && typeof incoming.slots === 'object' ? incoming.slots : {};

    for (let lvl = 1; lvl <= 9; lvl++) {
        const key = String(lvl);
        const raw = incomingSlots[key] || {};
        const max = Math.max(0, Math.min(4, Number(raw.max) || 0));
        const used = Math.max(0, Math.min(max, Number(raw.used) || 0));
        slots[key] = { max, used };
    }

    const prepared = Array.isArray(incoming.prepared_spells)
        ? incoming.prepared_spells.map((sp, idx) => {
              const canon = findSpellByIdOrName(sp?.id || sp?.name);
              const merged = canon
                  ? {
                        ...canon,
                        ...sp,
                        name_fa: canon.name_fa || sp.name_fa || null,
                        description: canon.description || sp.description || null,
                        description_fa: canon.description_fa || sp.description_fa || null,
                        damage_dice: canon.damage_dice ?? sp.damage_dice ?? null,
                        damage_type: canon.damage_type ?? sp.damage_type ?? null,
                        fixed_heal: canon.fixed_heal ?? sp.fixed_heal,
                        upcast_fixed_heal: canon.upcast_fixed_heal ?? sp.upcast_fixed_heal ?? sp.fixed_heal_upcast,
                        dart_count: canon.dart_count ?? sp.dart_count ?? sp.base_darts,
                        upcast_darts: canon.upcast_darts ?? sp.upcast_darts,
                        max_hp_bonus: canon.max_hp_bonus ?? sp.max_hp_bonus,
                        goodberry_count: canon.goodberry_count ?? sp.goodberry_count,
                        cantrip_scaling: canon.cantrip_scaling ?? sp.cantrip_scaling ?? null,
                        material_cost_gp: canon.material_cost_gp ?? sp.material_cost_gp ?? null,
                        material_consumed: canon.material_consumed ?? sp.material_consumed ?? false,
                        aoe: canon.aoe ?? sp.aoe ?? null,
                        upcast_effect: canon.upcast_effect ?? sp.upcast_effect ?? null,
                        upcast_effect_fa: canon.upcast_effect_fa ?? sp.upcast_effect_fa ?? null,
                        yadollah_page: canon.yadollah_page ?? sp.yadollah_page,
                    }
                  : sp;
              return {
                  ...merged,
                  uid: sp.uid || `sp-loaded-${idx}-${Date.now()}`,
                  level: Math.max(0, Math.min(9, Number(merged.level) || 0)),
              };
          })
        : [];

    return {
        spellcasting_class:
            typeof incoming.spellcasting_class === 'string'
                ? incoming.spellcasting_class
                : className || '',
        casting_ability: ability,
        slots,
        pact_magic: normalizePactMagic(incoming.pact_magic),
        prepared_spells: prepared,
        active_concentration:
            incoming.active_concentration && typeof incoming.active_concentration === 'object'
                ? {
                      uid: incoming.active_concentration.uid || null,
                      name: String(incoming.active_concentration.name || ''),
                      name_fa: incoming.active_concentration.name_fa || null,
                  }
                : null,
    };
};

export const calculateSpellcastingStats = (sheet) => {
    const level = Math.max(1, Number(sheet?.level) || 1);
    const profBonus = Math.ceil(level / 4) + 1;
    const rawAbility = sheet?.data?.spellbook?.casting_ability;
    const castingAbility = CASTING_ABILITIES.includes(rawAbility)
        ? rawAbility
        : inferDefaultCastingAbility(sheet?.class);

    const castingMod = getAbilityMod(sheet?.data?.stats?.[castingAbility]);
    const spellAttackBonus = profBonus + castingMod;
    const spellSaveDc = 8 + profBonus + castingMod;

    return {
        castingAbility,
        castingMod,
        formattedCastingMod: formatSignedMod(castingMod),
        profBonus,
        spellAttackBonus,
        formattedSpellAttack: formatSignedMod(spellAttackBonus),
        spellSaveDc,
    };
};

const SCALING_CANTRIP_DICE = {
    'acid-splash': { sides: 6, type: 'acid' },
    'chill-touch': { sides: 8, type: 'necrotic' },
    'fire-bolt': { sides: 10, type: 'fire' },
    'poison-spray': { sides: 12, type: 'poison' },
    'produce-flame': { sides: 8, type: 'fire' },
    'ray-of-frost': { sides: 8, type: 'cold' },
    'sacred-flame': { sides: 8, type: 'radiant' },
    'shocking-grasp': { sides: 8, type: 'lightning' },
    'thorn-whip': { sides: 6, type: 'piercing' },
    'vicious-mockery': { sides: 4, type: 'psychic' },
};

export const getCantripTier = (totalLevel = 1) => {
    const lvl = Math.max(1, Math.min(20, Number(totalLevel) || 1));
    if (lvl >= 17) return 4;
    if (lvl >= 11) return 3;
    if (lvl >= 5) return 2;
    return 1;
};

export const getScaledCantripDetails = (spell, totalLevel = 1, sheetData = null) => {
    if (!spell || Number(spell.level) !== 0) {
        return { isScaled: false, tier: 1, beamCount: 1, damageDice: spell?.damage_dice || '', perBeamMod: 0, ignoresCover: false };
    }
    const slug = String(spell.id || spell.name || '').trim().toLowerCase().replace(/\s+/g, '-');
    const tier = getCantripTier(totalLevel);
    const lvlKey = tier === 4 ? '17' : tier === 3 ? '11' : tier === 2 ? '5' : '1';
    const cs = spell.cantrip_scaling && typeof spell.cantrip_scaling === 'object' ? spell.cantrip_scaling : null;

    if (cs?.mode === 'beams' || slug === 'eldritch-blast') {
        const isEB = slug === 'eldritch-blast';
        const hasAgonizing = isEB
            && Array.isArray(sheetData?.invocations)
            && sheetData.invocations.some((inv) => {
                const key = String(inv?.id || inv?.name || inv || '').toLowerCase();
                return key === 'agonizing-blast' || key.includes('agonizing blast');
            });
        const chaMod = hasAgonizing ? getAbilityMod(sheetData?.stats?.cha) : 0;
        const beamCount = Number(cs?.tiers?.[lvlKey] ?? tier) || tier;
        return {
            isScaled: beamCount > 1 || hasAgonizing,
            tier,
            beamCount,
            damageDice: cs?.per_beam || spell?.damage_dice || '1d10',
            perBeamMod: chaMod,
            ignoresCover: false,
            isEldritchBlast: isEB,
            hasAgonizing,
        };
    }

    if (cs?.mode === 'dice' && cs.tiers?.[lvlKey]) {
        return {
            isScaled: tier > 1,
            tier,
            beamCount: 1,
            damageDice: String(cs.tiers[lvlKey]),
            perBeamMod: 0,
            ignoresCover: slug === 'sacred-flame',
            isEldritchBlast: false,
            hasAgonizing: false,
        };
    }

    const meta = SCALING_CANTRIP_DICE[slug];
    if (meta) {
        return {
            isScaled: tier > 1,
            tier,
            beamCount: 1,
            damageDice: `${tier}d${meta.sides}`,
            perBeamMod: 0,
            ignoresCover: slug === 'sacred-flame',
            isEldritchBlast: false,
            hasAgonizing: false,
        };
    }

    return {
        isScaled: false,
        tier,
        beamCount: 1,
        damageDice: spell?.damage_dice || '',
        perBeamMod: 0,
        ignoresCover: false,
        isEldritchBlast: false,
        hasAgonizing: false,
    };
};

export const getEffectiveSpellDice = (spell, castLevel = null, totalLevel = 1, sheetData = null) => {
    const baseLevel = Math.max(0, Number(spell?.level) || 0);
    const effectiveLevel =
        baseLevel === 0 ? 0 : Math.max(baseLevel, Math.min(9, Number(castLevel ?? baseLevel) || baseLevel));
    const levelsAbove = baseLevel === 0 ? 0 : Math.max(0, effectiveLevel - baseLevel);

    const cantrip = baseLevel === 0 ? getScaledCantripDetails(spell, totalLevel, sheetData) : null;
    const rawDiceExpr = cantrip?.damageDice || spell?.damage_dice || '';
    const baseParsed = parseDiceExpression(rawDiceExpr);
    const upcastParsed = parseDiceExpression(spell?.upcast_dice || '');

    if (!baseParsed) {
        return {
            parsedDice: null,
            extraUpcastParsed: null,
            levelsAbove,
            effectiveLevel,
            cantrip,
        };
    }

    if (levelsAbove > 0 && upcastParsed) {
        if (baseParsed.sides === upcastParsed.sides) {
            return {
                parsedDice: {
                    count: baseParsed.count + upcastParsed.count * levelsAbove,
                    sides: baseParsed.sides,
                    flatBonus: baseParsed.flatBonus + upcastParsed.flatBonus * levelsAbove,
                },
                extraUpcastParsed: null,
                levelsAbove,
                effectiveLevel,
                cantrip,
            };
        }

        return {
            parsedDice: baseParsed,
            extraUpcastParsed: {
                count: upcastParsed.count * levelsAbove,
                sides: upcastParsed.sides,
                flatBonus: upcastParsed.flatBonus * levelsAbove,
            },
            levelsAbove,
            effectiveLevel,
            cantrip,
        };
    }

    return {
        parsedDice: baseParsed,
        extraUpcastParsed: null,
        levelsAbove,
        effectiveLevel,
        cantrip,
    };
};

export const calculateSpellEffects = (spell, spellStats, castLevel = null, totalLevel = 1, sheetData = null) => {
    const { parsedDice, extraUpcastParsed, levelsAbove, effectiveLevel, cantrip } = getEffectiveSpellDice(
        spell,
        castLevel,
        totalLevel,
        sheetData
    );
    const usesSpellMod = Boolean(spell?.add_casting_mod || spell?.add_spell_mod);
    const modAdd = usesSpellMod ? (Number(spellStats?.castingMod) || 0) : 0;

    const isFixedHealFull = Boolean(spell?.fixed_heal_full) || spell?.fixed_heal === 'full';
    const hasFixedHealNumeric = typeof spell?.fixed_heal === 'number' && spell.fixed_heal > 0;
    const upcastFixedHeal = Number(spell?.upcast_fixed_heal ?? spell?.fixed_heal_upcast) || 0;
    const fixedHealAmount = hasFixedHealNumeric
        ? Number(spell.fixed_heal) + upcastFixedHeal * levelsAbove
        : null;
    const isFixedHealPool =
        Boolean(spell?.fixed_heal_pool) ||
        (hasFixedHealNumeric && Number(spell.fixed_heal) >= 700);
    const isFixedHeal = isFixedHealFull || fixedHealAmount !== null;

    const baseDarts = Number(spell?.dart_count ?? spell?.base_darts) || 0;
    const dartCount = cantrip?.isEldritchBlast
        ? cantrip.beamCount
        : baseDarts > 0
          ? baseDarts + (Number(spell?.upcast_darts) || 0) * levelsAbove
          : 1;

    let baseDice = '';
    let totalFlatBonus = modAdd;
    let diceFormula = '';

    if (parsedDice) {
        baseDice = `${parsedDice.count}d${parsedDice.sides}`;
        const extraDice = extraUpcastParsed
            ? ` + ${extraUpcastParsed.count}d${extraUpcastParsed.sides}`
            : '';
        const perBeamFlat = cantrip?.isEldritchBlast ? cantrip.perBeamMod : parsedDice.flatBonus;
        totalFlatBonus =
            parsedDice.flatBonus + (extraUpcastParsed ? extraUpcastParsed.flatBonus : 0) + modAdd;
        if (dartCount > 1) {
            const dartExpr =
                perBeamFlat > 0
                    ? `${baseDice}+${perBeamFlat}`
                    : perBeamFlat < 0
                      ? `${baseDice}-${Math.abs(perBeamFlat)}`
                      : baseDice;
            diceFormula = `${dartCount} × (${dartExpr})`;
            totalFlatBonus = perBeamFlat * dartCount + modAdd;
        } else if (cantrip?.isEldritchBlast && perBeamFlat !== 0) {
            diceFormula = `${baseDice}${perBeamFlat > 0 ? ` + ${perBeamFlat}` : ` - ${Math.abs(perBeamFlat)}`}`;
            totalFlatBonus = perBeamFlat;
        } else if (totalFlatBonus > 0) {
            diceFormula = `${baseDice}${extraDice} + ${totalFlatBonus}`;
        } else if (totalFlatBonus < 0) {
            diceFormula = `${baseDice}${extraDice} - ${Math.abs(totalFlatBonus)}`;
        } else {
            diceFormula = `${baseDice}${extraDice}`;
        }
    } else if (isFixedHealFull) {
        diceFormula = 'Full HP';
    } else if (fixedHealAmount !== null) {
        diceFormula = isFixedHealPool ? `${fixedHealAmount} HP (Pool)` : `${fixedHealAmount} HP`;
    } else if (spell?.damage_dice) {
        baseDice = String(spell.damage_dice).trim();
        diceFormula = baseDice;
    }

    return {
        parsedDice,
        extraUpcastParsed,
        levelsAbove,
        effectiveLevel,
        totalFlatBonus,
        diceFormula,
        dartCount,
        cantrip,
        isFixedHeal,
        isFixedHealFull,
        isFixedHealPool,
        fixedHealAmount,
        hasAttackRoll: spell?.roll_type === 'attack',
        hasSave: spell?.roll_type === 'save' && !!spell?.save_ability,
        isHealing:
            isFixedHeal ||
            spell?.roll_type === 'heal' ||
            String(spell?.damage_type || '').toLowerCase() === 'healing',
    };
};
