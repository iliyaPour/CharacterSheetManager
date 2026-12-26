/**
 * Roll Forge v1.6.4 — Weapon Buffs, Coatings & Auto Spell/Feature Buff Registry
 * Persisted cleanly inside `character_sheets.data` (`item.active_buffs` & `data.active_weapon_buffs`).
 */

export const ELEMENTAL_BUFF_ELEMENTS = ['acid', 'cold', 'fire', 'lightning', 'poison'];
export const ELEMENTAL_WEAPON_ELEMENTS = ['acid', 'cold', 'fire', 'lightning', 'thunder'];

export const WEAPON_BUFF_PRESETS = [
    {
        key: 'poison',
        label: 'Poison Coating',
        label_fa: 'سم',
        dice: '1d4',
        damage_type: 'poison',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: false,
        consume_on_hit: false,
    },
    {
        key: 'potent-poison',
        label: 'Potent Poison',
        label_fa: 'سم قوی',
        dice: '2d8',
        damage_type: 'poison',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: false,
        consume_on_hit: false,
    },
    {
        key: 'holy-radiant',
        label: 'Holy / Radiant',
        label_fa: 'مقدس / نورانی',
        dice: '1d4',
        damage_type: 'radiant',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'holy-radiant-d8',
        label: 'Holy / Radiant (d8)',
        label_fa: 'مقدس / نورانی (d8)',
        dice: '1d8',
        damage_type: 'radiant',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'fire',
        label: 'Fire',
        label_fa: 'آتش',
        dice: '1d6',
        damage_type: 'fire',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'cold',
        label: 'Cold',
        label_fa: 'سرما',
        dice: '1d6',
        damage_type: 'cold',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'lightning',
        label: 'Lightning',
        label_fa: 'صاعقه',
        dice: '1d6',
        damage_type: 'lightning',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'acid',
        label: 'Acid',
        label_fa: 'اسید',
        dice: '1d4',
        damage_type: 'acid',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'necrotic',
        label: 'Necrotic',
        label_fa: 'نکروتیک',
        dice: '1d6',
        damage_type: 'necrotic',
        attack_bonus: 0,
        damage_bonus: 0,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'magic-1',
        label: 'Magic Weapon +1',
        label_fa: 'سلاح جادویی +1',
        dice: '',
        damage_type: null,
        attack_bonus: 1,
        damage_bonus: 1,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'magic-2',
        label: 'Magic Weapon +2',
        label_fa: 'سلاح جادویی +2',
        dice: '',
        damage_type: null,
        attack_bonus: 2,
        damage_bonus: 2,
        is_magical: true,
        consume_on_hit: false,
    },
    {
        key: 'magic-3',
        label: 'Magic Weapon +3',
        label_fa: 'سلاح جادویی +3',
        dice: '',
        damage_type: null,
        attack_bonus: 3,
        damage_bonus: 3,
        is_magical: true,
        consume_on_hit: false,
    },
];

export function createBuffObject(raw = {}) {
    return {
        id: raw.id || `buff-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: String(raw.label || 'Buff').trim(),
        label_fa: raw.label_fa ? String(raw.label_fa).trim() : null,
        dice: raw.dice ? String(raw.dice).trim() : '',
        damage_type: raw.damage_type ? String(raw.damage_type).trim().toLowerCase() : null,
        attack_bonus: Number(raw.attack_bonus) || 0,
        damage_bonus: Number(raw.damage_bonus) || 0,
        is_magical: Boolean(raw.is_magical),
        consume_on_hit: Boolean(raw.consume_on_hit),
        concentration: Boolean(raw.concentration),
        source_spell_id: raw.source_spell_id || null,
        source_spell_name: raw.source_spell_name || null,
        scope: raw.scope === 'global' ? 'global' : 'weapon',
        melee_only: Boolean(raw.melee_only),
        use_spell_mod: Boolean(raw.use_spell_mod),
        override_dice: raw.override_dice || null,
        is_passive: Boolean(raw.is_passive),
    };
}

function normalizeSpellSlug(spell) {
    if (!spell) return '';
    return String(spell.id || spell.name || '')
        .trim()
        .toLowerCase()
        .replace(/['’]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Map a cast spell to an automatic weapon buff descriptor (or null).
 * Returns { scope: 'global' | 'weapon', requiresElement: boolean, elementOptions: string[], buff } | null
 */
export function getWeaponBuffFromSpell(spell, slotLevel = 1, chosenElement = null) {
    const slug = normalizeSpellSlug(spell);
    if (!slug) return null;
    const lvl = Math.max(1, Number(slotLevel ?? spell?.level) || 1);
    const baseName = spell?.name || slug;
    const baseNameFa = spell?.name_fa || null;

    // 1. Global weapon-attack buffs (concentration)
    if (slug === 'divine-favor') {
        return {
            scope: 'global',
            buff: createBuffObject({
                label: 'Divine Favor',
                label_fa: baseNameFa || 'لطف الهی',
                dice: '1d4',
                damage_type: 'radiant',
                is_magical: true,
                concentration: true,
                source_spell_id: 'divine-favor',
                source_spell_name: baseName,
                scope: 'global',
            }),
        };
    }
    if (slug === 'crusaders-mantle') {
        return {
            scope: 'global',
            buff: createBuffObject({
                label: "Crusader's Mantle",
                label_fa: baseNameFa || 'ردای صلیبی',
                dice: '1d4',
                damage_type: 'radiant',
                is_magical: true,
                concentration: true,
                source_spell_id: 'crusaders-mantle',
                source_spell_name: baseName,
                scope: 'global',
            }),
        };
    }
    if (slug === 'hex') {
        return {
            scope: 'global',
            buff: createBuffObject({
                label: 'Hex',
                label_fa: baseNameFa || 'نفرین',
                dice: '1d6',
                damage_type: 'necrotic',
                is_magical: true,
                concentration: true,
                source_spell_id: 'hex',
                source_spell_name: baseName,
                scope: 'global',
            }),
        };
    }
    if (slug === 'hunters-mark') {
        return {
            scope: 'global',
            buff: createBuffObject({
                label: "Hunter's Mark",
                label_fa: baseNameFa || 'نشان شکارچی',
                dice: '1d6',
                damage_type: null, // inherits weapon's damage type
                concentration: true,
                source_spell_id: 'hunters-mark',
                source_spell_name: baseName,
                scope: 'global',
            }),
        };
    }

    // 2. Next-hit Smite spells (consume_on_hit: true, concentration: true)
    const smites = {
        'searing-smite': () => ({
            dice: `${Math.max(1, lvl)}d6`,
            damage_type: 'fire',
            label: 'Searing Smite',
            label_fa: baseNameFa || 'ضربه سوزان',
        }),
        'thunderous-smite': () => ({
            dice: '2d6',
            damage_type: 'thunder',
            label: 'Thunderous Smite',
            label_fa: baseNameFa || 'ضربه رعدآسا',
        }),
        'wrathful-smite': () => ({
            dice: '1d6',
            damage_type: 'psychic',
            label: 'Wrathful Smite',
            label_fa: baseNameFa || 'ضربه خشمگین',
        }),
        'branding-smite': () => ({
            dice: `${Math.max(2, lvl)}d6`,
            damage_type: 'radiant',
            label: 'Branding Smite',
            label_fa: baseNameFa || 'ضربه داغ‌زن',
        }),
        'blinding-smite': () => ({
            dice: '3d8',
            damage_type: 'radiant',
            label: 'Blinding Smite',
            label_fa: baseNameFa || 'ضربه کورکننده',
        }),
        'staggering-smite': () => ({
            dice: '4d6',
            damage_type: 'psychic',
            label: 'Staggering Smite',
            label_fa: baseNameFa || 'ضربه متزلزل‌کننده',
        }),
        'banishing-smite': () => ({
            dice: '5d10',
            damage_type: 'force',
            label: 'Banishing Smite',
            label_fa: baseNameFa || 'ضربه تبعیدکننده',
        }),
    };

    if (smites[slug]) {
        const s = smites[slug]();
        return {
            scope: 'global',
            buff: createBuffObject({
                ...s,
                is_magical: true,
                consume_on_hit: true,
                concentration: true,
                melee_only: slug !== 'branding-smite' && slug !== 'banishing-smite',
                source_spell_id: slug,
                source_spell_name: baseName,
                scope: 'global',
            }),
        };
    }

    // 3. Target-weapon spells
    if (slug === 'magic-weapon') {
        const bonus = lvl >= 6 ? 3 : lvl >= 4 ? 2 : 1;
        return {
            scope: 'weapon',
            buff: createBuffObject({
                label: `Magic Weapon +${bonus}`,
                label_fa: `${baseNameFa || 'سلاح جادویی'} +${bonus}`,
                attack_bonus: bonus,
                damage_bonus: bonus,
                is_magical: true,
                concentration: true,
                source_spell_id: 'magic-weapon',
                source_spell_name: baseName,
                scope: 'weapon',
            }),
        };
    }

    if (slug === 'elemental-weapon') {
        const bonus = lvl >= 7 ? 3 : lvl >= 5 ? 2 : 1;
        const elem = chosenElement ? String(chosenElement).toLowerCase() : null;
        return {
            scope: 'weapon',
            requiresElement: !elem,
            elementOptions: ELEMENTAL_WEAPON_ELEMENTS,
            buff: createBuffObject({
                label: `Elemental Weapon +${bonus}`,
                label_fa: `${baseNameFa || 'سلاح عنصری'} +${bonus}`,
                dice: `${bonus}d4`,
                damage_type: elem || 'fire',
                attack_bonus: bonus,
                is_magical: true,
                concentration: true,
                source_spell_id: 'elemental-weapon',
                source_spell_name: baseName,
                scope: 'weapon',
            }),
        };
    }

    if (slug === 'shillelagh') {
        return {
            scope: 'weapon',
            buff: createBuffObject({
                label: 'Shillelagh',
                label_fa: baseNameFa || 'چوب‌دستی جادویی',
                override_dice: '1d8',
                is_magical: true,
                use_spell_mod: true,
                concentration: false,
                source_spell_id: 'shillelagh',
                source_spell_name: baseName,
                scope: 'weapon',
            }),
        };
    }

    return null;
}

/**
 * Passive class/feature weapon buffs (computed dynamically; never clutter manual buffs array).
 */
export function getPassiveClassWeaponBuffs(sheetData, item) {
    const out = [];
    if (!sheetData || !item) return out;
    const isRanged =
        Boolean(item.is_ranged) ||
        /\b(bow|crossbow|sling|dart|blowgun)\b/i.test(String(item.name || ''));
    const classes = Array.isArray(sheetData.classes) ? sheetData.classes : [];
    const paladinLvl = Number(classes.find((c) => c?.classId === 'paladin')?.level) || 0;

    if (paladinLvl >= 11 && !isRanged) {
        out.push(
            createBuffObject({
                id: 'passive-paladin-improved-divine-smite',
                label: 'Improved Divine Smite',
                label_fa: 'ضربه الهی پیشرفته',
                dice: '1d8',
                damage_type: 'radiant',
                is_magical: true,
                is_passive: true,
                scope: 'global',
            })
        );
    }

    return out;
}

/**
 * Merge per-weapon buffs, global buffs, and passive class buffs applicable to a weapon item.
 */
export function getEffectiveBuffsForWeapon(item, sheetData = null, globalBuffsOverride = null) {
    const perWeapon = Array.isArray(item?.active_buffs) ? item.active_buffs : [];
    const globalList = Array.isArray(globalBuffsOverride)
        ? globalBuffsOverride
        : Array.isArray(sheetData?.active_weapon_buffs)
          ? sheetData.active_weapon_buffs
          : [];
    const isRanged =
        Boolean(item?.is_ranged) ||
        /\b(bow|crossbow|sling|dart|blowgun)\b/i.test(String(item?.name || ''));

    const filteredGlobal = globalList.filter((b) => !(b?.melee_only && isRanged));
    const passives = getPassiveClassWeaponBuffs(sheetData, item);

    return [
        ...perWeapon.map((b) => ({ ...b, scope: 'weapon' })),
        ...filteredGlobal.map((b) => ({ ...b, scope: 'global' })),
        ...passives,
    ];
}

/**
 * Remove all buffs sourced from a given Concentration spell across global + every weapon.
 */
export function removeBuffsForSpell(sheetData, spellObjOrName) {
    if (!sheetData || !spellObjOrName) return 0;
    const targetName =
        typeof spellObjOrName === 'string'
            ? spellObjOrName.trim().toLowerCase()
            : String(spellObjOrName.name || '').trim().toLowerCase();
    const targetSlug =
        typeof spellObjOrName === 'object'
            ? normalizeSpellSlug(spellObjOrName)
            : normalizeSpellSlug({ name: spellObjOrName });

    const matches = (b) => {
        if (!b?.source_spell_id && !b?.source_spell_name) return false;
        if (targetSlug && b.source_spell_id && b.source_spell_id === targetSlug) return true;
        if (targetName && b.source_spell_name && b.source_spell_name.toLowerCase() === targetName) return true;
        return false;
    };

    let removed = 0;
    if (Array.isArray(sheetData.active_weapon_buffs)) {
        const before = sheetData.active_weapon_buffs.length;
        sheetData.active_weapon_buffs = sheetData.active_weapon_buffs.filter((b) => !matches(b));
        removed += before - sheetData.active_weapon_buffs.length;
    }

    if (Array.isArray(sheetData.equipment_items)) {
        for (const it of sheetData.equipment_items) {
            if (Array.isArray(it?.active_buffs)) {
                const before = it.active_buffs.length;
                it.active_buffs = it.active_buffs.filter((b) => !matches(b));
                removed += before - it.active_buffs.length;
            }
        }
    }

    return removed;
}

/**
 * Consume all `consume_on_hit: true` buffs on the attacking weapon and global list.
 */
export function consumeOnHitBuffs(item, sheetData) {
    const consumedNames = [];
    if (Array.isArray(item?.active_buffs)) {
        const keep = [];
        for (const b of item.active_buffs) {
            if (b?.consume_on_hit) consumedNames.push(b.label);
            else keep.push(b);
        }
        item.active_buffs = keep;
    }
    if (Array.isArray(sheetData?.active_weapon_buffs)) {
        const keep = [];
        for (const b of sheetData.active_weapon_buffs) {
            if (b?.consume_on_hit) consumedNames.push(b.label);
            else keep.push(b);
        }
        sheetData.active_weapon_buffs = keep;
    }
    return consumedNames;
}

export function buffPillColorClass(damageType, isMagical = false) {
    const dt = String(damageType || '').toLowerCase();
    if (dt === 'fire') return 'bg-orange-500/15 border-orange-400/45 text-orange-200';
    if (dt === 'cold') return 'bg-cyan-500/15 border-cyan-400/45 text-cyan-200';
    if (dt === 'lightning' || dt === 'thunder') return 'bg-sky-500/15 border-sky-400/45 text-sky-200';
    if (dt === 'poison' || dt === 'acid') return 'bg-lime-500/15 border-lime-400/45 text-lime-200';
    if (dt === 'radiant') return 'bg-amber-400/15 border-amber-300/50 text-amber-200';
    if (dt === 'necrotic') return 'bg-purple-500/15 border-purple-400/45 text-purple-200';
    if (dt === 'psychic') return 'bg-fuchsia-500/15 border-fuchsia-400/45 text-fuchsia-200';
    if (dt === 'force') return 'bg-indigo-500/15 border-indigo-400/45 text-indigo-200';
    if (isMagical) return 'bg-violet-500/15 border-violet-400/45 text-violet-200';
    return 'bg-slate-800 border-slate-600 text-slate-200';
}
