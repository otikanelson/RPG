/**
 * DialogueEngine.js - plays the scenes written in data/story.
 *
 * A scene:
 *   {
 *     at: 'TOWN_SQUARE',            place on the map (moves the player there)
 *     show: 'Sylas',                who to show on the left (leave out, or use 'place', to show the place)
 *                                   a single line can override it: { show: 'Eliza', content: '...' }
 *     do: {...},                    effects when the scene starts (the list of them is in apply(), below)
 *     hub: true,                    a free moment: the map can be used to travel
 *     texts: [ 'line', { content, do, when }, ... ],
 *     choices: [ { text, next, do, when, battle, action, thought, disabled } ],     thought: true = something to think, not to say
 *     people, doors, candle         a room that you can walk through: systems/House.js and ui/RoomView.js
 *     next: 'SceneKey'              where to go when there are no choices
 *     card: 'journal'               a help card, the first time (data/tutorials.js)
 *   }
 * A line can also change what you see and hear:
 *   { art: 'HANDS_ASH',             main picture, from VISUAL_ASSETS.SCENES
 *     voice: "V'ial Imdall",        small face over the picture ('?' = speech bubble)
 *     ambience: ['wind', 'drone'],  background sounds, kept until changed ([] = fade to silence, ['cut'] = silence at once)
 *     sound: 'pen',                 one sound as the line starts
 *     note: 'weather',              written in the journal once the line has been read (data/journal.js)
 *     cast: ['hesta-bucket'],       people who are cut out, in front of a blurred art. lit: 1 = the second one is talking
 *     content: '...' }
 * In the words themselves: [[highlighted]], <<"what the player says">>, ((what the player thinks)).
 * Never write "you say" or "you think": tools/check-story.mjs finds it.
 * art and ambience can be set on the whole scene too. music: false stops the music.
 * content, next, texts and choices may also be functions of the player: (g) => ...
 */
import gameLogic from '../core/GameLogic.js';
import gameStorage from '../core/GameStorage.js';
import textManager from '../ui/TextDesignManager.js';
import roomView from '../ui/RoomView.js';
import characterManager from '../managers/CharacterManager.js';
import mapManager from './MapManager.js';
import gameAudio from './GameAudio.js';
import { getItem } from '../data/ItemRegistry.js';
import { meet } from './Encounters.js';
import { lookOf } from './PlaceLooks.js';
import { notify, tellMood, tellDifficulty, tellDifficultySet, banner } from '../ui/Effects.js';
import tutorial from '../ui/Tutorial.js';
import { DIFFICULTIES } from './BattleCalculations.js';
import { STORY } from '../data/story/part1/index.js';
import { CHARACTERS } from '../managers/CharacterManager.js';
import { readAhead } from './PictureLoader.js';

const value = (v) => (typeof v === 'function' ? v(gameLogic) : v);

class DialogueEngine {
    constructor() {
        this.run = 0;            // goes up each time a new scene starts, so an old one stops
        this.sceneKey = null;
        this.inHub = false;
        this.onLine = null;      // (words) => ... and (choice) => ...: the rewind list wants to know what was said
        this.onChoice = null;
    }

    /** Stop whatever is playing (loading a save, travelling, quitting). */
    stop() { this.run += 1; this.inHub = false; }

    /**
     * Play one scene. Resolves with what should happen next:
     * { next } | { battle } | { action } | null when interrupted.
     */
    async play(key) {
        const scene = STORY[key];
        if (!scene) throw new Error(`Scene "${key}" does not exist.`);
        const run = ++this.run;
        const live = () => run === this.run;
        this.sceneKey = key;
        this.inHub = false;

        readAhead(key, STORY, CHARACTERS);
        if (scene.at) mapManager.arrive(scene.at);
        this.apply(scene.do);
        // 'place' in an ambience list means: whatever this place sounds like today.
        const sounds = (list) => list.flatMap((name) => (name === 'place' ? lookOf(gameLogic, gameLogic.map.current).sounds || ['wind'] : name));
        let shown = null;
        const show = (step) => {
            const who = step.show || scene.show || 'place';
            const art = step.art || (step.show ? undefined : scene.art);
            const picture = [who, art, step.cast, step.lit].join('|');
            if (picture !== shown) {
                shown = picture;
                characterManager.showScene({ show: who, art, cast: step.cast, lit: step.lit, place: step.place || value(scene.place) }, gameLogic.map.current);
            }
            characterManager.showSpeaker(step.voice);
            if (step.ambience) gameAudio.setAmbience(sounds(step.ambience));
            if (step.sound) gameAudio.play(step.sound);
        };
        gameAudio.setAmbience(sounds(value(scene.ambience) || []));

        const texts = (value(scene.texts) || [])
            .map((t) => (typeof t === 'object' ? t : { content: t }))
            .filter((t) => !t.when || t.when(gameLogic));
        if (!texts.length) show({});
        const open = (list) => (value(list) || []).filter((c) => !c.when || c.when(gameLogic));
        const choices = open(scene.choices);

        // In a room, somebody on the picture or a door can be picked at any moment, also while the words are still coming.
        let picked = null;
        roomView.light(value(scene.candle));
        const people = scene.doors ? open(scene.people) : [];
        const tip = people.length && !gameLogic.flag('tipPeople') ? 'tipPeople' : !gameLogic.flag('tipDoors') ? 'tipDoors' : null;
        roomView.show(scene.doors ? { people, doors: open(scene.doors), tip } : null, (choice) => {
            if (!live() || picked) return;
            gameLogic.setFlags({ [people.includes(choice) ? 'tipPeople' : 'tipDoors']: true });
            picked = choice;
            textManager.take(choice);
        });

        for (let i = 0; i < texts.length && !picked; i++) {
            const step = texts[i];
            show(step);
            this.apply(step.do);
            const words = value(step.content);
            this.onLine?.(words);
            await textManager.type(words);
            if (!live()) return null;
            if (step.note && gameLogic.addNote(step.note) && gameLogic.has('journal')) { notify('Written in your journal'); tutorial.show('note'); }
            if (this.fullBar) { this.fullBar = false; tutorial.show('level'); }
            if (this.newThing) { this.newThing = false; tutorial.show('bag'); }       // not before you have read where it comes from
            const last = i === texts.length - 1;
            if ((!last || (!choices.length && !scene.doors)) && !picked) {
                await textManager.continue(scene.end && last ? scene.end : undefined);
                if (!live()) return null;
            }
        }
        const card = choices.some((c) => c.thought) ? 'thought' : value(scene.card);
        if (card) tutorial.show(card);
        if (!choices.length && !scene.doors) return { next: value(scene.next), action: scene.action, game: value(scene.game) };

        document.querySelectorAll('.float-text').forEach((old) => old.remove());
        this.inHub = Boolean(scene.hub);
        if (this.inHub) mapManager.render();      // the map may already be open: unlock its Travel button
        const ask = () => textManager.choose(choices.map((c) => ({ ...c, text: value(c.text), hint: value(c.hint), disabled: value(c.disabled) })), scene.doors ? 'room' : 'story');
        let choice = picked || await ask();
        // The map lies on top of the scene. You can travel at once, and when you close it the same buttons are still there.
        while (live() && choice.action === 'map') { mapManager.open(); tutorial.show('map'); choice = await ask(); }
        if (!live()) return null;
        this.inHub = false;
        this.onChoice?.(value(choice.text));
        this.apply(choice.do);
        return { next: value(choice.next), battle: value(choice.battle), action: choice.action, game: value(choice.game) };
    }

    /** Apply the consequences written next to a line or a choice. */
    apply(effects) {
        if (typeof effects === 'function') effects = effects(gameLogic);
        if (!effects) return;
        const g = gameLogic;
        const { flags, light, shadow, gold, health, harm, heal, over, items, take, xp, discover, objective, achievement, sound, annoy, nudge, remark, suspect, meet: where } = effects;
        if (flags) g.setFlags(flags);
        if (flags?.difficulty) tellDifficultySet(DIFFICULTIES[flags.difficulty].name);
        if (where) meet(g, where);
        if (annoy) tellMood(g.annoy(annoy));
        if (nudge) tellDifficulty(g.addNudge(nudge));
        if (remark) banner(remark.text, remark.kind || 'grudge', remark.who);
        if (suspect) g.suspect(suspect);
        if (light) g.tally.light += light;
        if (shadow) g.tally.shadow += shadow;
        if (gold) { g.modifyGold(gold); notify(`${gold > 0 ? '+' : ''}${gold} gold`, 'gold'); }
        if (health) { g.loseHealth(-health, 1); notify(`${health} health`, 'error'); gameAudio.play('hurt'); }
        if (harm) {                                  // a share of full health, at any level. This one can kill
            const lost = Math.ceil(g.stats.maxHealth * harm);
            g.loseHealth(lost);
            notify(`-${lost} health`, 'error');
            gameAudio.play('hurt');
        }
        if (heal) {
            const restored = g.heal(heal === 'full' ? Infinity : heal, over);      // over: 10 = ten more than the maximum
            if (restored) { notify(`+${restored} health`); gameAudio.play('heal'); }
        }
        for (const [id, amount = 1] of items || []) {
            if (g.addItem(id, amount)) {
                notify(`${getItem(id).name}${amount > 1 ? ` x${amount}` : ''} added`, 'gold');
                if (getItem(id).type !== 'quest') this.newThing = true;
            }
        }
        for (const id of take || []) g.removeQuest(id);      // { take: ['arcane_shard'] }: without a message, because the story says who has it now
        if (xp) {
            notify(`+${xp} experience`);
            if (g.addExperience(xp)) { notify('You go up a level when you sleep', 'gold'); this.fullBar = true; }
        }
        if (discover) mapManager.discover(discover);
        if (objective) mapManager.setObjective(value(objective));
        if (sound) gameAudio.play(sound);
        if (achievement && gameStorage.unlock(achievement)) notify(`Achievement: ${achievement.name}`, 'gold');
    }
}

export default new DialogueEngine();