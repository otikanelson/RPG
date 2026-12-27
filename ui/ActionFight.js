/**
 * ActionFight.js - the fight without words: rings, and the keys A S D F and Space.
 *
 *   kind 'life'    the second life of a great monster. It ends when one of you is down.
 *   kind 'burst'   about ten seconds in the middle of an ordinary fight. Then the words come back.
 *
 * Which monsters have it, and what is said before it, is in the `action` block of each monster (data/monsters/).
 * The numbers are at the top here. run() answers { win, lost, focus } or null when it was interrupted.
 * win: true | false | null (null = both of you are still standing).
 */
import gameAudio from '../systems/GameAudio.js';

const RULES = {
    dodge: 260, dodgePerfect: 110, parry: 180,           // how many milliseconds before the end you may press
    slowRings: 1.35, slowExtra: 90,                      // the box "Slower rings"
    white: { life: 0.11, burst: 0.06 },                  // what a ring takes from you, as a share of your whole health
    red: { life: 0.155, burst: 0.085 },
    thrown: 0.05,
    size: { life: 1900, burst: 3400 },                   // bigger = your strikes do less
    burstTime: 10500, burstMost: 0.25
};
const KEYS = { KeyA: 'strike', KeyS: 'heavy', KeyD: 'parry', Space: 'dodge', KeyF: 'rift' };
const R = Math.random;
const slowKey = 'sota_slow_rings';
const remembered = () => { try { return localStorage.getItem(slowKey) === '1'; } catch { return false; } };

class ActionFight {
    build() {
        this.root = document.createElement('div');
        this.root.className = 'action-fight';
        this.root.innerHTML = `
            <div class="action-row foe"><span></span><div class="action-bar"><i class="late"></i><i class="now"></i></div></div>
            <div class="action-stage"><img alt=""><canvas></canvas><div class="action-flash"></div><div class="action-say" aria-live="polite"></div><div class="action-combo"></div></div>
            <div class="action-row me"><span>You</span><div class="action-bar"><i class="late"></i><i class="now"></i></div></div>
            <div class="action-buttons">
                <button type="button" data-do="strike">Strike<small>A</small></button>
                <button type="button" data-do="heavy">Heavy<small>S</small></button>
                <button type="button" data-do="parry">Parry<small>D</small></button>
                <button type="button" data-do="dodge">Dodge<small>SPACE</small></button>
                <button type="button" data-do="rift"><i></i><b></b><small>F, when it is full</small></button>
            </div>
            <div class="action-card" role="dialog" aria-label="No time to think">
                <h2>No time to think</h2>
                <ul>
                    <li><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="none" stroke="#fff" stroke-width="4"/></svg><span><b>White ring:</b> Dodge or Parry when it reaches the gold circle.</span></li>
                    <li><svg viewBox="0 0 40 40"><path d="${this.spikes(20, 20, 19, 12, 10)}" fill="none" stroke="#ff3524" stroke-width="4"/></svg><span><b>Red ring with spikes:</b> only Dodge.</span></li>
                    <li><svg viewBox="0 0 40 40"><path d="M20 4l14 5v11c0 9-6 14-14 17C12 34 6 29 6 20V9z" fill="none" stroke="#b9aecb" stroke-width="4"/></svg><span><b>It hides:</b> Heavy breaks its guard.</span></li>
                    <li><svg viewBox="0 0 40 40"><path d="M8 32L32 8M8 8l24 24" stroke="#f6c204" stroke-width="5"/></svg><span><b>It staggers:</b> Strike, as fast as you can.</span></li>
                </ul>
                <label><input type="checkbox"> Slower rings</label>
                <button type="button" class="action-start">Fight</button>
            </div>`;
        document.body.appendChild(this.root);
        const $ = (q) => this.root.querySelector(q);
        this.$ = $;
        this.pic = $('.action-stage img');
        this.canvas = $('canvas');
        this.c = this.canvas.getContext('2d');
        this.slowBox = $('input');
        this.slowBox.checked = remembered();
        this.slowBox.addEventListener('change', () => { try { localStorage.setItem(slowKey, this.slowBox.checked ? '1' : '0'); } catch { /* not kept */ } });
        $('.action-start').addEventListener('click', () => this.begin());
        this.root.querySelectorAll('[data-do]').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); this.press(b.dataset.do); }));
        this.canvas.addEventListener('pointerdown', (e) => this.tap(e));
        // While this is open, no key may reach the game underneath.
        const onKey = (e) => {
            if (!this.resolve) return;
            if (e.code === 'Tab' || (!this.S?.on && e.target.matches?.('.action-card *') && ['Space', 'Enter'].includes(e.code))) { e.stopPropagation(); return; }
            e.stopPropagation();
            const act = KEYS[e.code];
            if (!act) return;
            e.preventDefault();
            this.$(`[data-do=${act}]`).classList.toggle('on', e.type === 'keydown');
            if (e.type === 'keydown' && !e.repeat) this.press(act);
        };
        window.addEventListener('keydown', onKey, true);
        window.addEventListener('keyup', onKey, true);
        this.calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    }

    /**
     * @param {object} o  { data, poses, kind, player: { health, max }, foe: { health, max }, focus, strike: 'Radiant Strike',
     *                      strength: 1 = the right weapon for this monster, hurt: 1 = the ordinary difficulty }
     */
    run(o) {
        if (!this.root) this.build();
        this.o = o;
        this.root.classList.add('open');
        this.root.classList.toggle('starting', true);
        this.$('.foe span').textContent = o.data.name;
        this.$('[data-do=rift] b').textContent = o.strike;
        this.pic.style.objectPosition = o.data.focus || '50% 30%';
        this.S = {
            on: false, me: o.player.health, meMax: o.player.max, foe: o.foe.health, foeMax: o.foe.max, began: o.foe.health,
            rift: (o.focus / 3) * 100, mode: 'wait', t: 0, len: 1000, ring: null, queue: [], combo: 0, comboT: 0, busy: 0, heavy: 0,
            phase: 1, sayT: 0, pose: '', thrown: [], mash: 0, time: 0, shake: 0, slow: 1, slowT: 0, fx: []
        };
        this.pose('idle');
        this.bars();
        this.$('.action-combo').textContent = '';
        this.$('.action-say').textContent = '';
        setTimeout(() => this.$('.action-start').focus({ preventScroll: true }), 350);    // not at once: somebody may still be pressing Space
        return new Promise((resolve) => { this.resolve = resolve; });
    }

    begin() {
        if (!this.resolve || this.S.on) return;
        this.root.classList.remove('starting');
        document.activeElement?.blur();
        this.easy = this.slowBox.checked;
        this.S.on = true;
        this.say('Get ready', 900);
        gameAudio.play('thud');
        this.last = performance.now();
        const loop = (now) => {
            if (!this.resolve) return;
            const raw = Math.min(50, now - this.last);
            this.last = now;
            const { S } = this;
            if (S.slowT > 0 && (S.slowT -= raw) <= 0) S.slow = 1;
            const dt = raw * S.slow;
            if (S.on) this.step(dt);
            S.fx = S.fx.filter((f) => (f.t += dt) < f.d);
            this.draw();
            this.frame = requestAnimationFrame(loop);
        };
        this.frame = requestAnimationFrame(loop);
    }

    /** Leave at once, without a result. */
    stop() { this.close(null); }
    close(result) {
        if (!this.resolve) return;
        const { resolve } = this;
        this.resolve = null;
        cancelAnimationFrame(this.frame);
        this.root.classList.remove('open');
        resolve(result);
    }

    end(win) {
        const { S } = this;
        S.on = false;
        S.ring = null;
        S.slow = 0.35; S.slowT = 900;
        this.say(win === null ? 'It falls back' : '', 900);
        setTimeout(() => this.close({
            win, health: Math.max(0, Math.round(S.me)), foe: Math.max(0, Math.round(S.foe)), focus: Math.min(3, Math.floor(S.rift / 33))
        }), win === null ? 700 : 1100);
    }

    // ---------- what it looks like ----------
    pose(kind) {
        if (this.S.pose === kind) return;
        this.S.pose = kind;
        this.pic.src = this.o.poses?.[kind] || this.o.data.image;
        this.pic.dataset.pose = kind;
    }
    say(text, ms = 1000) { this.$('.action-say').innerHTML = text; this.S.sayT = ms; }
    slowly(slow, ms) { if (!this.calm) { this.S.slow = slow; this.S.slowT = ms; } }
    flash(colour, strength = 0.6) {
        const f = this.$('.action-flash');
        f.style.transition = 'none';
        f.style.background = colour;
        f.style.opacity = this.calm ? strength / 3 : strength;
        requestAnimationFrame(() => { f.style.transition = 'opacity .35s'; f.style.opacity = 0; });
    }
    number(text, colour, x = 30 + R() * 40, y = 30 + R() * 25) {
        const e = Object.assign(document.createElement('div'), { className: 'action-number', textContent: text });
        e.style.cssText = `left:${x}%;top:${y}%;color:${colour}`;
        this.$('.action-stage').append(e);
        setTimeout(() => e.remove(), 800);
    }
    bars() {
        const { S } = this;
        for (const [row, share] of [['.foe', S.foe / S.foeMax], ['.me', S.me / S.meMax]]) {
            this.root.querySelectorAll(`${row} i`).forEach((i) => { i.style.transform = `scaleX(${Math.max(0, share)})`; });
        }
        this.$('[data-do=rift] i').style.transform = `scaleX(${S.rift / 100})`;
        this.$('[data-do=rift]').classList.toggle('full', S.rift >= 100);
    }
    nudge(transform, ms) { this.pic.style.transform = transform; setTimeout(() => { this.pic.style.transform = ''; }, ms); }
    cut(big) {
        this.S.fx.push({ k: 'cut', a: R() * Math.PI, x: 0.3 + R() * 0.4, y: 0.3 + R() * 0.35, l: big ? 1 : 0.55, t: 0, d: big ? 320 : 200, col: big ? '#ffe9b0' : '#fff' });
        for (let i = 0; i < (big ? 24 : 9); i++) this.S.fx.push({ k: 'bit', x: 0.5 + (R() - 0.5) * 0.3, y: 0.45 + (R() - 0.5) * 0.2, vx: (R() - 0.5) * 1.1, vy: -R() * 0.9, t: 0, d: 600 + R() * 400, col: '#a01010' });
    }

    // ---------- hitting and being hit ----------
    damage(units, { big = false, rift = 1.3, colour = '#ffd9c9', shake = 6 } = {}) {
        const { S, o } = this;
        const life = o.kind === 'life';
        let n = units * (S.mode === 'stagger' ? 2.1 : S.mode === 'attack' ? 0.5 : 1) * (1 + Math.min(S.combo, 12) * 0.05);
        n = Math.max(1, Math.round((n * S.foeMax * o.strength) / RULES.size[o.kind]));
        if (!life) n = Math.min(n, Math.max(0, Math.ceil(S.foe - (S.began - S.foeMax * RULES.burstMost))));
        S.foe -= n;
        S.combo += 1; S.comboT = 1700;
        S.rift = Math.min(100, S.rift + rift);
        if (n) this.number(n, colour);
        S.shake = Math.max(S.shake, shake);
        this.nudge(`scale(${1.03 + R() * 0.03}) translate(${(R() - 0.5) * 14}px, ${R() * 6}px)`, 90);
        this.cut(big);
        const combo = this.$('.action-combo');
        combo.textContent = S.combo > 1 ? `${S.combo} hits` : '';
        combo.style.opacity = 1;
        if (!life && S.foe <= 0) { this.bars(); this.end(true); return; }
        if (life && S.phase === 1 && S.foe < S.foeMax * 0.5 && S.foe > S.foeMax * 0.06) {
            S.phase = 2;
            Object.assign(S, { ring: null, queue: [], mode: 'roar', t: 0, len: 1500, shake: 22 });
            this.pose('magic');
            this.say(o.data.action.roar, 1500);
            gameAudio.play('rift');
            this.flash('#ff5a1a', 0.5);
        }
        if (life && S.foe <= S.foeMax * 0.06 && S.mode !== 'finish') {
            S.foe = Math.max(1, S.foe);
            Object.assign(S, { mode: 'finish', t: 0, len: 3600, ring: null, queue: [], thrown: [], mash: 0 });
            this.pose('idle');
            this.slowly(0.5, 350);
            this.say('<b>Finish it!</b> Strike, strike, strike!', 3600);
        }
        this.bars();
    }

    hurt(share) {
        const { S, o } = this;
        const n = Math.max(1, Math.round(S.meMax * share * o.hurt));
        S.me -= n;
        S.combo = 0; S.heavy = 0; S.shake = 20;
        this.$('.action-combo').style.opacity = 0;
        this.flash('#b30000', 0.6);
        this.number(`-${n}`, '#ff5a4a', 42, 70);
        gameAudio.play('hurt');
        navigator.vibrate?.(70);
        this.bars();
        if (S.me <= 0) this.end(false);
    }

    /** What the monster does next. */
    next() {
        const { S, o } = this;
        const { action } = o.data;
        if (o.kind === 'burst' && S.time > RULES.burstTime) { this.end(null); return; }
        const two = S.phase === 2, r = R();
        S.t = 0; S.ring = null;
        if (two && action.throws && r < 0.2) {
            S.mode = 'thrown'; S.len = 2600;
            S.thrown = [0, 1, 2, 3].map((i) => ({ x: 0.18 + R() * 0.64, y: 0.2 + R() * 0.5, at: i * 430, dead: 0 }));
            this.pose('attack');
            this.say(action.throws.text, 1300);
            return;
        }
        if (r < (two ? 0.36 : 0.22) && S.did !== 'guard') {
            S.mode = S.did = 'guard'; S.len = 2100;
            this.pose('defend');
            this.say(action.guard, 1000);
            return;
        }
        S.did = 'attack';
        const rings = two ? (R() < 0.45 ? 3 : 2) : R() < 0.35 ? 2 : 1;
        const pace = this.easy ? RULES.slowRings : 1;
        S.queue = Array.from({ length: rings }, (_, i) => ({ red: R() < 0.3, len: pace * (i ? (two ? 640 : 740) : (two ? 920 : 1100)) }));
        this.pull();
    }
    pull() {
        const { S } = this;
        const ring = S.queue.shift();
        Object.assign(S, { mode: 'attack', t: 0, ring: { ...ring, done: false } });
        this.pose('magic');
        if (ring.red) gameAudio.play('shadow');
    }
    /** The ring has closed. */
    land() {
        const { S, o } = this;
        const g = S.ring;
        this.pose('attack');
        if (!g.done) {
            this.hurt(RULES[g.red ? 'red' : 'white'][o.kind]);
            if (!S.on) return;
            this.say('It hits you', 700);
            S.queue = [];
        }
        S.ring = null;
        if (g.stagger) { Object.assign(S, { queue: [], mode: 'stagger', t: 0, len: g.stagger }); this.pose('defend'); return; }
        if (S.queue.length) { S.mode = 'between'; S.t = 0; S.len = 170; } else Object.assign(S, { mode: 'wait', t: 0, len: S.phase === 2 ? 750 : 1050 });
    }

    press(what) {
        const { S } = this;
        if (!S?.on || S.busy > 0 || S.heavy > 0) return;
        const extra = this.easy ? RULES.slowExtra : 0;

        if (what === 'rift') {
            if (S.rift < 100 || S.mode === 'finish') return;
            Object.assign(S, { rift: 0, ring: null, queue: [], thrown: [], mode: 'stagger', t: 0, len: 2300 });
            gameAudio.play('rift');
            this.flash('#c9a2ff', 0.9);
            this.slowly(0.25, 500);
            this.say(`<b>${this.o.strike}</b>`);
            this.pose('defend');
            this.damage(60, { big: true, rift: 0, colour: '#c9a2ff', shake: 26 });
            return;
        }
        if (S.mode === 'finish') {
            if (what !== 'strike' && what !== 'heavy') return;
            S.mash += 1; S.shake = 8 + S.mash;
            gameAudio.play('hit');
            this.cut();
            this.pic.style.transform = `scale(${1 + S.mash * 0.03})`;
            this.number('!', '#f6c204');
            if (S.mash >= 9) {
                S.foe = 0;
                this.pic.style.transform = '';
                this.bars();
                gameAudio.play('rift');
                this.flash('#fff', 1);
                for (let i = 0; i < 4; i++) this.cut(true);
                S.shake = 40;
                this.end(true);
            }
            return;
        }
        if (what === 'strike') {
            if (S.mode === 'thrown') { const s = S.thrown.find((x) => !x.dead && S.t > x.at); if (s) { this.pop(s); return; } }
            S.busy = S.mode === 'stagger' ? 130 : S.mode === 'attack' ? 330 : 270;
            if (S.mode === 'guard') {
                S.combo = 0; S.shake = 5; S.busy = 420;
                gameAudio.play('block');
                this.say('Too hard. <b>Heavy</b> breaks it', 900);
            } else { gameAudio.play('hit'); this.damage(6 + R() * 3); }
            return;
        }
        if (what === 'heavy') { S.heavy = 430; return; }

        const g = S.ring;
        if (!g || S.mode !== 'attack' || g.done) { S.busy = what === 'dodge' ? 260 : 330; if (what === 'dodge') gameAudio.play('miss'); return; }
        const early = g.len - S.t;
        if (what === 'dodge') {
            gameAudio.play('miss');
            if (early >= RULES.dodge + extra) { S.busy = 300; this.say('Too early!', 600); return; }
            g.done = true;
            this.nudge(`translateX(${R() < 0.5 ? -7 : 7}%)`, 220);
            S.rift = Math.min(100, S.rift + 6);
            if (early < RULES.dodgePerfect + extra / 2) {
                S.rift = Math.min(100, S.rift + 8);
                this.slowly(0.35, 320);
                this.say('<b>Perfect!</b> Hit it!');
                if (!S.queue.length) g.stagger = 1300;
            } else this.say('Dodged', 500);
            this.bars();
            return;
        }
        if (g.red) { S.busy = 300; this.say('<b class="red">Red:</b> only Dodge works', 900); return; }
        if (early >= RULES.parry + extra) { S.busy = 300; this.say('Too early!', 600); return; }
        g.done = true;
        g.stagger = 2500;
        S.queue = [];
        S.t = g.len;
        S.shake = 14;
        S.rift = Math.min(100, S.rift + 16);
        gameAudio.play('steel');
        this.flash('#fff', 0.6);
        this.slowly(0.3, 380);
        this.say('<b>Parried!</b> It staggers. Hit it!', 1200);
        this.bars();
    }

    /** A thrown thing is hit out of the air. */
    pop(s) {
        const { S } = this;
        s.dead = 1; S.shake = 6;
        S.rift = Math.min(100, S.rift + 5);
        gameAudio.play('block');
        this.bars();
        for (let i = 0; i < 8; i++) S.fx.push({ k: 'bit', x: s.x, y: s.y, vx: R() - 0.5, vy: -R() * 0.6, t: 0, d: 500, col: '#e6dcc0' });
    }
    tap(e) {
        const { S } = this;
        if (!S?.on) return;
        const box = this.canvas.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height;
        const far = (s) => Math.hypot(s.x - x, s.y - y);
        const s = S.thrown.filter((t) => !t.dead && S.t > t.at).sort((p, q) => far(p) - far(q))[0];
        if (s && far(s) < 0.22) this.pop(s);
        else if (S.mode === 'finish' || S.mode === 'stagger') this.press('strike');
    }

    // ---------- time ----------
    step(dt) {
        const { S, o } = this;
        S.time += dt; S.t += dt;
        S.busy = Math.max(0, S.busy - dt);
        if ((S.sayT -= dt) < 0) this.$('.action-say').textContent = '';
        if ((S.comboT -= dt) < 0 && S.combo) { S.combo = 0; this.$('.action-combo').style.opacity = 0; }
        if (S.heavy > 0 && (S.heavy -= dt) <= 0) {
            S.heavy = 0; S.busy = 260;
            gameAudio.play('thud');
            if (S.mode === 'guard') {
                this.say('<b>Broken!</b> Hit it!');
                Object.assign(S, { mode: 'stagger', t: 0, len: 2300 });
                this.flash('#fff', 0.4);
            }
            if (S.mode !== 'finish') this.damage(21 + R() * 6, { big: true, rift: 6, shake: 18 });
            if (!S.on) return;
        }
        if (S.mode === 'attack' && S.ring && S.t >= S.ring.len) this.land();
        else if (S.mode === 'between' && S.t >= S.len) this.pull();
        else if (S.mode === 'thrown') {
            for (const s of S.thrown) if (!s.dead && S.t > s.at + 1150) { s.dead = 2; this.hurt(RULES.thrown); if (!S.on) return; }
            if (S.thrown.every((s) => s.dead)) { S.thrown = []; Object.assign(S, { mode: 'wait', t: 0, len: 600 }); this.pose('idle'); }
        } else if (S.mode === 'finish' && S.t > S.len) {
            S.foe = Math.round(S.foeMax * 0.13);
            this.pic.style.transform = '';
            this.bars();
            Object.assign(S, { mode: 'wait', t: 0, len: 500 });
            this.say('It gets up again');
        } else if (['wait', 'guard', 'stagger', 'roar'].includes(S.mode) && S.t > S.len) {
            if (S.mode === 'wait') this.next();
            else if (o.kind === 'burst' && S.time > RULES.burstTime) this.end(null);
            else { Object.assign(S, { mode: 'wait', t: 0, len: 600 }); this.pose('idle'); }
        }
    }

    /** The outline of a star, as an SVG path or drawn on the canvas. */
    spikes(x, y, outer, inner, points) {
        return `${Array.from({ length: points * 2 }, (_, i) => {
            const r = i % 2 ? inner : outer, a = (i * Math.PI) / points - Math.PI / 2;
            return `${i ? 'L' : 'M'}${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`;
        }).join('')}Z`;
    }

    draw() {
        const { S, c, canvas } = this;
        const w = canvas.clientWidth, h = canvas.clientHeight, D = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== Math.round(w * D) || canvas.height !== Math.round(h * D)) { canvas.width = Math.round(w * D); canvas.height = Math.round(h * D); }
        c.setTransform(D, 0, 0, D, 0, 0);
        c.clearRect(0, 0, w, h);
        const m = Math.min(w, h);
        const circle = (x, y, r, from = 0, to = 7) => { c.beginPath(); c.arc(x, y, r, from, to); };
        if (S.ring && S.mode === 'attack' && !S.ring.done) {
            const x = w / 2, y = h * 0.52, goal = m * 0.13;
            const r = goal + (1 - Math.min(1, S.t / S.ring.len)) * m * 0.42;
            const near = S.ring.len - S.t < RULES.dodge + (this.easy ? RULES.slowExtra : 0);
            // The picture gets darker, and every ring has a black edge, so that they can be seen on any monster.
            c.fillStyle = 'rgba(4, 2, 8, .5)';
            c.fillRect(0, 0, w, h);
            const line = (path, colour, width) => {
                c.strokeStyle = '#000'; c.lineWidth = width + 7; c.stroke(path);
                c.strokeStyle = colour; c.lineWidth = width; c.stroke(path);
            };
            const round = (radius) => { const p = new Path2D(); p.arc(x, y, radius, 0, 7); return p; };
            if (S.ring.red) {
                const star = new Path2D(this.spikes(x, y, r * 1.28 + 6, r, 14));
                line(star, '#ff3524', near ? 11 : 7);
            } else line(round(r), '#fff', near ? 11 : 6);
            line(round(goal), '#f6c204', 6);
        }
        for (const s of S.thrown) {
            if (s.dead || S.t < s.at) continue;
            const p = (S.t - s.at) / 1150, r = m * (0.05 + 0.1 * p), x = s.x * w, y = s.y * h;
            if (this.o.data.action.throws.shape === 'skull') {
                c.fillStyle = '#e6dcc0'; circle(x, y, r); c.fill(); c.fillRect(x - r * 0.5, y + r * 0.55, r, r * 0.65);
                c.fillStyle = '#120606';
                for (const d of [-1, 1]) { circle(x + d * r * 0.38, y, r * 0.26); c.fill(); }
                c.fillRect(x - r * 0.07, y + r * 0.35, r * 0.14, r * 0.2);
            } else {
                c.fillStyle = '#ffe9b0'; c.shadowColor = '#ffb347'; c.shadowBlur = 18;
                c.beginPath(); c.moveTo(x, y - r * 1.2); c.lineTo(x + r * 0.55, y); c.lineTo(x, y + r * 1.2); c.lineTo(x - r * 0.55, y); c.fill();
                c.shadowBlur = 0;
            }
            c.strokeStyle = '#ff3524'; c.lineWidth = 4; circle(x, y, r * 1.4, -1.57, -1.57 + 6.28 * p); c.stroke();
        }
        if (S.heavy > 0) { c.strokeStyle = '#b48aff'; c.lineWidth = 8; circle(w / 2, h * 0.9, m * 0.05, -1.57, -1.57 + 6.28 * (1 - S.heavy / 430)); c.stroke(); }
        for (const f of S.fx) {
            const p = f.t / f.d;
            c.globalAlpha = 1 - p;
            if (f.k === 'cut') {
                const l = (m * f.l * Math.min(1, p * 3)) / 2, x = f.x * w, y = f.y * h;
                c.strokeStyle = f.col; c.lineWidth = (1 - p) * (f.l > 0.9 ? 14 : 7);
                c.beginPath(); c.moveTo(x - Math.cos(f.a) * l, y - Math.sin(f.a) * l); c.lineTo(x + Math.cos(f.a) * l, y + Math.sin(f.a) * l); c.stroke();
            } else {
                const t = f.t / 1000, z = 6;
                c.fillStyle = f.col;
                c.fillRect(Math.floor(((f.x + f.vx * t) * w) / z) * z, Math.floor(((f.y + f.vy * t + 1.4 * t * t) * h) / z) * z, z, z);
            }
        }
        c.globalAlpha = 1;
        this.$('.action-stage').style.transform = S.shake > 0.5 && !this.calm ? `translate(${(R() - 0.5) * S.shake}px, ${(R() - 0.5) * S.shake}px)` : '';
        S.shake *= 0.86;
    }
}

export default new ActionFight();
