/**
 * BattlePreparation.js - the "Prepare for Battle" window: weapon, armor and stance.
 * A sensible stance is already picked, so the player can also just press Ready.
 */
import gameLogic from '../core/GameLogic.js';
import { getItem, itemArt } from '../data/ItemRegistry.js';
import { STANCES, WEAPON_STANCE, ACTIONS } from './BattleCalculations.js';

class BattlePreparation {
    init() {
        this.modal = document.createElement('div');
        this.modal.className = 'battle-prep-modal';
        this.modal.innerHTML = `
            <div class="modal-content" role="dialog" aria-modal="true" aria-label="Prepare for Battle">
                <div class="modal-header"><h2>Prepare for Battle</h2></div>
                <div class="modal-tabs">
                    <button class="tab-btn" data-tab="weapons">Weapon</button>
                    <button class="tab-btn" data-tab="armor">Armor</button>
                    <button class="tab-btn" data-tab="stance">Stance</button>
                    <button class="tab-btn" data-tab="guide">How to fight</button>
                </div>
                <div class="prep-body"></div>
                <div class="modal-footer">
                    <span class="prep-summary"></span>
                    <button class="ready-btn">Ready for Battle</button>
                </div>
            </div>`;
        document.body.appendChild(this.modal);
        this.body = this.modal.querySelector('.prep-body');
        this.modal.querySelectorAll('.tab-btn').forEach((b) => b.addEventListener('click', () => { this.tab = b.dataset.tab; this.render(); }));
        this.modal.querySelector('.ready-btn').addEventListener('click', () => this.finish());
        this.body.addEventListener('click', (e) => this.onPick(e.target.closest('.item-card')));
        this.body.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.onPick(e.target.closest('.item-card')); }
        });
    }

    /** Resolves with the chosen stance. */
    open(calc) {
        this.calc = calc;
        this.stancePicked = false;
        this.stance = calc.bestStance(gameLogic.weapon.weaponType);
        this.tab = gameLogic.tally.fights === 0 ? 'guide' : 'weapons';
        this.modal.classList.add('open');
        this.render();
        this.modal.querySelector('.ready-btn').focus();
        return new Promise((resolve) => { this.resolve = resolve; });
    }

    finish() {
        this.modal.classList.remove('open');
        this.resolve?.(this.stance);
        this.resolve = null;
    }

    onPick(card) {
        if (!card) return;
        if (card.dataset.stance) {
            this.stance = card.dataset.stance;
            this.stancePicked = true;
        } else if (card.dataset.item) {
            const item = getItem(card.dataset.item);
            if (item.type === 'armor' && gameLogic.inventory.equippedArmor[item.slot] === item.id) gameLogic.unequipArmor(item.slot);
            else gameLogic.equip(item.id);
            if (!this.stancePicked) this.stance = this.calc.bestStance(gameLogic.weapon.weaponType);
        }
        this.render();
    }

    itemCard(id, equipped) {
        const item = getItem(id);
        const line = item.type === 'weapon' ? `Damage ${item.damage}`
            : [item.defense ? `Defense ${item.defense}` : '', item.evasion ? `Dodge +${Math.round(item.evasion * 100)}%` : ''].filter(Boolean).join(', ');
        return `<div class="item-card ${equipped ? 'equipped' : ''}" data-item="${id}" role="button" tabindex="0" aria-pressed="${equipped}">
            <h3>${item.name}</h3>${itemArt(item, 'prep-item-img')}<p><strong>${line}</strong></p><p>${item.description}</p></div>`;
    }

    stanceCard(key) {
        const stance = STANCES[key];
        const match = WEAPON_STANCE[gameLogic.weapon.weaponType][key];
        const [tone, label] = match > 1.05 ? ['good', 'Excellent match'] : match >= 1 ? ['fair', 'Good match'] : ['poor', 'Poor match'];
        return `<div class="item-card stance-card ${this.stance === key ? 'equipped' : ''}" data-stance="${key}" role="button" tabindex="0" aria-pressed="${this.stance === key}">
            <h3>${stance.name}</h3><p>${stance.description}</p>
            <ul>${stance.actions.map((a) => `<li><strong>${a}</strong> ${ACTIONS[a].hint}</li>`).join('')}</ul>
            <p class="match-${tone}">${label} with ${gameLogic.weapon.name}</p></div>`;
    }

    guide() {
        const dear = (gameLogic.flag('difficulty') || 'hard') !== 'hard' || gameLogic.nudge > 0;
        return `<div class="battle-guide">
            <p><strong>1. Read the move.</strong> When the enemy leads, it shows what it is about to do. Learn a move once and its type is named for you after that.</p>
            <p><strong>2. Give the right answer.</strong></p>
            <table>
                <tr><td>Heavy attack</td><td>Block</td><td>Hardened guard</td><td>Heavy Slash</td></tr>
                <tr><td>Precise attack</td><td>Parry</td><td>Angled guard</td><td>Deep Thrust</td></tr>
                <tr><td>Sweeping attack</td><td>Dodge</td><td>Shifting guard</td><td>Quick Slice</td></tr>
            </table>
            <p><strong>3. Change stance to reach it.</strong> No stance has every answer. ${dear ? 'Switching takes your whole turn, so choose your moment.' : 'Switching is free when you lead and costs 1 Focus when you are responding.'}</p>
            <p><strong>4. Build Focus.</strong> Perfect answers fill it. At 3, the amulet lets you use a Rift Strike that cannot miss.</p>
            <p>If the enemy casts, attack to interrupt. Using an item takes your turn, so it is safest when you lead.</p></div>`;
    }

    render() {
        const { inventory } = gameLogic;
        this.modal.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === this.tab));
        const views = {
            weapons: () => `<div class="items-grid">${inventory.weapons.map((id) => this.itemCard(id, inventory.equippedWeapon === id)).join('')}</div>`,
            armor: () => `<div class="items-grid">${inventory.armor.map((id) => this.itemCard(id, Object.values(inventory.equippedArmor).includes(id))).join('')}</div>`,
            stance: () => `<div class="items-grid stance-grid">${Object.keys(STANCES).map((k) => this.stanceCard(k)).join('')}</div>`,
            guide: () => this.guide()
        };
        this.body.innerHTML = views[this.tab]();
        this.modal.querySelector('.prep-summary').textContent = `${gameLogic.weapon.name}, ${STANCES[this.stance].name} stance, defense ${gameLogic.defense}`;
    }
}

export default new BattlePreparation();
