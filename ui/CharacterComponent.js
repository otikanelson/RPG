/**
 * CharacterComponent.js - the large picture on the left, with a name and caption.
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const INFO_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 512" class="info-icon" aria-hidden="true"><path d="M48 80a48 48 0 1 1 96 0A48 48 0 1 1 48 80zM0 224c0-17.7 14.3-32 32-32l64 0c17.7 0 32 14.3 32 32l0 224 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-192-32 0c-17.7 0-32-14.3-32-32z"/></svg>';

class CharacterComponent {
    /** @param {{kind, name, image, description, bio?, rank?, focus?, mood?, cast?, lit?}} data   cast: people who are cut out, in front of the picture */
    constructor(data) {
        const { kind, name, image, description, bio, rank, focus, mood, cast = [], lit } = data;
        const place = kind === 'location';
        this.element = document.createElement('div');
        this.element.className = 'stage-card';
        // Places show their description; people keep theirs behind the info button.
        this.element.innerHTML = `
            <div class="stage-art${cast.length ? ' has-cast' : ''}"><img src="${image}" alt="${name}" ${focus ? `style="object-position: ${/ /.test(focus) ? focus : `center ${focus}`}"` : ''}>${cast.length ? `<div class="stage-cast n${cast.length}">${cast.map((src, i) => `<img src="${src}" alt=""${lit >= 0 && lit !== i ? ' class="unlit"' : ''}>`).join('')}</div>` : ''}</div>
            <div class="stage-caption">
                <div class="stage-title">
                    <h3 class="stage-name">${name}</h3>
                    ${rank ? `<span class="stage-rank${mood ? ` mood-${mood}` : ''}">${rank}</span>` : ''}
                    ${place ? '' : `<button type="button" class="character-info-btn" aria-label="About ${name}">${INFO_ICON}</button>`}
                </div>
                <p class="stage-about" ${place && description ? '' : 'hidden'}>${description}${bio ? `<em>${bio}</em>` : ''}</p>
            </div>`;

        this.imageBox = this.element.querySelector('.stage-art');
        const about = this.element.querySelector('.stage-about');
        this.element.querySelector('.character-info-btn')?.addEventListener('click', () => { about.hidden = !about.hidden; });
        // A missing picture falls back to the crest instead of a broken icon.
        this.element.querySelector('img').addEventListener('error', (e) => { e.target.src = VISUAL_ASSETS.UI.GEM; }, { once: true });
    }

    /** Change to another picture of the same monster. The old one fades out on top of the new one. */
    pose(src, kind) {
        const img = this.imageBox.querySelector('img:not(.old-pose)');
        if (img.src === src) return;
        this.imageBox.querySelectorAll('.old-pose').forEach((old) => old.remove());
        const old = img.cloneNode();
        old.className = 'old-pose';
        img.src = src;
        this.imageBox.append(old);
        setTimeout(() => old.remove(), 260);
        this.imageBox.dataset.pose = '';
        void this.imageBox.offsetWidth;
        this.imageBox.dataset.pose = kind;
    }

    /** Restart a one-shot animation class on the picture. */
    animate(className) {
        this.imageBox.classList.remove(className);
        void this.imageBox.offsetWidth;
        this.imageBox.classList.add(className);
    }
}

export default CharacterComponent;