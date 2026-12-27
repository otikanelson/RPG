/**
 * Journal.js - the book button in the top bar, and the window that it opens.
 * What can be written in it is in data/journal.js.
 *
 * Two notes can be put together: touch one, and then another. If they belong together, the player has a thought,
 * it is written down, and somebody has something new to say. If they don't, nothing happens.
 */
import gameLogic from '../core/GameLogic.js';
import gameAudio from '../systems/GameAudio.js';
import tutorial from './Tutorial.js';
import { NOTES, SECTIONS, FIRST_PAGE, LINKS, TRUST, NOT_YET } from '../data/journal.js';

const $ = (selector) => document.querySelector(selector);
const FIRST_TRY = 'Erasmus says that you put a finger on one of them, and then on another one, and you look at them for a while. I have got two fingers.';

class Journal {
    /** openPopup comes from core/GameSettings.js, so that only one window is ever open. */
    init(openPopup) {
        this.openPopup = openPopup;
        this.picked = null;
        this.misses = 0;
        this.button = $('.nav-journal');
        this.button.addEventListener('click', () => this.open());
        document.addEventListener('open-journal', () => this.open());
        document.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 'j' && !e.ctrlKey && !e.metaKey && !e.altKey) this.open();
        });
        const pages = $('#journalPages');
        pages.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset.note) this.touch(e.target.dataset.note); });
        pages.addEventListener('click', (e) => {
            const note = e.target.closest('[data-note]');
            if (!note) return;
            e.stopPropagation();         // the page is about to be drawn again, and a click outside a window closes it
            this.touch(note.dataset.note);
        });
        gameLogic.onChange(() => this.refresh());
        this.refresh();
    }

    /** The button is only there once you own the journal. A dot means that something in it is new. */
    refresh() {
        const { list, seen } = gameLogic.notes;
        this.button.hidden = !gameLogic.has('journal');
        this.button.classList.toggle('has-news', list.length > seen);
    }

    open() {
        if (!gameLogic.has('journal') || $('#popup5').classList.contains('open-popup')) return;
        for (const [id, note] of Object.entries(NOTES)) if (note.known?.(gameLogic)) gameLogic.addNote(id);
        this.picked = null;
        this.seen = gameLogic.notes.seen;
        this.think(LINKS.length && gameLogic.notes.list.length > 1 && !gameLogic.notes.linked.length ? FIRST_TRY : '');
        this.render();
        gameLogic.readNotes();
        gameAudio.play('page');
        this.openPopup('popup5');
        $('#journalPages').scrollTop = 0;
        if (LINKS.length && gameLogic.notes.list.length >= 4) tutorial.show('pair');
    }

    // ---------- putting two notes together
    touch(id) {
        if (this.picked === id) this.picked = null;
        else if (!this.picked) { this.picked = id; this.think(''); }
        else {
            this.tryPair(this.picked, id);
            this.picked = null;
        }
        this.render();
    }

    tryPair(a, b) {
        const fits = (want, have) => [want].flat().includes(have);
        const link = LINKS.find(({ notes: [x, y] }) => (fits(x, a) && fits(y, b)) || (fits(x, b) && fits(y, a)));
        if (!link) { this.think(NOT_YET[this.misses++ % NOT_YET.length]); return; }
        if (gameLogic.linkNotes(link.id)) gameAudio.play('pen');
        this.think(link.thought);
    }

    think(text) {
        const box = $('#journalThought');
        box.textContent = text;
        box.hidden = !text;
    }

    render() {
        const { list, linked } = gameLogic.notes;
        const can = LINKS.length > 0;
        const note = (id) => {
            const fresh = this.seen && list.indexOf(id) >= this.seen;
            const picked = this.picked === id;
            const words = can ? `<span role="button" tabindex="0" class="journal-note${picked ? ' picked' : ''}" data-note="${id}" aria-pressed="${picked}">${NOTES[id].text}</span>` : NOTES[id].text;
            return `<li${fresh ? ' class="new"' : ''}>${words}</li>`;
        };
        const pages = Object.entries(SECTIONS).map(([key, title]) => {
            const notes = list.filter((id) => NOTES[id]?.in === key);
            return notes.length ? `<h3>${title}</h3><ul>${notes.map(note).join('')}</ul>` : '';
        });
        const thoughts = LINKS.filter((l) => linked.includes(l.id));
        if (thoughts.length) pages.push(`<h3>Put together</h3><ul>${thoughts.map((l) => `<li class="journal-link">${l.thought}</li>`).join('')}</ul>`);
        const people = Object.entries(gameLogic.suspicion);
        if (people.length) pages.push(`<h3>What I make of them</h3><ul>${people.map(([name, n]) => `<li class="journal-trust"><strong>${name}</strong><span class="trust-marks" aria-hidden="true">${'●'.repeat(n)}${'○'.repeat(4 - n)}</span>${TRUST[n]}</li>`).join('')}</ul>`);
        $('#journalPages').innerHTML = `<p class="journal-first">${FIRST_PAGE}</p>${pages.join('')}`;
    }
}

export default new Journal();
