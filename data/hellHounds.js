// Hell Hounds Battle Data - hold Butcher's Row and the Beast Talisman.

import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

export const HELL_HOUNDS_DATA = {
    id: "hellhounds",
    name: "Hell Hounds",
    image: VISUAL_ASSETS.MONSTERS.HELL_HOUNDS,
    stats: { level: 4, health: 122, power: 30, guard: 0.18, magic: 0.12, gold: 60, xp: 90 },

    attackTypes: { pounce: 'heavy', snap: 'precise', circle: 'sweeping', flame: 'sweeping' },
    defendTypes: { scatter: 'shifting', weave: 'angled', bonewall: 'hardened' },

    introText: "Three sets of ribs step out from behind the butcher's stall, burning green from the inside. The middle one wears a talisman on a chain. They do not bark. They spread out, the way wolves do when they have already agreed on the ending.",

    attacks: {
        any: {
            pounce: "The biggest hound gathers its back legs and launches, all bone and momentum, straight at your chest.",
            snap: "One hound feints left. The other goes for your wrist, jaws closing as neatly as scissors.",
            circle: "They break into a run around you, faster and faster, tightening the ring until there is no safe side to face.",
            flame: "All three throw their heads back. Green fire rolls out across the cobbles in a wide, waist-high wave."
        }
    },
    defends: {
        any: {
            scatter: "The pack bursts apart into smoke and sparks. For a moment there is nothing solid to hit.",
            weave: "They cross in front of one another again and again, so that every line you pick is already closing.",
            bonewall: "The hounds lock shoulder to shoulder, ribs meshing into a single fence of scorched bone."
        }
    },
    magics: {
        selfBuff: "The hounds bend over a bone on the ground and breathe in. Cracks in their ribs seal with green light.",
        attackBuff: "The talisman flashes. The fire inside the pack goes from green to white.",
        playerDebuff: "The howl arrives late, and from inside your own head. Your grip loosens."
    },
    flavorText: {
        lowHealth: ["Only one hound is still burning properly. The other two are being carried by the habit of it."],
        playerLowHealth: ["The pack slows to a walk. They have done this part before."],
        phase: []
    },
    taunts: [
        "The middle hound tilts its head at you like a dog that used to have a name.",
        "Embers drift off the pack and hang in the air, unable to fall while the hour is stopped.",
        "Six empty eye sockets, and every one of them is on your sword arm."
    ],
    defeatDialogue: ["The fire goes out one ribcage at a time. The last hound lies down carefully, turns once, and is only bones."],
    victoryDialogue: ["You go down. They do not eat. They just sit beside you and wait, like good dogs."]
};
