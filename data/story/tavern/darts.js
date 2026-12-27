/** darts.js - playing darts in the back room: who you can play against, and what people say. The game itself is ui/DartsGame.js. */
import { tonight, burn, cheer, isHere, change } from '../../../systems/House.js';
import { home } from './evening.js';

const BET = 5;
const back = (g) => tonight(g).plan?.list.find((e) => e.act === 'darts')?.who || [];

/** What is said while you throw. One of them is picked. */
const SAYS = {
    crown: [`It goes right into the middle of the crown. "LONG LIVE THE KING!" shouts the whole room.`, `The crown! Somebody puts a mug in your hand, and takes it away again, because you need that hand.`, `It goes into the crown, and it stays there, and it hums.`],
    beard: [`It goes into the beard. A bit of something comes out.`, `The beard. "He never felt that," says somebody.`, `It disappears into the beard. You can only see the feathers.`],
    frame: [`It hits the frame. "That's oak," says a voice, with respect.`, `The frame. It counts. Nobody remembers why.`],
    nose: [`It goes into the nose. You get nothing for it. It is the loudest cheer of the evening.`, `The nose! They are banging on the tables.`, `Into the nose, right up to the feathers. Three people want to shake your hand.`],
    face: [`It goes into his cheek. He takes it very well.`, `It lands somewhere on his face, where it is worth nothing to anybody.`],
    eye: [`It goes into the eye. The cheer starts, and then it doesn't come.`],
    coat: [`It goes into his coat. "Mind the velvet," says somebody.`, `It goes into the shoulder. Nobody says anything. It is quite a kind silence.`],
    wall: [`It goes into the wall. "The wall moved," says a voice. "I saw it."`, `You don't hear it land. Somewhere behind the painting, somebody says, "Ow."`]
};
const RIVALS = {
    Garrick: {
        chances: { crown: 0.13, beard: 0.27, frame: 0.2, nose: 0.2 }, hint: `He bets ${BET} gold`,
        start: `Garrick spits in his hands. Then he shakes yours.`,
        other: [`Garrick throws as if the painting had said something about his beard. It takes two people to get the darts out again.`, `Garrick shuts one eye, and then, to be fair, the other one. He throws.`, `"Stand BACK," says Garrick. Everybody has done so already.`]
    },
    Corbet: {
        chances: { crown: 0.17, beard: 0.32, frame: 0.18, nose: 0.13 }, hint: 'If you win, he tells you a story',
        start: `"If I win, you go and get me a pie," says Corbet. "If you win, I will tell you something that I have never told anybody." The whole room groans. They have all heard it.`,
        other: [`Corbet charges each of his darts a halfpenny before he lets it go.`, `Corbet throws under his arm, with his back turned. It is no better, and it is no worse.`, `"Halt," says Corbet to the dart. It doesn't.`]
    },
    Maud: {
        chances: { crown: 0.6, beard: 0.3, frame: 0.05, nose: 0.02 }, hint: 'For nothing. She always wins',
        start: `Maud wipes her hand on her coat. It makes the hand wetter. "Go on," she says. "You first. I like to watch."`,
        other: [`Maud throws. She is looking at you while she does it.`, `Maud throws all three of them at once. They go to three different places, and all of the places are the crown.`, `"Hm," says Maud. She has got her other hand in the basket, to keep the lid down.`]
    }
};
const start = (who) => (g) => ({
    name: who, chances: RIVALS[who]?.chances, drinks: tonight(g).drinks, steady: Boolean(g.flag('maudWeight')),
    says: { ...SAYS, start: RIVALS[who]?.start || `You have got the painting to yourself. He looks at you, and he waits.`, other: RIVALS[who]?.other || [] }
});
const play = (who, text = who) => ({ text, hint: RIVALS[who]?.hint || 'Nobody is counting', action: 'darts', game: start(who), do: { flags: { rival: who } }, next: 'DartsOver' });

/** What it was worth in the end. */
const won = (g) => g.flag('score').you > g.flag('score').other;
const RESULT = {
    Garrick: (g) => (won(g)
        ? g.folk.dartsWon > 1 ? `You win again. "Best of NINE," says Garrick. He counts the money into your hand as if each coin were a tooth.` : `You win. "Best of FIVE," says Garrick at once. He counts the money into your hand as if each coin were a tooth.`
        : `"HA!" says Garrick. He takes your money, and he picks you up, and he carries you to the bar, so that he can tell people about it with you in his hand.`),
    Corbet: (g) => (won(g)
        ? [`"All right," says Corbet. He pulls you into the corner, and he looks over his shoulder. "The man with the bear," he says. "The one who said that it was his uncle. It WAS." He nods, very slowly. "He had it from his mother's side."`, `When you come out of the corner, nine people want to know if it was the one about the bear.`]
        : `You go and get him a pie. Nan looks at you. "He won, did he?" she says. She gives you the one with the most crust. She doesn't let you pay for it.`),
    Maud: (g) => (won(g)
        ? `It is completely quiet. Somebody adds it up again. Maud looks at the painting, and she looks at you, and she wrings out one of her sleeves. "Well," says Maud. "There's a first time." She puts a coin in your hand. It is wet, and it has a hole in it. "I'm having it framed," she says. She means you.`
        : `"Don't feel bad," says Maud. "I do this to everybody."`)
};

export const DARTS = {
    DartsWho: {
        art: 'back-room', place: { name: 'Darts' },
        texts: [`Three darts each, and three rounds. The crown is five, and the beard is two, and the frame is one. "And the nose is NOTHING," says somebody. "And we all cheer."`],
        choices: (g) => [
            ...back(g).filter((w) => w !== 'Garrick' || g.stats.gold >= BET).map((w) => play(w, `Play against ${w}`)),
            play(null, 'Only practice'),
            { text: 'Not now', next: home }
        ]
    },
    DartsOver: {
        art: 'back-room', place: { name: 'Darts' },
        do: (g) => {
            const { you, other } = g.flag('score'), rival = g.flag('rival');
            burn(g, rival ? 2 : 1);
            cheer(g, 7 + Math.min(6, g.flag('score').hits.nose * 2 || 0));
            change(g, { last: 'darts' });
            if (rival && you > other) g.folk.dartsWon = (g.folk.dartsWon || 0) + 1;
            return {
                ...(rival === 'Garrick' ? { gold: you > other ? BET : -BET } : rival === 'Maud' && you > other ? { gold: 1, xp: 20 } : { xp: 2 }),
                ...(rival && rival !== 'Garrick' && you > other ? { light: 1 } : {})
            };
        },
        texts: (g) => {
            const { you, other, hits } = g.flag('score'), rival = g.flag('rival');
            const face = rival ? { art: 'back-room', cast: [`${rival.toLowerCase()}-${won(g) === (rival === 'Garrick') ? RIVAL_FACES[rival] : 'laughing'}`] } : { art: 'back-room' };
            const total = rival ? `You have got ${you}, and ${rival} has got ${other}.` : `You have got ${you}. Nobody saw it.`;
            return [
                { ...face, content: `${total}\n\n${[rival ? RESULT[rival](g) : `You pull out the darts, and you put them back in the mug. He looks past you, at the door, as if somebody better might come in.`].flat()[0]}` },
                ...[rival ? RESULT[rival](g) : []].flat().slice(1).map((content) => ({ ...face, content })),
                ...(hits.eye && isHere(g, 'Emmerich') && !g.flag('emmerichEye') ? [{
                    art: 'back-room', cast: ['emmerich-dart'], do: { flags: { emmerichEye: true }, light: 1 },
                    content: `There is still a dart in the eye. Nobody has touched it. Sir Emmerich has got up. He walks down the whole length of the room, and he takes it out, very gently, the way that you take out a splinter. Then he walks all the way back, and he gives it to you with the handle first. "It is yours, I believe," says Sir Emmerich.\n\nAfter that everybody aims a little lower.`
                }] : [])
            ];
        },
        choices: (g) => [
            ...(g.flag('rival') && (g.flag('rival') !== 'Garrick' || g.stats.gold >= BET) && back(g).includes(g.flag('rival')) ? [play(g.flag('rival'), won(g) ? 'Once more, then' : 'I want another go')] : []),
            { text: 'That is enough', next: home }
        ]
    }
};
const RIVAL_FACES = { Garrick: 'outraged', Corbet: 'straight', Maud: 'halfsmile' };
