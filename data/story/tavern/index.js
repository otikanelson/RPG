/**
 * The Drowned Lantern, the new way: walking in, looking around, and choosing where to sit.
 *
 * who is here tonight       room.js
 * the people                people/ (one file for each)
 * two of them talking       talks.js
 * what they say about news  news.js
 * two notes put together    notes.js (and data/journal.js)
 * how talking works         systems/Talking.js
 *
 * It is only in the real game when TAVERN_CHECKED is true in core/Switches.js. Until then it is in tavern-test.html,
 * and the game uses data/story/tavern.js.
 */
import { talkingScenes, room } from '../../../systems/Talking.js';
import { PEOPLE } from './people/index.js';
import { TALKS } from './talks.js';
import { NEWS } from './news.js';
import { LINKS } from './notes.js';
import { rollRoom, TABLES } from './room.js';

const INSIDE = { at: 'DROWNED_LANTERN', music: false, ambience: (g) => SOUNDS[room(g).level] };
const SOUNDS = { empty: ['fire', 'creak'], few: ['fire', 'voices'], full: ['fire', 'crowd'] };

/** What the room looks like when you come in. */
const ROOM = {
    empty: [
        { art: 'TAVERN_BAR', content: `There is nobody here tonight. The chairs are up on the tables, and there is only the fire, and Erasmus by the window with his books, and the sign creaking outside.` },
        { art: 'TAVERN_FIRE', content: `The fire has been banked up and left. Somebody's supper is still on one of the tables, with a plate over it to keep it warm. They must have been called out again.` }
    ],
    few: [
        { art: 'TAVERN_COUNTER', content: `There are a few people in tonight. They have left a stool empty between each of them, the way that people do when they are tired and don't want to be asked about it. Two or three of them nod.` },
        { art: 'TAVERN_FIRE', content: `There is a handful of people around the fire, with their boots off. Somebody moves up on the bench to make room for you, without looking around to see who you are.` }
    ],
    full: [
        { art: 'TAVERN_OUTSIDE', content: `You can hear it from the bottom of the lane. The rain is coming down, and every window is lit, and somebody is singing on the stairs, and somebody else is trying to stop him.` },
        { art: 'TAVERN_CROWD', content: `Tonight every bench is full, right up to the back wall, and there are people sitting on the barrels and on the stairs. It smells of wet wool and onions.` },
        { art: 'TAVERN_CROWD', content: `You have to push the door against somebody's back. It looks as if half the town is sleeping here now. There are blankets hung over the rail upstairs, and children asleep under the tables, and everybody is talking at the same time.` }
    ]
};

/** And when you wake up in it. */
const WOKEN = {
    empty: { art: 'TAVERN_FIRE', content: `When you open your eyes the room is empty. Somebody has put a blanket over you, and more wood on the fire, and gone out again without waking you.` },
    few: { art: 'TAVERN_FIRE', content: `When you open your eyes there are other people around the fire. They are keeping their voices down. One of them sees that you are awake, and they all start to talk normally.` },
    full: { art: 'TAVERN_CROWD', content: `It is the noise that wakes you. The whole room has filled up while you were asleep, and there are six people on your bench, and one of them has been using you as something to lean on.` }
};

/** Bits of what other people are saying, on the way to a table. Nobody you know. */
const OVERHEARD = [
    `"He isn't dead," a woman is saying. "He is in the bazaar. It is completely different. I still do his washing."`,
    `"It was a very nice funeral," says a man on the stairs. "We had it early, while everybody could still come."`,
    `Two men are arguing about whose roof is in whose garden. They have drawn it on the table, in beer.`,
    `A child is asleep in a basket that has ONIONS written on it. Somebody has crossed it out, and written the child's name.`,
    `Somebody is teaching his neighbor to whistle. The neighbor is about eighty. "It is for the next time," she says. "I couldn't call the dog."`,
    `"You get a better view without the wall," a man is saying. He is quite serious about it. His wife is nodding.`
];

/** The same room, a little later, when there are only a few people in it. */
const LATER = [
    `The rain is still coming down. Nobody has gone home.`,
    `Somebody puts another log on the fire, and everybody moves back a little, all at the same time.`,
    `It has got quieter. You can hear the sign outside, and somebody's spoon.`
];

const roomPicture = (g) => (room(g).level === 'full' ? 'TAVERN_CROWD' : 'TAVERN_COUNTER');
const turnOf = (list, n) => list[n % list.length];

/** Two people who have already argued about this in front of you, and who are at it again. */
const oldTalk = (g) => {
    const { who, n } = room(g);
    const heard = TALKS.filter((t) => g.folk[`talk${t.id}`] && g.folk[`talk${t.id}`] !== n && t.who.every((w) => w === 'Erasmus' || who.includes(w)));
    return heard.length ? turnOf(heard, n) : null;
};
const arguing = (g) => TALKS.find((t) => t.id === room(g).arguing && !g.folk[`talk${t.id}`]);
const names = (ids) => ids.map((id) => PEOPLE[id].name).join(' and ');

const sitWith = (g, id) => ({ text: `Sit with ${PEOPLE[id].name}`, hint: PEOPLE[id].moods[room(g).moods[id]].hint, next: `Tavern${id}` });
const listenIn = (g) => (arguing(g) ? [{ text: `Listen to ${names(arguing(g).who)}`, hint: `They are talking about ${arguing(g).about}`, next: `Talk${arguing(g).id}` }] : []);

/** What you see of these people from where you are standing, one screen for every two of them. */
const sights = (g, ids) => {
    const lines = ids.map((id) => PEOPLE[id].moods[room(g).moods[id]].sight);
    return lines.reduce((screens, line, i) => {
        if (i % 2) screens[screens.length - 1].content += `\n\n${line}`;
        else screens.push({ art: ids[i] === 'Erasmus' ? 'TAVERN_COUNTER' : `TAVERN_${ids[i].toUpperCase()}`, content: line });
        return screens;
    }, []);
};
const PICTURES = Object.keys(PEOPLE).map((id) => `TAVERN_${id.toUpperCase()}`);

export const NEW_TAVERN_SCENES = {
    /** Coming in from the street. */
    TavernEnter: {
        ...INSIDE, do: rollRoom,
        texts: (g) => [
            turnOf(ROOM[room(g).level], room(g).n),
            ...(oldTalk(g) ? [{ art: roomPicture(g), content: oldTalk(g).again }] : [])
        ],
        next: 'TavernHub'
    },
    TavernWake: { ...INSIDE, do: rollRoom, texts: (g) => [WOKEN[room(g).level]], next: 'TavernHub' },

    /** Standing in the room with a bowl in your hand. A full room has tables; a quiet one only has people. */
    TavernPeople: {
        ...INSIDE, needs: PICTURES,
        texts: (g) => {
            const { level, who, n, seen } = room(g);
            const again = seen === n;
            const chats = Object.values(g.folk).reduce((sum, f) => sum + (f.sits || 0), n);      // so that it is not the same line each time
            const lines = level === 'full'
                ? [{ art: 'TAVERN_CROWD', content: again ? turnOf(OVERHEARD, chats) : `You go around the room with your bowl held up in front of you. People move their elbows for you.` }]
                : again ? [{ art: 'TAVERN_COUNTER', content: turnOf(LATER, chats) }] : sights(g, who);
            lines[lines.length - 1].do = () => ({ flags: { room: { ...room(g), seen: n } } });
            return lines;
        },
        choices: (g) => {
            const { level, who, tables } = room(g);
            const places = level === 'full'
                ? Object.entries(TABLES).filter(([id]) => tables[id].length).map(([id, t]) => ({ text: t.name, hint: tables[id].map((w) => PEOPLE[w].name).join(', '), next: `TavernTable${id}` }))
                : who.map((id) => sitWith(g, id));
            return [
                ...places,
                { text: level === 'full' ? 'By the window' : 'Sit with Erasmus', hint: level === 'full' ? 'Erasmus' : PEOPLE.Erasmus.moods[room(g).moods.Erasmus].hint, next: 'TavernErasmus' },
                ...listenIn(g),
                { text: 'Go back to the fire', next: 'TavernHub' }
            ];
        }
    },
    ...Object.fromEntries(Object.keys(TABLES).map((table) => [`TavernTable${table}`, {
        ...INSIDE, needs: PICTURES,
        texts: (g) => sights(g, room(g).tables[table]),
        choices: (g) => [...room(g).tables[table].map((id) => sitWith(g, id)), { text: 'Go somewhere else', next: 'TavernPeople' }]
    }])),

    ...talkingScenes({ people: PEOPLE, talks: TALKS, news: NEWS, links: LINKS, inside: INSIDE,
        home: (g) => (room(g).level === 'empty' ? 'TavernHub' : 'TavernPeople') })
};
