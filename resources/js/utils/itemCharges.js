/**
 * Roll Forge v1.6.5 — Magic Item Charges & Recharge Helpers
 */

import { parseDiceExpression } from './combatCalc.js';

const defaultRandomDie = (sides) => Math.floor(Math.random() * Math.max(2, Number(sides) || 6)) + 1;

export const RECHARGE_RULES = ['none', 'short_rest', 'long_rest', 'dawn'];

/**
 * Safely normalize an item's `charges` config. Returns `null` when absent or invalid.
 */
export function normalizeItemCharges(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const max = Math.floor(Number(raw.max) || 0);
    if (max < 1) return null;
    const clampedMax = Math.min(999, max);
    const hasCur = raw.current !== null && raw.current !== undefined && raw.current !== '';
    const cur = hasCur ? Math.max(0, Math.min(clampedMax, Math.floor(Number(raw.current) || 0))) : clampedMax;
    const rule = RECHARGE_RULES.includes(raw.recharge_rule) ? raw.recharge_rule : 'dawn';
    const dice = typeof raw.recharge_dice === 'string' && raw.recharge_dice.trim() !== ''
        ? raw.recharge_dice.trim()
        : null;

    return {
        max: clampedMax,
        current: cur,
        recharge_rule: rule,
        recharge_dice: dice,
    };
}

/**
 * Roll or refill a single item's charges. Mutates `item.charges.current` cleanly.
 * Returns { recovered, before, after, rolls, diceExpr, sides, flatBonus }.
 */
export function rechargeSingleItem(item, { roller = defaultRandomDie } = {}) {
    const ch = normalizeItemCharges(item?.charges);
    if (!ch) return null;
    item.charges = ch;

    const before = ch.current;
    if (before >= ch.max) {
        return { recovered: 0, before, after: before, rolls: [], diceExpr: ch.recharge_dice, sides: 0, flatBonus: 0 };
    }

    let gained = ch.max - before;
    let rolls = [];
    let sides = 0;
    let flatBonus = 0;

    if (ch.recharge_dice) {
        const expr = ch.recharge_dice.trim();
        const parsed = parseDiceExpression(expr);
        if (parsed) {
            sides = parsed.sides;
            flatBonus = parsed.flatBonus;
            rolls = Array.from({ length: parsed.count }, () => roller(parsed.sides));
            const sum = rolls.reduce((a, b) => a + b, 0);
            gained = Math.max(0, sum + parsed.flatBonus);
        } else if (/^\d+$/.test(expr)) {
            gained = Math.max(0, parseInt(expr, 10));
        }
    }

    const after = Math.min(ch.max, before + gained);
    item.charges.current = after;

    return {
        recovered: after - before,
        rolledTotal: gained,
        before,
        after,
        rolls,
        diceExpr: ch.recharge_dice,
        sides,
        flatBonus,
    };
}

/**
 * Automatically recharge eligible items on Short Rest or Long Rest (with optional Dawn toggle).
 */
export function rechargeItemsForRest(
    items = [],
    { rules = ['short_rest'], roller = defaultRandomDie } = {}
) {
    const results = [];
    if (!Array.isArray(items) || !Array.isArray(rules) || rules.length === 0) return results;

    for (const item of items) {
        const ch = normalizeItemCharges(item?.charges);
        if (!ch) continue;
        item.charges = ch;
        if (!rules.includes(ch.recharge_rule)) continue;
        if (ch.current >= ch.max) continue;

        const res = rechargeSingleItem(item, { roller });
        if (res && res.recovered > 0) {
            results.push({
                item,
                ...res,
            });
        }
    }

    return results;
}
