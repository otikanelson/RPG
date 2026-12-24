/**
 * shardWarden.js - the Warden of the bazaar's shard, with a cracked bell where the head should be.
 * There is one Warden for each shard. They are not made of crystal. They swore to guard this world,
 * they still know what they swore, and they are quite sure that YOU are the villain.
 *
 * Everything the Warden says to you is picked at random, so no two games hear the same things.
 * It only ever accuses you. It never explains, and it never names anybody (Otika, 23 Dec 2026).
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const M = VISUAL_ASSETS.MONSTERS;

const WARDEN_WORDS = {
    // When it sees you.
    greet: [
        'I swore to guard against [[your]] evil!',
        'You dare to come in here, with [[that]] around your neck?',
        'I knew that you would come. I have kept the door for this. I have kept it for [[you]].',
        'Have you not taken enough? How much more of us do you [[want]]?',
        'Look at you. You have even learned to look sorry.',
        'Not one step closer, [[monster]].'
    ],
    // When you ask who it is guarding the shard from.
    fromWhom: [
        'From [[you]]. There has never been anything else to guard it from.',
        'You ask me that? With [[those]] hands?',
        'From the one who comes in smiling and says that it is for the good of everybody.',
        'I took an oath. You are what the oath was [[for]].'
    ],
    // When it falls.
    last: [
        'I held the door. Tell them that I held it. No. You will not tell them [[anything]].',
        'I was sworn. I was sworn, and it was not enough. May you never sleep.',
        'There are others. They swore it too. They will be waiting for [[you]].',
        'Then it is done, and [[you]] have done it. Remember that it was you.'
    ]
};
/** A random thing for the Warden to say. moment: 'greet' | 'fromWhom' | 'last' */
export const wardenSays = (moment) => pick(WARDEN_WORDS[moment]);

export const SHARD_WARDEN_DATA = {
    id: 'shardwarden',
    name: 'Shard Warden',
    image: M.SHARD_WARDEN.idle,
    poses: M.SHARD_WARDEN,
    focus: '50% 14%',
    stats: { level: 7, health: 370, power: 52, guard: 0.28, magic: 0.14, gold: 80, xp: 150, boss: true, stubborn: true },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { crush: 'heavy', pierce: 'precise', shatter: 'sweeping', resonance: 'heavy' },
    defendTypes: { crystallize: 'hardened', deflect: 'angled', shatter: 'angled', absorb: 'shifting' },

    introText: 'It has a bell where its head should be. The bell is cracked down one side, and there is a light inside it. It has a great many arms, and all of them are thin, and all of them are pointing at you.',

    attacks: {
        any: {
            crush: 'All of the arms go up at once, and the chains go up with them. The whole weight of it is above your head.',
            pierce: 'One hand folds itself into a point. It draws back a long way, and it is very steady.',
            shatter: 'It lets the chains run out through its fingers, and it begins to turn. There is chain on every side of you, at the height of your waist.',
            resonance: 'It leans its head back, like somebody about to shout. The bell is going to come [[down]].'
        }
    },
    defends: {
        any: {
            crystallize: 'It lowers the bell in front of itself, and stands behind it. There is nothing to hit but iron.',
            deflect: 'It pulls the chains tight, from one hand to another, all of them at a slant.',
            shatter: 'The arms cross over each other in front of it, like a fence that somebody has leaned on.',
            absorb: 'The cloak fills up with air. You cannot tell any more where in all of that cloth the body is.'
        }
    },
    magics: {
        selfBuff: 'It puts its hands together, all of them, and says something under its breath. It is a promise. You can hear that it has said it many times.',
        attackBuff: 'The light inside the bell gets brighter, until it is coming out through the crack.',
        playerDebuff: 'The bell rings, once. You feel it in your teeth, and in your knees, and your hands forget what they were holding.'
    },
    flavorText: {
        lowHealth: [
            'It is on its knees. It is still between you and the shard.',
            'Some of the arms have stopped moving. The others hold them up.'
        ],
        fullHealth: ['It has not moved from its place. It does not look as if it ever means to.'],
        playerLowHealth: [
            '"Good," it says. "Go back. Go back and [[tell]] them that it cannot be done."',
            'It looks down at you. If it had a face you think that it would be relieved.'
        ],
        stalemate: ['The chains creak. It is waiting to see what you will do, and it expects the worst.']
    },
    taunts: [
        '"I swore to guard against [[your]] evil!"',
        '"You will not have it. Not while I can stand."',
        '"How many of us will it take, before you are [[full]]?"',
        '"I know what you are. You may stop pretending."',
        '"They trusted you. I can see that they did. It is all over your [[hands]]."',
        '"You come in here with a weapon, and you look at [[me]] as if I were the monster?"',
        '"Go back to whatever hole you came out of!"',
        '"Look at what you have done to this city!"'
    ],
    defeatDialogue: ['The bell comes down on the stones, and it rings, and the crack goes all the way through.'],
    victoryDialogue: ['The last thing you hear is the bell. "Not today," says the Warden. It sounds so tired. "It is safe. It is safe for one more day."']
};
