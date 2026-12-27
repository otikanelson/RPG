/**
 * StatsPanel.js - the bar along the bottom: health, level, gold, weapon and potions.
 * It redraws itself whenever the player's state changes.
 */
import gameLogic, { XP_PER_LEVEL } from '../core/GameLogic.js';
import { getItem, itemArt } from '../data/ItemRegistry.js';

const $ = (id) => document.getElementById(id);

class StatsPanel {
    init() {
        gameLogic.onChange(() => this.render());
        this.render();
    }

    render() {
        const { health, maxHealth, gold, xp, level } = gameLogic.stats;
        const percent = Math.min(100, (health / maxHealth) * 100);
        $('healthBarFill').style.width = `${percent}%`;
        $('healthBarFill').classList.toggle('is-low', percent <= 30);
        $('healthValue').textContent = `${health}/${maxHealth}`;
        $('levelBarFill').style.width = `${(xp / XP_PER_LEVEL) * 100}%`;
        $('levelValue').textContent = level;
        $('goldValue').textContent = gold;

        const weapon = gameLogic.weapon;
        const potions = gameLogic.count('minor_health') + gameLogic.count('major_health');
        $('equippedBox').innerHTML = `
            <span>${itemArt(weapon, 'bar-icon')}<b class="weapon-name">${weapon.name}</b></span>
            <span>${itemArt(getItem('minor_health'), 'bar-icon')}x${potions}</span>`;
    }
}

export default new StatsPanel();
