// Plays Part 1 thousands of times without a browser and reports:
//   dead links, scenes nobody can reach, places where the player could get stuck, and play time.
// Run from the project folder:  node tools/check-story.mjs

// The game modules expect a browser, so give them the bare minimum of one.
const dummy = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : dummy()), set: () => true, apply: () => dummy() });
globalThis.document = dummy();
globalThis.localStorage = { getItem: () => null, setItem() {} };
globalThis.setTimeout = () => 0;

const { default: g } = await import('../core/GameLogic.js');
const { default: engine } = await import('../systems/DialogueEngine.js');
const { default: map } = await import('../systems/MapManager.js');
const { STORY, FIRST_SCENE } = await import('../data/story/part1/index.js');
const { MAP_LOCATIONS } = await import('../data/MapData.js');
const { MERCHANT_STOCK, getItem } = await import('../data/ItemRegistry.js');
const { MONSTERS } = await import('../systems/BattleDialogue.js');
const { Fight } = await import('../systems/BattleActions.js');
const { STANCES, ACTIONS, MAX_FOCUS } = await import('../systems/BattleCalculations.js');

const value = (v) => (typeof v === 'function' ? v(g) : v);
const { onTheRoad, atLevel, meet } = await import('../systems/Encounters.js');
const { VISUAL_ASSETS } = await import('../systems/VisualAssets.js');
const { NOTES } = await import('../data/journal.js');
const words = (t) => String(t).split(/\s+/).filter(Boolean).length;
const rand = (l) => l[Math.floor(Math.random() * l.length)];

// Play time is measured on Hard: this test player never prepares, so Brutal would hold it forever.
// How a person spends time. Silent reading averages about 230 words a minute.
// Add "fast" on the command line for a speed reader who barely stops to think.
const PACE = process.argv.includes('fast')
    ? { wordsPerMinute: 400, click: 0.4, choice: 1.5, battleChoice: 2, battleSetup: 6, shop: 10, map: 4 }
    : { wordsPerMinute: 230, click: 0.8, choice: 3.5, battleChoice: 4.5, battleSetup: 20, shop: 25, map: 8 };

/** Wear the best of what you own, the way anybody would. */
function gearUp() {
    const { weapons, armor } = g.inventory;
    g.equip([...weapons].sort((a, b) => getItem(b).damage - getItem(a).damage)[0]);
    for (const id of armor) {
        const { slot, defense = 0 } = getItem(id);
        const worn = g.inventory.equippedArmor[slot];
        if (!worn || defense > (getItem(worn).defense || 0)) g.equip(id);
    }
}
/** Before trying a great monster again: one trip to the shop. */
const shopTrip = () => { for (const id of ['short_sword', 'leather_vest', 'major_health', 'iron_helm', 'steel_axe', 'minor_health', 'minor_health']) g.buy(id); };

function fight({ monster, options }) {
    gearUp();
    let time = PACE.battleSetup + (words(MONSTERS[monster].introText) / PACE.wordsPerMinute) * 60;
    let before = g.exportState();
    (levels[monster] ||= []).push(g.stats.level);
    for (let attempt = 1; ; attempt++) {
        const f = new Fight(g, atLevel(MONSTERS[monster], g.stats.level), { ...options, brand: g.flag('brand'), difficulty: 'hard', nudge: g.nudge, losses: attempt - 1 });
        f.lead = Math.random() < 0.5 ? 'player' : 'monster';
        let over = null;
        while (!over) {
            const start = f.begin();
            let text = start.lines.join(' ');
            over = start.over;
            const drunk = !over && f.lead === 'player' && g.stats.health < g.stats.maxHealth * 0.45 && (f.useItem('major_health') || f.useItem('minor_health'));
            if (drunk) { text += ' ' + drunk.lines.join(' '); over = drunk.over; }
            else if (!over) {
                const acts = STANCES[f.stance].actions;
                const right = f.intent && acts.find((a) => ACTIONS[a].beats === f.intent.type);
                const choice = f.focus === MAX_FOCUS ? 'Rift Strike' : right && Math.random() < 0.6 ? right : rand(acts);
                const r = f.act(choice);
                text += ' ' + r.lines.join(' ');
                over = r.over;
            }
            time += (words(text) / PACE.wordsPerMinute) * 60 + PACE.battleChoice;
        }
        if (over === 'win') { (won[monster] ||= []).push(g.stats.level); const { stats } = atLevel(MONSTERS[monster], g.stats.level); g.modifyGold(stats.gold); g.addExperience(stats.xp); return { time, attempts: attempt }; }
        const { consumables } = g.exportState().inventory;
        g.importState(before);
        if (g.flag('beastSlain')) { g.inventory.consumables = consumables; g.die(); before = g.exportState(); }
        // After losing twice, a sensible person sleeps the scars off. If it was not something from the road,
        // they also go and get stronger before they try again.
        if (attempt % 2 === 0) { g.mend(); before = g.exportState(); }
        g.heal(999);
        if (attempt % 2 === 0 && monster !== g.encounter.monster && g.flag('beastSlain')) {
            for (let i = 0; i < 2; i++) {
                meet(g, 'road');
                const trained = fight({ monster: g.encounter.monster, options: {} });
                time += trained.time + PACE.map * 2;
                training.fights += 1; training.time += trained.time + PACE.map * 2;
                g.heal(999);
            }
            g.mend(); g.heal(999); shopTrip(); gearUp();
            before = g.exportState();
        }
        if (attempt > 200) throw new Error(`${monster} looks unbeatable`);
    }
}

function playthrough(direct) {
    g.reset();
    const run = { scenes: new Set(), words: 0, story: 0, battle: 0, fights: 0, defeats: 0 };
    let key = FIRST_SCENE;
    for (let step = 0; step < 6000; step++) {
        const scene = STORY[key];
        if (!scene) throw new Error(`Dead link: scene "${key}" does not exist (from ${[...run.scenes].at(-1)})`);
        const seen = run.scenes.has(key);
        run.scenes.add(key);
        if (scene.at) map.arrive(scene.at);
        engine.apply(scene.do);
        const texts = value(scene.texts).map((t) => (typeof t === 'object' ? t : { content: t })).filter((t) => !t.when || t.when(g));
        for (const t of texts) {
            const n = words(value(t.content));
            if (t.art && !VISUAL_ASSETS.SCENES[t.art] && !VISUAL_ASSETS.EXPRESSIONS[t.art]) throw new Error(`${key} uses a picture that does not exist: ${t.art}`);
            if (t.note && !NOTES[t.note]) throw new Error(`${key} writes a note that does not exist: ${t.note}`);
            if (t.note) { noted.add(t.note); g.addNote(t.note); }
            if (/undefined|null|NaN/.test(value(t.content))) throw new Error(`Broken text in ${key}: ${value(t.content)}`);
            // Once Tobin is safe in the shop, nothing may still show him under the beam or talk about it.
            if (g.flag('tobin') === 'saved' && !/^Tobin/.test(key) && (/^TOBIN_/.test(t.art) || /\b(oak|the) beam\b/.test(value(t.content)))) throw new Error(`${key} still talks about Tobin and the beam after he was saved`);
            // Eliza never smiles before her brother is home.
            const shown = `${t.show || ''} ${t.art || ''} ${t.show || t.art ? '' : scene.show}`;
            if (g.flag('tobin') !== 'saved' && /Eliza(Happy|Smirk)/.test(shown)) throw new Error(`${key}: Eliza smiles before Tobin is home`);
            // Nor may the shard or the gate mention him to somebody who never found him.
            if (!g.flag('tobin') && /^(ShardGate|TheShard)$/.test(key) && /red scarf|oak beam/.test(value(t.content))) throw new Error(`${key} mentions Tobin to a player who never found him`);
            if (n > 110) longTexts.add(`${key} (${n} words)`);
            if (!seen) { run.words += n; run.story += (n / PACE.wordsPerMinute) * 60; }
            run.story += PACE.click;
        }
        const choices = (value(scene.choices) || []).filter((c) => !c.when || c.when(g));
        if (value(scene.choices)?.length && !choices.length) throw new Error(`Stuck: ${key} has no available choices`);
        if (choices.length > 6) throw new Error(`${key} offers ${choices.length} choices; the screen fits 6`);
        if (!choices.length) { key = value(scene.next); continue; }

        run.story += PACE.choice;
        let pool = choices;
        if (direct) {        // someone heading straight for the goal: no detours, no repeats
            pool = choices.filter((c) => !c.action || c.action === 'menu');
            const fresh = pool.filter((c) => c.battle || !run.scenes.has(value(c.next)));
            if (fresh.length) pool = fresh;
        }
        const c = rand(pool);
        engine.apply(c.do);
        if (c.battle) {
            const battle = value(c.battle);
            const r = fight(battle);
            run.battle += r.time; run.fights += 1; run.defeats += r.attempts - 1;
            key = battle.win;
        } else if (c.action === 'menu') return run;
        else if (c.action === 'shop') {
            run.story += PACE.shop;
            let bought = false;
            for (const id of MERCHANT_STOCK.MerchantRagnor.items) if (Math.random() < 0.5 && g.buy(id).success) bought = true;
            g.leftShop(bought, g.stats.gold >= 10);
            key = value(c.next) || key;
        } else if (c.action === 'map') {
            run.story += PACE.map;
            const to = rand(g.map.discovered);
            key = onTheRoad(g, to) ? 'RoadEncounter' : MAP_LOCATIONS[to].scene(g);
        } else key = value(c.next);
    }
    throw new Error(`Never reached the end (last scene: ${key})`);
}

const noted = new Set();
const longTexts = new Set();
const levels = {};
const won = {};
const training = { fights: 0, time: 0 };
const reached = new Set();
const report = (label, direct, n) => {
    const runs = Array.from({ length: n }, () => { const r = playthrough(direct); r.scenes.forEach((s) => reached.add(s)); return r; });
    const total = (r) => (r.story + r.battle) / 60;
    const sorted = runs.map(total).sort((a, b) => a - b);
    const avg = (f) => runs.reduce((s, r) => s + f(r), 0) / n;
    console.log(`${label}: shortest ${sorted[0].toFixed(0)} min, typical ${sorted[Math.floor(n / 2)].toFixed(0)} min, longest ${sorted.at(-1).toFixed(0)} min`);
    console.log(`   on average ${avg((r) => r.words).toFixed(0)} words of story, ${avg((r) => r.fights).toFixed(1)} battles (${(avg((r) => r.battle) / 60).toFixed(0)} min of fighting), ${avg((r) => r.defeats).toFixed(1)} defeats`);
};
report('Straight to the goal', true, 1500);
report('Exploring freely', false, 1500);

const unreached = Object.keys(STORY).filter((k) => !reached.has(k));
console.log(`\nScenes: ${Object.keys(STORY).length}, never reached: ${unreached.length ? unreached.join(', ') : 'none'}`);
if (longTexts.size) console.log('Long screens:', [...longTexts].join(', '));
const unwritten = Object.keys(NOTES).filter((id) => !noted.has(id));
console.log(`Journal notes: ${Object.keys(NOTES).length}, never written: ${unwritten.length ? unwritten.join(', ') : 'none'}`);
console.log('No dead links, no dead ends.');
for (const boss of ['Blood Beast', 'Shard Warden']) {
    const list = levels[boss].sort((a, b) => a - b);
    const beaten = won[boss].sort((a, b) => a - b);
    console.log(`${boss}: usually met at level ${list[list.length >> 1]}, beaten at level ${beaten[beaten.length >> 1]} (${beaten[Math.floor(beaten.length * 0.1)]} to ${beaten[Math.floor(beaten.length * 0.9)]})`);
}
console.log(`Extra training on the roads: ${(training.fights / 3000).toFixed(1)} fights, ${(training.time / 3000 / 60).toFixed(0)} min for each game`);
