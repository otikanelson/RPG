/**
 * LongFaceGame.js - Long Face: people around a table tell jokes, and nobody is allowed to laugh.
 *
 * While you listen a button jumps up. If it says "Laugh", leave it alone. If it says "Don't laugh", press it (or the space
 * bar) before it goes. It gets faster with every joke, and from the third one on the word can change while you look at it.
 * What counts is what it says at the moment when you press it, or when it goes. Three mistakes, and you are out.
 * The jokes are in data/story/tavern/long-face.js.
 */
import textManager from './TextDesignManager.js';
import characterManager from '../managers/CharacterManager.js';
import gameLogic from '../core/GameLogic.js';
import gameAudio from '../systems/GameAudio.js';

const LAUGH = 'Laugh', DONT = "Don't laugh";
const MOUTH = ['Your face is perfectly straight', 'One corner of your mouth is moving', 'Both corners of your mouth are moving', 'That was your face'];
export const MISTAKES = 3;
/** How long the button stays, in milliseconds, for each joke. */
const timeFor = (round) => Math.max(850, 2300 - round * 330);
const FLIPS_FROM = 2;            // the third joke
const FLIPS = 0.5;

class LongFaceGame {
    constructor() { this.run = 0; }

    stop() {
        this.run += 1;
        clearTimeout(this.timer);
        clearTimeout(this.flip);
        document.removeEventListener('keydown', this.onKey, true);
        this.answer = null;
        this.box?.remove();
        this.box = null;
    }

    /**
     * game: { rounds: [{ name, cast, lines, after } | { name, cast, lines, choices: [{ text, tell }], after }] }
     * Resolves with { lost, mistakes, at }: at = how many jokes you got through. Or null when something else began.
     */
    async play({ rounds }) {
        this.stop();
        const run = this.run, live = () => run === this.run;
        this.mistakes = 0;
        this.draw();
        for (let i = 0; i < rounds.length; i++) {
            const { name, cast, art = 'back-room', lines, choices, after } = rounds[i];
            characterManager.showScene({ show: 'place', art, cast, place: { name } }, gameLogic.map.current);
            for (let k = 0; k < lines.length; k++) {
                await textManager.type(lines[k]);
                if (!live()) return null;
                if (choices) continue;
                // One for every sentence, and a second one after the last.
                for (let n = 0; n < (k === lines.length - 1 ? 2 : 1); n++) {
                    const good = await this.pop(timeFor(i), i >= FLIPS_FROM);
                    if (!live()) return null;
                    if (!good) this.wrong();
                    if (this.mistakes >= MISTAKES) {
                        const { mistakes } = this;
                        await this.wait(700);
                        if (!live()) return null;
                        this.stop();
                        return { lost: true, mistakes, at: i };
                    }
                }
            }
            if (choices) {
                const pick = await textManager.choose(choices.map((c) => ({ text: c.text, tell: c.tell })));
                if (!live()) return null;
                await textManager.type(pick.tell);
                if (!live()) return null;
            } else if (after) {
                await this.wait(350);
                if (!live()) return null;
                await textManager.type(after);
                if (!live()) return null;
            }
            await textManager.continue(i < rounds.length - 1 ? 'Look at the next one' : 'Look at each other');
            if (!live()) return null;
        }
        const { mistakes } = this;
        this.stop();
        return { lost: false, mistakes, at: rounds.length };
    }

    wait(ms) { return new Promise((resolve) => { this.timer = setTimeout(resolve, ms); }); }

    wrong() {
        this.mistakes += 1;
        gameAudio.play('miss');
        this.mouth.textContent = MOUTH[Math.min(MISTAKES, this.mistakes)];
        this.mouth.animate?.([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 220 });
    }

    // ---------- the button
    draw() {
        this.box = document.createElement('div');
        this.box.className = 'long-face';
        this.box.innerHTML = `<button type="button" hidden></button><div class="long-face-time" hidden><i></i></div><span class="long-face-mouth">${MOUTH[0]}</span>`;
        document.querySelector('.stage').append(this.box);
        this.button = this.box.querySelector('button');
        this.bar = this.box.querySelector('.long-face-time');
        this.mouth = this.box.querySelector('.long-face-mouth');
        this.button.addEventListener('click', () => this.answer?.(true));
        this.onKey = (e) => {
            if (!this.answer || (e.code !== 'Space' && e.code !== 'Enter')) return;
            e.preventDefault();
            e.stopPropagation();
            if (!e.repeat) this.answer(true);
        };
        document.addEventListener('keydown', this.onKey, true);
    }

    /** The button jumps up. Resolves with true when you did the right thing. */
    async pop(time, canFlip) {
        await this.wait(250 + Math.random() * 1100);
        if (!this.box) return true;
        let word = Math.random() < 0.5 ? LAUGH : DONT;
        const show = () => {
            this.button.textContent = word;
            this.button.classList.toggle('hold', word === DONT);
        };
        show();
        this.button.hidden = this.bar.hidden = false;
        gameAudio.play('click');
        const wax = this.bar.firstElementChild;
        wax.style.transition = 'none';
        wax.style.width = '100%';
        void wax.offsetWidth;
        wax.style.transition = `width ${time}ms linear`;
        wax.style.width = '0%';
        return new Promise((resolve) => {
            this.answer = (pressed) => {
                clearTimeout(this.timer);
                clearTimeout(this.flip);
                this.answer = null;
                this.button.hidden = this.bar.hidden = true;
                resolve(pressed ? word === DONT : word === LAUGH);
            };
            if (canFlip && Math.random() < FLIPS) this.flip = setTimeout(() => { word = word === LAUGH ? DONT : LAUGH; show(); }, time * (0.25 + Math.random() * 0.25));
            this.timer = setTimeout(() => this.answer?.(false), time);
        });
    }
}

export default new LongFaceGame();
