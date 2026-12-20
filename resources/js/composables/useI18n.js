import { ref, computed, watch } from 'vue';
import en from '../i18n/en';
import fa from '../i18n/fa';
import { STANDARD_BACKGROUNDS, STANDARD_ALIGNMENTS } from '../utils/sheetNormalizer';
import { YADOLLAH_RACES } from '../data/yadollahRacesBackgrounds';

const STORAGE_KEY = 'dnd_lang';

const messages = { en, fa };

export const STANDARD_RACES = [
    'Human',
    'Elf',
    'Dwarf',
    'Halfling',
    'Dragonborn',
    'Gnome',
    'Half-Elf',
    'Half-Orc',
    'Tiefling',
    'Warforged',
];

export const STANDARD_CLASSES = [
    'Barbarian',
    'Bard',
    'Cleric',
    'Druid',
    'Fighter',
    'Monk',
    'Paladin',
    'Ranger',
    'Rogue',
    'Sorcerer',
    'Warlock',
    'Wizard',
    'Artificer',
];

const readInitialLang = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) === 'fa' ? 'fa' : 'en';
    } catch (_) {
        return 'en';
    }
};

const lang = ref(readInitialLang());

const resolveKey = (dict, path) => {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict);
};

const formatString = (template, params = {}) => {
    if (typeof template !== 'string') return template;
    return template.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : `{${k}}`));
};

const translate = (path, params = {}) => {
    const active = resolveKey(messages[lang.value], path);
    const fallback = active !== undefined ? active : resolveKey(messages.en, path);
    if (fallback === undefined) return path;
    return formatString(fallback, params);
};

const applyDocumentLocale = (nextLang) => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = nextLang;
    document.documentElement.dir = nextLang === 'fa' ? 'rtl' : 'ltr';
    document.title = translate('app.pageTitle');
};

applyDocumentLocale(lang.value);

watch(lang, (nextLang) => {
    try {
        localStorage.setItem(STORAGE_KEY, nextLang);
    } catch (_) {
        // Ignore storage errors in restricted environments
    }
    applyDocumentLocale(nextLang);
});

const findCanonicalMatch = (list, rawValue) => {
    if (!rawValue || typeof rawValue !== 'string') return null;
    const normalized = rawValue.trim().toLowerCase();
    return list.find((item) => item.toLowerCase() === normalized) || null;
};

const KNOWN_API_MESSAGE_MAP = {
    'ایمیل یا رمز عبور اشتباه است.': 'apiErrors.invalidCredentials',
    'Invalid invite code.': 'apiErrors.invalidInviteCode',
    'You are dm of this campaign': 'apiErrors.alreadyDm',
    'you are not a member of this campaign.': 'apiErrors.notMember',
    'You are not a member of this campaign.': 'apiErrors.notMember',
    'You are not part of this campaign.': 'apiErrors.notPartOfCampaign',
    'This action is unauthorized.': 'apiErrors.unauthorized',
    'Only the DM can create campaign items.': 'apiErrors.dmOnlyCreateItem',
    'Only the DM can update campaign items.': 'apiErrors.dmOnlyUpdateItem',
    'Only the DM can delete campaign items.': 'apiErrors.dmOnlyDeleteItem',
    'Only the DM can update campaign settings.': 'apiErrors.dmOnlyUpdateSettings',
    'Only the DM can manage campaign sessions.': 'apiErrors.dmOnlyManageSessions',
    'A session is already active in this campaign.': 'apiErrors.sessionAlreadyActive',
    'Only scheduled sessions can be started.': 'apiErrors.onlyScheduledStart',
    'This session is not currently active.': 'apiErrors.sessionNotActive',
    'End an active session before deleting it.': 'apiErrors.endActiveBeforeDelete',
    'Only the DM can upload session media.': 'apiErrors.dmOnlyUploadMedia',
    'Only the DM can delete session media.': 'apiErrors.dmOnlyDeleteMedia',
    'Please provide a valid file or audio URL.': 'apiErrors.invalidMediaInput',
    'Only DM can delete the campaign.': 'apiErrors.dmOnlyDeleteCampaign',
    'Only the DM can kick players from this campaign.': 'apiErrors.dmOnlyKickPlayer',
    'You cannot kick yourself as the DM.': 'apiErrors.cannotKickSelfDm',
    'Only the DM can unlink character sheets from this campaign.': 'apiErrors.dmOnlyUnlinkSheet',
    'This campaign table is currently locked by the DM.': 'apiErrors.campaignLocked',
    'Only the DM can regenerate the campaign invite code.': 'apiErrors.dmOnlyRegenCode',
    'Only the DM can grant a party long rest.': 'apiErrors.dmOnlyPartyLongRest',
    'Only the DM can clear the campaign roll log.': 'apiErrors.dmOnlyClearRolls',
    'Maximum level must be greater than or equal to minimum level.': 'apiErrors.invalidLevelRange',
    'Only the DM can create campaign monsters.': 'apiErrors.dmOnlyCreateMonster',
    'Only the DM can update campaign monsters.': 'apiErrors.dmOnlyUpdateMonster',
    'Only the DM can delete campaign monsters.': 'apiErrors.dmOnlyDeleteMonster',
    'Only the DM can start a combat encounter.': 'apiErrors.dmOnlyStartCombat',
    'Combat mode is currently disabled for this campaign.': 'apiErrors.combatDisabled',
    'A combat encounter is already active in this campaign.': 'apiErrors.combatAlreadyActive',
    'Only the DM can advance combat turns.': 'apiErrors.dmOnlyAdvanceTurn',
    'No active combat encounter found.': 'apiErrors.noActiveCombat',
    'Only the DM can apply combat damage.': 'apiErrors.dmOnlyApplyDamage',
    'Only the DM can end a combat encounter.': 'apiErrors.dmOnlyEndCombat',
    'It is not your active combat turn.': 'apiErrors.notYourTurn',
    'No pending action to reroll.': 'apiErrors.noPendingAction',
    'Action roll is already locked. Request DM approval to reroll.': 'apiErrors.rerollLocked',
    'Only the DM can approve a reroll.': 'apiErrors.dmOnlyAllowReroll',
};

export function useI18n() {
    const isRtl = computed(() => lang.value === 'fa');
    const dir = computed(() => (lang.value === 'fa' ? 'rtl' : 'ltr'));

    const setLang = (nextLang) => {
        if (nextLang === 'en' || nextLang === 'fa') {
            lang.value = nextLang;
        }
    };

    const toggleLang = () => {
        lang.value = lang.value === 'en' ? 'fa' : 'en';
    };

    const t = (path, params = {}) => translate(path, params);

    const abilityLabel = (key) => translate(`abilities.${key}`);

    const abilityDisplay = (key) => {
        const short = String(key || '').toUpperCase();
        const localized = abilityLabel(key);
        return lang.value === 'fa' ? `${localized} (${short})` : localized;
    };

    const skillLabel = (key) => translate(`skills.${key}`);

    const localizeRace = (value) => {
        if (!value) return translate('dashboard.unknownRace');
        const canonical = findCanonicalMatch(STANDARD_RACES, value);
        if (canonical) return translate(`races.${canonical}`);

        const norm = String(value).trim().toLowerCase();
        for (const r of YADOLLAH_RACES) {
            if (r.name.toLowerCase() === norm) {
                return lang.value === 'fa' ? r.name_fa : r.name;
            }
            for (const s of r.subraces || []) {
                if (s.name.toLowerCase() === norm) {
                    return lang.value === 'fa' ? s.name_fa : s.name;
                }
            }
        }
        return value;
    };

    const localizeClass = (value) => {
        if (!value) return translate('dashboard.adventurerClass');
        const canonical = findCanonicalMatch(STANDARD_CLASSES, value);
        return canonical ? translate(`classes.${canonical}`) : value;
    };

    const canonicalRace = (value) => findCanonicalMatch(STANDARD_RACES, value);
    const canonicalClass = (value) => findCanonicalMatch(STANDARD_CLASSES, value);
    const canonicalBackground = (value) => findCanonicalMatch(STANDARD_BACKGROUNDS, value);
    const canonicalAlignment = (value) => findCanonicalMatch(STANDARD_ALIGNMENTS, value);

    const localizeBackground = (value) => {
        if (!value) return '';
        const canonical = canonicalBackground(value);
        return canonical ? translate(`backgrounds.${canonical}`) : value;
    };

    const localizeAlignment = (value) => {
        if (!value) return '';
        const canonical = canonicalAlignment(value);
        return canonical ? translate(`alignments.${canonical}`) : value;
    };

    const conditionLabel = (key) => translate(`conditions.${key}.label`);
    const conditionEffect = (key) => translate(`conditions.${key}.effect`);

    const raceOptions = computed(() =>
        STANDARD_RACES.map((value) => ({
            value,
            label: translate(`races.${value}`),
        }))
    );

    const classOptions = computed(() =>
        STANDARD_CLASSES.map((value) => ({
            value,
            label: translate(`classes.${value}`),
        }))
    );

    const backgroundOptions = computed(() =>
        STANDARD_BACKGROUNDS.map((value) => ({
            value,
            label: translate(`backgrounds.${value}`),
        }))
    );

    const alignmentOptions = computed(() =>
        STANDARD_ALIGNMENTS.map((value) => ({
            value,
            label: translate(`alignments.${value}`),
        }))
    );

    const translateApiMessage = (serverMsg, fallbackKey) => {
        if (serverMsg && KNOWN_API_MESSAGE_MAP[serverMsg]) {
            return translate(KNOWN_API_MESSAGE_MAP[serverMsg]);
        }
        if (serverMsg) {
            const levelMatch = serverMsg.match(
                /^Character level for this campaign must be between (\d+) and (\d+)\.$/
            );
            if (levelMatch) {
                return translate('apiErrors.levelOutOfRange', {
                    min: levelMatch[1],
                    max: levelMatch[2],
                });
            }
        }
        return serverMsg || (fallbackKey ? translate(fallbackKey) : '');
    };

    const localizeItemName = (item) => {
        if (!item) return '';
        if (lang.value === 'fa' && item.name_fa && item.name_fa.trim()) {
            return item.name_fa;
        }
        return item.name || '';
    };

    const localizeItemDesc = (item) => {
        if (!item) return '';
        if (lang.value === 'fa' && item.description_fa && item.description_fa.trim()) {
            return item.description_fa;
        }
        return item.description || '';
    };

    const localizeDamageType = (type) => {
        if (!type) return '';
        return String(type)
            .split('/')
            .map((part) => {
                const norm = part.trim().toLowerCase();
                const key = `damageTypes.${norm}`;
                const resolved = translate(key);
                return resolved === key ? part.trim() : resolved;
            })
            .join(' / ');
    };

    const localizeItemType = (type) => {
        if (!type) return '';
        const key = `itemTypes.${type}`;
        const resolved = translate(key);
        return resolved === key ? type : resolved;
    };

    const localizeAttackStat = (stat) => {
        if (!stat) return '';
        const key = `attackStats.${stat}`;
        const resolved = translate(key);
        return resolved === key ? stat : resolved;
    };

    const localizeProperty = (prop) => {
        if (!prop) return '';
        const key = `itemProperties.${prop}`;
        const resolved = translate(key);
        return resolved === key ? prop : resolved;
    };

    return {
        lang,
        isRtl,
        dir,
        setLang,
        toggleLang,
        t,
        abilityLabel,
        abilityDisplay,
        skillLabel,
        localizeRace,
        localizeClass,
        canonicalRace,
        canonicalClass,
        canonicalBackground,
        canonicalAlignment,
        localizeBackground,
        localizeAlignment,
        conditionLabel,
        conditionEffect,
        raceOptions,
        classOptions,
        backgroundOptions,
        alignmentOptions,
        translateApiMessage,
        localizeItemName,
        localizeItemDesc,
        localizeDamageType,
        localizeItemType,
        localizeAttackStat,
        localizeProperty,
        applyDocumentLocale,
    };
}
