/**
 * Rewind.js - go back to a conversation that you have already had, with everything as it was then. For testing.
 *
 * The button is always there in tavern-test.html. In the real game it is off: turn it on in Settings.
 * Press B to go back one conversation, or open the list and choose one.
 * In tavern-test.html the same window can also jump straight to any person, step, mood or talk, and to the end of Part 1.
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
        const [{ PEOPLE }, { TALKS }, { know, room }] = await Promise.all([
            import('../data/story/tavern/people/index.js'), import('../data/story/tavern/talks.js'), import('../systems/Talking.js')
        ]);
        const pick = (label, options) => {
            const select = el('select', {}, options.map(([value, text]) => el('option', { value, textContent: text })));
            return { select, label: el('label', {}, [label, select]) };
        };
        const button = (text, run) => { const b = el('button', { type: 'button', textContent: text }); b.addEventListener('click', run); return b; };
        const start = (scene) => { this.closePopups(); this.controller.goTo(scene); };
        const everybodyIn = () => {
            const now = room(gameLogic);
            if (now.level !== 'full') { notify('Fill the room first', 'error'); return false; }
            return true;
        };

        const who = pick('Who', Object.entries(PEOPLE).map(([id, p]) => [id, p.name]));
        const step = pick('Step', [['met', 'First meeting'], ...[1, 2, 3, 4, 5].map((n) => [n - 1, `Step ${n}`]), [5, 'After all five']]);
        const mood = pick('Mood', []);
        const fillMoods = () => mood.select.replaceChildren(...PEOPLE[who.select.value].moods.map((m, i) => el('option', { value: i, textContent: m.hint })));
        who.select.addEventListener('change', fillMoods);
        fillMoods();
        const talk = pick('Two people', TALKS.map((t) => [t.id, `${t.who.map((w) => PEOPLE[w].name).join(' and ')}: ${t.about}`]));

        const tobin = pick('The end of Part 1', [['home', 'Tobin is home'], ['dead', 'Tobin died']]);
        const list = pick('and', [['no', 'without the list from the chapel'], ['yes', 'with the list from the chapel']]);

        $('#rewindTests').replaceChildren(
            el('h3', { textContent: 'Jump to a conversation' }),
            el('div', { className: 'rewind-line' }, [who.label, step.label, mood.label, button('Go', () => {
                const id = who.select.value;
                if (id !== 'Erasmus' && !everybodyIn()) return;
                const first = step.select.value === 'met';
                gameLogic.folk[id] = { ...know(gameLogic, id), step: first ? 0 : Number(step.select.value), met: !first, hurt: false, begun: null, count: 0, countedOn: 0, treated: 0, asked: [], heard: first ? [] : ['spoon', 'shoesLeft', 'shoesRight', 'shoesBoth', 'cradle', 'slept', 'supper', 'tobin', 'bazaar', 'troll', 'hounds', 'slime', 'alley', 'rudeEliza', 'rudeRagnor', 'dying'] };
                delete gameLogic.suspicion[PEOPLE[id].name];
                room(gameLogic).moods[id] = Number(mood.select.value);
                start(`Tavern${id}`);
            })]),
            el('div', { className: 'rewind-line' }, [talk.label, button('Listen', () => start(`Talk${talk.select.value}`))]),
            el('div', { className: 'rewind-line' }, ['The room', ...[['empty', 'Empty'], ['few', 'A few'], ['full', 'Everybody']].map(([level, text]) => button(text, () => {
                gameLogic.setFlags({ testRoom: level });
                start('TavernEnter');
            }))]),
            el('div', { className: 'rewind-line' }, [tobin.label, list.label, button('Go', () => {
                const home = tobin.select.value === 'home';
                const torn = list.select.value === 'yes';
                gameLogic.setFlags({ tobin: home ? 'saved' : 'left', tobinDead: !home, avatars: torn, hasList: torn, wardenSlain: true, imdall: undefined, nineNames: undefined });
                gameLogic.addItem('arcane_shard');
                start('ImdallReturns');
            })])
        );
        $('#rewindTests').hidden = false;
    }
}

export default new Rewind();
