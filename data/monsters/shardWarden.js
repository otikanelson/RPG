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

    // Its second life: the words stop, and the rings begin (ui/ActionFight.js).
    action: {
        second: 'The bell hits the stones, and the light in it goes out. It is very quiet.\n\nThen all of its hands take hold of the pillar, and it pulls itself up, one hand after another. The light comes back, and it is much too bright. "I swore," it says. "I [[swore]]." It has nothing left to hide behind, and it isn\'t trying to.',
        roar: 'The light breaks out of the bell',
        guard: 'It stands behind the bell',
        throws: { shape: 'splinter', text: 'Splinters of light! Hit them!' }
    },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { crush: 'heavy', pierce: 'precise', shatter: 'sweeping', resonance: 'heavy' },
    defendTypes: { crystallize: 'hardened', deflect: 'angled', shatter: 'angled', absorb: 'shifting' },

    music: 'boss',
    introText: 'It has a bell where its head should be. The bell is cracked down one side, and there is a light inside it. It has a great many arms, and all of them are thin, and all of them are pointing at you.',

    attacks: { any: {
        crush: [
            'All of the arms go up at once, and the chains go up with them. The whole weight of it is above your head now, and it is waiting for you to look up.',
            'It winds the chains around its fists, one layer after another, until they are as big as anvils. Then it lifts them.'
        ],
        pierce: [
            'One hand folds itself into a point. It draws back a long way, and it is very steady. All the other hands are holding each other, to keep still.',
            'One thin arm comes out from between the others, straight at the amulet on your neck. It doesn\'t want the rest of you.'
        ],
        shatter: [
            'It lets the chains run out through its fingers, and it begins to turn. There is chain on every side of you, at the height of your waist.',
            'It throws a chain past you on the left, and a chain past you on the right, and they catch each other behind you. Then it pulls.'
        ],
        resonance: [
            'It leans its head back, further and further, like somebody about to shout. The whole bell is over you now. It is going to come [[down]].',
            'It lets go of the pillars, and it lifts the bell off its own shoulders with six hands. You can see right up into it. It gets darker as it comes.'
        ]
    } },
    defends: { any: {
        crystallize: [
            'It lowers the bell in front of itself, and stands behind it. There is nothing to hit but iron, and the iron is as thick as your arm.',
            'It winds itself up in its chains, from top to bottom, until there is no cloth left. It stands there like an anchor. Something light would only ring on it.'
        ],
        deflect: [
            'It pulls the chains tight, from one hand to another, all of them at a slant. A blade would run along them like a bead. Between the third one and the fourth one you can see the cloak.',
            'It leans the bell over to one side. Everything will slide off a bell. But the crack is facing you, and there is light in it.'
        ],
        shatter: [
            'The arms cross over each other in front of it, like a fence that somebody has leaned on. It all slopes. There are holes in the fence, about as wide as a hand.',
            'It lays its arms one over the other, like feathers, and they all point down. One arm is missing in the row. It must have been missing for a long time.'
        ],
        absorb: [
            'The cloak fills up with air and blows about, and the thin body in it goes from side to side. You see it on the left. Then you don\'t.',
            'It lets itself swing on its chain, there and back, there and back. It is only near you for a moment each time.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has put all of its hands together, and it is saying its promise. The wounds close with every word. It is a long promise, and it is taking care to say it right.',
            'It is mending one of its chains, link by link, and it mends itself as it goes. All of the hands are busy with that.'
        ],
        attackBuff: [
            'The light inside the bell is getting brighter, and it is coming out through the crack. It has bent its head to keep it in. It isn\'t full yet.',
            'It reaches back, with every hand it has, to the shard behind it. The light is running along its arms. It hasn\'t got to the shoulders.'
        ],
        playerDebuff: [
            'The bell is swinging, further every time, and it hasn\'t rung yet. Your teeth hurt already. It has to swing a few more times.',
            'It is humming one low note, and your hands are forgetting what they are holding. It has shut out everything else to keep the note.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It leans forward to say it to your face, and its hands have come down.',
        'All of its hands are pointing at you. Not one of them is doing anything else.',
        'It has turned the bell for a moment, to see that the shard is still there.'
    ],
    flavorText: {
        lowHealth: [
            'It is on its knees. It is holding on to the pillar with most of its hands. It is still between you and the shard.'
        ],
        playerLowHealth: [
            '"Good," it says, and all of its arms come down. "Go back. Go back and [[tell]] them that it cannot be done."'
        ]
    },
    talks: true,          // it accuses you while it stands there: one of the taunts comes after the line in "opens"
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
