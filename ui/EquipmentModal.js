/**
 * EquipmentModal.js - Equipment & Inventory window.
 * Click (or tap) an item to equip, unequip or drink it. Dragging still works too.
 */
import gameLogic from '../core/GameLogic.js';
import gameAudio from '../systems/GameAudio.js';
import { getItem, itemArt } from '../data/ItemRegistry.js';

const $ = (id) => document.getElementById(id);
const SLOTS = { head: 'Head', chest: 'Chest', accessory: 'Accessory' };

class EquipmentModal {
    init() {
        this.modal = $('equipmentModal');
        this.modal.querySelector('.equipment-modal-close').addEventListener('click', () => this.close());
        $('equippedBox').addEventListener('click', () => this.open());

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) return this.close();
            const card = e.target.closest('.equipment-item');
            if (card) this.use(card.dataset.item);
            if (e.target.closest('[data-unequip-armor]')) {
                Object.keys(SLOTS).forEach((s) => gameLogic.unequipArmor(s));
                this.render();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
            const card = e.target.closest?.('.equipment-item');
            if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this.use(card.dataset.item); }
        });

        this.modal.addEventListener('dragstart', (e) => {
            const card = e.target.closest('.equipment-item');
            if (card) e.dataTransfer.setData('text/plain', card.dataset.item);
        });
        for (const zone of this.modal.querySelectorAll('.equipped-zone')) {
            zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('drag-over'); });
            zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const id = e.dataTransfer.getData('text/plain');
                if (!gameLogic.has(id)) return;
                if (gameLogic.equip(id)) gameAudio.play('block');
                this.render();
            });
        }
    }

    open() {
        if (document.body.classList.contains('in-battle')) return;   // gear is set before a fight
        this.message('');
        this.render();
        this.modal.classList.add('active');
    }

    close() { this.modal.classList.remove('active'); }

    message(text) { $('equipmentMessage').textContent = text || 'Click an item to equip it or drink it.'; }

    use(id) {
        const item = getItem(id);
        if (item.type === 'weapon') {
            if (gameLogic.equip(id)) { gameAudio.play('block'); this.message(`${item.name} equipped.`); }
        } else if (item.type === 'armor') {
            const worn = gameLogic.inventory.equippedArmor[item.slot] === id;
            if (worn) gameLogic.unequipArmor(item.slot); else gameLogic.equip(id);
            gameAudio.play('block');
            this.message(worn ? `${item.name} taken off.` : `${item.name} equipped.`);
        } else if (item.type === 'consumable') {
            if (item.effect.type !== 'heal') this.message('That only works during a battle.');
            else {
                const healed = gameLogic.drink(id);
                if (healed) gameAudio.play('heal');
                this.message(healed ? `You drink it. +${healed} health.` : 'You are already at full health.');
            }
        } else if (item.opens) {                       // the journal: wait until this click is over, or it would close again
            this.close();
            setTimeout(() => document.dispatchEvent(new CustomEvent(`open-${item.opens}`)));
            return;
        } else this.message(item.description);
        this.render();
    }

    card(id, equipped, note = '') {
        const item = getItem(id);
        const stat = item.type === 'weapon' ? `Damage ${item.damage}`
            : item.type === 'armor' ? (item.defense ? `Defense ${item.defense}` : `Dodge +${Math.round(item.evasion * 100)}%`)
            : item.effect?.type === 'heal' ? `Heals ${item.effect.value}` : item.effect ? `Damage +${item.effect.value}` : '';
        return `<div class="equipment-item ${equipped ? 'equipped' : ''}" data-item="${id}" draggable="true" role="button" tabindex="0" title="${item.description}">
            ${itemArt(item, 'equipment-item-img')}<div class="equipment-item-name">${item.name}</div>
            <div class="equipment-item-stats">${stat}${note ? ` <span>${note}</span>` : ''}</div></div>`;
    }

    render() {
        const inv = gameLogic.inventory;
        const empty = (text) => `<div class="equipment-empty">${text}</div>`;
        const worn = Object.values(inv.equippedArmor);
        const potions = Object.keys(inv.consumables).filter((id) => inv.consumables[id] > 0);

        $('weaponsGrid').innerHTML = inv.weapons.map((id) => this.card(id, id === inv.equippedWeapon)).join('');
        $('armorGrid').innerHTML = inv.armor.map((id) => this.card(id, worn.includes(id))).join('') || empty('No armor yet');
        $('consumablesGrid').innerHTML = potions.map((id) => this.card(id, false, `x${inv.consumables[id]}`)).join('') || empty('No potions');
        $('questGrid').innerHTML = inv.quest.map((id) => this.card(id, false)).join('') || empty('Nothing yet');
        $('equippedWeaponZone').innerHTML = this.card(inv.equippedWeapon, true);
        $('equippedArmorZone').innerHTML = Object.entries(SLOTS).map(([slot, label]) => (inv.equippedArmor[slot]
            ? this.card(inv.equippedArmor[slot], true)
            : `<div class="equipment-empty armor-slot-empty"><div class="armor-slot-label">${label}</div><div>Empty</div></div>`)).join('');
    }
}

export default new EquipmentModal();
