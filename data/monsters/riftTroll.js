// Rift Troll Battle Data - optional fight in the Town Square. Hits hardest in Part 1.

import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

export const RIFT_TROLL_DATA = {
    id: "rifttroll",
    name: "Rift Troll",
    image: VISUAL_ASSETS.MONSTERS.RIFT_TROLL,
    stats: { level: 5, health: 185, power: 39, guard: 0.22, magic: 0.1, gold: 70, xp: 100 },

    attackTypes: { overhead: 'heavy', gouge: 'precise', backhand: 'sweeping', stomp: 'heavy' },
    defendTypes: { hunch: 'hardened', shrug: 'angled', roll: 'shifting' },

    introText: "The digging stops. A troll the size of a cart looks up from the hole with ash to its elbows and a grin with too many rows. Whatever is buried down there, it has decided the two of you cannot both have it.",

    attacks: {
        any: {
            overhead: "Both fists go up. The grin does not move. You are standing exactly where they are going to land.",
            gouge: "One long, filthy claw comes straight at your eye, quick and almost delicate.",
            backhand: "The troll swings a whole arm sideways, clearing the square the way you would clear a table.",
            stomp: "It lifts one foot, and the shadow of it covers you completely."
        }
    },
    defends: {
        any: {
            hunch: "The troll tucks its chin and turns its back, and its back is mostly stone.",
            shrug: "It drops one shoulder so the plates slope away from you. Wide swings will skate off.",
            roll: "With horrible grace it rolls aside, already moving before you have picked a target."
        }
    },
    magics: {
        selfBuff: "It scoops up a handful of glowing ash and eats it. The wounds you gave it begin to close.",
        attackBuff: "It licks rift-light off its knuckles, and the veins in its arms turn blue.",
        playerDebuff: "It breathes on you. You would honestly have preferred the fists."
    },
    flavorText: {
        lowHealth: ["The troll touches its side, looks at its hand, and stops grinning."],
        playerLowHealth: ["The troll starts humming. It thinks this is nearly over."],
        phase: []
    },
    taunts: [
        "It pats the hole in the ground, possessively, without looking away from you.",
        "It picks something out of its teeth. It is a buckle.",
        "The troll cracks each knuckle in turn. It takes a while. There are a lot of them."
    ],
    defeatDialogue: ["The troll sits down hard, looks into its precious hole one last time, and tips over backwards. The ground jumps."],
    victoryDialogue: ["The troll drags you to the hole by one ankle. There is, you notice, already someone in it."]
};
