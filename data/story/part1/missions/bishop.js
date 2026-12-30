/**
 * Secret: The Bishop. Nobody sends the player to find it out, and the end of it is sad.
 *
 * What the whole town laughs about: he would not pay at the bridge, he went into the river hat first, he was too proud for the
 * oar, and Dunstan's gran took it back.
 * What happened: he was running because a child was in the river. He took off his hat, and he swam. He held the child up until it
 * had hold of the oar, and she pulled the oar back, because there was somebody on the end of it.
 * The child was Dunstan. He was four, and his gran told him that he had been in bed. THE GAME NEVER SAYS SO.
 *
 * The pieces: Dunstan's story (people/dunstan.js), the oar over the fire (moments.js: TavernFire), the housekeeper at the grave.
 * The notes `oar` and `hatOff` belong together (tavern/notes.js), and then the player can tell her, or not.
 * flag bishop: undefined | 'told' (she will come) -> 'truth' | 'silent' -> 'joke'
 */
import { tonight, change, burn, cheer, isHere, mark, part } from '../../../../systems/House.js';

const state = (g) => g.flag('bishop');
const knows = (g) => g.notes.list.includes('bishop');
const WATER = { at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'drip'] };
const GRAVE = { ...WATER, art: 'grave', place: { name: 'The fish steps' } };
const FIRE = { music: false, ambience: ['fire', 'voices'], art: 'fire', place: { name: 'By the fire' } };

export const BISHOP = {
    scenes: {
        FishSteps: {
            ...WATER, art: 'fish-steps', place: { name: 'The fish steps' },
            texts: (g) => (state(g) ? [
                `There are more flowers in front of the stone than there were. Somebody has put a plate down next to them, with a cloth over it, because of the rain. You lift up the corner of the cloth.`,
                { art: 'grave', do: { flags: { graveSeen: true } }, content: `It is a piece of pie. It is cherry.` }
            ] : [
                g.flag('graveMet') ? `The river is brown, and it is quick. She is there again, on the bench on the other side of the wall. She has brought new flowers.`
                    : `Behind the square there are some steps, and at the bottom of them there is the river. It is brown, and it is quick, and it doesn't make nearly as much noise as you had expected. On the other side of the wall there is a small churchyard. One of the stones in it has got a hat on.`
            ]),
            choices: (g) => (state(g) ? [] : [{ text: g.flag('graveMet') ? '(Sit down next to her)' : '(Look over the wall)', next: g.flag('graveMet') ? 'BishopAgainThere' : 'BishopGrave' }, { text: 'Go back up to the square', next: 'SquareRevisit' }]),
            next: 'SquareRevisit'
        },
        BishopGrave: {
            ...GRAVE,
            do: { flags: { graveMet: true } },
            texts: [
                `The hat is cut into the stone. The man who did it was good at hats. There are fresh flowers in front of it, and there is an old woman on the bench. She has got her good coat on, and she looks at you as if you were late.`,
                { cast: ['housekeeper'], content: `"Well, go on," says the old woman. "Laugh. They mostly do. They are very nice about it. They wait until they are around the corner."` }
            ],
            choices: [
                { text: 'Did you know him?', next: 'BishopKnew' },
                { text: "I'm only passing", next: 'SquareRevisit' }
            ]
        },
        BishopKnew: {
            ...GRAVE, cast: ['housekeeper'],
            do: { flags: { graveTalk: true }, xp: 10 },
            texts: [
                { cast: ['housekeeper-straight'], content: `The old woman does not get up from beside the stone. She goes on arranging her flowers, and talks with her back to you. "I kept house for him," she says. "He never once got to the end of his dinner. Somebody would shout in the street, and he had gone, with the napkin still on." She moves one of the flowers a little to the left. "He dripped on my stairs, every morning, for fourteen years."` },
                { cast: ['housekeeper-soft'], note: 'hatOff', content: `"He took his hat off for two things," says the old woman. "To sleep, and to swim."` },
                { cast: ['housekeeper-straight'], content: `She looks at the stone, with the hat on it. "And then he went and drowned himself over a penny," she says. "And they made a song about it. Forty-five years, I have been ashamed of him. I was never ashamed of him for one day before that."` }
            ],
            next: 'SquareRevisit'
        },
        BishopAgainThere: {
            ...GRAVE,
            texts: (g) => [{ cast: ['housekeeper'], content: g.flag('graveTalk')
                ? `She moves her basket, so that you can sit down. For a while neither of you says anything. "You came back," says the old woman. "They don't usually."`
                : `"You again," says the old woman. She moves her basket, so that you can sit down. "You didn't laugh, last time," she says. "I listened."` }],
            choices: (g) => [
                ...(g.flag('graveTalk') ? [] : [{ text: 'Did you know him?', next: 'BishopKnew' }]),
                ...(g.linked('hat') ? [{ text: 'He took it off. He went in to swim', next: 'BishopTell' }, { text: '(Say nothing, and help her with the flowers)', next: 'BishopSilent' }] : []),
                { text: '(Sit there for a bit, and go)', next: 'SquareRevisit' }
            ]
        },
        BishopTell: {
            ...GRAVE, cast: ['housekeeper-straight'],
            do: { flags: { bishop: 'told' }, light: 1, xp: 30 },
            texts: [
                `It isn't long, but it takes you some time to get it out: the oar over the fire, and how low down the scratches are, and how close together. You hold up your hand, to show her how small. She looks at your fingers.`,
                { cast: ['housekeeper-soft'], content: `She doesn't say anything for so long that the river gets louder. "Then he was running," says the old woman. "That is why he wouldn't stop for the penny." She takes out her handkerchief, and she doesn't use it. She folds it in four.` },
                { cast: ['housekeeper-straight'], content: `"And they tell it in that place every night?" she says.\n\n<<"Most nights.">>\n\nShe does up her top button. "At what time?" says the old woman.` }
            ],
            next: 'SquareRevisit'
        },
        BishopSilent: {
            ...GRAVE, cast: ['housekeeper'],
            do: { flags: { bishop: 'silent' } },
            texts: [
                `You hold the jar, and she puts them in, one at a time. One of them has got a broken neck. She ties it to another one with a bit of thread, and she turns it around, so that nobody can see it.`,
                { cast: ['housekeeper-soft'], content: `"That was kind," says the old woman. She gets up, and she brushes down her coat. "He was a silly man, I suppose," she says. "But he was very clean."` }
            ],
            next: 'SquareRevisit'
        }
    },

    inside: {
        /** Only if you look up by yourself: the choice is in TavernFire. */
        BishopOar: {
            ...FIRE, art: 'oar',
            do: { flags: { oarSeen: true } },
            texts: [
                `There is an oar over the fireplace. It has been up there for so long that the smoke has painted it the same color as the wall, and you must have sat underneath it a dozen times. You get up on the bench.`,
                { art: 'oar-marks', note: 'oar', content: `There are some scratches in the wood, quite low down on the blade. They are close together, four of them, and then four more. You put your own hand over them. Your fingers are much too wide.` },
                { art: 'fire', content: `"Get off the furniture," says somebody. You get off the furniture.` }
            ],
            next: 'TavernHub'
        },

        // ---------------------------------------------------------------- she comes, on a full night
        BishopNight: {
            ...FIRE,
            do: (g) => { change(g, { burnt: 12, merry: 20 }); mark(g, 'bishopNight'); return { flags: { bishop: 'truth' }, xp: 40, achievement: { id: 'bishop', name: 'Hat first', text: 'Found out what happened by the fish steps.' } }; },
            texts: [
                { art: 'front-door', cast: ['housekeeper'], content: `Somebody says the word "hat", and a man goes to shut the door, so that the story can't get out. There is an old woman standing in it. She has got her good coat on, and both of her gloves. "After you," says the man. He thinks that she has come for the story.` },
                { cast: ['crowd-standing'], content: `She doesn't sit down. She stands by the wall with her basket in front of her, and she listens to all of it: the penny, and the fish, and the voice that everybody does. Nobody has seen her. They are all looking at Dunstan.` },
                { cast: ['dunstan-laughing'], content: `"And she THOUGHT about it," says Dunstan. "And she took the oar BACK!"\n\nThe roof nearly comes off. The old woman waits. She has had a good deal of practice.` },
                { cast: ['housekeeper-straight'], ambience: ['fire'], content: `Then it is almost quiet, and she says it, and not very loudly. "He took it off."\n\nSomebody laughs. It is the wrong place, and he stops.` },
                { cast: ['housekeeper-straight'], content: `"The hat," says the old woman. "He took it off, because he was going to swim. There was a child in the river. He could hear it from the bridge." She is talking to the oar. "He held it up until it had got hold of that. And she pulled it back, because there was somebody on the end of it."` },
                { cast: ['housekeeper-soft'], content: `She does up the button on her glove. "And when she held it out again there was only the hat," she says. "That's all. I kept house for him. I only wanted it to have been said in here once."` },
                { cast: ['dunstan-straight'], content: `Nobody laughs. Somebody puts down his mug, as if it were asleep. Dunstan is still smiling. He has been watching her mouth. He goes on smiling for a while, the way that a wheel goes on turning. Then he looks up at the oar, and he looks at it for a very long time.` },
                { cast: ['pell-worried'], when: (g) => isHere(g, 'Pell'), content: `Pell gets up. He doesn't say anything. He takes his stool, and he puts it down again on the other side, between Dunstan and the room.` }
            ],
            choices: [
                { text: '(Walk her home)', next: 'BishopHome' },
                { text: '(Stay with the others)', next: 'BishopStay' }
            ]
        },
        BishopHome: {
            music: false, ambience: ['rain', 'wind'], art: 'lane', place: { name: 'The lane' },
            texts: [
                { cast: ['housekeeper'], content: `You carry the lantern. She walks quickly for somebody of her age, and she doesn't say anything until you get to the river. Then she stops, and she looks at the place for a while. It is only some steps.` },
                { cast: ['housekeeper-soft'], content: `"He would have been late for his supper anyway," says the old woman. And then she laughs. It is quite a nice laugh. It seems to surprise her as much as it surprises you.` }
            ],
            next: 'TavernLastCandle'
        },
        BishopStay: {
            ...FIRE, ambience: ['fire'],
            texts: [
                `Nobody tells another story. After a while Nan comes out of the kitchen with a pot, and she goes around with it, and she gives some to everybody. Osk doesn't write it down.`,
                { cast: ['dunstan-faraway'], content: `Dunstan eats all of his. He puts the spoon down next to the bowl, and he looks at his hands. "It is very LOUD in here tonight," says Dunstan.\n\nYou can hear the fire. You can hear somebody's boots drip.` }
            ],
            next: 'TavernLastCandle'
        },

        // ---------------------------------------------------------------- or nobody says anything
        BishopTold: {
            ...FIRE,
            do: (g) => { burn(g); return { flags: { bishop: 'joke' }, xp: 15 }; },
            texts: [
                { cast: ['dunstan-laughing'], content: `"Did I ever tell you about the BISHOP?" says Dunstan. He has told everybody in the room, about forty times. A man goes to shut the door, so that it can't get out.` },
                { cast: ['crowd-standing'], content: `It is all there: the penny, and the fish, and the voice. ((He took it off.)) Everybody around you has already got his mouth open for the last line.` },
                { cast: ['dunstan-laughing'], content: `"And she THOUGHT about it," says Dunstan. He waits. He is so happy that it is almost hard to look at. He is looking at you.` }
            ],
            choices: [{ text: '(Say it with them)', next: 'BishopSaid' }]
        },
        BishopSaid: {
            ...FIRE, cast: ['dunstan-hug'],
            do: (g) => { cheer(g, 12); return {}; },
            texts: [`<<"AND SHE TOOK THE OAR BACK!">>\n\nYou are one of the loud ones. The roof nearly comes off, and Dunstan picks you up, and he doesn't put you down for some time. It is over his shoulder, up there in the smoke. You look at the fire instead.`],
            next: 'TavernHub'
        }
    },

    comes: (g) => (['told', 'silent'].includes(state(g)) ? ['Dunstan', 'Pell', 'Garrick', 'Corbet', 'Nan'] : []),
    full: (g) => ['told', 'silent'].includes(state(g)),
    happens: (g) => (!['supper', 'late'].includes(part(g)) || tonight(g).level !== 'full' || !isHere(g, 'Dunstan') ? null : { told: 'BishopNight', silent: 'BishopTold' }[state(g)] || null)
};

/** In the square: you have heard about him, and you have legs (road-and-square.js). */
export const canGoToTheRiver = (g) => knows(g) && (!state(g) || (state(g) === 'truth' && !g.flag('graveSeen')));
/** By the fire: you know the story, and you look up (tavern/moments.js). */
export const canSeeTheOar = (g) => knows(g) && !g.flag('oarSeen');
