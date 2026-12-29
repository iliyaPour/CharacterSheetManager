import {
    YADOLLAH_CLASSES,
    findClassByIdOrName,
    getProficiencyBonus,
    calculateHitDiceAndHp,
    calculateSpellSlots,
} from '../data/yadollahClasses.js';

const getAbilityModifier = (score) => Math.floor(((Number(score) || 10) - 10) / 2);

const clampLevel = (val) => Math.max(1, Math.min(20, Math.trunc(Number(val) || 1)));

/**
 * Find a class in YADOLLAH_CLASSES by id, English name, or Persian base name.
 */
export function resolveYadollahClass(query) {
    const direct = findClassByIdOrName(query);
    if (direct) return direct;
    if (!query || typeof query !== 'string') return null;
    const q = query.trim().toLowerCase();
    return (
        YADOLLAH_CLASSES.find((c) => {
            const faBase = String(c.name_fa || '').split('(')[0].trim().toLowerCase();
            return faBase && faBase === q;
        }) || null
    );
}

/**
 * Parse a legacy single-class or multiclass string (e.g., "Paladin", "Paladin 3 / Warlock 2")
 * into structured [{ classId, level, subclassId }] entries.
 */
export function parseClassStringToEntries(classStr = '', fallbackLevel = 1) {
    const raw = String(classStr || '').trim();
    if (!raw) return [];

    const parts = raw
        .split(/[/,&+]+/)
        .map((p) => p.trim())
        .filter(Boolean);

    const entries = [];
    const seen = new Set();

    for (const part of parts) {
        const match = part.match(/^(.+?)(?:\s+(\d+))?$/);
        const namePart = (match ? match[1] : part).trim();
        const parsedLvl = match && match[2] ? clampLevel(match[2]) : null;
        const cls = resolveYadollahClass(namePart);
        if (!cls || seen.has(cls.id)) continue;

        seen.add(cls.id);
        entries.push({
            classId: cls.id,
            level: parsedLvl ?? clampLevel(fallbackLevel),
            subclassId: null,
        });
    }

    if (entries.length === 1 && !/\d+$/.test(parts[0] || '')) {
        entries[0].level = clampLevel(fallbackLevel);
    }

    return entries;
}

/**
 * Normalize sheet.data.classes cleanly, migrating legacy sheet.class + sheet.level when absent.
 */
export function normalizeClassEntries(rawClasses, fallbackClassName = '', fallbackLevel = 1) {
    if (Array.isArray(rawClasses) && rawClasses.length > 0) {
        const entries = [];
        const seen = new Set();
        for (const item of rawClasses) {
            if (!item || typeof item !== 'object') continue;
            const cls = resolveYadollahClass(item.classId || item.class || item.name);
            if (!cls || seen.has(cls.id)) continue;
            seen.add(cls.id);

            const level = clampLevel(item.level);
            let subclassId = item.subclassId ? String(item.subclassId).trim().toLowerCase() : null;
            if (subclassId && !cls.subclasses.some((s) => s.id === subclassId)) {
                subclassId = null;
            }
            if (level < cls.subclass_level) {
                subclassId = null;
            }

            entries.push({
                classId: cls.id,
                level,
                subclassId,
            });
        }
        if (entries.length > 0) return entries;
    }

    return parseClassStringToEntries(fallbackClassName, fallbackLevel);
}

/**
 * Sync canonical DB string for CharacterSheet.class:
 * - Single class: "Paladin"
 * - Multiclass: "Paladin 3 / Warlock 2"
 */
export function formatClassesSummaryString(classEntries = [], fallbackCustom = '') {
    if (!Array.isArray(classEntries) || classEntries.length === 0) {
        return String(fallbackCustom || '').trim();
    }
    if (classEntries.length === 1) {
        const cls = resolveYadollahClass(classEntries[0].classId);
        return cls ? cls.name : String(fallbackCustom || '').trim();
    }
    return classEntries
        .map((e) => {
            const cls = resolveYadollahClass(e.classId);
            return cls ? `${cls.name} ${clampLevel(e.level)}` : null;
        })
        .filter(Boolean)
        .join(' / ');
}

export function getTotalClassLevel(classEntries = [], fallbackLevel = 1) {
    if (!Array.isArray(classEntries) || classEntries.length === 0) {
        return clampLevel(fallbackLevel);
    }
    const sum = classEntries.reduce((acc, e) => acc + clampLevel(e.level), 0);
    return Math.max(1, Math.min(20, sum));
}

export function getClassDisplayBadges(classEntries = [], { isRtl = false } = {}) {
    if (!Array.isArray(classEntries)) return [];
    return classEntries
        .map((entry) => {
            const cls = resolveYadollahClass(entry.classId);
            if (!cls) return null;
            const level = clampLevel(entry.level);
            const sub =
                entry.subclassId && level >= cls.subclass_level
                    ? cls.subclasses.find((s) => s.id === entry.subclassId) || null
                    : null;

            return {
                classId: cls.id,
                className: isRtl ? cls.name_fa : cls.name,
                classNameEn: cls.name,
                level,
                subclassId: sub ? sub.id : null,
                subclassName: sub ? (isRtl ? sub.name_fa : sub.name) : null,
                page: sub ? sub.yadollah_page : cls.yadollah_page,
                hitDie: cls.hit_die,
            };
        })
        .filter(Boolean);
}

/**
 * Derive interactive Class Resources descriptors for active classes.
 * Usage counts are stored in sheet.data.class_resources_used[key].
 */
export function buildClassResources(classEntries = [], stats = {}) {
    if (!Array.isArray(classEntries) || classEntries.length === 0) return [];

    const resources = [];
    let channelDivinityMax = 0;

    for (const entry of classEntries) {
        const cls = resolveYadollahClass(entry.classId);
        if (!cls) continue;
        const lvl = clampLevel(entry.level);
        const idx = lvl - 1;
        const cr = cls.class_resources || {};

        if (cls.id === 'barbarian') {
            const rages = cr.rages?.[idx] ?? 2;
            const rageDmg = cr.rage_damage?.[idx] ?? 2;
            const isUnlimited = rages === 'Unlimited';
            resources.push({
                key: 'barbarian_rages',
                classId: 'barbarian',
                kind: isUnlimited ? 'unlimited' : 'pips',
                max: isUnlimited ? 0 : Number(rages) || 2,
                resetsOn: 'long_rest',
                badgeValue: `+${rageDmg}`,
                badgeType: 'rage_damage',
            });
        }

        if (cls.id === 'bard') {
            const chaMod = Math.max(1, getAbilityModifier(stats?.cha));
            const die = cr.bardic_inspiration_die?.[idx] || '1d6';
            resources.push({
                key: 'bardic_inspiration',
                classId: 'bard',
                kind: 'pips_roll',
                max: chaMod,
                die,
                resetsOn: lvl >= 5 ? 'short_rest' : 'long_rest',
            });
            const restDie = cr.song_of_rest_die?.[idx];
            if (restDie) {
                resources.push({
                    key: 'song_of_rest',
                    classId: 'bard',
                    kind: 'roll_only',
                    die: restDie,
                    resetsOn: 'none',
                });
            }
        }

        if (cls.id === 'cleric' || cls.id === 'paladin') {
            const cd = Number(cr.channel_divinity?.[idx] ?? 0);
            if (cd > channelDivinityMax) {
                channelDivinityMax = cd;
            }
        }

        if (cls.id === 'paladin') {
            const pool = Number(cr.lay_on_hands_pool?.[idx] ?? lvl * 5);
            resources.push({
                key: 'lay_on_hands',
                classId: 'paladin',
                kind: 'pool',
                max: pool,
                step: 5,
                resetsOn: 'long_rest',
            });
        }

        if (cls.id === 'druid') {
            const uses = cr.wild_shape_uses?.[idx] ?? 0;
            if (uses === 'Unlimited') {
                resources.push({
                    key: 'wild_shape',
                    classId: 'druid',
                    kind: 'unlimited',
                    max: 0,
                    resetsOn: 'short_rest',
                });
            } else if (Number(uses) > 0) {
                resources.push({
                    key: 'wild_shape',
                    classId: 'druid',
                    kind: 'pips',
                    max: Number(uses),
                    resetsOn: 'short_rest',
                });
            }
        }

        if (cls.id === 'fighter') {
            resources.push({
                key: 'second_wind',
                classId: 'fighter',
                kind: 'pips_roll',
                max: 1,
                die: `1d10+${lvl}`,
                resetsOn: 'short_rest',
            });
            const surge = Number(cr.action_surge?.[idx] ?? 0);
            if (surge > 0) {
                resources.push({
                    key: 'action_surge',
                    classId: 'fighter',
                    kind: 'pips',
                    max: surge,
                    resetsOn: 'short_rest',
                });
            }
            const indom = Number(cr.indomitable?.[idx] ?? 0);
            if (indom > 0) {
                resources.push({
                    key: 'indomitable',
                    classId: 'fighter',
                    kind: 'pips',
                    max: indom,
                    resetsOn: 'long_rest',
                });
            }
        }

        if (cls.id === 'monk') {
            const ki = Number(cr.ki_points?.[idx] ?? 0);
            if (ki > 0) {
                resources.push({
                    key: 'ki_points',
                    classId: 'monk',
                    kind: 'pool',
                    max: ki,
                    step: 1,
                    resetsOn: 'short_rest',
                });
            }
            const maDie = cr.martial_arts_die?.[idx] || '1d4';
            const moveBonus = Number(cr.unarmored_movement?.[idx] ?? 0);
            resources.push({
                key: 'martial_arts',
                classId: 'monk',
                kind: 'roll_only',
                die: maDie,
                badgeValue: moveBonus > 0 ? `+${moveBonus} ft` : null,
                resetsOn: 'none',
            });
        }

        if (cls.id === 'rogue') {
            const sneakDie = cr.sneak_attack_dice?.[idx] || '1d6';
            resources.push({
                key: 'sneak_attack',
                classId: 'rogue',
                kind: 'roll_only',
                die: sneakDie,
                resetsOn: 'none',
            });
        }

        if (cls.id === 'sorcerer') {
            const sp = Number(cr.sorcery_points?.[idx] ?? 0);
            if (sp > 0) {
                resources.push({
                    key: 'sorcery_points',
                    classId: 'sorcerer',
                    kind: 'pool',
                    max: sp,
                    step: 1,
                    resetsOn: 'long_rest',
                });
            }
        }

        if (cls.id === 'artificer') {
            const infused = Number(cr.infused_items?.[idx] ?? 0);
            const known = Number(cr.infusions_known?.[idx] ?? 0);
            if (infused > 0) {
                resources.push({
                    key: 'infused_items',
                    classId: 'artificer',
                    kind: 'pips',
                    max: infused,
                    badgeValue: `${known}`,
                    resetsOn: 'none',
                });
            }
        }

        if (cls.id === 'wizard') {
            resources.push({
                key: 'arcane_recovery',
                classId: 'wizard',
                kind: 'pips',
                max: 1,
                badgeValue: `${Math.ceil(lvl / 2)}`,
                resetsOn: 'long_rest',
            });
        }
    }

    if (channelDivinityMax > 0) {
        resources.unshift({
            key: 'channel_divinity',
            classId: 'cleric',
            kind: 'pips',
            max: channelDivinityMax,
            resetsOn: 'short_rest',
        });
    }

    return resources;
}

/**
 * Compute D&D 5e Attacks per Action (Extra Attack feature).
 * Does not stack across multiclass classes; returns 1, 2, 3, or 4.
 */
export function computeAttacksPerAction(sheet = {}) {
    const data = sheet?.data && typeof sheet.data === 'object' ? sheet.data : sheet || {};
    const classEntries = normalizeClassEntries(
        data.classes,
        sheet?.class || data.class || '',
        sheet?.level || data.level || 1
    );

    let maxAttacks = 1;

    for (const entry of classEntries) {
        const clsId = String(entry.classId || '').toLowerCase();
        const lvl = clampLevel(entry.level);
        const subId = entry.subclassId ? String(entry.subclassId).toLowerCase() : '';

        if (clsId === 'fighter') {
            if (lvl >= 20) maxAttacks = Math.max(maxAttacks, 4);
            else if (lvl >= 11) maxAttacks = Math.max(maxAttacks, 3);
            else if (lvl >= 5) maxAttacks = Math.max(maxAttacks, 2);
        } else if (['paladin', 'barbarian', 'monk', 'ranger'].includes(clsId)) {
            if (lvl >= 5) maxAttacks = Math.max(maxAttacks, 2);
        } else if (clsId === 'artificer') {
            if (lvl >= 5 && ['battle-smith', 'armorer'].includes(subId)) {
                maxAttacks = Math.max(maxAttacks, 2);
            }
        } else if (clsId === 'bard') {
            if (lvl >= 6 && ['valor', 'swords'].includes(subId)) {
                maxAttacks = Math.max(maxAttacks, 2);
            }
        } else if (clsId === 'wizard') {
            if (lvl >= 6 && subId === 'bladesinging') {
                maxAttacks = Math.max(maxAttacks, 2);
            }
        }
    }

    const invocations = Array.isArray(data.invocations) ? data.invocations : [];
    const hasThirstingBlade = invocations.some((inv) => {
        if (!inv) return false;
        const key = String(typeof inv === 'string' ? inv : inv.id || inv.name || '')
            .trim()
            .toLowerCase();
        return key === 'thirsting-blade' || key === 'thirsting blade';
    });
    if (hasThirstingBlade) {
        maxAttacks = Math.max(maxAttacks, 2);
    }

    return maxAttacks;
}

export function computeDerivedClassStats(sheet = {}) {
    const data = sheet?.data && typeof sheet.data === 'object' ? sheet.data : sheet || {};
    const classEntries = normalizeClassEntries(
        data.classes,
        sheet?.class || data.class || '',
        sheet?.level || data.level || 1
    );
    const totalLevel = getTotalClassLevel(classEntries, sheet?.level || data.level || 1);
    const profBonus = getProficiencyBonus(totalLevel);
    const stats = data.stats && typeof data.stats === 'object' ? data.stats : {};
    const conditions = Array.isArray(data.conditions)
        ? data.conditions.map((c) => String(c).toLowerCase())
        : [];
    const feats = Array.isArray(data.feats) ? data.feats : [];
    const infusions = Array.isArray(data.infusions) ? data.infusions : [];
    const items = Array.isArray(data.equipment_items) ? data.equipment_items : [];
    const hasEquippedArmor = items.some((i) => i?.equipped && i?.type === 'armor' && String(i?.armor_category || '').toLowerCase() !== 'shield');
    const hasHeavyArmor = items.some((i) => i?.equipped && i?.type === 'armor' && /heavy/i.test(String(i?.armor_category || '')));
    const hasEquippedShield = items.some((i) => i?.equipped && (i?.type === 'shield' || /shield/i.test(String(i?.armor_category || '')) || /\bshield\b/i.test(String(i?.name || ''))));

    const classLevel = (id) => {
        const entry = classEntries.find((e) => e.classId === id);
        return entry ? clampLevel(entry.level) : 0;
    };
    const subclassOf = (id) => classEntries.find((e) => e.classId === id)?.subclassId || null;

    const baseSpeedRaw = parseInt(String(data.speed_base ?? data.speed ?? 30).replace(/[^\d-]/g, ''), 10);
    const baseSpeed = Number.isFinite(baseSpeedRaw) && baseSpeedRaw > 0 ? baseSpeedRaw : 30;
    const speedBreakdown = [{ source: 'base', label: 'Base', value: baseSpeed }];
    let speedBonus = 0;
    const mobilityBadges = [];
    const passiveResistances = [];
    const passiveImmunities = [];
    const passiveConditionImmunities = [];
    const saveProficiencies = [];
    let allSavesBonus = 0;
    let initiativeBonus = 0;
    const initiativeAdvantageSources = [];
    let acBonus = 0;
    let draconicMaxHpBonus = 0;
    let attunementCap = 3;

    const monkLvl = classLevel('monk');
    if (monkLvl >= 2 && !hasEquippedArmor && !hasEquippedShield) {
        const monkMove = monkLvl >= 18 ? 30 : monkLvl >= 14 ? 25 : monkLvl >= 10 ? 20 : monkLvl >= 6 ? 15 : 10;
        speedBonus += monkMove;
        speedBreakdown.push({ source: 'monk_unarmored', label: 'Monk Unarmored Movement', value: monkMove });
    }
    if (monkLvl >= 9) mobilityBadges.push('vertical_liquid');
    if (monkLvl >= 10) passiveImmunities.push('poison');
    if (monkLvl >= 14) saveProficiencies.push('str', 'dex', 'con', 'int', 'wis', 'cha');

    const barbLvl = classLevel('barbarian');
    if (barbLvl >= 5 && !hasHeavyArmor) {
        speedBonus += 10;
        speedBreakdown.push({ source: 'barbarian_fast', label: 'Barbarian Fast Movement', value: 10 });
    }
    if (barbLvl >= 7) initiativeAdvantageSources.push('Feral Instinct');
    if (barbLvl >= 3 && subclassOf('barbarian') === 'totem-warrior' && data.movement_toggles?.elk_rage && !hasHeavyArmor) {
        speedBonus += 15;
        speedBreakdown.push({ source: 'elk_rage', label: 'Totem: Elk (Rage)', value: 15 });
    }
    if (barbLvl >= 6 && subclassOf('barbarian') === 'storm-herald') {
        const aura = String(data.storm_aura || '').toLowerCase();
        if (aura === 'desert') passiveResistances.push('fire');
        else if (aura === 'sea') passiveResistances.push('lightning');
        else if (aura === 'tundra') passiveResistances.push('cold');
    }

    const rogueLvl = classLevel('rogue');
    if (rogueLvl >= 9 && subclassOf('rogue') === 'scout') {
        speedBonus += 10;
        speedBreakdown.push({ source: 'scout_mobility', label: 'Scout Superior Mobility', value: 10 });
    }
    if (rogueLvl >= 13 && subclassOf('rogue') === 'scout') initiativeAdvantageSources.push('Ambush Master');
    if (rogueLvl >= 15) saveProficiencies.push('wis');
    if (rogueLvl >= 3 && subclassOf('rogue') === 'swashbuckler') {
        initiativeBonus += getAbilityModifier(stats.cha);
    }

    const bardLvl = classLevel('bard');
    if (bardLvl >= 2) initiativeBonus += Math.floor(profBonus / 2);

    const fighterLvl = classLevel('fighter');
    if (fighterLvl >= 7 && subclassOf('fighter') === 'champion') {
        initiativeBonus += Math.ceil(profBonus / 2);
    }
    if (fighterLvl >= 7 && subclassOf('fighter') === 'samurai') {
        saveProficiencies.push('wis');
    }

    const rangerLvl = classLevel('ranger');
    if (rangerLvl >= 3 && subclassOf('ranger') === 'gloom-stalker') {
        initiativeBonus += getAbilityModifier(stats.wis);
    }
    if (rangerLvl >= 7 && subclassOf('ranger') === 'gloom-stalker') {
        saveProficiencies.push('wis');
    }

    const paladinLvl = classLevel('paladin');
    if (paladinLvl >= 6) {
        allSavesBonus += Math.max(1, getAbilityModifier(stats.cha));
    }
    if (paladinLvl >= 10) passiveConditionImmunities.push('frightened');
    if (paladinLvl >= 15 && subclassOf('paladin') === 'oathbreaker') {
        passiveResistances.push('bludgeoning_nonmagical', 'piercing_nonmagical', 'slashing_nonmagical');
    }

    const clericLvl = classLevel('cleric');
    if (clericLvl >= 6 && subclassOf('cleric') === 'forge') {
        passiveResistances.push('fire');
        if (hasHeavyArmor) acBonus += 1;
    }
    if (clericLvl >= 17 && subclassOf('cleric') === 'forge') {
        passiveImmunities.push('fire');
        if (hasHeavyArmor) {
            passiveResistances.push('bludgeoning_nonmagical', 'piercing_nonmagical', 'slashing_nonmagical');
        }
    }
    if (clericLvl >= 17 && subclassOf('cleric') === 'tempest') mobilityBadges.push('fly_outdoors');

    const druidLvl = classLevel('druid');
    if (druidLvl >= 10 && subclassOf('druid') === 'land') {
        passiveImmunities.push('poison');
    }

    const sorcLvl = classLevel('sorcerer');
    if (sorcLvl >= 1 && subclassOf('sorcerer') === 'draconic-bloodline') {
        draconicMaxHpBonus = sorcLvl;
    }
    if (sorcLvl >= 14 && subclassOf('sorcerer') === 'draconic-bloodline') mobilityBadges.push('dragon_wings');
    if (sorcLvl >= 18 && subclassOf('sorcerer') === 'storm-sorcery') {
        passiveImmunities.push('lightning', 'thunder');
        mobilityBadges.push('wind_soul_fly');
    }

    const warlockLvl = classLevel('warlock');
    if (warlockLvl >= 10 && subclassOf('warlock') === 'great-old-one') {
        passiveResistances.push('psychic');
    }
    if (warlockLvl >= 5 && (data.invocations || []).some((i) => String(i?.id || i || '').toLowerCase() === 'gift-of-the-depths')) {
        mobilityBadges.push('swim_walk');
    }

    const wizLvl = classLevel('wizard');
    if (wizLvl >= 2 && subclassOf('wizard') === 'bladesinging' && data.movement_toggles?.bladesong) {
        speedBonus += 10;
        speedBreakdown.push({ source: 'bladesong', label: 'Bladesong', value: 10 });
    }
    if (wizLvl >= 6 && subclassOf('wizard') === 'transmutation' && data.movement_toggles?.transmuter_stone) {
        speedBonus += 10;
        speedBreakdown.push({ source: 'transmuter_stone', label: "Transmuter's Stone", value: 10 });
    }
    if (wizLvl >= 2 && ['war-magic', 'chronurgy'].includes(subclassOf('wizard'))) {
        initiativeBonus += getAbilityModifier(stats.int);
    }
    if (wizLvl >= 10 && subclassOf('wizard') === 'necromancy') {
        passiveResistances.push('necrotic');
    }

    const artLvl = classLevel('artificer');
    if (artLvl >= 18) attunementCap = 6;
    else if (artLvl >= 14) attunementCap = 5;
    else if (artLvl >= 10) attunementCap = 4;

    if (artLvl >= 3 && subclassOf('artificer') === 'armorer' && data.movement_toggles?.infiltrator_armor) {
        speedBonus += 5;
        speedBreakdown.push({ source: 'powered_steps', label: 'Powered Steps', value: 5 });
    }
    if (artLvl >= 14 && infusions.some((inf) => inf?.active && String(inf?.id || '').toLowerCase() === 'arcane-propulsion-armor')) {
        speedBonus += 5;
        speedBreakdown.push({ source: 'propulsion_armor', label: 'Arcane Propulsion Armor', value: 5 });
    }
    if (artLvl >= 15 && subclassOf('artificer') === 'alchemist') {
        passiveResistances.push('acid', 'poison');
        passiveConditionImmunities.push('poisoned');
    }

    // Feats stacking
    if (feats.some((f) => String(f?.id || f || '').toLowerCase() === 'mobile')) {
        speedBonus += 10;
        speedBreakdown.push({ source: 'mobile_feat', label: 'Mobile Feat', value: 10 });
    }
    if (feats.some((f) => String(f?.id || f || '').toLowerCase() === 'squat-nimbleness')) {
        speedBonus += 5;
        speedBreakdown.push({ source: 'squat_nimbleness', label: 'Squat Nimbleness', value: 5 });
    }

    const miscSpeed = Number(data.speed_misc_bonus) || 0;
    if (miscSpeed !== 0) {
        speedBonus += miscSpeed;
        speedBreakdown.push({ source: 'misc', label: 'Misc', value: miscSpeed });
    }

    let effectiveSpeed = Math.max(0, baseSpeed + speedBonus);
    const exhaustion = Math.max(0, Math.min(6, Number(data.exhaustion_level) || 0));
    if (conditions.includes('grappled') || conditions.includes('restrained') || exhaustion >= 5) {
        effectiveSpeed = 0;
    } else if (exhaustion >= 2) {
        effectiveSpeed = Math.floor(effectiveSpeed / 2);
    }

    return {
        baseSpeed,
        speedBonus,
        effectiveSpeed,
        speedBreakdown,
        mobilityBadges: [...new Set(mobilityBadges)],
        passiveResistances: [...new Set(passiveResistances)],
        passiveImmunities: [...new Set(passiveImmunities)],
        passiveConditionImmunities: [...new Set(passiveConditionImmunities)],
        saveProficiencies: [...new Set(saveProficiencies)],
        allSavesBonus,
        initiativeBonus,
        initiativeAdvantageSources,
        acBonus,
        draconicMaxHpBonus,
        attunementCap,
        totalLevel,
        profBonus,
    };
}

export { getProficiencyBonus, calculateHitDiceAndHp, calculateSpellSlots };
