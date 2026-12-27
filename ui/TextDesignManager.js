/**
 * TextDesignManager.js - types text into the story box and owns the choice buttons.
 * Nothing else writes to either of them, so they can't fight over the screen.
 *
 * Text markup: [[words]] are highlighted. A blank line starts a new paragraph.
 *   <<"What part?">>        the player says it. It gets its own color, so nobody has to write "you say".
 *   ((That was quick.))     the player thinks it. It is slanted, so nobody has to write "you think".
 */
import gameAudio from '../systems/GameAudio.js';

const CHARS_PER_SECOND = 45;

class TextManager {
    init() {
        this.box = document.getElementById('text');
        this.scroller = this.box.parentElement;
        this.game = document.getElementById('Game');
        this.scroller.addEventListener('scroll', () => this.fade(), { passive: true });
        new ResizeObserver(() => this.fade()).observe(this.scroller);
        this.buttons = document.querySelector('.dialogueBtns');
        this.hint = document.createElement('div');
        this.hint.className = 'skip-instruction';
        document.querySelector('.story-foot').appendChild(this.hint);

        this.finishNow = null;
        this.pickFirst = null;
        this.waiting = null;         // answers the choice that is open now

        this.scroller.addEventListener('click', () => this.advance());
        document.addEventListener('keydown', (e) => this.onKey(e));
    }

    modalOpen() {
        return Boolean(document.querySelector('.map-modal.open, .equipment-modal.active, .battle-prep-modal.open, .shop-modal-overlay.open, .popup.open-popup'));
    }

    onKey(e) {
        if (this.modalOpen() || e.target.matches('input, a, .navBar *, #splashScreen *')) return;
        if (e.code === 'Space' || e.code === 'Enter') {
            if (e.repeat && document.querySelector('.darts-board')) { e.preventDefault(); return; }      // one press, one dart
            if (this.finishNow || !e.target.matches('.dialogueBtns button, .room-person, .room-door')) {
                e.preventDefault();
                this.advance();
            }
        } else if (/^[1-6]$/.test(e.key) && !this.finishNow) {
            this.buttons.children[e.key - 1]?.click();
        }
    }

    /** Space, Enter or a click on the text: finish typing, or press "Continue...". */
    advance() {
        if (this.finishNow) this.finishNow();
        else if (this.pickFirst) this.pickFirst();
    }

    /** Type a passage. Resolves when it is fully on screen. */
    type(text) {
        this.finishNow?.();
        this.clearChoices();
        this.box.replaceChildren();
        this.game.classList.remove('long-text');
        this.scroller.scrollTop = 0;

        // Build everything at once but hidden, then reveal letter by letter. The box
        // keeps its final shape, so lines never jump while typing.
        const letters = [];
        for (const [, said, thought, plain] of text.matchAll(/<<([\s\S]*?)>>|\(\(([\s\S]*?)\)\)|((?:(?!<<|\(\()[\s\S])+)/g)) {
            let host = this.box;
            if (said || thought) {
                host = document.createElement('span');
                host.className = said ? 'player-says' : 'player-thinks';
                this.box.appendChild(host);
            }
            this.build(said || thought || plain, host, letters);
        }

        this.setHint('SPACE or click to skip');
        return new Promise((resolve) => {
            let index = 0, budget = 0, last = performance.now(), frame;
            const done = () => {
                cancelAnimationFrame(frame);
                this.finishNow = null;
                letters.slice(index).forEach((l) => l.show());
                this.setHint('');
                resolve();
            };
            this.finishNow = done;
            const step = (now) => {
                budget += ((now - last) / 1000) * CHARS_PER_SECOND;
                last = now;
                while (index < letters.length && budget >= letters[index].cost) {
                    budget -= letters[index].cost;
                    letters[index++].show();
                }
                if (index >= letters.length) done();
                else frame = requestAnimationFrame(step);
            };
            frame = requestAnimationFrame(step);
        });
    }

    /** Put words into the box, still hidden. Highlighted ones appear all at once, the others one after another. */
    build(text, host, letters) {
        for (const part of text.split(/(\[\[[\s\S]*?\]\])/)) {
            const marked = part.startsWith('[[');
            const holder = document.createElement('span');
            if (marked) {
                holder.className = 'highlighted-text pending';
                holder.textContent = part.slice(2, -2);
                letters.push({ show: () => holder.classList.remove('pending'), cost: 4 });
            } else {
                for (const word of part.split(/(\s+)/)) {
                    const el = document.createElement('span');
                    el.className = 'pending';
                    el.textContent = word;
                    holder.appendChild(el);
                    letters.push({ show: () => el.classList.remove('pending'), cost: word.length });
                }
            }
            host.appendChild(holder);
        }
    }

    /**
     * Show buttons and wait for one. Resolves with the picked choice.
     * choice: { text, hint?, disabled?, title?, tone?, thought? }     thought: something to think, not to say
     * layout: 'story' (one column, or two when there are more than three) | 'battle' (three columns)
     *         'room' (like a story, but the space bar never presses the only button, because the doors are choices too)
     */
    choose(choices, layout = 'story') {
        this.clearChoices();
        this.buttons.dataset.layout = layout === 'battle' ? 'battle' : choices.length > 3 ? 'two' : 'one';
        return new Promise((resolve) => {
            const pick = (choice) => {
                gameAudio.play('click');
                this.clearChoices();
                resolve(choice);
            };
            this.waiting = pick;
            for (const choice of choices) {
                const button = document.createElement('button');
                button.type = 'button';
                button.disabled = Boolean(choice.disabled);
                if (choice.tone) button.classList.add(`tone-${choice.tone}`);
                if (choice.thought) button.classList.add('is-thought');
                if (choice.title) button.title = choice.title;
                const label = document.createElement('span');
                label.textContent = choice.text;
                button.appendChild(label);
                if (choice.hint) {
                    const hint = document.createElement('small');
                    hint.textContent = choice.hint;
                    button.appendChild(hint);
                }
                button.addEventListener('click', () => pick(choice));
                this.buttons.appendChild(button);
            }
            if (choices.length === 1 && !choices[0].disabled && layout !== 'room') {
                this.pickFirst = () => pick(choices[0]);
                this.setHint('SPACE to continue');
            }
            // In a fight the last lines say what is coming, so never leave them below the edge.
            if (layout === 'battle') this.scroller.scrollTop = this.scroller.scrollHeight;
            else this.makeRoom();
        });
    }

    /** On a phone the buttons can cover the end of a long text. Then the picture gets smaller, by as much as it takes. */
    makeRoom() {
        const hidden = this.scroller.scrollHeight - this.scroller.clientHeight;
        if (hidden > 4) {
            this.game.style.setProperty('--text-more', `${hidden + 6}px`);
            this.game.classList.add('long-text');
        }
        this.fade();
    }

    /** The last line fades out while there is still something below it. */
    fade() { this.scroller.classList.toggle('more-below', this.scroller.scrollHeight - this.scroller.clientHeight - this.scroller.scrollTop > 6); }

    /** Something else on the screen was picked (a person or a door on the picture): stop typing, and answer with that. */
    take(choice) {
        if (this.waiting) this.waiting(choice);
        else this.finishNow?.();
    }

    continue(label = 'Continue...') { return this.choose([{ text: label }]); }

    clearChoices() {
        this.pickFirst = null;
        this.waiting = null;
        this.setHint('');
        this.buttons.replaceChildren();
    }

    setHint(text) { this.hint.textContent = text; }
}

export default new TextManager();
