// Rift Troll Battle Data - optional fight in the Town Square. Hits hardest in Part 1.

import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

export const RIFT_TROLL_DATA = {
    id: "rifttroll",
    name: "Rift Troll",
    image: VISUAL_ASSETS.MONSTERS.RIFT_TROLL,
    stats: { level: 5, health: 185, power: 39, guard: 0.22, magic: 0.1, gold: 70, xp: 100 },

    // Once in a fight, sometimes: ten seconds with rings (ui/ActionFight.js). chance: 1 = always.
    action: { burst: 'It climbs out of the hole, and it isn\'t grinning any more. It comes at you with both fists, and there is no time left to think.', guard: 'It turns its back, and its back is stone', chance: 1 },

    attackTypes: { overhead: 'heavy', gouge: 'precise', backhand: 'sweeping', stomp: 'heavy' },
    defendTypes: { hunch: 'hardened', shrug: 'angled', roll: 'shifting' },

    introText: "The digging stops. A troll the size of a cart looks up from the hole with ash to its elbows and a grin with too many rows. Whatever is buried down there, it has decided the two of you cannot both have it.",

    attacks: { any: {
        overhead: [
            'Both fists go up. The grin does not move. The fists are blocking out the sky, and you are standing exactly where they are going to land.',
            'It has picked up a cart, with the wheels still turning, and it is holding it over its head. It is looking down at you, to see if you are ready.'
        ],
        gouge: [
            'One long, filthy claw comes straight at your eye. It is quick, and almost delicate. It is how you get the last olive out of a jar.',
            'It puts one finger behind its thumb, and it bends down to your height. It is going to flick you, right in the middle of the chest, like a crumb.'
        ],
        backhand: [
            'It swings a whole arm sideways, all the way across the square, the way that you would clear a table. A cart goes past you. The arm is behind the cart.',
            'It has a long beam in its hands, and it holds it at one end and turns. The other end goes around at the height of your belt, and it takes the shop signs with it.'
        ],
        stomp: [
            'It lifts one foot, and the shadow of the foot covers all of you. You can read the name of a shop on the sole.',
            'It jumps. You would not have thought that it could. The whole square goes quiet while it is up there.'
        ]
    } },
    defends: { any: {
        hunch: [
            'It tucks in its chin and turns its back on you, and its back is mostly stone. There is moss on it. Somebody has carved a heart into it, a long time ago, and it hardly left a mark.',
            'It sits down in the hole, and pulls a flagstone over its head like a blanket. It is a good, thick flagstone.'
        ],
        shrug: [
            'It drops one shoulder, so that all the plates slope away from you. Wide swings will skate off. There is a buckle stuck between two of the plates, and the skin around it is soft.',
            'It holds a door in front of it, leaning it back against its knees. Everything will slide off a door like that. Nobody has covered the keyhole.'
        ],
        roll: [
            'It rolls to one side, horribly gracefully, and then it rolls to the other. It is moving before you have picked a place.',
            'It is hopping from foot to foot, with its fists up, like a man at a fair. It has seen that somewhere. It is annoyingly good at it.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has scooped up a handful of glowing ash, and it is eating it. The cuts are closing while it chews. It chews everything very well.',
            'It is packing mud into its wounds, and patting it flat with both hands. It has run out of mud, and it is digging for some more.'
        ],
        attackBuff: [
            'It is licking the rift-light off its knuckles, one at a time, and the veins in its arms are turning blue. It has five more to go.',
            'It takes a deep breath, and its arms get thicker. It takes another one. It is holding up a finger to tell you to wait.'
        ],
        playerDebuff: [
            'It breathes on you. Your eyes water, and your knees go. It is a long breath, with a lot in it, and it is leaning on its hands to get it all out.',
            'It has started to sing. You feel all of your strength leave you, to get away from it. It has its eyes shut, and there is another verse.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It is patting the edge of the hole in the ground, to make sure that it is still there.',
        'It picks something out of its teeth, and holds it up to the light. It is a buckle.',
        'It is cracking its knuckles, one after another. It takes a while. There are a lot of them, and it needs both hands.'
    ],
    flavorText: {
        lowHealth: [
            'It touches its side, and it looks at its hand, and it has stopped grinning. It is still looking at the hand.'
        ],
        playerLowHealth: [
            'It has started to hum. It has turned halfway back to its hole. It thinks that this is over.'
        ]
    },
    taunts: [
        "It pats the hole in the ground, possessively, without looking away from you.",
        "It picks something out of its teeth. It is a buckle.",
        "The troll cracks each knuckle in turn. It takes a while. There are a lot of them."
    ],
    defeatDialogue: ["The troll sits down hard, looks into its precious hole one last time, and tips over backwards. The ground jumps."],
    victoryDialogue: ["The troll drags you to the hole by one ankle. There is an empty place at the end of a row. It puts you down in it, and then it puts you straight."]
};
