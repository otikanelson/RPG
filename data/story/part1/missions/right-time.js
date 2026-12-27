/**
 * Side quest: The Right Time.
 *
 * Pell calls nine and Dunstan calls eleven, and since the clock stopped nobody knows which of them is right. Three people in
 * the tavern have each been looking at something small, and it is ten. The game never does the sum for the player.
 *
 * flag rightTime: undefined | 'heard' (you wanted to sleep) | 'open' (they are waiting for you)
 *                 | 'ten' | 'nine' (a lie: Dunstan stays away) | 'eleven' (a lie: Pell stays away) | 'together' (the best one)
 *
 * What the rest of the tavern does about it is in the same place as everything else: people/pell.js, people/dunstan.js,
 * acts/door.js (bells), news.js, last-drink.js. How a quest is written: data/story/tavern/extras.js
 */
import { tonight, change, cheer, burn, part, isHere, did, mark, leaves } from '../../../../systems/House.js';
import { know } from '../../../../systems/Talking.js';

const now = (g) => g.flag('rightTime');
const open = (g) => now(g) === 'open';
const night = ['late', 'last'];
const LANE = { music: false, ambience: ['rain', 'wind'], art: 'lane-two-bells', place: { name: 'The lane' } };
const WAITING = { art: 'front-door', cast: ['pell-bell', 'dunstan-bell'], place: { name: 'Pell and Dunstan' } };
const clue = (g, what) => { mark(g, `clue${what}`); return { xp: 5, flags: { rightClue: true } }; };
/** Everybody who has been looking at something is sent for, and they are where you can find them. */
const callThem = (g) => {
    const t = tonight(g);
    change(g, { who: [...new Set([...t.who, 'Pell', 'Dunstan', 'Corbet', 'Nan', 'Isolde'])], plan: null });
    return { flags: { rightTime: 'open' }, xp: 5 };
};

/** Three small things that somebody has been looking at, and the two of them in the doorway. */
const act = (more) => ({ parts: night, first: true, when: open, ...more, nights: more.nights.map((n) => ({ ...n, choices: n.choices.map((c) => ({ free: true, cheer: 1, ...c })) })) });
const ACTS = [
    act({
        id: 'hourCorbet', who: ['Corbet'], room: 'big', spot: 'kitchendoor',
        doing: 'At the end of a drink', cast: ['corbet-step'], leave: 'Leave him to it',
        nights: [{
            look: `Corbet is holding his mug up to the light, and he is looking into it with one eye. "That's the third one gone," he says. He sounds like somebody who is saying goodbye at a coach.`,
            choices: [{
                text: 'Do you know what time it is?', do: (g) => clue(g, 'Corbet'),
                tell: [
                    `"I went up and shut the bridge at sundown," says Corbet. "Nobody asked me to. I only sleep better. And then I ate, and that takes me an hour, because I like it."`,
                    `He turns the mug upside down, to show you. "And then I had three of these. One an hour," says Corbet. "My wife made me promise." He looks at the last drop until it falls. "But what time it is, I couldn't tell you," he says. "I haven't been counting."`
                ]
            }],
            again: `Corbet has turned his mug over, so that nobody can put anything in it.`
        }]
    }),
    act({
        id: 'hourNan', who: ['Nan'], room: 'kitchen', spot: 'oven',
        doing: 'Watching the oven', cast: ['nan-potato'], leave: 'Leave her to it',
        nights: [{
            look: `Nan is standing in front of the oven with a cloth in each hand. She isn't doing anything. It makes the whole kitchen nervous.`,
            choices: [{
                text: 'Is it ready?', do: (g) => clue(g, 'Nan'),
                tell: [
                    `"That pie went in at sundown," says Nan. "It wants four hours." She puts her head on one side, as if somebody were calling her from another room. "It wants four hours, and it doesn't want anybody looking at it."`,
                    { sound: 'timber', content: `Then she opens the oven. The smell goes out through the door, and in the big room it gets quiet, one table after another, and everybody turns around. "[[There]]," says Nan.` }
                ]
            }],
            again: `The pie is on the table. Four people are standing around it, and they have all taken off their hats.`
        }]
    }),
    act({
        id: 'hourIsolde', who: ['Isolde'], room: 'stairs', spot: 'wall',
        doing: 'She is late', cast: ['isolde-candle'], leave: 'Let her go home',
        nights: [{
            look: `Isolde has got her coat on, and she is looking at the candle on the wall. It is one of her own. There are thin red lines painted around it, and she has put her thumbnail on one of them.`,
            choices: [{
                text: 'How long has it been burning?', do: (g) => clue(g, 'Isolde'),
                tell: [
                    { art: 'ring-candle', cast: [], content: `"There were eight of them," says Isolde. She means the lines. You count the ones that are left. There are five.` },
                    `"The sun goes down, and I put up my shutters, and I sweep. That is an hour, if one does it properly," she says. "And then I come here, and I light this one, and when the third line has gone I go home." She does up her top button. "It is only so that I know when to go home," says Isolde. "I don't see why anybody should want to make a noise about it."`
                ]
            }],
            again: `Isolde is on the last step. She has come back to straighten the candle.`
        }]
    }),
    act({
        id: 'hourWait', who: ['Pell', 'Dunstan'], room: 'door', spot: 'way',
        doing: 'Waiting for you', cast: ['pell-bell', 'dunstan-bell'], leave: 'Not yet',
        nights: [{
            look: `They are standing in the doorway, one on each side, and they are both dripping. There is a small lake between them. "Well?" says Pell.\n\n"WELL?" says Dunstan.`,
            choices: [
                { text: 'Do you want another? (ask it quietly, from behind)', when: (g) => !g.flag('rightQuiet'), go: 'RightTimeQuiet' },
                { text: "It's nine", go: 'RightTimeNine' },
                { text: "It's ten", when: (g) => g.flag('rightClue'), go: 'RightTimeTen' },
                { text: "It's eleven", go: 'RightTimeEleven' },
                { text: '(Hold up ten fingers, where Dunstan can see them)', when: (g) => g.flag('rightClue') && g.flag('noticedDunstan'), go: 'RightTimeTogether' }
            ],
            again: `Neither of them has called anything. A man in a nightshirt is standing in the lane, with his face turned up, and he is waiting, too.`
        }]
    })
];

const INSIDE = {
    RightTimeStart: {
        ...LANE,
        do: (g) => { mark(g, 'bellsHeard'); },
        texts: [
            { art: 'front-door', content: `There are two bells ringing in the lane, one at each end of it. It has been going on for some time. In the end somebody opens the front door to have a look, and it turns out to be you.` },
            { sound: 'bell', content: `"NINE o'clock!" calls Pell.\n\n"[[ELEVEN!]]" shouts Dunstan, much louder.` },
            { art: 'window-boot', sound: 'thud', content: `A window opens over your head, and a boot comes out of it. It misses both of them. "My husband gets up by one of you, and I get up by the other one," says a woman's voice. "We have not had breakfast together for a MONTH."` },
            `They both turn around, and they look at you.\n\n((Oh no.))`
        ],
        choices: [
            { text: "I'll find out what time it is", next: 'RightTimeAsk' },
            { text: "It's nine", next: 'RightTimeKnow' },
            { text: "It's eleven", next: 'RightTimeKnow' },
            { text: 'I just want to sleep', next: 'RightTimeSleep' }
        ]
    },
    RightTimeKnow: {
        ...LANE,
        texts: [`"And how would YOU know?" says Pell. He says it quite reasonably. He would really like to hear.\n\nYou look up at the sky. There is a hole in it.`],
        choices: [
            { text: "All right. I'll find out", next: 'RightTimeAsk' },
            { text: 'I just want to sleep', next: 'RightTimeSleep' }
        ]
    },
    RightTimeSleep: {
        ...LANE,
        do: { flags: { rightTime: 'heard' } },
        texts: [`"So does she," says Pell. He is looking up at the window. He goes back to his end of the lane.\n\n"SLEEP WELL!" shouts Dunstan. Two more windows open.`],
        next: 'TavernHub'
    },
    RightTimeAsk: {
        ...LANE,
        do: callThem,
        texts: [
            `<<"Ragnor has got a clock.">>\n\n"He puts it right by [[me]]," say both of them.`,
            `"The sun goes down at six," says Pell. "That is the last thing that anybody is sure of."\n\n"EVERYBODY knows that!" says Dunstan.`,
            { ...WAITING, content: `They come in out of the rain, and they stand in the front door with their coats on, one on each side. "We won't call anything," says Pell. "Not until you have come back."\n\n((All right. Somebody in there must have been looking at something.))` }
        ],
        next: 'TavernHub'
    },
    /** Not a clue. Somebody only has to stand on the wrong side of him. */
    RightTimeQuiet: {
        music: false, ambience: ['rain', 'voices'], ...WAITING,
        do: { flags: { rightQuiet: true, noticedDunstan: true } },
        texts: [
            `<<"Do you want another?">>\n\nDunstan goes on smiling at the rain. You try it again. Then Pell puts a hand on his arm, and Dunstan turns around. "ELEVEN!" he says, to be on the safe side.`,
            { cast: ['pell-worried'], content: `"He was up in the tower when it happened," says Pell, not exactly to you. "Right under the bell." He moves his lantern a little to the left, and then he moves it back.` },
            { cast: ['pell-worried'], content: `"He thinks that I don't know," says Pell. "So I tell him that he is always wrong. It was the only thing I could think of that he would find normal."` }
        ],
        next: 'Act_hourWait'
    },

    // ---------------------------------------------------------------- the four endings
    RightTimeTen: {
        ...LANE,
        do: (g) => { change(g, { plan: null }); burn(g); cheer(g, 10); return { flags: { rightTime: 'ten' }, xp: 30, light: 1 }; },
        texts: [
            { ...WAITING, content: `<<"It's ten.">>\n\nThey look at each other. "I was closer," says Pell.\n\n"You were NOT," says Dunstan. It is exactly the same distance.` },
            { sound: 'bell', content: `Then they go out into the rain, one to each end of the lane. "Ten o'clock," calls Pell.\n\n"[[TEN!]]" shouts Dunstan. It is the first time in a month that they have called the same one, and they both stop, to listen to it.` },
            { art: 'window-boot', sound: 'coins', do: { gold: 15 }, content: `The window opens, and something comes out of it after all. It lands in front of your feet, and it is a purse. "That is from the whole lane," says the woman's voice. "Now can everybody please go to BED."` }
        ],
        next: 'TavernHub'
    },
    RightTimeNine: {
        ...LANE, ...WAITING,
        do: (g) => { leaves(g, 'Dunstan'); burn(g); return { flags: { rightTime: 'nine' }, shadow: 1, remark: { who: 'Dunstan', text: "Dunstan has gone home. He doesn't come to the tavern after that." } }; },
        texts: [
            `<<"It's nine.">>\n\nPell goes pink. He looks at his list, and he looks at you, and he stands up very straight. "NINE o'clock," says Pell. He says it so quietly that he has to say it again.`,
            { art: 'bar', cast: ['dunstan-worried'], content: `Dunstan doesn't argue. He takes off his bell, and he puts it down on the bar, very carefully, so that it doesn't make a noise. "NINE," he says. He nods for a while. "I would have said eleven," says Dunstan.` },
            { art: 'bar', cast: ['pell-worried'], content: `You see him go past the window with his collar up. Pell is still holding his pencil. "He'll be back tomorrow," says Pell.` }
        ],
        next: 'TavernHub'
    },
    RightTimeEleven: {
        ...LANE, ...WAITING,
        do: (g) => { leaves(g, 'Pell'); burn(g); cheer(g, 6); return { flags: { rightTime: 'eleven' }, shadow: 1, remark: { who: 'Pell', text: "Pell has gone home. He doesn't come to the tavern after that." } }; },
        texts: [
            { cast: ['dunstan-hug'], content: `<<"It's eleven.">>\n\n"[[HA!]]" says Dunstan. He kisses you on the forehead, and then he kisses the man in the nightshirt. "In the STOMACH! What did I tell you? You have to feel it in the STOMACH!"` },
            { cast: ['pell-straight'], content: `Pell takes out his list. He looks at all of the nines on it, from the top to the bottom. "Well," says Pell. "There we are, then." He folds it up, very small, and he puts it in the bucket by the door.` },
            { cast: ['pell-bell'], content: `He goes home early. He walks close to the wall, on the inside, and he doesn't call anything.` }
        ],
        next: 'TavernHub'
    },
    RightTimeTogether: {
        ...LANE, ...WAITING,
        do: (g) => {
            change(g, { plan: null });
            burn(g);
            cheer(g, 18);
            g.roads.safe = 2;                       // they walk ahead of you with a lamp: systems/Encounters.js
            return { flags: { rightTime: 'together' }, xp: 45, light: 2, achievement: { id: 'rightTime', name: "Ten o'clock", text: 'Got Pell and Dunstan to call the same hour.' } };
        },
        texts: [
            `You don't say anything. You hold up ten fingers, and you make sure that Dunstan is looking.`,
            { cast: ['dunstan-straight'], content: `Dunstan looks at your hands. Then he looks at you, for quite a long time. He isn't smiling, and he has a completely different face when he isn't.` },
            { cast: ['pell-straight', 'dunstan-straight'], content: `"I'll do the counting," says Pell. He is looking at the wall. "And you do the shouting. You were always louder." He holds up his own two hands, as if they were cold.` },
            { ...LANE, sound: 'bell', content: `"[[TEN O'CLOCK!]]" shouts Dunstan. Somewhere up the hill a dog begins to bark, and a window opens, and nothing is thrown out of it.` },
            { ...LANE, sound: 'coins', do: { gold: 15 }, content: `In the morning there is a purse on the step, with fifteen gold in it, and it is from the whole lane. But that is later. Now the two of them only stand there in the rain, and they look at each other's hands. "Which way are you going next?" says Pell to you. "We have got a lamp."` }
        ],
        next: 'TavernHub'
    }
};

export const RIGHT_TIME = {
    inside: INSIDE,
    acts: ACTS,
    extras: [
        { who: 'Pell', when: (g) => now(g) === 'heard' && night.includes(part(g)) && isHere(g, 'Dunstan') && !did(g, 'isoldeHome'), text: 'I could find out what time it is', next: 'RightTimeAsk' }
    ],
    comes: (g) => (now(g) === 'heard' ? ['Pell', 'Dunstan'] : open(g) ? ['Pell', 'Dunstan', 'Corbet', 'Isolde'] : []),
    away: (g) => ({ nine: ['Dunstan'], eleven: ['Pell'] })[now(g)] || [],
    /** Late in the evening, once you know what the two of them are like. */
    happens: (g) => (!now(g) && tonight(g).n >= 2 && part(g) === 'late' && isHere(g, 'Pell') && isHere(g, 'Dunstan') && !did(g, 'isoldeHome')
        && know(g, 'Pell').met && know(g, 'Dunstan').met && (know(g, 'Pell').step >= 2 || know(g, 'Dunstan').step >= 2) ? 'RightTimeStart' : null)
};
