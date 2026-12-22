/**
 * MapData.js - every place in Part 1.
 *
 * x / y         position on the map, in percent
 * labelAbove    puts the name above the marker, where names would overlap
 * connections   roads drawn between places
 * scene(g)      which scene plays when you arrive (depends on what you have done)
 * art, about    picture and text for the left panel
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const L = VISUAL_ASSETS.LOCATIONS;

export const MAP_LOCATIONS = {
    ASHEN_ROAD: {
        name: 'Ashen Road', icon: '🛤️', x: 8, y: 76, connections: ['TOWN_SQUARE'], art: L.JOURNEY,
        about: 'The winding way out of Beggerit. Nobody has walked it since the fires.',
        scene: () => 'RoadRevisit'
    },
    TOWN_SQUARE: {
        name: 'Town Square', icon: '⛲', x: 19, y: 48, connections: ['MERCHANTS_SHOP', 'DROWNED_LANTERN'], art: L.TOWN_SQUARE,
        about: 'Once a bustling center of commerce, now a haunting reminder of what was lost. This is where you woke up.',
        scene: () => 'SquareRevisit'
    },
    MERCHANTS_SHOP: {
        name: "Merchant's Shop", icon: '🧪', x: 33, y: 22, connections: ['DARK_ALLEY'], art: L.MERCHANT_SHOP,
        about: 'A cramped but well-stocked shop below street level. Ragnor sells, Eliza worries.',
        scene: () => 'ShopHub'
    },
    DROWNED_LANTERN: {
        name: 'The Drowned Lantern', icon: '🍺', x: 34, y: 79, connections: ['DARK_ALLEY'], art: L.TAVERN,
        about: 'A tavern with the fire still lit and nobody left to tend it. A safe place to rest.',
        scene: (g) => (g.flag('tavernSeen') ? 'TavernHub' : 'TavernArrival')
    },
    DARK_ALLEY: {
        name: 'Dark Alley', icon: '🌑', x: 46, y: 50, labelAbove: true, connections: ['BAZAAR_STREETS'], art: L.TOWN_SQUARE,
        about: 'Narrow passages where shadows seem to move of their own accord. The only way through to the bazaar.',
        scene: (g) => (g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle')
    },
    BAZAAR_STREETS: {
        name: 'The Shattered Bazaar', icon: '⏳', x: 61, y: 50, connections: ['OLD_CHAPEL', 'BUTCHERS_ROW', 'HIDDEN_PASSAGES', 'SHARD_CHAMBER'], art: L.BAZAAR_STREETS,
        about: 'A market stopped between one second and the next. Hundreds of people, and not one of them breathing.',
        scene: (g) => (g.flag('beastSlain') ? (g.flag('bazaarSeen') ? 'BazaarHub' : 'BazaarExploration') : 'MonsterBattle')
    },
    OLD_CHAPEL: {
        name: 'Chapel of Hours', icon: '🔔', x: 66, y: 17, connections: [], art: L.OLD_CHAPEL,
        about: 'Green light in the windows and a bell that stopped halfway through a stroke.',
        scene: (g) => (g.has('crypt_key') ? 'ChapelRevisit' : g.flag('hoursSolved') ? 'ChapelCrypt' : g.flag('chapelSeen') ? 'ChapelDoor' : 'ChapelArrival')
    },
    BUTCHERS_ROW: {
        name: "Butcher's Row", icon: '🐺', x: 65, y: 83, connections: [], art: L.BAZAAR_STREETS,
        about: 'The back end of the market. Something has been burning here without any smoke.',
        scene: (g) => (g.flag('houndsSlain') ? 'RowRevisit' : 'HoundsApproach')
    },
    HIDDEN_PASSAGES: {
        name: 'Hidden Passages', icon: '🕯️', x: 80, y: 70, connections: ['SHARD_CHAMBER'], art: L.HIDDEN_PASSAGES,
        about: 'Secret tunnels beneath the bazaar, known only to Sylas and to whatever ate the last person who used them.',
        scene: (g) => (g.flag('slimeSlain') ? 'PassagesRevisit' : 'AcceptSylasHelp')
    },
    SHARD_CHAMBER: {
        name: 'Shard Chamber', icon: '💠', x: 82, y: 40, connections: ['EAST_GATE'], art: L.SHARD_CHAMBER,
        about: "A vast circular hall where the shard's power pulses visibly in the air.",
        scene: () => 'ShardGate'
    },
    EAST_GATE: {
        name: 'East Gate', icon: '🌲', x: 93, y: 17, connections: [], art: L.JOURNEY,
        about: 'The last wall before the forest. The trees on the other side are whispering.',
        scene: () => 'EndSequence'
    }
};
