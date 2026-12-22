// Writes "Part 1 Script.md": the whole story in reading order, for proofreading or voice work.
// Run from the project folder:  node tools/export-script.mjs
import { writeFileSync } from 'node:fs';
import { GameLogic } from '../core/GameLogic.js';
import { STORY } from '../data/story/part1.js';
import { MAP_LOCATIONS } from '../data/MapData.js';

// Try many combinations of story choices so that every variation of a line turns up.
const OPTIONS = {
    brand: ['light', 'shadow'], tobin: [undefined, 'saved', 'robbed', 'left'], tobinDead: [undefined, true], sylas: [undefined, 'met', 'ally', 'refused'],
    sylasEnd: ['friend', 'enemy', 'respect'], imdall: ['confronted', 'careful', 'trusted']
};
const SWITCHES = [...new Set([...readFlags()])];
function readFlags() { return Object.values(STORY).join('') && [...JSON.stringify(STORY, (k, v) => (typeof v === 'function' ? v.toString() : v)).matchAll(/flag\('(\w+)'\)/g)].map((m) => m[1]).filter((f) => !(f in OPTIONS)); }
const pick = (l) => l[Math.floor(Math.random() * l.length)];
const states = Array.from({ length: 1500 }, () => {
    const g = new GameLogic();
    for (const [k, v] of Object.entries(OPTIONS)) g.flags[k] = pick(v);
    if (g.flags.tobin === 'saved') g.flags.tobinDead = undefined;
    for (const f of SWITCHES) if (Math.random() < 0.5) g.flags[f] = true;
    for (const id of ['crypt_key', 'beast_talisman']) if (Math.random() < 0.5) g.inventory.quest.push(id);
    g.tally.fights = pick([0, 3]);
    return g;
});
const val = (v, g) => (typeof v === 'function' ? v(g) : v);
const clean = (t) => t.replace(/\[\[(.*?)\]\]/gs, '**$1**');

let out = '# Shadow of the Arcane\n\n## Part 1: The Shattered Bazaar\n\nLines marked *(varies)* only appear after certain choices.\n';
for (const [key, scene] of Object.entries(STORY)) {
    if (key === 'PartOneEnd') continue;
    const lines = new Map(), choices = new Map();
    for (const g of states) {
        for (const t of val(scene.texts, g) || []) {
            const step = typeof t === 'object' ? t : { content: t };
            if (step.when && !step.when(g)) continue;
            const text = val(step.content, g);
            lines.set(text, (lines.get(text) || 0) + 1);
        }
        for (const c of val(scene.choices, g) || []) if (!c.when || c.when(g)) choices.set(c.text, c.battle ? `battle: ${c.battle.monster}` : c.action ? `opens the ${c.action}` : val(c.next, g));
    }
    const place = scene.place?.name || MAP_LOCATIONS[scene.at]?.name || '';
    out += `\n### ${key}\n*${place}${scene.show && scene.show !== 'place' ? `, ${scene.show}` : ''}*\n\n`;
    for (const [text, n] of lines) out += `${n < states.length ? '*(varies)* ' : ''}${clean(text)}\n\n`;
    for (const [text, to] of choices) out += `- ${text} → ${to}\n`;
}
writeFileSync('Part 1 Script.md', out);
console.log(`Part 1 Script.md written: ${out.split(/\s+/).length} words`);
