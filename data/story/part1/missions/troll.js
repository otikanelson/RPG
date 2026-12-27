/**
 * Side quest: the Rift Troll in the square. It takes things in the night, and it puts them in its hole, in neat rows.
 * Fight it at once, or get help first, or climb down and help it to dig. Nobody ever finds out what it was looking for.
 *
 * flag troll:   undefined | 'heard' | 'dug' (you have helped it, and now you have to decide)
 *               | 'gave' (it gave the things back) | 'digging' (you left it to it) | 'struck' (from behind) | 'fought'
 * trollSlain    it is dead       hole: 'back' | 'sold' | 'left'       potBack: Nan has got her big pot again (soup: tavern/bar.js)
 * trollWater, trollTar, trollChain: who is helping you
 */
import { change, tonight, mark } from '../../../../systems/House.js';

const HELP = ['trollWater', 'trollTar', 'trollChain'];
const helpers = (g) => HELP.filter((f) => g.flag(f)).length;
const alive = (g) => !['gave', 'digging', 'struck', 'fought'].includes(g.flag('troll')) && !g.flag('trollSlain');
const asking = (g) => alive(g) && g.flag('trollWater');
const SQUARE = { at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'fire'] };
const HOLE = { ...SQUARE, art: 'troll-hole' };
const SWORD = { items: [['void_reaver', 1]], flags: { ninth: true } };
const FOUND = { id: 'troll', name: 'Finders Keepers', text: "Got the red sword out of the troll's hole." };

const fightIt = (g) => ({ monster: 'Rift Troll', win: 'TrollDefeated', options: helpers(g) ? { startHealth: 1 - 0.15 * helpers(g), opening: `It has stopped grinning. [[It is already tired]]` } : {} });
const FIGHT = { text: 'Fight it now', hint: (g) => (helpers(g) ? undefined : 'Dangerous, by yourself'), when: (g) => !helpers(g), battle: fightIt };
const READY = { text: 'Fight it now', hint: (g) => ['', 'One of them is helping you', 'Two of them are helping you', 'All three of them are helping you'][helpers(g)], when: (g) => helpers(g) > 0, next: 'TrollReady' };
const DIG = { text: '(Take the shovel, and climb down)', next: 'TrollDig' };

const CLOAK = [
    `The cloak still has somebody's name stitched in the collar. You can't read the language, but you know what it is. It is what you put in a coat so that it finds its way home.`,
    { note: 'ninth', sound: 'page', content: `A page has fallen out of the pocket, torn from a very small book. The handwriting is neat. [[Avatar the ninth. Chose light. Sings.]]` },
    `You read it several times. Then you count, carefully, what that makes you.`
];
const REST = [
    { text: 'Take it all back to them', hint: 'It will take the whole afternoon', next: 'TrollBack' },
    { text: 'Sell it to Ragnor', hint: '45 gold', next: 'TrollSold' },
    { text: 'Leave it in the hole', next: 'TrollLeft' }
];

export const TROLL_SCENES = {
    TrollHesta: {
        ...SQUARE, art: 'HESTA_CLOSE',
        do: { flags: { troll: 'heard' } },
        texts: [
            { voice: 'Hesta', content: `Hesta is standing behind what is left of a wall, with her arms folded.\n\n"It's had my ladder," she says. "It's had Pell's front door. He is sleeping in a house without a front door. And last night it had Nan's big pot, with the soup in it."` },
            { art: 'troll-digging', sound: 'dragging', content: `The troll holds something up to the light, and it smells it. It is a door. It puts it down in the hole, quite gently, and it goes on digging.` },
            { voice: 'Hesta', content: `<<"What does it want with a door?">>\n\n"Go and ask it," says Hesta.` }
        ],
        choices: [FIGHT, { text: 'How do we get it out?', next: 'TrollHow' }, DIG, { text: 'Not my door', next: 'SquareRevisit' }]
    },
    TrollHow: {
        ...SQUARE, art: 'HESTA_CLOSE',
        do: { flags: { troll: 'heard', trollWater: true } },
        texts: [
            { voice: 'Hesta', content: `"Same as anything," says Hesta. "Wet, sticky, and tied up. I can do wet."\n\n<<"How many buckets is that?">>\n\n"I'll need twelve people who are still speaking to me," she says. She thinks about it. "Nine."` },
            { voice: 'Hesta', content: `She has already started to turn her sleeves up. "You find the rest of it," says Hesta. "And don't take too long. It was looking at the fountain this morning."` }
        ],
        next: 'SquareRevisit'
    },
    /** At the edge of the hole, as often as you like. */
    TrollEdge: {
        ...SQUARE, art: 'troll-digging', hub: true,
        texts: (g) => [
            `The troll is up to its shoulders in the ground. Now and then something comes up over the edge and is put on a heap: a brick, a shutter, half of a cart. It isn't angry. It is only very busy.`,
            ...(helpers(g) ? [{ art: 'HESTA_CLOSE', voice: 'Hesta', content: ['', `"Wet," says Hesta behind the wall. There are nine buckets next to her, and nine people who are trying not to be seen.`, `"${g.flag('trollTar') ? 'Wet, and sticky' : 'Wet, and tied up'}," says Hesta behind the wall. "That's two."`, `"Wet, sticky, and tied up," says Hesta behind the wall. She is counting on her fingers, and she looks as if it were her birthday.`][helpers(g)] }] : [])
        ],
        choices: [FIGHT, READY, { text: 'How do we get it out?', next: 'TrollHow', when: (g) => !g.flag('trollWater') }, DIG, { text: 'Not now', next: 'SquareRevisit' }]
    },

    // ---------------------------------------------------------------- with help
    TrollReady: {
        ...HOLE, ambience: ['wind', 'heartbeat'],
        texts: (g) => [
            ...(g.flag('trollWater') ? [{ sound: 'thud', content: `Hesta lifts one hand, and she lets it fall. Nine buckets come over the wall at the same time, and then nine more. The ash turns into something like porridge, and the troll goes down to its knees in it.` }] : []),
            ...(g.flag('trollTar') ? [{ cast: ['garrick-barrel'], content: `Garrick has rolled the barrel across the square by himself. "Do you know what that COST?" he shouts at the troll. It goes in all at once, black and slow, and it smells of ships. The troll lifts up one foot. Half of the hole comes with it.` }] : []),
            ...(g.flag('trollChain') ? [{ cast: ['corbet-serious'], content: `Corbet has got one end of the chain, and six people from the tavern have got the other one. They walk around the hole, once, the way that you tie up a parcel. "Halt," says Corbet. The troll looks at the chain, and it looks at him. It halts. He'll be telling people about it for years.` }] : [])
        ],
        choices: [{ text: 'Now!', battle: (g) => { const fight = fightIt(g); return { ...fight, options: { ...fight.options, intro: 'The troll stops looking at all the others. It looks at you, and the grin comes back. It has worked out whose idea this was.' } }; } }]
    },
    TrollTar: {
        at: 'DROWNED_LANTERN', music: false, ambience: ['voices', 'fire'], art: 'big-room', place: { name: 'Garrick' },
        do: { flags: { trollTar: true }, xp: 5 },
        texts: [
            { cast: ['garrick-outraged'], content: `"One barrel of TAR," says Garrick. "Do you know what tar costs?"\n\nYou wait.` },
            { cast: ['garrick-straight'], content: `"And now you are going to tell me about Pell's door," says Garrick. You go on waiting. "And the soup," he says. "It had the SOUP in it?" He puts both of his hands over his beard, so that it won't hear. "Fine," says Garrick. "FINE. Take it. I'll bring it myself. You would only spill it."` }
        ],
        next: 'TavernHub'
    },
    TrollChain: {
        at: 'DROWNED_LANTERN', music: false, ambience: ['voices', 'fire'], art: 'big-room', place: { name: 'Corbet' },
        do: { flags: { trollChain: true }, xp: 5 },
        texts: [
            { cast: ['corbet-serious'], content: `Corbet goes away for a while, and when he comes back he is dragging something. It takes up the whole of the floor. "That has been across the bridge for twenty-two years," he says.` },
            { cast: ['corbet-homesick'], content: `He holds one end of it for some time before he gives you the other one. "If anybody asks," says Corbet, "the bridge is still shut."` }
        ],
        next: 'TavernHub'
    },

    // ---------------------------------------------------------------- after the fight
    TrollDefeated: {
        ...HOLE,
        do: (g) => { const struck = g.flag('troll') === 'dug'; return { flags: { trollSlain: true, troll: struck ? 'struck' : 'fought' }, ...(struck ? { shadow: 2 } : { items: SWORD.items, achievement: FOUND }) }; },
        texts: (g) => (g.flag('troll') === 'struck' ? [
            `It didn't turn around. You stand there with your sword, and you wait for it to do something. It doesn't do anything.`,
            `Everything is still there, in its rows. There is one shoe on the ground that it had not put down yet.`
        ] : [
            `You wait until you are sure it is dead. Then you wait a bit longer. Then you climb down into the hole.`,
            `There is a pot, and a door, and a ladder. There is a birdcage, and a wooden leg, and seven left shoes. Everything has been put down carefully, in rows, with the big things at the back.\n\n((It was tidier than I am.))`,
            `You find that you have started to write labels for them in your head. An umbrella is a week, and gloves are never, and keys are the same day. ((Nobody ever comes back for the shoes.))`,
            `At the end of the last row there is a sword, wrapped in a gray traveling cloak. The blade is dark red and does not quite reflect the sky. [[Void Reaver]], says a voice that might be the amulet. It sounds as though it is remembering a friend.`,
            ...CLOAK
        ]),
        choices: (g) => (g.flag('troll') === 'struck' ? REST : [
            { text: 'Bury the cloak properly', next: 'TrollRest', do: { light: 1, flags: { ninth: true, buried: true } } },
            { text: 'Take the sword', next: 'TrollRest', do: { flags: { ninth: true } } }
        ])
    },
    TrollRest: {
        ...HOLE,
        texts: [`And then there is the rest of it. It is all standing there, and it is very quiet. The troll seems to have been quite sure that somebody would come.`],
        choices: REST
    },
    TrollBack: {
        ...SQUARE, art: 'STREET_RUINS',
        do: { flags: { hole: 'back', potBack: true }, light: 1, xp: 20 },
        texts: [
            `It takes the whole afternoon. You carry the door down Rope Street on your back, and people come out on their steps to look at it. Pell holds it up while you put it in. He goes inside, and he shuts it, and you can hear him standing behind it, being at home.`,
            { art: 'kitchen', cast: ['nan-eyebrow'], place: { name: 'The kitchen' }, content: `Nan looks into the pot, and then she looks at you. "Who has been EATING out of this?" she says. It has been licked so clean that you can see both of your faces in it. She puts it back on its hook. From now on you get the bowl that is as big as a hat.` },
            { art: 'HESTA_CLOSE', voice: 'Hesta', content: `Hesta takes her ladder, and she looks at all of the steps, one after another. "Well," says Hesta. That is a great deal, from her.` }
        ],
        next: 'SquareRevisit'
    },
    TrollSold: {
        ...SQUARE, art: 'RAGNOR_CELLAR',
        do: { flags: { hole: 'sold' }, gold: 45, shadow: 1 },
        texts: [{ voice: 'Ragnor', content: `You need three trips. Ragnor walks around it, and he knocks on the wood. "Where did you get a [[door]]?" he says. Then he holds up his hand. "No," says Ragnor. "Don't tell me." He counts out forty-five gold, and he does not look at you while he is doing it.` }],
        next: 'SquareRevisit'
    },
    TrollLeft: {
        ...SQUARE, art: 'troll-hole',
        do: { flags: { hole: 'left' } },
        texts: [`You climb out, and you leave everything where it is. It is somebody's job, probably. It isn't yours.`],
        next: 'SquareRevisit'
    },

    // ---------------------------------------------------------------- help it dig (Otika asked for this back, 25 Dec 2026)
    TrollDig: {
        ...HOLE, art: 'troll-digging',
        texts: [
            { art: 'HESTA_CLOSE', voice: 'Hesta', content: `There is a shovel lying by the fountain. You pick it up.\n\n"No," says Hesta.` },
            `You climb down into the hole. The troll stops. It looks at you, and it looks at the shovel, for as long as it takes to change its mind about something. Then it moves over.\n\n((This is fine.))`,
            { sound: 'dragging', content: `You dig, and it digs. It is a great deal better at it than you are. Whenever your shovel hits something it puts its head on one side, and it waits, and you give it what you have found. A doorknob. A shoe. A spoon with a bent handle. It looks at each of them, and it smells it, and it puts it down in its row. It is never the right thing.` }
        ],
        choices: [
            { text: 'What are you looking for?', next: 'TrollLooking' },
            { text: '(Go on digging)', next: 'TrollSword' }
        ]
    },
    TrollLooking: {
        ...HOLE, art: 'troll-digging',
        texts: [`It holds up both of its hands, a little way apart. It looks at the space between them. Then it makes the space a bit smaller, and it goes on digging.`],
        next: 'TrollSword'
    },
    TrollSword: {
        ...HOLE,
        do: (g) => ({ health: -Math.min(g.stats.health - 1, Math.ceil(g.stats.maxHealth / 3)), ...SWORD, flags: { ...SWORD.flags, troll: 'dug' }, achievement: FOUND }),
        texts: () => [
            `It is nearly morning, and there is no skin left on the inside of your hands, when your shovel hits something long. It is wrapped in a gray traveling cloak. The troll takes it from you. It unwraps a sword, dark red from one end to the other, and it gives it to you without any interest, the way that you hand somebody a stone.`,
            `It keeps the cloak. It holds it against its face for quite a long time. Then it folds it, badly, and it puts it down at the end of the row.`,
            ...CLOAK.slice(1),
            `The troll has gone back to work. It has turned its back on you. There are rows and rows of things around you, and the door is standing at the back, very straight, as if somebody were going to come through it. ((Nobody ever comes back for the shoes.))`
        ],
        choices: [
            { text: '(Point at the door, and then at the town)', next: 'TrollGives' },
            { text: 'Leave it to its digging', next: 'TrollStays' },
            { text: 'Strike it while its back is turned', hint: 'It has half of its health', battle: { monster: 'Rift Troll', win: 'TrollDefeated', options: { startHealth: 0.5, exposed: true, intro: 'You come up behind it. It hears you. It moves over, to make room for you.', opening: 'It is on its knees, and it is looking at a shoe. [[You strike first]]' } } }
        ]
    },
    TrollGives: {
        ...HOLE, art: 'troll-digging',
        do: { flags: { troll: 'gave', potBack: true }, light: 1, xp: 20 },
        texts: [
            `It looks at the door, and it looks at your finger, and then it looks up at the edge of the hole, where the town is. You can see it thinking. It takes about as long as a kettle.`,
            `Then it gives you the door. After that it gives you the ladder, and, after a very long time, the pot. It has licked it clean. You hold out your hand for the shoes, and it moves a little to one side, so that it is standing in front of them.`,
            { art: 'HESTA_CLOSE', voice: 'Hesta', content: `It takes four people to get the door out. Hesta looks at the door, and at the ladder, and at your hands. "You ASKED it?" says Hesta.` }
        ],
        next: 'SquareRevisit'
    },
    TrollStays: {
        ...HOLE, art: 'troll-digging',
        do: { flags: { troll: 'digging' } },
        texts: [
            `You put down the shovel next to the others. There is a place for it. When you look back from the top the troll has picked it up, and it is smelling the handle, where your hands were. It puts it down again, a little bit straighter.`,
            { art: 'HESTA_CLOSE', voice: 'Hesta', content: `"So we're keeping it," says Hesta. She goes to look for some rope.` }
        ],
        next: 'SquareRevisit'
    }
};

/** What you see in the square, once there is a troll in it (road-and-square.js). */
export const trollInTheSquare = (g) => {
    if (g.flag('troll') === 'gave') return `The square is quiet, apart from the digging. Hesta has put a rope around the hole, and somebody has hung a lantern on it, on the inside, so that it can see what it is doing.`;
    if (g.flag('troll') === 'digging') return `The digging goes on. It is a little further down every time that you pass. Hesta has put a rope around the hole, and there is a sign on it. It says MIND THE TROLL.`;
    if (g.flag('trollSlain') && g.flag('hole') === 'left') return `The square is quiet. Somebody has been down in the hole with a rope, and the door is gone, and the pot, and the ladder. The shoes are still there. Ash has started to fill them.`;
    if (g.flag('trollSlain')) return `The square is quiet. The fires have burned down to a glow in the doorways, and somebody has begun to stack the bricks that can be used again. Ash has already started to fill in the hole, as if the town would rather not talk about it.`;
    return null;
};
export const trollWaits = alive;

export const TROLL = {
    scenes: TROLL_SCENES,
    inside: {
        /** You struck it from behind. Nobody says anything about it. */
        TrollSilence: {
            music: false, ambience: ['fire', 'creak'], art: 'big-room', cast: ['crowd-standing'], place: { name: 'The big room' },
            do: (g) => { mark(g, 'silence'); change(g, { merry: Math.max(5, tonight(g).merry - 30) }); return { flags: { trollSilence: true } }; },
            texts: [`They stop talking when you come in. It isn't all at once. It goes from the door to the fire, one table after another, and you can hear the rain. Then somebody says something about turnips, and they all go on, a bit too loudly. Hesta's chair has its back to you.`],
            next: 'TavernHub'
        }
    },
    extras: [
        { who: 'Garrick', when: (g) => asking(g) && !g.flag('trollTar'), text: 'I need something sticky. It is for a troll', next: 'TrollTar' },
        { who: 'Corbet', when: (g) => asking(g) && !g.flag('trollChain'), text: 'What would you tie up a troll with?', next: 'TrollChain' }
    ],
    comes: (g) => (asking(g) ? [...(g.flag('trollTar') ? [] : ['Garrick']), ...(g.flag('trollChain') ? [] : ['Corbet'])] : []),
    greets: (g) => (g.flag('troll') === 'struck' && !g.flag('trollSilence') ? 'TrollSilence' : null)
};
