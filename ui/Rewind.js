/**
 * Rewind.js - go back to a conversation that you have already had, with everything as it was then. For testing.
 *
 * The button is always there in tavern-test.html. In the real game it is off: turn it on in Settings.
 * Press B to go back one conversation, or open the list and choose one.
 * In tavern-test.html the same window can also jump straight to any evening, person, step, talk or game, and to the end of Part 1.
 */
import gameLogic from '../core/GameLogic.js';
import { TESTING } from '../core/Switches.js';
import { notify } from './Effects.js';

const KEY = 'sota_rewind_button';
const $ = (selector) => document.querySelector(selector);
const el = (tag, props = {}, children = []) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
/** The words without the marks for color and highlights. */
const plain = (text) => String(text || '').replace(/<<|>>|\[\[|\]\]|\(\(|\)\)/g, '').replace(/\s+/g, ' ').trim();
const short = (text, n) => (text.length > n ? `${text.slice(0, n).replace(/\s\S*$/, '')}...` : text);

class Rewind {
    init({ controller, openPopup, closePopups }) {
        this.controller = controller;
        this.openPopup = openPopup;
        this.closePopups = closePopups;
        this.button = $('.nav-rewind');
        this.on = TESTING || localStorage.getItem(KEY) === 'on';
        this.button.addEventListener('click', () => this.open());
        document.addEventListener('keydown', (e) => {
            if (!this.on || e.key.toLowerCase() !== 'b' || e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input, select')) return;
            if (!$('.popup.open-popup')) this.back();
        });
        this.addSwitch();
        this.show();
        if (TESTING) this.addTests();
    }

    show() { this.button.hidden = !this.on; }

    /** The little switch in the Settings window. */
    addSwitch() {
        const box = el('input', { type: 'checkbox', checked: this.on, disabled: TESTING });
        box.addEventListener('change', () => {
            this.on = box.checked;
            try { localStorage.setItem(KEY, this.on ? 'on' : 'off'); } catch { /* not saved */ }
            this.show();
        });
        $('#popup1 .functions').append(el('label', { className: 'rewind-switch' }, [box, ' Rewind button (for testing)']));
    }

    /** One conversation back. */
    back() {
        const { past } = this.controller;
        if (past.length < 2) { notify('There is nothing before this', 'error'); return; }
        this.go(past.length - 2);
    }

    go(index) {
        this.closePopups();
        if (this.controller.rewind(index)) notify('Back to an earlier moment');
    }

    // ---------- the window
    open() {
        const { past } = this.controller;
        const rows = past.map((moment, i) => {
            const row = el('button', { type: 'button', className: 'rewind-row' }, [
                el('strong', { textContent: i === past.length - 1 ? 'Now' : `${past.length - 1 - i} back` }),
                el('span', { textContent: short(plain(moment.words) || moment.scene, 110) }),
                el('em', { textContent: moment.picked ? `You chose: ${moment.picked}` : moment.scene })
            ]);
            row.addEventListener('click', () => this.go(i));
            return row;
        }).reverse();
        $('#rewindList').replaceChildren(...(rows.length ? rows : ['Nothing has happened yet.']));
        this.openPopup('popup6');
        $('#rewindList').scrollTop = 0;
    }

    // ---------- only in tavern-test.html
    async addTests() {
        const [{ PEOPLE }, { TALKS }, { know }, { ACTS }, { GROUPS }, { change, tonight }, test, { ROOMS }] = await Promise.all([
            import('../data/story/tavern/people/index.js'), import('../data/story/tavern/talks.js'), import('../systems/Talking.js'), import('../data/story/tavern/acts/index.js'),
            import('../data/story/tavern/crowd.js'), import('../systems/House.js'), import('../core/TestStart.js'), import('../data/story/tavern/rooms.js')
        ]);
        const g = gameLogic;
        const pick = (label, options) => {
            const select = el('select', {}, options.map(([value, text]) => el('option', { value, textContent: text })));
            return { select, label: el('label', {}, [label, select]) };
        };
        const button = (text, run) => { const b = el('button', { type: 'button', textContent: text }); b.addEventListener('click', run); return b; };
        const line = (...parts) => el('div', { className: 'rewind-line' }, parts);
        const start = (scene) => { this.closePopups(); this.controller.goTo(scene); };
        const BURNT = { early: 0, supper: 4, late: 8, last: 12 };
        /** Everybody is here, and only this act is certain to happen. */
        const stage = (act, extra = {}) => {
            const time = act.parts[0];
            test.eveningWithEverybody(act.room, BURNT[time]);
            for (const w of act.who) if (!tonight(g).who.includes(w)) change(g, { who: [...tonight(g).who, w] });
            const who = [...act.who, ...(act.more || []).slice(0, (act.most || 0) - act.who.length)];
            change(g, { act: act.id, plan: { part: time, n: tonight(g).n, list: [{ act: act.id, who, room: act.room, spot: act.spot }] }, told: time, ...extra });
        };

        // ---------- somebody's own story
        const who = pick('Who', Object.entries(PEOPLE).map(([id, p]) => [id, p.name]));
        const step = pick('Step', [1, 2, 3, 4, 5].map((n) => [n - 1, `Step ${n}`]));
        const ask = button('Go', () => {
            const id = who.select.value, n = Number(step.select.value);
            const wanted = PEOPLE[id].steps[n].at;
            const act = ACTS.find((a) => a.near?.[id] && (!wanted || wanted.includes(a.id)));
            stage(act);
            g.folk[id] = { ...know(g, id), step: n, met: true, hurt: false, begun: null, count: 0, countedOn: 0, treated: 0, asked: [], heard: NEWS_IDS };
            delete g.suspicion[PEOPLE[id].name];
            start(`Tavern${id}`);
        });
        const { NEWS } = await import('../data/story/tavern/news.js');
        const NEWS_IDS = NEWS.map((n) => n.id);

        // ---------- what somebody is doing
        const acts = pick('Doing', ACTS.map((a) => [a.id, `${ROOMS[a.room].name}: ${a.name || a.who.map((w) => (PEOPLE[w] || { name: w }).name).join(' and ')}, ${typeof a.doing === 'function' ? a.id : a.doing.toLowerCase()}`]));
        const night = pick('time', []);
        const fillNights = () => night.select.replaceChildren(...ACTS.find((a) => a.id === acts.select.value).nights.map((_, i) => el('option', { value: i, textContent: ['1st', '2nd', '3rd'][i] || `${i + 1}th` })));
        acts.select.addEventListener('change', fillNights);
        fillNights();
        const watch = button('Go', () => {
            const act = ACTS.find((a) => a.id === acts.select.value);
            stage(act);
            for (const w of act.who) if (PEOPLE[w] && Number(night.select.value)) know(g, w).met = true;
            g.folk[`act:${act.id}`] = { seen: Number(night.select.value), on: -1, did: [] };
            start(`Act_${act.id}`);
        });

        const talk = pick('Two people', TALKS.map((t) => [t.id, `${t.who.map((w) => PEOPLE[w].name).join(' and ')}: ${t.about}`]));
        const group = pick('Everybody', GROUPS.map((x) => [x.id, { Bishop: 'The Bishop', Pig: 'Can a pig have an uncle?', First: 'What will you do first?', Weather: 'The worst weather', Work: 'What is your work?', Slate: 'The top row of the slate' }[x.id]]));
        const tobin = pick('The end of Part 1', [['home', 'Tobin is home'], ['dead', 'Tobin died']]);
        const list = pick('and', [['no', 'without the list from the chapel'], ['yes', 'with the list from the chapel']]);
        const friends = () => { for (const [id, p] of Object.entries(PEOPLE)) Object.assign(know(g, id), { met: true, step: p.steps.length }); g.setFlags({ corin: 'awake', cradle: true, spoonBack: true, nanPlate: true, hobbPie: true, maudWeight: true, pellFirst: true, pellShoes: 'left', wrenButton: 'shelf', emmerichOrder: 'supper', noticedDunstan: true }); };
        const ending = (scene) => {
            const home = tobin.select.value === 'home', torn = list.select.value === 'yes';
            g.setFlags({ tavernSeen: true, tobin: home ? 'saved' : 'left', tobinDead: !home, avatars: torn, hasList: torn, wardenSlain: true, imdall: undefined, nineNames: undefined });
            if (scene === 'ImdallReturns') g.addItem('arcane_shard');
            start(scene);
        };
        const candle = (burnt) => () => {
            if (['nobody', 'morning', 'goodbye'].includes(tonight(g).level)) { notify('There is no candle now', 'error'); return; }
            change(g, { burnt, plan: null });
            start('TavernHub');
        };

        $('#rewindTests').replaceChildren(
            el('h3', { textContent: 'Jump to' }),
            line('An evening', button('The very first visit', () => { this.closePopups(); test.startTavernTest(this.controller); }), button('The next one', () => { g.setFlags({ tavern: undefined, tavernSeen: true }); start('TavernEnter'); }), button('Later, when Tobin is home', () => { test.laterInPartOne(); start('TavernEnter'); })),
            line(who.label, step.label, ask),
            line(acts.label, night.label, watch),
            line(talk.label, button('Listen', () => { test.eveningWithEverybody(TALKS.find((t) => t.id === talk.select.value).room, 4); start(`Talk${talk.select.value}`); })),
            line(group.label, button('Listen', () => { test.eveningWithEverybody('big', 4); start(`Group${group.select.value}`); })),
            line('Come in', button('Ragnor or Eliza', () => { test.eveningWithEverybody(); change(g, { offer: 'both' }); start('VisitorAsks'); }), button('Corin', () => { test.eveningWithEverybody('big', 4); change(g, { merry: 95 }); start('CorinArrives'); })),
            line('Candle', ...[['early', 0], ['supper', 4], ['late', 8], ['last', 12]].map(([name, burnt]) => button(name, candle(burnt)))),
            line('The house', button('gloomy', () => { change(g, { merry: 5 }); start('TavernHub'); }), button('roaring', () => { change(g, { merry: 95 }); start('TavernHub'); }), 'Your gold', button('+50', () => { g.modifyGold(50); }), button('none', () => { g.modifyGold(-9999); })),
            line('Side quests', button('The Right Time', () => { test.beforeRightTime(); start('RightTimeStart'); }), button('The Troll', () => { test.beforeTroll(); start('SquareRevisit'); }), button('The shoe in the lane', () => { test.beforeShoe(); start('LeavingShop'); }), button('The child', () => { test.beforeShoe(true); start('BazaarWalk'); })),
            line('The Bishop', button('The oar', () => { test.beforeBishop(); start('TavernFire'); }), button('The fish steps', () => { test.beforeBishop(); start('SquareRevisit'); }), button('Both notes together', () => { test.beforeBishop(true); start('FishSteps'); }), button('She comes', () => { test.beforeBishop(true); g.setFlags({ bishop: 'told' }); start('BishopNight'); }), button('Nobody says anything', () => { test.beforeBishop(true); g.setFlags({ bishop: 'silent' }); start('BishopTold'); })),
            line(tobin.label, list.label, button('Imdall', () => ending('ImdallReturns')), button('The last drink, with friends', () => { friends(); ending('LastDrink'); }), button('as you are now', () => ending('LastDrink')))
        );
        $('#rewindTests').hidden = false;
    }
}

export default new Rewind();
