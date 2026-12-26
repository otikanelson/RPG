/**
 * room.js - The Drowned Lantern: how full it is tonight, who has come, where they sit, and what mood they are in.
 *
 * Every time you come in (or wake up) the room is rolled again in rollRoom(). The first visit is always empty,
 * because everybody is out carrying buckets. After that it depends on what has happened in town: each piece of
 * good news makes a full room more likely, and it is never equally full twice running. Erasmus is always there.
 */
import { PEOPLE } from './people/index.js';
import { TALKS } from './talks.js';

/** How many people come, besides Erasmus: from, to. */
const SEATS = { empty: [0, 0], few: [2, 3], full: [7, 9] };

export const TABLES = {
    fire: { name: 'By the fire', prefer: ['Corbet', 'Dunstan', 'Hesta'] },
    bar: { name: 'At the bar', prefer: ['Tam', 'Garrick', 'Nan'] },
    corner: { name: 'In the corner', prefer: ['Emmerich', 'Pell'] }
};
const AT_A_TABLE = 3;

/** The chance of each kind of room, out of whatever they add up to. */
function chances(g) {
    if (!g.flag('bazaarSeen')) return { empty: 2, few: 5, full: 1 };
    const news = ['trollSlain', 'houndsSlain', 'slimeSlain', 'hoursSolved'].filter((f) => g.flag(f)).length + (g.flag('tobin') === 'saved' ? 2 : 0);
    return { empty: 2, few: 4, full: 2 + news * 2 };
}

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

/** Decide everything about tonight. Kept in the flag `room`, so that it survives a save. */
export function rollRoom(g) {
    const last = g.flag('room') || { n: 0, level: 'empty', who: [], moods: {} };
    const everybody = Object.keys(PEOPLE).filter((id) => id !== 'Erasmus');

    let level = g.flag('testRoom');             // tavern-test.html decides for itself: core/TestStart.js
    if (!level) {
        const odds = Object.entries(chances(g)).filter(([name]) => name !== last.level);
        let roll = Math.random() * odds.reduce((sum, [, n]) => sum + n, 0);
        level = (odds.find(([, n]) => (roll -= n) < 0) || odds[0])[0];
    }
    const [from, to] = SEATS[level];
    const seats = Math.min(everybody.length, from + Math.floor(Math.random() * (to - from + 1)));
    // People who were not here last time come first.
    const who = level === 'full' && g.flag('testRoom') ? everybody : shuffle(everybody).sort((a, b) => last.who.includes(a) - last.who.includes(b)).slice(0, seats);

    // Everybody is in one of three moods, and never in the same one twice running.
    const moods = Object.fromEntries(Object.keys(PEOPLE).map((id) => [id, pickOne([0, 1, 2].filter((m) => m !== last.moods?.[id]))]));

    // Everybody has a place that they like. When it is taken, they sit somewhere else.
    const tables = { fire: [], bar: [], corner: [] };
    for (const id of who) {
        const own = Object.keys(TABLES).find((t) => TABLES[t].prefer.includes(id));
        const free = [own, ...shuffle(Object.keys(TABLES))].find((t) => t && tables[t].length < AT_A_TABLE);
        tables[free].push(id);
    }

    // Now and then two of them are already talking when you walk in.
    const present = [...who, 'Erasmus'];
    const ready = TALKS.filter((t) => t.who.every((w) => present.includes(w)) && !g.folk[`talk${t.id}`]);
    const arguing = ready.length && Math.random() < 0.4 ? pickOne(ready).id : null;
    return { flags: { room: { n: (last.n || 0) + 1, level, who, moods, tables, arguing } } };
}
