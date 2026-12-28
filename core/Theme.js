/**
 * Theme.js - the colour of the dark behind everything (--darkness in styles/base.css), and of what you say.
 * The player picks it in Settings.
 *
 * The style files hold every blue and purple as "original colour + --theme-shift degrees", so one
 * number turns the whole game. Pictures, gold, health and warnings keep their own colours.
 */
const KEY = 'sota_theme';
const ORIGINAL_HUE = 212;            // the blue the game was drawn in
const ORIGINAL_SAT = 0.72;

export const THEMES = {
    Purple: '#9b5de5', Blue: '#4a90e2', Green: '#3fae6b', Teal: '#2fb5b0',
    Red: '#d9433f', Rose: '#e0679b', Amber: '#d99a2b', Ash: '#8a8f98'
};

/** Drawn by hand instead of worked out: the violet of the splash screen, and the first blue of the game. */
const EXACT = {
    [THEMES.Purple]: { shift: 48, sat: 1, spread: 0.15 },      // the default. The same numbers are in styles/base.css
    [THEMES.Blue]: { shift: 0, sat: 1, spread: 1 }
};

/** How far a colour is from the original blue: { shift, sat }. */
function measure(color) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b), range = max - min;
    const light = (max + min) / 2;
    const sat = range ? range / (1 - Math.abs(2 * light - 1)) : 0;
    const hue = !range ? ORIGINAL_HUE
        : max === r ? 60 * (((g - b) / range + 6) % 6)
        : max === g ? 60 * ((b - r) / range + 2)
        : 60 * ((r - g) / range + 4);
    return { shift: Math.round(hue - ORIGINAL_HUE), sat: Math.round(Math.min(1.2, sat / ORIGINAL_SAT) * 100) / 100 };
}

function saved() {
    try { return JSON.parse(localStorage.getItem(KEY))?.color || THEMES.Purple; } catch { return THEMES.Purple; }
}

export function setTheme(color) {
    const { shift, sat, spread } = EXACT[color] || { ...measure(color), spread: 0.3 };
    document.documentElement.style.setProperty('--theme-shift', shift);
    document.documentElement.style.setProperty('--theme-sat', sat);
    document.documentElement.style.setProperty('--theme-spread', spread);
    try { localStorage.setItem(KEY, JSON.stringify({ color, shift, sat, spread })); } catch { /* not saved */ }
}

/** Add the colour choices to a settings window. */
export function addThemePicker(box) {
    if (!box) return;
    box.insertAdjacentHTML('beforeend', `<h4>Color</h4>
        <div class="theme-picker">
            ${Object.entries(THEMES).map(([name, color]) => `<button type="button" class="theme-swatch" data-color="${color}" style="background:${color}" title="${name}" aria-label="${name}"></button>`).join('')}
            <label class="theme-own" title="Any color you like">Your own <input type="color" aria-label="Your own color"></label>
        </div>`);
    const picker = box.querySelector('.theme-picker');
    const own = picker.querySelector('input');
    const mark = (color) => {
        own.value = color;
        const swatches = [...picker.querySelectorAll('.theme-swatch')];
        swatches.forEach((s) => s.classList.toggle('chosen', s.dataset.color === color));
        picker.querySelector('.theme-own').classList.toggle('chosen', !swatches.some((s) => s.dataset.color === color));
    };
    const choose = (color) => { setTheme(color); mark(color); };
    picker.addEventListener('click', (e) => { const s = e.target.closest('.theme-swatch'); if (s) choose(s.dataset.color); });
    own.addEventListener('input', () => choose(own.value));
    mark(saved());
}
