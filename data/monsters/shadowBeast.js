// Shadow Beast Battle Data
// Stats, move types and all battle text for this monster.

import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

export const SHADOW_BEAST_DATA = {
    id: "shadowbeast",
    name: "Shadow Beast",
    roams: true,
    image: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST.idle,
    poses: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST,
    stats: { level: 2, health: 72, power: 19, guard: 0.28, magic: 0.12, gold: 14, xp: 36 },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { lunge: 'precise', slash: 'heavy', engulf: 'sweeping', phase: 'sweeping' },
    defendTypes: { dissipate: 'shifting', absorb: 'shifting', counter: 'angled', reflect: 'hardened' },
    
    // Introduction text when battle begins
    sound: 'shadow',
    arrives: [
        "Your shadow is lying on the road in front of you. It takes you a moment to work out what is wrong with that. The light is in front of you as well.",
        "There is a dark place in the road, like a puddle. You walk around it. When you look again it is still in front of you."
    ],
    introText: "It stands up out of the road, a little at a time, until it is much taller than you are. It has too much arm for one body. It leans on its knuckles, and it turns its head, and it looks at you with its mouth.",
    // What a voice says when it is over. Nobody explains it, and nobody asks.
    lastWords: [
        "It comes apart, and there is a voice, quite an ordinary one, a little out of breath. \"Is somebody minding the shop?\" it says.",
        "It comes apart, and somebody says, \"Tell the children to come in now.\" There is nobody there to have said it.",
        "It comes apart, and a voice says, very politely, \"Sorry. I think that is my seat.\"",
        "It comes apart slowly, from the outside in. \"I only went out for milk,\" says the last of it.",
        "It comes apart. \"Is it Thursday?\" says a voice. It sounds as if a great deal depends on the answer."
    ],
    leaves: [
        "Then there is only the road, and your own shadow, behind you, where it belongs. You check it again a little further on.",
        "There is nothing left on the stones. You stand there for a while with your weapon in your hand, feeling as if you had walked in on something."
    ],
    
    attacks: { any: {
        lunge: [
            'One arm gets longer. It gets thinner as well, until it is hardly more than a line in the air, and the end of the line is moving towards your chest.',
            'It pulls all of itself into one long finger. The rest of it is almost gone. The finger is pointing at your heart, and it is very steady.'
        ],
        slash: [
            'Both of its arms go up, and they grow together into one blade, as long as a door. It holds the blade over its head for a moment. Even a shadow can be heavy.',
            'It stands up as tall as the houses. All the darkness in it runs up into its fists, and the fists are above you now, and they stop going up.'
        ],
        engulf: [
            'It opens out like a cloak. One side of it goes around you on the left, and the other side goes around you on the right, and they are looking for each other.',
            'The dark comes in along the ground, from every side at once. There is still a bit of light where you are standing. It is getting smaller.'
        ],
        phase: [
            'It falls flat on the road, and then the shadow begins to go around you in a circle, quite fast. Arms are coming up out of all of it.',
            'It is gone. There is a ring of darkness on the stones, with you in the middle, and the edge of it has started to swing.'
        ]
    } },
    defends: { any: {
        dissipate: [
            'It falls apart into smoke, and comes back a step further to the left. Then it does it again, to the right. It is never whole for longer than a blink.',
            'It is there, and it isn\'t, and it is there again, somewhere else. If you raise your arm first, it will have moved by the time that it comes down.'
        ],
        absorb: [
            'Holes open in it, and close, and open in other places. You can see the road through them. Wherever you look, that is where the hole is.',
            'It runs like water in a tilted dish, from one side of itself to the other. There is always some of it in front of you. It is never the same part for long.'
        ],
        counter: [
            'It folds one long arm across itself, bent like a roof. A swing will only slide down it. Behind the elbow, in a place about as wide as a coin, you can see something red.',
            'It turns its side to you, all slopes and edges, with nothing flat to hit. There is one thin crack between its arm and its ribs, and the crack stays where it is.'
        ],
        reflect: [
            'The darkness sets, like ice on a bucket. It stands quite still behind it. You tap it with the point of your weapon, and it doesn\'t leave a mark.',
            'It goes hard all over, and it shines, and you can see your own face in it. There is no crack in it anywhere. It would have to be broken like a window.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has turned away from you, towards the darkest corner, and it is drinking. The wounds are closing. It is not a quick drinker.',
            'All the small shadows in the road begin to crawl towards it. It has put its arms down to let them climb up. They are not all there yet.'
        ],
        attackBuff: [
            'It breathes in, and it goes on breathing in. The red in its eyes is getting brighter. It has forgotten about its hands.',
            'It stands with its head back, and it gets a little taller, and a little taller. It isn\'t finished. It isn\'t looking at you.'
        ],
        playerDebuff: [
            'It has put one hand down on YOUR shadow. You feel it in your knees. It has to bend down to do it, and it has to stay bent down.',
            'Something cold is climbing up your legs, slowly. It is coming out of its open hands, and it needs both of them.'
        ]
    },

    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It leans on its knuckles and turns its head from side to side, as if it had lost you. Its chest is wide open.',
        'It has caught its own arm in a crack between the stones, and it is trying to pull it out. For the moment, that is all it is doing.',
        'It is looking at your shadow, and not at you. It puts out a hand, slowly, to see if it will do the same.'
    ],
    flavorText: {
        lowHealth: [
            'Bits of it are blowing away down the road. It is reaching after them with both hands.'
        ],
        playerLowHealth: [
            'You are bleeding. It has stopped, with its arms hanging down, to look at how long your shadow has got.'
        ]
    },
    defeatDialogue: [
        'It goes out from the hands up. The eyes are last, and they look surprised.',
        'It lets go of its shape, a bit at a time. Then there is only some dark on the road, and then there is only the road.',
        'It folds up, quite slowly, like a coat that has slipped off its hook.'
    ],
    victoryDialogue: [
        'It bends down over you, and it puts its shadow on top of yours. They fit.',
        'The last thing that you see is two red eyes. They are not angry. They are only very close.',
        'It stands over you, with its arms hanging down. It seems to be waiting for you to get up and come along.'
    ]
};

/** No two of them are alike. These share everything except what they look like. */
export const SHADOW_BEAST_BURNT_DATA = {
    ...SHADOW_BEAST_DATA,
    key: 'Shadow Beast, burnt',
    image: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_BURNT.idle,
    focus: '65% 5%',
    poses: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_BURNT,
    introText: "It is standing with its head bowed, like somebody waiting to be spoken to. It is black all the way through, like a log at the end of the night, and here and there it is still burning. Only the hands are white."
};
export const SHADOW_BEAST_SMOKE_DATA = {
    ...SHADOW_BEAST_DATA,
    key: 'Shadow Beast, smoke',
    image: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_SMOKE.idle,
    poses: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_SMOKE,
    introText: "The mist in front of you opens two eyes. Then you begin to see the rest of it, and you wish that it had stopped at the eyes. There are hands everywhere. The nearest one is already held out to you."
};

/**
 * One of them is different, and you can only ever meet it once (see data/encounters.js).
 * It goes by the same name, because nobody in the story knows any better.
 */
export const LAMPLIGHTER_DATA = {
    ...SHADOW_BEAST_DATA,
    key: 'Lamplighter',
    image: VISUAL_ASSETS.MONSTERS.LAMPLIGHTER.idle,
    focus: '92% 0%',      // which part of the picture must stay in view: the face and the lantern
    poses: VISUAL_ASSETS.MONSTERS.LAMPLIGHTER,
    stats: { ...SHADOW_BEAST_DATA.stats, health: 84, power: 20, gold: 41, xp: 54 },
    sound: 'pole',
    arrives: ["Something is coming along the road towards you, very slowly. It walks a little way, and it stops, and it reaches up as high as it can. Then it walks a little way further, and it stops again."],
    introText: "It is the same darkness that you have seen before, with the same eyes in it. But this one is carrying a long pole with a hook at the end, and a little lantern hangs from the hook. The lantern is out. It holds the pole very carefully, like something that belongs to its employer.",
    opens: [
        'It lifts the pole up as high as it will go, to a place where there is nothing. It waits there, with its head back.',
        'It is trying to go around you. It has the pole in both hands, and it is only looking at the road.',
        'It says something that could be the name of a street. Then it listens, as if somebody might tell it the way.'
    ],
    taunts: [
        "It lifts the pole up as high as it will go, to a place where there is nothing, and waits, and lowers it again.",
        "It makes a sound that could be the name of a street.",
        "It takes a step to one side. You understand that it is trying to go around you."
    ],
    flavorText: {
        lowHealth: ["It keeps looking back along the road, at all the lamps that it has not lit. It has lowered the pole."],
        fullHealth: ["It does not seem to be angry. It seems to be late."],
        playerLowHealth: ["It bends down to look at you, the way you would look at a wick, to see if there is any more in it."],
        stalemate: ["It moves the pole from one hand to the other."]
    },
    defeatDialogue: ["The pole slips. It reaches up with both hands, and it goes on reaching."],
    victoryDialogue: ["It bends down over you, quite gently, and it breathes in, and it blows."],
    lastWords: null,
    after: 'LampOut'      // his own ending: data/story/road.js
};
