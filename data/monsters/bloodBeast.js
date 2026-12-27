// Blood Beast Battle Data - guards the Crypt Key in the Old Chapel.
// "any" text is used for every weapon. Add sword/axe/dagger blocks to be more specific.

import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

export const BLOOD_BEAST_DATA = {
    id: "bloodbeast",
    name: "Blood Beast",
    image: VISUAL_ASSETS.MONSTERS.BLOOD_BEAST.idle,
    poses: VISUAL_ASSETS.MONSTERS.BLOOD_BEAST,
    focus: '50% 25%',
    stats: { level: 6, health: 280, power: 56, guard: 0.26, magic: 0.18, gold: 60, xp: 110, stubborn: true },

    // Its second life: the words stop, and the rings begin (ui/ActionFight.js).
    action: {
        second: 'It goes down on its elbows, and all of the candles go out at once. You can hear it breathing in the dark.\n\nThen one of them lights again. And then another one. It has shaken half of the skulls off its back, and it isn\'t bent over any more. It is a great deal faster than it was.',
        roar: 'All of the candles burn up at once',
        guard: 'It hides behind its arm',
        throws: { shape: 'skull', text: 'It throws the skulls! Hit them!' }
    },

    attackTypes: { hammer: 'heavy', spear: 'precise', thresh: 'sweeping', smother: 'heavy' },
    defendTypes: { clot: 'hardened', coil: 'angled', liquefy: 'shifting' },

    music: 'boss',
    introText: "It is carrying a hill of skulls on its back, and on every skull there is a candle, and all of them are lit. The blood runs down between them like wax, and over its head, and off its chin. It has been bent over for so long that it has to turn sideways to look at you.",

    attacks: { any: {
        hammer: [
            'It lifts one arm off the ground, higher than you would have thought it could, and the blood runs back along it to the shoulder. The fist is as big as a barrel. It has stopped going up.',
            'It puts both of its hands together over its head, and all the skulls slide back. It is going to use them the way that you would use a hammer.'
        ],
        spear: [
            'It puts one long finger out in front of it, and closes one eye. It is choosing a place on you. It has chosen it. The finger is on its way.',
            'One thin stream of blood stands up out of the floor and goes hard, like a needle. The point is turning until it finds your heart.'
        ],
        thresh: [
            'It swings its whole weight to one side, and the arm goes with it, along the floor, from one wall to the other. The benches go first.',
            'It lays both of its arms down flat on the stones, one on each side of the chapel, and begins to pull them together. Everything between them is coming along.'
        ],
        smother: [
            'It rears up. Every candle on it leans back. For a moment there is a hill standing over you, and then the hill begins to fall.',
            'It climbs up on the altar and leans out over you, further and further, until nothing is holding it back. You are looking at the underside of it, and the underside is getting closer.'
        ]
    } },
    defends: { any: {
        clot: [
            'The blood on it goes dark, and then it goes dull, and then it cracks like old paint. Under the cracks, it is thicker still. You could knock on it.',
            'It lets the wax run down over its arms and go cold. It is as thick as a loaf by now. Scratching at it won\'t do.'
        ],
        coil: [
            'It turns its shoulder to you. The blood is running so fast there that everything will slide off sideways. In one place it runs around a small dark hole.',
            'It has pushed all the skulls up on one side, like the scales of a fish. They all slope down. One of them has lost its jaw, and you can see through to the skin.'
        ],
        liquefy: [
            'It sinks down into the red on the floor. A hand comes up here, and a shoulder comes up over there, and they never stay up for long.',
            'It is running off its own bones and climbing back on, first at the front, and then at the back. You would have to hit it between two drips.'
        ]
    } },
    magics: {
        selfBuff: [
            'The blood on the floor stops, and thinks about it, and begins to run back up. It has only got as far as the elbows.',
            'It is lighting its candles again, one from the other, with a shaking hand. A wound closes for each of them. There are still a lot of dark ones.'
        ],
        attackBuff: [
            'The candles are all growing taller, and the wax has begun to boil. It is bent right down, to let the fire get to its back.',
            'It is whispering to the skulls, one after another, and each of them starts to glow. There are more of them that it hasn\'t spoken to.'
        ],
        playerDebuff: [
            'The skulls open their mouths, one row after another, and breathe out. Your strength is going out with the draught. The bottom row hasn\'t begun yet.',
            'It has dipped its finger in the blood, and it is drawing you on the floor. The legs are done, and you can\'t feel yours very well.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It is holding quite still, with its neck stretched out, so that none of the flames will go out.',
        'Some wax has run into its eye. It is feeling about for the wall with one hand.',
        'A skull has fallen off its back and rolled away, and it has turned to see where it went.'
    ],
    flavorText: {
        lowHealth: [
            'The candles are going out, one at a time, from the bottom. It is reaching back with both arms to feel for them.'
        ],
        playerLowHealth: [
            'It bends down close to look at you. There is one skull on its shoulder that has no candle yet. It isn\'t in a hurry.'
        ]
    },
    taunts: [
        "Something drips on your neck. You do not look up.",
        "It holds quite still for a moment, so that none of the flames will go out.",
        "It goes around the altar without ever turning its back on the key."
    ],
    defeatDialogue: ["It goes down on its elbows, slowly, so as not to spill anything. Then all of the candles go out together, and you hear it breathe out in the dark."],
    victoryDialogue: ["You are lying on your back. It is leaning over you with great care, and it is holding a candle."]
};
