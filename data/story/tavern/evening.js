/**
 * evening.js - how an evening in the Drowned Lantern begins: how full it is, who has come, and what mood they are in.
 * And what can happen between two things that you do (home).
 *
 * The first visit is always empty, because everybody is out with the buckets (first-visit.js). The next one is full.
 * After that it depends on what has happened in town: good news fills the house. It is never equally full twice running.
 */
import { tonight, part, did, roaring } from '../../../systems/House.js';
import { PEOPLE } from './people/index.js';
import { owed } from './money.js';
import { mustCome, stayAway, mustBeFull, interruption } from './extras.js';

/** How many come, besides Osk, Nan and Erasmus, who are always here: from, to. */
const SEATS = { quiet: [2, 3], some: [5, 6], full: [8, 10] };
const MERRY = { quiet: 22, some: 40, full: 50 };
const ALWAYS = ['Osk', 'Nan', 'Erasmus'];

const goodNews = (g) => (g.flag('troll') === 'struck' ? 0 : ['fought', 'gave'].includes(g.flag('troll')) ? 1 : 0) + (['ten', 'together'].includes(g.flag('rightTime')) ? 2 : 0)
    + ['houndsSlain', 'slimeSlain', 'hoursSolved', 'beastSlain'].filter((f) => g.flag(f)).length + (g.flag('tobin') === 'saved' ? 2 : 0);
const chances = (g) => ({ quiet: 2, some: 5, full: 2 + goodNews(g) });

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

/** Decide everything about tonight. It is kept in the flag `tavern`, so that it survives a save. */
export function roll(g, room = 'big') {
    const last = tonight(g), n = last.n + 1, before = last.from || last.level;
    let level = g.flag('testRoom');                     // tavern-test.html can decide for itself: core/TestStart.js
    if (!level) {
        const odds = Object.entries(chances(g)).filter(([name]) => name !== before);
        let turn = Math.random() * odds.reduce((sum, [, c]) => sum + c, 0);
        level = n === 1 || mustBeFull(g) ? 'full' : (odds.find(([, c]) => (turn -= c) < 0) || odds[0])[0];
    }
    const needed = mustCome(g), away = stayAway(g).filter((id) => !needed.includes(id));
    const others = Object.keys(PEOPLE).filter((id) => !ALWAYS.includes(id) && !needed.includes(id) && !away.includes(id));
    const [from, to] = n === 1 || g.flag('testRoom') === 'full' ? [others.length, others.length] : SEATS[level];
    const seats = from + Math.floor(Math.random() * (to - from + 1));
    // People who were not here last time come first.
    const who = [...ALWAYS, ...needed.filter((id) => !ALWAYS.includes(id)), ...shuffle(others).sort((a, b) => last.who.includes(a) - last.who.includes(b)).slice(0, Math.max(0, seats - needed.length))];
    // Everybody is in one of three moods, and never in the same one twice running. 2 is the good one.
    const moods = Object.fromEntries(Object.keys(PEOPLE).map((id) => [id, pickOne([0, 1, 2].filter((m) => m !== last.moods?.[id]))]));
    g.setFlags({
        tavern: {
            n, level, who, moods, room, burnt: 0, merry: MERRY[level] + Math.min(10, goodNews(g) * 2), plan: null, seen: {}, did: {}, drinks: 0,
            steps: last.steps || 0, told: 'early'
        }
    });
}

/** Corin comes once in the game, and only when the house is as merry as it can get (visitors.js). */
export const corinComes = (g) => !g.flag('corin') && roaring(g) && tonight(g).n >= 2 && ['supper', 'late'].includes(part(g));

/** Where you are after a talk, a game or a drink: in the room again, unless something happens. */
export function home(g) {
    const { level } = tonight(g);
    if (level === 'morning') return 'TavernMorning';
    if (level === 'nobody' || level === 'goodbye') return 'TavernHub';
    if (part(g) === 'last' && !did(g, 'lastCandle')) return 'TavernLastCandle';
    const quest = interruption(g);
    if (quest) return quest;
    if (corinComes(g)) return 'CorinArrives';
    if (owed(g) >= 15 && !g.flag('slateTurned')) return 'OskTurns';
    return 'TavernHub';
}

