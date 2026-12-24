/**
 * Roll Forge v1.6.0 — Automated Character Features & Traits Resolver
 * Computes structured, rollable, bilingual cards directly from sheet data.
 */

import { YADOLLAH_CLASSES, findClassByIdOrName, getProficiencyBonus } from '../data/yadollahClasses.js';
import { YADOLLAH_RACES, YADOLLAH_BACKGROUNDS } from '../data/yadollahRacesBackgrounds.js';
import { YADOLLAH_FEATS } from '../data/yadollahFeats.js';
import {
    CLASS_FEATURE_REGISTRY,
    SUBCLASS_FEATURE_REGISTRY,
    RACE_TRAIT_OVERRIDES,
    isGenericSubclassPlaceholder,
} from '../data/yadollahFeatures.js';
import { normalizeClassEntries, buildClassResources, getTotalClassLevel } from './classUtils.js';

const getMod = (score) => Math.floor(((Number(score) || 10) - 10) / 2);

const buildMods = (stats = {}) => ({
    str: getMod(stats.str),
    dex: getMod(stats.dex),
    con: getMod(stats.con),
    int: getMod(stats.int),
    wis: getMod(stats.wis),
    cha: getMod(stats.cha),
});

const resolveRaceMatch = (raceStr = '') => {
    const raw = String(raceStr || '').trim().toLowerCase();
    if (!raw) return { race: null, subrace: null };
    for (const race of YADOLLAH_RACES) {
        for (const sub of race.subraces || []) {
            if (raw.includes(sub.name.toLowerCase()) || raw === sub.id.toLowerCase()) {
                return { race, subrace: sub };
            }
        }
    }
    for (const race of YADOLLAH_RACES) {
        if (raw.includes(race.name.toLowerCase()) || raw === race.id.toLowerCase()) {
            return { race, subrace: null };
        }
    }
    return { race: null, subrace: null };
};

const resolveBackgroundMatch = (bgStr = '') => {
    const raw = String(bgStr || '').trim().toLowerCase();
    if (!raw) return null;
    return (
        YADOLLAH_BACKGROUNDS.find(
            (b) =>
                b.name.toLowerCase() === raw ||
                b.id.toLowerCase() === raw ||
                raw.includes(b.name.toLowerCase())
        ) || null
    );
};

/**
 * Resolve all active Features & Traits cards for a CharacterSheet.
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
    const totalLevel = derivedStats?.totalLevel || getTotalClassLevel(classEntries, sheet?.level || data.level || 1);
    const pb = derivedStats?.profBonus || getProficiencyBonus(totalLevel);
    const resourcesUsed = data.class_resources_used && typeof data.class_resources_used === 'object'
        ? data.class_resources_used
        : {};

    const classResList = buildClassResources(classEntries, stats);
    const classResByKey = new Map();
    for (const r of classResList) {
        classResByKey.set(r.key, r);
    }

    const features = [];
    const seenIds = new Set();
    const pushFeature = (feat) => {
        if (!feat || !feat.id || seenIds.has(feat.id)) return;
        seenIds.add(feat.id);

        const usesKey = feat.uses_key || feat.roll_config?.resource_key || null;
        let usesMax = feat.uses_max ?? null;
        let resetsOn = feat.resets_on || null;
        if (usesKey && classResByKey.has(usesKey)) {
            const res = classResByKey.get(usesKey);
            if (res.kind !== 'unlimited' && res.kind !== 'roll_only') {
                usesMax = Number(res.max) || 0;
            }
            resetsOn = res.resetsOn || resetsOn;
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

    // 1. Class & Subclass Features
    for (const entry of classEntries) {
        const cls = findClassByIdOrName(entry.classId) || YADOLLAH_CLASSES.find((c) => c.id === entry.classId);
        if (!cls) continue;
        const classLevel = Math.max(1, Math.min(20, Number(entry.level) || 1));
        const classRegistry = CLASS_FEATURE_REGISTRY[cls.id] || {};
        const subObj =
            entry.subclassId && classLevel >= cls.subclass_level
                ? cls.subclasses.find((s) => s.id === entry.subclassId) || null
                : null;
        const ctx = {
            classId: cls.id,
            classLevel,
            totalLevel,
            pb,
            mods,
            classResource: cls.class_resources || {},
        };

        const seenClassNames = new Set();

        for (let lvl = 1; lvl <= classLevel; lvl += 1) {
            const levelNames = cls.features_by_level?.[String(lvl)] || [];
            for (const rawName of levelNames) {
                const name = String(rawName || '').trim();
                if (!name) continue;
                // Skip pure ASI reminders — already shown in Ability Scores & Level-Up modal
                if (/^ability score improvement$/i.test(name)) continue;
                // Skip generic subclass placeholders (replaced below with real subclass cards or prompt)
                if (isGenericSubclassPlaceholder(name)) continue;

                // De-duplicate repeated milestone names like "Extra Attack" or "Brutal Critical"
                if (seenClassNames.has(name.toLowerCase())) continue;
                seenClassNames.add(name.toLowerCase());

                const meta = classRegistry[name] || null;
                const rollConfig = meta?.roll_builder ? meta.roll_builder(ctx) : null;

                pushFeature({
                    id: `cls-${cls.id}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
                    source: 'class',
                    source_label: `${cls.name} ${lvl}`,
                    source_label_fa: `${cls.name_fa} ${lvl}`,
                    level_unlocked: lvl,
                    name,
                    name_fa: meta?.name_fa || '',
                    summary: meta?.summary || `${cls.name} level ${lvl} class feature. Refer to Yadollah's Guide for full rules.`,
                    summary_fa: meta?.summary_fa || `قابلیت سطح ${lvl} کلس ${cls.name_fa}. برای جزئیات کامل به راهنمای یدالله مراجعه کنید.`,
                    action_type: meta?.action_type || 'passive',
                    yadollah_page: meta?.yadollah_page || cls.yadollah_page || null,
                    roll_config: rollConfig,
                    uses_key: meta?.uses_key || null,
                });
            }
        }

        // Synthetic active class features (e.g., Monk Flurry of Blows)
        for (const extra of classRegistry.__extra || []) {
            if (classLevel >= extra.level) {
                pushFeature({
                    id: extra.id,
                    source: 'class',
                    source_label: `${cls.name} ${extra.level}`,
                    source_label_fa: `${cls.name_fa} ${extra.level}`,
                    level_unlocked: extra.level,
                    name: extra.name,
                    name_fa: extra.name_fa || '',
                    summary: extra.summary || '',
                    summary_fa: extra.summary_fa || '',
                    action_type: extra.action_type || 'passive',
                    yadollah_page: extra.yadollah_page || cls.yadollah_page || null,
                    roll_config: extra.roll_builder ? extra.roll_builder(ctx) : null,
                    uses_key: extra.uses_key || null,
                });
            }
        }

        // Subclass features or actionable Choose Subclass card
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
                const subRegistryList = SUBCLASS_FEATURE_REGISTRY[cls.id]?.[subObj.id] || [];
                const unlockedSubFeats = subRegistryList.filter((f) => classLevel >= f.level);
                if (unlockedSubFeats.length > 0) {
                    for (const sf of unlockedSubFeats) {
                        const maxUses =
                            typeof sf.max_uses_formula === 'function'
                                ? sf.max_uses_formula(ctx)
                                : sf.max_uses ?? null;
                        pushFeature({
                            id: `sub-${cls.id}-${subObj.id}-${sf.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
                            source: 'subclass',
                            source_label: subObj.name,
                            source_label_fa: subObj.name_fa,
                            level_unlocked: sf.level,
                            name: sf.name,
                            name_fa: sf.name_fa || '',
                            summary: sf.summary || '',
                            summary_fa: sf.summary_fa || '',
                            action_type: sf.action_type || 'passive',
                            yadollah_page: sf.yadollah_page || subObj.yadollah_page || cls.yadollah_page || null,
                            roll_config: sf.roll_builder ? sf.roll_builder(ctx) : null,
                            uses_key: sf.uses_key || null,
                            uses_max: maxUses,
                            resets_on: sf.resets_on || null,
                        });
                    }
                } else {
                    // Clean real-named fallback using actual subclass name & Yadollah page (never generic placeholder!)
                    pushFeature({
                        id: `sub-${cls.id}-${subObj.id}-overview`,
                        source: 'subclass',
                        source_label: `${cls.name} ${cls.subclass_level}`,
                        source_label_fa: `${cls.name_fa} ${cls.subclass_level}`,
                        level_unlocked: cls.subclass_level,
                        name: subObj.name,
                        name_fa: subObj.name_fa || '',
                        summary: `Active ${cls.subclass_title} subclass for ${cls.name}. See Yadollah's Guide (p. ${subObj.yadollah_page}) for subclass features unlocked through level ${classLevel}.`,
                        summary_fa: `ساب‌کلس فعال ${cls.name_fa}. برای قابلیت‌های تا سطح ${classLevel} به راهنمای یدالله (ص ${subObj.yadollah_page}) مراجعه کنید.`,
                        action_type: 'passive',
                        yadollah_page: subObj.yadollah_page || cls.yadollah_page || null,
                        roll_config: null,
                    });
                }
            }
        }
    }

    // 2. Race & Subrace Traits
    const { race, subrace } = resolveRaceMatch(sheet?.race || data.race || '');
    const raceCtx = { totalLevel, pb, mods };
    if (race) {
        const combinedTraits = [
            ...(race.traits || []),
            ...(subrace?.traits || []),
        ];
        for (const tr of combinedTraits) {
            const ov = RACE_TRAIT_OVERRIDES[String(tr.name || '').trim().toLowerCase()] || null;
            pushFeature({
                id: `race-${race.id}-${String(tr.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
                source: 'race',
                source_label: subrace ? subrace.name : race.name,
                source_label_fa: subrace ? subrace.name_fa : race.name_fa,
                level_unlocked: 1,
                name: tr.name,
                name_fa: tr.name_fa || '',
                summary: ov?.summary || tr.summary || tr.summary_fa || '',
                summary_fa: ov?.summary_fa || tr.summary_fa || tr.summary || '',
                action_type: ov?.action_type || 'passive',
                yadollah_page: tr.yadollah_page || subrace?.yadollah_page || race.yadollah_page || null,
                roll_config: ov?.roll_builder ? ov.roll_builder(raceCtx) : null,
                uses_key: ov?.uses_key || null,
                uses_max: ov?.max_uses ?? null,
                resets_on: ov?.resets_on || null,
            });
        }
    }

    // 3. Selected Feats (hydrated with name_fa, summary, summary_fa)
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

    // 4. Background Feature
    const bg = resolveBackgroundMatch(data.background || '');
    if (bg && bg.feature_name) {
        pushFeature({
            id: `bg-${bg.id}`,
            source: 'background',
            source_label: bg.name,
            source_label_fa: bg.name_fa,
            level_unlocked: 1,
            name: bg.feature_name,
            name_fa: bg.feature_name_fa || '',
            summary: bg.feature_summary || bg.feature_summary_fa || '',
            summary_fa: bg.feature_summary_fa || '',
            action_type: 'passive',
            yadollah_page: bg.yadollah_page || null,
            roll_config: null,
        });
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
                      kind: cf.roll_kind || (cf.dice ? 'damage' : 'save_dc'),
                      label: cf.name,
                      dice: cf.dice || '',
                      mod_value: Number(cf.mod_value) || 0,
                      mod_formula: [
                          cf.dice || '',
                          cf.dc ? `DC ${cf.dc}` : '',
                      ]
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
