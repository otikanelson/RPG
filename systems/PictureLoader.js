/**
 * PictureLoader.js - fetches pictures before they are needed, so that they are already there when a line asks for them.
 *
 * While you read one scene, it reads ahead: every picture of this scene first, then the ones of the scenes that can follow.
 * It never runs a scene to find out. It only looks for the names of pictures and scenes in the way that it is written.
 */
import { VISUAL_ASSETS } from './VisualAssets.js';
import { MAP_LOCATIONS } from '../data/MapData.js';

const AT_ONCE = 4;
const started = new Map();       // address -> the picture, kept so that the browser does not throw it away
const waiting = [];
let busy = 0;

function pump() {
    if (typeof Image === 'undefined') return;       // tools/ run without a browser
    while (busy < AT_ONCE && waiting.length) {
        const src = waiting.shift();
        if (started.has(src)) continue;
        const img = new Image();
        started.set(src, img);
        busy += 1;
        img.onload = img.onerror = () => { busy -= 1; pump(); };
        img.src = src;
    }
}

/** Fetch these soon. The ones asked for last go first, because the player is closest to them. */
export function fetchSoon(list) {
    waiting.unshift(...new Set(list.filter((src) => src && !started.has(src))));
    pump();
}

/** The scene as text, functions included. */
const written = (v) => (typeof v === 'function' ? String(v)
    : Array.isArray(v) ? v.map(written).join('\n')
        : v && typeof v === 'object' ? Object.entries(v).map(([k, x]) => `${k}: ${written(x)}`).join('\n')
            : typeof v === 'string' ? `"${v}"` : '');

const WORDS = /"([^"\n]{2,40})"|'([^'\n]{2,40})'/g;
const cache = new Map();

/** Which pictures a scene can show, and which scenes can come after it. */
function look(key, story, characters) {
    if (cache.has(key)) return cache.get(key);
    const scene = story[key];
    const pictures = new Set([scene.place?.art, MAP_LOCATIONS[scene.at]?.art]);
    const next = new Set();
    for (const [, a, b] of written(scene).matchAll(WORDS)) {
        const word = a ?? b;
        pictures.add(VISUAL_ASSETS.SCENES[word] || characters[word]?.image);
        if (VISUAL_ASSETS.FACES[word]) pictures.add(VISUAL_ASSETS.FACES[word]);
        if (word !== key && story[word]) next.add(word);
    }
    const found = { pictures: [...pictures].filter(Boolean), next: [...next] };
    cache.set(key, found);
    return found;
}

/** Called when a scene starts. */
export function readAhead(key, story, characters) {
    const here = look(key, story, characters);
    const soon = here.next.map((k) => look(k, story, characters));
    const later = soon.flatMap((s) => s.next).map((k) => look(k, story, characters));
    fetchSoon([...here.pictures, ...soon.flatMap((s) => s.pictures), ...later.flatMap((s) => s.pictures).slice(0, 12)]);
}
