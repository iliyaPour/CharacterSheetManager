<?php

namespace App\Services;

use App\Models\CharacterSheet;

class DamageTraitService
{
    public const DAMAGE_TYPES = [
        'acid',
        'bludgeoning',
        'cold',
        'fire',
        'force',
        'lightning',
        'necrotic',
        'piercing',
        'poison',
        'psychic',
        'radiant',
        'slashing',
        'thunder',
    ];

    public const PHYSICAL_QUALIFIERS = [
        'bludgeoning_nonmagical',
        'piercing_nonmagical',
        'slashing_nonmagical',
        'bludgeoning_nonsilvered',
        'piercing_nonsilvered',
        'slashing_nonsilvered',
    ];

    public const ALL_DAMAGE_TOKENS = [
        ...self::DAMAGE_TYPES,
        ...self::PHYSICAL_QUALIFIERS,
        'all',
    ];

    public const CONDITIONS = [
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

    private const DRAGONBORN_ELEMENTS = [
        'black' => 'acid',
        'blue' => 'lightning',
        'brass' => 'fire',
        'bronze' => 'lightning',
        'copper' => 'acid',
        'gold' => 'fire',
        'green' => 'poison',
        'red' => 'fire',
        'silver' => 'cold',
        'white' => 'cold',
    ];

    public static function normalizeTokenList(mixed $raw, array $allowed): array
    {
        if (! is_array($raw)) {
            return [];
        }

        $clean = [];
        foreach ($raw as $item) {
            $token = strtolower(trim((string) $item));
            if ($token !== '' && in_array($token, $allowed, true) && ! in_array($token, $clean, true)) {
                $clean[] = $token;
            }
        }

        return array_values($clean);
    }

    public static function normalizeDamageTraits(?array $raw): array
    {
        return self::normalizeTokenList($raw, self::ALL_DAMAGE_TOKENS);
    }

    public static function normalizeConditionImmunities(?array $raw): array
    {
        return self::normalizeTokenList($raw, self::CONDITIONS);
    }

    /**
     * Extract automatic + manual damage/condition traits from a CharacterSheet.
     *
     * @return array{resistances: string[], immunities: string[], vulnerabilities: string[], condition_immunities: string[]}
     */
    public static function extractSheetTraits(CharacterSheet $sheet): array
    {
        $data = is_array($sheet->data) ? $sheet->data : [];
        $manual = is_array($data['damage_traits'] ?? null) ? $data['damage_traits'] : [];

        $resistances = self::normalizeDamageTraits($manual['resistances'] ?? []);
        $immunities = self::normalizeDamageTraits($manual['immunities'] ?? []);
        $vulnerabilities = self::normalizeDamageTraits($manual['vulnerabilities'] ?? []);
        $conditionImmunities = self::normalizeConditionImmunities($manual['condition_immunities'] ?? []);

        $raceText = strtolower(trim((string) ($sheet->race ?? '') . ' ' . (string) ($data['subrace'] ?? '') . ' ' . (string) ($data['race_id'] ?? '') . ' ' . (string) ($data['subrace_id'] ?? '')));

        if (str_contains($raceText, 'tiefling')) {
            $resistances[] = 'fire';
        }
        if (str_contains($raceText, 'dwarf') || str_contains($raceText, 'stout')) {
            $resistances[] = 'poison';
        }
        if (str_contains($raceText, 'dragonborn')) {
            $ancestry = strtolower(trim((string) ($data['draconic_ancestry'] ?? '')));
            if (isset(self::DRAGONBORN_ELEMENTS[$ancestry])) {
                $resistances[] = self::DRAGONBORN_ELEMENTS[$ancestry];
            } elseif (in_array($ancestry, self::DAMAGE_TYPES, true)) {
                $resistances[] = $ancestry;
            }
        }

        // Feats check (e.g. Infernal Constitution)
        $feats = is_array($data['feats'] ?? null) ? $data['feats'] : [];
        foreach ($feats as $feat) {
            $featId = is_array($feat)
                ? strtolower(trim((string) ($feat['id'] ?? $feat['name'] ?? '')))
                : strtolower(trim((string) $feat));
            if ($featId === 'infernal-constitution' || $featId === 'infernal constitution') {
                $resistances[] = 'cold';
                $resistances[] = 'poison';
            }
        }

        // Active Barbarian Rage grants resistance to Bludgeoning, Piercing, and Slashing damage
        if (! empty($data['rage_active'])) {
            $resistances[] = 'bludgeoning';
            $resistances[] = 'piercing';
            $resistances[] = 'slashing';
        }

        // Active Conditions check (Petrified grants resistance to all damage & immunity to poison)
        $conditions = is_array($data['conditions'] ?? null) ? $data['conditions'] : [];
        $normalizedConditions = array_map(fn ($c) => strtolower(trim((string) $c)), $conditions);
        if (in_array('petrified', $normalizedConditions, true)) {
            $resistances[] = 'all';
            $immunities[] = 'poison';
        }

        return [
            'resistances' => self::normalizeDamageTraits($resistances),
            'immunities' => self::normalizeDamageTraits($immunities),
            'vulnerabilities' => self::normalizeDamageTraits($vulnerabilities),
            'condition_immunities' => self::normalizeConditionImmunities($conditionImmunities),
        ];
    }

    /**
     * Checks whether a given damage type matches any token in a target trait list.
     */
    public static function matchesTraitList(
        array $traitList,
        string $damageType,
        bool $isMagical,
        bool $isSilvered
    ): ?string {
        $tokens = array_map(fn ($t) => strtolower(trim((string) $t)), $traitList);

        if (in_array('all', $tokens, true)) {
            return 'all';
        }

        if (in_array($damageType, $tokens, true)) {
            return $damageType;
        }

        $nonMagicalKey = "{$damageType}_nonmagical";
        if (! $isMagical && in_array($nonMagicalKey, $tokens, true)) {
            return $nonMagicalKey;
        }

        $nonSilveredKey = "{$damageType}_nonsilvered";
        if (! $isMagical && ! $isSilvered && in_array($nonSilveredKey, $tokens, true)) {
            return $nonSilveredKey;
        }

        return null;
    }

    /**
     * Evaluate incoming damage type against target Immunities, Resistances, and Vulnerabilities.
     *
     * @param  array{resistances?: array, immunities?: array, vulnerabilities?: array}  $targetTraits
     * @param  array{is_magical?: bool, is_silvered?: bool, ignore_resistances?: array}  $options
     * @return array{multiplier: float, trait_applied: ?string, ignored_resistance: bool, auto_trait_reason: ?string}
     */
    public static function resolveDamageMultiplier(
        array $targetTraits,
        ?string $damageType,
        array $options = []
    ): array {
        $cleanType = strtolower(trim((string) $damageType));
        if ($cleanType === '' || $cleanType === 'healing') {
            return [
                'multiplier' => 1.0,
                'trait_applied' => null,
                'ignored_resistance' => false,
                'auto_trait_reason' => null,
            ];
        }

        $isMagical = (bool) ($options['is_magical'] ?? false);
        $isSilvered = (bool) ($options['is_silvered'] ?? false);
        $ignoreList = array_map(
            fn ($t) => strtolower(trim((string) $t)),
            is_array($options['ignore_resistances'] ?? null) ? $options['ignore_resistances'] : []
        );

        $immunities = is_array($targetTraits['immunities'] ?? null) ? $targetTraits['immunities'] : [];
        $resistances = is_array($targetTraits['resistances'] ?? null) ? $targetTraits['resistances'] : [];
        $vulnerabilities = is_array($targetTraits['vulnerabilities'] ?? null) ? $targetTraits['vulnerabilities'] : [];

        // 1. Immunity always wins (Elemental Adept / Poisoner do NOT bypass Immunity)
        $immuneMatch = self::matchesTraitList($immunities, $cleanType, $isMagical, $isSilvered);
        if ($immuneMatch !== null) {
            return [
                'multiplier' => 0.0,
                'trait_applied' => 'immune',
                'ignored_resistance' => false,
                'auto_trait_reason' => $immuneMatch,
            ];
        }

        // 2. Resistance (can be bypassed by feat ignore_resistances) & Vulnerability
        $resistMatch = self::matchesTraitList($resistances, $cleanType, $isMagical, $isSilvered);
        $ignoredResistance = false;
        if ($resistMatch !== null && in_array($cleanType, $ignoreList, true)) {
            $resistMatch = null;
            $ignoredResistance = true;
        }

        $vulnMatch = self::matchesTraitList($vulnerabilities, $cleanType, $isMagical, $isSilvered);

        if ($resistMatch !== null && $vulnMatch !== null) {
            return [
                'multiplier' => 1.0,
                'trait_applied' => 'resist_and_vuln',
                'ignored_resistance' => false,
                'auto_trait_reason' => "{$resistMatch}+{$vulnMatch}",
            ];
        }

        if ($resistMatch !== null) {
            return [
                'multiplier' => 0.5,
                'trait_applied' => 'resist',
                'ignored_resistance' => false,
                'auto_trait_reason' => $resistMatch,
            ];
        }

        if ($vulnMatch !== null) {
            return [
                'multiplier' => 2.0,
                'trait_applied' => 'vulnerable',
                'ignored_resistance' => $ignoredResistance,
                'auto_trait_reason' => $vulnMatch,
            ];
        }

        return [
            'multiplier' => 1.0,
            'trait_applied' => null,
            'ignored_resistance' => $ignoredResistance,
            'auto_trait_reason' => $ignoredResistance ? 'ignored_by_feat' : null,
        ];
    }

    /**
     * Evaluate multiple damage components independently (e.g. Slashing base weapon + Fire buff).
     * Exact D&D 5e rule: floor(damage * multiplier) per component.
     *
     * @param  array{resistances?: array, immunities?: array, vulnerabilities?: array}  $targetTraits
     * @param  array<int, array{damage_total?: int, crit_damage_total?: int, damage_type?: ?string, is_magical?: bool, is_silvered?: bool, label?: ?string}>  $components
     * @param  array{use_crit?: bool, default_is_magical?: bool, default_is_silvered?: bool, ignore_resistances?: array}  $options
     * @return array{base_total: int, resolved_total: int, breakdown: array}
     */
    public static function resolveMultiComponentDamage(
        array $targetTraits,
        array $components,
        array $options = []
    ): array {
        $useCrit = (bool) ($options['use_crit'] ?? false);
        $defaultMag = (bool) ($options['default_is_magical'] ?? false);
        $defaultSilv = (bool) ($options['default_is_silvered'] ?? false);
        $ignoreList = is_array($options['ignore_resistances'] ?? null) ? $options['ignore_resistances'] : [];

        $baseTotal = 0;
        $resolvedTotal = 0;
        $breakdown = [];

        foreach ($components as $comp) {
            if (! is_array($comp)) {
                continue;
            }
            $normal = max(0, (int) ($comp['damage_total'] ?? 0));
            $crit = array_key_exists('crit_damage_total', $comp) && $comp['crit_damage_total'] !== null
                ? max(0, (int) $comp['crit_damage_total'])
                : $normal;
            $base = $useCrit ? $crit : $normal;
            $dType = isset($comp['damage_type']) ? strtolower(trim((string) $comp['damage_type'])) : null;
            $isMag = array_key_exists('is_magical', $comp) ? (bool) $comp['is_magical'] : $defaultMag;
            $isSilv = array_key_exists('is_silvered', $comp) ? (bool) $comp['is_silvered'] : $defaultSilv;

            $eval = self::resolveDamageMultiplier($targetTraits, $dType, [
                'is_magical' => $isMag,
                'is_silvered' => $isSilv,
                'ignore_resistances' => $ignoreList,
            ]);

            $resolved = (int) max(0, floor($base * $eval['multiplier']));
            $baseTotal += $base;
            $resolvedTotal += $resolved;

            $breakdown[] = [
                'label' => isset($comp['label']) ? (string) $comp['label'] : null,
                'damage_type' => $dType,
                'base_damage' => $base,
                'resolved_damage' => $resolved,
                'multiplier' => $eval['multiplier'],
                'trait_applied' => $eval['trait_applied'],
                'ignored_resistance' => $eval['ignored_resistance'],
            ];
        }

        return [
            'base_total' => $baseTotal,
            'resolved_total' => $resolvedTotal,
            'breakdown' => $breakdown,
        ];
    }

    /**
     * Find any conditions blocked by a combatant's condition_immunities.
     */
    public static function findBlockedConditions(array $conditionImmunities, array $conditions): array
    {
        $imm = self::normalizeConditionImmunities($conditionImmunities);
        $blocked = [];
        foreach ($conditions as $cond) {
            $key = strtolower(trim((string) $cond));
            if ($key !== '' && in_array($key, $imm, true) && ! in_array($key, $blocked, true)) {
                $blocked[] = $key;
            }
        }

        return $blocked;
    }
}
