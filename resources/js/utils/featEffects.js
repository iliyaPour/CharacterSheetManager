/**
 * Shared helper for applying a picked Feat (and its optional half-feat +1 ASI & passive hooks)
 * onto a normalized CharacterSheet.data object without duplicating logic across SheetView & Wizard.
 */
export function applyFeatToSheetData(
    data,
    { feat, asiAbility = null, applyHook = false, totalLevel = 1, statsLocked = false } = {}
) {
    if (!data || !feat) return;
    if (!Array.isArray(data.feats)) {
        data.feats = [];
    }

    const uid = `feat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    data.feats.push({
        uid,
        id: feat.id,
        name: feat.name,
        name_fa: feat.name_fa || '',
        source: feat.source || 'PHB',
        yadollah_page: feat.yadollah_page || null,
        asi_ability: asiAbility || null,
        summary: feat.summary || '',
        summary_fa: feat.summary_fa || '',
    });

    if (asiAbility && !statsLocked && data.stats && data.stats[asiAbility] !== undefined) {
        data.stats[asiAbility] = Math.min(20, (Number(data.stats[asiAbility]) || 10) + 1);
    }

    if (!applyHook) return;

    if (feat.id === 'alert') {
        data.initiative_bonus = (Number(data.initiative_bonus) || 0) + 5;
    } else if (feat.id === 'mobile') {
        data.speed = (Number(data.speed) || 30) + 10;
    } else if (feat.id === 'observant') {
        data.passive_perception_bonus = (Number(data.passive_perception_bonus) || 0) + 5;
    } else if (feat.id === 'tough' && data.hp) {
        const bonusHp = Math.max(1, Number(totalLevel) || 1) * 2;
        data.hp.max = Math.max(1, (Number(data.hp.max) || 1) + bonusHp);
        data.hp.current = Math.max(0, (Number(data.hp.current) || 0) + bonusHp);
    } else if (feat.id === 'resilient' && asiAbility && data.saving_throws?.[asiAbility]) {
        data.saving_throws[asiAbility].proficient = true;
    } else if (feat.id === 'lucky') {
        if (!data.class_resources_used || typeof data.class_resources_used !== 'object') {
            data.class_resources_used = {};
        }
        data.class_resources_used.lucky_points = 0;
    }
}
