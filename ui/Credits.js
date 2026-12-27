/**
 * Credits.js - the credits: a dark road, and one lamp after another that is lit as you walk past it. The words are in data/credits.js.
 * It goes by itself. You can also scroll, or hold SPACE to go faster. Escape or the cross closes it.
 *
 *   credits.open({ game })   with a game: also shows the people that you have met. Resolves with 'menu' or 'close'
 */
import gameAudio from '../systems/GameAudio.js';
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';
import { TITLE, CREDITS, CAST, LAST } from '../data/credits.js';

const SPEED = 46;           // pixels in a second
const FASTER = 7;           // times, while SPACE is down
const REST = 1600;          // how long it waits after you have scrolled by yourself

const el = (tag, className, children = []) => { const e = document.createElement(tag); e.className = className; e.append(...[children].flat()); return e; };
const LANTERN = `<svg viewBox="0 0 40 64" aria-hidden="true"><path d="M20 0v10M12 16c0-8 16-8 16 0M9 18h22M11 18l-2 32h22l-2-32M9 50h22M13 55h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path class="flame" d="M20 24c5 7 7 10 7 14a7 7 0 0 1-14 0c0-4 2-7 7-14z"/></svg>`;

class Credits {
    open({ game = null } = {}) {
        if (this.box) return Promise.resolve('close');
        this.scroll = el('div', 'credits-scroll', this.content(game));
        this.scroll.tabIndex = -1;
        this.back = el('div', 'credits-picture');
        this.back.style.backgroundImage = `url("${VISUAL_ASSETS.LOCATIONS.EAST_GATE}")`;
        const cross = el('button', 'credits-close', '×');
        cross.type = 'button';
        cross.setAttribute('aria-label', 'Close the credits');
        cross.addEventListener('click', () => this.close('close'));
        this.box = el('div', 'credits', [this.back, this.scroll, cross]);
        this.box.setAttribute('role', 'dialog');
        this.box.setAttribute('aria-label', 'Credits');
        this.box.addEventListener('click', (e) => e.stopPropagation());
        document.body.append(this.box);
        this.scroll.focus({ preventScroll: true });
        gameAudio.playMusic('credits');
        gameAudio.setAmbience(['wind']);

        this.lamps();
        this.keys = (e) => this.key(e);
        window.addEventListener('keydown', this.keys, true);
        window.addEventListener('keyup', this.keys, true);
        ['wheel', 'touchmove', 'pointerdown'].forEach((name) => this.scroll.addEventListener(name, () => { this.restUntil = performance.now() + REST; }, { passive: true }));
        this.restUntil = performance.now() + REST;
        this.fast = false;
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.walk();
        return new Promise((resolve) => { this.resolve = resolve; });
    }

    content(game) {
        const value = (v) => (typeof v === 'function' ? v(game) : v);
        const row = (r) => el('div', 'credits-row', [el('span', 'credits-who', r.who), el('span', 'credits-what', value(r.what))]);
        const part = (lamp, className, children) => {
            const light = el('div', 'credits-lamp');
            light.innerHTML = LANTERN;
            return el('section', `credits-part ${className}`, [light, el('h2', '', lamp), ...children]);
        };
        const made = CREDITS.map(({ lamp, rows }) => ({ lamp, rows: rows.filter((r) => r.who) })).filter(({ rows }) => rows.length).map(({ lamp, rows }) => part(lamp, '', rows.map(row)));
        const people = [];
        if (game) {
            const there = CAST.rows.filter((r) => !r.when || r.when(game));
            const missing = CAST.rows.length - there.length;
            people.push(part(CAST.lamp, 'credits-cast', [...there.map(row), ...(missing ? [el('p', 'credits-rest', CAST.rest(missing))] : [])]));
        }
        const last = part(LAST.next[0], 'credits-last', [el('p', 'credits-next', LAST.next[1])]);
        if (game && LAST.small.when(game)) last.append(el('p', 'credits-small', LAST.small.text));
        const button = el('button', 'credits-button', game ? 'Return to the main menu' : 'Close');
        button.type = 'button';
        button.addEventListener('click', () => this.close(game ? 'menu' : 'close'));
        last.append(button);
        return [el('header', 'credits-title', [el('h1', '', TITLE.name), el('p', '', TITLE.part)]), ...people, ...made, last];
    }

    /** A lamp is lit when you come near it, and the road behind it gets a little lighter. */
    lamps() {
        const parts = [...this.scroll.querySelectorAll('.credits-part')];
        let lit = 0;
        this.watch = new IntersectionObserver((seen) => seen.filter((s) => s.isIntersecting && !s.target.classList.contains('lit')).forEach(({ target }) => {
            target.classList.add('lit');
            this.back.style.opacity = 0.14 + 0.36 * (++lit / parts.length);
            gameAudio.play('match');
            this.watch.unobserve(target);
        }), { root: this.scroll, rootMargin: '0px 0px -28% 0px' });
        parts.forEach((p) => this.watch.observe(p));
    }

    walk() {
        let before = performance.now();
        let at = 0;
        const step = (now) => {
            if (!this.box) return;
            const seconds = Math.min(0.1, (now - before) / 1000);
            before = now;
            if (Math.abs(this.scroll.scrollTop - at) > 2) at = this.scroll.scrollTop;      // somebody has scrolled
            if (now > this.restUntil || this.fast) {
                at = Math.min(at + SPEED * (this.fast ? FASTER : 1) * seconds, this.scroll.scrollHeight - this.scroll.clientHeight);
                this.scroll.scrollTop = at;
            }
            this.frame = requestAnimationFrame(step);
        };
        this.frame = requestAnimationFrame(step);
    }

    /** In front of everything else that listens to the keyboard, so that the story does not go on behind it. */
    key(e) {
        const onButton = document.activeElement?.closest?.('.credits button');
        if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (e.type === 'keydown') this.close('close'); return; }
        if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.code)) { this.restUntil = performance.now() + REST; e.stopImmediatePropagation(); return; }
        if (e.code === 'Space' && !onButton) { e.preventDefault(); this.fast = e.type === 'keydown'; }
        e.stopImmediatePropagation();
    }

    close(how) {
        if (!this.box) return;
        cancelAnimationFrame(this.frame);
        this.watch.disconnect();
        window.removeEventListener('keydown', this.keys, true);
        window.removeEventListener('keyup', this.keys, true);
        this.box.remove();
        this.box = null;
        gameAudio.setAmbience([]);
        this.resolve(how);
    }
}

export default new Credits();
