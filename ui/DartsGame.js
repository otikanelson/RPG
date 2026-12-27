/**
 * DartsGame.js - darts in the back room of the Drowned Lantern. The board is a painting of the old Duke.
 *
 * A circle moves over the painting. Press Throw (or the space bar), and the dart lands somewhere in the circle.
 * Three darts each, three rounds. Every drink makes the circle bigger and faster. What people say is in
 * data/story/tavern/darts.js.
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';
import textManager from './TextDesignManager.js';
import gameAudio from '../systems/GameAudio.js';

/** What a dart can hit, in percent of the painting: [middle across, middle down, half width, half height]. The first one that fits counts. */
const PLACES = [
    { id: 'eye', points: 0, areas: [[42, 42, 4, 3.4], [58, 42, 4, 3.4]] },
    { id: 'nose', points: 0, areas: [[50, 48.5, 5, 6]] },
    { id: 'crown', points: 5, areas: [[50, 23, 23, 11]] },
    { id: 'beard', points: 2, areas: [[50, 68, 18, 13]] },
    { id: 'face', points: 0, areas: [[50, 46, 20, 21]] }
];
const ROUNDS = 3, DARTS = 3;
const inside = (x, y, [cx, cy, w, h]) => ((x - cx) / w) ** 2 + ((y - cy) / h) ** 2 <= 1;

/** Where in the painting is this? */
export function whatIsAt(x, y) {
    const hit = PLACES.find((p) => p.areas.some((a) => inside(x, y, a)));
    if (hit) return hit;
    if (x < -1 || x > 101 || y < -1 || y > 101) return { id: 'wall', points: 0 };
    if (x < 7.5 || x > 92.5 || y < 6 || y > 94) return { id: 'frame', points: 1 };
    return { id: 'coat', points: 0 };
}
/** Somebody else throws: chances = { crown, beard, frame, nose }, and the rest goes into the wall. */
export function throwFor(chances, rng = Math.random) {
    let roll = rng();
    const id = Object.keys(chances).find((k) => (roll -= chances[k]) < 0) || 'wall';
    return { id, points: { crown: 5, beard: 2, frame: 1 }[id] || 0 };
}

const DART = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 30L52 8" stroke="#b9b2a5" stroke-width="4"/><path d="M44 16l4 -14 8 -2 -2 8z" fill="#a3322a"/><path d="M44 16l14 -4 2 -8 -8 2z" fill="#7d231d"/><circle cx="30" cy="30" r="4.5" fill="#e8dcc0"/></svg>';
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

class DartsGame {
    constructor() { this.run = 0; }

    stop() {
        this.run += 1;
        cancelAnimationFrame(this.frame);
        this.board?.remove();
        this.board = null;
    }

    /**
     * game: { name, chances, drinks, steady, says }     name: null for practice. steady: a smaller circle
     * Resolves with { you, other, hits: { crown: 2, nose: 1... }, last }, or null when something else began.
     */
    async play({ name = null, chances = {}, drinks = 0, steady = false, says }) {
        this.stop();
        const run = this.run, live = () => run === this.run;
        const score = { you: 0, other: 0, hits: {} };
        this.draw(name, score);
        const size = (7 + Math.min(6, drinks) * 1.9) * (steady ? 0.6 : 1);
        const lines = [says.start];
        for (let round = 1; round <= ROUNDS; round++) {
            this.painting.querySelectorAll('.darts-dart').forEach((d) => d.remove());
            for (let dart = 1; dart <= DARTS; dart++) {
                this.info(round, DARTS + 1 - dart);
                this.move(size, 1 + round * 0.12 + Math.min(6, drinks) * 0.14);
                // All of the words at once: the space bar is for throwing now.
                textManager.type(lines.splice(0).join('\n\n'));
                textManager.finishNow?.();
                await textManager.choose([{ text: 'Throw' }]);
                if (!live()) return null;
                const { x, y } = this.land(size), hit = whatIsAt(x, y);
                score.you += hit.points;
                score.hits[hit.id] = (score.hits[hit.id] || 0) + 1;
                this.stick(x, y);
                gameAudio.play(hit.id === 'wall' ? 'block' : 'thud');
                lines.push(pickOne(says[hit.id]) + (hit.points ? ` [[+${hit.points}]]` : ''));
                this.info(round, DARTS - dart);
            }
            if (name) {
                const got = Array.from({ length: DARTS }, () => throwFor(chances));
                const sum = got.reduce((a, b) => a + b.points, 0);
                score.other += sum;
                lines.push(`${pickOne(says.other)} [[+${sum}]]`);
                this.info(round, 0);
            }
            cancelAnimationFrame(this.frame);
            this.ring.hidden = true;
            await textManager.type(lines.splice(0).join('\n\n'));
            if (!live()) return null;
            await textManager.continue(round < ROUNDS ? 'Pull out the darts' : 'Add it up');
            if (!live()) return null;
        }
        this.stop();
        return score;
    }

    // ---------- the painting
    draw(name, score) {
        const board = document.createElement('div');
        board.className = 'darts-board';
        board.innerHTML = `<div class="darts-painting"><img src="${VISUAL_ASSETS.SCENES['old-king']}" alt="A painting of a man in a crown"><div class="darts-ring"></div></div>
            <div class="darts-score"><div><span>You</span><strong class="darts-you">0</strong></div>${name ? `<div><span>${name}</span><strong class="darts-other">0</strong></div>` : ''}<small></small></div>`;
        document.querySelector('.stage').append(board);
        this.board = board;
        this.painting = board.querySelector('.darts-painting');
        this.ring = board.querySelector('.darts-ring');
        this.score = score;
    }

    info(round, left) {
        this.board.querySelector('.darts-you').textContent = this.score.you;
        const other = this.board.querySelector('.darts-other');
        if (other) other.textContent = this.score.other;
        this.board.querySelector('small').textContent = `Round ${round} of ${ROUNDS}, ${left} ${left === 1 ? 'dart' : 'darts'}`;
    }

    /** The circle wanders. It never takes the same way twice. */
    move(size, speed) {
        cancelAnimationFrame(this.frame);
        this.ring.hidden = false;
        this.ring.style.width = `${size * 2}%`;
        const a = Math.random() * 6, b = Math.random() * 6;
        const step = (now) => {
            this.frame = requestAnimationFrame(step);
            const t = (now / 1000) * speed;
            this.at = { x: 50 + 33 * Math.sin(t * 1.13 + a) + 8 * Math.sin(t * 2.7 + b), y: 44 + 31 * Math.sin(t * 0.83 + b) + 7 * Math.sin(t * 2.1 + a) };
            this.ring.style.left = `${this.at.x}%`;
            this.ring.style.top = `${this.at.y}%`;
        };
        step(performance.now());
    }

    /** Somewhere in the circle, and more often near the middle of it. */
    land(size) {
        const angle = Math.random() * Math.PI * 2, far = size * 0.85 * Math.random() ** 0.8;
        return { x: this.at.x + Math.cos(angle) * far, y: this.at.y + Math.sin(angle) * far * 0.8 };
    }

    stick(x, y) {
        const dart = document.createElement('div');
        dart.className = 'darts-dart';
        dart.innerHTML = DART;
        dart.style.left = `${x}%`;
        dart.style.top = `${y}%`;
        this.painting.append(dart);
    }
}

export default new DartsGame();
