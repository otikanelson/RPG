// Blood Beast Battle Data - guards the Crypt Key in the Old Chapel.
// "any" text is used for every weapon. Add sword/axe/dagger blocks to be more specific.

import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

export const BLOOD_BEAST_DATA = {
    id: "bloodbeast",
    name: "Blood Beast",
    image: VISUAL_ASSETS.MONSTERS.BLOOD_BEAST,
    stats: { level: 4, health: 138, power: 31, guard: 0.26, magic: 0.18, gold: 45, xp: 80 },

    attackTypes: { hammer: 'heavy', spear: 'precise', thresh: 'sweeping', smother: 'heavy' },
    defendTypes: { clot: 'hardened', coil: 'angled', liquefy: 'shifting' },

    introText: "The thing under the altar unfolds. It was several people once, and it has not finished deciding which one to be. Tentacles drag wet lines across the flagstones as every one of its mouths finds the same breath.",

    attacks: {
        any: {
            hammer: "The Blood Beast knots three tentacles into one club of muscle and hauls it up towards the rafters, right above your head.",
            spear: "A single tentacle draws back, thins, and hardens to a point. It is aiming at your throat, and it is in no hurry.",
            thresh: "Every limb whips outward at once, a low red scythe that covers the whole nave from wall to wall.",
            smother: "The beast rears back and simply lets its full weight fall towards you like a collapsing wall."
        }
    },
    defends: {
        any: {
            clot: "Its hide darkens and sets. In a breath, wet flesh has become something closer to brick.",
            coil: "Tentacles wrap around the body in a slick, slanted lattice. A clumsy cut would slide right off.",
            liquefy: "The beast sags and runs, its outline flowing out of the way of anything slow."
        }
    },
    magics: {
        selfBuff: "Old blood lifts out of the cracks in the floor and crawls back into the beast.",
        attackBuff: "The beast's many hearts fall into one rhythm. You can hear it from here, and it is getting faster.",
        playerDebuff: "All of its mouths speak one word together. Your arms suddenly remember every hour you have been awake."
    },
    flavorText: {
        lowHealth: [
            "The beast is leaking in places it cannot close. Two of its faces have already shut their eyes.",
            "It staggers against a pew and the pew breaks. So, very nearly, does the beast."
        ],
        playerLowHealth: ["The beast smells how close you are. Its mouths begin, horribly, to smile."],
        phase: []
    },
    taunts: [
        "One of its faces mouths the word 'help'. The others hush it.",
        "Wax drips from the hanging candles and stops halfway down, waiting for time to start again.",
        "The beast circles the altar without ever turning its back on the key."
    ],
    defeatDialogue: ["The beast folds inward, and keeps folding, until only a dark stain and a long, grateful sigh are left."],
    victoryDialogue: ["The last thing you see is one of the beast's quieter faces, looking sorry about it."]
};
