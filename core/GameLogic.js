/**
 * GameLogic.js - the player's live state and the rules for changing it.
 *
 * It never touches the page. Anything on screen subscribes with onChange() and
 * redraws itself, which is why the numbers can no longer drift apart.
 */
import { getItem } from '../data/ItemRegistry.js';

export const XP_PER_LEVEL = 100;

const freshState = () => ({
    stats: { health: 100, maxHealth: 100, gold: 50, xp: 0, level: 1 },
    inventory: {
        weapons: ['rusty_knife'],
        armor: ['leather_cloak'],
        consumables: { minor_health: 2 },
        quest: [],
        equippedWeapon: 'rusty_knife',
        equippedArmor: { head: null, chest: 'leather_cloak', accessory: null }
    },
    flags: {},                                   // story choices, e.g. { brand: 'light' }
    map: { current: null, discovered: [], visited: [], objective: '', looks: {} },
    knownMoves: {},                              // monster moves you have already seen
    tally: { light: 0, shadow: 0, fights: 0, perfect: 0, defeats: 0 },
    // How tired of you people are. Nobody says so out loud; it shows in what they say and sell.
    annoyed: { Ragnor: 0, Eliza: 0 },
    browsed: 0,                                  // times the shop was opened and nothing was bought
    nudge: 0,                                    // small difficulty change from the casual questions
    encounter: { monster: null, to: null },      // what has found you on the road
    roads: { quiet: 0, met: 0, justMet: false, rare: false },
    playSeconds: 0
});

export class GameLogic {
    constructor() {
        this.listeners = new Set();
        Object.assign(this, freshState());
    }

    // ---------- lifecycle ----------
    reset() { this.importState(freshState()); }

    exportState() {
        const { stats, inventory, flags, map, knownMoves, tally, annoyed, browsed, nudge, encounter, roads, playSeconds } = this;
        return JSON.parse(JSON.stringify({ stats, inventory, flags, map, knownMoves, tally, annoyed, browsed, nudge, encounter, roads, playSeconds }));
    }

    importState(state) {
        const base = freshState();
        for (const key of Object.keys(base)) {
            const saved = state?.[key];
            this[key] = saved && typeof saved === 'object'
                ? { ...base[key], ...JSON.parse(JSON.stringify(saved)) }
                : saved ?? base[key];
        }
        this.changed();
    }

    onChange(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
    changed() { this.listeners.forEach((fn) => fn(this)); }

    // ---------- story ----------
    flag(name) { return this.flags[name]; }
    setFlags(flags) { Object.assign(this.flags, flags); this.changed(); }

    /**
     * Add to (or take from) somebody's annoyance: annoy({ Ragnor: 1 }). It never goes below 0.
     * Returns what the player should be told: [{ who, before, now }] for everybody who changed.
     */
    annoy(changes) {
        const told = [];
        for (const [who, amount] of Object.entries(changes)) {
            const before = this.annoyed[who] || 0;
            const now = Math.max(0, before + amount);
            this.annoyed[who] = now;
            if (now !== before) told.push({ who, before, now });
        }
        this.changed();
        return told;
    }

    /** The casual questions change how hard enemies hit: about 4% each, 12% at most either way. Returns the change. */
    addNudge(amount) {
        const before = this.nudge;
        this.nudge = Math.max(-0.12, Math.min(0.12, before + amount));
        return this.nudge - before;
    }

    /** Why this item is being kept from you, or null when it is for sale. */
    withheld(id) {
        const rule = getItem(id)?.withheld;
        return rule && !this.has(id) && this.annoyed[rule.by] >= rule.from ? rule.reason(this) : null;
    }

    /**
     * Called when the shop window closes. Looking without buying is fine twice; the third time
     * it starts to annoy Ragnor. It only counts when you could have bought something.
     */
    leftShop(bought, couldBuy) {
        if (bought) { this.browsed = 0; return []; }
        if (!couldBuy) return [];
        this.browsed += 1;
        return this.browsed === 3 || this.browsed === 6 ? this.annoy({ Ragnor: 1 }) : [];
    }

    // ---------- equipment ----------
    get weapon() { return getItem(this.inventory.equippedWeapon) || getItem('rusty_knife'); }

    get armorPieces() {
        return Object.values(this.inventory.equippedArmor).filter(Boolean).map(getItem).filter(Boolean);
    }
    get defense() { return this.armorPieces.reduce((sum, a) => sum + (a.defense || 0), 0); }
    get evasion() { return this.armorPieces.reduce((sum, a) => sum + (a.evasion || 0), 0); }

    equip(id) {
        const item = getItem(id);
        if (!item || !this.has(id)) return false;
        if (item.type === 'weapon') this.inventory.equippedWeapon = id;
        else if (item.type === 'armor') this.inventory.equippedArmor[item.slot] = id;
        else return false;
        this.changed();
        return true;
    }

    unequipArmor(slot) {
        this.inventory.equippedArmor[slot] = null;
        this.changed();
    }

    // ---------- inventory ----------
    has(id) {
        const { weapons, armor, quest, consumables } = this.inventory;
        return weapons.includes(id) || armor.includes(id) || quest.includes(id) || (consumables[id] || 0) > 0;
    }

    count(id) { return this.inventory.consumables[id] || 0; }

    addItem(id, quantity = 1) {
        const item = getItem(id);
        if (!item) return false;
        if (item.type === 'consumable') {
            this.inventory.consumables[id] = this.count(id) + quantity;
        } else {
            const bag = { weapon: 'weapons', armor: 'armor', quest: 'quest' }[item.type];
            if (this.inventory[bag].includes(id)) return false;
            this.inventory[bag].push(id);
        }
        this.changed();
        return true;
    }

    removeConsumable(id) {
        if (this.count(id) < 1) return false;
        this.inventory.consumables[id] -= 1;
        this.changed();
        return true;
    }

    /** Drink a healing potion outside or inside battle. Returns HP restored. */
    drink(id) {
        const item = getItem(id);
        if (item?.effect?.type !== 'heal' || this.stats.health >= this.stats.maxHealth) return 0;
        if (!this.removeConsumable(id)) return 0;
        return this.heal(item.effect.value);
    }

    buy(id) {
        const item = getItem(id);
        if (!item?.cost) return { success: false, error: 'That is not for sale.' };
        if (this.withheld(id)) return { success: false, error: this.withheld(id) };
        if (item.type !== 'consumable' && this.has(id)) return { success: false, error: `You already own the ${item.name}.` };
        if (this.stats.gold < item.cost) {
            return { success: false, error: `Not enough gold. You need ${item.cost - this.stats.gold} more.` };
        }
        this.stats.gold -= item.cost;
        this.addItem(id);
        return { success: true, item };
    }

    // ---------- numbers ----------
    /** Lose exactly this much health. Armor is already counted by the battle maths. */
    loseHealth(amount, minimum = 0) {
        this.stats.health = Math.max(minimum, this.stats.health - Math.round(amount));
        this.changed();
    }

    heal(amount) {
        const before = this.stats.health;
        this.stats.health = Math.min(this.stats.maxHealth, before + Math.round(amount));
        this.changed();
        return this.stats.health - before;
    }

    modifyGold(amount) {
        this.stats.gold = Math.max(0, this.stats.gold + amount);
        this.changed();
    }

    /** Extra XP carries over. Returns how many levels were gained. */
    addExperience(amount) {
        let gained = 0;
        this.stats.xp += amount;
        while (this.stats.xp >= XP_PER_LEVEL) {
            this.stats.xp -= XP_PER_LEVEL;
            this.stats.level += 1;
            this.stats.maxHealth += 10;
            this.stats.health = this.stats.maxHealth;
            gained += 1;
        }
        this.changed();
        return gained;
    }
}

const gameLogic = new GameLogic();
export default gameLogic;