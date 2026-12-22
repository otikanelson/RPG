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
// [wave, start Hz, end Hz, seconds, delay, loudness]
const SFX_SYNTH = {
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
        this.unlocked = false;

        // Browsers only allow sound after the player clicks or presses a key.
        const unlock = () => {
            if (this.unlocked) return;
            this.unlocked = true;
            if (this.wanted) this.playMusic(this.wanted);
        };
        document.addEventListener('pointerdown', unlock);
        document.addEventListener('keydown', unlock);
    }

    setVolume(kind, value) {
        this.volume[kind] = Math.max(0, Math.min(1, value));
        if (kind === 'music') Object.values(this.tracks).forEach((t) => { t.volume = this.volume.music; });
        try { localStorage.setItem('sota_volume', JSON.stringify(this.volume)); } catch { /* not saved */ }
    }

    playMusic(name) {
        this.wanted = name;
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

    synth(layers) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        this.ctx ||= new Ctx();
        this.ctx.resume?.();
        for (const [wave, from, to, length, delay, loud] of layers) {
            const start = this.ctx.currentTime + delay;
            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(loud * this.volume.sfx * 0.5, start);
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
