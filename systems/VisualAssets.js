/**
 * VisualAssets.js - the only place that knows where files live.
 *
 * Every path is resolved from the project root (one folder above this file), so
 * images and sounds load the same way from index.html, screens/game.html,
 * a local server or Vercel.
 *
 * Folders inside Assets/Images:
 *   Characters   people (Characters/Faces: small faces for the corner box)
 *   Monsters     what you fight
 *   Locations    places
 *   Scenes       close-ups a single line can switch to
 *   Items        weapons and potions
 *   UI           icons
 * Five files stay loose in Assets/Images because the HTML pages and BattleLogic.js
 * link to them directly: dice-roll.mp4, goldImg.png, quest.png, sound.png and the tab icon.
 */
const ROOT = new URL('../', import.meta.url);

/** Turn 'Assets/Images/UI/gem.png' into a full URL that works from any page. */
export function asset(path) {
    return new URL(path, ROOT).href;
}

/** A picture, by its folder and name: img('Monsters/RiftTroll.webp') */
const img = (name) => asset(`Assets/Images/${name}`);

export const VISUAL_ASSETS = {
    WEAPONS: {
        RUSTY_KNIFE: img('Items/RustyKnife.png'),
        SHORT_SWORD: img('Items/shortSword.png'),
        STEEL_AXE: img('Items/Steel Axe.png'),
        VOID_REAVER: img('Items/Sword of the Scarlet Roses.jpg')
    },
    CONSUMABLES: {
        HEALTH_POTION: img('Items/health-potion.png')
    },
    CHARACTERS: {
        ELIZA: img('Characters/Eliza.webp'),
        VIAL_IMDALL: img('Characters/ImdallPipe.webp'),
        MERCHANT_RAGNOR: img('Characters/Ragnor.webp'),
        RAGNOR_SMIRK: img('Characters/RagnorSmirk.webp'),
        SYLAS: img('Characters/Sylas.webp'),
        ERASMUS: img('Characters/Erasmus.webp')
    },
    /** Small faces for the box in the corner of the picture. */
    FACES: {
        "V'ial Imdall": img('Characters/Faces/FaceImdall.webp'),
        Ragnor: img('Characters/Faces/FaceRagnor.webp'),
        Eliza: img('Characters/Faces/FaceEliza.webp'),
        'The armoured man': img('Characters/Faces/FaceArmouredMan.webp')
    },
    /** Pictures a single line can switch to: { art: 'HANDS_ASH', content: '...' } */
    SCENES: {
        SHOP_STREET: img('Locations/ShopStreet.webp'),
        SHOP_DOOR: img('Locations/ShopDoor.webp'),
        SHOP_INSIDE: img('Locations/ShopInside.webp'),
        SHOP_COUNTER: img('Locations/ShopCounter.webp'),
        SHOP_SHELVES: img('Locations/ShopShelves.webp'),
        SHOP_DESK: img('Locations/ShopDesk.webp'),
        NIGHT_BUS: img('Scenes/NightBus.webp'),
        RAGNOR_STEPS: img('Locations/RagnorSteps.webp'),
        RAGNOR_CELLAR: img('Locations/RagnorCellar.webp'),
        RAGNOR_BACKROOM: img('Locations/RagnorBackroom.webp'),
        ELIZA_STANDING: img('Characters/ElizaStanding.webp'),
        ELIZA_GRIEF: img('Characters/ElizaGrief.webp'),
        ARMOURED_MAN: img('Characters/ArmouredMan.webp'),
        EMPTY_CHAIR: img('Scenes/EmptyChair.webp'),
        HERBS: img('Scenes/Herbs.webp'),
        COINS: img('Scenes/Coins.webp'),
        AMULET: img('Scenes/Amulet.webp'),
        BAZAAR_CROWD: img('Locations/BazaarCrowd.webp'),
        BAZAAR_MARKET: img('Locations/BazaarMarket.webp'),
        BAZAAR_LANTERNS: img('Locations/BazaarLanterns.webp'),
        VOID: img('Scenes/void.webp'),
        BOOK_CLOSED: img('Scenes/DeskBookClosed.webp'),
        BOOK_OPEN: img('Scenes/DeskBookOpen.webp'),
        BOOK_CROSSED: img('Scenes/BookCrossed.webp'),
        BOOK_GLOWING: img('Scenes/DeskBookGlowing.webp'),
        DESK_GLOWING: img('Scenes/DeskGlowing.webp'),
        HANDS: img('Scenes/Hands.webp'),
        HANDS_ASH: img('Scenes/HandsAsh.webp'),
        HAND_BLACK: img('Scenes/HandBlack.webp'),
        IMDALL_REACH: img('Characters/ImdallReach.webp'),
        IMDALL_PIPE: img('Characters/ImdallPipe.webp'),
        SQUARE_BURNING: img('Locations/SquareBurning.webp'),
        STREET_BURNING: img('Locations/StreetBurning.webp'),
        STREET_SNOW_ASH: img('Locations/StreetRuins.webp'),
        STREET_SNOW_RIFT: img('Locations/StreetSnowRift.webp'),
        STREET_RUINS: img('Locations/StreetRuins.webp')
    },
    /**
     * Small screens show only a strip of the picture. This says how far down that strip sits
     * (0% top, 100% bottom), for pictures whose subject is low in the frame.
     */
    FOCUS: {
        BOOK_CLOSED: '80%', BOOK_OPEN: '42%', BOOK_GLOWING: '42%', DESK_GLOWING: '55%',
        SHOP_COUNTER: '58%', SHOP_DESK: '82%', NIGHT_BUS: '55%',
        ELIZA_GRIEF: '78%', EMPTY_CHAIR: '18%', HERBS: '70%', COINS: '62%', AMULET: '72%', RAGNOR_STEPS: '60%'
    },
    MONSTERS: {
        SHADOW_BEAST: img('Monsters/ShadowBeast.webp'),
        SLIME_BEAST: img('Monsters/SlimeBeast.webp'),
        HELL_HOUNDS: img('Monsters/HellDogs.webp'),
        BLOOD_BEAST: img('Monsters/BloodBeast.webp'),
        RIFT_TROLL: img('Monsters/RiftTroll.webp'),
        SHARD_WARDEN: img('Monsters/ShardWarden.webp')
    },
    LOCATIONS: {
        BOOKSHOP: img('Locations/ShopInside.webp'),
        TOWN_SQUARE: img('Locations/BazaarStreets.webp'),
        BURNING_SQUARE: img('Locations/SquareBurning.webp'),
        JOURNEY: img('Locations/Journey.webp'),
        MERCHANT_SHOP: img('Locations/RagnorCellar.webp'),
        TAVERN: img('Locations/Tavern.webp'),
        BAZAAR_STREETS: img('Locations/BazaarCrowd.webp'),
        BUTCHERS_ROW: img('Locations/BazaarLanterns.webp'),
        OLD_CHAPEL: img('Locations/BazaarStreets_3.webp'),
        HIDDEN_PASSAGES: img('Locations/HiddenPassages.webp'),
        SHARD_CHAMBER: img('Locations/ShardChamber.webp')
    },
    /** Wide pictures (16:9) for the start page. data/parts.js picks one for each part. */
    START: {
        BAZAAR: img('Locations/BazaarWide.webp')
    },
    UI: {
        GEM: img('UI/gem.png')
    }
};