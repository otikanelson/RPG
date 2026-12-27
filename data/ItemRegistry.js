/**
 * ItemRegistry.js - the single source of truth for every item.
 * The shop, the inventory, the battle system and the story all read from here.
 *
 * type:   weapon | armor | consumable | quest
 * cost:   price in the shop (leave out if it can't be bought)
 * withheld: who refuses to sell it once they are annoyed enough, and what you are told
 * missing: (g) => why there are none in the shop at the moment, or null when there are
 */
import { VISUAL_ASSETS as A } from '../systems/VisualAssets.js';

export const ITEM_REGISTRY = {
    // === WEAPONS === (weaponType picks the battle text and the best stance)
    rusty_knife: {
        name: 'Rusty Knife', type: 'weapon', weaponType: 'dagger', damage: 8,
        description: 'Old and pitted, but sharper than it looks.', image: A.WEAPONS.RUSTY_KNIFE
    },
    short_sword: {
        name: 'Short Sword', type: 'weapon', weaponType: 'sword', damage: 11, cost: 30,
        description: 'A reliable iron blade preferred by scouts. Good for countering.', image: A.WEAPONS.SHORT_SWORD
    },
    steel_axe: {
        name: 'Steel Axe', type: 'weapon', weaponType: 'axe', damage: 14, cost: 50,
        withheld: { by: 'Ragnor', from: 2, reason: (g) => `Ragnor won't sell you this. ${g.flag('threatened') ? 'You talked about stealing from him.' : g.flag('greedy') ? 'You put a price on his son.' : 'You have worn out his patience.'}` },
        description: 'Heavy and demanding, built to split shields. Slow to dodge with.', image: A.WEAPONS.STEEL_AXE
    },
    void_reaver: {
        name: 'Void Reaver', type: 'weapon', weaponType: 'sword', damage: 18,
        description: 'Dark red, from one end to the other. Now and then it hums. It seems to know the tune.', image: A.WEAPONS.VOID_REAVER
    },

    // === ARMOR ===
    leather_cloak: {
        name: 'Leather Cloak', type: 'armor', slot: 'chest', defense: 1, icon: '🧥',
        description: 'Offers mild protection from physical blows.'
    },
    leather_vest: {
        name: 'Leather Vest', type: 'armor', slot: 'chest', defense: 3, cost: 25, icon: '🛡️',
        description: 'Cured hide. Takes the edge off most hits.'
    },
    iron_helm: {
        name: 'Iron Helm', type: 'armor', slot: 'head', defense: 2, cost: 30, icon: '🪖',
        description: 'Dented on the left side. Better the helm than you.'
    },
    shadow_pendant: {
        name: 'Shadow Pendant', type: 'armor', slot: 'accessory', defense: 0, evasion: 0.12, icon: '🌑',
        description: 'Slightly blurs your outline. Dodges succeed more often.'
    },

    // === CONSUMABLES ===
    minor_health: {
        name: 'Minor Health Potion', type: 'consumable', cost: 10, effect: { type: 'heal', value: 25 },
        description: 'Restores 25 HP.', image: A.CONSUMABLES.HEALTH_POTION
    },
    major_health: {
        name: 'Major Health Potion', type: 'consumable', cost: 25,
        withheld: { by: 'Eliza', from: 2, reason: (g) => `Eliza won't sell you this. ${g.flag('saidDead') ? 'You told her that her brother is dead.' : g.flag('elizaHeard') ? 'She knows whose coins you are carrying.' : g.flag('satInChair') ? "You sat in Tobin's chair." : 'You asked what her brother was worth.'}` }, effect: { type: 'heal', value: 60 },
        description: 'Restores 60 HP.', image: A.CONSUMABLES.HEALTH_POTION
    },
    ragnor_bottle: {
        name: 'The Bottle That Doesn\'t Stop', type: 'consumable', endless: true, effect: { type: 'heal', value: 15, upTo: 0.5 },
        description: 'Restores 15 HP, but never above half of your health. It never gets empty. Eliza made it when she was nine.', image: A.CONSUMABLES.HEALTH_POTION
    },
    elixir_of_force: {
        name: 'Elixir of Force', type: 'consumable', cost: 20, effect: { type: 'force', value: 4 }, icon: '🔥',
        // Eliza only makes it while her brother is at home. If he dies, there is none in the whole of Part 1.
        missing: (g) => (g.flag('tobin') === 'saved' && !g.flag('tobinDead') ? null
            : g.notes.list.includes('tobin') && !g.flag('tobinDead') ? 'There are none left. Eliza has not made any since her brother went out for bread.'
                : 'There is only an empty place on the shelf.'),
        description: 'Battle only. +4 damage on every hit until the fight ends.'
    },

    erasmus_glass: {
        name: "Erasmus's Glass", type: 'consumable', effect: { type: 'force', value: 4 }, icon: '🥃',
        description: 'Battle only. +4 damage on every hit until the fight ends. He only liked to hold it.'
    },

    // === QUEST ITEMS ===
    journal: {
        name: 'Journal', type: 'quest', icon: '📓', opens: 'journal',
        description: 'A small brown book from Erasmus. What matters gets written down in it by itself. Open it with the book at the top, or press J.'
    },
    crypt_key: {
        name: 'Crypt Key', type: 'quest', icon: '🗝️',
        description: 'An ornate, heavy key cold to the touch. One half of the way into the Shard Chamber.'
    },
    beast_talisman: {
        name: 'Beast Talisman', type: 'quest', icon: '🐺',
        description: 'Emits a faint growl when held close. The other half.'
    },
    small_shoe: {
        name: 'A Small Shoe', type: 'quest', icon: '👞',
        description: 'The left one. There is a drop of candle wax on the toe.'
    },
    arcane_shard: {
        name: 'First Arcane Shard', type: 'quest', icon: '💠',
        description: 'Warm, and heavier than it should be. It seems to know your name.'
    }
};

export function getItem(id) {
    const item = ITEM_REGISTRY[id];
    if (!item) {
        console.error(`Item "${id}" is not in ITEM_REGISTRY.`);
        return null;
    }
    return { id, ...item };
}

/** Picture for an item card: real art when there is some, otherwise its icon. */
export function itemArt(item, className) {
    return item.image
        ? `<img src="${item.image}" alt="" class="${className}">`
        : `<span class="${className} item-icon" aria-hidden="true">${item.icon || '◆'}</span>`;
}

export const MERCHANT_STOCK = {
    MerchantRagnor: {
        name: 'Merchant Ragnor',
        /** What he says depends on how tired of you he is. */
        greeting: (g) => (g.annoyed.Ragnor >= 2 ? 'Be quick.'
            : g.annoyed.Ragnor === 1 ? 'You know where everything is. You have looked at it enough.'
            : 'Mind the third step. Mind the bottles. Mind me, if you like.'),
        items: ['short_sword', 'steel_axe', 'leather_vest', 'iron_helm', 'minor_health', 'major_health', 'elixir_of_force']
    }
};