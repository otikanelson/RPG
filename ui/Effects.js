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

let banners;
/** A larger message across the top of the picture. It stays long enough to be read. */
export function banner(text, kind, who) {
    if (!banners) {
        banners = document.createElement('div');
        banners.className = 'mood-banners';
        banners.setAttribute('role', 'status');
    }
    (document.querySelector('.stage') || document.body).appendChild(banners);
    const el = document.createElement('div');
    el.className = `mood-banner ${kind}`;
    el.dataset.who = who;
    banners.querySelector(`[data-who="${who}"]`)?.remove();      // one message per person at a time
    const face = VISUAL_ASSETS.FACES[who];
    el.innerHTML = `${face ? `<img src="${face}" alt="">` : ''}<span></span>`;
    el.querySelector('span').textContent = text;
    banners.appendChild(el);
    gameAudio.play(kind === 'grudge' ? 'thud' : 'heal');
    setTimeout(() => el.remove(), 7000);
}