/**
 * CharacterManager.js - who or what the left panel shows.
 * People and places come from here; monsters come straight from the battle.
 */
import CharacterComponent from '../ui/CharacterComponent.js';
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';
import { MONSTERS } from '../systems/BattleDialogue.js';
import { MAP_LOCATIONS } from '../data/MapData.js';

const C = VISUAL_ASSETS.CHARACTERS;

const CHARACTERS = {
    "V'ial Imdall": {
        name: "V'ial Imdall", image: C.VIAL_IMDALL, rank: 'Legendary',
        description: "A powerful archmage and Keeper of the city. V'ial Imdall bears the weight of countless centuries, his weathered face marked by the wisdom of ages. A hint of weariness shows in his ancient eyes, suggesting a burden of knowledge too heavy for most to bear.",
        bio: 'Tasked with maintaining peace in the realm. By his own account, not very good at it.'
    },
    Eliza: {
        name: 'Eliza', image: C.ELIZA, rank: 'Healer',
        description: "Ragnor's daughter. Hair the color of autumn leaves and hands that smell of healing herbs. She pulls strangers off the street and then argues with her father about the bill.",
        bio: 'Her brother Tobin went to the bazaar for bread the day the clocks stopped.'
    },
    MerchantRagnor: {
        name: 'Merchant Ragnor', image: C.MERCHANT_RAGNOR, rank: 'Common',
        description: "A cunning merchant whose wretched appearance conceals his sharp business sense. Despite his diminutive stature, Ragnor's presence fills any room he occupies, and so does his voice.",
        bio: 'A shrewd dealer in weapons and potions. Refunds are a myth.'
    },
    Sylas: {
        name: 'Sylas', image: C.SYLAS, rank: 'Rare',
        description: "A shadow walker and master of the bazaar's hidden paths. His easy smile belies both his skills and the true extent of his knowledge. Every word he speaks seems carefully chosen, every gesture calculated.",
        bio: 'A thief with intimate knowledge of the bazaar, and a price for sharing it.'
    },
    Erasmus: {
        name: 'Erasmus', image: C.ERASMUS, rank: 'Unknown',
        description: 'A gaunt man with eyes like lit windows. He sits in a tavern full of stopped people and is not stopped. He calls himself a Keeper, which is odd, because so does somebody else.',
        bio: 'He never touches his drink.'
    }
};

class CharacterManager {
    init() {
        this.panel = document.getElementById('characterInfo');
        this.current = null;
    }

    mount(data) {
        this.current = new CharacterComponent(data);
        this.panel.replaceChildren(this.current.element);
    }

    /** Pick the panel for a scene: a named character, a monster, or the place itself. */
    showScene(node, placeId) {
        const who = node.show;
        if (CHARACTERS[who]) return this.mount({ ...CHARACTERS[who], kind: 'character' });
        if (MONSTERS[who]) return this.showMonster(MONSTERS[who]);
        const place = node.place || MAP_LOCATIONS[placeId];
        return this.mount({ kind: 'location', name: place.name, image: place.art, description: place.about });
    }

    showMonster(data, live = null) {
        this.mount({
            kind: 'monster', name: data.name, image: data.image, description: data.introText,
            level: data.stats.level, health: live?.health ?? data.stats.health, maxHealth: data.stats.health
        });
    }
}

export default new CharacterManager();
