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
        // A full bar stays full until you sleep. +2 = two levels are waiting for you.
        const { waiting } = gameLogic;
        $('levelBarFill').style.width = `${Math.min(1, xp / XP_PER_LEVEL) * 100}%`;
        $('levelBarFill').classList.toggle('is-full', waiting > 0);
        $('levelValue').innerHTML = waiting ? `${level} <b class="level-waiting">+${waiting}</b>` : level;
        $('levelValue').title = waiting ? 'You go up a level when you sleep' : '';
        $('goldValue').textContent = gold;

        const weapon = gameLogic.weapon;
        const potions = gameLogic.count('minor_health') + gameLogic.count('major_health');
        $('equippedBox').innerHTML = `
            <span>${itemArt(weapon, 'bar-icon')}<b class="weapon-name">${weapon.name}</b></span>
            <span>${itemArt(getItem('minor_health'), 'bar-icon')}x${potions}</span>`;
    }
}

export default new StatsPanel();
