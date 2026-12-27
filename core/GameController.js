/**
 * GameController.js - the traffic controller. It decides what happens next:
 *
 *     scene -> choice -> next scene
 *                     -> battle -> win: next scene / lose: try again
 *                     -> map    -> travel -> the scene for that place
 *
 * Systems never start each other directly; they all come back here.
 */
import gameLogic from './GameLogic.js';
import gameStorage from './GameStorage.js';
import dialogueEngine from '../systems/DialogueEngine.js';
import battleManager from '../systems/BattleLogic.js';
import mapManager from '../systems/MapManager.js';
import gameAudio from '../systems/GameAudio.js';
import credits from '../ui/Credits.js';
import textManager from '../ui/TextDesignManager.js';
import shopModal from '../ui/ShopModal.js';
import dartsGame from '../ui/DartsGame.js';
import longFaceGame from '../ui/LongFaceGame.js';
import { notify, tellMood } from '../ui/Effects.js';
import tutorial from '../ui/Tutorial.js';
import { MONSTERS } from '../systems/BattleDialogue.js';
import { MAP_LOCATIONS } from '../data/MapData.js';
import { onTheRoad } from '../systems/Encounters.js';
import { STORY, FIRST_SCENE } from '../data/story/part1/index.js';

/** Small games. A choice starts one with { action: 'darts', game: {...} }, and the result is in the flag `score`. */
const GAMES = { darts: dartsGame, longface: longFaceGame };

/** How many scenes the rewind list goes back. */
const REMEMBER = 120;
/** The music of a scene. The tavern has its own, as soon as there is some (data/sounds.js), but not while nobody is home. */
const musicFor = (scene) => {
    const evening = gameLogic.flag('tavern');
    if ((scene.at || gameLogic.map.current) === 'DROWNED_LANTERN' && evening && evening.level !== 'nobody') return 'tavern';
    return scene.music === false ? null : 'explore';
};

export const GAME_STATES = { MENU: 'MENU', STORY: 'STORY', BATTLE: 'BATTLE' };

/** What dying cost, for the text on the screen. */
function deathCost({ health, gold, lasting }) {
    const lost = [health && `${health} maximum health until you sleep`, gold && `${gold} gold`].filter(Boolean).join(' and ');
    return `${lost ? `\n\nIt takes you longer to get up this time. [[You lose ${lost}.]]` : ''}${lasting ? `\n\nThis one leaves a mark that sleep will not close. [[You lose ${lasting} maximum health for good.]]` : ''}`;
}

class GameController {
    constructor() {
        this.state = GAME_STATES.MENU;
        this.checkpoint = null;      // { scene, place, state } from the start of the current scene
        this.past = gameStorage.past();      // the same, for the scenes before it: { scene, place, state, words, picked }
        this.flow = 0;               // goes up when the player loads, travels or restarts
    }

    init() {
        // What was said first, and what you chose, so that ui/Rewind.js can show it in a list.
        dialogueEngine.onLine = (words) => { this.past[this.past.length - 1].words ||= words; };
        dialogueEngine.onChoice = (text) => { this.past[this.past.length - 1].picked = text; };
        // Count play time only while the page is visible.
        setInterval(() => { if (!document.hidden && this.state !== GAME_STATES.MENU) gameLogic.playSeconds += 1; }, 1000);
    }

    newGame() {
        gameLogic.reset();
        this.past = [];
        this.goTo(FIRST_SCENE);
    }

    loadGame(slot) {
        const save = slot === 'latest' ? gameStorage.latest() : gameStorage.load(slot);
        if (!save) return false;
        // The scene may have been taken out of the story since then. In that case, start again at the door of the same place.
        const place = MAP_LOCATIONS[save.state?.map?.current];
        if (!STORY[save.scene] && !place) return false;
        gameLogic.importState(save.state);
        this.goTo(STORY[save.scene] ? save.scene : place.scene(gameLogic));
        return true;
    }

    /** Saves the start of the current scene, so loading never lands in the middle of a fight. */
    saveGame(slot = 'manual') {
        if (!this.checkpoint) return false;
        return gameStorage.save(slot, this.checkpoint);
    }

    /** Go back to an earlier scene, with everything as it was at that moment. Whatever came after it is forgotten. */
    rewind(index) {
        const moment = this.past[index];
        if (!moment || !STORY[moment.scene]) return false;
        this.past.length = index;
        mapManager.close();
        gameLogic.importState(moment.state);
        this.goTo(moment.scene);
        return true;
    }

    // ---------- the main loop ----------
    async goTo(key) {
        const flow = ++this.flow;
        dialogueEngine.stop();
        battleManager.stop();
        Object.values(GAMES).forEach((game) => game.stop());
        while (key && flow === this.flow) key = await this.playScene(key, flow);
    }

    /** Plays one scene and returns the key of the next one. */
    async playScene(key, flow) {
        this.state = GAME_STATES.STORY;
        this.checkpoint = {
            scene: key,
            place: MAP_LOCATIONS[STORY[key].at || gameLogic.map.current]?.name || 'Prologue',
            state: gameLogic.exportState()
        };
        this.past.push({ ...this.checkpoint });
        if (this.past.length > REMEMBER) this.past.shift();
        gameStorage.keepPast(this.past);
        this.saveGame('auto');
        gameAudio.playMusic(musicFor(STORY[key]));

        const result = await dialogueEngine.play(key);
        if (!result || flow !== this.flow) return null;

        if (result.battle) return this.fight(result.battle, flow);
        if (result.action === 'shop') {
            const visit = await shopModal.open('MerchantRagnor');
            if (visit.bought) tutorial.show('bag');
            tellMood(gameLogic.leftShop(visit.bought, visit.couldBuy));
            gameLogic.setFlags({ justBought: visit.bought });      // Ragnor writes it down
        }
        if (GAMES[result.action]) {
            const score = await GAMES[result.action].play(result.game || {});
            if (!score || flow !== this.flow) return null;
            gameLogic.setFlags({ score });
        }
        if (result.action === 'map') { mapManager.open(); tutorial.show('map'); }
        if (result.action === 'credits' && await credits.open({ game: gameLogic }) === 'menu') result.action = 'menu';
        if (result.action === 'menu') { window.location.href = 'start.html'; return null; }
        return flow === this.flow ? result.next || key : null;
    }

    async fight({ monster, win, flee, options }, flow) {
        if (!STORY.CellarRat) await tutorial.show('fight');      // the rat in the new battle explains it better
        if (flow !== this.flow) return null;
        let before = gameLogic.exportState();
        for (let losses = 0; ; losses++) {
            this.state = GAME_STATES.BATTLE;
            const outcome = await battleManager.start(monster, { ...options, losses });
            if (!outcome || flow !== this.flow) return null;
            if (outcome === 'win') { if (gameLogic.waiting) tutorial.show('level'); return win; }

            // What you learned stays, and what you drank is gone. The very first fights are free,
            // because there is no tavern yet where the scars could be slept off.
            const { knownMoves, tally, playSeconds, inventory } = gameLogic.exportState();
            gameLogic.importState({ ...before, knownMoves, tally, playSeconds });
            const canRetreat = gameLogic.map.discovered.includes('DROWNED_LANTERN') && gameLogic.flag('beastSlain');
            if (canRetreat) gameLogic.inventory.consumables = inventory.consumables;
            const cost = canRetreat ? deathCost(gameLogic.die()) : '';
            if (canRetreat) tutorial.show('death');
            if (!canRetreat) gameLogic.tally.defeats += 1;
            before = gameLogic.exportState();
            this.keepDeath(before);
            await textManager.type(`Not yet. The amulet drags you back to the moment before the first blow.${cost}${canRetreat && !flee ? '\n\nYou could try again. Or you could be somewhere with a fire, a bed and a shop nearby.' : ''}`);
            if (flow !== this.flow) return null;
            const choice = await textManager.choose([
                { text: 'Fight again', hint: `${canRetreat ? '' : 'Items restored. '}Start with ${Math.min(3, losses + 1)} Focus${gameLogic.flag('difficulty') === 'brutal' || MONSTERS[monster].stats.stubborn ? '' : ', and it hits softer'}` },
                ...(flee ? [{ text: 'Run for it', hint: 'Leave it behind', flee }] : []),
                ...(canRetreat && !flee ? [{ text: 'Fall back to the Drowned Lantern', hint: gameLogic.waiting ? 'Sleep there, and go up a level' : gameLogic.falls.scars ? 'Sleep there to get your health back' : 'Rest and prepare', retreat: true }] : [])
            ]);
            if (flow !== this.flow) return null;
            if (choice.flee) { gameLogic.heal(Math.max(0, Math.round(gameLogic.stats.maxHealth * 0.4) - gameLogic.stats.health)); return flee; }
            if (choice.retreat) return MAP_LOCATIONS.DROWNED_LANTERN.scene(gameLogic);
            gameLogic.heal(Math.max(0, Math.round(gameLogic.stats.maxHealth * 0.8) - gameLogic.stats.health));
        }
    }

    /** Write a death into the save as well, so that refreshing the page does not undo it. */
    keepDeath({ stats, falls, tally, inventory, knownMoves }) {
        const { state } = this.checkpoint;
        Object.assign(state.stats, { gold: Math.min(state.stats.gold, stats.gold), maxHealth: stats.maxHealth, health: Math.min(state.stats.health, stats.maxHealth) });
        for (const [id, n] of Object.entries(state.inventory.consumables)) state.inventory.consumables[id] = Math.min(n, inventory.consumables[id] || 0);
        Object.assign(state, { falls, knownMoves, tally: { ...state.tally, defeats: tally.defeats } });
        this.saveGame('auto');
    }

    // ---------- map ----------
    canTravel() { return this.state === GAME_STATES.STORY && dialogueEngine.inHub; }

    travelTo(id) {
        if (!this.canTravel()) { notify('Finish this scene first', 'error'); return; }
        if (gameLogic.roads.safe > 0) notify('Pell and Dunstan walk ahead of you with a lamp', 'gold');
        this.goTo(onTheRoad(gameLogic, id) ? 'RoadEncounter' : MAP_LOCATIONS[id].scene(gameLogic));
    }
}

export default new GameController();