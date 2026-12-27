/**
 * MapData.js - every place in Part 1.
 *
 * x / y         position on the map, in percent
 * labelAbove    puts the name above the marker, where names would overlap
 * connections   roads drawn between places
 * scene(g)      which scene plays when you arrive (depends on what you have done)
 * art, about    picture and text for the left panel
 * focus         which part of the picture small screens keep in view
 * looks         optional: other pictures of the place. Each visit uses a different one.
 *                 sounds = heard there, enter / again = its own lines
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const L = VISUAL_ASSETS.LOCATIONS;

export const MAP_LOCATIONS = {
    ASHEN_ROAD: {
        name: 'Ashen Road', icon: '🛤️', x: 8, y: 76, connections: ['TOWN_SQUARE'], art: L.ASHEN_ROAD,
        about: 'The winding way out of Beggerit. Nobody has walked it since the fires.',
        scene: () => 'RoadRevisit'
    },
    TOWN_SQUARE: {
        name: 'Town Square', icon: '⛲', x: 19, y: 48, connections: ['MERCHANTS_SHOP', 'DROWNED_LANTERN'], art: L.BURNING_SQUARE,
        about: 'Once a bustling center of commerce, still burning in places. This is where you woke up.',
        scene: () => 'SquareRevisit'
    },
    MERCHANTS_SHOP: {
        name: "Merchant's Shop", icon: '🧪', x: 33, y: 22, connections: ['DARK_ALLEY'], art: L.MERCHANT_SHOP,
        about: 'A cramped but well-stocked shop below street level. Ragnor sells, Eliza worries.',
        scene: () => 'ShopHub'
    },
    DROWNED_LANTERN: {
        name: 'The Drowned Lantern', icon: '🍺', x: 34, y: 79, connections: ['DARK_ALLEY'], art: L.TAVERN,
        about: 'A tall, crooked tavern where three lanes meet. The fire is always lit. A safe place to rest.',
        scene: (g) => (g.flag('tavernSeen') ? 'TavernEnter' : 'TavernArrival')
    },
    DARK_ALLEY: {
        name: 'Dark Alley', icon: '🌑', x: 46, y: 50, labelAbove: true, connections: ['BAZAAR_STREETS'], art: L.ALLEY_STEPS,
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
        name: 'The Shattered Bazaar', icon: '⏳', x: 61, y: 50, connections: ['OLD_CHAPEL', 'BUTCHERS_ROW', 'HIDDEN_PASSAGES', 'SHARD_CHAMBER'], art: L.BAZAAR_STREETS,
        about: 'A market stopped between one second and the next. Hundreds of people, and not one of them breathing.',
        scene: (g) => (g.flag('beastSlain') ? (g.flag('bazaarSeen') ? 'BazaarHub' : 'BazaarExploration') : 'MonsterBattle')
    },
    OLD_CHAPEL: {
        name: 'Chapel of Hours', icon: '🔔', x: 66, y: 17, connections: [], art: L.OLD_CHAPEL, focus: '22%',
        about: 'Green light in the windows and a bell that stopped halfway through a stroke.',
        scene: (g) => (g.has('crypt_key') ? 'ChapelRevisit' : g.flag('hoursSolved') ? 'ChapelCrypt' : g.flag('chapelSeen') ? 'ChapelDoor' : 'ChapelArrival')
    },
    BUTCHERS_ROW: {
        name: "Butcher's Row", icon: '🐺', x: 65, y: 83, connections: [], art: L.BUTCHERS_ROW, focus: '72%',
        about: 'The back end of the market. It is on fire, and the fire is standing still.',
        scene: (g) => (g.flag('houndsSlain') ? 'RowRevisit' : 'HoundsApproach')
    },
    HIDDEN_PASSAGES: {
        name: 'Hidden Passages', icon: '🕯️', x: 80, y: 70, connections: ['SHARD_CHAMBER'], art: L.HIDDEN_PASSAGES, focus: '60%',
        about: 'The old drains under the market. It is the only place in the bazaar where anything still moves.',
        scene: (g) => (g.flag('slimeSlain') ? 'PassagesRevisit' : 'AcceptSylasHelp')
    },
    SHARD_CHAMBER: {
        name: 'Shard Chamber', icon: '💠', x: 82, y: 40, connections: ['EAST_GATE'], art: L.SHARD_CHAMBER, focus: '55%',
        about: 'Rock and mist, and two pillars with a chain between them. The light has no window to come from.',
        // The first time you have to walk there. After a fight on the way, carry on from where you were.
        scene: (g) => (g.flag('hallAt') === 'near' ? 'HallFar' : g.flag('hallAt') || g.flag('gateSeen') ? 'ShardGate' : 'HallWalk')
    },
    EAST_GATE: {
        name: 'East Gate', icon: '🌲', x: 93, y: 17, connections: [], art: L.EAST_GATE,
        about: 'The last wall before the forest. The trees on the other side are whispering.',
        scene: () => 'EndSequence'
    }
};
