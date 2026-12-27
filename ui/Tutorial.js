/**
 * Tutorial.js - shows the help cards from data/tutorials.js: a small card with one button, once for each game.
 * Space, Enter or Escape closes it too. The ones that you have had can be read again in the Settings window.
 */
import gameLogic from '../core/GameLogic.js';
import { TUTORIALS } from '../data/tutorials.js';

const $ = (selector) => document.querySelector(selector);
const el = (tag, props = {}, children = []) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
const seen = () => gameLogic.flag('cards') || [];

class Tutorial {
    init() {
        this.waiting = [];
        // In front of everything else that listens to the keyboard, so that the story does not go on behind the card.
        window.addEventListener('keydown', (e) => {
            if (!this.card) return;
            e.stopImmediatePropagation();
            if (['Space', 'Enter', 'NumpadEnter', 'Escape'].includes(e.code)) { e.preventDefault(); if (!e.repeat) this.close(); }
        }, true);
        this.again = el('div', { className: 'help-again-list' });
        this.box = el('details', { className: 'help-again', hidden: true }, [el('summary', { textContent: 'Help that you have had' }), this.again]);
        $('#popup1 .functions')?.append(this.box);
        gameLogic.onChange(() => this.refresh());
        this.refresh();
    }

    /** Show a card, if it has not been shown in this game yet. Resolves when the player has closed it. */
    show(id) {
        if (!TUTORIALS[id] || !this.waiting || seen().includes(id)) return Promise.resolve();
        gameLogic.setFlags({ cards: [...seen(), id] });
        return new Promise((resolve) => { this.waiting.push({ id, resolve }); if (!this.card) this.next(); });
    }

    next() {
        const now = this.waiting.shift();
        if (!now) return;
        const { title, lines } = TUTORIALS[now.id];
        const button = el('button', { type: 'button', textContent: 'All right' });
        button.addEventListener('click', () => this.close());
        this.resolve = now.resolve;
        this.card = el('div', { className: 'help-card' }, [
            el('div', { className: 'help-card-box' }, [el('h3', { textContent: title }), ...lines.map((textContent) => el('p', { textContent })), button])
        ]);
        this.card.setAttribute('role', 'dialog');
        this.card.setAttribute('aria-label', title);
        this.card.addEventListener('click', (e) => e.stopPropagation());      // a click outside a window closes the window
        document.body.append(this.card);
        button.focus({ preventScroll: true });
    }

    close() {
        this.card.remove();
        this.card = null;
        this.resolve();
        this.next();
    }

    refresh() {
        const had = seen().filter((id) => TUTORIALS[id]);
        this.box.hidden = !had.length;
        this.again.replaceChildren(...had.map((id) => el('p', {}, [el('strong', { textContent: TUTORIALS[id].title }), ` ${TUTORIALS[id].lines.join(' ')}`])));
    }
}

export default new Tutorial();
