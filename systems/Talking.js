/**
 * Talking.js - how people in a tavern talk. It turns what is written in data/story/tavern/ into scenes.
 * There are no words of the story in this file.
 *
 * How it works for the player:
 *   - You get to know somebody in five steps, and they remember which step you are on.
 *   - One evening is one or two steps. Then they turn back to their mug, and you come back another night,
 *     or you buy them a drink, or something has happened that they want to talk about.
 *   - Asking, saying nothing, teasing and a drink work differently on different people.
 *   - When you have asked enough, you can ask somebody else in the room, and then the two of them go on without you.
 *
 * What is remembered about each person is in g.folk[id], and who is here tonight is in the flag `room`.
 */
import { VISUAL_ASSETS } from './VisualAssets.js';

export const STEPS = 5;
const DRINK = 2;                 // gold
const XP = { step: 3, talk: 3, link: 10 };
const MOST = 6;                  // choices that fit on the screen

const value = (v, g) => (typeof v === 'function' ? v(g) : v);
const list = (v, g) => [value(v, g)].flat().filter(Boolean);

/** Tonight. (A game that was saved in the old tavern has no moods and no tables yet: then it counts as empty until the next evening.) */
const NOBODY = () => ({ n: 0, level: 'empty', who: [], moods: {}, tables: {} });
export const room = (g) => (g.flag('room')?.tables ? g.flag('room') : NOBODY());

/** What you know of somebody. */
export function know(g, id) {
    return (g.folk[id] ||= { step: 0, met: false, sits: 0, told: [], heard: [], asked: [] });
}

/** Build every scene for these people. `home` is where you go when you get up from the table. */
export function talkingScenes({ people, talks, news, links, inside, home }) {
    const here = (g, id) => id === 'Erasmus' || room(g).who.includes(id);
    const mood = (g, id) => people[id].moods[room(g).moods[id] || 0];
    const trust = (g, id) => g.suspicion[people[id].name] || 0;
    const tonight = (g) => room(g).n;

    // ---------------------------------------------------------------- pictures and lines
    const look = (id) => (id === 'Erasmus' ? { show: 'Erasmus' } : { art: `TAVERN_${id.toUpperCase()}` });
    const caption = (g, id) => ({ name: people[id].name, about: `${people[id].about}. ${mood(g, id).hint}.`, art: VISUAL_ASSETS.SCENES[`TAVERN_${id.toUpperCase()}`] });
    /** A line can be plain words, or { content, note, show, sound... } */
    const say = (g, id, lines) => list(lines, g).map((line) => ({
        ...look(id), place: caption(g, id), voice: people[id].name, ...(typeof line === 'string' ? { content: line } : line)
    }));
    const turnOf = (options, n) => options[n % options.length];

    // ---------------------------------------------------------------- how much they want to talk
    /** Steps that this person has in them tonight. */
    const patience = (g, id) => {
        const p = know(g, id), n = tonight(g);
        return Math.min(2, 1 + (room(g).moods[id] === 2) + (p.liked === n) + (p.first === n)) + (p.treated === n) + (p.newsOn === n);
    };
    const doneTonight = (g, id) => (know(g, id).countedOn === tonight(g) ? know(g, id).count : 0);
    const willing = (g, id) => know(g, id).step < STEPS && doneTonight(g, id) < patience(g, id);
    const current = (g, id) => people[id].steps[know(g, id).step];

    // ---------------------------------------------------------------- somebody else in the room
    const partners = (g, id) => talks.filter((t) => t.who.includes(id) && !g.folk[`talk${t.id}`])
        .map((t) => ({ talk: t, other: t.who.find((w) => w !== id) }))
        .filter(({ other }) => here(g, other) && !know(g, other).hurt);
    const missing = (g, id) => Object.keys(people[id].away || {}).filter((w) => !here(g, w) && !know(g, id).asked.includes(`away${w}`));

    // ---------------------------------------------------------------- the buttons
    const special = (g, id) => {
        const p = know(g, id);
        const link = links.find((l) => l.who === id && g.linked(l.id) && !p.asked.includes(l.id));
        if (link) return [{ text: link.ask, next: `Tavern${id}Link${link.id}` }];
        if (people[id].hard && trust(g, id) >= 2 && !p.asked.includes('hard')) return [{ text: people[id].hard.ask, next: `Tavern${id}Hard` }];
        return [];
    };
    const drink = (g, id) => (know(g, id).treated !== tonight(g) && g.stats.gold >= DRINK
        ? [{ text: people[id].drinkText || `Buy ${people[id].them} a drink`, hint: `${DRINK} gold`, next: `Tavern${id}Drink` }] : []);
    const own = (g, id) => list(people[id].questions, g);
    const leave = (g, id) => ({ text: people[id].leaveText || `Leave ${people[id].them} to it`, next: willing(g, id) || know(g, id).step >= STEPS ? home : `Tavern${id}Turn` });

    /** They have started on something, and they are waiting for you. */
    const asking = (g, id) => {
        const p = know(g, id), step = current(g, id);
        if (step.options) {
            const options = step.options.map((o, i) => ({ text: o.text, next: `Tavern${id}Option${i}`, when: o.when })).filter((o) => !o.when || o.when(g));
            return [...options, ...special(g, id), { text: 'I need to think about it', next: home }].slice(0, MOST);
        }
        return [
            { text: value(step.ask, g), next: `Tavern${id}Tell` },
            ...(p.quietOn === p.sits ? [] : [{ text: 'Say nothing', next: `Tavern${id}Quiet` }]),
            ...(p.teasedOn === p.sits ? [] : [{ text: `Tease ${people[id].them}`, next: `Tavern${id}Tease` }]),
            ...drink(g, id), ...special(g, id)
        ].slice(0, MOST - 1).concat(leave(g, id));
    };
    /** They have told you something. */
    const after = (g, id) => {
        const p = know(g, id), step = people[id].steps[p.now];
        const enough = p.prompts >= 2 || p.step >= STEPS;        // you have talked for a while: now the others join in
        const near = enough ? partners(g, id) : [];
        const partner = near.length ? turnOf(near, p.sits) : null;
        const gone = enough && missing(g, id)[0];
        return [
            ...(step?.more && !p.more ? [{ text: value(step.more.ask, g), next: `Tavern${id}More` }] : []),
            ...(willing(g, id) ? [{ text: 'Stay a little longer', next: `Tavern${id}Next` }] : []),
            ...(partner ? [{ text: `What do you think, ${people[partner.other].name}?`, hint: `About ${partner.talk.about}`, next: `Talk${partner.talk.id}` }] : []),
            ...special(g, id),
            ...(gone ? [{ text: `Where is ${people[gone].name} tonight?`, next: `Tavern${id}Away${gone}` }] : []),
            ...own(g, id),
            ...(p.step < STEPS && !willing(g, id) ? drink(g, id) : [])
        ].slice(0, MOST - 1).concat(leave(g, id));
    };
    const buttons = (g, id) => (know(g, id).waiting ? asking(g, id) : after(g, id));
    /** Something to think. It raises what you think of them, or it doesn't. The player decides. */
    const thoughts = (id, think, next) => think.map((t) => ({ text: t.text, thought: true, next, do: t.suspect ? { suspect: { [people[id].name]: t.suspect } } : undefined }));

    const count = (g, id) => {
        const p = know(g, id), n = tonight(g);
        p.count = doneTonight(g, id) + 1;
        p.countedOn = n;
    };
    const mark = (p, what) => { if (!p.asked.includes(what)) p.asked.push(what); };

    // ---------------------------------------------------------------- sitting down
    /** Decide how it begins, before the scene is shown. */
    function sit(g, id) {
        const p = know(g, id), who = people[id], n = tonight(g);
        Object.assign(p, { sits: p.sits + 1, prompts: 0, waiting: false, more: true, now: null, news: null });
        const fresh = news.filter((item) => item.says[id] && !p.heard.includes(item.id) && item.when(g))[0];
        if (!p.met) { p.met = true; p.first = n; p.opening = 'face'; }
        else if (p.hurt) p.opening = 'hurt';
        else if (trust(g, id) >= 4) p.opening = 'noticed';
        else if (fresh) { p.opening = 'news'; p.news = fresh.id; p.heard.push(fresh.id); p.newsOn = n; }
        else if (p.step >= STEPS) p.opening = 'again';
        else if (!willing(g, id)) p.opening = 'busy';
        else p.opening = 'mood';
        const first = p.opening === 'face';
        // The third stranger in a row who stops in the middle of a sentence is one too many.
        p.strange = first && id !== 'Erasmus' && id !== 'Hesta' && Object.keys(g.folk).filter((f) => people[f] && f !== 'Erasmus' && f !== 'Hesta' && g.folk[f].met).length === 3;
        if (['face', 'news', 'mood'].includes(p.opening) && p.step < STEPS && !(first && who.face.think)) begin(g, id);
        return {};
    }
    /** They start on the next thing. */
    function begin(g, id) {
        const p = know(g, id);
        p.waiting = true;
        p.again = p.begun === p.step;       // you got up before they had told you: they don't start from the beginning
        p.begun = p.step;
    }
    const starting = (g, id) => {
        const p = know(g, id);
        if (!p.waiting) return [];
        const lines = list(current(g, id).start, g);
        return say(g, id, p.again ? lines.slice(-1) : lines);
    };
    const opening = (g, id) => {
        const p = know(g, id), who = people[id];
        return say(g, id, {
            face: () => [who.face.lines ? value(who.face.lines, g) : value(who.face, g),
                ...(p.strange ? [{ note: 'face', voice: undefined, content: '((They all do that. They look at me, and they stop in the middle of the same sentence.))' }] : [])].flat(),
            hurt: () => who.hurt,
            noticed: () => who.noticed,
            news: () => news.find((item) => item.id === p.news).says[id],
            again: () => turnOf(who.again, p.sits),
            busy: () => who.busy,
            mood: () => mood(g, id).open
        }[p.opening]());
    };

    const scenes = {};
    for (const [id, who] of Object.entries(people)) {
        const base = { ...inside, ...look(id), place: (g) => caption(g, id), needs: [`TAVERN_${id.toUpperCase()}`] };
        const next = (g) => buttons(g, id);
        const p = (g) => know(g, id);
        const prompted = (g) => { p(g).prompts += 1; };

        scenes[`Tavern${id}`] = {
            ...base,
            do: (g) => sit(g, id),
            texts: (g) => [...opening(g, id), ...starting(g, id)],
            choices: (g) => {
                if (p(g).opening === 'hurt' || p(g).opening === 'noticed') return [{ text: p(g).opening === 'hurt' ? 'I am sorry about before' : 'I was wrong about you', next: `Tavern${id}Sorry` }, { text: 'Walk away', next: home }];
                if (p(g).opening === 'face' && who.face.think) return thoughts(id, who.face.think, `Tavern${id}Next`);
                return next(g);
            }
        };
        scenes[`Tavern${id}Sorry`] = {
            ...base,
            do: (g) => {
                if (p(g).hurt) p(g).hurt = false;
                else { g.suspect({ [who.name]: -2 }); p(g).forgave = true; }
                return {};
            },
            texts: (g) => say(g, id, p(g).opening === 'hurt' ? who.sorry : who.wrong),
            choices: next
        };
        scenes[`Tavern${id}Next`] = { ...base, do: (g) => { prompted(g); begin(g, id); return {}; }, texts: (g) => starting(g, id), choices: next };

        // ---------- asking
        const finish = (g) => {
            const known = p(g);
            Object.assign(known, { now: known.step, waiting: false, more: false });
            known.step += 1;
            prompted(g);
            count(g, id);
        };
        scenes[`Tavern${id}Tell`] = {
            ...base,
            do: (g) => { finish(g); return { xp: XP.step }; },
            texts: (g) => say(g, id, who.steps[p(g).now].tell),
            choices: (g) => { const { think } = who.steps[p(g).now]; return think ? thoughts(id, think, `Tavern${id}Beat`) : next(g); }
        };
        scenes[`Tavern${id}More`] = {
            ...base,
            do: (g) => { p(g).more = true; prompted(g); return {}; },
            texts: (g) => say(g, id, who.steps[p(g).now].more.tell),
            choices: (g) => { const { think } = who.steps[p(g).now].more; return think ? thoughts(id, think, `Tavern${id}Beat`) : next(g); }
        };
        scenes[`Tavern${id}Beat`] = { ...base, texts: (g) => say(g, id, who.beat), choices: next };
        who.steps.forEach((step, n) => (step.options || []).forEach((option, i) => {
            scenes[`Tavern${id}Option${i}`] = {
                ...base,
                do: (g) => {
                    if (option.stay) { prompted(g); return {}; }
                    finish(g);
                    p(g).more = true;
                    return { xp: XP.step, ...value(option.do, g) };
                },
                texts: (g) => say(g, id, option.tell),
                choices: next
            };
        }));

        // ---------- the other ways to talk
        scenes[`Tavern${id}Quiet`] = {
            ...base,
            do: (g) => { p(g).quietOn = p(g).sits; prompted(g); if (who.quiet.good) p(g).liked = tonight(g); return {}; },
            texts: (g) => say(g, id, turnOf(who.quiet.lines, p(g).sits)),
            // People who like silence go on by themselves.
            ...(who.quiet.good ? { next: `Tavern${id}Tell` } : { choices: next })
        };
        scenes[`Tavern${id}Tease`] = {
            ...base,
            do: (g) => {
                p(g).teasedOn = p(g).sits;
                prompted(g);
                if (who.tease.good) p(g).liked = tonight(g);
                if (!who.tease.bad) return {};
                p(g).hurt = true;
                return { remark: { who: who.name, text: `${who.name} didn't like that. ${who.they} won't talk to you until you say sorry.` } };
            },
            texts: (g) => say(g, id, turnOf(who.tease.lines, p(g).sits)),
            ...(who.tease.bad ? { next: home } : { choices: next })
        };
        scenes[`Tavern${id}Drink`] = {
            ...base,
            do: (g) => { p(g).treated = tonight(g); prompted(g); return { gold: -DRINK, sound: 'glass' }; },
            texts: (g) => say(g, id, turnOf(who.drink, p(g).sits)),
            choices: next
        };
        scenes[`Tavern${id}Turn`] = { ...base, texts: (g) => say(g, id, turnOf(who.turn, p(g).sits)), next: home };

        // ---------- when you know something, or think that you do
        if (who.hard) scenes[`Tavern${id}Hard`] = { ...base, do: (g) => { mark(p(g), 'hard'); prompted(g); return { ...value(who.hard.do, g) }; }, texts: (g) => say(g, id, who.hard.tell), choices: () => thoughts(id, who.hard.think, `Tavern${id}Beat`) };
        for (const link of links.filter((l) => l.who === id)) {
            scenes[`Tavern${id}Link${link.id}`] = { ...base, do: (g) => { mark(p(g), link.id); prompted(g); return { xp: XP.link }; }, texts: (g) => say(g, id, link.tell), choices: next };
        }
        for (const [gone, line] of Object.entries(who.away || {})) {
            scenes[`Tavern${id}Away${gone}`] = { ...base, do: (g) => { mark(p(g), `away${gone}`); prompted(g); return {}; }, texts: (g) => say(g, id, line), choices: next };
        }
    }

    // ---------------------------------------------------------------- two of them, without you
    for (const talk of talks) {
        const both = { ...inside, needs: talk.who.map((w) => `TAVERN_${w.toUpperCase()}`) };
        const spoken = (g, lines) => lines.flatMap(([who, line]) => say(g, who, line));
        scenes[`Talk${talk.id}`] = {
            ...both,
            do: (g) => { g.folk[`talk${talk.id}`] = tonight(g) || 1; return { xp: XP.talk }; },
            texts: (g) => spoken(g, talk.lines),
            choices: () => [...talk.sides.map((s, i) => ({ text: s.text, next: `Talk${talk.id}Side${i}` })), { text: talk.outText || 'Stay out of it', next: `Talk${talk.id}Out` }]
        };
        const moodOf = (g, id, m) => { if (room(g).moods) room(g).moods[id] = m; };
        talk.sides.forEach((side, i) => {
            scenes[`Talk${talk.id}Side${i}`] = {
                ...both,
                do: (g) => {
                    for (const w of [side.likes].flat().filter(Boolean)) { know(g, w).liked = tonight(g); moodOf(g, w, 2); }
                    if (!side.hurts) return {};
                    moodOf(g, side.hurts, 1);
                    know(g, side.hurts).count = 9;                   // has had enough of you for tonight
                    know(g, side.hurts).countedOn = tonight(g);
                    return { remark: { who: people[side.hurts].name, text: `${people[side.hurts].name} has had enough of you for tonight.` } };
                },
                texts: (g) => spoken(g, side.lines),
                next: home
            };
        });
        scenes[`Talk${talk.id}Out`] = { ...both, texts: (g) => spoken(g, talk.out), next: home };
    }
    return scenes;
}
