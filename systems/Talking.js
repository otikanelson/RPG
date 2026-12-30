/**
 * Talking.js - how people talk. It turns what is written in data/story/tavern/people and talks.js into scenes.
 * There are no words of the story in this file.
 *
 * How it works for the player:
 *   - Nobody sits there and waits. You do something with somebody (an act, systems/House.js), and while your hands are
 *     busy, they begin.
 *   - You get to know somebody in five steps, and they remember which step you are on. Some steps only come at the right
 *     moment (at: ['step'] = only in that act), and there is only one serious one (serious: true) in an evening.
 *   - One evening is one step, or two when they are in a good mood. Then you come back another night.
 *   - Asking, saying nothing, teasing and a drink work differently on different people.
 *   - When you have asked enough, you can ask somebody else in the house, and then the two of them go on without you.
 *
 * What is remembered about each person is in g.folk[id].
 */
import { tonight, change, burn, cheer, isHere, turnOf } from './House.js';
import { canPay, pay, priceOf } from '../data/story/tavern/money.js';

export const STEPS = 5;
const DRINK = 2;                 // gold
const XP = { step: 3, talk: 3, link: 10 };
const MOST = 6;                  // choices that fit on the screen

const value = (v, g) => (typeof v === 'function' ? v(g) : v);
const list = (v, g) => [value(v, g)].flat().filter(Boolean);

/** What you know of somebody. */
export function know(g, id) {
    return (g.folk[id] ||= { step: 0, met: false, sits: 0, told: [], heard: [], asked: [] });
}

let book = { people: {}, talks: [], news: [], links: [] };
const trust = (g, id) => g.suspicion[book.people[id].name] || 0;

// ---------------------------------------------------------------- how much they want to talk
/** Steps that this person has in them tonight. */
function patience(g, id) {
    const p = know(g, id), { n, moods } = tonight(g);
    return Math.min(2, 1 + (moods[id] === 2) + (p.liked === n)) + (p.treated === n);
}
const doneTonight = (g, id) => (know(g, id).countedOn === tonight(g).n ? know(g, id).count : 0);
/** Is this the right moment for their next step? */
function willing(g, id, act = tonight(g).act) {
    const step = book.people[id].steps[know(g, id).step], { serious } = tonight(g);
    return Boolean(step) && doneTonight(g, id) < patience(g, id) && (!step.at || step.at.includes(act)) && (!step.serious || !serious || serious === id);
}
const freshNews = (g, id) => book.news.find((item) => value(item.says[id], g) && !know(g, id).heard.includes(item.id) && item.when(g));
const harder = (g, id) => {
    const p = know(g, id), who = book.people[id];
    const link = book.links.find((l) => l.who === id && g.linked(l.id) && !p.asked.includes(l.id));
    if (link) return [{ text: link.ask, next: `Tavern${id}Link${link.id}` }];
    if (who.hard && trust(g, id) >= 2 && !p.asked.includes('hard')) return [{ text: who.hard.ask, next: `Tavern${id}Hard` }];
    return [];
};
/** Why you would go and talk to somebody now: 'hurt', 'noticed', 'news', 'step', 'question', or null when there is nothing. */
export function somethingToSay(g, id, act) {
    if (know(g, id).hurt) return 'hurt';
    if (trust(g, id) >= 4) return 'noticed';
    if (freshNews(g, id)) return 'news';
    if (willing(g, id, act)) return 'step';
    return harder(g, id).length ? 'question' : null;
}

/** Build every scene for these people. `home` is where you go when it is over. */
export function talkingScenes({ people, talks, news, links, acts, rooms, inside, home }) {
    book = { people, talks, news, links };
    const here = (g, id) => isHere(g, id);
    const n = (g) => tonight(g).n;

    // ---------------------------------------------------------------- pictures and lines
    const roomArt = (g) => (rooms[tonight(g).room] || rooms.big).art;
    /** Their face: 'normal', 'laugh', 'cross' or 'soft'. Which picture that is stands in the person's file (faces). */
    const face = (g, id, how = 'normal') => (id === 'Erasmus'
        ? { show: { normal: 'Erasmus', laugh: 'ErasmusSmile', cross: 'ErasmusAgitated', soft: 'ErasmusWarning' }[how] }
        : { art: roomArt(g), cast: [`${id.toLowerCase()}-${people[id].faces[how]}`] });
    const caption = (id) => ({ name: people[id].name, about: people[id].about });
    /** A line can be plain words, or { content, note, face: 'laugh', show, sound... } */
    const say = (g, id, what, how) => list(what, g).map((line) => {
        const l = typeof line === 'string' ? { content: line } : line;
        return { ...(l.show || l.art ? {} : face(g, id, l.face || how)), place: caption(id), ...l };
    });

    // ---------------------------------------------------------------- somebody else in the house
    const partners = (g, id) => talks.filter((t) => t.who.includes(id) && !g.folk[`talk${t.id}`])
        .map((t) => ({ talk: t, other: t.who.find((w) => w !== id) }))
        .filter(({ other }) => here(g, other) && know(g, other).met && !know(g, other).hurt);
    const missing = (g, id) => Object.keys(people[id].away || {}).filter((w) => !here(g, w) && know(g, w).met && !know(g, id).asked.includes(`away${w}`));

    // ---------------------------------------------------------------- the buttons
    const drink = (g, id) => (know(g, id).treated !== n(g) && canPay(g, DRINK)
        ? [{ text: people[id].drinkText || `Buy ${people[id].them} a drink`, hint: priceOf(g, DRINK), next: `Tavern${id}Drink` }] : []);
    const leave = (g, id) => ({ text: people[id].leaveText || `Leave ${people[id].them} to it`, next: willing(g, id) || know(g, id).step >= STEPS ? home : `Tavern${id}Turn` });

    /** They have started on something, and they are waiting for you. */
    const asking = (g, id) => {
        const p = know(g, id), step = people[id].steps[p.step];
        if (step.options) {
            const options = step.options.map((o, i) => ({ text: o.text, next: `Tavern${id}Option${i}`, when: o.when })).filter((o) => !o.when || o.when(g));
            return [...options, ...harder(g, id), { text: 'I need to think about it', next: home }].slice(0, MOST);
        }
        return [
            { text: value(step.ask, g), next: `Tavern${id}Tell` },
            ...(p.quietOn === p.sits ? [] : [{ text: 'Say nothing', next: `Tavern${id}Quiet` }]),
            ...(p.teasedOn === p.sits ? [] : [{ text: `Tease ${people[id].them}`, next: `Tavern${id}Tease` }]),
            ...drink(g, id), ...harder(g, id)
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
            ...harder(g, id),
            ...(gone ? [{ text: `Where is ${people[gone].name} tonight?`, next: `Tavern${id}Away${gone}` }] : []),
            ...list(people[id].questions, g),
            ...(p.step < STEPS && !willing(g, id) ? drink(g, id) : [])
        ].slice(0, MOST - 1).concat(leave(g, id));
    };
    const buttons = (g, id) => (know(g, id).waiting ? asking(g, id) : after(g, id));
    /** Something to think. It raises what you think of them, or it doesn't. The player decides. */
    const thoughts = (id, think, next) => think.map((t) => ({ text: t.text, thought: true, next, do: t.suspect ? { suspect: { [people[id].name]: t.suspect } } : undefined }));

    const count = (g, id) => {
        const p = know(g, id);
        p.count = doneTonight(g, id) + 1;
        p.countedOn = n(g);
    };
    const tick = (p, what) => { if (!p.asked.includes(what)) p.asked.push(what); };

    // ---------------------------------------------------------------- beginning
    /** Decide how it begins, before the scene is shown. */
    function sit(g, id) {
        const p = know(g, id);
        Object.assign(p, { met: true, sits: p.sits + 1, prompts: 0, waiting: false, more: true, now: null, news: null });
        p.opening = somethingToSay(g, id);
        if (p.opening === 'news') { p.news = freshNews(g, id).id; p.heard.push(p.news); }
        if (['news', 'step'].includes(p.opening) && willing(g, id)) begin(g, id);
        burn(g);
        return {};
    }
    /** They start on the next thing. */
    function begin(g, id) {
        const p = know(g, id);
        p.waiting = true;
        p.again = p.begun === p.step;       // you went away before they had told you: they don't start from the beginning
        p.begun = p.step;
        if (people[id].steps[p.step].serious) change(g, { serious: id });
    }
    const starting = (g, id) => {
        const p = know(g, id);
        if (!p.waiting) return [];
        const step = people[id].steps[p.step], start = list(step.start, g);
        const how = step.serious ? 'soft' : 'normal';
        return say(g, id, p.again ? start.slice(-1) : start, how);
    };
    /** What you do with your hands while they begin. It is written in the act: near: { Pell: { text, tell } } */
    const doing = (g, id) => {
        const act = acts.find((a) => a.id === tonight(g).act), near = value(act?.near?.[id], g);
        if (!near?.tell) return [];
        const options = list(near.tell, g);
        return [turnOf(options, know(g, id).sits - 1)].flat().map((l) => ({ art: act.art || roomArt(g), cast: value(act.cast, g) || [], place: caption(id), ...(typeof l === 'string' ? { content: l } : l) }));
    };
    const opening = (g, id) => {
        const p = know(g, id), who = people[id];
        if (p.opening === 'hurt') return say(g, id, who.hurt, 'cross');
        if (p.opening === 'noticed') return say(g, id, who.noticed, 'cross');
        const begins = doing(g, id);
        if (p.opening === 'news') return [...begins, ...say(g, id, news.find((item) => item.id === p.news).says[id], 'laugh')];
        return p.opening === 'step' ? begins : [...begins, ...say(g, id, turnOf(value(who.again, g), p.sits))];
    };

    const scenes = {};
    for (const [id, who] of Object.entries(people)) {
        if (!who.steps) continue;
        const next = (g) => buttons(g, id);
        const p = (g) => know(g, id);
        const prompted = (g) => { p(g).prompts += 1; };

        scenes[`Tavern${id}`] = {
            ...inside,
            do: (g) => sit(g, id),
            texts: (g) => [...opening(g, id), ...starting(g, id)],
            card: (g) => (p(g).waiting && !who.steps[p(g).step].options ? 'talk' : null),
            choices: (g) => (['hurt', 'noticed'].includes(p(g).opening)
                ? [{ text: p(g).opening === 'hurt' ? 'I am sorry about before' : 'I was wrong about you', next: `Tavern${id}Sorry` }, { text: 'Walk away', next: home }]
                : next(g))
        };
        scenes[`Tavern${id}Sorry`] = {
            ...inside,
            do: (g) => {
                if (p(g).hurt) p(g).hurt = false;
                else { g.suspect({ [who.name]: -2 }); p(g).forgave = true; }
                return {};
            },
            texts: (g) => say(g, id, p(g).opening === 'hurt' ? who.sorry : who.wrong, 'soft'),
            choices: (g) => (willing(g, id) ? [{ text: 'Stay a little longer', next: `Tavern${id}Next` }, { text: 'Leave it at that', next: home }] : next(g))
        };
        scenes[`Tavern${id}Next`] = { ...inside, do: (g) => { prompted(g); begin(g, id); return {}; }, texts: (g) => starting(g, id), choices: next };

        // ---------- asking
        const finish = (g) => {
            const known = p(g), { serious } = who.steps[known.step];
            Object.assign(known, { now: known.step, waiting: false, more: false });
            known.step += 1;
            prompted(g);
            count(g, id);
            cheer(g, serious ? -5 : 2);
        };
        const how = (g) => (who.steps[p(g).now].serious ? 'soft' : 'normal');
        scenes[`Tavern${id}Tell`] = {
            ...inside,
            do: (g) => { finish(g); return { xp: XP.step }; },
            texts: (g) => say(g, id, who.steps[p(g).now].tell, how(g)),
            choices: (g) => { const { think } = who.steps[p(g).now]; return think ? thoughts(id, think, `Tavern${id}Beat`) : next(g); }
        };
        scenes[`Tavern${id}More`] = {
            ...inside,
            do: (g) => { p(g).more = true; prompted(g); return {}; },
            texts: (g) => say(g, id, who.steps[p(g).now].more.tell, how(g)),
            choices: (g) => { const { think } = who.steps[p(g).now].more; return think ? thoughts(id, think, `Tavern${id}Beat`) : next(g); }
        };
        scenes[`Tavern${id}Beat`] = { ...inside, texts: (g) => say(g, id, who.beat), choices: next };
        const most = Math.max(...who.steps.map((s) => s.options?.length || 0));
        for (let i = 0; i < most; i++) {
            const option = (g) => who.steps[4].options[i];
            scenes[`Tavern${id}Option${i}`] = {
                ...inside,
                do: (g) => {
                    if (option(g).stay) { prompted(g); return {}; }
                    finish(g);
                    p(g).more = true;
                    return { xp: XP.step, ...value(option(g).do, g) };
                },
                texts: (g) => say(g, id, option(g).tell, option(g).stay ? 'normal' : 'soft'),
                choices: next
            };
        }

        // ---------- the other ways to talk
        scenes[`Tavern${id}Quiet`] = {
            ...inside,
            do: (g) => { p(g).quietOn = p(g).sits; prompted(g); if (who.quiet.good) p(g).liked = n(g); return {}; },
            texts: (g) => say(g, id, turnOf(who.quiet.lines, p(g).sits), who.quiet.good ? 'soft' : 'normal'),
            // People who like silence go on by themselves.
            ...(who.quiet.good ? { next: `Tavern${id}Tell` } : { choices: next })
        };
        scenes[`Tavern${id}Tease`] = {
            ...inside,
            do: (g) => {
                p(g).teasedOn = p(g).sits;
                prompted(g);
                cheer(g, who.tease.bad ? -6 : 3);
                if (who.tease.good) p(g).liked = n(g);
                if (!who.tease.bad) return {};
                p(g).hurt = true;
                return { remark: { who: who.name, text: `${who.name} didn't like that. ${who.they} won't talk to you until you say sorry.` } };
            },
            texts: (g) => say(g, id, turnOf(who.tease.lines, p(g).sits), who.tease.good ? 'laugh' : who.tease.bad ? 'cross' : 'normal'),
            ...(who.tease.bad ? { next: home } : { choices: next })
        };
        scenes[`Tavern${id}Drink`] = {
            ...inside,
            do: (g) => { p(g).treated = n(g); prompted(g); cheer(g, 4); return { ...pay(g, DRINK), sound: 'glass' }; },
            texts: (g) => say(g, id, turnOf(who.drink, p(g).sits), 'laugh'),
            choices: next
        };
        scenes[`Tavern${id}Turn`] = { ...inside, texts: (g) => say(g, id, turnOf(who.turn, p(g).sits)), next: home };

        // ---------- when you know something, or think that you do
        if (who.hard) scenes[`Tavern${id}Hard`] = { ...inside, do: (g) => { tick(p(g), 'hard'); prompted(g); return { ...value(who.hard.do, g) }; }, texts: (g) => say(g, id, who.hard.tell, 'soft'), choices: () => thoughts(id, who.hard.think, `Tavern${id}Beat`) };
        for (const link of links.filter((l) => l.who === id)) {
            scenes[`Tavern${id}Link${link.id}`] = { ...inside, do: (g) => { tick(p(g), link.id); prompted(g); return { xp: XP.link }; }, texts: (g) => say(g, id, link.tell, 'soft'), choices: next };
        }
        for (const [gone, line] of Object.entries(who.away || {})) {
            scenes[`Tavern${id}Away${gone}`] = { ...inside, do: (g) => { tick(p(g), `away${gone}`); prompted(g); return {}; }, texts: (g) => say(g, id, line), choices: next };
        }
    }

    // ---------------------------------------------------------------- two of them, without you
    for (const talk of talks) {
        const both = { name: talk.who.map((w) => people[w].name).join(' and '), about: `About ${talk.about}` };
        /** Both of them are in the picture, and the one who is talking is in the light. */
        const heads = (g, speaker) => ({ art: roomArt(g), cast: talk.who.map((w) => (w === 'Erasmus' ? 'erasmus-book' : `${w.toLowerCase()}-${people[w].faces.normal}`)), lit: talk.who.indexOf(speaker) });
        const spoken = (g, all) => all.flatMap(([who, line]) => say(g, who, line).map((l) => ({ ...(l.show && l.show !== 'Erasmus' ? { show: l.show } : { ...heads(g, who), show: undefined }), place: both, content: l.content, ...(l.note ? { note: l.note } : {}), ...(l.sound ? { sound: l.sound } : {}) })));
        /** What is going on around them: nobody is in the light. */
        const around = (g, content, sound) => ({ ...heads(g, null), lit: undefined, place: both, content, ...(sound ? { sound } : {}) });
        scenes[`Talk${talk.id}`] = {
            ...inside,
            do: (g) => { g.folk[`talk${talk.id}`] = n(g) || 1; talk.who.forEach((w) => { know(g, w).met = true; }); burn(g); cheer(g, 3); return { xp: XP.talk }; },
            texts: (g) => [around(g, talk.open, talk.sound), ...spoken(g, talk.lines), around(g, talk.close)],
            choices: () => [...talk.sides.map((s, i) => ({ text: s.text, next: `Talk${talk.id}Side${i}` })), { text: talk.outText || 'Stay out of it', next: `Talk${talk.id}Out` }]
        };
        talk.sides.forEach((side, i) => {
            scenes[`Talk${talk.id}Side${i}`] = {
                ...inside,
                do: (g) => {
                    for (const w of [side.likes].flat().filter(Boolean)) know(g, w).liked = n(g);
                    cheer(g, side.hurts ? -3 : 4);
                    if (!side.hurts) return value(side.do, g);
                    know(g, side.hurts).count = 9;                   // has had enough of you for tonight
                    know(g, side.hurts).countedOn = n(g);
                    return { ...value(side.do, g), remark: { who: people[side.hurts].name, text: `${people[side.hurts].name} has had enough of you for tonight.` } };
                },
                texts: (g) => spoken(g, side.lines),
                next: home
            };
        });
        scenes[`Talk${talk.id}Out`] = { ...inside, texts: (g) => spoken(g, talk.out), next: home };
    }
    return scenes;
}
