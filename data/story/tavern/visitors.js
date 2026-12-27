/**
 * visitors.js - who else can come in at the door.
 *
 * Ragnor or Eliza: only when Tobin is home, and never both, because somebody has to stay with him. The player chooses,
 *   and the one who stayed at home is asked first the next time. What they do here is in acts/visitors.js.
 * Corin, a wounded man: once in the game, when the house is as merry as it can get. What happens to him is up to the player.
 */
import { tonight, change, cheer, burn, isHere } from '../../../systems/House.js';
import { home } from './evening.js';

export const GUESTS = {
    Ragnor: { name: 'Ragnor', about: 'He has only come to look at the prices', faces: {}, stands: 'ragnor-prices' },
    Eliza: { name: 'Eliza', about: 'She has got the evening off', faces: {}, stands: 'eliza-door' },
    Corin: { name: 'Corin', about: 'He has come a long way', faces: { normal: 'clean' }, stands: 'corin-soup' }
};

// ---------------------------------------------------------------- Ragnor or Eliza
const visits = (g) => g.flag('visits') || {};
/** Who would like to come along tonight? Decided once for each evening. */
function offer(g) {
    const t = tonight(g);
    if (t.offer !== undefined) return t.offer;
    let who = null;
    if (g.flag('tobin') === 'saved' && !g.flag('tobinDead') && t.n >= 1) {
        const willing = ['Ragnor', 'Eliza'].filter((w) => (g.annoyed[w] || 0) < 2);
        const count = (visits(g).Ragnor || 0) + (visits(g).Eliza || 0);
        if (willing.length && (!count || Math.random() < (count < 4 ? 0.6 : 0.25))) {
            const stayed = g.flag('stayedHome');
            who = willing.length === 1 ? willing[0] : stayed && Math.random() < 0.7 ? stayed : !count || Math.random() < 0.5 ? 'both' : willing[Math.floor(Math.random() * 2)];
        }
    }
    change(g, { offer: who });
    return who;
}
export const visitorWaits = (g) => Boolean(offer(g));

const comes = (who, other) => (g) => {
    const t = tonight(g);
    change(g, { who: [...t.who, who], offer: null, merry: Math.min(100, t.merry + 4) });
    (g.folk[who] ||= { step: 0, met: true, sits: 0, told: [], heard: [], asked: [] }).met = true;
    return { annoy: { [who]: -1 }, flags: { visits: { ...visits(g), [who]: (visits(g)[who] || 0) + 1 }, stayedHome: other } };
};

export const VISITORS = {
    VisitorAsks: {
        music: false, ambience: ['rain', 'voices'], art: 'outside', place: { name: 'The lane' },
        texts: (g) => {
            const who = offer(g), stayed = g.flag('stayedHome') === who;
            if (who === 'Ragnor') return [{ cast: ['ragnor-prices'], content: stayed
                ? `You have got your hand on the door when somebody coughs behind you. It is Ragnor, in his good coat. "She says that it's my turn," he says. He looks up at the sign. "I am only going to look at his PRICES," says Ragnor.`
                : `You have got your hand on the door when somebody coughs behind you. It is Ragnor. He is looking at the sign as if he wanted to buy it. "I happened to be passing," he says. His shop is at the other end of the town.` }];
            if (who === 'Eliza') return [{ cast: ['eliza-door'], content: stayed
                ? `Somebody is standing under the edge of the roof with her hood up. It is Eliza. "He's asleep," she says. "Father is sitting on the end of the bed, so that he can't get out without waking him." She looks up at all of the windows. "It's my turn," says Eliza.`
                : `Somebody is standing under the edge of the roof with her hood up. It is Eliza. "Father says that I have to go out," she says. "He says that I have started to talk to the bottles." She looks up at all of the windows. "Is it always as loud as that?"` }];
            return [
                { cast: ['ragnor-prices', 'eliza-door'], content: `You have got your hand on the door when somebody shouts after you. Two people are coming down the lane with one coat over both of their heads. "I only want to look at his PRICES," says Ragnor.\n\n"I only want to sit down somewhere that isn't there," says Eliza.` },
                { cast: ['ragnor-prices', 'eliza-door'], content: `Then they look at each other, and they both stop smiling at the same moment. "Who is with Tobin?" says Eliza.\n\n"I thought that YOU had asked somebody," says Ragnor. They look back up the lane. "One of us has to go back," they say. And then they look at you.` }
            ];
        },
        choices: (g) => {
            const who = offer(g);
            return [
                ...(who !== 'Eliza' ? [{ text: 'Come on in, Ragnor', do: comes('Ragnor', who === 'both' ? 'Eliza' : null), next: 'VisitorRagnor' }] : []),
                ...(who !== 'Ragnor' ? [{ text: 'Come on in, Eliza', do: comes('Eliza', who === 'both' ? 'Ragnor' : null), next: 'VisitorEliza' }] : []),
                { text: 'Another night', do: () => { change(g, { offer: null }); }, next: 'VisitorNobody' }
            ];
        }
    },
    VisitorRagnor: {
        music: false, ambience: ['rain', 'voices'], art: 'front-door', place: { name: 'Ragnor' },
        texts: (g) => [{ cast: ['ragnor-prices'], content: `${g.flag('stayedHome') === 'Eliza' ? `"Bring me something," says Eliza. She pulls the whole coat over her own head, and she runs. ` : ''}Ragnor wipes his boots for a long time. He looks at the wall of other people's boots, and you can see him putting a price on each of them. Then he takes a deep breath, like a man who is going under water, and he goes in.` }],
        next: 'TavernHub'
    },
    VisitorEliza: {
        music: false, ambience: ['rain', 'voices'], art: 'front-door', place: { name: 'Eliza' },
        texts: (g) => [{ cast: ['eliza-door'], content: `${g.flag('stayedHome') === 'Ragnor' ? `"I'll count the spoons, then," says Ragnor. He goes back up the lane, and he doesn't look around until he thinks that you have both gone in. ` : ''}Eliza takes off her hood. She stands there for a moment with her eyes shut, and she listens to it: all of the voices, and the spoons, and somebody singing the wrong song. "Oh," says Eliza. "They're all just TALKING."` }],
        next: 'TavernHub'
    },
    VisitorNobody: {
        music: false, ambience: ['rain', 'voices'], art: 'front-door', place: { name: 'The front door' },
        texts: [`"Another night, then," you hear behind you. When you look around there is only the rain, and somebody's back, and a coat that is held up over it.`],
        next: 'TavernHub'
    },

    // ---------------------------------------------------------------- Corin
    CorinArrives: {
        music: false, art: 'front-door', place: { name: 'The door' },
        do: (g) => { change(g, { act: null }); return { flags: { corin: 'door' } }; },
        texts: (g) => [
            { art: tonight(g).last === 'darts' ? 'back-room' : 'big-room', cast: ['singing'], ambience: ['fire', 'crowd'], content: {
                darts: `Somebody has given you a dart, and you have got your arm back to throw. The whole house is shouting. They are shouting for you, and for the king, and for the nose.`,
                longface: `Somebody has begun another one, about a pig, and you know already that you won't survive it. The whole house is singing in the next room. You can feel it in the bench.`
            }[tonight(g).last] || `It is the loudest that this house has ever been. There are people on the tables. There are people on the people on the tables. Somebody has got you around the neck, and somebody has got him around the neck, and it goes on like that as far as the kitchen.` },
            { ambience: ['rain'], content: `Then the door opens. It doesn't bang. It only opens, and the rain comes in. The singing stops at the front first, and then further back, until there is one man left at the end of the room, all by himself, with a goose. Then he stops, too.` },
            { cast: ['corin-door'], content: `There is a man standing there. He is wet through. He has got one hand pressed against his side, and something dark is coming out between his fingers. He looks along all of the faces. "I'm sorry," he says. "Is there somebody here who helps people?"` },
            { cast: ['corin-hurt'], content: `"It was the same storm," says the man. "It went over us first. I have been to four towns. They were all very sorry."` },
            { art: 'big-room', cast: ['crowd-standing'], content: `Nobody moves. You can hear the water running out of his coat. Then you notice that they are not looking at him any more. They are looking at you.` }
        ],
        choices: [
            { text: '(Get up, and give him your place by the fire)', do: { light: 2 }, next: 'CorinSeat' },
            { text: '(Give him one of your potions)', when: (g) => g.count('major_health') + g.count('minor_health') > 0, do: (g) => { g.removeConsumable(g.count('minor_health') ? 'minor_health' : 'major_health'); return { light: 3 }; }, next: 'CorinPotion' },
            { text: 'Eliza! Over here!', when: (g) => isHere(g, 'Eliza'), do: { light: 2 }, next: 'CorinEliza' },
            { text: '(Give him some money)', hint: '10 gold', when: (g) => g.stats.gold >= 10, do: { gold: -10, light: 1 }, next: 'CorinMoney' },
            { text: 'We have got nothing left here, either', do: { shadow: 2 }, next: 'CorinGoes' }
        ]
    },
    CorinSeat: {
        music: false, ambience: ['fire', 'rain'], art: 'fire', place: { name: 'By the fire' },
        texts: [`You get up. That is all that you do. But somebody else gets up as well, and then somebody has got his arm, and somebody has got his coat, and there is a bowl, and a blanket, and a hand that shuts the door. It is as if they had all only been waiting to see who would go first.`],
        next: 'CorinSleeps'
    },
    CorinPotion: {
        music: false, ambience: ['fire', 'rain'], art: 'fire', cast: ['corin-thankful'], place: { name: 'The man at the door' },
        texts: [`You go up to him, and you put it into his hand, and you take out the cork for him, because his fingers don't work. He drinks it. He looks at the empty bottle. "What do I owe you?" he says. You shake your head. He begins to cry, without making any noise, and he doesn't seem to notice.`, `Then a bench falls over. They have all got up at the same time. Somebody has got his arm, and somebody has got his coat, and four different people are bringing four different blankets.`],
        next: 'CorinSleeps'
    },
    CorinEliza: {
        music: false, ambience: ['fire', 'rain'], art: 'fire', cast: ['eliza-door', 'corin-hurt'], place: { name: 'Eliza' },
        texts: [`She is there already. She came over the table. "Take your hand away," says Eliza to him. "No, let me see it. It's all right. I've got a brother." She doesn't look around. "Hot water," she says. "And a clean cloth, and somebody who doesn't faint."\n\nNine people run.`],
        next: 'CorinSleeps'
    },
    CorinMoney: {
        music: false, ambience: ['fire', 'rain'], art: 'front-door', cast: ['corin-hurt'], place: { name: 'The man at the door' },
        texts: [`You count ten gold into his hand. He looks at it. He holds it very carefully, so as not to get blood on it. "Thank you," he says. "That is more than anybody else gave." He doesn't know what to do with it. There isn't anything to buy at a door, in the rain.`, { art: 'fire', cast: [], content: `"Oh, for heaven's SAKE," says somebody, and a bench falls over, and then they are all up. Somebody has got his arm. Somebody takes the money out of his hand, and puts it in his pocket for him, and buttons it.` }],
        next: 'CorinSleeps'
    },
    CorinSleeps: {
        music: false, ambience: ['fire', 'rain'], art: 'fire', cast: ['corin-asleep'], place: { name: 'Corin' },
        do: (g) => { burn(g, 2); change(g, { who: [...tonight(g).who, 'Corin'], plan: null, last: null }); g.folk.Corin = { step: 0, met: true, sits: 0, told: [], heard: [], asked: [] }; return { flags: { corin: 'asleep', corinSince: tonight(g).n }, xp: 25 }; },
        texts: (g) => [
            `They put him on the bench by the fire. Somebody does up his side with a clean cloth, and somebody asks him what he is called. "Corin," he says. He is asleep before anybody can ask him anything else.`,
            { cast: ['corin-asleep'], content: `It is quiet for a while. "Four towns," says somebody. Nobody answers.${isHere(g, 'Osk') ? ` Then Osk goes to the slate. He draws a small door on it, with nobody in it, and he doesn't make any mark behind it.` : ''} After that they begin to talk again, but low, and they take turns, so that there is always somebody who isn't talking, and who can hear him breathe.` }
        ],
        next: home
    },
    CorinGoes: {
        music: false, ambience: ['rain', 'wind'], art: 'front-door', cast: ['corin-door'], place: { name: 'The man at the door' },
        do: (g) => { burn(g, 2); cheer(g, -100); change(g, { cap: 24, last: null }); return { flags: { corin: 'gone' } }; },
        texts: [
            `He nods. You can see that he had known how it would go, and that he had only wanted to be sure. "Thank you," he says. He really means it. He goes out again backwards, so that he can hold the door, and he shuts it very carefully behind him, so that the rain won't come in.`,
            { art: 'big-room', cast: [], ambience: ['fire', 'rain'], content: `Nobody looks at you. Somebody picks up a bench. There is some water on the floor, where he was standing, and it isn't all water. After a while Wren's broom comes, and goes over it, and goes over it again.` },
            { art: 'big-room', cast: [], content: `Nobody sings any more that night.` }
        ],
        next: home
    }
};

/** Corin sleeps for two days. Then he sits up. */
export function corinTonight(g) {
    const state = g.flag('corin'), t = tonight(g);
    if (state !== 'asleep' && state !== 'awake') return;
    if (state === 'asleep' && t.n >= (g.flag('corinSince') || 0) + 2) g.setFlags({ corin: 'awake' });
    if (!t.who.includes('Corin')) change(g, { who: [...t.who, 'Corin'] });
}
