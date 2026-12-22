/**
 * VisualAssets.js - the only place that knows where files live.
 *
 * Every path is resolved from the project root (one folder above this file), so
 * images and sounds load the same way from index.html, screens/game.html,
 * a local server or Vercel.
 */
const ROOT = new URL('../', import.meta.url);

/** Turn 'Assets/Images/x.png' into a full URL that works from any page. */
export function asset(path) {
    return new URL(path, ROOT).href;
}

const img = (name) => asset(`Assets/Images/${name}`);

export const VISUAL_ASSETS = {
    WEAPONS: {
        RUSTY_KNIFE: img('RustyKnife.png'),
        SHORT_SWORD: img('shortSword.png'),
        STEEL_AXE: img('Steel Axe.png'),
        VOID_REAVER: img('Sword of the Scarlet Roses.jpg')
    },
    CONSUMABLES: {
        HEALTH_POTION: img('health-potion.png')
    },
    CHARACTERS: {
        ELIZA: img('Eliza.webp'),
        VIAL_IMDALL: img("V'ial Imdall.jpg"),
        MERCHANT_RAGNOR: img('MerchantRagnor.webp'),
        SYLAS: img('Sylas.webp'),
        ERASMUS: img('Erasmus.webp')
    },
    MONSTERS: {
        SHADOW_BEAST: img('ShadowBeast.webp'),
        SLIME_BEAST: img('SlimeBeast.webp'),
        HELL_HOUNDS: img('HellDogs.webp'),
        BLOOD_BEAST: img('BloodBeast.webp'),
        RIFT_TROLL: img('RiftTroll.webp'),
        SHARD_WARDEN: img('ShardWarden.webp')
    },
    LOCATIONS: {
        BOOKSHOP: img('ArcaneBook.webp'),
        TOWN_SQUARE: img('BazaarStreets.webp'),
        JOURNEY: img('Journey.webp'),
        MERCHANT_SHOP: img('MerchantRagnor.webp'),
        TAVERN: img('Tavern.webp'),
        BAZAAR_STREETS: img('BazaarStreets_2.webp'),
        OLD_CHAPEL: img('BazaarStreets_3.webp'),
        HIDDEN_PASSAGES: img('HiddenPassages.webp'),
        SHARD_CHAMBER: img('ShardChamber.webp')
    },
    UI: {
        GOLD_ICON: img('goldImg.png'),
        BACKPACK: img('backpack.png'),
        GEM: img('gem.png'),
        INVENTORY: img('inventory.png')
    }
};
