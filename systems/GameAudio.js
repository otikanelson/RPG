/**
 * GameAudio.js - plays the music, the sound effects and the background sounds.
 * Music files load only when first needed. The sounds themselves are in data/sounds.js.
 */
import { asset } from './VisualAssets.js';
import { makeAmbience } from './Ambience.js';
import { MUSIC, MUSIC_INSTEAD, SFX_FILES, SFX_SYNTH } from '../data/sounds.js';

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

    /** name: one of MUSIC in data/sounds.js, or null for no music */
    playMusic(name) {
        this.asked = name;                                  // what the story wants
        if (name === 'explore' && this.dread) name = 'dread';
        if (!MUSIC[name]) name = MUSIC_INSTEAD[name] || null;
        this.wanted = name;
        if (!name) { Object.values(this.tracks).forEach((t) => this.fade(t, 0)); return; }
        if (!this.unlocked || !MUSIC[name]) return;
        for (const [key, track] of Object.entries(this.tracks)) if (key !== name) this.fade(track, 0);
        if (!this.tracks[name]) {
            this.tracks[name] = new Audio(asset(MUSIC[name]));
            this.tracks[name].loop = true;
        }
        const track = this.tracks[name];
        if (track.paused) {
            if (name === 'battle' || name === 'boss' || name === 'chapel') track.currentTime = 0;
            track.volume = 0;
            track.play().catch(() => {});
        }
        this.fade(track, 1);
    }

    /** Brings a track up (1) or down and off (0) over about a second. */
    fade(track, to) {
        clearInterval(track.fading);
        if (to === 0 && track.paused) return;
        track.fading = setInterval(() => {
            const goal = to * this.volume.music;
            const step = Math.max(0.01, this.volume.music / 20);
            const left = goal - track.volume;
            track.volume = Math.abs(left) <= step ? goal : track.volume + Math.sign(left) * step;
            if (track.volume !== goal) return;
            clearInterval(track.fading);
            if (to === 0) track.pause();
        }, 60);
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
        // Fire out in the wind is the town burning, not somebody's fireplace.
        if (names.includes('wind')) names = names.map((name) => (name === 'fire' ? 'blaze' : name));
        // 'drone' means that something is wrong: the darker music says it, so the made-up drone stays off.
        const dread = names.includes('drone');
        names = names.filter((name) => name !== 'drone');
        this.wantedAmbience = dread ? [...names, 'drone'] : names;
        if (dread !== this.dread) {
            this.dread = dread;
            if (this.asked === 'explore') this.playMusic('explore');
        }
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
            this.ambience[name] = { gain, stop: makeAmbience(ctx, name, gain) };
        }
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