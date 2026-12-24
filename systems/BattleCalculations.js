/**
 * BattleCalculations.js - every number and rule in combat, in one place.
 * Want to rebalance the game? This file and each monster's `stats` line are all you need.
 */

/** Three stances, three actions each. Switching stance is how you get a different answer. */
export const STANCES = {
    offensive: {
        name: 'Offensive', actions: ['Heavy Slash', 'Deep Thrust', 'Block'], damage: 1.15, hit: -0.05, taken: 1.15,
        description: 'Hits hardest, takes a little more. The only stance that can Block.'
    },
    balanced: {
        name: 'Balanced', actions: ['Light Slash', 'Counter', 'Dodge'], damage: 1.0, hit: 0.05, taken: 1.0,
        description: 'No weaknesses. Counter turns any attack around, if it works.'
    },
    defensive: {
        name: 'Defensive', actions: ['Quick Slice', 'Parry', 'Dodge'], damage: 0.9, hit: 0.1, taken: 0.85,
        description: 'Softer hits, less damage taken. The only stance that can Parry.'
    }
};

/** beats: the attack or guard type this action is the perfect answer to. */
export const ACTIONS = {
    'Heavy Slash': { kind: 'attack', damage: 1.3, hit: 0.76, beats: 'hardened', hint: 'Breaks Hardened guards' },
    'Deep Thrust': { kind: 'attack', damage: 1.15, hit: 0.84, beats: 'angled', hint: 'Breaks Angled guards' },
    'Quick Slice': { kind: 'attack', damage: 0.9, hit: 0.9, beats: 'shifting', hint: 'Breaks Shifting guards' },
    'Light Slash': { kind: 'attack', damage: 1.0, hit: 0.9, beats: null, hint: 'Reliable. Builds Focus on a hit' },
    'Block': { kind: 'defend', beats: 'heavy', hint: 'Stops Heavy attacks' },
    'Parry': { kind: 'defend', beats: 'precise', hint: 'Stops Precise attacks' },
    'Dodge': { kind: 'defend', beats: 'sweeping', hint: 'Stops Sweeping attacks' },
    'Counter': { kind: 'defend', beats: null, hint: 'Risky. Strikes back at anything' }
};

/**
 * Chosen by the answer to Imdall's first question (story flag "difficulty").
 * ease: how much softer the enemy hits per lost attempt, and the most it can soften.
 */
export const DIFFICULTIES = {
    hard: { name: 'Not too tough', health: 1.05, power: 1.08, ease: 0.08, easeMax: 0.32 },
    veryHard: { name: 'strong enough', health: 1.15, power: 1.2, ease: 0.05, easeMax: 0.15 },
    brutal: { name: 'Resistant', health: 1.25, power: 1.36, ease: 0, easeMax: 0 }
};

export const TYPE_NAMES = {
    heavy: 'Heavy attack', precise: 'Precise attack', sweeping: 'Sweeping attack',
    hardened: 'Hardened guard', angled: 'Angled guard', shifting: 'Shifting guard',
    magic: 'Magic'
};

/** How well each weapon suits each stance (damage multiplier). */
export const WEAPON_STANCE = {
    dagger: { offensive: 0.9, balanced: 1.05, defensive: 1.15 },
    sword: { offensive: 1.0, balanced: 1.15, defensive: 1.0 },
    axe: { offensive: 1.1, balanced: 0.95, defensive: 0.85 }
};

export const MAX_FOCUS = 3;

/** The amulet's power, spent when Focus is full. The Soulbrand choice decides its shape. */
export const RIFT_STRIKES = {
    light: { name: 'Radiant Strike', damage: 2.0, healShare: 0.18, hint: 'Cannot miss. Heals you' },
    shadow: { name: 'Umbral Strike', damage: 2.7, costShare: 0.05, hint: 'Cannot miss. Costs a little health' }
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export class BattleCalculations {
    constructor(rng = Math.random) { this.rng = rng; }

    chance(p) { return this.rng() < p; }
    roll(min, max) { return min + Math.floor(this.rng() * (max - min + 1)); }

    hitChance(actionName, player, stance) {
        return clamp(ACTIONS[actionName].hit + STANCES[stance].hit, 0.3, 0.98);
    }

    playerDamage(player, stance, multiplier, { force = 0, weakened = false, exposed = false } = {}) {
        const weapon = player.weapon;
        let damage = weapon.damage + this.roll(1, 6) + (player.stats.level - 1) * 2 + force;
        damage *= multiplier * STANCES[stance].damage * WEAPON_STANCE[weapon.weaponType][stance];
        if (weakened) damage *= 0.75;
        if (exposed) damage *= 1.5;
        return Math.max(1, Math.round(damage));
    }

    monsterDamage(monster, player, stance, multiplier = 1) {
        const raw = (monster.power + this.roll(0, monster.level + 2)) * multiplier * STANCES[stance].taken;
        return Math.max(1, Math.round(raw - player.defense));
    }

    dodgeChance(player, stance) {
        const byWeapon = { dagger: 0.08, sword: 0, axe: -0.1 }[player.weapon.weaponType];
        return clamp(0.5 + byWeapon + player.evasion + (stance === 'defensive' ? 0.08 : 0), 0.2, 0.9);
    }

    counterChance(player) {
        const byWeapon = { dagger: 0.02, sword: 0.12, axe: 0 }[player.weapon.weaponType];
        return clamp(0.46 + byWeapon, 0.2, 0.85);
    }

    /** Best stance for a weapon, used as the default pick. */
    bestStance(weaponType) {
        return Object.entries(WEAPON_STANCE[weaponType]).sort((a, b) => b[1] - a[1])[0][0];
    }
}

export default BattleCalculations;
