/**
 * PlaceLooks.js - lets one place look different every time you come back to it.
 * Give a place in data/MapData.js a `looks` list and this does the rest. It never
 * touches the page, so tools/ can test it.
 *
 * gameLogic.map.looks   { DARK_ALLEY: { now: 1, left: [2] } }   saved with the game
 */
import { MAP_LOCATIONS } from '../data/MapData.js';

/** Called on arriving from somewhere else. Shows every look once before any of them comes back. */
export function changeLook(g, id, rng = Math.random) {
    const { looks } = MAP_LOCATIONS[id];
    if (!looks) return;
    const last = g.map.looks[id];
    let left = last?.left.length ? last.left : looks.map((_, i) => i).filter((i) => i !== last?.now);
    const now = left[Math.floor(rng() * left.length)];
    left = left.filter((i) => i !== now);
    g.map.looks[id] = { now, left };
}

/** How the place looks right now: { art, focus, sounds, ... }. Empty for places that never change. */
export function lookOf(g, id) {
    const { looks } = MAP_LOCATIONS[id] || {};
    return looks ? looks[g.map.looks[id]?.now] || looks[0] : {};
}
