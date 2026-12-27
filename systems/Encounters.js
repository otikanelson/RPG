/**
 * Encounters.js - decides whether something finds you on the road, and what it is.
 * It never touches the page, so tools/ can test it.
 *
 * gameLogic.encounter   { monster, to }   what you are facing now, and where you were going
 * gameLogic.roads       { quiet, met, rare, words }   what has happened on the road so far
 */
import { ENCOUNTERS } from '../data/encounters.js';

const pick = (list, rng) => {
    let roll = rng() * list.reduce((sum, e) => sum + e.weight, 0);
    return list.find((e) => (roll -= e.weight) < 0) || list[list.length - 1];
};

/** Choose a monster from one of the lists in data/encounters.js, never the same one twice in a row. */
export function meet(g, where, to = null, rng = Math.random) {
    const allowed = ENCOUNTERS[where].filter((e) => (e.from || 1) <= g.stats.level);
    const fresh = allowed.filter((e) => e.monster !== g.encounter.monster);
    g.encounter = { monster: pick(fresh.length ? fresh : allowed, rng).monster, to };
}

/** Called for every trip on the map. True when something is waiting on the way. */
export function onTheRoad(g, to, rng = Math.random) {
    const { roads } = g;
    if (roads.safe > 0) { roads.safe -= 1; roads.quiet += 1; return false; }      // somebody is walking ahead of you with a lamp (The Right Time)
    const safe = roads.justMet;                      // never two trips in a row
    roads.justMet = false;
    if (safe || (roads.quiet < ENCOUNTERS.quietAtMost && rng() >= ENCOUNTERS.chance)) { roads.quiet += 1; return false; }
    const { rare } = ENCOUNTERS;
    if (!roads.rare && roads.met >= rare.afterMeetings && rng() < rare.chance) {
        roads.rare = true;
        g.encounter = { monster: rare.monster, to };
    } else meet(g, 'road', to, rng);
    roads.quiet = 0;
    roads.met += 1;
    roads.justMet = true;
    return true;
}

/** For a walk that is part of the story: true when something from the list `where` is waiting on this stretch. */
export function onTheWay(g, where, to, chance, rng = Math.random) {
    if (rng() >= chance) return false;
    meet(g, where, to, rng);
    g.roads.quiet = 0;
    g.roads.met += 1;
    g.roads.justMet = true;
    return true;
}

/** Can you slip away before it reaches you? */
export const slipAway = (g, rng = Math.random) => rng() < 0.5 + g.evasion;

/** Monsters that roam grow with the player. Everything else is returned as it is. */
export function atLevel(data, level) {
    if (!data?.roams || level <= 1) return data;
    const up = level - 1;
    const { stats } = data;
    return { ...data, stats: { ...stats, level: stats.level + up, health: Math.round(stats.health * (1 + 0.24 * up)), power: stats.power * (1 + 0.24 * up), gold: Math.round(stats.gold * (1 + 0.1 * up)), xp: Math.round(stats.xp * (1 + 0.12 * up)) } };
}
