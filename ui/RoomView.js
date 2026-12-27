/**
 * RoomView.js - what lies on top of the picture in a place that you can walk through (systems/House.js):
 * the people in the room, the doors under the picture, and the candle.
 *
 * It only draws. A person or a door is a choice like every other choice, and `pick` tells the story which one it was.
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const el = (tag, className, children = []) => { const e = document.createElement(tag); e.className = className; e.append(...children); return e; };
const text = (tag, words) => { const e = document.createElement(tag); e.textContent = words; return e; };
/** How it works. Each one is there until you have done it once. */
const TIPS = { tipPeople: 'on somebody to go over to them', tipDoors: 'on a door to go through it' };
const DOOR = '<svg viewBox="0 0 20 26" aria-hidden="true"><path d="M2 26V10a8 8 0 0 1 16 0v16z"/><circle cx="14" cy="16" r="1.4"/></svg>';

class RoomView {
    init() {
        this.game = document.getElementById('Game');
        this.stage = document.querySelector('.stage');
        this.room = el('div', 'room-wide');
        const layer = el('div', 'room-people', [this.room]);
        this.doors = el('nav', 'room-doors');
        this.doors.setAttribute('aria-label', 'Doors');
        this.candle = el('div', 'room-candle');
        this.candle.hidden = true;
        this.tip = el('div', 'room-tip');
        this.tip.hidden = true;
        this.stage.append(layer, this.doors, this.candle, this.tip);
        new ResizeObserver(() => this.spread()).observe(layer);
        document.fonts?.ready.then(() => this.spread());
    }

    /** Show the room, or nothing at all: show(null). */
    show(view, pick) {
        if (!this.stage) return;
        this.game.classList.toggle('in-room', Boolean(view));
        const people = view?.people || [];
        this.tip.hidden = !view?.tip;
        this.tip.textContent = view?.tip ? `${matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Click'} ${TIPS[view.tip]}` : '';
        this.room.classList.toggle('crowded', people.length > 4);
        this.room.replaceChildren(...people.flatMap((p) => this.person(p, pick)));
        this.spread();
        this.doors.replaceChildren(...(view?.doors || []).map((d) => {
            const button = el('button', 'room-door');
            button.type = 'button';
            button.innerHTML = DOOR;
            button.append(text('strong', d.text), ...(d.hint ? [text('small', d.hint)] : []));
            button.addEventListener('click', () => pick(d));
            return button;
        }));
    }

    person(p, pick) {
        const button = el('button', 'room-person');
        button.type = 'button';
        button.style.cssText = `left:${p.x}%; top:${p.y - p.height}%; height:${p.height}%;`;
        const figures = el('span', `room-figures n${p.cast.length}`, p.cast.map((name) => {
            const img = document.createElement('img');
            img.src = VISUAL_ASSETS.SCENES[name];
            img.alt = '';
            img.draggable = false;
            return img;
        }));
        button.append(figures);
        button.setAttribute('aria-label', [p.text, p.hint].filter(Boolean).join('. '));
        // The names lie on top of everybody, so that nobody can stand in front of somebody else's name.
        const label = el('span', 'room-label', [text('strong', p.text), ...(p.hint ? [text('small', p.hint)] : [])]);
        label.setAttribute('aria-hidden', 'true');
        label.style.cssText = `left:${p.x}%; top:${p.y - 1.5}%;`;
        for (const e of [button, label]) {
            e.addEventListener('click', () => pick(p));
            e.addEventListener('pointerenter', () => { button.classList.add('lit'); label.classList.add('lit'); });
            e.addEventListener('pointerleave', () => { button.classList.remove('lit'); label.classList.remove('lit'); });
        }
        return [button, label];
    }

    /** No name may cover another name. The people in front keep theirs at their feet, and the others move up a little. */
    spread() {
        const frame = this.room.parentElement.getBoundingClientRect();
        if (!frame.width) return;
        const labels = [...this.room.querySelectorAll('.room-label')];
        labels.forEach((l) => { l.style.translate = ''; });
        const boxes = labels.map((l) => ({ l, r: l.getBoundingClientRect() })).sort((a, b) => b.r.bottom - a.r.bottom);
        const placed = [];
        for (const { l, r } of boxes) {
            const dx = Math.max(frame.left + 3 - r.left, 0) || Math.min(frame.right - 3 - r.right, 0);
            const low = Math.min(frame.bottom - 3 - r.bottom, 0);
            const box = { left: r.left + dx, right: r.right + dx, top: r.top + low, bottom: r.bottom + low };
            for (let i = 0; i < 20; i += 1) {
                const hit = placed.find((p) => p.left < box.right + 2 && p.right > box.left - 2 && p.top < box.bottom + 2 && p.bottom > box.top - 2);
                if (!hit) break;
                const up = box.bottom - hit.top + 3;
                box.top -= up;
                box.bottom -= up;
            }
            placed.push(box);
            l.style.translate = `${dx}px ${box.top - r.top}px`;
        }
    }

    /** left and merry go from 0 to 1. */
    light(candle) {
        if (!this.stage) return;
        this.candle.hidden = !candle;
        if (!candle) return;
        const { left, merry, word, when } = candle;
        const wax = 8 + 46 * left, top = 74 - wax, flame = 0.55 + merry * 0.95;
        this.candle.title = `${when}. The house is ${word.toLowerCase()}.`;
        this.candle.innerHTML = `<svg viewBox="0 0 60 84" aria-hidden="true">
            <circle class="candle-glow" cx="30" cy="${top - 10}" r="${12 + merry * 18}" opacity="${0.12 + merry * 0.4}"/>
            <path class="candle-wax" d="M22 74V${top + 3}q0 -4 5 -3h6q5 -1 5 3V74z"/>
            <path class="candle-dish" d="M10 72h40q-2 8 -12 8H22q-10 0 -12 -8z"/>
            <g transform="translate(30 ${top - 1}) scale(${flame})"><path class="candle-flame" d="M0 0c-7 -7 -3 -14 0 -21c3 7 7 14 0 21z"/></g></svg>`;
        this.candle.append(text('span', word));
    }
}

export default new RoomView();
