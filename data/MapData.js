/**
 * MapData.js - every place in Part 1.
 *
 * spot          where it is drawn on the paper map (Assets/Images/UI/MapBeggerit.webp): [middle, foot, width, height],
 *               in map units. The map is 1600 across and 960 down. The name is written under the foot
 * shift         moves the name to the side, where two names would touch
 * landmark      true = its name is on the map from the beginning, but you can only walk there once you have found it
 * scene(g)      which scene plays when you arrive (depends on what you have done)
 * art, about    picture and text for the left panel
 * focus         which part of the picture small screens keep in view
 * looks         optional: other pictures of the place. Each visit uses a different one.
 *                 sounds = heard there, enter / again = its own lines
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const L = VISUAL_ASSETS.LOCATIONS;

/** How big the paper map is, in map units. */
export const MAP_SIZE = { width: 1600, height: 960 };

/**
 * The streets between the places, in map units. The map picture shows them all. The ones that you have walked are drawn over in red.
 * The Drowned Lantern stands where three lanes meet: one to the square, one to the alley, and one out to the East Gate and the forest.
 */
export const ROADS = [
    ['ASHEN_ROAD', 'TOWN_SQUARE', 'M120 602 C132 597 168 576 190 572 C212 568 229 577 250 577 C271 577 295 572 318 572 C341 572 367 572 390 575 C413 578 444 589 455 592'],
    ['TOWN_SQUARE', 'MERCHANTS_SHOP', 'M455 592 C457 580 460 543 468 520 C476 497 492 475 505 455 C518 435 538 408 545 398'],
    ['TOWN_SQUARE', 'DROWNED_LANTERN', 'M455 592 C472 602 526 642 560 655 C594 668 627 664 660 670 C693 676 720 684 760 690 C800 696 853 706 900 704 C947 702 1017 681 1040 676'],
    ['MERCHANTS_SHOP', 'DARK_ALLEY', 'M545 398 C552 402 574 411 590 420 C606 429 627 436 640 450 C653 464 663 496 668 505'],
    ['DARK_ALLEY', 'DROWNED_LANTERN', 'M668 505 C673 517 681 556 700 575 C719 594 750 608 780 618 C810 628 848 628 880 632 C912 636 943 633 970 640 C997 647 1028 670 1040 676'],
    ['DARK_ALLEY', 'BAZAAR_STREETS', 'M668 505 C675 499 698 485 712 470 C726 455 724 430 752 415 C780 400 859 386 880 380'],
    ['BAZAAR_STREETS', 'OLD_CHAPEL', 'M880 380 C882 367 892 323 890 300 C888 277 869 258 866 240 C863 222 869 198 870 190'],
    ['BAZAAR_STREETS', 'BUTCHERS_ROW', 'M880 380 C881 390 889 422 888 440 C887 458 876 471 872 490 C868 509 866 542 865 552'],
    ['BAZAAR_STREETS', 'HIDDEN_PASSAGES', 'M880 380 C892 385 930 401 950 412 C970 423 986 430 1000 445 C1014 460 1029 491 1035 500'],
    ['BAZAAR_STREETS', 'SHARD_CHAMBER', 'M880 380 C893 377 935 364 960 362 C985 360 1005 365 1030 366 C1055 367 1095 368 1108 368'],
    ['HIDDEN_PASSAGES', 'SHARD_CHAMBER', 'M1035 500 C1042 493 1069 473 1080 460 C1091 447 1097 435 1102 420 C1107 405 1107 377 1108 368'],
    ['DROWNED_LANTERN', 'EAST_GATE', 'M1040 676 C1050 679 1078 693 1100 692 C1122 691 1147 676 1170 672 C1193 668 1227 669 1238 668']
];

export const MAP_LOCATIONS = {
    ASHEN_ROAD: {
        name: 'Ashen Road', spot: [122, 610, 84, 66], art: L.ASHEN_ROAD,
        about: 'The winding way out of Beggerit. Nobody has walked it since the fires.',
        scene: () => 'RoadRevisit'
    },
    TOWN_SQUARE: {
        name: 'Town Square', spot: [455, 624, 124, 80], art: L.BURNING_SQUARE,
        about: 'Once a bustling center of commerce, still burning in places. This is where you woke up.',
        scene: () => 'SquareRevisit'
    },
    MERCHANTS_SHOP: {
        name: "Merchant's Shop", spot: [540, 410, 100, 86], art: L.MERCHANT_SHOP,
        about: 'A cramped but well-stocked shop below street level. Ragnor sells, Eliza worries.',
        scene: () => 'ShopHub'
    },
    DROWNED_LANTERN: {
        name: 'The Drowned Lantern', spot: [1040, 700, 112, 150], shift: -32, art: L.TAVERN,
        about: 'A tall, crooked tavern where three lanes meet. The fire is always lit. A safe place to rest.',
        scene: (g) => (g.flag('tavernSeen') ? 'TavernEnter' : 'TavernArrival')
    },
    DARK_ALLEY: {
        name: 'Dark Alley', spot: [668, 566, 120, 134], shift: -12, art: L.ALLEY_STEPS,
        about: 'Narrow passages where shadows seem to move of their own accord. The only way through to the bazaar.',
        looks: [
            {
                art: L.ALLEY_STEPS, focus: '20%', sounds: ['wind', 'creak'],
                enter: 'You start up the alley. It climbs, on steps that were never quite the same height. One window is lit at the top. You keep your eyes on it the whole way, and it does not get any closer.',
                again: 'This time the alley goes uphill.'
            },
            {
                art: L.ALLEY_YARD, focus: '55%', sounds: ['wind', 'upstairs'],
                enter: 'You start down the alley, and it opens into a yard between tall houses. There are lights in some of the windows. You call out. Nobody comes to the glass, but on one of the floors above you somebody stops walking.',
                again: 'This time the alley opens into a yard, with tall houses all the way around it.'
            },
            {
                art: L.ALLEY_RAIN, focus: '75%', sounds: ['drip', 'wind'],
                enter: 'You start down the alley. It has been raining here, and nowhere else. There is a light behind every door, and there is no sound from any of them. There is only the water coming off the roofs.',
                again: 'This time the alley is wet, as if the rain had stopped when it heard you coming.'
            }
        ],
        scene: (g) => (g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle')
    },
    BAZAAR_STREETS: {
        name: 'The Shattered Bazaar', spot: [880, 438, 232, 136], art: L.BAZAAR_STREETS,
        about: 'A market stopped between one second and the next. Hundreds of people, and not one of them breathing.',
        scene: (g) => (g.flag('beastSlain') ? (g.flag('bazaarSeen') ? 'BazaarHub' : 'BazaarExploration') : 'MonsterBattle')
    },
    OLD_CHAPEL: {
        name: 'Chapel of Hours', spot: [874, 198, 112, 130], art: L.OLD_CHAPEL, focus: '22%',
        about: 'Green light in the windows, and four stone saints who look after the hours.',
        scene: (g) => (g.has('crypt_key') ? 'ChapelRevisit' : g.flag('hoursSolved') ? 'ChapelCrypt' : g.flag('chapelSeen') ? 'ChapelDoor' : 'ChapelArrival')
    },
    BUTCHERS_ROW: {
        name: "Butcher's Row", spot: [866, 586, 120, 110], shift: 14, art: L.BUTCHERS_ROW, focus: '72%',
        about: 'The back end of the market. It is on fire, and the fire is standing still.',
        scene: (g) => (g.flag('houndsSlain') ? 'RowRevisit' : 'HoundsApproach')
    },
    HIDDEN_PASSAGES: {
        name: 'Hidden Passages', spot: [1035, 512, 70, 62], art: L.HIDDEN_PASSAGES, focus: '60%',
        about: 'The old drains under the market. The water in them has never stopped.',
        scene: (g) => (g.flag('slimeSlain') ? 'PassagesRevisit' : 'AcceptSylasHelp')
    },
    SHARD_CHAMBER: {
        name: 'Shard Chamber', spot: [1108, 376, 104, 124], art: L.SHARD_CHAMBER, focus: '55%',
        about: 'Rock and mist, and two pillars with a chain between them. The light has no window to come from.',
        // The first time you have to walk there. After a fight on the way, carry on from where you were.
        scene: (g) => (g.flag('hallAt') === 'near' ? 'HallFar' : g.flag('hallAt') || g.flag('gateSeen') ? 'ShardGate' : 'HallWalk')
    },
    EAST_GATE: {
        name: 'East Gate', spot: [1238, 696, 112, 116], shift: 46, landmark: true, art: L.EAST_GATE,
        about: 'The last wall before the forest. The trees on the other side are whispering.',
        scene: () => 'EndSequence'
    }
};
