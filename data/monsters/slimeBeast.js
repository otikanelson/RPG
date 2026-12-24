/**
 * slimeBeast.js - what is on the floor of Sylas's cache. It used to be a slime. It is worse now:
 * flesh and bone that have come apart, and are trying to go back together.
 * It does not look the same every time (data/encounters.js: cache).
 * The key is still "Slime Beast", so that older saved games keep working.
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

const M = VISUAL_ASSETS.MONSTERS;

export const SLIME_BEAST_DATA = {
    id: 'slimebeast',
    key: 'Slime Beast',
    name: 'The Dissolved',
    image: M.DISSOLVED.idle,
    poses: M.DISSOLVED,
    focus: '50% 22%',
    stats: { level: 3, health: 108, power: 25, guard: 0.34, magic: 0.12, gold: 30, xp: 70 },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { slam: 'heavy', spit: 'precise', engulf: 'sweeping', bounce: 'heavy' },
    defendTypes: { absorb: 'shifting', deflect: 'angled', split: 'angled', harden: 'hardened' },

    introText: 'It has no edges. It is meat, and it is loose, and there are bones moving about inside it like spoons in a drawer. A skull comes up near the top and looks at you. It has been looking for somewhere to stay.',

    attacks: {
        any: {
            slam: 'It draws itself up against the ceiling, all of it, and holds itself there. You hear it begin to let go.',
            spit: 'Something long and white slides to the front of it and points itself at you. It is a shin bone. It has been sharpened by all the others.',
            engulf: 'It lies down flat and spreads out along the floor on both sides of you, quite slowly, like a cloth being laid.',
            bounce: 'It pulls every bone it has into one lump at the front, and the lump comes forward.'
        }
    },
    defends: {
        any: {
            absorb: 'It goes soft. Anything you put into it now will only be kept.',
            deflect: 'A row of ribs comes up under the surface and turns over, all at the same slant.',
            split: 'It comes apart down the middle to let you through. The two halves are holding hands.',
            harden: 'All the skulls come to the front, side by side. There are more than you had thought.'
        }
    },
    magics: {
        selfBuff: 'It finds a piece of itself on the floor and picks it up. It tries it in three different places before it fits.',
        attackBuff: 'The bones inside it begin to knock together, faster and faster, until it is one sound.',
        playerDebuff: 'It breathes out. It is warm and sweet, like a kitchen, and your knees do not want to hold you.'
    },
    flavorText: {
        lowHealth: ['It has started to leave parts of itself behind. It keeps going back for them.'],
        fullHealth: ['A hand comes up out of it, feels about in the air, and goes back in.'],
        playerLowHealth: ['It makes room. You can see the place where you would go.'],
        stalemate: ['It has stopped moving. All of the bones inside it have turned to face you.']
    },
    taunts: [
        'A jaw opens somewhere in the middle of it. Then a different one, lower down, finishes the word.',
        'It has some of the coins stuck in it. They come up to the surface, one by one, and go under again.',
        'You step back, and it steps back too, a moment later, as if it were learning.'
    ],
    defeatDialogue: ['It stops trying. You can see it happen. It goes slack from the top down, and the bones settle, and there is only a wet floor.'],
    victoryDialogue: ['It closes over your face, and it is not cold at all. The last thing you feel is somebody taking hold of your hand.']
};

export const DISSOLVED_GIANT_DATA = {
    ...SLIME_BEAST_DATA,
    key: 'Slime Beast, giant',
    image: M.DISSOLVED_GIANT.idle,
    poses: M.DISSOLVED_GIANT,
    focus: '60% 20%',
    introText: 'It has made itself a hand, and it is very proud of the hand. It puts it down on the stones in front of you, one finger at a time. The rest of it hangs down behind the hand and drips, and somewhere in the drips there are teeth.'
};

export const DISSOLVED_HEAP_DATA = {
    ...SLIME_BEAST_DATA,
    key: 'Slime Beast, heap',
    image: M.DISSOLVED_HEAP.idle,
    poses: M.DISSOLVED_HEAP,
    focus: '45% 55%',
    introText: 'It is a heap, about as high as your chest, and it is breathing. There is a face near the top of it, the size of a child\'s and as smooth as soap. The face has been waiting for somebody to come down the stairs.'
};
