/**
 * encounters.js - who can find you when you travel on the world map, and how often.
 * The rules are in systems/Encounters.js. The scenes are in data/story/road.js.
 *
 * To add a monster: describe it in data/monsters/roadMonsters.js, list it in systems/BattleDialogue.js,
 * and give it a line here. weight = how common it is. from = the player level it starts at.
 */
export const ENCOUNTERS = {
    chance: 0.4,            // for each trip on the map
    quietAtMost: 3,         // after this many quiet trips something always finds you
    road: [
        { monster: 'Shadow Beast', weight: 1.5 },
        { monster: 'Shadow Beast, burnt', weight: 1.5 },
        { monster: 'Shadow Beast, smoke', weight: 1.5 },
        { monster: 'Hollow Ones', weight: 3 },
        { monster: 'Wailing Shade', weight: 3 },
        { monster: 'Hooked Drowner', weight: 3, from: 2 },
        { monster: 'Tide Reaper', weight: 3, from: 2 },
        { monster: 'Many-Armed Dead', weight: 2, from: 3 }
    ],
    // The first fight of the game, in the Dark Alley.
    alley: [
        { monster: 'Shadow Beast', weight: 1 },
        { monster: 'Shadow Beast, burnt', weight: 1 },
        { monster: 'Shadow Beast, smoke', weight: 1 },
        { monster: 'Hollow Ones', weight: 1 },
        { monster: 'Wailing Shade', weight: 1 }
    ],
    // The empty streets between the crowd in the bazaar and the great hall.
    hall: [
        { monster: 'Hollow Ones', weight: 2 },
        { monster: 'Wailing Shade', weight: 2 },
        { monster: 'Tide Reaper', weight: 2, from: 2 },
        { monster: 'Many-Armed Dead', weight: 3, from: 3 },
        { monster: 'Shadow Beast', weight: 1 },
        { monster: 'Shadow Beast, smoke', weight: 1 }
    ],
    // Butcher's Row, and the cache under the bazaar: the same fight, but it does not always look the same.
    row: [
        { monster: 'Hell Hounds', weight: 1 },
        { monster: 'Hell Hounds, pale', weight: 1 }
    ],
    cache: [
        { monster: 'Slime Beast', weight: 2 },
        { monster: 'Slime Beast, giant', weight: 1 },
        { monster: 'Slime Beast, heap', weight: 1 }
    ],
    // Comes once in a whole game, or never. It takes the place of an ordinary encounter.
    rare: { monster: 'Lamplighter', chance: 0.22, afterMeetings: 1 }
};
