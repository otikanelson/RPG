/**
 * GameStorage.js - saving, loading and achievements.
 * Two slots: "auto" (written at the start of every scene) and "manual" (the Save button).
 */
import { TESTING } from './Switches.js';

const PREFIX = TESTING ? 'sota_test_' : 'sota_part1_';      // a test never touches the real save
const VERSION = 2;

const read = (key) => {
    try { return JSON.parse(localStorage.getItem(PREFIX + key)); } catch { return null; }
};
const write = (key, value) => {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; } catch { return false; }
};

class GameStorage {
    /** @param {{scene: string, place: string, state: object}} data */
    save(slot, data) {
        return write(slot, { version: VERSION, savedAt: Date.now(), ...data });
    }

    load(slot) {
        const data = read(slot);
        return data?.version === VERSION && data.scene && data.state ? data : null;
    }

    latest() {
        return ['auto', 'manual'].map((s) => this.load(s)).filter(Boolean)
            .sort((a, b) => b.savedAt - a.savedAt)[0] || null;
    }

    // ---------- the rewind list: only the last few scenes survive a refresh ----------
    past() { return read('past') || []; }
    keepPast(list) { write('past', list.slice(-25)); }

    // ---------- achievements (kept across playthroughs) ----------
    achievements() { return read('achievements') || []; }

    unlock(achievement) {
        const list = this.achievements();
        if (list.some((a) => a.id === achievement.id)) return false;
        write('achievements', [...list, { ...achievement, at: Date.now() }]);
        return true;
    }
}

export default new GameStorage();
