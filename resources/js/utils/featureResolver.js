/**
 * Roll Forge v1.6.1 — Automated Character Features & Traits Resolver
 * Single source of truth powered by `resources/js/data/yadollahFeatures.js` (609 entries:
 * all 13 classes, all 90 subclasses, 19 race/subrace entries, and 13 backgrounds).
 */

import { YADOLLAH_CLASSES, findClassByIdOrName, getProficiencyBonus } from '../data/yadollahClasses.js';
import { YADOLLAH_FEATS } from '../data/yadollahFeats.js';
import {
    getClassFeatures,
    getSubclassFeatures,
    getRaceFeatures,
    getBackgroundFeature,
} from '../data/yadollahFeatures.js';
import { normalizeClassEntries, buildClassResources, getTotalClassLevel } from './classUtils.js';

const getMod = (score) => Math.floor(((Number(score) || 10) - 10) / 2);
const fmtSigned = (n) => (Number(n) >= 0 ? `+${Number(n)}` : `${Number(n)}`);

const buildMods = (stats = {}) => ({
    str: getMod(stats.str),
    dex: getMod(stats.dex),
    con: getMod(stats.con),
    int: getMod(stats.int),
    wis: getMod(stats.wis),
    cha: getMod(stats.cha),
});

/**
 * Alias map between yadollahFeatures.js `uses_key` tokens and `classUtils.buildClassResources()` keys.
 */
const RESOURCE_KEY_ALIASES = {
    ki: 'ki_points',
    rage: 'barbarian_rages',
};

export function normalizeResourceKey(key) {
    if (!key) return null;
    const low = String(key).trim().toLowerCase();
    return RESOURCE_KEY_ALIASES[low] || low;
}

function resolveDiceToken(token, ctx) {
    if (!token) return '';
    const t = String(token).trim();
    if (t === 'scaled_martial_arts') {
        const lvl = ctx.classLevelMap.monk || ctx.totalLevel;
        const monk = findClassByIdOrName('monk');
        return monk?.class_resources?.martial_arts_die?.[Math.max(0, Math.min(19, lvl - 1))] || '1d4';
    }
    if (t === 'scaled_sneak_attack') {
        const lvl = ctx.classLevelMap.rogue || ctx.totalLevel;
        const rogue = findClassByIdOrName('rogue');
        return rogue?.class_resources?.sneak_attack_dice?.[Math.max(0, Math.min(19, lvl - 1))] || '1d6';
    }
    if (t === 'scaled_bardic_die') {
        const lvl = ctx.classLevelMap.bard || ctx.totalLevel;
        const bard = findClassByIdOrName('bard');
        return bard?.class_resources?.bardic_inspiration_die?.[Math.max(0, Math.min(19, lvl - 1))] || '1d6';
    }
    if (t === 'scaled_song_of_rest') {
        const lvl = ctx.classLevelMap.bard || ctx.totalLevel;
        const bard = findClassByIdOrName('bard');
        return bard?.class_resources?.song_of_rest_die?.[Math.max(0, Math.min(19, lvl - 1))] || '1d6';
    }
    if (t === 'scaled_breath_weapon') {
        const lvl = Math.max(1, ctx.totalLevel);
        if (lvl >= 16) return '5d6';
        if (lvl >= 11) return '4d6';
        if (lvl >= 6) return '3d6';
        return '2d6';
    }
    return t;
}

function resolveModFormulaToken(token, ctx) {
    if (!token) return 0;
    const t = String(token).trim();
    if (/^-?\d+$/.test(t)) return Number(t);

    if (t === 'str_mod') return ctx.mods.str;
    if (t === 'dex_mod') return ctx.mods.dex;
    if (t === 'max_str_dex') return Math.max(ctx.mods.str, ctx.mods.dex);
    if (t === 'con_mod') return ctx.mods.con;
    if (t === 'int_mod') return ctx.mods.int;
    if (t === 'wis_mod') return ctx.mods.wis;
    if (t === 'cha_mod') return ctx.mods.cha;
    if (t === 'dex_plus_monk_level') return ctx.mods.dex + (ctx.classLevelMap.monk || 0);
    if (t === 'monk_level_x3') return (ctx.classLevelMap.monk || 0) * 3;
    if (t === 'monk_level_x5') return (ctx.classLevelMap.monk || 0) * 5;
    if (t === 'cleric_level_x5') return (ctx.classLevelMap.cleric || 0) * 5;
    if (t === 'cleric_touch_of_death') return 5 + (ctx.classLevelMap.cleric || 0) * 2;
    if (t === 'barb_half_level') return Math.floor((ctx.classLevelMap.barbarian || 0) / 2);

    if (t.startsWith('class_level:')) {
        const clsName = t.split(':')[1] || '';
        const cls = findClassByIdOrName(clsName);
        return cls ? (ctx.classLevelMap[cls.id] || 0) : 0;
    }

    return 0;
}

function resolveDcToken(token, ctx) {
    if (token === null || token === undefined || token === '') return null;
    if (typeof token === 'number' || /^\d+$/.test(String(token))) return Number(token);
    const t = String(token).trim();
    if (t === 'ki_dc') return 8 + ctx.pb + ctx.mods.wis;
    if (t === 'con_dc') return 8 + ctx.pb + ctx.mods.con;
    if (t === 'cha_dc') return 8 + ctx.pb + ctx.mods.cha;
    if (t === 'int_dc') return 8 + ctx.pb + ctx.mods.int;
    if (t === 'spell_dc') {
        const ab = String(ctx.spellAbility || 'int').toLowerCase();
        return 8 + ctx.pb + (ctx.mods[ab] ?? ctx.mods.int);
    }
    return null;
}

function resolveFallbackMaxUses(usesKey, ctx) {
    switch (usesKey) {
        case 'wholeness_of_body':
        case 'hexblades_curse':
        case 'relentless_endurance':
        case 'breath_weapon':
            return 1;
        case 'divine_sense':
            return Math.max(1, 1 + ctx.mods.cha);
        case 'flash_of_genius':
            return Math.max(1, ctx.mods.int);
        case 'healing_light':
            return 1 + (ctx.classLevelMap.warlock || 1);
        case 'superiority_dice': {
            const fl = ctx.classLevelMap.fighter || 3;
            return fl >= 15 ? 6 : fl >= 7 ? 5 : 4;
        }
        default:
            return null;
    }
}

function resolveRollConfig(rawCfg, ctx, actionType = 'passive') {
    if (!rawCfg || typeof rawCfg !== 'object') return null;

    const rawKind = String(rawCfg.kind || 'utility').toLowerCase();
    const dice = resolveDiceToken(rawCfg.dice, ctx);
    const modValue = resolveModFormulaToken(rawCfg.mod_formula, ctx);
    const dc = resolveDcToken(rawCfg.dc, ctx);
    const resourceKey = normalizeResourceKey(rawCfg.resource_key);
    const resourceCost = Number(rawCfg.resource_cost) || 0;

    // Map symbolic kind to SheetView handleRollFeature kinds
    let kind = rawKind;
    if (rawKind === 'attack') kind = 'attack_damage';
    else if (rawKind === 'reduction') kind = dice ? 'reduce' : 'info_value';
    else if (rawKind === 'save') kind = dice ? 'damage' : 'use_save';
    else if (rawKind === 'utility') kind = dice ? 'check' : 'use';

    const hitBonus = kind === 'attack_damage' || kind === 'flurry' ? modValue + ctx.pb : null;

    const parts = [];
    if (kind === 'attack_damage' || kind === 'flurry') {
        parts.push(`${kind === 'flurry' ? '2× ' : ''}${fmtSigned(hitBonus)} to hit`);
    }
    if (dice) {
        const modSuffix = modValue > 0 ? `+${modValue}` : modValue < 0 ? `${modValue}` : '';
        parts.push(`${dice}${modSuffix}`);
    } else if (modValue !== 0) {
        parts.push(
            rawKind === 'reduction'
                ? `−${Math.abs(modValue)} DMG`
                : rawKind === 'heal'
                  ? `+${modValue} HP`
                  : `${fmtSigned(modValue)}`
        );
    }
    if (dc !== null) {
        const ab = rawCfg.save_ability ? `${String(rawCfg.save_ability).toUpperCase()} ` : '';
        parts.push(`${ab}DC ${dc}`);
    }
    if (resourceCost > 0 && resourceKey) {
        parts.push(`${resourceCost} ${resourceKey.replace(/_/g, ' ')}`);
    }

    return {
        kind,
        label: rawCfg.label || '',
        dice,
        hit_bonus: hitBonus,
        mod_value: modValue,
        mod_formula: parts.join(' · '),
        damage_type: rawCfg.damage_type ? String(rawCfg.damage_type).toLowerCase() : null,
        save_ability: rawCfg.save_ability ? String(rawCfg.save_ability).toLowerCase() : null,
        dc,
        resource_key: resourceKey,
        resource_cost: resourceCost,
        action_economy: actionType,
    };
}

/**
 * Resolve all active Features & Traits cards for a CharacterSheet directly from `yadollahFeatures.js`.
 * @param {object} sheet - CharacterSheet record (with .class, .level, .race, .data)
 * @param {object} derivedStats - Optional output from computeDerivedClassStats(sheet)
 * @returns {Array<object>}
 */
export function getCharacterFeatures(sheet = {}, derivedStats = null) {
    const data = sheet?.data && typeof sheet.data === 'object' ? sheet.data : sheet || {};
    const stats = data.stats && typeof data.stats === 'object' ? data.stats : {};
    const mods = buildMods(stats);
    const classEntries = normalizeClassEntries(
        data.classes,
        sheet?.class || data.class || '',
        sheet?.level || data.level || 1
    );
    const totalLevel =
        derivedStats?.totalLevel || getTotalClassLevel(classEntries, sheet?.level || data.level || 1);
    const pb = derivedStats?.profBonus || getProficiencyBonus(totalLevel);
    const resourcesUsed =
        data.class_resources_used && typeof data.class_resources_used === 'object'
            ? data.class_resources_used
            : {};

    const classLevelMap = {};
    for (const entry of classEntries) {
        classLevelMap[entry.classId] = Math.max(1, Math.min(20, Number(entry.level) || 1));
    }

    const classResList = buildClassResources(classEntries, stats);
    const classResByKey = new Map();
    for (const r of classResList) {
        classResByKey.set(r.key, r);
    }

    const primaryCastingAbility =
        data.spellbook?.casting_ability ||
        classEntries
            .map((e) => findClassByIdOrName(e.classId)?.spellcasting?.ability)
            .find(Boolean) ||
        'int';

    const ctx = {
        totalLevel,
        pb,
        mods,
        classLevelMap,
        spellAbility: String(primaryCastingAbility).toLowerCase(),
    };

    const features = [];
    const seenIds = new Set();

    const pushFeature = (feat) => {
        if (!feat || !feat.id || seenIds.has(feat.id)) return;
        seenIds.add(feat.id);

        const usesKey = normalizeResourceKey(feat.uses_key || feat.roll_config?.resource_key);
        let usesMax = feat.uses_max ?? null;
        let resetsOn = feat.resets_on || null;

        if (usesKey && classResByKey.has(usesKey)) {
            const res = classResByKey.get(usesKey);
            if (res.kind !== 'unlimited' && res.kind !== 'roll_only') {
                usesMax = Number(res.max) || 0;
            }
            resetsOn = res.resetsOn || resetsOn;
        } else if (usesKey && (usesMax === null || usesMax === undefined)) {
            usesMax = resolveFallbackMaxUses(usesKey, ctx);
        }

        const usedVal = usesKey ? Math.max(0, Number(resourcesUsed[usesKey]) || 0) : 0;
        const usesRemaining =
            usesMax !== null && usesMax > 0 ? Math.max(0, usesMax - usedVal) : null;

        features.push({
            ...feat,
            uses_key: usesKey,
            uses_max: usesMax,
            uses_used: usedVal,
            uses_remaining: usesRemaining,
            resets_on: resetsOn,
        });
    };

    // 1. Class & Subclass Features from yadollahFeatures.js
    for (const entry of classEntries) {
        const cls =
            findClassByIdOrName(entry.classId) ||
            YADOLLAH_CLASSES.find((c) => c.id === entry.classId);
        if (!cls) continue;
        const classLevel = Math.max(1, Math.min(20, Number(entry.level) || 1));
        const subObj =
            entry.subclassId && classLevel >= cls.subclass_level
                ? cls.subclasses.find((s) => s.id === entry.subclassId) || null
                : null;

        const clsItems = getClassFeatures(cls.name, classLevel);
        for (const item of clsItems) {
            pushFeature({
                ...item,
                source: 'class',
                source_label: `${cls.name} ${item.level_unlocked}`,
                source_label_fa: `${cls.name_fa} ${item.level_unlocked}`,
                roll_config: resolveRollConfig(item.roll_config, ctx, item.action_type),
            });
        }

        if (classLevel >= cls.subclass_level) {
            if (!subObj) {
                pushFeature({
                    id: `pick-subclass-${cls.id}`,
                    source: 'subclass',
                    source_label: cls.name,
                    source_label_fa: cls.name_fa,
                    level_unlocked: cls.subclass_level,
                    name: `Choose ${cls.subclass_title}`,
                    name_fa: `انتخاب ${cls.subclass_title_fa || 'ساب‌کلس'}`,
                    summary: `Your ${cls.name} unlocked their subclass at level ${cls.subclass_level}. Click to choose your subclass.`,
                    summary_fa: `کلس ${cls.name_fa} در سطح ${cls.subclass_level} ساب‌کلس خود را باز کرده است. برای انتخاب کلیک کنید.`,
                    action_type: 'special',
                    yadollah_page: cls.yadollah_page || null,
                    needs_subclass: true,
                    roll_config: null,
                });
            } else {
                const subItems = getSubclassFeatures(cls.name, subObj.name, classLevel);
                for (const item of subItems) {
                    pushFeature({
                        ...item,
                        source: 'subclass',
                        source_label: subObj.name,
                        source_label_fa: subObj.name_fa || subObj.name,
                        roll_config: resolveRollConfig(item.roll_config, ctx, item.action_type),
                    });
                }
            }
        }
    }

    // 1b. Quick-Actionable Monk Ki Features (L2+: Flurry of Blows, Patient Defense, Step of the Wind)
    if ((classLevelMap.monk || 0) >= 2) {
        const kiActions = [
            {
                id: 'monk-flurry-of-blows',
                name: 'Flurry of Blows',
                name_fa: 'رگبار ضربات (Flurry of Blows)',
                level_unlocked: 2,
                yadollah_page: 158,
                action_type: 'bonus',
                uses_key: 'ki',
                summary: 'Immediately after the Attack action, spend 1 Ki to make 2 unarmed strikes as a Bonus Action.',
                summary_fa: 'بلافاصله پس از اکشن Attack، با خرج ۱ Ki دو ضربه بدون سلاح به عنوان بونس اکشن بزنید.',
                roll_config: {
                    kind: 'flurry',
                    dice: 'scaled_martial_arts',
                    mod_formula: 'max_str_dex',
                    damage_type: 'Bludgeoning',
                    label: 'Flurry of Blows',
                    resource_key: 'ki',
                    resource_cost: 1,
                },
            },
            {
                id: 'monk-patient-defense',
                name: 'Patient Defense',
                name_fa: 'دفاع صبورانه (Patient Defense)',
                level_unlocked: 2,
                yadollah_page: 158,
                action_type: 'bonus',
                uses_key: 'ki',
                summary: 'Spend 1 Ki to take the Dodge action as a Bonus Action on your turn.',
                summary_fa: 'با خرج ۱ Ki، اکشن جاخالی (Dodge) را به عنوان بونس اکشن انجام دهید.',
                roll_config: {
                    kind: 'use',
                    label: 'Patient Defense (Dodge)',
                    resource_key: 'ki',
                    resource_cost: 1,
                },
            },
            {
                id: 'monk-step-of-the-wind',
                name: 'Step of the Wind',
                name_fa: 'گام باد (Step of the Wind)',
                level_unlocked: 2,
                yadollah_page: 158,
                action_type: 'bonus',
                uses_key: 'ki',
                summary: 'Spend 1 Ki to take the Disengage or Dash action as a Bonus Action; jump distance is doubled this turn.',
                summary_fa: 'با خرج ۱ Ki، اکشن Disengage یا Dash را به عنوان بونس اکشن انجام دهید؛ مسافت پرش دو برابر می‌شود.',
                roll_config: {
                    kind: 'use',
                    label: 'Step of the Wind',
                    resource_key: 'ki',
                    resource_cost: 1,
                },
            },
        ];
        for (const item of kiActions) {
            pushFeature({
                ...item,
                source: 'class',
                source_label: 'Monk 2',
                source_label_fa: 'مانک 2',
                roll_config: resolveRollConfig(item.roll_config, ctx, item.action_type),
            });
        }
    }

    // 2. Race & Subrace Features from yadollahFeatures.js
    const raceName = sheet?.race || data.race || '';
    const subraceName = data.subrace || '';
    if (raceName) {
        const raceItems = getRaceFeatures(raceName, subraceName);
        for (const item of raceItems) {
            pushFeature({
                ...item,
                source: 'race',
                source_label: item.source_label || raceName,
                source_label_fa: item.source_label || raceName,
                roll_config: resolveRollConfig(item.roll_config, ctx, item.action_type),
            });
        }
    }

    // 3. Selected Feats (hydrated from YADOLLAH_FEATS)
    for (const f of data.feats || []) {
        if (!f) continue;
        const catalog = YADOLLAH_FEATS.find(
            (cf) =>
                cf.id === f.id ||
                String(cf.name || '').toLowerCase() === String(f.name || '').toLowerCase()
        );
        pushFeature({
            id: `feat-${f.uid || f.id || f.name}`,
            source: 'feat',
            source_label: f.source || catalog?.source || 'Feat',
            source_label_fa: f.source || catalog?.source || 'فیت',
            level_unlocked: null,
            name: f.name || catalog?.name || 'Feat',
            name_fa: f.name_fa || catalog?.name_fa || '',
            summary: f.summary || catalog?.summary || '',
            summary_fa: f.summary_fa || catalog?.summary_fa || f.summary || catalog?.summary || '',
            action_type: 'passive',
            yadollah_page: f.yadollah_page || catalog?.yadollah_page || null,
            asi_ability: f.asi_ability || null,
            roll_config: null,
        });
    }

    // 4. Background Feature from yadollahFeatures.js
    if (data.background) {
        const bgItem = getBackgroundFeature(data.background);
        if (bgItem) {
            pushFeature({
                ...bgItem,
                source: 'background',
                source_label: bgItem.source_label || data.background,
                source_label_fa: bgItem.source_label || data.background,
                roll_config: resolveRollConfig(bgItem.roll_config, ctx, bgItem.action_type),
            });
        }
    }

    // 5. Custom / Homebrew Features (`data.custom_features`)
    for (const cf of data.custom_features || []) {
        if (!cf || !cf.name) continue;
        const maxUses = cf.max_uses ? Math.max(0, Number(cf.max_uses) || 0) : null;
        const hasRoll = Boolean(cf.dice || cf.dc);
        const key = `custom_${cf.uid || cf.id}`;
        pushFeature({
            id: cf.uid || cf.id || `custom-${cf.name}`,
            custom_uid: cf.uid || cf.id,
            source: 'custom',
            source_label: 'Custom',
            source_label_fa: 'سفارشی',
            level_unlocked: null,
            name: cf.name,
            name_fa: cf.name_fa || '',
            summary: cf.summary || '',
            summary_fa: cf.summary_fa || cf.summary || '',
            action_type: cf.action_type || 'passive',
            yadollah_page: null,
            uses_key: maxUses ? key : null,
            uses_max: maxUses,
            resets_on: cf.resets_on || 'long_rest',
            roll_config: hasRoll
                ? {
                      kind: cf.roll_kind || (cf.dice ? 'damage' : 'use_save'),
                      label: cf.name,
                      dice: cf.dice || '',
                      mod_value: Number(cf.mod_value) || 0,
                      mod_formula: [cf.dice || '', cf.dc ? `DC ${cf.dc}` : '']
                          .filter(Boolean)
                          .join(' · '),
                      dc: cf.dc ? Number(cf.dc) : null,
                      save_ability: cf.save_ability || null,
                      damage_type: cf.damage_type || null,
                      resource_key: maxUses ? key : null,
                      resource_cost: maxUses ? 1 : 0,
                  }
                : null,
        });
    }

    return features;
}
