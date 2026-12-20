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

export { getProficiencyBonus, calculateHitDiceAndHp, calculateSpellSlots };
