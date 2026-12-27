/**
 * The Drowned Lantern. This file only puts everything together.
 *
 * how rooms and evenings work     systems/House.js      (what it looks like: ui/RoomView.js, styles/tavern.css)
 * how people talk                 systems/Talking.js
 * the rooms                       rooms.js
 * what everybody is doing         acts/                 (one file for each room)
 * the people and their stories    people/               (one file for each)
 * two of them talking             talks.js, talks-more.js
 * the whole room                  crowd.js, moments.js
 * how an evening begins           evening.js            (the empty first visit: first-visit.js)
 * food, drink, beds, prices       bar.js, money.js
 * the two games                   darts.js, long-face.js    (how they are played: ui/DartsGame.js, ui/LongFaceGame.js)
 * who else comes in               visitors.js
 * the end of Part 1               last-drink.js
 * what has happened in town       news.js               the journal: notes.js
 * quests and secrets              extras.js             the pictures: pictures.js
 */
import { houseScenes, tonight, part, mood } from '../../../systems/House.js';
import { talkingScenes } from '../../../systems/Talking.js';
import { PEOPLE } from './people/index.js';
import { TALKS } from './talks.js';
import { NEWS } from './news.js';
import { LINKS } from './notes.js';
import { ROOMS, TURNS } from './rooms.js';
import { ACTS } from './acts/index.js';
import { home, roll } from './evening.js';
import { FIRST_VISIT } from './first-visit.js';
import { MOMENTS } from './moments.js';
import { BAR } from './bar.js';
import { DARTS } from './darts.js';
import { LONG_FACE } from './long-face.js';
import { VISITORS, GUESTS } from './visitors.js';
import { LAST_DRINK, GOODBYES } from './last-drink.js';
import { EXTRAS, EXTRA_ACTS, QUEST_SCENES, QUEST_SCENES_INSIDE } from './extras.js';

const PARTS = { early: 'Early in the evening', supper: 'Supper', late: 'Late', last: 'The last candle' };
/** The candle in the corner of the picture. It is only there in the evening. */
const candle = (g) => {
    const t = tonight(g);
    if (['nobody', 'morning'].includes(t.level)) return null;
    if (t.level === 'goodbye') return { left: 1, merry: 0.85, word: 'Merry', when: 'One last drink' };
    return { left: 1 - t.burnt / 12, merry: t.merry / 100, word: mood(g), when: PARTS[part(g)] };
};
const INSIDE = { at: 'DROWNED_LANTERN', music: false, candle };
const inside = (scenes) => Object.fromEntries(Object.entries(scenes).map(([key, scene]) => [key, { ...INSIDE, ...scene }]));

const questions = (g) => !g.flag('askedWeather') || !g.flag('askedStrange') || !g.has('journal') || (g.flag('ninth') && !g.flag('askedSword'));
/** Things to say that are part of the story of the house itself. Quests put theirs in extras.js. */
const OWN = [
    { who: 'Erasmus', when: (g) => !g.flag('erasmus'), text: '(Wait until he looks up)', next: 'ErasmusTalk' },
    { who: 'Erasmus', when: (g) => g.flag('erasmus') && questions(g), text: 'I have a question', next: 'ErasmusAsk' },
    { who: 'Garrick', when: (g) => g.flag('nail') === 'looking', text: 'Tam is waiting for his nail', next: 'TheNail' }
];

const everybody = { ...PEOPLE, ...GUESTS };
const acts = [...ACTS, ...EXTRA_ACTS, ...GOODBYES];

export const TAVERN_SCENES = {
    ...QUEST_SCENES,                        // the side quests, outside the tavern as well: extras.js
    ...houseScenes({ rooms: ROOMS, acts, talks: TALKS, people: everybody, extras: [...EXTRAS, ...OWN], inside: INSIDE, home, turns: TURNS, begin: roll }),
    ...talkingScenes({ people: PEOPLE, talks: TALKS, news: NEWS, links: LINKS, acts, rooms: ROOMS, inside: INSIDE, home }),
    ...inside({ ...FIRST_VISIT, ...MOMENTS, ...BAR, ...DARTS, ...LONG_FACE, ...VISITORS, ...LAST_DRINK, ...QUEST_SCENES_INSIDE })
};
