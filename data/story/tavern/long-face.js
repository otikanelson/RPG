/**
 * long-face.js - the jokes for Long Face, who tells them, and who can't keep it up. The game itself is ui/LongFaceGame.js.
 *
 * An evening has five turns: three jokes, then the player's own, and then the last one, which belongs to Sir Emmerich.
 * A joke is a list of lines, and a button can jump up after each of them. Nobody tells the same one twice in a row.
 */
import { tonight, burn, cheer, isHere, change, turnOf } from '../../../systems/House.js';
import { PEOPLE } from './people/index.js';
import { home } from './evening.js';

const JOKES = {
    Corbet: [
        [`"A man comes to my bridge with a pig in a hat," says Corbet. "I say, is that your uncle?"`, `"He says, no. That is a pig. So I say, then why is he wearing a HAT?" He waits.`, `"And the man says, well," says Corbet. "It's raining."`],
        [`"There was a sign on my bridge," says Corbet. "It said, ONE COW AT A TIME."`, `"So a farmer comes along with two cows. He reads it. He thinks about it for an hour."`, `"And then he puts one on top of the other one," says Corbet.`],
        [`"A man is fishing from my bridge," says Corbet. "All day. He doesn't catch a thing. So I say to him, what are you using?"`, `"Nothing, he says. So I say, then how do you expect to catch one?"`, `Corbet leans forward. "He says, I don't. I only don't want to go home."`],
        [`"My wife says to me, you never listen," says Corbet.`, `He waits. He goes on waiting.`, `"I THINK that it was my wife," says Corbet.`]
    ],
    Pell: [
        [`Pell stands up, and he unfolds a piece of paper. "A man goes to the doctor," he reads.`, `He turns the paper over. "The doctor is out," says Pell. He folds it up again, and he sits down.`],
        [`"This one has a goose in it," says Pell. He unfolds a piece of paper.`, `"It was a quarter past two," he reads. "There was a goose." He looks up, to see if everybody is ready.`, `"It was gone by three," says Pell.`],
        [`"What is the difference," reads Pell, "between a clock and a cabbage?"`, `Nobody knows. He turns the paper over. There is nothing on the back of it. He turns it over again.`, `"I have been hit by both," says Pell.`]
    ],
    Garrick: [
        [`"A barrel walks into a tavern," says Garrick. He has to stop. "No. Wait."`, `"It ROLLS," says Garrick. All of the rings in his beard are jingling. "It rolls into a tavern."`, `"I can't do it," says Garrick. "I can SEE it."`],
        [`Garrick takes a very deep breath. He looks you right in the eye.`, `Nothing happens for such a long time that somebody puts a hand on his shoulder.`, `"I have forgotten it," whispers Garrick. "But it was so GOOD."`]
    ],
    Maud: [
        [`"I had a cousin," says Maud. "He fell in the river."`, `She doesn't say anything else. She only looks at you. A drop runs down her nose, and it hangs there.`, `"He got out again," says Maud.`],
        [`Maud puts a small eel down on the table. It looks around.`, `"Go on," says Maud to the eel. "Tell them what you told ME."`]
    ],
    Tam: [
        [`"I know one," says Tam. He goes red. "There was a very big man, and he went through a very small door."`, `He thinks about it for some time. You can see that it is coming back to him.`, `"That was me," says Tam. "It isn't a joke. I'm sorry."`],
        [`"Knock, knock," says Tam.\n\n"Who is there?" says the whole table, without moving a face.`, `Tam looks at the door. "I don't know," he says. "Shall I go and see?"`]
    ],
    Wren: [
        [`Wren puts something down on the table, one after another. A button. A bean. A tooth.`, `She looks at the tooth. She looks along all of the faces.`, `"Smile," says Wren. "I only want to see whose it is."`]
    ],
    // They are not playing. They only come past.
    Nan: [
        [`"There is a hair in that soup," says Nan as she goes by. Everybody looks.`, `"No, there isn't," says Nan. "But you all LOOKED." She has gone before anybody can breathe.`],
        [`Nan comes in with a pot, and she looks at the table, at one long face after another.`, `"Which one of you is dead?" says Nan. "Only so that I know how many bowls."`]
    ],
    Osk: [
        [`Osk puts his head around the door. He looks at all of you for quite a while.`, `"One of you is sitting on the wet chair," says Osk. He doesn't say which one. He shuts the door again.`]
    ]
};
const LAST = {
    Emmerich: [
        [`Sir Emmerich puts down his glass. He looks straight in front of him. "The brown hen," he says, "has been promoted."`, `Somebody slides off the bench. "It is not a joke," says Sir Emmerich.`, `"It was a very moving ceremony," says Sir Emmerich.`],
        [`"The king," says Sir Emmerich, "once sat down on a hedgehog."`, `He looks straight in front of him. "I was holding the chair," he says. "I had seen the hedgehog."`, `"I had not been ASKED," says Sir Emmerich.`],
        [`"There has been a complaint," says Sir Emmerich, "about the brown hen."`, `"It came from the other hens. It was put into my hand this morning."`, `"They have all signed it," says Sir Emmerich.`]
    ],
    Corbet: [
        [`There is only Corbet left. He doesn't say anything. He looks at you, and he takes something out from under the table, very slowly.`, `It is the baker's hat. He puts it on the salt.`, `"Good evening, sir," says Corbet to the salt.`]
    ]
};
/** What it looks like when one of them can't hold it any more. */
const OUT = {
    Garrick: `Garrick is out. He has to be hit on the back.`,
    Tam: `Tam makes a sound like a door, and he has to leave the room. He is out.`,
    Pell: `Something has happened to Pell's shoulders. "I am only COUGHING," says Pell. He is out.`,
    Wren: `Wren has gone under the table, and the table is shaking. She is out.`,
    Maud: `Something runs down Maud's face. "That's river," says Maud. It isn't. She is out.`
};
const MINE = [
    [
        { text: 'Where I come from, I look after lost umbrellas', tell: `"What is an umbrella?" says somebody.\n\n<<"It's a roof. On a stick.">>\n\nIt is very quiet. You can see them turning it over in their heads. "And they FORGET it?" says a voice. "They have got a roof, on a stick, and they LEAVE it somewhere?" That is the end of half of the table.` },
        { text: 'I only came in to get out of the rain', tell: `Nobody laughs. Then somebody looks at the window. You can hear it coming down. You can hear it coming in, too, in three different places, into three of Hesta's buckets. Somebody makes a sound like a kettle, and he has to leave the room.` },
        { text: '(Say nothing, and look at the man across from you)', tell: `You only look at him. He lasts for four seconds. "WHAT?" he says. "What is it? Have I got it on my FACE?" He feels his face. Everybody looks at his face.` }
    ],
    [
        { text: 'Where I come from, people pay to walk on a machine', tell: `"And where does it take them?" says somebody.\n\n<<"Nowhere.">>\n\nThey think about it. You can hear the rain. "And then," says a voice, very carefully, "they have to walk HOME?"` },
        { text: 'We keep the cold in a box', tell: `"What for?"\n\n<<"For the milk. There's a light in it. It goes out when you shut the door.">>\n\nNobody says anything for a long time. Then a very small voice comes from the end of the table. "How do you KNOW?" it says.` },
        { text: "(Put on the baker's hat, very slowly)", tell: `Nobody moves. You put it on, and you turn it until it is straight. You look at them from under it. "One halfpenny," whispers somebody, and three of them go off the bench at once.` }
    ]
];

const table = (g) => tonight(g).plan?.list.find((e) => e.act === 'longface')?.who || ['Corbet'];
const face = (id) => [`${id.toLowerCase()}-${PEOPLE[id].faces.normal}`];
const nth = (g, id, all) => { const m = (g.folk[`jokes:${id}`] ||= { n: 0 }); return turnOf(all, m.n); };

/** Tonight's five turns. */
function rounds(g) {
    const players = table(g), n = g.folk.longFace || 0;
    const tellers = ['Corbet', ...players.filter((w) => w !== 'Corbet' && JOKES[w]).sort(() => Math.random() - 0.5)];
    const passing = ['Nan', 'Osk'].filter((w) => isHere(g, w));
    const three = [tellers[0], tellers[1] || 'Corbet', n % 2 || !tellers[2] ? passing[n % passing.length] : tellers[2]];
    const falling = players.filter((w) => OUT[w]).sort(() => Math.random() - 0.5);
    const last = players.includes('Emmerich') ? 'Emmerich' : 'Corbet';
    return [
        ...three.map((id, i) => ({ name: PEOPLE[id].name, cast: face(id), lines: nth(g, id, JOKES[id]), after: falling[i] ? OUT[falling[i]] : `Nobody has moved. A fly walks across the table, and it seems to be holding its breath, too.` })),
        { name: 'Your turn', art: 'long-face-table', cast: [], lines: [`Corbet points at you. "Go on, stranger," he says. "Make us suffer."`], choices: turnOf(MINE, n) },
        { name: PEOPLE[last].name, cast: face(last), lines: nth(g, last, LAST[last]), after: `It is very quiet. There is nobody left but you and ${PEOPLE[last].name}.` }
    ];
}

const LONG = {
    art: 'long-face-table', place: { name: 'Long Face' }
};
export const LONG_FACE = {
    LongFaceRules: {
        ...LONG,
        texts: (g) => (g.folk.longFace
            ? [`They move up. Nobody says hello. It is a sign of respect.`]
            : [
                `They move up for you, and somebody turns the candle, so that everybody can see your face. "If you want to LAUGH," says Corbet, "then you leave that alone. And if something in you says DON'T, then you hold on to it, quickly, with both hands. And the word can change, while you are looking at it. It's a terrible game."`,
                `When the button says [[Laugh]], leave it alone. When it says [[Don't laugh]], press it, or press SPACE, before it goes. Three mistakes, and you are out.`
            ]),
        choices: [
            { text: '(Make a long face)', action: 'longface', game: (g) => ({ rounds: rounds(g) }), next: 'LongFaceOver' },
            { text: 'Not with this face', next: home }
        ]
    },
    LongFaceOver: {
        ...LONG,
        do: (g) => {
            const { lost } = g.flag('score'), players = table(g);
            g.folk.longFace = (g.folk.longFace || 0) + 1;
            for (const id of [...players, 'Nan', 'Osk']) (g.folk[`jokes:${id}`] ||= { n: 0 }).n += 1;
            burn(g, 2);
            cheer(g, lost ? 16 : 12);
            change(g, { last: 'longface' });
            return lost ? { gold: -Math.min(g.stats.gold, players.length), sound: 'glass' } : { xp: 15 };
        },
        texts: (g) => {
            const { lost, mistakes } = g.flag('score');
            const last = table(g).includes('Emmerich') ? 'Emmerich' : 'Corbet';
            if (lost) return [{ cast: [], content: `It comes out through your nose. There is no way to describe the sound. The whole table points at you.` }, { art: 'tray', content: `You buy, for all of them. It is the most expensive joke of the evening, and you would do it again.` }];
            return last === 'Emmerich'
                ? [
                    `There is nobody left but you and Sir Emmerich. You look at each other. A log falls over in the fire. A very long time goes by${mistakes ? '' : ', and your face has not moved once'}.`,
                    { art: 'back-room', cast: ['emmerich-almost'], content: `Then something happens at one end of his mustache. "That was the draft," says Sir Emmerich. But he stands up, and he bows, and he buys.` }
                ]
                : [
                    `There is nobody left but you and Corbet. He looks at you, and you look at him. The hat is between you. A very long time goes by.`,
                    { art: 'back-room', cast: ['corbet-laughing'], content: `"Where did they GET you?" says Corbet. His whole face comes down like a wall. He puts his forehead on the table, next to the salt, and he hits the wood with his hand until somebody brings you a drink.` }
                ];
        },
        choices: [{ text: 'Never again', next: home }, { text: 'Again', next: 'LongFaceRules' }]
    }
};
