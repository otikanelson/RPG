/**
 * VisualAssets.js - the only place that knows where files live.
 *
 * Every path is resolved from the project root (one folder above this file), so
 * images and sounds load the same way from index.html, screens/game.html,
 * a local server or Vercel.
 *
 * Folders inside Assets/Images:
 *   Characters   people (Characters/Faces: small faces for the corner box, Characters/Tavern: the people in the tavern)
 *   Monsters     what you fight
 *   Locations    places
 *   Scenes       close-ups a single line can switch to
 *   Items        weapons and potions
 *   Tavern       everything in the Drowned Lantern, by its own list: data/story/tavern/pictures.js
 *   UI           icons
 * Five files stay loose in Assets/Images because the HTML pages and BattleLogic.js
 * link to them directly: dice-roll.mp4, goldImg.png, quest.png, sound.png and the tab icon.
 */
import { NAMES as TAVERN_PICTURES, tavernPicture } from '../data/story/tavern/pictures.js';

const ROOT = new URL('../', import.meta.url);

/** Turn 'Assets/Images/UI/gem.png' into a full URL that works from any page. */
export function asset(path) {
    return new URL(path, ROOT).href;
}

/** A picture, by its folder and name: img('Monsters/RiftTroll.webp') */
const img = (name) => asset(`Assets/Images/${name}`);

/** A picture of the tavern, or a placeholder until it is ready: data/story/tavern/pictures.js */
const tavern = (name) => tavernPicture(name, (ready) => img(`Tavern/${ready}.webp`));

/** The four pictures of a monster: poses('TideReaper') */
const poses = (name) => ({
    idle: img(`Monsters/${name}.webp`), attack: img(`Monsters/${name}Attack.webp`),
    defend: img(`Monsters/${name}Defend.webp`), magic: img(`Monsters/${name}Charge.webp`)
});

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
        SYLAS: img('Characters/Sylas.webp'),
        ERASMUS: img('Characters/Erasmus.webp')
    },
    /**
     * The same person with another expression. A line asks for one by name: { show: 'ElizaHappy', content: '...' }
     * Eliza never smiles before Tobin is home (check-story.mjs checks this), and Ragnor only smiles at his own jokes.
     * To add one, put the picture in Characters, and one line here: name: [who it is, picture].
     */
    EXPRESSIONS: {
        RagnorSmirk: ['MerchantRagnor', img('Characters/RagnorSmirk.webp')],
        ElizaHappy: ['Eliza', img('Characters/ElizaHappy.webp')],
        ElizaSmirk: ['Eliza', img('Characters/ElizaSmirk.webp')],
        ElizaWorried: ['Eliza', img('Characters/ElizaWorried.webp')],
        ElizaTired: ['Eliza', img('Characters/ElizaTired.webp')],      // her head on the table: the usual one until Tobin is home
        ElizaGrief: ['Eliza', img('Characters/ElizaGrief.webp')],      // her head on the table: the usual one until Tobin is home
        ElizaAnnoyed: ['Eliza', img('Characters/ElizaAnnoyed.webp')],
        SylasSmirk: ['Sylas', img('Characters/SylasSmirk.webp')],
        SylasAnnoyed: ['Sylas', img('Characters/SylasAnnoyed.webp')],
        ErasmusSmile: ['Erasmus', img('Characters/ErasmusSmile.webp')],
        ErasmusSkeptical: ['Erasmus', img('Characters/ErasmusSkeptical.webp')],
        ErasmusWarning: ['Erasmus', img('Characters/ErasmusWarning.webp')],
        ErasmusAgitated: ['Erasmus', img('Characters/ErasmusAgitated.webp')]
    },
    /** Somebody fighting beside you: flashes across the picture when they strike. */
    ALLIES: {
        Sylas: img('Characters/SylasFight.webp')
    },
    /** Small faces for the box in the corner of the picture. */
    FACES: {
        "V'ial Imdall": img('Characters/Faces/FaceImdall.webp'),
        Ragnor: img('Characters/Faces/FaceRagnor.webp'),
        Eliza: img('Characters/Faces/FaceEliza.webp'),
        // The same faces in another mood: 'Name:happy' when they forgive you, 'Name:cross' when you have been rude.
        'Eliza:happy': img('Characters/Faces/FaceElizaHappy.webp'),
        'Eliza:cross': img('Characters/Faces/FaceElizaAnnoyed.webp'),
        'Sylas:happy': img('Characters/Faces/FaceSylasSmirk.webp'),
        'Sylas:cross': img('Characters/Faces/FaceSylasAnnoyed.webp'),
        Hesta: img('Characters/Faces/FaceHesta.webp'),
        'Nan': tavern('nan-straight'),
        'Pell': tavern('pell-straight'),
        'Dunstan': tavern('dunstan-straight'),
        'Corbet': tavern('corbet-straight'),
        'Sir Emmerich': tavern('emmerich-straight'),
        'Tam Voll': tavern('tam-straight'),
        'Garrick': tavern('garrick-straight'),
        Osk: tavern('osk-straight'),
        Maud: tavern('maud-straight'),
        Wren: tavern('wren-straight'),
        Isolde: tavern('isolde-straight'),
        Corin: tavern('corin-hurt'),
        Sylas: img('Characters/Faces/FaceSylas.webp'),
        Tobin: img('Characters/Faces/FaceTobin.webp'),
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
        HESTA: img('Characters/Hesta.webp'),
        HESTA_CLOSE: img('Characters/HestaClose.webp'),
        TAVERN_OUTSIDE: tavern('outside'),
        TAVERN_BAR: tavern('big-room'),
        TAVERN_COUNTER: tavern('bar'),
        TAVERN_FIRE: tavern('fire'),
        TAVERN_CROWD: tavern('big-room'),
        // The tavern has its own list (see the end of this file). These names are only here for older scenes.
        TAVERN_HESTA: tavern('hesta-kind'),
        TAVERN_NAN: tavern('nan-straight'),
        TAVERN_PELL: tavern('pell-straight'),
        TAVERN_DUNSTAN: tavern('dunstan-straight'),
        TAVERN_CORBET: tavern('corbet-straight'),
        TAVERN_EMMERICH: tavern('emmerich-straight'),
        TAVERN_TAM: tavern('tam-straight'),
        TAVERN_GARRICK: tavern('garrick-straight'),
        ARMOURED_MAN: img('Characters/ArmouredMan.webp'),
        EMPTY_CHAIR: img('Scenes/EmptyChair.webp'),
        HERBS: img('Scenes/Herbs.webp'),
        COINS: img('Scenes/Coins.webp'),
        AMULET: img('Scenes/Amulet.webp'),
        BAZAAR_CROWD: img('Locations/BazaarCrowd.webp'),
        BAZAAR_MARKET: img('Locations/BazaarMarket.webp'),
        BAZAAR_LANTERNS: img('Locations/BazaarLanterns.webp'),
        BAZAAR_TOWER: img('Locations/BazaarTower.webp'),
        BAZAAR_CHILD: img('Locations/BazaarChild.webp'),
        FROZEN_MAN: img('Scenes/FrozenMan.webp'),
        FROZEN_WOMAN: img('Scenes/FrozenWoman.webp'),
        TOBIN_LOOKING: img('Characters/TobinLooking.webp'),
        TOBIN_FALLEN: img('Characters/TobinFallen.webp'),
        SYLAS_HIDDEN: img('Characters/SylasHidden.webp'),
        WAKING: img('Scenes/Waking.webp'),
        SHARD: img('Scenes/Shard.webp'),
        CHAPEL_NAVE: img('Locations/ChapelNave.webp'),
        CHAPEL_RING: img('Locations/ChapelRing.webp'),
        SATCHEL: img('Scenes/AlleySatchel.webp'),
        LETTER: img('Scenes/AlleyLetter.webp'),
        LAMP_MATCH: img('Scenes/LampMatch.webp'),
        LAMP_MAN: img('Scenes/LampMan.webp'),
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
     * Pictures that are a portrait of somebody. While that person is talking, the small face box stays away,
     * because you can already see them. When you add a portrait to SCENES, add it here too.
     */
    PORTRAITS: {
        ELIZA_STANDING: 'Eliza', ELIZA_GRIEF: 'Eliza', TAVERN_HESTA: 'Hesta', HESTA: 'Hesta', HESTA_CLOSE: 'Hesta',
        TAVERN_NAN: 'Nan', TAVERN_PELL: 'Pell', TAVERN_DUNSTAN: 'Dunstan', TAVERN_CORBET: 'Corbet',
        TAVERN_EMMERICH: 'Sir Emmerich', TAVERN_TAM: 'Tam Voll', TAVERN_GARRICK: 'Garrick',
        ARMOURED_MAN: 'The armoured man', TOBIN_LOOKING: 'Tobin', TOBIN_FALLEN: 'Tobin', SYLAS_HIDDEN: 'Sylas',
        IMDALL_REACH: "V'ial Imdall", IMDALL_PIPE: "V'ial Imdall", LAMP_MAN: '?'
    },
    /**
     * Small screens show only a strip of the picture. This says how far down that strip sits
     * (0% top, 100% bottom), for pictures whose subject is low in the frame.
     */
    FOCUS: {
        SHARD: '45%', CHAPEL_NAVE: '40%', CHAPEL_RING: '45%',
        BAZAAR_CHILD: '88%', BAZAAR_TOWER: '18%', FROZEN_MAN: '35%', FROZEN_WOMAN: '35%', TOBIN_LOOKING: '40%', TOBIN_FALLEN: '30%',
        SYLAS_HIDDEN: '55%', WAKING: '72%', LAMP_MAN: '30%', LAMP_MATCH: '25%', SATCHEL: '55%', LETTER: '50%',
        BOOK_CLOSED: '80%', BOOK_OPEN: '42%', BOOK_GLOWING: '42%', DESK_GLOWING: '55%',
        SHOP_COUNTER: '58%', SHOP_DESK: '82%', NIGHT_BUS: '55%',
        ELIZA_GRIEF: '70%', ELIZA_STANDING: '22%', TAVERN_BAR: '70%', TAVERN_FIRE: '60%', EMPTY_CHAIR: '18%', HERBS: '70%', COINS: '62%', AMULET: '72%', RAGNOR_STEPS: '60%'
    },
    MONSTERS: {
        CELLAR_RAT: poses('CellarRat'),
        SHADOW_BEAST: poses('ShadowBeast'),
        SHADOW_BEAST_BURNT: poses('ShadowBeastBurnt'),
        SHADOW_BEAST_SMOKE: poses('ShadowBeastSmoke'),
        LAMPLIGHTER: poses('Lamplighter'),
        HOLLOW_ONES: poses('HollowOnes'),
        WAILING_SHADE: poses('WailingShade'),
        HOOKED_DROWNER: poses('HookedDrowner'),
        TIDE_REAPER: poses('TideReaper'),
        MANY_ARMED_DEAD: poses('ManyArmedDead'),
        DISSOLVED: poses('Dissolved'),
        DISSOLVED_GIANT: poses('DissolvedGiant'),
        DISSOLVED_HEAP: poses('DissolvedHeap'),
        HOUND_FOUR_EYES: poses('HoundFourEyes'),
        HOUND_PALE: poses('HoundPale'),
        BLOOD_BEAST: poses('BloodBeast'),
        RIFT_TROLL: img('Monsters/RiftTroll.webp'),
        SHARD_WARDEN: poses('ShardWarden')
    },
    LOCATIONS: {
        BOOKSHOP: img('Locations/ShopInside.webp'),
        TOWN_SQUARE: img('Locations/StreetRuins.webp'),
        BURNING_SQUARE: img('Locations/SquareBurning.webp'),
        ASHEN_ROAD: img('Locations/AshenRoad.webp'),
        EAST_GATE: img('Locations/EastGate.webp'),
        MERCHANT_SHOP: img('Locations/RagnorCellar.webp'),
        TAVERN: tavern('outside'),
        ALLEY_STEPS: img('Locations/AlleySteps.webp'),
        ALLEY_YARD: img('Locations/AlleyYard.webp'),
        ALLEY_RAIN: img('Locations/AlleyRain.webp'),
        ROAD_MIST: img('Locations/RoadMist.webp'),
        ROAD_ARCH: img('Locations/RoadArch.webp'),
        BAZAAR_STREETS: img('Locations/BazaarCrowd.webp'),
        BUTCHERS_ROW: img('Locations/ButchersRow.webp'),
        OLD_CHAPEL: img('Locations/Chapel.webp'),
        HIDDEN_PASSAGES: img('Locations/Passages.webp'),
        SHARD_CHAMBER: img('Locations/ShardHall.webp')
    },
    /** Wide pictures (16:9) for the start page. data/parts.js picks one for each part. */
    START: {
        BAZAAR: img('Locations/BazaarWide.webp')
    },
    UI: {
        GEM: img('UI/gem.png')
    }
};

// Every picture of the tavern can be used by its file name: { art: 'big-room', cast: ['hesta-bucket'] }
for (const name of TAVERN_PICTURES) Object.defineProperty(VISUAL_ASSETS.SCENES, name, { enumerable: true, get: () => tavern(name) });
