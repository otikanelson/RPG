/**
 * StatsPanel.js - the box at the bottom right: equipped weapon, or level / health / gold.
 * It redraws itself whenever the player's state changes.
 */
import gameLogic, { XP_PER_LEVEL } from '../core/GameLogic.js';
import { getItem, itemArt } from '../data/ItemRegistry.js';
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const $ = (id) => document.getElementById(id);

class StatsPanel {
    init() {
        this.showingStats = false;
        $('toggleBtn').addEventListener('click', () => this.show(!this.showingStats));
        gameLogic.onChange(() => this.render());
        this.show(false);
        this.render();
    }

    show(stats) {
        this.showingStats = stats;
        $('equippedContainer').style.display = stats ? 'none' : 'flex';
        $('playerStatsContainer').style.display = stats ? 'flex' : 'none';
        $('toggleBtn').title = stats ? 'Show equipment' : 'Show stats';
        $('toggleBtn').firstElementChild.src = stats ? VISUAL_ASSETS.UI.BACKPACK : VISUAL_ASSETS.UI.GEM;
    }

    render() {
        const { health, maxHealth, gold, xp, level } = gameLogic.stats;
        const percent = (health / maxHealth) * 100;
        $('healthBarFill').style.width = `${percent}%`;
        $('healthBarFill').classList.toggle('is-low', percent <= 30);
        $('healthValue').textContent = `${health}/${maxHealth}`;
        $('levelBarFill').style.width = `${(xp / XP_PER_LEVEL) * 100}%`;
        $('levelValue').textContent = level;
        $('goldValue').textContent = gold;

        const weapon = gameLogic.weapon;
        const potions = gameLogic.count('minor_health') + gameLogic.count('major_health');
        $('equippedBox').innerHTML = `
            <div class="equipped-item-display">${itemArt(weapon, 'equipped-weapon-img')}<div class="equipped-weapon-name">${weapon.name}</div></div>
            ${potions ? `<div class="equipped-item-display">${itemArt(getItem('minor_health'), 'equipped-potion-img')}<div class="equipped-potion-count">x${potions}</div></div>` : ''}`;
    }
}

export default new StatsPanel();
