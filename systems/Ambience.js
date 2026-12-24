/**
 * Ambience.js - makes the background sounds: wind, fire, rain, a clock, a crowd, a heartbeat...
 * Which ones play is decided by the story ({ ambience: ['wind', 'drone'] }) and by GameAudio.js.
 */
import { asset } from './VisualAssets.js';
import { AMBIENCE_FILES } from '../data/sounds.js';

/** Starts one background sound and returns the function that stops it. */
export function makeAmbience(ctx, name, out) {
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
