/**
 * cellarRat.js - the very first fight of the game, with Hesta and her bucket. You cannot die in it.
 * LESSONS is the tutorial: one new thing in each round. systems/TutorialFight.js runs it.
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

export const CELLAR_RAT_DATA = {
    id: 'cellarrat', name: 'Cellar Rat', image: VISUAL_ASSETS.MONSTERS.CELLAR_RAT.idle, poses: VISUAL_ASSETS.MONSTERS.CELLAR_RAT, focus: '20% 45%',
    stats: { level: 1, health: 60, power: 12, guard: 0.3, magic: 0.1, gold: 0, xp: 20 },
    attackTypes: { bite: 'precise', tail: 'sweeping', drop: 'heavy' },
    defendTypes: { bucket: 'hardened', shutter: 'angled', scurry: 'shifting' },
    introText: 'It stops on the top step and shakes itself, and ash flies off it in every direction. It has far too many teeth for a rat, and it has seen that you are the one without a bucket.',
    attacks: { any: {
        bite: [
            'It stretches its neck, and the teeth come straight at your ankle. It is only the head. The rest of it stays where it is.',
            'It has seen your little finger. The nose points at it, and the teeth come after the nose, quick and straight.'
        ],
        tail: [
            'It spins around, and the tail comes after it, as long as a rope, over the whole width of the steps. It is coming at your knees from the side.',
            'It lies down flat and swings its tail around in a wide circle. There is tail on your left, and a moment later there is tail on your right.'
        ],
        drop: [
            'It runs up the wall, and along the beam, until it is right over your head. Then it lets go. It is as heavy as a dog, and all of it is coming down.',
            'It gets up on its back legs, taller than you would like, and it lets itself fall on you with its whole weight.'
        ]
    } },
    defends: { any: {
        bucket: [
            'It has pulled an old iron pot over itself, and only the tail is sticking out. A light cut will only ring on that.',
            'It backs into a corner behind a big stone and pulls it close. The stone is as thick as a loaf.'
        ],
        shutter: [
            'It gets behind a broken shutter that is leaning on the wall. Everything will slide off the boards. One of the boards is missing.',
            'It holds a roof tile in front of itself, on a slant. There is a hole in the tile, where the nail used to be.'
        ],
        scurry: [
            'It runs left, and right, and left again. By the time that you have aimed at it, it is somewhere else. It never stops for long.',
            'It is in and out between the barrels. You see it for a moment, and then in a different place for a moment.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has sat down to lick the open place on its side. The skin is closing, a little at a time. It is not finished yet.',
            'It has found something to eat between the stones, and it is looking better with every bite. It is only halfway through.'
        ]
    },
    opens: [
        'It sneezes. It sneezes again. There is a lot of ash in its nose.',
        'It is looking at the bucket, and not at you.',
        'It has stopped to scratch its ear with its back foot, and it has shut its eyes.'
    ],
    flavorText: { lowHealth: ['It is looking back at the cellar steps.'], playerLowHealth: ['It sits up and washes its face. It seems to be quite happy with how things are going.'] },
    taunts: [],
    defeatDialogue: ['It drags itself back down the steps. Neither of you goes after it.'],
    victoryDialogue: ['It looks down at you, and it sneezes.']
};

/**
 * lead      whose turn it is: 'player' | 'monster'
 * move      [kind, move], or nothing when it stands open
 * press     what works. Only then does the next round begin. Until then it is the same round again.
 * teach     what the box says the first time        again   what it says after a wrong move
 * quiet     true = no button shines. The player has to know it now.
 */
export const LESSONS = [
    { lead: 'player', press: ['Quick Slice'],
        teach: 'This is a fight with words. First read what the enemy is doing. Then choose one move. You have all the time you want.\nIt is [[your turn]], and the rat is not doing anything to stop you. Hit it.',
        again: 'There was nothing to defend against. When it does nothing, hit it.' },
    { lead: 'monster', move: ['attack', 'bite'], press: ['Parry'],
        teach: 'Now it is the [[enemy\'s turn]]. It attacks, and you answer.\nOne thin thing, at one small place: that is a [[Precise]] attack. Parry stops it.',
        again: 'It comes straight at one small place, so it is Precise. Other moves may save you, but only Parry always works.' },
    { lead: 'player', move: ['defend', 'scurry'], press: ['Quick Slice'],
        teach: 'Your turn again, but this time it guards itself. There are three kinds of guard, and each one has a strike that breaks it.\nIt never stays in one place: that is a [[Shifting]] guard. Only something fast can hit it.',
        again: 'It never stays in one place, so it is Shifting. You need your fastest strike.' },
    { lead: 'monster', move: ['attack', 'tail'], press: ['Dodge'],
        teach: 'Wide, and from the side, or from every side: that is a [[Sweeping]] attack. You can\'t stop it. Get out of its way.',
        again: 'It is wide, and it comes from the side, so it is Sweeping. Dodge it.' },
    { lead: 'player', move: ['defend', 'bucket'], press: ['Heavy Slash'],
        teach: 'Nothing gives way: that is a [[Hardened]] guard. Heavy Slash breaks it, but you don\'t have it now.\nYour [[stance]] decides which three moves you have. Press Change Stance, and choose Offensive.',
        again: 'It is hard all over, so it is Hardened. Heavy Slash breaks it. You find it in the Offensive stance.' },
    { lead: 'monster', move: ['attack', 'drop'], press: ['Block'],
        teach: 'Slow, with a lot of weight, and from above: that is a [[Heavy]] attack. Stand still and Block it.',
        again: 'A lot of weight, from above, so it is Heavy. Block it. You find Block in the Offensive stance.' },
    { lead: 'player', move: ['defend', 'shutter'], press: ['Deep Thrust'],
        teach: 'Everything slides off, but there is a small gap: that is an [[Angled]] guard. Put the point through the gap.',
        again: 'It slopes, and there is a gap, so it is Angled. Use Deep Thrust. You find it in the Offensive stance.' },
    { lead: 'monster', move: ['magic', 'selfBuff'], press: ['Heavy Slash', 'Deep Thrust', 'Light Slash', 'Quick Slice'],
        teach: 'It is busy with something, and it is not finished. Call it [[magic]]. Hit it before it finishes, with any strike.',
        again: 'It is still busy. Don\'t defend. Hit it.' },
    { lead: 'player', move: ['defend', 'scurry'], press: ['Quick Slice'], quiet: true,
        teach: 'You know enough now. For the next two rounds, the game will not help you. Read it, and choose.',
        again: 'Not that one. Does it stay in one place? Which strike is fast enough?' },
    { lead: 'monster', move: ['attack', 'bite'], press: ['Parry'], quiet: true,
        teach: 'And this one?',
        again: 'Not that one. Is it wide, or heavy, or is it one thin thing at one small place?' },
    { lead: 'player', press: ['Rift Strike'], focus: 3,
        teach: 'Each time that you gave the right answer, you got one [[Focus]]. They are the small diamonds above your moves. Now you have three, and your strongest attack is ready. It never misses.',
        again: 'That works too. But look at the last button. It is ready.' }
];
/** Said once, on your own turn, when you have lost a lot of blood. */
export const HURT_LESSON = 'You are hurt. Use Item lets you drink a potion. It takes your turn, so drink when nothing is coming at you, like now.';
