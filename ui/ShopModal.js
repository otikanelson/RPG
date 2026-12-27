/**
 * ShopModal.js - the merchant's window. Buying goes through GameLogic.buy().
 */
import gameLogic from '../core/GameLogic.js';
import gameAudio from '../systems/GameAudio.js';
import { getItem, itemArt, MERCHANT_STOCK } from '../data/ItemRegistry.js';

class ShopModal {
    init() {
        this.el = document.createElement('div');
        this.el.id = 'shopModal';
        this.el.className = 'shop-modal-overlay';
        this.el.innerHTML = `
            <div class="shop-modal-container" role="dialog" aria-modal="true" aria-label="Shop">
                <div class="shop-header">
                    <div class="shop-title-area"><h2 id="shopkeeperName"></h2><p id="shopkeeperDialogue" class="shop-bubble"></p></div>
                    <button class="shop-close-x" aria-label="Leave the shop window">&times;</button>
                </div>
                <div class="shop-navigation-tabs">
                    <button class="shop-tab active" data-tab="all">All Items</button>
                    <button class="shop-tab" data-tab="weapon">Weapons ⚔️</button>
                    <button class="shop-tab" data-tab="armor">Armor 🛡️</button>
                    <button class="shop-tab" data-tab="consumable">Potions 🧪</button>
                </div>
                <div class="shop-items-grid"></div>
                <div class="shop-footer-bar">
                    <div class="player-gold-display">Your Wallet: <span id="shopPlayerGold"></span> Gold</div>
                    <div class="shop-feedback" role="status"></div>
                </div>
            </div>`;
        document.body.appendChild(this.el);
        this.feedback = this.el.querySelector('.shop-feedback');

        this.el.addEventListener('click', (e) => {
            if (e.target === this.el || e.target.closest('.shop-close-x')) return this.close();
            const tab = e.target.closest('.shop-tab');
            if (tab) { this.tab = tab.dataset.tab; this.render(); }
            const buy = e.target.closest('.shop-buy-action-btn');
            if (buy) this.buy(buy.dataset.key);
        });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); });
    }

    /** Resolves when the player closes the window, with { bought, couldBuy }. */
    open(merchant) {
        this.merchant = MERCHANT_STOCK[merchant];
        this.tab = 'all';
        this.bought = false;
        this.feedback.textContent = '';
        this.el.querySelector('#shopkeeperName').textContent = this.merchant.name;
        this.el.querySelector('#shopkeeperDialogue').textContent = `"${this.merchant.greeting(gameLogic)}"`;
        this.render();
        this.el.classList.add('open');
        return new Promise((resolve) => { this.resolve = resolve; });
    }

    close() {
        this.el.classList.remove('open');
        const couldBuy = Boolean(this.merchant?.items.map(getItem).some((i) => gameLogic.price(i.id) <= gameLogic.stats.gold && !gameLogic.withheld(i.id) && (i.type === 'consumable' || !gameLogic.has(i.id))));
        this.resolve?.({ bought: this.bought, couldBuy });
        this.resolve = null;
    }

    buy(id) {
        const result = gameLogic.buy(id);
        if (result.success) this.bought = true;
        const better = result.success && ((result.item.type === 'weapon' && result.item.damage > gameLogic.weapon.damage) || result.item.type === 'armor');
        if (better) gameLogic.equip(id);
        gameAudio.play(result.success ? 'block' : 'miss');
        this.feedback.className = `shop-feedback ${result.success ? 'ok' : 'bad'}`;
        this.feedback.textContent = result.success ? `${result.item.name} bought${better ? ' and equipped' : ''}!` : result.error;
        this.render();
    }

    render() {
        this.el.querySelector('#shopPlayerGold').textContent = gameLogic.stats.gold;
        this.el.querySelectorAll('.shop-tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === this.tab));
        this.el.querySelector('.shop-items-grid').innerHTML = this.merchant.items.map(getItem)
            .filter((i) => this.tab === 'all' || i.type === this.tab)
            .map((i) => {
                const stat = i.type === 'weapon' ? `Damage ${i.damage}` : i.type === 'armor' ? `Defense ${i.defense}` : i.effect.type === 'heal' ? `Restores ${i.effect.value}` : `+${i.effect.value} damage`;
                const owned = i.type !== 'consumable' && gameLogic.has(i.id);
                const refused = gameLogic.withheld(i.id);
                const price = gameLogic.price(i.id);
                const grudge = !owned && !refused && price > i.cost ? ` <em class="shop-grudge">It was ${i.cost} gold. ${gameLogic.seller(i.id)} has put the price up for you.</em>` : '';
                const label = owned ? 'Owned' : i.missing?.(gameLogic) ? 'None left' : refused ? '🔒 Refused' : `Buy for ${price}g`;
                const have = i.type === 'consumable' && gameLogic.count(i.id) ? ` (you have ${gameLogic.count(i.id)})` : '';
                return `<div class="shop-item-card${refused ? ' refused' : ''}">${itemArt(i, 'shop-item-img')}
                    <div class="shop-item-details"><div class="shop-item-title">${i.name}${have}</div>
                    <div class="shop-item-stat-badge">${stat}</div><div class="shop-item-description">${refused || i.description}${grudge}</div></div>
                    <button class="shop-buy-action-btn" data-key="${i.id}" ${owned || refused || gameLogic.stats.gold < price ? 'disabled' : ''}>${label}</button></div>`;
            }).join('');
    }
}

export default new ShopModal();