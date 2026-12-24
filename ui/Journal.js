/**
 * Journal.js - the book button in the top bar, and the window that it opens.
 * What can be written in it is in data/journal.js.
 */
import gameLogic from '../core/GameLogic.js';
import gameAudio from '../systems/GameAudio.js';
import { NOTES, SECTIONS, FIRST_PAGE } from '../data/journal.js';

const $ = (selector) => document.querySelector(selector);

class Journal {
    /** openPopup comes from core/GameSettings.js, so that only one window is ever open. */
    init(openPopup) {
        this.openPopup = openPopup;
        this.button = $('.nav-journal');
        this.button.addEventListener('click', () => this.open());
        document.addEventListener('open-journal', () => this.open());
        document.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 'j' && !e.ctrlKey && !e.metaKey && !e.altKey) this.open();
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
        this.render();
        gameLogic.readNotes();
        gameAudio.play('page');
        this.openPopup('popup5');
        $('#journalPages').scrollTop = 0;
    }

    render() {
        const { list, seen } = gameLogic.notes;
        const pages = Object.entries(SECTIONS).map(([key, title]) => {
            const notes = list.filter((id) => NOTES[id]?.in === key);
            if (!notes.length) return '';
            return `<h3>${title}</h3><ul>${notes.map((id) => `<li${seen && list.indexOf(id) >= seen ? ' class="new"' : ''}>${NOTES[id].text}</li>`).join('')}</ul>`;
        });
        $('#journalPages').innerHTML = `<p class="journal-first">${FIRST_PAGE}</p>${pages.join('')}`;
    }
}

export default new Journal();
