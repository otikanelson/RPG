/** Effects.js - floating numbers, corner notices, and messages about how people feel. */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';
import gameAudio from '../systems/GameAudio.js';
import gameLogic from '../core/GameLogic.js';

export function floatText(host, text, kind) {
    if (!host) return;
    const el = document.createElement('span');
    el.className = `float-text float-text--${kind}`;
    el.textContent = text;
    el.style.left = `${35 + Math.random() * 30}%`;
    host.appendChild(el);
    setTimeout(() => el.remove(), 1400);
}

let stack;
export function notify(message, kind = 'success') {
    if (!stack) {
        stack = document.createElement('div');
        stack.className = 'notification-stack';
        stack.setAttribute('role', 'status');
        document.body.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = `notification ${kind}`;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3600);
}

// ---------- how people feel about you ----------
const MOOD_LINES = {
    Ragnor: ["Ragnor didn't like that. Weapons and armor will cost you more.", 'Ragnor has taken the big axe off the wall, and put his prices up.', 'Ragnor has had enough of you. His prices go up again.'],
    Eliza: ["Eliza didn't like that. Potions will cost you more.", 'Eliza has put the strong potions away, and the others cost more.', 'Eliza has had enough of you. Her prices go up again.']
};
/** The step somebody is on: 0 fine, 1 annoyed, 2 or more has started to refuse you things. */
export const moodStep = (amount) => Math.min(2, amount || 0);

/** Tell the player that somebody's feelings changed, and what it costs them. */
export function tellMood(changes) {
    for (const { who, before, now } of changes || []) {
        const lines = MOOD_LINES[who];
        if (now < before) { banner(now ? `${who} is a little less angry with you.` : `${who} has forgiven you.`, 'mended', who); continue; }
        banner(moodStep(before) >= 2 ? lines[2] : lines[moodStep(now) - 1], 'grudge', who);
    }
}

/**
 * An answer has made the game harder or easier. Only a tiny, faint note in the corner of the picture,
 * without a sound, for players who look closely. It is not one of the messages about how people feel.
 */
export function tellDifficulty(change) {
    if (change) faint(change > 0 ? 'difficulty increased' : 'difficulty reduced');
}
function faint(text) {
    document.querySelector('.difficulty-note')?.remove();
    const el = document.createElement('div');
    el.className = 'difficulty-note';
    el.textContent = text;
    (document.querySelector('.stage') || document.body).appendChild(el);
    setTimeout(() => el.remove(), 5000);
}

/** The first question decides how hard the game is. The same faint note says what it was set to. */
export function tellDifficultySet(name) { faint(`difficulty set: ${name}`); }

let banners;
/** A larger message across the top of the picture. It stays long enough to be read. */
export function banner(text, kind, who = kind) {
    if (!banners) {
        banners = document.createElement('div');
        banners.className = 'mood-banners';
        banners.setAttribute('role', 'status');
    }
    (document.querySelector('.stage') || document.body).appendChild(banners);
    const el = document.createElement('div');
    el.className = `mood-banner ${kind}`;
    // One message per person at a time.
    el.dataset.who = who;
    banners.querySelector(`[data-who="${el.dataset.who}"]`)?.remove();
    let mood = { mended: 'happy', grudge: 'cross' }[kind];
    if (who === 'Eliza' && mood === 'happy' && gameLogic.flag('tobin') !== 'saved') mood = '';    // nothing to smile about yet
    const face = VISUAL_ASSETS.FACES[`${who}:${mood}`] || VISUAL_ASSETS.FACES[who];
    el.innerHTML = `${face ? `<img src="${face}" alt="">` : ''}<span></span>`;
    el.querySelector('span').textContent = text;
    banners.appendChild(el);
    gameAudio.play(kind === 'grudge' ? 'thud' : 'heal');
    setTimeout(() => el.remove(), 9000);
}