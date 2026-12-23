/**
 * BattleLogic.js - runs a battle on screen. The rules live in BattleActions.js; this file
 * shows them: intro, preparation, dice, rounds, buttons, health bars, rewards.
 */
import { VISUAL_ASSETS } from './VisualAssets.js';
import gameLogic from '../core/GameLogic.js';
import textManager from '../ui/TextDesignManager.js';
import characterManager from '../managers/CharacterManager.js';
import battlePreparation from './BattlePreparation.js';
import gameAudio from './GameAudio.js';
import { Fight } from './BattleActions.js';
import { MONSTERS, defeatLine, victoryLine } from './BattleDialogue.js';
import { BattleCalculations, STANCES, ACTIONS, RIFT_STRIKES, TYPE_NAMES, MAX_FOCUS } from './BattleCalculations.js';
import { getItem } from '../data/ItemRegistry.js';
import { floatText } from '../ui/Effects.js';
import { asset } from './VisualAssets.js';
import { atLevel } from './Encounters.js';

const $ = (id) => document.getElementById(id);

class BattleManager {
    init() {
        this.hud = $('monsterStats');
        this.dice = $('dice');
        this.dice.src = asset('Assets/Images/dice-roll.mp4');
        this.fight = null;
        this.run = 0;
    }

    /** Leave the battle without a result (loading a save). */
    stop() { this.run += 1; this.close(); }

    close() {
        this.fight = null;
        clearTimeout(this.poseTimer);
        this.hud.classList.remove('open');
        document.body.classList.remove('in-battle');
        this.dice.classList.remove('visible');
        gameAudio.playMusic('explore');
    }

    /**
     * @param {string} name     a key of MONSTERS
     * @param {object} options  { ally, startHealth, exposed, goldBonus }
     * @returns {Promise<'win'|'lose'|null>} null if the battle was interrupted
     */
    async start(name, options = {}) {
        const run = ++this.run;
        const live = () => run === this.run;
        const data = atLevel(MONSTERS[name], gameLogic.stats.level);
        // Load every pose now, so that they change without a flicker.
        [...Object.values(data.poses || {}), VISUAL_ASSETS.ALLIES[options.ally]].filter(Boolean).forEach((src) => { new Image().src = src; });
        clearTimeout(this.poseTimer);
        this.poses = data.poses;
        const calc = new BattleCalculations();

        gameAudio.playMusic('battle');
        characterManager.showMonster(data);
        document.body.classList.add('in-battle');
        await textManager.type(data.introText);
        if (!live()) return null;
        await textManager.continue('Prepare for battle');
        if (!live()) return null;

        const stance = await battlePreparation.open(calc);
        if (!live()) return null;
        this.fight = new Fight(gameLogic, data, { ...options, stance, brand: gameLogic.flag('brand'), difficulty: gameLogic.flag('difficulty'), nudge: gameLogic.nudge });
        this.hud.classList.add('open');
        this.renderHud();

        // A die roll decides who leads the first round. (The clip always lands on the same
        // face, so the text says who won instead of naming a number.)
        this.fight.lead = options.lead ? options.lead : options.exposed || calc.chance(0.58) ? 'player' : 'monster';
        if (!options.lead) this.rollDice();
        const opening = options.opening ? options.opening : options.exposed ? 'Sylas whistles from the far side of the hall. The Warden turns its back on you. [[You strike first]]'
            : `The die skips across the stones. ${this.fight.lead === 'player' ? '[[You strike first!]]' : `[[The first blow belongs to the ${data.name}!]]`}`;

        const over = await this.rounds(live, opening);
        if (!live()) return null;
        gameLogic.tally.fights += 1;
        if (over === 'win') await this.victory(data, options, live);
        else await this.defeat(data, live);
        if (!live()) return null;
        this.close();
        return over;
    }

    async rounds(live, opening) {
        const fight = this.fight;
        let carry = [opening];
        let carryPose = 0;                 // how long the last pose stays before the next one
        for (;;) {
            const start = fight.begin();
            this.showEffects(start.effects);
            this.renderHud();
            this.pose(fight.intent?.kind || 'idle', carryPose);
            await textManager.type([...carry, ...start.lines].join('\n\n'));
            if (!live()) return null;
            if (start.over) { await textManager.continue(); return live() ? start.over : null; }

            const actionName = await this.askPlayer(live);
            if (!live()) return null;
            const result = fight.act(actionName);
            if (fight.reaction) this.pose(fight.reaction.kind);
            carryPose = fight.reaction ? 1300 : 700;
            this.showEffects(result.effects);
            this.renderHud();
            carry = [result.lines.join('\n')];
            if (result.over) {
                await textManager.type(carry[0]);
                if (!live()) return null;
                await textManager.continue();
                return live() ? result.over : null;
            }
        }
    }

    /** Loop over the free extras (potion, stance) until a real action is picked. */
    async askPlayer(live) {
        const fight = this.fight;
        for (;;) {
            const actions = STANCES[fight.stance].actions.map((name) => ({ text: name, hint: ACTIONS[name].hint, action: name }));
            const items = this.usableItems();
            const strike = RIFT_STRIKES[fight.brand];
            const free = fight.lead === 'player';
            const choice = await textManager.choose([
                ...actions,
                { text: 'Use Item', hint: fight.potionUsed ? 'One per round' : items.length ? `${items.reduce((n, i) => n + gameLogic.count(i.id), 0)} ready` : 'Nothing to use', disabled: fight.potionUsed || !items.length, tone: 'item', open: 'items' },
                { text: 'Change Stance', hint: fight.stanceSwitched ? 'Once per round' : free ? 'Free' : 'Costs 1 Focus', disabled: !fight.canSwitchStance(), tone: 'stance', open: 'stance' },
                { text: strike.name, hint: fight.focus < MAX_FOCUS ? `Needs ${MAX_FOCUS} Focus` : strike.hint, disabled: fight.focus < MAX_FOCUS, tone: 'rift', action: 'Rift Strike' }
            ], 'battle');
            if (!live()) return null;
            if (choice.action) return choice.action;

            if (choice.open === 'items') {
                const picked = await textManager.choose([
                    ...items.map((i) => ({ text: `${i.name} x${gameLogic.count(i.id)}`, hint: i.effect.type === 'heal' ? `+${i.effect.value} health` : `+${i.effect.value} damage this fight`, id: i.id })),
                    { text: 'Back' }
                ], 'battle');
                if (!live()) return null;
                if (picked.id) this.showExtra(fight.useItem(picked.id));
            } else {
                const picked = await textManager.choose([
                    ...Object.entries(STANCES).map(([key, s]) => ({ text: s.name, hint: s.actions.join(', '), disabled: key === fight.stance, key })),
                    { text: 'Back' }
                ], 'battle');
                if (!live()) return null;
                if (picked.key && fight.switchStance(picked.key)) { gameAudio.play('block'); this.renderHud(); }
            }
            if (!live()) return null;
        }
    }

    usableItems() {
        return Object.keys(gameLogic.inventory.consumables).filter((id) => gameLogic.count(id) > 0).map(getItem)
            .filter((i) => i.effect.type !== 'heal' || gameLogic.stats.health < gameLogic.stats.maxHealth);
    }

    showExtra(result) {
        if (!result) return;
        this.showEffects(result.effects);
        this.renderHud();
    }

    // ---------- what it looks like ----------
    /** Show the monster attacking, defending, charging ('magic') or waiting ('idle'), after a pause. */
    pose(kind, wait = 0) {
        clearTimeout(this.poseTimer);
        const src = this.poses?.[kind];
        if (!src) return;
        const card = characterManager.current;
        if (wait) this.poseTimer = setTimeout(() => card?.pose(src, kind), wait);
        else card?.pose(src, kind);
    }

    rollDice() {
        gameAudio.play('dice');
        this.dice.classList.add('visible');
        this.dice.currentTime = 0;
        this.dice.play().catch(() => {});
        setTimeout(() => this.dice.classList.remove('visible'), 2200);
    }

    showEffects(effects) {
        effects.forEach((fx, i) => setTimeout(() => this.showEffect(fx), i * 260));
    }

    showEffect(fx) {
        if (fx.sound) gameAudio.play(fx.sound);
        const card = characterManager.current;
        const host = fx.target === 'player' ? $('playerHealth') : card?.imageBox;
        if (fx.damage) {
            floatText(host, `-${fx.damage}`, fx.target === 'player' ? 'hurt' : fx.big ? 'big' : 'hit');
            if (fx.target === 'player') this.flashScreen();
            else card?.animate(fx.big ? 'hit-big' : 'hit');
        } else if (fx.heal) {
            floatText(host, `+${fx.heal}`, 'heal');
            gameAudio.play('heal');
        } else if (fx.miss) floatText(host, 'Miss', 'miss');
        else if (fx.perfect) floatText(host, 'Perfect!', 'perfect');
        if (fx.phase) card?.animate('phase-shift');
        if (fx.ally) this.showAlly(fx.ally);
    }

    /** The person beside you cuts across the picture and is gone again. */
    showAlly(name) {
        const src = VISUAL_ASSETS.ALLIES[name];
        const stage = document.querySelector('.stage');
        if (!src || !stage) return;
        stage.querySelector('.ally-strike')?.remove();
        const box = document.createElement('div');
        box.className = 'ally-strike';
        box.innerHTML = `<img src="${src}" alt="${name} strikes">`;
        stage.append(box);
        setTimeout(() => box.remove(), 1900);
    }

    flashScreen() {
        const game = $('Game');
        game.classList.remove('player-hit');
        void game.offsetWidth;
        game.classList.add('player-hit');
    }

    renderHud() {
        const { monster, intent, focus, stance, round, weakened, force, lead } = this.fight;
        const percent = (monster.health / monster.maxHealth) * 100;
        const hue = percent * 1.2;
        $('monsterName').textContent = monster.name;
        $('monsterHealth').textContent = `${monster.health} / ${monster.maxHealth}`;
        $('monsterLevel').textContent = monster.level;
        const bar = this.hud.querySelector('.monsterHealthBar');
        bar.style.width = `${percent}%`;
        bar.style.background = `linear-gradient(to bottom, hsl(${hue}, 90%, 55%) 0%, hsl(${hue}, 90%, 45%) 50%, hsl(${hue}, 90%, 35%) 100%)`;

        let tell = 'Your lead. Open the round.';
        if (lead === 'monster') {
            tell = !intent ? '' : this.fight.isKnown(intent) || intent.kind === 'magic'
                ? TYPE_NAMES[intent.type]
                : `New ${intent.kind === 'attack' ? 'attack' : 'guard'}. Read how it moves.`;
        }
        $('battleIntent').textContent = tell;
        $('battleIntent').dataset.kind = lead === 'monster' ? intent?.kind || '' : 'lead';

        const notes = [`Round ${Math.max(1, round)}`, `${STANCES[stance].name} stance`];
        if (weakened) notes.push('Weakened');
        if (force) notes.push(`Force +${force}`);
        if (monster.exposed) notes.push('Enemy exposed');
        $('battleNotes').textContent = notes.join('  ·  ');
        $('battleFocus').innerHTML = Array.from({ length: MAX_FOCUS }, (_, i) => `<i class="${i < focus ? 'full' : ''}"></i>`).join('');
        $('battleFocus').setAttribute('aria-label', `Focus ${focus} of ${MAX_FOCUS}`);
    }

    // ---------- endings ----------
    async victory(data, options, live) {
        gameAudio.play('victory');
        const gold = Math.round(data.stats.gold * (options.goldBonus || 1));
        gameLogic.modifyGold(gold);
        const levels = gameLogic.addExperience(data.stats.xp);
        const lines = [defeatLine(data), `[[Victory!]] You gain [[${gold} gold]] and [[${data.stats.xp} experience]].`];
        if (levels) lines.push(`You reached [[level ${gameLogic.stats.level}]]. You hit harder, your maximum health is now ${gameLogic.stats.maxHealth}, and your wounds have closed.`);
        await textManager.type(lines.join('\n\n'));
        if (live()) await textManager.continue();
    }

    async defeat(data, live) {
        gameAudio.play('defeat');
        await textManager.type(`${victoryLine(data)}\n\n[[You have been defeated.]]`);
        if (live()) await textManager.continue();
    }
}

export default new BattleManager();