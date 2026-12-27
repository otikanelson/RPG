/**
 * GameLogic.js - the player's live state and the rules for changing it.
 *
 * It never touches the page. Anything on screen subscribes with onChange() and
 * redraws itself, which is why the numbers can no longer drift apart.
 */
import { getItem } from '../data/ItemRegistry.js';

export const XP_PER_LEVEL = 100;

/**
 * What dying costs. The first death since you last slept only costs the potions you used.
 * After that each one is a scar: less maximum health, and some gold, until you sleep at the tavern.
 * Every fifth death of the game takes a little maximum health for good. Both have a limit.
 */
export const DEATH = { scar: 0.05, maxScars: 5, gold: 0.1, lastingEvery: 5, lasting: 5, maxLasting: 20 };
/** How much dearer things get for each time that you annoyed the seller, and the most that they will add. */
export const GRUDGE_PRICE = { step: 0.25, max: 0.75 };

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
    falls: { sinceRest: 0, scars: 0, scarHealth: 0, lasting: 0 },
    browsed: 0,                                  // times the shop was opened and nothing was bought
    nudge: 0,                                    // small difficulty change from the casual questions
    encounter: { monster: null, to: null },      // what has found you on the road
    roads: { quiet: 0, met: 0, justMet: false, rare: false, safe: 0 },
    notes: { list: [], seen: 0, linked: [] },    // what the journal has in it, and which notes were put together: data/journal.js
    folk: {},                                    // the people in the tavern: how well you know each one (systems/Talking.js)
    suspicion: {},                               // what you think of people, 0 to 4. Only the player changes it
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
        const { stats, inventory, flags, map, knownMoves, tally, annoyed, falls, browsed, nudge, encounter, roads, notes, folk, suspicion, playSeconds } = this;
        return JSON.parse(JSON.stringify({ stats, inventory, flags, map, knownMoves, tally, annoyed, falls, browsed, nudge, encounter, roads, notes, folk, suspicion, playSeconds }));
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

    /** Write something down. It is kept even before you own the journal. Returns true the first time. */
    addNote(id) {
        if (this.notes.list.includes(id)) return false;
        this.notes.list.push(id);
        this.changed();
        return true;
    }

    readNotes() { this.notes.seen = this.notes.list.length; this.changed(); }

    /** What you think of somebody: suspect({ Corbet: 2 }). From 0 (nothing odd) to 4 (I am sure). The player picks the thought. */
    suspect(changes) {
        for (const [who, amount] of Object.entries(changes)) this.suspicion[who] = Math.max(0, Math.min(4, (this.suspicion[who] || 0) + amount));
        this.changed();
    }

    /** Two notes from the journal belong together. Remember it. Returns true the first time. */
    linkNotes(id) {
        if (this.notes.linked.includes(id)) return false;
        this.notes.linked.push(id);
        this.changed();
        return true;
    }
    linked(id) { return this.notes.linked.includes(id); }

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
        const missing = getItem(id)?.missing?.(this);
        if (missing) return missing;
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

    /** Something from the story leaves your bag, for example when you give it to somebody. */
    removeQuest(id) {
        if (!this.inventory.quest.includes(id)) return false;
        this.inventory.quest = this.inventory.quest.filter((other) => other !== id);
        this.changed();
        return true;
    }

    removeConsumable(id) {
        if (this.count(id) < 1) return false;
        if (getItem(id)?.endless) return true;       // it never gets empty
        this.inventory.consumables[id] -= 1;
        this.changed();
        return true;
    }

    /** Drink a healing potion outside or inside battle. Returns HP restored. */
    drink(id) {
        const item = getItem(id);
        // Some of them only get you back on your feet: effect: { upTo: 0.5 } = never above half of your health.
        const top = Math.floor(this.stats.maxHealth * (item?.effect?.upTo || 1));
        if (item?.effect?.type !== 'heal' || this.stats.health >= top) return 0;
        if (!this.removeConsumable(id)) return 0;
        return this.heal(Math.min(item.effect.value, top - this.stats.health));
    }

    /** Who sells it: Ragnor has the weapons and armor, Eliza makes the potions. */
    seller(id) { return getItem(id)?.type === 'consumable' ? 'Eliza' : 'Ragnor'; }

    /** The price for you. People who dislike you charge more. */
    price(id) {
        const grudge = Math.min(GRUDGE_PRICE.max, this.annoyed[this.seller(id)] * GRUDGE_PRICE.step);
        return Math.ceil((getItem(id)?.cost || 0) * (1 + grudge));
    }

    buy(id) {
        const item = getItem(id);
        if (!item?.cost) return { success: false, error: 'That is not for sale.' };
        if (this.withheld(id)) return { success: false, error: this.withheld(id) };
        if (item.type !== 'consumable' && this.has(id)) return { success: false, error: `You already own the ${item.name}.` };
        const cost = this.price(id);
        if (this.stats.gold < cost) {
            return { success: false, error: `Not enough gold. You need ${cost - this.stats.gold} more.` };
        }
        this.stats.gold -= cost;
        this.addItem(id);
        return { success: true, item };
    }

    // ---------- dying ----------
    /** Count a death and take what it costs. Returns { health, gold, lasting } so that the player can be told. */
    die() {
        const f = this.falls;
        const paid = { health: 0, gold: 0, lasting: 0 };
        this.tally.defeats += 1;
        f.sinceRest += 1;
        if (f.sinceRest > 1) {
            paid.gold = Math.floor(this.stats.gold * DEATH.gold);
            this.stats.gold -= paid.gold;
            if (f.scars < DEATH.maxScars) {
                paid.health = Math.round((this.stats.maxHealth + f.scarHealth) * DEATH.scar);
                f.scars += 1;
                f.scarHealth += paid.health;
            }
        }
        if (this.tally.defeats % DEATH.lastingEvery === 0 && f.lasting < DEATH.maxLasting) {
            paid.lasting = DEATH.lasting;
            f.lasting += paid.lasting;
        }
        this.stats.maxHealth -= paid.health + paid.lasting;
        this.stats.health = Math.min(this.stats.health, this.stats.maxHealth);
        this.changed();
        return paid;
    }

    /** A night's sleep closes the scars: all of them in a bed, or only some of them. Returns the maximum health that came back. */
    mend(howMany = Infinity) {
        const { scars, scarHealth } = this.falls;
        const closed = Math.min(scars, howMany);
        const back = scars ? Math.round((scarHealth * closed) / scars) : 0;
        this.stats.maxHealth += back;
        Object.assign(this.falls, { sinceRest: closed < scars ? 1 : 0, scars: scars - closed, scarHealth: scarHealth - back });
        this.changed();
        return back;
    }

    // ---------- numbers ----------
    /** Lose exactly this much health. Armor is already counted by the battle maths. */
    loseHealth(amount, minimum = 0) {
        this.stats.health = Math.max(minimum, this.stats.health - Math.round(amount));
        this.changed();
    }

    /** over: this much more than the maximum is allowed. It lasts until you lose it. */
    heal(amount, over = 0) {
        const before = this.stats.health;
        this.stats.health = Math.max(before, Math.min(this.stats.maxHealth + over, before + Math.round(amount)));
        this.changed();
        return this.stats.health - before;
    }

    modifyGold(amount) {
        this.stats.gold = Math.max(0, this.stats.gold + amount);
        this.changed();
    }

    /** You only go up a level when you sleep. Until then the bar is full, and nothing is lost. This many levels are waiting. */
    get waiting() { return Math.floor(this.stats.xp / XP_PER_LEVEL); }

    /** Returns true when there is now one more level waiting for you to sleep. */
    addExperience(amount) {
        const before = this.waiting;
        this.stats.xp += amount;
        this.changed();
        return this.waiting > before;
    }

    /** A night's sleep, in a bed or on a bench. Returns how many levels you went up. */
    levelUp() {
        const gained = this.waiting;
        this.stats.xp -= gained * XP_PER_LEVEL;
        this.stats.level += gained;
        this.stats.maxHealth += gained * 10;
        this.changed();
        return gained;
    }
}

const gameLogic = new GameLogic();
export default gameLogic;