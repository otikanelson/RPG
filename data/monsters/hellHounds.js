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

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { pounce: 'heavy', snap: 'precise', circle: 'sweeping', flame: 'sweeping' },
    defendTypes: { scatter: 'shifting', weave: 'angled', bonewall: 'hardened' },

    introText: 'There are three names over the kennel door, and one animal in front of it. It has four eyes. Along its back there are other, smaller heads, and one of them is still trying to pant.',

    attacks: {
        any: {
            pounce: 'It gathers its back legs under it. There are more of them than there should be, and all of them push at once.',
            snap: 'The head goes still, and the eyes agree on something. It is looking at your wrist.',
            circle: 'It begins to walk around you, low and quick, dragging its side along the walls. There is no longer anywhere to stand that it is not next to.',
            flame: 'It opens its mouth, and goes on opening it, and there is a red light at the back of the throat. It takes a wide, slow breath in.'
        }
    },
    defends: {
        any: {
            scatter: 'It steps back into the smoke. The smoke has eyes in several places now, and you do not know which ones belong to it.',
            weave: 'It turns its shoulder to you and lowers its head. Everything that you could hit is suddenly at a slant.',
            bonewall: 'It pulls itself in tight. You hear the ribs close over each other, one set, and then another, and then another.'
        }
    },
    magics: {
        selfBuff: 'It bends down and licks the burned place on its side. It is careful, the way that dogs are careful with each other. The place closes.',
        attackBuff: 'The talisman at its throat goes hot. All of the eyes go the same color.',
        playerDebuff: 'It howls. It is three howls, and they are not quite together, and your hand goes loose around the handle.'
    },
    flavorText: {
        lowHealth: ['Part of it has lain down. The rest is still trying to fight, and has to drag it.'],
        playerLowHealth: ['It slows to a walk. It has done this part before.'],
        phase: []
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
