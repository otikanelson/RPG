/**
 * CharacterComponent.js - the card in the left panel (character, monster or place).
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const INFO_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 512" class="info-icon" aria-hidden="true"><path d="M48 80a48 48 0 1 1 96 0A48 48 0 1 1 48 80zM0 224c0-17.7 14.3-32 32-32l64 0c17.7 0 32 14.3 32 32l0 224 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-192-32 0c-17.7 0-32-14.3-32-32z"/></svg>';

class CharacterComponent {
    constructor(data) {
        this.data = data;
        this.element = document.createElement('div');
        this.element.className = data.kind === 'location' ? 'location-display' : 'character-component';
        this.element.innerHTML = data.kind === 'location' ? this.locationHTML() : this.characterHTML();

        this.imageBox = this.element.querySelector('.character-image-container, .location-image-container');
        const description = this.element.querySelector('.character-description');
        this.element.querySelector('.character-info-btn')?.addEventListener('click', () => {
            description.hidden = !description.hidden;
        });
        // A missing picture falls back to the crest instead of a broken icon.
        this.element.querySelector('img').addEventListener('error', (e) => { e.target.src = VISUAL_ASSETS.UI.GEM; }, { once: true });
    }

    locationHTML() {
        const { name, image, description } = this.data;
        return `
            <div class="location-header"><h3 class="location-name">${name}</h3></div>
            <div class="location-image-container"><img class="location-image" src="${image}" alt="${name}"></div>
            <div class="location-description"><p class="location-description-text">${description}</p></div>`;
    }

    characterHTML() {
        const { name, image, description, bio, kind, level, rank, health, maxHealth } = this.data;
        const stats = kind === 'monster' ? `
            <div class="stat-row"><span class="stat-label">Level:</span><span class="stat-text-value">${level}</span></div>
            <div class="stat-row health-row">
                <span class="stat-label">Health:</span>
                <div class="stat-bar-container"><div class="stat-bar health-bar"><div class="stat-bar-fill health-fill" style="width:${(health / maxHealth) * 100}%"></div></div></div>
                <span class="stat-value health-value">${health}</span>
            </div>` : `
            <div class="stat-row"><span class="stat-label">Rank:</span><span class="stat-text-value rank-value">${rank}</span></div>`;
        return `
            <div class="character-header">
                <h3 class="character-name">${name}</h3>
                <button class="character-info-btn" aria-label="About ${name}">${INFO_ICON}</button>
            </div>
            <div class="character-description" hidden>
                <p class="character-description-text">${description}</p>
                <p class="character-bio">${bio || ''}</p>
            </div>
            <div class="character-display">
                <div class="character-image-container"><img class="character-image" src="${image}" alt="${name}"></div>
                <div class="character-stats-panel"><div class="stats-content">${stats}</div></div>
            </div>`;
    }

    setHealth(health, maxHealth) {
        const fill = this.element.querySelector('.health-fill');
        if (!fill) return;
        fill.style.width = `${(health / maxHealth) * 100}%`;
        this.element.querySelector('.health-value').textContent = health;
    }

    /** Restart a one-shot animation class on the picture. */
    animate(className) {
        this.imageBox.classList.remove(className);
        void this.imageBox.offsetWidth;
        this.imageBox.classList.add(className);
    }
}

export default CharacterComponent;
