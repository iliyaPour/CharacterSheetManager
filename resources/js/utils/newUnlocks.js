/**
 * Roll Forge v1.6.1 — Post-Level-Up NEW Unlock Tracker & Highlight Helpers
 * Stores compact highlight metadata inside `character_sheets.data.level_up_highlights` (no DB migration).
 */

import { YADOLLAH_CLASSES, findClassByIdOrName } from '../data/yadollahClasses.js';
import { YADOLLAH_SPELLS } from '../data/yadollahSpells.js';
import {
    YADOLLAH_FEATS,
    ARTIFICER_INFUSIONS,
    REPLICATE_MAGIC_ITEMS,
    ELDRITCH_INVOCATIONS,
    checkFeatPrerequisite,
} from '../data/yadollahFeats.js';
import { getCharacterFeatures } from './featureResolver.js';
import {
    ELEMENTAL_DISCIPLINES,
    getManeuverMaxCount,
    getMetamagicMaxCount,
} from '../data/yadollahClassOptions.js';

const FULL_CASTERS = new Set(['bard', 'cleric', 'druid', 'sorcerer', 'wizard']);
const HALF_CASTERS = new Set(['paladin', 'ranger']);
const INFUSION_TIERS = [2, 6, 10, 14];
const INVOCATION_TIERS = [2, 5, 7, 9, 12, 15];
const DISCIPLINE_TIERS = [6, 11, 17];

function resolveCatalogSpellIdByName(name) {
    const norm = String(name || '').trim().toLowerCase();
    if (!norm) return null;
    const found = YADOLLAH_SPELLS.find((s) => s.name.toLowerCase() === norm);
    return found ? found.id : null;
}

const canonicalSpellClassName = (classId) => {
    const cls = YADOLLAH_CLASSES.find((c) => c.id === classId);
    return cls ? cls.name : String(classId || '');
};

/**
 * Yadollah's Guide Ch. 3: max unlocked spell level for a class + class level.
 * Returns { spellListClass, maxLevel } (maxLevel 0 if no spells unlocked).
 */
export function getSpellUnlockLevelForClass(classId, level, subclassId = null) {
    const id = String(classId || '').toLowerCase();
    const sub = String(subclassId || '').toLowerCase();
    const lvl = Math.max(0, Math.min(20, Math.floor(Number(level) || 0)));
    if (lvl <= 0) return { spellListClass: null, maxLevel: 0 };

    if (FULL_CASTERS.has(id)) {
        return {
            spellListClass: canonicalSpellClassName(id),
            maxLevel: Math.min(9, Math.ceil(lvl / 2)),
        };
    }

    if (id === 'warlock') {
        // L1->1, L3->2, L5->3, L7->4, L9->5 (Pact Magic cap); L11->6, L13->7, L15->8, L17->9 (Mystic Arcanum)
        return {
            spellListClass: 'Warlock',
            maxLevel: Math.min(9, Math.ceil(lvl / 2)),
        };
    }

    if (id === 'artificer') {
        if (lvl >= 17) return { spellListClass: 'Artificer', maxLevel: 5 };
        if (lvl >= 13) return { spellListClass: 'Artificer', maxLevel: 4 };
        if (lvl >= 9) return { spellListClass: 'Artificer', maxLevel: 3 };
        if (lvl >= 5) return { spellListClass: 'Artificer', maxLevel: 2 };
        return { spellListClass: 'Artificer', maxLevel: 1 };
    }

    if (HALF_CASTERS.has(id)) {
        if (lvl < 2) return { spellListClass: canonicalSpellClassName(id), maxLevel: 0 };
        if (lvl >= 17) return { spellListClass: canonicalSpellClassName(id), maxLevel: 5 };
        if (lvl >= 13) return { spellListClass: canonicalSpellClassName(id), maxLevel: 4 };
        if (lvl >= 9) return { spellListClass: canonicalSpellClassName(id), maxLevel: 3 };
        if (lvl >= 5) return { spellListClass: canonicalSpellClassName(id), maxLevel: 2 };
        return { spellListClass: canonicalSpellClassName(id), maxLevel: 1 };
    }

    if (
        (id === 'fighter' && sub === 'eldritch-knight') ||
        (id === 'rogue' && sub === 'arcane-trickster')
    ) {
        if (lvl >= 19) return { spellListClass: 'Wizard', maxLevel: 4 };
        if (lvl >= 13) return { spellListClass: 'Wizard', maxLevel: 3 };
        if (lvl >= 7) return { spellListClass: 'Wizard', maxLevel: 2 };
        if (lvl >= 3) return { spellListClass: 'Wizard', maxLevel: 1 };
        return { spellListClass: 'Wizard', maxLevel: 0 };
    }

    return { spellListClass: null, maxLevel: 0 };
}

function getCantripsCountAtLevel(classId, level, subclassId = null) {
    const id = String(classId || '').toLowerCase();
    const sub = String(subclassId || '').toLowerCase();
    const lvl = Math.max(0, Math.min(20, Math.floor(Number(level) || 0)));
    if (lvl <= 0) return 0;

    if (id === 'fighter' && sub === 'eldritch-knight') {
        if (lvl >= 10) return 3;
        if (lvl >= 3) return 2;
        return 0;
    }
    if (id === 'rogue' && sub === 'arcane-trickster') {
        if (lvl >= 10) return 4;
        if (lvl >= 3) return 3;
        return 0;
    }

    const cls = findClassByIdOrName(id);
    const arr = cls?.spellcasting?.cantrips_by_level;
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return Number(arr[Math.min(arr.length - 1, lvl - 1)] || 0);
}

/**
 * Safely normalize a sheet's `data.level_up_highlights` object.
 */
export function normalizeHighlights(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const byClass = {};
    if (raw.new_spell_levels_by_class && typeof raw.new_spell_levels_by_class === 'object') {
        for (const [cls, lvls] of Object.entries(raw.new_spell_levels_by_class)) {
            if (Array.isArray(lvls) && lvls.length > 0) {
                byClass[cls] = [...new Set(lvls.map((n) => Number(n)).filter((n) => n >= 1 && n <= 9))].sort((a, b) => a - b);
            }
        }
    }
    const cantrips = {};
    if (raw.gained_cantrip_count_by_class && typeof raw.gained_cantrip_count_by_class === 'object') {
        for (const [cls, cnt] of Object.entries(raw.gained_cantrip_count_by_class)) {
            const n = Math.max(0, Math.floor(Number(cnt) || 0));
            if (n > 0) cantrips[cls] = n;
        }
    }

    return {
        previous_total_level: Number(raw.previous_total_level) || 0,
        unlocked_at_total_level: Number(raw.unlocked_at_total_level) || 0,
        unlocked_at: raw.unlocked_at || new Date().toISOString(),
        new_spell_levels_by_class: byClass,
        new_bonus_spell_ids: Array.isArray(raw.new_bonus_spell_ids) ? [...new Set(raw.new_bonus_spell_ids)] : [],
        gained_cantrip_count_by_class: cantrips,
        new_feature_ids: Array.isArray(raw.new_feature_ids) ? [...new Set(raw.new_feature_ids)] : [],
        new_infusion_tiers: Array.isArray(raw.new_infusion_tiers) ? [...new Set(raw.new_infusion_tiers.map(Number).filter(Boolean))] : [],
        new_invocation_tiers: Array.isArray(raw.new_invocation_tiers) ? [...new Set(raw.new_invocation_tiers.map(Number).filter(Boolean))] : [],
        new_discipline_tiers: Array.isArray(raw.new_discipline_tiers) ? [...new Set(raw.new_discipline_tiers.map(Number).filter(Boolean))] : [],
        new_maneuver_picks: Math.max(0, Math.floor(Number(raw.new_maneuver_picks) || 0)),
        new_metamagic_picks: Math.max(0, Math.floor(Number(raw.new_metamagic_picks) || 0)),
        new_eligible_feat_ids: Array.isArray(raw.new_eligible_feat_ids) ? [...new Set(raw.new_eligible_feat_ids)] : [],
        dismissed_spell_ids: Array.isArray(raw.dismissed_spell_ids) ? [...new Set(raw.dismissed_spell_ids)] : [],
    };
}

function getSheetData(sheet) {
    return sheet?.data && typeof sheet.data === 'object' ? sheet.data : sheet || {};
}

function getHighlights(sheet) {
    const data = getSheetData(sheet);
    return data.level_up_highlights ? normalizeHighlights(data.level_up_highlights) : null;
}

/**
 * Compute compact level_up_highlights diff from before/after sheet snapshots.
 */
export function computeLevelUpHighlights({
    beforeSheet,
    afterSheet,
    beforeFeatContext = null,
    afterFeatContext = null,
    pickedFeatPayload = null,
} = {}) {
    const beforeData = getSheetData(beforeSheet);
    const afterData = getSheetData(afterSheet);
    const beforeClasses = Array.isArray(beforeData.classes) ? beforeData.classes : [];
    const afterClasses = Array.isArray(afterData.classes) ? afterData.classes : [];

    const prevMap = {};
    let prevTotal = 0;
    for (const entry of beforeClasses) {
        if (!entry?.classId) continue;
        prevMap[entry.classId] = {
            level: Number(entry.level) || 0,
            subclassId: entry.subclassId || null,
        };
        prevTotal += Number(entry.level) || 0;
    }

    let afterTotal = 0;
    const newSpellLevelsByClass = {};
    const gainedCantripCountByClass = {};
    const newInfusionTiers = [];
    const newInvocationTiers = [];
    const newDisciplineTiers = [];
    const newBonusSpellIds = new Set();

    for (const entry of afterClasses) {
        if (!entry?.classId) continue;
        const cid = entry.classId;
        const afterLvl = Number(entry.level) || 0;
        const afterSub = entry.subclassId || null;
        afterTotal += afterLvl;

        const prev = prevMap[cid] || { level: 0, subclassId: null };
        if (afterLvl <= prev.level && afterSub === prev.subclassId) continue;

        // 1. Spell levels crossed per class
        const prevUnlock = getSpellUnlockLevelForClass(cid, prev.level, prev.subclassId);
        const afterUnlock = getSpellUnlockLevelForClass(cid, afterLvl, afterSub);
        if (afterUnlock.spellListClass && afterUnlock.maxLevel > prevUnlock.maxLevel) {
            const listKey = afterUnlock.spellListClass;
            if (!newSpellLevelsByClass[listKey]) newSpellLevelsByClass[listKey] = [];
            for (let sLvl = prevUnlock.maxLevel + 1; sLvl <= afterUnlock.maxLevel; sLvl += 1) {
                if (!newSpellLevelsByClass[listKey].includes(sLvl)) {
                    newSpellLevelsByClass[listKey].push(sLvl);
                }
            }
            newSpellLevelsByClass[listKey].sort((a, b) => a - b);
        }

        // 2. Cantrip slot delta
        const prevCantrips = getCantripsCountAtLevel(cid, prev.level, prev.subclassId);
        const afterCantrips = getCantripsCountAtLevel(cid, afterLvl, afterSub);
        const cantripDelta = afterCantrips - prevCantrips;
        if (cantripDelta > 0) {
            const key = afterUnlock.spellListClass || canonicalSpellClassName(cid);
            gainedCantripCountByClass[key] = (gainedCantripCountByClass[key] || 0) + cantripDelta;
        }

        // 3. Newly granted subclass bonus spells (e.g. Domain / Oath / Circle / Specialist / Patron)
        if (afterSub) {
            const clsObj = findClassByIdOrName(cid);
            const subObj = clsObj?.subclasses?.find((s) => s.id === afterSub);
            if (subObj) {
                const subNameLow = subObj.name.toLowerCase();
                for (const sp of YADOLLAH_SPELLS) {
                    if (!Array.isArray(sp.subclasses) || sp.subclasses.length === 0) continue;
                    const matchesSub = sp.subclasses.some((sc) =>
                        String(sc || '').toLowerCase().includes(subNameLow) ||
                        subNameLow.includes(String(sc || '').toLowerCase().split('(')[0].trim())
                    );
                    if (!matchesSub) continue;
                    const newlySub = afterSub !== prev.subclassId;
                    const newlyLvl = sp.level > prevUnlock.maxLevel && sp.level <= afterUnlock.maxLevel;
                    if (sp.level <= afterUnlock.maxLevel && (newlySub || newlyLvl)) {
                        newBonusSpellIds.add(sp.id);
                    }
                }
            }
        }

        // 4. Artificer infusion tiers
        if (cid === 'artificer') {
            for (const tier of INFUSION_TIERS) {
                if (prev.level < tier && afterLvl >= tier) {
                    newInfusionTiers.push(tier);
                }
            }
        }

        // 5. Warlock invocation tiers
        if (cid === 'warlock') {
            for (const tier of INVOCATION_TIERS) {
                if (prev.level < tier && afterLvl >= tier) {
                    newInvocationTiers.push(tier);
                }
            }
        }

        // 6. Four Elements Monk discipline tiers
        if (cid === 'monk' && afterSub === 'four-elements') {
            const prevDiscLvl = prev.subclassId === 'four-elements' ? prev.level : 0;
            for (const tier of DISCIPLINE_TIERS) {
                if (prevDiscLvl < tier && afterLvl >= tier) {
                    newDisciplineTiers.push(tier);
                }
            }
        }
    }

    // Maneuver & Metamagic pick deltas
    const bmBefore = beforeClasses.find((e) => e.classId === 'fighter' && e.subclassId === 'battle-master')?.level || 0;
    const bmAfter = afterClasses.find((e) => e.classId === 'fighter' && e.subclassId === 'battle-master')?.level || 0;
    const maBefore = (beforeData.feats || []).some((f) => f?.id === 'martial-adept');
    const maAfter = (afterData.feats || []).some((f) => f?.id === 'martial-adept');
    const newManeuverPicks = Math.max(0, getManeuverMaxCount(bmAfter, maAfter) - getManeuverMaxCount(bmBefore, maBefore));

    const sorcBefore = beforeClasses.find((e) => e.classId === 'sorcerer')?.level || 0;
    const sorcAfter = afterClasses.find((e) => e.classId === 'sorcerer')?.level || 0;
    const mmBefore = (beforeData.feats || []).some((f) => f?.id === 'metamagic-adept');
    const mmAfter = (afterData.feats || []).some((f) => f?.id === 'metamagic-adept');
    const newMetamagicPicks = Math.max(0, getMetamagicMaxCount(sorcAfter, mmAfter) - getMetamagicMaxCount(sorcBefore, mmBefore));

    // Bonus spells & cantrip slot hints read directly from feat.granted_spells / feat.spell_choice
    if (pickedFeatPayload?.feat?.id) {
        const featObj =
            YADOLLAH_FEATS.find((f) => f.id === pickedFeatPayload.feat.id) ||
            pickedFeatPayload.feat;
        if (Array.isArray(featObj.granted_spells)) {
            for (const gs of featObj.granted_spells) {
                const spName = typeof gs === 'string' ? gs : gs?.name;
                const spId = resolveCatalogSpellIdByName(spName);
                if (spId) newBonusSpellIds.add(spId);
            }
        }
        const sc = featObj.spell_choice;
        if (sc && Number(sc.cantrips) > 0) {
            const label =
                sc.class ||
                (Array.isArray(sc.classes) && sc.classes.length ? sc.classes[0] : featObj.name);
            gainedCantripCountByClass[label] =
                (gainedCantripCountByClass[label] || 0) + Number(sc.cantrips);
        }
    }

    // 6. Features diff via getCharacterFeatures()
    const beforeFeats = getCharacterFeatures(beforeSheet);
    const afterFeats = getCharacterFeatures(afterSheet);
    const prevFeatIds = new Set(beforeFeats.map((f) => f.id));
    const newFeatureIds = afterFeats
        .filter((f) => !prevFeatIds.has(f.id))
        .map((f) => f.id);

    // 7. Newly eligible Feats
    const newEligibleFeatIds = [];
    if (beforeFeatContext && afterFeatContext) {
        for (const feat of YADOLLAH_FEATS) {
            const wasEligible = checkFeatPrerequisite(feat, beforeFeatContext).eligible;
            const nowEligible = checkFeatPrerequisite(feat, afterFeatContext).eligible;
            if (!wasEligible && nowEligible) {
                newEligibleFeatIds.push(feat.id);
            }
        }
    }

    return normalizeHighlights({
        previous_total_level: prevTotal,
        unlocked_at_total_level: afterTotal,
        unlocked_at: new Date().toISOString(),
        new_spell_levels_by_class: newSpellLevelsByClass,
        new_bonus_spell_ids: [...newBonusSpellIds],
        gained_cantrip_count_by_class: gainedCantripCountByClass,
        new_feature_ids: newFeatureIds,
        new_infusion_tiers: newInfusionTiers,
        new_invocation_tiers: newInvocationTiers,
        new_discipline_tiers: newDisciplineTiers,
        new_maneuver_picks: newManeuverPicks,
        new_metamagic_picks: newMetamagicPicks,
        new_eligible_feat_ids: newEligibleFeatIds,
        dismissed_spell_ids: [],
    });
}

function resolveSpellId(spell) {
    if (!spell) return null;
    if (spell.id) return String(spell.id);
    const byName = YADOLLAH_SPELLS.find(
        (s) => s.name.toLowerCase() === String(spell.name || '').trim().toLowerCase()
    );
    return byName ? byName.id : String(spell.name || '').toLowerCase().replace(/\s+/g, '-');
}

function resolveSpellClasses(spell) {
    if (Array.isArray(spell?.classes) && spell.classes.length > 0) return spell.classes;
    const sid = resolveSpellId(spell);
    const catalog = YADOLLAH_SPELLS.find((s) => s.id === sid);
    return catalog?.classes || [];
}

/**
 * Pure predicate: is a spell highlighted as NEW?
 */
export function isSpellNew(sheet, spell) {
    const h = getHighlights(sheet);
    if (!h || !spell) return false;
    const sid = resolveSpellId(spell);
    if (sid && h.dismissed_spell_ids.includes(sid)) return false;

    if (sid && h.new_bonus_spell_ids.includes(sid)) return true;

    const lvl = Number(spell.level) || 0;
    if (lvl <= 0) return false; // Never flag all cantrips individually; cantrips use inline hint banner.

    const spellClasses = resolveSpellClasses(spell);
    for (const [clsName, unlockedLvls] of Object.entries(h.new_spell_levels_by_class)) {
        if (!Array.isArray(unlockedLvls) || !unlockedLvls.includes(lvl)) continue;
        if (spellClasses.some((sc) => String(sc).toLowerCase() === clsName.toLowerCase())) {
            return true;
        }
    }
    return false;
}

export function isFeatureNew(sheet, feature) {
    const h = getHighlights(sheet);
    if (!h || !feature?.id) return false;
    return h.new_feature_ids.includes(feature.id);
}

export function isInfusionNew(sheet, inf) {
    const h = getHighlights(sheet);
    if (!h || !inf) return false;
    const minLvl = Number(inf.min_level) || 2;
    return h.new_infusion_tiers.includes(minLvl);
}

export function isInvocationNew(sheet, inv) {
    const h = getHighlights(sheet);
    if (!h || !inv) return false;
    const minLvl = Number(inv.min_level) || 2;
    return h.new_invocation_tiers.includes(minLvl);
}

export function isFeatNewlyEligible(sheet, feat) {
    const h = getHighlights(sheet);
    if (!h || !feat?.id) return false;
    return h.new_eligible_feat_ids.includes(feat.id);
}

export function getGainedCantripHints(sheet) {
    const h = getHighlights(sheet);
    if (!h) return [];
    return Object.entries(h.gained_cantrip_count_by_class)
        .filter(([, cnt]) => Number(cnt) > 0)
        .map(([className, count]) => ({ className, count: Number(count) }));
}

export function getNewCounts(sheet) {
    const h = getHighlights(sheet);
    if (!h) {
        return {
            spells: 0,
            features: 0,
            infusions: 0,
            invocations: 0,
            disciplines: 0,
            maneuvers: 0,
            metamagic: 0,
            feats: 0,
            total: 0,
        };
    }

    // Count matching spells in YADOLLAH_SPELLS (plus any bonus spells not dismissed)
    let spells = 0;
    const hasSpellCriteria =
        Object.keys(h.new_spell_levels_by_class).length > 0 || h.new_bonus_spell_ids.length > 0;
    if (hasSpellCriteria) {
        for (const sp of YADOLLAH_SPELLS) {
            if (isSpellNew(sheet, sp)) spells += 1;
        }
    }

    // Features currently present on sheet whose ID is in new_feature_ids
    const currentFeatIds = new Set(getCharacterFeatures(sheet).map((f) => f.id));
    const features = h.new_feature_ids.filter((id) => currentFeatIds.has(id)).length;

    // Infusions & Replicate items in newly unlocked tiers
    let infusions = 0;
    if (h.new_infusion_tiers.length > 0) {
        infusions += ARTIFICER_INFUSIONS.filter((i) => h.new_infusion_tiers.includes(Number(i.min_level) || 2)).length;
        for (const tier of h.new_infusion_tiers) {
            infusions += (REPLICATE_MAGIC_ITEMS[String(tier)] || []).length;
        }
    }

    // Invocations in newly unlocked tiers
    const invocations =
        h.new_invocation_tiers.length > 0
            ? ELDRITCH_INVOCATIONS.filter((i) => h.new_invocation_tiers.includes(Number(i.min_level) || 2)).length
            : 0;

    const disciplines =
        h.new_discipline_tiers.length > 0
            ? ELEMENTAL_DISCIPLINES.filter((d) => h.new_discipline_tiers.includes(Number(d.min_level) || 3)).length
            : 0;
    const maneuvers = h.new_maneuver_picks || 0;
    const metamagic = h.new_metamagic_picks || 0;
    const feats = h.new_eligible_feat_ids.length;

    return {
        spells,
        features,
        infusions,
        invocations,
        disciplines,
        maneuvers,
        metamagic,
        feats,
        total: spells + features + infusions + invocations + disciplines + maneuvers + metamagic + feats,
    };
}

/**
 * Dismiss a single NEW badge from `sheet.data.level_up_highlights`.
 * Mutates `data.level_up_highlights` in place so Vue reactivity updates immediately.
 */
export function dismissSingle(sheet, category, id) {
    const data = getSheetData(sheet);
    if (!data.level_up_highlights || id === undefined || id === null) return;
    const h = normalizeHighlights(data.level_up_highlights);
    if (!h) return;

    if (category === 'spell' || category === 'spells') {
        const sid = typeof id === 'object' ? resolveSpellId(id) : String(id);
        if (sid && !h.dismissed_spell_ids.includes(sid)) {
            h.dismissed_spell_ids.push(sid);
        }
        h.new_bonus_spell_ids = h.new_bonus_spell_ids.filter((x) => x !== sid);
    } else if (category === 'feature' || category === 'features') {
        h.new_feature_ids = h.new_feature_ids.filter((x) => x !== String(id));
    } else if (category === 'infusion' || category === 'infusions') {
        h.new_infusion_tiers = h.new_infusion_tiers.filter((x) => x !== Number(id));
    } else if (category === 'invocation' || category === 'invocations') {
        h.new_invocation_tiers = h.new_invocation_tiers.filter((x) => x !== Number(id));
    } else if (category === 'feat' || category === 'feats') {
        h.new_eligible_feat_ids = h.new_eligible_feat_ids.filter((x) => x !== String(id));
    }

    data.level_up_highlights = h;
}

/**
 * Clear an entire category of NEW highlights (or `'all'`).
 */
export function clearCategory(sheet, category) {
    const data = getSheetData(sheet);
    if (!data.level_up_highlights) return;
    const h = normalizeHighlights(data.level_up_highlights);
    if (!h) return;

    if (category === 'spells' || category === 'all') {
        h.new_spell_levels_by_class = {};
        h.new_bonus_spell_ids = [];
        h.gained_cantrip_count_by_class = {};
        h.dismissed_spell_ids = [];
    }
    if (category === 'features' || category === 'all') {
        h.new_feature_ids = [];
    }
    if (category === 'infusions' || category === 'all') {
        h.new_infusion_tiers = [];
    }
    if (category === 'invocations' || category === 'all') {
        h.new_invocation_tiers = [];
    }
    if (category === 'disciplines' || category === 'all') {
        h.new_discipline_tiers = [];
    }
    if (category === 'maneuvers' || category === 'all') {
        h.new_maneuver_picks = 0;
    }
    if (category === 'metamagic' || category === 'all') {
        h.new_metamagic_picks = 0;
    }
    if (category === 'feats' || category === 'all') {
        h.new_eligible_feat_ids = [];
    }

    const stillHasAny =
        Object.keys(h.new_spell_levels_by_class).length > 0 ||
        h.new_bonus_spell_ids.length > 0 ||
        Object.keys(h.gained_cantrip_count_by_class).length > 0 ||
        h.new_feature_ids.length > 0 ||
        h.new_infusion_tiers.length > 0 ||
        h.new_invocation_tiers.length > 0 ||
        h.new_discipline_tiers.length > 0 ||
        h.new_maneuver_picks > 0 ||
        h.new_metamagic_picks > 0 ||
        h.new_eligible_feat_ids.length > 0;

    data.level_up_highlights = stillHasAny ? h : null;
}
