/** Effects.js - floating numbers, corner notices, and messages about how people feel. */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';
import gameAudio from '../systems/GameAudio.js';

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
    Ragnor: ["Ragnor didn't like that.", 'Ragnor has taken the big axe off the wall. He will not sell it to you.', 'Ragnor has had enough of you.'],
    Eliza: ["Eliza didn't like that.", 'Eliza has put the strong potions away. She will not sell them to you.', 'Eliza has had enough of you.']
};
/** The step somebody is on: 0 fine, 1 annoyed, 2 or more has started to refuse you things. */
export const moodStep = (amount) => Math.min(2, amount || 0);

/** Tell the player that somebody's feelings changed, and what it costs them. */
export function tellMood(changes) {
    for (const { who, before, now } of changes || []) {
        const lines = MOOD_LINES[who];
        if (now < before) { if (before >= 1) banner(`${who} has forgiven you.`, 'mended', who); continue; }
        banner(moodStep(before) >= 2 ? lines[2] : lines[moodStep(now) - 1], 'grudge', who);
    }
}

/** Tell the player that an answer has made the game harder or easier. */
export function tellDifficulty(change) {
    if (change > 0) banner('Difficulty increased', 'harder');
    else if (change < 0) banner('Difficulty reduced', 'easier');
}

let banners;
/** A larger message above the story text, where the player is reading. It stays long enough to be read. */
export function banner(text, kind, who = kind) {
    if (!banners) {
        banners = document.createElement('div');
        banners.className = 'mood-banners';
        banners.setAttribute('role', 'status');
    }
    (document.querySelector('.story-panel') || document.body).prepend(banners);
    const el = document.createElement('div');
    el.className = `mood-banner ${kind}`;
    // One message per person at a time, and one about the difficulty.
    el.dataset.who = /harder|easier/.test(kind) ? 'difficulty' : who;
    banners.querySelector(`[data-who="${el.dataset.who}"]`)?.remove();
    const face = VISUAL_ASSETS.FACES[who];
    el.innerHTML = `${face ? `<img src="${face}" alt="">` : ''}${/harder|easier/.test(kind) ? `<b aria-hidden="true">${kind === 'harder' ? '▲' : '▼'}</b>` : ''}<span></span>`;
    el.querySelector('span').textContent = text;
    banners.appendChild(el);
    gameAudio.play(kind === 'grudge' || kind === 'harder' ? 'thud' : 'heal');
    setTimeout(() => el.remove(), 9000);
}