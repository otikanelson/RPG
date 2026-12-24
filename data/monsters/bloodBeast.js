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

    attackTypes: { hammer: 'heavy', spear: 'precise', thresh: 'sweeping', smother: 'heavy' },
    defendTypes: { clot: 'hardened', coil: 'angled', liquefy: 'shifting' },

    introText: "It is carrying a hill of skulls on its back, and on every skull there is a candle, and all of them are lit. The blood runs down between them like wax, and over its head, and off its chin. It has been bent over for so long that it has to turn sideways to look at you.",

    attacks: {
        any: {
            hammer: "It lifts one arm right off the ground, higher than you would have thought it could, and the blood runs back along it to the shoulder.",
            spear: "It puts one long finger out in front of it, and closes one eye. It is choosing a place on you.",
            thresh: "It swings its whole weight to one side, and the arm goes with it, along the floor, from one wall to the other.",
            smother: "It rears up. Every candle on it leans back, and then it begins to come down."
        }
    },
    defends: {
        any: {
            clot: "The blood on it goes dark, and then it goes dull. You could knock on it.",
            coil: "It turns its shoulder to you. The blood is running so fast there that anything you put against it will slide.",
            liquefy: "It sinks down into the red on the floor, until you are not sure which part of it is the beast."
        }
    },
    magics: {
        selfBuff: "The blood on the floor stops, and thinks about it, and begins to run back up.",
        attackBuff: "All of the candles burn up at once, and the wax boils.",
        playerDebuff: "The skulls open their mouths, all together, and breathe out. Half of your strength goes out with the draught."
    },
    flavorText: {
        lowHealth: [
            "The candles are going out, one at a time, from the bottom. It keeps reaching back to feel for them.",
            "It slips in its own blood, and it takes a long time to get its hands under it."
        ],
        playerLowHealth: ["It bends down close. There is one skull on its shoulder that has no candle yet."],
        phase: []
    },
    taunts: [
        "Something drips on your neck. You do not look up.",
        "It holds quite still for a moment, so that none of the flames will go out.",
        "It goes around the altar without ever turning its back on the key."
    ],
    defeatDialogue: ["It goes down on its elbows, slowly, so as not to spill anything. Then all of the candles go out together, and you hear it breathe out in the dark."],
    victoryDialogue: ["You are lying on your back. It is leaning over you with great care, and it is holding a candle."]
};
