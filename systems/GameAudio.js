/**
 * GameAudio.js - music and sound effects.
 *
 * Music files load only when first needed. Sounds the project has no recording for
 * (hits, blocks, victory...) are made in the browser with Web Audio. To use a real
 * recording instead, add its path to SFX_FILES under the same name.
 */
import { asset } from './VisualAssets.js';

const MUSIC = {
    explore: 'Assets/Audio/exploration-theme.mp3',
    battle: 'Assets/Audio/battle-theme.mp3'
};
const SFX_FILES = {
    click: 'Assets/Audio/button-click.mp3',
    dice: 'Assets/Audio/dice-roll.mp3'
};
/** Background sounds with a real recording: name -> file. Anything not listed is made in the browser. */
const AMBIENCE_FILES = {};

// [wave, start Hz, end Hz, seconds, delay, loudness, seconds to swell up (optional)]
const SFX_SYNTH = {
    match: [['noise', 2600, 6400, 0.16, 0, 0.5, 0.05], ['noise', 5200, 1500, 0.5, 0.15, 0.6], ['noise', 900, 300, 1.6, 0.3, 0.16]],
    timber: [['sawtooth', 62, 47, 0.7, 0, 0.35, 0.3], ['sawtooth', 71, 90, 0.5, 0.75, 0.25, 0.3], ['noise', 700, 200, 0.3, 1.3, 0.3], ['noise', 2400, 900, 0.5, 1.5, 0.12]],
    steel: [['triangle', 1240, 1220, 0.9, 0, 0.3], ['sine', 2310, 2290, 1.2, 0.01, 0.16], ['noise', 4200, 1200, 0.1, 0, 0.3]],
    // What each creature sounds like as it comes.
    footsteps: [0, 0.62, 1.2, 1.86, 2.4, 3.1, 3.42].flatMap((t, i) => [['noise', 620 + (i % 3) * 130, 110, 0.16, t, 0.5 - i * 0.03], ['sine', 82 - (i % 2) * 9, 40, 0.18, t, 0.6 - i * 0.04]]),
    wail: [['sine', 310, 540, 1.7, 0, 0.2, 1.1], ['sine', 316, 556, 1.7, 0.03, 0.17, 1.2], ['sine', 540, 205, 2.6, 1.5, 0.22, 0.4], ['triangle', 552, 201, 2.6, 1.52, 0.1, 0.5], ['noise', 1500, 380, 3.4, 0.5, 0.12, 1.5]],
    dragging: [0, 1.25, 2.6].flatMap((t, i) => [['noise', 380 + i * 60, 1050, 0.95, t, 0.5, 0.5], ['noise', 170, 90, 0.8, t + 0.1, 0.6, 0.35], ['sine', 58, 44, 0.3, t + 0.92, 0.6]]),
    scythe: [0, 1.15, 2.3].flatMap((t, i) => [['noise', 900, 6200, 0.5, t, 0.24 + i * 0.09, 0.36], ['sine', 2350, 2310, 0.7, t + 0.4, 0.04 + i * 0.02]]),
    blades: [0, 0.21, 0.33, 0.74, 0.86, 1.3].flatMap((t, i) => [['triangle', 1900 + (i * 370) % 900, 1840 + (i * 370) % 900, 0.5, t, 0.16], ['sine', 3150 + (i * 290) % 800, 3120 + (i * 290) % 800, 0.8, t, 0.09], ['noise', 5200, 2200, 0.07, t, 0.2]]),
    shadow: [['sine', 46, 74, 2.6, 0, 0.9, 2], ['sawtooth', 49, 77, 2.4, 0.1, 0.1, 1.9], ['noise', 240, 900, 2.4, 0.2, 0.3, 2]],
    pole: [0, 1.1, 2.2].flatMap((t) => [['triangle', 410, 210, 0.09, t, 0.6], ['sine', 120, 60, 0.16, t, 0.6], ['sine', 2790, 2770, 0.9, t + 0.13, 0.07], ['sine', 3480, 3460, 0.6, t + 0.17, 0.04]]),
    pen: [0, 0.13, 0.22, 0.4, 0.47, 0.62, 0.86, 0.95, 1.1, 1.34, 1.4].map((t, i) => ['noise', 5200 - (i % 3) * 900, 2600, 0.07 + (i % 4) * 0.02, t, 0.16]),
    page: [['noise', 900, 5000, 0.22, 0, 0.3], ['noise', 4200, 500, 0.3, 0.16, 0.25]],
    coins: [0, 0.16, 0.3, 0.52].flatMap((t, i) => [['triangle', 2600 + i * 170, 2500 + i * 170, 0.12, t, 0.22], ['sine', 4100 - i * 210, 4000 - i * 210, 0.2, t + 0.01, 0.12]]),
    glass: [['sine', 2093, 2080, 0.5, 0, 0.2], ['sine', 3322, 3310, 0.35, 0.02, 0.12], ['sine', 1760, 1750, 0.6, 0.19, 0.16]],
    thud: [['sine', 90, 34, 0.5, 0, 1], ['noise', 260, 60, 0.3, 0, 0.5]],
    bell: [['sine', 196, 194, 4, 0, 0.5], ['sine', 466, 462, 2.6, 0, 0.22], ['sine', 742, 738, 1.6, 0, 0.12]],
    hit: [['noise', 900, 180, 0.16, 0, 0.9], ['square', 170, 55, 0.14, 0, 0.45]],
    hurt: [['noise', 420, 90, 0.24, 0, 0.9], ['sawtooth', 130, 45, 0.26, 0, 0.5]],
    block: [['triangle', 620, 420, 0.18, 0, 0.7], ['square', 1240, 900, 0.07, 0, 0.18]],
    perfect: [['triangle', 880, 880, 0.12, 0, 0.6], ['triangle', 1320, 1320, 0.22, 0.09, 0.6]],
    miss: [['noise', 2400, 500, 0.18, 0, 0.35]],
    magic: [['sine', 240, 920, 0.45, 0, 0.5], ['sine', 362, 1380, 0.45, 0.05, 0.3]],
    rift: [['sawtooth', 70, 640, 0.4, 0, 0.5], ['noise', 300, 4200, 0.45, 0.05, 0.6], ['square', 110, 36, 0.5, 0.4, 0.5]],
    heal: [['sine', 520, 520, 0.14, 0, 0.5], ['sine', 660, 660, 0.14, 0.1, 0.5], ['sine', 780, 780, 0.24, 0.2, 0.5]],
    victory: [['square', 392, 392, 0.15, 0, 0.3], ['square', 523, 523, 0.15, 0.15, 0.3], ['square', 659, 659, 0.15, 0.3, 0.3], ['square', 784, 784, 0.5, 0.45, 0.3]],
    defeat: [['triangle', 330, 311, 0.35, 0, 0.6], ['triangle', 262, 247, 0.35, 0.35, 0.6], ['triangle', 196, 98, 0.9, 0.7, 0.6]]
};

class GameAudio {
    constructor() {
        this.volume = { music: 0.5, sfx: 0.5 };
        try { Object.assign(this.volume, JSON.parse(localStorage.getItem('sota_volume')) || {}); } catch { /* defaults */ }
        this.tracks = {};
        this.files = {};
        this.wanted = null;
        this.ambience = {};            // name -> { gain, stop() }
        this.wantedAmbience = [];
        this.unlocked = false;

        // Browsers only allow sound after the player clicks or presses a key.
        const unlock = () => {
            if (this.unlocked) return;
            this.unlocked = true;
            if (this.wanted) this.playMusic(this.wanted);
            this.setAmbience(this.wantedAmbience);
        };
        document.addEventListener('pointerdown', unlock);
        document.addEventListener('keydown', unlock);
    }

    setVolume(kind, value) {
        this.volume[kind] = Math.max(0, Math.min(1, value));
        if (kind === 'music') Object.values(this.tracks).forEach((t) => { t.volume = this.volume.music; });
        if (this.ambienceOut) this.ambienceOut.gain.value = this.volume.sfx;
        try { localStorage.setItem('sota_volume', JSON.stringify(this.volume)); } catch { /* not saved */ }
    }

    /** name: 'explore' | 'battle' | null for no music */
    playMusic(name) {
        this.wanted = name;
        if (!name) { Object.values(this.tracks).forEach((t) => t.pause()); return; }
        if (!this.unlocked || !MUSIC[name]) return;
        for (const [key, track] of Object.entries(this.tracks)) if (key !== name) track.pause();
        if (!this.tracks[name]) {
            this.tracks[name] = new Audio(asset(MUSIC[name]));
            this.tracks[name].loop = true;
        }
        const track = this.tracks[name];
        track.volume = this.volume.music;
        if (track.paused) {
            if (name === 'battle') track.currentTime = 0;
            track.play().catch(() => {});
        }
    }

    play(name) {
        if (!this.unlocked || this.volume.sfx === 0) return;
        if (SFX_FILES[name]) {
            this.files[name] ||= new Audio(asset(SFX_FILES[name]));
            const clip = this.files[name].cloneNode();
            clip.volume = this.volume.sfx;
            clip.play().catch(() => {});
        } else if (SFX_SYNTH[name]) {
            this.synth(SFX_SYNTH[name]);
        }
    }

    context() {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        this.ctx ||= new Ctx();
        this.ctx.resume?.();
        return this.ctx;
    }

    // ---------- background sounds: wind, fire, rain, heartbeat, drone ----------
    /** Fade to exactly these sounds. Ones already playing carry on without a restart. */
    setAmbience(names) {
        const cut = names.includes('cut');          // stop at once, as if somebody had shut a door
        names = names.filter((name) => name !== 'cut');
        this.wantedAmbience = names;
        if (!this.unlocked) return;
        const ctx = names.length || Object.keys(this.ambience).length ? this.context() : null;
        if (!ctx) return;
        if (!this.ambienceOut) {
            this.ambienceOut = ctx.createGain();
            this.ambienceOut.gain.value = this.volume.sfx;
            this.ambienceOut.connect(ctx.destination);
        }
        for (const [name, bed] of Object.entries(this.ambience)) {
            if (names.includes(name)) continue;
            bed.gain.gain.setTargetAtTime(0, ctx.currentTime, cut ? 0.02 : 0.5);
            setTimeout(bed.stop, cut ? 300 : 2500);
            delete this.ambience[name];
        }
        for (const name of names) {
            if (this.ambience[name]) continue;
            const gain = ctx.createGain();
            gain.gain.value = 0;
            gain.gain.setTargetAtTime(1, ctx.currentTime, 0.9);
            gain.connect(this.ambienceOut);
            this.ambience[name] = { gain, stop: this.makeAmbience(ctx, name, gain) };
        }
    }

    /** Starts one background sound and returns the function that stops it. */
    makeAmbience(ctx, name, out) {
        if (AMBIENCE_FILES[name]) {
            const audio = new Audio(asset(AMBIENCE_FILES[name]));
            audio.loop = true;
            ctx.createMediaElementSource(audio).connect(out);
            audio.play().catch(() => {});
            return () => audio.pause();
        }
        const parts = [];
        const level = (value, to = out) => { const g = ctx.createGain(); g.gain.value = value; g.connect(to); return g; };
        const tone = (type, hz, to) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = hz; o.connect(to); o.start(); parts.push(o); return o; };
        const noise = (type, hz, q, to) => {
            const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.loop = true;
            const filter = ctx.createBiquadFilter();
            filter.type = type;
            filter.frequency.value = hz;
            filter.Q.value = q;
            source.connect(filter).connect(to);
            source.start();
            parts.push(source);
            return filter;
        };
        let timer;
        const every = (ms, fn) => { fn(); timer = setInterval(fn, ms); };
        const hit = (hz, length, loud, delay = 0) => {
            const t = ctx.currentTime + delay, g = level(0), o = ctx.createOscillator();
            g.gain.setValueAtTime(loud, t);
            g.gain.exponentialRampToValueAtTime(0.0001, t + length);
            o.frequency.setValueAtTime(hz, t);
            o.frequency.exponentialRampToValueAtTime(hz * 0.5, t + length);
            o.connect(g);
            o.start(t);
            o.stop(t + length);
        };

        if (name === 'wind') {
            const g = level(0.26), f = noise('bandpass', 420, 1.6, g);
            tone('sine', 0.09, level(210, f.frequency));      // slow gusts
            tone('sine', 0.23, level(0.1, g.gain));
        } else if (name === 'drone') {
            const f = ctx.createBiquadFilter();
            f.type = 'lowpass';
            f.frequency.value = 170;
            f.connect(level(0.2));
            [41.2, 41.7, 61.9, 87.6].forEach((hz) => tone('sawtooth', hz, f));
            tone('sine', 0.05, level(70, f.frequency));
        } else if (name === 'clock') {
            let tick = false;
            every(1400, () => { tick = !tick; hit(tick ? 1250 : 980, 0.05, 0.16); hit(tick ? 210 : 170, 0.07, 0.2); });
        } else if (name === 'rain') {
            noise('highpass', 2600, 0.4, level(0.07));
            noise('bandpass', 700, 0.5, level(0.05));
        } else if (name === 'fire') {
            noise('lowpass', 240, 0.5, level(0.22));
            const snap = level(0), f = noise('bandpass', 2400, 0.8, snap);
            every(90, () => {
                if (Math.random() > 0.3) return;
                const t = ctx.currentTime;
                f.frequency.setValueAtTime(1400 + Math.random() * 2600, t);
                snap.gain.setValueAtTime(0.08 + Math.random() * 0.3, t);
                snap.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
            });
        } else if (name === 'hush') {                       // a crowd that is not breathing: the ringing in your own ears
            [3170, 3178].forEach((hz) => tone('sine', hz, level(0.006)));
            tone('sine', 55, level(0.09));
            tone('sine', 55.6, level(0.09));
            noise('lowpass', 130, 0.4, level(0.12));
        } else if (name === 'drip') {                       // water coming off the roofs
            noise('bandpass', 950, 0.6, level(0.03));
            every(430, () => { if (Math.random() < 0.6) hit(900 + Math.random() * 900, 0.07 + Math.random() * 0.06, 0.05 + Math.random() * 0.12, Math.random() * 0.3); });
        } else if (name === 'creak') {                      // a sign swinging on its hooks
            let back = false;
            every(3100, () => {
                back = !back;
                const t = ctx.currentTime + Math.random() * 0.4, g = level(0), o = ctx.createOscillator(), f = ctx.createBiquadFilter();
                f.type = 'bandpass'; f.frequency.value = back ? 760 : 980; f.Q.value = 7;
                o.type = 'sawtooth';
                o.frequency.setValueAtTime(back ? 61 : 78, t);
                o.frequency.linearRampToValueAtTime(back ? 84 : 58, t + 0.9);
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(0.65, t + 0.3);
                g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
                o.connect(f).connect(g);
                o.start(t);
                o.stop(t + 1);
            });
        } else if (name === 'voices' || name === 'crowd') { // people talking, too far away to make out the words
            const many = name === 'crowd';
            noise('bandpass', 380, 0.8, level(many ? 0.16 : 0.05));
            every(many ? 150 : 420, () => { if (Math.random() < 0.7) hit(120 + Math.random() * 190, 0.1 + Math.random() * 0.12, many ? 0.07 : 0.05, Math.random() * 0.2); });
            if (many) every(2600, () => { if (Math.random() < 0.5) hit(1500 + Math.random() * 900, 0.05, 0.06); });      // a mug on a table
        } else if (name === 'upstairs') {                   // somebody crosses a room, and stops
            every(9000, () => { for (let i = 0; i < 6; i++) { hit(74 - (i % 2) * 8, 0.2, 0.34, 1.5 + i * 0.68); hit(190, 0.05, 0.05, 1.52 + i * 0.68); } });
        } else if (name === 'heartbeat') {
            every(1250, () => { hit(62, 0.2, 0.9); hit(50, 0.26, 0.65, 0.27); });
        }
        return () => { clearInterval(timer); parts.forEach((p) => p.stop()); out.disconnect(); };
    }

    synth(layers) {
        if (!this.context()) return;
        for (const [wave, from, to, length, delay, loud, swell] of layers) {
            const start = this.ctx.currentTime + delay;
            const gain = this.ctx.createGain();
            const peak = loud * this.volume.sfx * 0.5;
            if (swell) {
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(peak, start + swell);
            } else gain.gain.setValueAtTime(peak, start);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
            gain.connect(this.ctx.destination);

            let source;
            if (wave === 'noise') {
                const buffer = this.ctx.createBuffer(1, Math.ceil(this.ctx.sampleRate * length), this.ctx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
                source = this.ctx.createBufferSource();
                source.buffer = buffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(from, start);
                filter.frequency.exponentialRampToValueAtTime(to, start + length);
                source.connect(filter).connect(gain);
            } else {
                source = this.ctx.createOscillator();
                source.type = wave;
                source.frequency.setValueAtTime(from, start);
                source.frequency.exponentialRampToValueAtTime(to, start + length);
                source.connect(gain);
            }
            source.start(start);
            source.stop(start + length);
        }
    }
}

export default new GameAudio();