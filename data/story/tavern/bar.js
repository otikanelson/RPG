/** bar.js - eating, drinking, buying a round, paying, sleeping, and the morning after. What it all costs is in money.js. */
import { tonight, change, cheer, part, isHere, turnOf } from '../../../systems/House.js';
import { PRICES, canPay, pay, priceOf, owed } from './money.js';
import { home } from './evening.js';

const times = (g, what) => { const m = (g.folk[`count:${what}`] ||= { n: 0 }); m.n += 1; return m.n - 1; };
const seen = (g, what) => (g.folk[`count:${what}`]?.n || 1) - 1;
/** Pay for something, and get something for it. */
const both = (a, b) => ({ ...a, ...b, flags: { ...a.flags, ...b.flags } });
const buy = (price, what) => ({ hint: (g) => priceOf(g, price, what), disabled: (g) => !canPay(g, price), do: (g) => pay(g, price) });

// ---------------------------------------------------------------- food
/** You got Nan's big pot back from the troll (part1/missions/troll.js). */
const bigPot = (g) => Boolean(g.flag('potBack'));
const FOOD = {
    soup: {
        share: 1 / 3, tell: [
            [`You don't have to find a place. You only stand still for slightly too long, and there is a bowl in your hands. "Eat that," says somebody. By the time that you look around she is back in the kitchen.`,
                `It is good. There are no onions in it. The man next to you looks into your bowl, and then into his own, which is mostly onions. He opens his mouth, and he thinks better of it, and he goes on eating.`],
            `The soup is so thick that the spoon stands up in it, and then, very slowly, it lies down. You eat all of it, and you wipe the bowl with the bread. Somewhere behind you, somebody sighs with happiness.`,
            `There is a carrot in it that has been cut into the shape of a star. You look around. Nobody else has got a star. You don't say anything about it.`,
            `You eat standing up, between a man who is telling a story and the man whom he is telling it to. You laugh when they laugh. The soup is hot all the way down.`
        ]
    },
    bread: {
        share: 0.1, more: { flags: { bread: 1 } }, tell: [
            `The bread is still warm, and the cheese is not from this year. You eat half of it. You put the other half in your pocket, for somebody.`,
            `You cut it in two. You eat one half, and it is over far too quickly, and you have to be quite firm with yourself about the other half.`
        ]
    },
    stew: {
        share: 1 / 2, tell: [
            `It is green, and there is something in it that you decide not to look at. You eat it with your eyes shut. When you open them again the bowl is empty, and you are looking around to see who did it.`,
            (g) => (isHere(g, 'Maud') ? `"That's Eel," says Maud, as she goes past. She looks into your bowl for a moment. "He was never any trouble," she says.` : `It tastes of river, and of pepper, and of somebody who has been doing this for thirty years. A bone gets stuck in your teeth. It feels like a compliment.`)
        ]
    },
    pie: {
        share: 2 / 3, over: 10, tell: [
            { art: 'food', content: `You get the corner. The people on both sides of you look at the corner, and then they look at you, and you can feel yourself going up in the world. You don't talk while you are eating it. It would be like talking in church.` },
            { art: 'food', content: `The crust breaks, and the steam comes out, and for a moment nobody in the whole room has any troubles. You feel as if you could walk through a wall. You decide to digest first.` },
            { art: 'food', content: `It is a different pie each time, and it is always the best one. You have stopped trying to understand it.` }
        ]
    }
};

/** The same food in the morning, when the house is empty. */
const BREAKFAST = {
    soup: [
        `It is what is left of last night's, and it has got better by itself. You have a whole bench to eat it on. You sit at the end of it anyway, as if somebody might still come.`,
        `Somebody has put an egg in it, because it is morning. That seems to be the only difference between soup and breakfast.`,
        `You eat it looking out of the window. A man comes past in the lane with a door on his back. He nods to you, as far as you can with a door.`
    ],
    bread: [
        `The first loaf of the day is too hot to hold, so you keep changing hands. You eat half of it. You put the other half in your pocket, and it keeps you warm on that side.`,
        `You get the one from the end of the row, which has come out crooked. It tastes exactly as good as the straight ones. You eat half of it, and you keep the rest.`
    ],
    stew: [
        `It is a brave thing to do in the morning. The first spoon is an argument. By the fourth one you are both getting used to each other.`,
        `There is nobody around to see your face, so you let it do what it wants. It is very filling. You sit still for a while, so that everything can find its place.`
    ],
    pie: [
        { art: 'food', content: `It is cold, and it is from yesterday, and you didn't know that there could be any left. "There can't be," says a voice from the kitchen. "So you haven't had any." You haven't had any twice.` },
        { art: 'food', content: `You eat it standing at the bar, out of your hand, with the light coming in. It is probably the best thing that you have ever done before breakfast.` }
    ]
};

// ---------------------------------------------------------------- drinks
const DRINKS = {
    small: { cheer: 3, tell: [`It is brown, and it is thin, and it is wet. That is all that anybody has ever asked of it.`, `You drink it, and you put the mug down. Nothing has changed, except that everything is about one step further away.`, `Somebody lifts his mug at the same time as you do. So now you know each other.`] },
    dark: { cheer: 5, tell: [`It is black, and there is a head on it like a small hill. Osk puts it down with both hands. It is less like a drink and more like a room.`, `You have to chew the first bit. "It gets thinner at the bottom," says the man next to you. He sounds sorry about it.`, `By the time that you have finished it you have got an opinion about the roof, and you are prepared to share it.`] },
    wine: { cheer: 5, more: { heal: 10 }, tell: [`It is so hot that you can only hold it by the edge. There are cloves in it. It goes down, and it finds every cold place that you have got, one after another, and it turns the light on.`, `The steam gets into your eyes. That is what you tell people.`] }
};
/** Nobody knows what is in the green one. Each time it does something else. */
const GREEN = [
    { do: { heal: 25 }, cheer: 5, content: `It is about as big as a thimble. Nothing happens. Then your left ear goes warm, and then all of the places that hurt look at each other, and they stop.` },
    { do: { xp: 10 }, cheer: 6, content: `For about a minute you understand everything. You need something to write with, and quickly. When it is over there is one word on your hand. It says: SPOONS.` },
    { do: { health: -5 }, cheer: 8, content: `When you can see again there are nine people standing around you, and they look very interested. "He went UP," a child is saying. "Before he went down."` },
    { do: { gold: 3 }, cheer: 6, content: `You put the glass down. It seems to be a bit later. There are three gold in your hand, and a woman whom you have never seen before is shaking the other one. "It was a pleasure," she says.` },
    { do: {}, cheer: 7, content: `<<"Nothing's happening at all. Not a thing. I feel nothing. Should I sing?">>\n\nEverybody at the bar looks at you kindly. It is some time before you notice that it rhymed.` },
    { do: { heal: 10 }, cheer: 6, content: `It tastes of the smell of rain. You look at Osk. He has already put the cork back in, and he has put the bottle behind the other bottles. "One," says Osk.` }
];
const TOO_MANY = 6;

const drank = (g, id) => { change(g, { drinks: tonight(g).drinks + 1 }); times(g, id); cheer(g, (DRINKS[id] || GREEN[seen(g, 'green') % GREEN.length]).cheer); };
/** Said once, after the fourth. */
const warning = (g) => (tonight(g).drinks === 4 ? [`You put the mug down, a little way above the bar. Osk moves the bar up to it. ((I'm going to regret this tomorrow.)) You feel wonderful.`] : []);

const roundPrice = (g) => tonight(g).who.length + 1;
const ROUND = [
    [`<<"A round. For everybody.">>\n\nOsk does not ask you if you are sure. He rings a bell, and there is a second in which nobody breathes, and then the roof comes off.`, { art: 'tray', content: `The mugs go over people's heads on a tray, like something holy. People who have never spoken to you lift them up to you. A man with no teeth kisses you on both cheeks. Somewhere at the back they have started to sing about you, and they don't know your name, so they have put the cat's in.` }],
    [{ art: 'tray', content: `You point at the slate, and you draw a circle in the air. Osk nods. It takes four people to carry them all. "WHO IS PAYING?" shouts somebody. When they hear who it is they all move up, and there is a place for you on every bench in the house.` }],
    [{ art: 'tray', content: `You hold up one finger, and you turn it around. Osk looks at the finger for a while, to give you time. Then he rings the bell. They are on their feet before it has stopped. Even the rain seems to wait for its turn.` }]
];

// ---------------------------------------------------------------- the night
const NIGHTS = [
    `You lie down, and you put your hand on the floor, and you can feel the last of the noise coming up through the wood.\n\nOne person is still singing down there. He gets as far as the last line, and he stops, and he starts again from the beginning. At home it is a piano, and it comes from upstairs, and he always stops in the same place, too. ((Go on. Finish it.))`,
    `Somebody walks past under the window in the middle of the night, and he calls an hour. You don't hear which one it is. It doesn't seem to matter. Somebody is up. You turn over.`,
    `You dream that you are on the bus, and it is the right one, and everybody who gets on says good evening to you. You wake up one stop too early.`,
    `Something small and cold gets into your bed. It is a child, and it has come to the wrong room, and it has got feet like two fish. "Move up," it says. In the morning it has gone.`,
    `The bed slides a little further down in the night. You are too tired to say anything about it. You sleep like something that has been put down.`,
    `You dream that you have forgotten something, and that you go back for it, and that it is a very large hall with a lot of shelves. You wake up before you have found the right one.`
];
const BENCH = [
    `You lie down on the bench by the fire, with your boots under your head. It is hard, and it is narrow, and it is the best place in the world. You sleep with one ear open.`,
    `There are two other people on the bench. You arrange your feet. In the middle of the night all three of you turn over at the same time, as if you had practiced it.`,
    `The fire goes down, and somebody gets up and sees to it, and you don't find out who. That is all that you remember of the night.`
];
const MORNINGS = [
    `It is morning. There is gray light in all of the windows, and a smell of bread. The room has been put back the way that it was, as if nothing had ever happened in it. There is one shoe on the bar.`,
    `You wake up to the sound of a broom. It goes around you, very exactly, and it leaves you there like an island.`,
    `Somebody has put a mug next to your head. It is still hot. There is nobody near enough to have done it.`,
    `Osk is standing on a ladder, and he is emptying the buckets out of the window. He nods to you. Down in the lane somebody shouts something. Osk nods to him, too.`,
    `The baker is asleep under the table, with his arms around the cat. Nan steps over them with a tray, without looking down. It is a very practiced step.`,
    `The rain has stopped. It is so quiet that you can hear a hen walking about in the yard. Then somebody drops a tray, and it is a normal day.`,
    `People are going out with their buckets. Hesta is counting them at the door. "And you're a hat," she says to one of them. "Go back and get the other one."`,
    `When you come down there is one chair in the middle of the floor. It has got a blanket over its back. Somebody must have been worried that it was cold.`
];

/** What your arms did in the night. You only go up a level when you sleep. */
const LEARNED = [
    `You wake up with your hand closed around something that isn't there. It is holding it the right way.`,
    `You have been fighting in your sleep. You know that because the blanket has lost.`,
    `In the night your arms have gone through all of it again by themselves, and they have thrown away what they didn't need.`
];
/** What a night gives you, for the buttons. */
const gives = (g, health, scars) => {
    const all = [health, g.falls.scars && scars, g.waiting && (g.waiting === 1 ? 'you go up a level' : `you go up ${g.waiting} levels`)].filter(Boolean);
    return all.length > 1 ? `${all.slice(0, -1).join(', ')}, and ${all.at(-1)}` : all[0];
};

/** A night in the tavern: what it costs, and what it does. */
function sleep(g, where) {
    const free = tonight(g).level === 'nobody';
    const drunk = tonight(g).drinks >= 4;
    const bed = where === 'bed';
    const cost = bed && !free ? pay(g, PRICES.bed) : {};
    const mended = bed ? g.mend() : g.mend(1);
    const levels = g.levelUp();
    change(g, { slept: where, drunk });
    const { maxHealth, health } = g.stats;
    const top = drunk ? Math.round(maxHealth * 0.9) : maxHealth;
    return both(cost, { heal: Math.max(0, Math.min(top - health, bed ? maxHealth : Math.ceil(maxHealth / 2))), flags: { slept: true, mended, levels } });
}

export const BAR = {
    TavernEat: {
        art: 'food', place: { name: 'Something to eat' },
        texts: (g) => [turnOf([
            `There is a board next to the kitchen door. Osk has drawn a bowl on it, and a pie, and an eel, and a loaf. Next to each of them there are some small strokes, and they have been changed a few times.`,
            `The board says the same as it always does. Somebody has drawn a smile on the eel.`
        ], times(g, 'board'))],
        choices: [
            { text: 'Soup with bread', ...buy(PRICES.soup), hint: (g) => priceOf(g, PRICES.soup, bigPot(g) ? 'All of your health. It is the big bowl' : 'A third of your health'), next: 'Eat_soup' },
            { text: "Nan's pie", hint: (g) => (part(g) === 'early' && tonight(g).level !== 'morning' ? 'It is still in the oven' : priceOf(g, PRICES.pie, 'Two thirds of your health, and a bit more')), disabled: (g) => (part(g) === 'early' && tonight(g).level !== 'morning') || !canPay(g, PRICES.pie), do: (g) => pay(g, PRICES.pie), next: 'Eat_pie' },
            { text: 'Eel stew', ...buy(PRICES.stew, 'Half of your health'), next: 'Eat_stew' },
            { text: 'Bread and cheese', ...buy(PRICES.bread, 'A bite now, and some for your pocket'), next: 'Eat_bread' },
            { text: 'Nothing, thank you', next: home }
        ]
    },
    TavernDrinks: {
        art: 'drinks', place: { name: 'Behind the bar' },
        texts: (g) => (tonight(g).drinks >= TOO_MANY
            ? [{ art: 'bar', cast: ['osk-watching'], do: { heal: 10 }, content: `"No," says Osk. He has put a bowl of soup in front of you instead. You try to pay for it. You miss his hand.` }]
            : [turnOf([`Osk lays his hand on the bar. It means: what will it be?`, `Osk looks at you, and he looks at the bottles, and he waits.`, `"Hm?" says Osk.`], times(g, 'hm'))]),
        choices: (g) => (tonight(g).drinks >= TOO_MANY ? [{ text: '(Eat the soup)', next: home }] : [
            ...(g.flag('oskSlate') === 'beer' ? [{ text: 'A small beer', hint: 'He does not make a mark for it', next: 'Drink_small' }] : [{ text: 'A small beer', ...buy(PRICES.small), next: 'Drink_small' }]),
            { text: 'A big dark beer', ...buy(PRICES.dark), next: 'Drink_dark' },
            { text: 'Hot wine', ...buy(PRICES.wine, 'It takes the cold away'), next: 'Drink_wine' },
            { text: 'The green one', ...buy(PRICES.green, 'Nobody knows what is in it'), next: 'Drink_green' },
            { text: 'A round for everybody!', hint: priceOf(g, roundPrice(g), 'One for each person in the house'), disabled: !canPay(g, roundPrice(g)), do: pay(g, roundPrice(g)), next: 'TavernRound' },
            { text: 'Nothing, thank you', next: home }
        ])
    },
    TavernRound: {
        art: 'tray',
        do: (g) => { cheer(g, 24); times(g, 'round'); tonight(g).who.forEach((w) => { if (g.folk[w]) g.folk[w].liked = tonight(g).n; }); return { sound: 'glass' }; },
        texts: (g) => turnOf(ROUND, seen(g, 'round')),
        next: home
    },
    TavernPay: {
        art: 'slate', place: { name: 'What you owe' },
        do: (g) => {
            const paid = Math.min(g.stats.gold, owed(g)), left = owed(g) - paid;
            return { gold: -paid, sound: 'coins', flags: { slate: left, ...(left ? {} : { slateTurned: false }) } };
        },
        texts: (g) => [owed(g)
            ? `Osk counts it, and he turns all of the coins the same way around. He wipes out some of the strokes behind you, and he leaves the others. "Hm," says Osk. It is not a bad "Hm".`
            : `Osk counts it, and he turns all of the coins the same way around. Then he wipes out every stroke behind you, one after another. He leaves the drawing where it is. "So that you come back," says Osk.`],
        next: home
    },
    // ---------------------------------------------------------------- going to bed
    TavernSleep: {
        place: { name: 'Going to bed' },
        texts: (g) => [tonight(g).level === 'nobody'
            ? { art: 'bedroom', content: `There is a room under the roof with the covers turned back, and there is a bench by the fire. Nobody is here to tell you which one is yours.` }
            : { art: 'stairs', content: turnOf([`You look at the stairs, and you look at the bench. All of a sudden you are so tired that you could lie down on the bar.`, `"Up, or bench?" says Osk. He has seen it in your knees.`, `Your eyes have started to close by themselves, first one, and then the other one.`], times(g, 'tired')) }],
        choices: [
            { text: 'Your bed, under the roof', hint: (g) => { const what = gives(g, 'All of your health', 'your scars close'); return tonight(g).level === 'nobody' ? what : priceOf(g, PRICES.bed, what); }, disabled: (g) => tonight(g).level !== 'nobody' && !canPay(g, PRICES.bed), do: (g) => sleep(g, 'bed'), next: 'TavernRest' },
            { text: 'The bench by the fire', hint: (g) => `Free. ${gives(g, 'Half of your health', 'one scar closes')}`, do: (g) => sleep(g, 'bench'), next: 'TavernRest' },
            { text: 'Not yet', next: home }
        ]
    },
    TavernRest: {
        music: false, ambience: ['creak', 'rain'],
        texts: (g) => {
            const { slept, level, drunk } = tonight(g), bed = slept !== 'bench';
            const place = { name: bed ? 'Your room' : 'By the fire' };
            const dream = level === 'nobody'
                ? `You lie down, and you mean to close your eyes for a minute. The wood settles, and the sign creaks outside. You dream about the bookshop. The rain is still hanging in the window, and behind the counter somebody with your face is reading a blank page.`
                : g.flag('bazaarSeen') && g.flag('tobin') !== 'saved' && !g.flag('dreamed')
                    ? { do: { flags: { dreamed: true } }, content: `You sleep, and you dream of a market where everybody is moving except you. A young man in a red scarf keeps trying to hand you a loaf of bread. You wake up rested, and sad, and very hungry.` }
                    : bed ? turnOf(NIGHTS, times(g, 'night')) : turnOf(BENCH, times(g, 'bench'));
            return [
                { art: bed ? 'bedroom' : 'boots-fire', place, ...(typeof dream === 'string' ? { content: dream } : dream) },
                ...(g.flag('mended') ? [{ art: bed ? 'bedroom' : 'boots-fire', place, content: bed ? `You move your shoulders, one at a time, and nothing pulls. The scars have closed while you slept.` : `Something has stopped pulling in your side. One of the scars has closed while you slept.` }] : []),
                ...(g.flag('levels') ? [{ art: bed ? 'bedroom' : 'boots-fire', place, sound: 'victory', content: `${turnOf(LEARNED, times(g, 'learned'))}\n\n[[You are level ${g.stats.level} now.]] You hit harder, and your maximum health is ${g.stats.maxHealth}.` }] : []),
                ...(drunk ? [{ art: bed ? 'bedroom' : 'boots-fire', place, content: `Then you sit up. That was a mistake. Somebody has put a second head on you in the night, and it is a size too small. ((Never again.)) You could do with something to eat.` }] : [])
            ];
        },
        next: 'TavernWake'
    },
    TavernWake: {
        music: false, ambience: ['fire', 'creak'], art: 'boots-fire', place: { name: 'The morning' },
        do: (g) => { change(g, { level: 'morning', room: 'big', from: tonight(g).level, plan: null, drinks: 0 }); g.setFlags({ mended: 0, levels: 0 }); },
        texts: (g) => {
            const special = [
                g.flag('emmerichOrder') === 'guard' && !g.flag('sawMarks') && { flag: 'sawMarks', art: 'mud-marks', content: `Sir Emmerich is standing at the front door, exactly where you left him. There are marks in the mud outside. They are quite large. They get as far as the step, and then they turn around, and they go away again. "Nothing to report," says Sir Emmerich.` },
                g.flag('hestaSlept') && !g.flag('sawAsleep') && { flag: 'sawAsleep', art: 'fire', cast: ['hesta-asleep'], content: `Hesta is still asleep by the fire. The whole house is walking around her in its socks. Somebody has written QUIET on the slate, and somebody else has drawn it, for the people who can't read.` }
            ].filter(Boolean)[0];
            const first = tonight(g).from === 'nobody';
            return [
                special ? { ...special, do: { flags: { [special.flag]: true } } }
                    : first ? { art: 'big-room', cast: ['nan-straight'], content: `It is the noise that wakes you. They have come back in the night, all of them, and they have gone to sleep wherever they stopped. There are wet buckets as far as the door. A broad woman in a brown apron is stepping over them with a pot of porridge, and she looks at you. "You are too thin," she says, and she has gone.` }
                        : turnOf(MORNINGS, times(g, 'morning'))
            ];
        },
        next: 'TavernMorning'
    },
    TavernMorning: {
        hub: true, music: false, ambience: ['fire', 'creak'], art: 'big-room', place: { name: 'The big room', about: 'In the morning' },
        texts: (g) => [turnOf([`There is a fire, and there is bread, and nobody is asking you for anything.`, `Osk is wiping the bar. It is the same movement as last night. He may not have stopped.`, `Outside somebody is hammering, and somebody is telling him that it was straighter before.`], times(g, 'day'))],
        choices: [
            { text: 'Have something to eat', next: 'TavernEat' },
            { text: 'Pay Osk what you owe', hint: (g) => `${owed(g)} gold`, when: (g) => owed(g) > 0 && g.stats.gold > 0, next: 'TavernPay' },
            { text: 'Stay until the evening', next: 'TavernStay' },
            { text: 'Open the map', action: 'map' },
            { text: 'Leave for the alley', next: (g) => (g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle') }
        ]
    }
};

for (const [id, food] of Object.entries(FOOD)) {
    BAR[`Eat_${id}`] = {
        art: id === 'soup' ? 'soup' : 'food',
        do: (g) => {
            times(g, `eat:${id}`);
            const more = food.more?.flags?.bread ? { flags: { bread: Math.min(3, (g.flag('bread') || 0) + 1) } } : {};
            const share = id === 'soup' && bigPot(g) ? 1 : food.share;
            return { heal: Math.ceil(g.stats.maxHealth * share) + (food.over || 0), over: food.over, ...more };
        },
        texts: (g) => { const t = turnOf(tonight(g).level === 'morning' ? BREAKFAST[id] : food.tell, seen(g, `eat:${id}`)); return [typeof t === 'function' ? t(g) : t].flat(); },
        next: home
    };
}
for (const id of [...Object.keys(DRINKS), 'green']) {
    BAR[`Drink_${id}`] = {
        art: id === 'green' ? 'drinks' : 'mug',
        do: (g) => { drank(g, id); return { sound: 'glass', ...(id === 'green' ? GREEN[seen(g, 'green') % GREEN.length].do : DRINKS[id].more) }; },
        texts: (g) => [id === 'green' ? GREEN[seen(g, 'green') % GREEN.length].content : turnOf(DRINKS[id].tell, seen(g, id)), ...warning(g)],
        next: home
    };
}
