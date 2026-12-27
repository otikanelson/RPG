/**
 * hellHounds.js - what holds Butcher's Row and the Beast Talisman.
 * There were three dogs in the kennel. It does not look the same every time (data/encounters.js: row).
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

const M = VISUAL_ASSETS.MONSTERS;

export const HELL_HOUNDS_DATA = {
    id: 'hellhounds',
    name: 'Hell Hounds',
    image: M.HOUND_FOUR_EYES.idle,
    poses: M.HOUND_FOUR_EYES,
    focus: '30% 30%',
    stats: { level: 4, health: 122, power: 30, guard: 0.18, magic: 0.12, gold: 60, xp: 90 },

    // Once in a fight, sometimes: ten seconds with rings (ui/ActionFight.js). chance: 1 = always.
    action: { burst: 'All of the heads bark at once. It has stopped playing with you, and there is no time left to think.', guard: 'It hides behind its ribs', chance: 1 },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { pounce: 'heavy', snap: 'precise', circle: 'sweeping', flame: 'sweeping' },
    defendTypes: { scatter: 'shifting', weave: 'angled', bonewall: 'hardened' },

    introText: 'There are three names over the kennel door, and one animal in front of it. It has four eyes. Along its back there are other, smaller heads, and one of them is still trying to pant.',

    attacks: { any: {
        pounce: [
            'It gathers all of its back legs under it, and then the whole of it goes up in the air. It hangs there, as big as a horse. The paws are together, and you are under them.',
            'It has climbed up on the kennel roof. It looks down at you, and it lets itself drop, with all of the dogs that are in it.'
        ],
        snap: [
            'The head goes still, and all the eyes agree on something. They are looking at your wrist. The teeth come together like scissors, right there.',
            'One of the small heads shoots out from under the big one, on a long, thin neck. It has only got a few teeth. It has a very good idea of where your ankle is.'
        ],
        circle: [
            'It runs around you, low and quick, and it is so long that the head has nearly reached the tail. Then all of it begins to lean in.',
            'You can hear claws on the left, and you can hear claws on the right, and it is all the same dog. The circle is getting tighter.'
        ],
        flame: [
            'It opens its mouth, and it turns its head while the fire comes out, from one wall to the other. It is burning the whole street, and you are somewhere in it.',
            'Fire runs out of its mouth and along the ground, and it spreads out on both sides, like spilled milk. It is only as high as your belt. It is as wide as the Row.'
        ]
    } },
    defends: { any: {
        scatter: [
            'It steps back into the smoke, and there are eyes on the left, and then on the right, and then behind the kennel. None of them stay long enough to count.',
            'It is jumping from side to side, like a dog that wants to play. Wherever you point your weapon, it has just left.'
        ],
        weave: [
            'It turns its shoulder to you and lowers its head, and everything that you could hit is at a slant. Under the collar, the fur has burned away. It is a very small spot.',
            'It lies down sideways against the wall, and its ribs run down from you like a roof. One rib is broken. You can see in.'
        ],
        bonewall: [
            'It pulls itself in tight. The ribs close over each other, one set, and then another, and then another. You can\'t get a knife between them.',
            'It has put its head down, and behind the head there are only shoulders. It is like looking at a cart with no horse. That needs a hammer.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has lain down to lick the burned place on its side. It is careful about it. The big head does the licking, and the others wait for their turn.',
            'It is chewing on something that it dug up, and its wounds are closing. It is a big bone. It has only just started.'
        ],
        attackBuff: [
            'The talisman at its throat is getting hot, and the smoke around it has turned red. It stands quite still until it is hot enough.',
            'The heads have all begun to growl, one after another, and each of them is louder than the one before. There is one that hasn\'t started yet.'
        ],
        playerDebuff: [
            'It howls, with its nose straight up in the air, and your hand goes loose around the handle. Its throat is bare, and it hasn\'t run out of breath.',
            'The small heads are whining, all together, very high. It hurts your teeth, and it makes you want to put your weapon down. They have their eyes shut.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It puts its head on one side at the sound of your voice, like a dog that used to have a name.',
        'Its tail moves, once, and all of its heads turn around to look at the tail.',
        'It sniffs the air next to you. It seems to be looking for somebody shorter.'
    ],
    flavorText: {
        lowHealth: [
            'Part of it has lain down, and the rest of it is trying to pull it up again.'
        ],
        playerLowHealth: [
            'It slows to a walk, and then it sits. It has done this part before, and it knows that it only has to wait.'
        ]
    },
    taunts: [
        'It puts its head on one side at the sound of your voice, like a dog that used to have a name.',
        'The tail moves, once. You do not think that it meant to do that.',
        'It sniffs the air in front of you. It seems to be looking for somebody shorter.'
    ],
    defeatDialogue: ['It lies down carefully. It turns around once first, as they do, and there is not enough room for all of it, and it moves over.'],
    victoryDialogue: ['You go down. It does not eat you. It sits down beside you and waits, the way that it was taught to.']
};

export const HELL_HOUNDS_PALE_DATA = {
    ...HELL_HOUNDS_DATA,
    key: 'Hell Hounds, pale',
    image: M.HOUND_PALE.idle,
    poses: M.HOUND_PALE,
    focus: '55% 45%',
    introText: 'One dog comes out of the smoke with its head hanging nearly to the ground. You can see the legs of the others behind it. You wait for them to come out as well. After a while you understand that those legs are also its own.'
};
