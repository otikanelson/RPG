/**
 * CharacterManager.js - who or what the left panel shows.
 * People and places come from here; monsters come straight from the battle.
 */
import { lookOf } from '../systems/PlaceLooks.js';
import CharacterComponent from '../ui/CharacterComponent.js';
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';
import { MONSTERS } from '../systems/BattleDialogue.js';
import { MAP_LOCATIONS } from '../data/MapData.js';
import gameLogic from '../core/GameLogic.js';
import { moodStep } from '../ui/Effects.js';
import { atLevel } from '../systems/Encounters.js';

const C = VISUAL_ASSETS.CHARACTERS;

export const CHARACTERS = {
    "V'ial Imdall": {
        name: "V'ial Imdall", image: C.VIAL_IMDALL, rank: 'Keeper',
        description: "Keeper of Beggerit. An old man with a pipe, a small book and sleeves that are too short. He asks after everybody, and he remembers what they say.",
        bio: 'He says that it is mostly ledgers.'
    },
    Eliza: {
        name: 'Eliza', image: C.ELIZA, rank: 'Healer', focus: '50% 46%',
        description: "Ragnor's daughter. Hair the color of autumn leaves, and hands that smell of herbs. She pulls strangers out of the road, and she does not sleep much.",
        bio: 'Her brother Tobin went to the bazaar for bread the day the clocks stopped.'
    },
    MerchantRagnor: {
        name: 'Merchant Ragnor', image: C.MERCHANT_RAGNOR, rank: 'Common',
        description: "Not tall, but wide, with an axe within reach of either hand. He counts everything twice and jokes about most of it.",
        bio: 'He locks the door at night from the inside, and keeps the key.'
    },
    Sylas: {
        name: 'Sylas', image: C.SYLAS, rank: 'Rare',
        description: "A thief with a blue scarf, a good opinion of himself, and a bad knee that comes and goes. He has had the bazaar to himself for a month, and he has not run out of jokes. You have only just met him, and you are already tired.",
        bio: 'He is charging you for this.'
    },
    Erasmus: {
        name: 'Erasmus', image: C.ERASMUS, rank: 'Unknown',
        description: 'A long, thin man with small round glasses and too many books. He does not get up for anybody, but he will make room at the table. He notices things, and he cannot prove any of them.',
        bio: 'He only likes to hold the glass.'
    }
};

/** The same people with other expressions: ElizaHappy, SylasSmirk... The list is in VisualAssets.js. */
for (const [name, [who, image]] of Object.entries(VISUAL_ASSETS.EXPRESSIONS)) CHARACTERS[name] = { ...CHARACTERS[who], image };

const BUBBLE = '<svg viewBox="0 0 48 44" aria-hidden="true"><path d="M6 3h36a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H22L11 42v-9H6a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z"/><circle cx="14" cy="18" r="3"/><circle cx="24" cy="18" r="3"/><circle cx="34" cy="18" r="3"/></svg>';

class CharacterManager {
    init() {
        this.panel = document.getElementById('characterInfo');
        this.speaker = document.getElementById('speaker');
        this.current = null;
    }

    /** Fade the new picture in over the old one, so changes inside a scene feel smooth. */
    mount(data) {
        const old = [...this.panel.children];
        this.current = new CharacterComponent(data);
        const { element } = this.current;
        this.panel.append(element);
        if (!old.length) return;
        // Keep the old picture until the new one has really arrived. After three seconds, change anyway.
        element.classList.add('arriving');
        const show = () => {
            if (!element.classList.contains('arriving')) return;
            element.classList.remove('arriving');
            setTimeout(() => old.forEach((card) => card.remove()), 700);
        };
        element.querySelector('img').decode().then(show, show);
        setTimeout(show, 3000);
    }

    /** Pick the panel for a line: its own picture, a character, a monster, or the place itself. */
    showScene(node, placeId) {
        // A person's expression works in either place: show: 'ElizaWorried' or art: 'ElizaWorried'.
        const who = CHARACTERS[node.art] ? node.art : node.show;
        const place = node.place || { ...MAP_LOCATIONS[placeId], ...lookOf(gameLogic, placeId) };
        const art = VISUAL_ASSETS.SCENES[node.art];
        this.inPicture = art ? VISUAL_ASSETS.PORTRAITS[node.art] : CHARACTERS[who]?.name.replace('Merchant ', '');
        const cast = (node.cast || []).map((name) => VISUAL_ASSETS.SCENES[name]);
        if (art) return this.mount({ kind: 'location', name: place.name, image: art, cast, lit: node.lit, focus: VISUAL_ASSETS.FOCUS[node.art], description: node.place?.about || '' });
        if (CHARACTERS[who]) return this.mount({ ...this.inMood(who), ...(node.place?.about ? { rank: node.place.about } : {}), kind: 'character' });
        if (MONSTERS[who]) return this.showMonster(MONSTERS[who]);
        return this.mount({ kind: 'location', name: place.name, image: place.art, focus: place.focus, description: place.about });
    }

    /** Ragnor and Eliza show how they feel next to their name. Ragnor stops smiling at people he dislikes, and Eliza looks cross, unless the line asks for another expression. */
    inMood(who) {
        const name = /^Eliza/.test(who) ? 'Eliza' : /Ragnor/.test(who) ? 'Ragnor' : null;
        const step = name ? moodStep(gameLogic.annoyed[name]) : 0;
        if (!step) return CHARACTERS[who];
        const base = CHARACTERS[{ RagnorSmirk: 'MerchantRagnor', Eliza: 'ElizaAnnoyed' }[who] || who];
        return { ...base, rank: ['', 'Annoyed with you', "Doesn't trust you"][step], mood: step };
    }

    /**
     * The small box over the picture. A name shows that face, '?' a speech bubble, nothing hides it.
     * It also stays hidden when the big picture is already a portrait of whoever is talking.
     */
    showSpeaker(name) {
        const face = VISUAL_ASSETS.FACES[name];
        const here = this.inPicture && (name === '?' || name?.split(':')[0] === this.inPicture);
        this.speaker.hidden = !name || !!here;
        if (this.speaker.hidden) return;
        this.speaker.innerHTML = face ? `<img src="${face}" alt="">` : BUBBLE;
        this.speaker.setAttribute('aria-label', `Speaking: ${face ? name.split(':')[0] : 'someone unknown'}`);
    }

    showMonster(monster) {
        const data = atLevel(monster, gameLogic.stats.level);
        this.mount({ kind: 'monster', name: data.name, image: data.image, description: data.introText, rank: `Level ${data.stats.level}`, focus: data.focus || '50% 8%' });
    }
}

export default new CharacterManager();