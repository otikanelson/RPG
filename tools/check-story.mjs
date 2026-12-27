// Plays Part 1 thousands of times without a browser and reports:
//   dead links, scenes nobody can reach, places where the player could get stuck, and play time.
// Run from the project folder:  node tools/check-story.mjs
// Many evenings in the tavern as well, so that every conversation comes up:  node tools/check-story.mjs tavern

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
const { NOTES, LINKS } = await import('../data/journal.js');
const { home } = await import('../data/story/tavern/evening.js');
const { CREDITS } = await import('../data/credits.js');
/** Everything that can be picked: the buttons, and in a room also the people and the doors. */
const open = (list) => (value(list) || []).filter((c) => !c.when || c.when(g)).map((c) => ({ ...c, disabled: value(c.disabled) }));
/** The small games in the tavern, played by somebody who is neither good nor bad at them. */
const GAMES = {
    darts: () => ({ you: Math.floor(Math.random() * 30), other: Math.floor(Math.random() * 30), hits: { nose: Math.floor(Math.random() * 3), eye: Math.random() < 0.2 ? 1 : 0 } }),
    longface: ({ rounds }) => {
        for (const r of rounds) for (const l of [...r.lines, r.after || '', ...(r.choices || []).map((c) => c.tell)]) if (typeof l !== 'string' || /undefined|\[object/.test(l)) throw new Error(`Broken joke: ${r.name}`);
        const mistakes = Math.floor(Math.random() * 4);
        return { lost: mistakes === 3, mistakes, at: rounds.length };
    }
};
const playGame = (c) => { if (GAMES[c.action]) g.setFlags({ score: GAMES[c.action](value(c.game)) }); };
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

/** You go up a level when you sleep. Most people do that before something big, when the bar is full: to the tavern and back. */
let nap = 0;
function sleepFirst(monster) {
    if (!g.waiting || monster === g.encounter.monster || !g.flag('tavernSeen') || Math.random() < 0.3) return 0;
    g.mend(); g.levelUp(); g.heal(999); nap += 1;
    return PACE.map * 2 + PACE.choice * 5 + (120 / PACE.wordsPerMinute) * 60;
}

function fight({ monster, options }) {
    gearUp();
    let time = sleepFirst(monster) + PACE.battleSetup + (words(MONSTERS[monster].introText) / PACE.wordsPerMinute) * 60;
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
        if (attempt % 2 === 0) { g.mend(); g.levelUp(); before = g.exportState(); }
        g.heal(999);
        if (attempt % 2 === 0 && monster !== g.encounter.monster && g.flag('beastSlain')) {
            for (let i = 0; i < 2; i++) {
                meet(g, 'road');
                const trained = fight({ monster: g.encounter.monster, options: {} });
                time += trained.time + PACE.map * 2;
                training.fights += 1; training.time += trained.time + PACE.map * 2;
                g.heal(999);
            }
            g.mend(); g.levelUp(); g.heal(999); shopTrip(); gearUp();
            before = g.exportState();
        }
        if (attempt > 200) throw new Error(`${monster} looks unbeatable`);
    }
}

function pictures(key, t) {
    if (t.art && !VISUAL_ASSETS.SCENES[t.art] && !VISUAL_ASSETS.EXPRESSIONS[t.art]) throw new Error(`${key} uses a picture that does not exist: ${t.art}`);
    for (const name of t.cast || []) if (!VISUAL_ASSETS.SCENES[name]) throw new Error(`${key} uses a picture that does not exist: ${name}`);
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
        // Imdall always gets the shard, whatever you answer.
        if (key === 'EndSequence' && g.has('arcane_shard')) throw new Error('The player leaves Part 1 with the shard still in the bag');
        const texts = value(scene.texts).map((t) => (typeof t === 'object' ? t : { content: t })).filter((t) => !t.when || t.when(g));
        for (const t of texts) {
            const line = value(t.content);        // once: some lines are picked at random
            const n = words(line);
            pictures(key, t);
            if (t.note && !NOTES[t.note]) throw new Error(`${key} writes a note that does not exist: ${t.note}`);
            if (t.do) engine.apply(t.do);
            if (t.note) { noted.add(t.note); g.addNote(t.note); }
            // The player's own words and thoughts have their own marks: <<"...">> and ((...)).
            const narrator = line.replace(/"[^"]*"/g, '');
            if (/\byou (say|think|ask|answer|reply|wonder|tell (her|him|them|yourself))\b/i.test(narrator) && !SAID.test(narrator)) saysYou.add(`${key}: ${narrator.match(/.{0,30}\byou (say|think|ask|answer|reply|wonder|tell)\b.{0,30}/i)[0]}`);
            for (const [open, close] of [['<<', '>>'], ['((', '))'], ['[[', ']]']]) if (line.split(open).length !== line.split(close).length) throw new Error(`${key}: ${open} without ${close}`);
            if (/undefined|null|NaN/.test(line)) throw new Error(`Broken text in ${key}: ${line}`);
            // Once Tobin is safe in the shop, nothing may still show him under the beam or talk about it.
            if (g.flag('tobin') === 'saved' && !/^Tobin/.test(key) && (/^TOBIN_/.test(t.art) || /\b(oak|the) beam\b/.test(line))) throw new Error(`${key} still talks about Tobin and the beam after he was saved`);
            // Eliza never smiles before her brother is home.
            const shown = `${t.show || ''} ${t.art || ''} ${t.show || t.art ? '' : scene.show}`;
            if (g.flag('tobin') !== 'saved' && /Eliza(Happy|Smirk)/.test(shown)) throw new Error(`${key}: Eliza smiles before Tobin is home`);
            // Nor may the shard or the gate mention him to somebody who never found him.
            if (!g.flag('tobin') && /^(ShardGate|TheShard)$/.test(key) && /red scarf|oak beam/.test(line)) throw new Error(`${key} mentions Tobin to a player who never found him`);
            if (n > 110) longTexts.add(`${key} (${n} words)`);
            if (!seen) { run.words += n; run.story += (n / PACE.wordsPerMinute) * 60; }
            run.story += PACE.click;
        }
        // A player who reads the journal finds out which notes belong together.
        for (const l of LINKS) if (g.has('journal') && l.notes.every((n) => [n].flat().some((id) => g.notes.list.includes(id))) && Math.random() < 0.3) g.linkNotes(l.id);
        const buttons = open(scene.choices);
        if (value(scene.choices)?.length && !buttons.some((c) => !c.disabled)) throw new Error(`Stuck: ${key} has no available choices`);
        if (buttons.length > 6) throw new Error(`${key} offers ${buttons.length} choices; the screen fits 6`);
        const choices = [...buttons, ...open(scene.people), ...open(scene.doors)].filter((c) => !c.disabled);
        if (!choices.length) { key = value(scene.next); continue; }
        // The map can be opened in every room. Somebody who is in a hurry does that at once.
        if (scene.doors && g.flag('tavern')?.level !== 'goodbye' && Math.random() < (direct ? 1 : 0.05)) { key = g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle'; continue; }

        run.story += PACE.choice;
        let pool = choices;
        if (direct) {        // someone heading straight for the goal: no detours, no repeats
            pool = choices.filter((c) => !c.action || c.action === 'menu');
            if (key === 'TavernMorning') pool = choices.filter((c) => /Leave/.test(c.text));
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
        } else if (GAMES[c.action]) { playGame(c); run.story += 60; key = value(c.next); }
        else if (c.action === 'menu') return run;
        else if (c.action === 'credits') continue;       // the credits, and then the same screen again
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

/** Many evenings in the tavern and nowhere else, so that every conversation comes up. */
function nights(n) {
    let evenings = 0;
    const steps = [];
    for (let run = 0; run < n; run++) {
        g.reset();
        const kind = rand(['random', 'talker', 'talker', 'talker', 'merry', 'last']);
        g.setFlags({ tavernSeen: Math.random() < 0.9, erasmus: Math.random() < 0.7, beastSlain: Math.random() < 0.8, bazaarSeen: Math.random() < 0.8, tobin: rand([undefined, 'saved', 'saved']), ninth: Math.random() < 0.7, trollSlain: Math.random() < 0.5, houndsSlain: Math.random() < 0.5, slimeSlain: Math.random() < 0.5 });
        g.annoyed = { Ragnor: rand([0, 0, 2]), Eliza: rand([0, 0, 2]) };
        g.tally.defeats = rand([0, 6]);
        if (g.flag('erasmus')) g.addItem('journal');
        for (const id of ['others', 'liar', 'swordGirl', 'ninth', 'list']) if (Math.random() < 0.6) g.addNote(id);
        // The side quests, somewhere in the middle.
        if (Math.random() < 0.5) g.setFlags({ troll: 'heard', trollWater: true, bazaarSeen: true, trollSlain: false });
        else if (Math.random() < 0.4) g.setFlags(rand([{ troll: 'struck', trollSlain: true, hole: 'sold' }, { troll: 'fought', trollSlain: true, hole: 'back', potBack: true }, { troll: 'gave', potBack: true, trollSlain: false }, { troll: 'digging', trollSlain: false }]));
        if (Math.random() < 0.5) { g.setFlags({ shoe: 'bag' }); g.addItem('small_shoe'); } else if (Math.random() < 0.3) g.setFlags({ shoe: 'shelf' });
        if (Math.random() < 0.6) { g.addNote('bishop'); g.setFlags({ bishop: rand([undefined, 'told', 'silent', 'truth', 'joke']) }); }
        if (Math.random() < 0.3) g.setFlags({ rightTime: rand(['heard', 'ten', 'nine', 'eleven', 'together']) });
        g.stats.gold = rand([0, 30, 500, 500]);
        if (Math.random() < 0.2) g.flags.pellShoes = rand(['left', 'right', 'both']);
        if (Math.random() < 0.1) for (const name of ["Erasmus", "Nan", "Pell", "Dunstan", "Corbet", "Sir Emmerich", "Tam Voll", "Garrick", "Hesta", "Osk", "Maud", "Wren", "Isolde"]) g.suspect({ [name]: 2 });
        let key = g.flag('tavernSeen') ? 'TavernEnter' : 'TavernArrival';
        // Now and then it begins outside, with one of the side quests.
        if (Math.random() < 0.2) {
            g.setFlags({ bishop: undefined, graveMet: true, troll: undefined, trollSlain: false, trollWater: false });
            for (const id of ['oar', 'hatOff']) g.addNote(id);
            g.linkNotes('hat');
            key = rand(['FishSteps', 'BishopGrave', 'TrollHesta', 'TrollDig', 'LaneShoe', 'ChildShoe']);
        }
        for (let step = 0; step < 900; step++) {
            if (key === 'EndSequence') break;
            if (['SquareRevisit', 'LeavingShop', 'BazaarWalk'].includes(key)) key = 'TavernEnter';
            const scene = STORY[key];
            if (!scene) throw new Error(`Dead link: ${key}`);
            reached.add(key);
            g.stats.health = Math.max(1, Math.min(g.stats.health, rand([20, 60, 200])));
            engine.apply(scene.do);
            const texts = value(scene.texts).map((t) => (typeof t === 'object' ? t : { content: t })).filter((t) => !t.when || t.when(g));
            if (!texts.length) throw new Error(`${key} has nothing to show`);
            for (const t of texts) {
                const line = value(t.content);
                if (typeof line !== 'string' || !line || /undefined|null|NaN|\[object|=>/.test(line)) throw new Error(`Broken text in ${key}: ${line}`);
                if (words(line) > 110) longTexts.add(`${key} (${words(line)} words)`);
                const narrator = line.replace(/"[^"]*"/g, '');
                if (/\byou (say|think|ask|answer|reply|wonder|tell (her|him|them|yourself))\b/i.test(narrator) && !SAID.test(narrator)) saysYou.add(`${key}: ${narrator.match(/.{0,30}\byou (say|think|ask|answer|reply|wonder|tell)\b.{0,30}/i)[0]}`);
                for (const [open, close] of [['<<', '>>'], ['((', '))'], ['[[', ']]']]) if (line.split(open).length !== line.split(close).length) throw new Error(`${key}: ${open} without ${close}`);
                pictures(key, t);
                heard.set(line, (heard.get(line) || 0) + 1);
                if (t.note && !NOTES[t.note]) throw new Error(`${key} writes a note that does not exist: ${t.note}`);
                if (t.note) { noted.add(t.note); g.addNote(t.note); }
                if (t.do) engine.apply(t.do);
            }
            for (const l of LINKS) if (l.notes.every((x) => [x].flat().some((id) => g.notes.list.includes(id))) && Math.random() < 0.3) g.linkNotes(l.id);
            const buttons = open(scene.choices), people = open(scene.people), doors = open(scene.doors);
            if (value(scene.choices)?.length && !buttons.some((c) => !c.disabled)) throw new Error(`Stuck: ${key}`);
            if (buttons.length > 6) throw new Error(`${key} offers ${buttons.length} choices`);
            for (const p of people) for (const name of p.cast) if (!VISUAL_ASSETS.SCENES[name]) throw new Error(`${key}: ${p.text} has a picture that does not exist: ${name}`);
            const spots = people.map((p) => `${p.x},${p.y}`);
            if (new Set(spots).size !== spots.length) throw new Error(`${key}: two people are standing in the same place`);
            const choices = [...buttons, ...people, ...doors].filter((c) => !c.disabled);
            for (const c of choices) {
                const next = c.next && value(c.next);
                if (c.next && !STORY[next]) throw new Error(`${key}: "${value(c.text)}" goes nowhere (${next})`);
                if (!c.next && !c.action && !c.battle) throw new Error(`${key}: "${value(c.text)}" does nothing`);
            }
            if (!choices.length) { key = value(scene.next); if (!key) throw new Error(`${key} ends without a next scene`); continue; }
            let pool = choices.filter((c) => c.action !== 'map' && !c.battle && !/^(MonsterBattle|AlleyRevisit)$/.test(value(c.next)));
            if (kind !== 'random' && Math.random() < 0.85) {
                const want = kind === 'merry' ? /^(Drink|TavernDrinks|TavernRound|Group|Act_dance|DartsWho|DartsOver|LongFace|Act_longface|Act_darts|TavernFire)/ : /^(Tavern[A-Z][a-z]+(Tell|More|Next|Hard|Link|Option|Talk|Away|Drink|Sorry)|Talk|Act_|Tavern(Pell|Dunstan|Nan|Corbet|Emmerich|Tam|Garrick|Hesta|Erasmus|Osk|Maud|Wren|Isolde)$|Erasmus|TheNail|Act_hour|RightTime|Troll|Shoe|Bishop)/;
                const keen = pool.filter((c) => (c.thought ? c.do?.suspect : want.test(value(c.next)) && c.next !== home));
                if (keen.length) pool = keen;
            }
            const c = rand(pool.length ? pool : choices.filter((x) => x.action !== 'map'));
            if (!c) throw new Error(`Stuck: ${key}`);
            engine.apply(c.do);
            playGame(c);
            if (c.action === 'menu' || c.action === 'credits') break;
            key = c.battle ? value(c.battle).win : value(c.next);
            if (key === 'TavernEnter' || key === 'TavernStay') evenings += 1;
            // Now and then somebody finishes Part 1 from here.
            if (kind === 'last' && step > 300 && key === 'TavernHub' && g.flag('tavern')?.level !== 'goodbye') key = 'LastDrink';
            if (key === 'MonsterBattle' || key === 'AlleyRevisit') key = 'TavernEnter';
        }
        steps.push(Object.values(g.folk).filter((f) => f && f.step).reduce((a, f) => a + f.step, 0) / Math.max(1, g.flag('tavern')?.n || 1));
    }
    const once = [...heard.values()].length;
    console.log(`Evenings in the tavern: ${evenings}. Different screens seen: ${once}. Story steps in one evening: ${(steps.reduce((a, b) => a + b, 0) / steps.length).toFixed(1)}`);
}
const heard = new Map();

const SAID = /You tell her that|when you ask her what is in it|You ask it (quietly|nicely)/;      // telling somebody something, without saying the words
const saysYou = new Set();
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
if (process.argv.includes('tavern')) nights(1500);

const unreached = Object.keys(STORY).filter((k) => !reached.has(k));
console.log(`\nScenes: ${Object.keys(STORY).length}, never reached: ${unreached.length ? unreached.join(', ') : 'none'}`);
if (longTexts.size) console.log('Long screens:', [...longTexts].join(', '));
const unwritten = Object.keys(NOTES).filter((id) => !noted.has(id));
console.log(`Journal notes: ${Object.keys(NOTES).length}, never written: ${unwritten.length ? unwritten.join(', ') : 'none'}`);
if (saysYou.size) console.log(`"You say" or "you think" in the narrator's words:\n   ${[...saysYou].join('\n   ')}`);
console.log('No dead links, no dead ends.');
const needed = CREDITS.flatMap(({ lamp, rows }) => rows.filter((r) => r.need).map((r) => `${lamp}: ${r.need}`));
if (needed.length) console.log(`Still needed for the credits (data/credits.js):\n   ${needed.join('\n   ')}`);
for (const boss of ['Blood Beast', 'Shard Warden']) {
    const list = levels[boss].sort((a, b) => a - b);
    const beaten = won[boss].sort((a, b) => a - b);
    console.log(`${boss}: usually met at level ${list[list.length >> 1]}, beaten at level ${beaten[beaten.length >> 1]} (${beaten[Math.floor(beaten.length * 0.1)]} to ${beaten[Math.floor(beaten.length * 0.9)]})`);
}
console.log(`Going back to the tavern to sleep before a big fight: ${(nap / 3000).toFixed(1)} times in each game`);
console.log(`Extra training on the roads: ${(training.fights / 3000).toFixed(1)} fights, ${(training.time / 3000 / 60).toFixed(0)} min for each game`);
