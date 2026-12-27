/**
 * House.js - a place that you can walk through, where everybody is busy. The Drowned Lantern is the first one.
 * There are no words of the story in this file: they are in data/story/tavern/.
 *
 * What the player sees in a room (ui/RoomView.js):
 *   people    on the picture, at the place where they are standing, with what they are doing right now
 *   choices   things to do, as buttons beside the picture
 *   doors     the other rooms, in a row under the picture
 *   a candle  how long it is = how much of the evening is left, how bright it is = how merry the house is
 *
 * An evening has four parts. Everything that takes time burns a little of the candle, and at the end of a part people
 * do something else, in another room. What somebody is doing is called an ACT:
 *   {
 *     id: 'dance', who: ['Dunstan'], room: 'big', spot: 'floor', parts: ['early', 'supper'],
 *     more: [...], least: 3, most: 5        more people who can join in, for a table with a game
 *     doing: 'Dancing with a chair',        on the picture, under the name (name: '...' for somebody without a story)
 *     cast: ['dunstan-dance'],              the pictures of them, from data/story/tavern/pictures.js (seen: how they look from
 *                                           across the room, when that is different)
 *     when: (g) => ..., weight: 2,          only sometimes, or more often than the others
 *     nights: [ { look, choices, again, when, once } ],      another one each evening. once: never comes back
 *     first: true                           somebody needs this for a quest: it comes before everything else
 *     near: { Dunstan: 'Dance with him' }   what you do when he has something to tell you. Then he begins (systems/Talking.js)
 *   }
 * A choice: { text, tell, cheer, do, when, cast, art }
 *     after: 0       only when the first choice has been picked already
 *     then: 'back'   afterwards you are standing in another room      next: 'SomeScene' = afterwards this scene comes
 *     go: 'Scene'    straight to another scene, without a tell        free: true = it takes no time
 *
 * What is remembered about tonight is in the flag `tavern`. What has been seen of an act is in g.folk['act:dance'].
 */
import { know, somethingToSay } from './Talking.js';

export const PARTS = ['early', 'supper', 'late', 'last'];
const EACH = 4;                                  // how many things fit into one part of the evening
const LENGTH = EACH * 3;                         // then it is the last candle, and time stands still until you go to bed
export const MOODS = ['Gloomy', 'Quiet', 'Warm', 'Merry', 'Roaring'];
const ROARING = 85;

const NOBODY = { n: 0, level: 'nobody', who: [], moods: {}, burnt: 0, merry: 10, room: 'big', plan: null, seen: {}, did: {}, drinks: 0 };
export const tonight = (g) => g.flag('tavern') || NOBODY;
export const change = (g, what) => g.setFlags({ tavern: { ...tonight(g), ...what } });
export const did = (g, what) => Boolean(tonight(g).did[what]);
export const mark = (g, what) => change(g, { did: { ...tonight(g).did, [what]: true } });
export const isHere = (g, id) => tonight(g).who.includes(id);

/** Somebody goes home in the middle of the evening. The others find something else to do. */
export const leaves = (g, id) => change(g, { who: tonight(g).who.filter((w) => w !== id), plan: null });

/** Which part of the evening it is. */
export const part = (g) => (tonight(g).level === 'goodbye' ? 'goodbye' : PARTS[Math.min(3, Math.floor(tonight(g).burnt / EACH))]);
export const burn = (g, n = 1) => change(g, { burnt: Math.min(LENGTH, tonight(g).burnt + n) });

/** How merry the house is: a number from 0 to 100, and a word for it. */
export const cheer = (g, n) => { if (n) change(g, { merry: Math.max(0, Math.min(tonight(g).cap ?? 100, tonight(g).merry + n)) }); };
export const mood = (g) => { const m = tonight(g).merry; return MOODS[m < 20 ? 0 : m < 40 ? 1 : m < 62 ? 2 : m < ROARING ? 3 : 4]; };
export const roaring = (g) => tonight(g).merry >= ROARING;

const value = (v, g) => (typeof v === 'function' ? v(g) : v);
const list = (v, g) => [value(v, g)].flat().filter(Boolean);
const lines = (v, g) => list(v, g).map((l) => (typeof l === 'string' ? { content: l } : l));
export const turnOf = (options, n) => options[((n % options.length) + options.length) % options.length];
const MOST = 6;                                  // buttons that fit beside the picture

/**
 * Build the scenes. `home(g)` is where everything ends: the room that you are standing in, unless something happens.
 * rooms: { big: { name, art, spots: { floor: [x, y, height] }, doors: ['kitchen'], look: { early: [...] }, small: [...], things: [...] } }
 */
export function houseScenes({ rooms, acts, talks, people, extras, inside, home, turns, begin }) {
    const actOf = (id) => acts.find((a) => a.id === id);
    const talkOf = (id) => talks.find((t) => t.id === id);
    const name = (id) => people[id].name;
    const names = (ids) => ids.map(name).join(', ').replace(/, ([^,]*)$/, ' and $1');
    const actName = (a, who) => a.name || names(who);

    // ---------------------------------------------------------------- who does what in this part of the evening
    function settle(g) {
        const t = tonight(g), p = part(g);
        if (['nobody', 'morning', 'goodbye'].includes(t.level) || (t.plan?.part === p && t.plan.n === t.n)) return;
        const free = new Set(t.who), taken = new Set(), plan = [];
        const put = (entry) => { entry.who.forEach((w) => free.delete(w)); taken.add(`${entry.room}:${entry.spot}`); plan.push(entry); };
        const possible = acts.filter((a) => a.parts.includes(p) && (!a.when || a.when(g)));
        const place = (a) => !taken.has(`${a.room}:${a.spot}`) && a.who.every((w) => free.has(w));

        // Quests come first.
        for (const a of possible.filter((x) => x.first)) if (place(a)) put({ act: a.id, who: [...a.who], room: a.room, spot: a.spot });

        // Now and then two of them are already talking to each other.
        const ready = p === 'last' ? [] : talks.filter((k) => k.room && !taken.has(`${k.room}:${k.spot}`) && !g.folk[`talk${k.id}`] && k.who.every((w) => free.has(w) && know(g, w).met && !know(g, w).hurt));
        if (ready.length && Math.random() < 0.6) { const k = turnOf(ready, Math.floor(Math.random() * 99)); put({ talk: k.id, who: k.who, room: k.room, spot: k.spot }); }

        const waiting = (a) => a.who.some((w) => people[w]?.steps?.[know(g, w).step]?.at?.includes(a.id));
        const wanted = (a) => a.who.some((w) => extras.some((e) => e.who === w && (!e.when || e.when(g))));
        const weight = (a) => (a.weight || 1) * (waiting(a) ? 5 : 1) * (wanted(a) ? 8 : 1) * (g.folk[`act:${a.id}`] ? 1 : 1.6) * (g.folk[`act:${a.id}`]?.on === t.n ? 0.35 : 1);
        const order = possible.filter((a) => !a.first)
            .map((a) => [Math.random() ** (1 / weight(a)), a]).sort((x, y) => y[0] - x[0]);
        for (const [, a] of order) {
            if (!place(a)) continue;
            const joining = (a.more || []).filter((w) => free.has(w)).sort(() => Math.random() - 0.5).slice(0, (a.most || 0) - a.who.length);
            if (a.least && a.who.length + joining.length < a.least) continue;
            put({ act: a.id, who: [...a.who, ...joining], room: a.room, spot: a.spot });
        }
        change(g, { plan: { part: p, n: t.n, list: plan } });
    }
    const plan = (g) => tonight(g).plan?.list || [];
    const planned = (g, a) => plan(g).find((e) => e.act === a.id) || { who: a.who };

    // ---------------------------------------------------------------- one act
    const memory = (g, a) => (g.folk[`act:${a.id}`] ||= { seen: 0, on: -1, did: [] });
    const night = (g, a) => {
        const { seen } = memory(g, a);
        const fits = a.nights.filter((x) => !x.when || x.when(g));
        if (seen <= fits.length) return fits[Math.max(0, seen - 1)];
        const again = fits.filter((x) => !x.once);
        return turnOf(again.length ? again : fits, seen);
    };
    const caption = (g, a) => ({ name: actName(a, planned(g, a).who), about: value(a.doing, g) });
    const picture = (g, a) => ({ art: a.art || rooms[a.room].art, cast: night(g, a).cast || value(a.cast, g) || [], place: caption(g, a) });
    const shown = (g, a, words) => lines(words, g).map((l) => ({ ...picture(g, a), ...(l.show ? { art: undefined, cast: undefined } : {}), ...(l.art && !l.cast ? { cast: [] } : {}), ...l }));

    function actChoices(g, a) {
        const m = memory(g, a), who = planned(g, a).who;
        const fun = night(g, a).choices.map((c, i) => ({ c, i })).filter(({ c, i }) => !m.did.includes(i) && (!c.when || c.when(g)) && (c.after === undefined || m.did.includes(c.after)))
            .map(({ c, i }) => ({ text: value(c.text, g), hint: value(c.hint, g), next: c.go || `Act_${a.id}_${i}` }));
        const near = who.filter((w) => people[w] && value(a.near?.[w], g)).map((w) => ({ w, why: somethingToSay(g, w, a.id) })).filter(({ why }) => why)
            .map(({ w, why }) => ({ text: why === 'hurt' ? `Say sorry to ${name(w)}` : why === 'noticed' ? `Talk to ${name(w)} about it` : value(a.near[w], g).text || value(a.near[w], g), next: `Tavern${w}`, do: () => { change(g, { act: a.id }); } }));
        const quests = extras.filter((e) => who.includes(e.who) && (!e.when || e.when(g))).map(({ text, hint, next }) => ({ text, hint, next }));
        return [...quests, ...fun.slice(0, Math.max(1, MOST - 1 - quests.length - Math.min(near.length, 2))), ...near.slice(0, 2)].slice(0, MOST - 1)
            .concat({ text: value(a.leave, g) || 'Walk away', next: home });
    }

    const scenes = {};
    for (const a of acts) {
        scenes[`Act_${a.id}`] = {
            ...inside,
            do: (g) => {
                const m = memory(g, a), { n } = tonight(g);
                m.fresh = m.on !== n;
                if (m.fresh) Object.assign(m, { on: n, seen: m.seen + 1, did: [], paid: false });
                m.back = (m.back || 0) + 1;
                // The first time that they see your face.
                m.meet = a.first ? [] : planned(g, a).who.filter((w) => people[w] && !know(g, w).met);
                m.meet.forEach((w) => { know(g, w).met = true; know(g, w).first = n; });
                return value(a.do, g);
            },
            texts: (g) => {
                const m = memory(g, a), v = night(g, a);
                const start = m.fresh ? v.look : turnOf(list(v.again || a.again || v.look, g), m.back);
                return [...shown(g, a, start), ...m.meet.flatMap((w) => (people[w].face ? shown(g, a, people[w].face) : []))];
            },
            choices: (g) => actChoices(g, a)
        };
        const most = Math.max(...a.nights.map((x) => x.choices.length));
        for (let i = 0; i < most; i++) {
            if (!a.nights.some((x) => x.choices[i] && !x.choices[i].go)) continue;
            scenes[`Act_${a.id}_${i}`] = {
                ...inside,
                do: (g) => {
                    const m = memory(g, a), c = night(g, a).choices[i];
                    m.did.push(i);
                    if (!c.free && !m.paid) { m.paid = true; burn(g); }
                    cheer(g, c.cheer ?? 3);
                    return value(c.do, g);
                },
                texts: (g) => { const c = night(g, a).choices[i]; return shown(g, a, c.tell).map((l) => ({ ...(c.cast ? { cast: c.cast } : {}), ...(c.art ? { art: c.art, cast: c.cast || [] } : {}), ...l })); },
                choices: (g) => { const c = night(g, a).choices[i]; return c.then || c.next ? [] : actChoices(g, a); },
                next: (g) => { const c = night(g, a).choices[i]; if (c.next) return value(c.next, g); if (c.then) change(g, { room: c.then }); return home(g); }
            };
        }
    }

    // ---------------------------------------------------------------- the room that you are standing in
    const here = (g) => rooms[tonight(g).room] || rooms.big;
    const entries = (g, room) => plan(g).filter((e) => e.room === room);
    const spot = (g, e) => {
        const a = e.act && actOf(e.act), k = e.talk && talkOf(e.talk);
        const [x, y, height] = rooms[e.room].spots[e.spot];
        return a
            ? { text: actName(a, e.who), hint: value(a.doing, g), cast: value(a.seen || a.cast, g) || [], x, y, height, next: `Act_${a.id}` }
            : { text: names(k.who), hint: `Talking about ${k.about}`, cast: k.who.map((w) => people[w].stands), x, y, height, next: `Talk${k.id}` };
    };
    /** Who can be heard behind that door. You only know the voices of people that you have met. */
    const behind = (g, room) => {
        const ids = entries(g, room).flatMap((e) => e.who);
        if (!ids.length) return '';
        const known = ids.filter((w) => people[w] && know(g, w).met).map(name);
        const more = ids.length - known.length;
        return known.length > 2 ? `${known[0]} and others` : [known.join(', '), more ? (known.length ? 'and others' : 'voices') : ''].filter(Boolean).join(' ');
    };
    const time = (g) => (['nobody', 'morning', 'goodbye'].includes(tonight(g).level) ? tonight(g).level : part(g));
    const things = (g) => {
        const room = here(g), id = tonight(g).room;
        const own = (room.things || []).map((c, i) => ({ c, i })).filter(({ c }) => (!c.when || c.when(g)) && (c.in ? c.in.includes(time(g)) : time(g) !== 'nobody'))
            .map(({ c, i }) => ({ ...c, when: undefined, text: value(c.text, g), hint: value(c.hint, g), next: c.next || (c.action ? undefined : `Thing_${id}_${i}`) }));
        const quests = extras.filter((e) => e.room === id && (!e.when || e.when(g))).map(({ text, hint, next }) => ({ text, hint, next }));
        return [...quests, ...own].slice(0, MOST);
    };

    scenes.TavernHub = {
        ...inside, hub: true,
        do: (g) => {
            if (!g.flag('tavern')) begin(g);         // a game that was saved here before there were rooms
            const before = part(g);
            settle(g);
            const t = tonight(g), key = `${t.room}:${time(g)}`;
            change(g, { fresh: !t.seen[key], turned: t.told && t.told !== before, told: before, seen: { ...t.seen, [key]: true }, steps: (t.steps || 0) + 1 });
        },
        texts: (g) => {
            const t = tonight(g), room = here(g), now = time(g);
            const look = value(room.look[now] || room.look.early, g);
            const turned = t.turned && turns[now] ? [turnOf(turns[now], t.n)] : [];
            const words = t.fresh ? [turnOf(list(look, g), t.n)] : turned.length ? [] : [turnOf(list(room.small?.[now] || room.small?.any || look, g), t.n + t.steps)];
            return [...turned, ...words].flatMap((w) => lines(w, g)).map((l) => ({ art: room.art, place: { name: room.name }, ...l }));
        },
        people: (g) => entries(g, tonight(g).room).map((e) => spot(g, e)).concat(value(here(g).others, g) || []),
        choices: things,
        doors: (g) => here(g).doors.map((to) => {
            const door = { text: rooms[to].door || rooms[to].name, hint: behind(g, to), to };
            // Somebody may be standing in it, until you have got past him.
            const guard = did(g, `past:${to}`) ? null : entries(g, tonight(g).room).find((e) => e.act && actOf(e.act).guards === to);
            return guard ? { ...door, next: `Act_${guard.act}` } : { ...door, next: 'TavernHub', do: () => { change(g, { room: to }); } };
        })
    };

    for (const [id, room] of Object.entries(rooms)) {
        (room.things || []).forEach((c, i) => {
            if (c.next || c.action) return;
            scenes[`Thing_${id}_${i}`] = {
                ...inside,
                do: (g) => {
                    const seen = (g.folk[`thing:${id}:${i}`] ||= { n: 0 });
                    seen.n += 1;
                    if (c.takes) burn(g, c.takes);
                    cheer(g, c.cheer || 0);
                    return value(c.do, g);
                },
                // Another one each time. One of them can also be a list of screens.
                texts: (g) => lines(turnOf(list(c.tell, g), g.folk[`thing:${id}:${i}`].n - 1), g).map((l) => ({ art: c.art || room.art, place: { name: room.name }, ...l })),
                next: home
            };
        });
    }
    return scenes;
}
