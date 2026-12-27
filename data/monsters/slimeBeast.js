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

    // Once in a fight, sometimes: ten seconds with rings (ui/ActionFight.js). chance: 1 = always.
    action: { burst: 'It has found all of its bones. They are coming at you together, and there is no time left to think.', guard: 'The skulls close in front of it', chance: 0.5 },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { slam: 'heavy', spit: 'precise', engulf: 'sweeping', bounce: 'heavy' },
    defendTypes: { absorb: 'shifting', deflect: 'angled', split: 'angled', harden: 'hardened' },

    introText: 'It has no edges. It is meat, and it is loose, and there are bones moving about inside it like spoons in a drawer. A skull comes up near the top and looks at you. It has been looking for somewhere to stay.',

    attacks: { any: {
        slam: [
            'It draws itself up against the ceiling, all of it, and hangs there over your head. You can hear it begin to let go.',
            'It climbs up the wall next to you, dripping, until most of it is above you. Then it leans out. It must weigh as much as a cart.'
        ],
        spit: [
            'Something long and white slides to the front of it and points itself at you. It is a shin bone, and the others have sharpened it. It is aimed at your stomach.',
            'A small mouth opens in the middle of it, and there is a tooth in there, a single one, as long as a nail. The mouth takes aim at your eye.'
        ],
        engulf: [
            'It lies down flat and spreads out along the floor, on both sides of you, like a cloth being laid. The two ends are already past you, and they are turning in.',
            'It opens like a hand. There are ribs to your left, and there are ribs to your right, and in a moment it is going to close.'
        ],
        bounce: [
            'It pulls every bone that it has into one lump, as big as a millstone, and lifts it up. It is slow. It is a very great deal of bone.',
            'All of it rolls together into a ball, and the ball goes up. It stops against the ceiling. It is not going to stay there.'
        ]
    } },
    defends: { any: {
        absorb: [
            'It has gone soft, and everything inside it is swimming. The skull is on the left. Now it is on the right. It would be easy to hit, if it stayed where it is.',
            'Waves are going through it, from one end to the other. The only solid part is on top of the wave, and the wave doesn\'t wait.'
        ],
        deflect: [
            'A row of ribs comes up under the skin and turns over, all at the same slant, like the tiles on a roof. One of the tiles is missing.',
            'It pushes a shoulder blade out in front of it and leans it back. Whatever hits that is going to slide. There is a small hole in the bone, near the edge.'
        ],
        split: [
            'It comes apart down the middle, and the two halves lean away from you, one to each side. A swing would run off them. Deep in the crack between them, something is beating.',
            'It leans back from you on both sides, like an open book, smooth and steep. The bones all meet in one thin line in the middle. That is where the pages are sewn.'
        ],
        harden: [
            'All the skulls come to the front, side by side, forehead to forehead. It is like a wall made of cobblestones. There is nothing between them.',
            'The wet goes out of it, and it dries, and it cracks a little and then stops cracking. It is like old clay now. You knock on it, and it only knocks back.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has found a piece of itself on the floor, and it is trying to put it back. It has tried it in two places so far.',
            'All the little drops on the floor are rolling back to it, and it is counting them in. There are still some in the corners.'
        ],
        attackBuff: [
            'The bones inside it have begun to knock together, faster and faster. When it is only one sound, something is going to happen. You can still hear the gaps.',
            'It is swallowing stones off the floor, one after another, and it is getting heavier with each of them. It has its eye on another one.'
        ],
        playerDebuff: [
            'A smell is coming out of it, warm and sweet, like a kitchen. Your knees don\'t want to hold you. It is still breathing out.',
            'A hand comes out of it and waves, slowly, from side to side. Your eyes want to follow it. Your arms are already asleep.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It has got a bone stuck across its own middle, and it can\'t move forward. It is turning the bone around, to see if it will go the other way.',
        'A coin comes up to the surface, and all of it stops to look at the coin.',
        'You step back, and it steps back too, a moment later, as if it were learning. It is so busy with that.'
    ],
    flavorText: {
        lowHealth: [
            'It has left a part of itself behind, and it has turned around to go back for it.'
        ],
        playerLowHealth: [
            'It has stopped, and it is making room for you. All of the front of it is open.'
        ]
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
