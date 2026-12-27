/**
 * BattleActions.js - the fight itself, with no screen attached.
 *
 * One round:
 *   1. begin()   someone takes the lead. The text always shows what the monster is doing: attacking,
 *                guarding, working magic, or standing open. Nothing is decided behind the player's back.
 *   2. act()     the player answers (or opens). Both moves resolve together.
 *   3. The lead passes to the other side.
 *
 * Each call returns { lines, effects, over } so the interface can show it and tests can count it.
 */
import { ACTIONS, STANCES, RIFT_STRIKES, DIFFICULTIES, MAX_FOCUS, BattleCalculations } from './BattleCalculations.js';
import { allyLine, monsterLine, playerLine, openLine, flavorLine } from './BattleDialogue.js';
import { getItem } from '../data/ItemRegistry.js';

const DEFENSE_TABLE = { Block: 'playerDefends', Parry: 'playerDefends', Dodge: 'playerDodges', Counter: 'playerCounters' };

export class Fight {
    /**
     * @param {object} player   GameLogic instance
     * @param {object} data     entry from MONSTERS
     * @param {object} options  { stance, brand, ally, startHealth, exposed, losses, difficulty, nudge, rng }
     */
    constructor(player, data, options = {}) {
        this.player = player;
        this.data = data;
        this.calc = new BattleCalculations(options.rng);
        this.stance = options.stance || this.calc.bestStance(player.weapon.weaponType);
        this.brand = options.brand || 'light';
        this.ally = options.ally || null;

        const level = DIFFICULTIES[options.difficulty] || DIFFICULTIES.hard;
        // A great monster has a second life (ui/ActionFight.js), so the first one is shorter.
        const maxHealth = Math.round(data.stats.health * level.health * (data.action?.second ? 0.7 : 1));
        this.hardness = level.power;
        this.acted = !data.action?.burst || !(options.burst || this.calc.chance(data.action.chance));
        this.monster = {
            ...data.stats, name: data.name, maxHealth,
            health: Math.round(maxHealth * (options.startHealth ?? 1)),
            exposed: Boolean(options.exposed), buffs: 0, heals: 0, phase: 1
        };
        // After a defeat the next attempt is a little kinder: more Focus, softer hits. The great monsters hardly
        // soften at all (stubborn), so that trying again and again is not a way around being too weak.
        const losses = options.losses || 0;
        this.focus = Math.min(MAX_FOCUS, losses);
        this.monster.power *= level.power * (1 + (options.nudge || 0)) * (1 - Math.min(level.easeMax, losses * level.ease) * (data.stats.stubborn ? 0.4 : 1));
        this.force = 0;
        this.weakened = 0;
        this.round = 0;
        this.lead = 'player';
        this.intent = null;
        this.stanceSwitched = false;
        // Changing stance takes your turn on the harder settings, or once an answer has raised the difficulty.
        this.stanceTakesTurn = (options.difficulty || 'hard') !== 'hard' || (options.nudge || 0) > 0;
        this.recent = [];
    }

    // ---------- what the player knows ----------
    isKnown({ kind, move }) { return (this.player.knownMoves[this.data.id] || []).includes(`${kind}:${move}`); }
    learn({ kind, move }) {
        const known = (this.player.knownMoves[this.data.id] ||= []);
        if (!known.includes(`${kind}:${move}`)) known.push(`${kind}:${move}`);
    }

    get over() {
        if (this.monster.health <= 0) return 'win';
        if (this.player.stats.health <= 0) return 'lose';
        return null;
    }

    /** Strong monsters sometimes lose their patience, once in a fight: then come ten seconds without words. */
    timeForAction() { return !this.acted && this.round > 1 && this.monster.health < this.monster.maxHealth * 0.6; }

    // ---------- step 1 ----------
    begin() {
        this.round += 1;
        this.stanceSwitched = false;
        this.intent = null;
        const out = { lines: [], effects: [], over: null };

        if (this.ally && this.round % 3 === 0) {
            const damage = this.calc.roll(9, 15);
            out.effects.push({ ally: this.ally, sound: 'steel' });
            this.hurtMonster(out, damage);
            out.lines.push(`${allyLine(this.ally, this.round === 3 ? 'first' : 'strike')} [[${damage} damage]]`);
            if (this.over) { out.over = this.over; return out; }
        }

        if (this.lead === 'monster') {
            this.intent = this.chooseMove();
            out.lines.push(monsterLine(this.data, this.player.weapon.weaponType, this.intent.kind, this.intent.move));
        } else if ((this.intent = this.readiness())) {
            // Your lead, but it has seen you coming. It shows how, before you choose.
            out.lines.push(monsterLine(this.data, this.player.weapon.weaponType, this.intent.kind, this.intent.move));
        } else {
            const low = this.player.stats.health < this.player.stats.maxHealth * 0.3 ? 'playerLowHealth'
                : this.monster.health < this.monster.maxHealth * 0.3 ? 'lowHealth' : null;
            out.lines.push((low && this.calc.chance(0.6) && flavorLine(this.data, low)) || openLine(this.data));
        }
        return out;
    }

    // ---------- step 2 ----------
    act(actionName) {
        const out = { lines: [], effects: [], over: null };

        if (actionName === 'Rift Strike') {
            this.riftStrike(out);
        } else {
            const action = ACTIONS[actionName];
            const move = this.intent;
            if (!move && action.kind === 'defend') out.lines.push('You keep your guard up. Nothing comes. It was wide open, and you let it go.');
            else if (!move) this.strike(out, actionName);                             // caught in the open
            else if (move.kind === 'attack') this.versusAttack(out, actionName, move);
            else if (move.kind === 'defend') this.versusGuard(out, actionName, move);
            else this.versusMagic(out, actionName, move);

            if (move) this.learn(move);
        }

        return this.endTurn(out);
    }

    /** The turn is over: effects run down, the boss may change, and the lead passes to the other side. */
    endTurn(out) {
        if (this.weakened > 0) this.weakened -= 1;
        if (!this.over) this.checkPhase(out);
        this.lead = this.lead === 'player' ? 'monster' : 'player';
        out.over = this.over;
        return out;
    }

    /** You did something else with your turn. If the monster was already moving, nothing stops it. */
    spendTurn(out) {
        const move = this.intent;
        if (move?.kind === 'attack') {
            this.hurtPlayer(out, this.calc.monsterDamage(this.monster, this.player, this.stance), 'It does not wait for you to finish.');
        } else if (move?.kind === 'magic') this.castSpell(out, move.move, 1);
        else if (move) out.lines.push('It stays behind its guard and watches you.');
        else out.lines.push('You have given away your chance.');
        if (move) this.learn(move);
        return this.endTurn(out);
    }

    // ---------- changing stance, and items ----------
    canSwitchStance() { return this.stanceTakesTurn || (!this.stanceSwitched && (this.lead === 'player' || this.focus > 0)); }

    /** Returns false when it is not possible, true when it was free, or the result of the turn that it took. */
    switchStance(stance) {
        if (!STANCES[stance] || stance === this.stance || !this.canSwitchStance()) return false;
        this.stance = stance;
        if (this.stanceTakesTurn) {
            return this.spendTurn({ lines: [`You change your footing. [[${STANCES[stance].name} stance]]`], effects: [{ sound: 'block' }], over: null });
        }
        if (this.lead === 'monster') this.focus -= 1;
        this.stanceSwitched = true;
        return true;
    }

    /** Using an item always takes your turn. Returns null when it cannot be used. */
    useItem(id) {
        const out = { lines: [], effects: [], over: null };
        const item = getItem(id);
        if (!item || this.player.count(id) < 1) return null;
        if (item.effect.type === 'heal') {
            const healed = this.player.drink(id);
            if (!healed) return null;
            out.lines.push(`You drink the ${item.name}. [[+${healed} health]]`);
            out.effects.push({ target: 'player', heal: healed });
        } else {
            this.player.removeConsumable(id);
            this.force += item.effect.value;
            out.lines.push(`The elixir burns all the way down. [[+${item.effect.value} damage]] for the rest of this fight.`);
            out.effects.push({ sound: 'magic' });
        }
        return this.spendTurn(out);
    }

    // ---------- monster decisions ----------
    chooseMove() {
        const m = this.monster;
        const hurt = m.health / m.maxHealth;
        if (hurt < 0.4 && m.heals < 1 && this.calc.chance(0.45)) return { kind: 'magic', move: 'selfBuff', type: 'magic' };

        const roll = this.calc.rng();
        if (roll < m.magic) {
            const spells = [];
            if (m.buffs < 2) spells.push('attackBuff');
            if (!this.weakened) spells.push('playerDebuff');
            if (spells.length) return { kind: 'magic', move: this.choose(spells), type: 'magic' };
        }
        // Early guards are common, but a monster that smells blood stops being careful.
        const guard = this.player.stats.health < this.player.stats.maxHealth * 0.35 ? m.guard * 0.5 : m.guard;
        return roll > 1 - guard ? this.chooseFrom('defend') : this.chooseFrom('attack');
    }

    chooseFrom(kind) {
        const types = kind === 'attack' ? this.data.attackTypes : this.data.defendTypes;
        const fresh = Object.keys(types).filter((move) => !this.recent.includes(move));
        const move = this.choose(fresh.length ? fresh : Object.keys(types));
        this.recent = [move, ...this.recent].slice(0, 2);
        return { kind, move, type: types[move] };
    }

    choose(list) { return list[Math.floor(this.calc.rng() * list.length)]; }

    /** The player has the lead. What is the monster doing? null = it stands open. */
    readiness() {
        if (this.monster.exposed) return null;
        const roll = this.calc.rng();
        if (roll < this.monster.guard) return this.chooseFrom('defend');
        if (this.round > 1 && roll < this.monster.guard + 0.34) return this.chooseFrom('attack');
        return null;
    }

    // ---------- resolving ----------
    /** A swing at an unguarded (or attacking) monster. Returns true on a hit. */
    strike(out, actionName, multiplier = 1, opener = '') {
        const exposed = this.monster.exposed;
        if (!exposed && !this.calc.chance(this.calc.hitChance(actionName, this.player, this.stance))) {
            out.lines.push(`${opener}Your ${actionName} finds only air. [[Miss]]`);
            out.effects.push({ sound: 'miss', target: 'monster', miss: true });
            return false;
        }
        const damage = this.calc.playerDamage(this.player, this.stance, ACTIONS[actionName].damage * multiplier, this.modifiers());
        this.monster.exposed = false;
        this.hurtMonster(out, damage);
        const gained = actionName === 'Light Slash' && this.gainFocus(out);
        out.lines.push(`${opener}Your ${actionName} lands${exposed ? ' while it is wide open' : ''}. [[${damage} damage]]${gained ? ' [[+1 Focus]]' : ''}`);
        return true;
    }

    versusAttack(out, actionName, { move, type }) {
        const action = ACTIONS[actionName];
        const { player, calc, stance } = this;
        const weapon = player.weapon.weaponType;

        if (action.kind === 'attack') {
            this.strike(out, actionName, 1, 'You ignore the danger and swing. ');
            if (this.over) return;
            this.hurtPlayer(out, calc.monsterDamage(this.monster, player, stance, 1.1), 'It hits you at the same moment.');
            return;
        }

        if (actionName === 'Counter') {
            if (calc.chance(calc.counterChance(player))) {
                const damage = calc.playerDamage(player, stance, 1.3, this.modifiers());
                this.monster.exposed = false;
                this.hurtMonster(out, damage);
                this.gainFocus(out);
                out.lines.push(`${playerLine(this.data, weapon, 'playerCounters', move)} [[${damage} damage, +1 Focus]]`);
            } else {
                this.hurtPlayer(out, calc.monsterDamage(this.monster, player, stance, 1.1), 'You step into it a heartbeat too early.');
            }
            return;
        }

        if (action.beats === type) {
            player.tally.perfect += 1;
            const gained = this.gainFocus(out);
            out.lines.push(`${playerLine(this.data, weapon, DEFENSE_TABLE[actionName], move)} [[Perfect ${actionName}, no damage${gained ? ', +1 Focus' : ''}]]`);
            out.effects.push({ sound: 'perfect', target: 'player', perfect: true });
            if (actionName === 'Parry') {
                this.monster.exposed = true;
                out.lines.push(`That throws the ${this.data.name} off balance. Your next hit will do [[50% more]].`);
            }
            return;
        }

        if (actionName === 'Dodge') {
            if (calc.chance(calc.dodgeChance(player, stance))) {
                out.lines.push('You scramble clear with nothing to spare. [[No damage]]');
                out.effects.push({ sound: 'miss', target: 'player', miss: true });
            } else {
                this.hurtPlayer(out, calc.monsterDamage(this.monster, player, stance), 'You move, but it moves with you.');
            }
        } else {
            const text = actionName === 'Block'
                ? 'You get your guard up, but this was not a blow to be met head on.'
                : 'You reach for the parry, but there is no single point to turn aside.';
            this.hurtPlayer(out, calc.monsterDamage(this.monster, player, stance, 0.55), text);
        }
    }

    versusGuard(out, actionName, { move, type }) {
        const action = ACTIONS[actionName];
        if (action.kind === 'defend') {
            const gained = this.gainFocus(out);
            out.lines.push(`Neither of you commits. You use the moment to breathe and watch.${gained ? ' [[+1 Focus]]' : ''}`);
            out.effects.push({ sound: 'block' });
            return;
        }
        if (action.beats === type) {
            this.player.tally.perfect += 1;
            const damage = this.calc.playerDamage(this.player, this.stance, action.damage * 1.25, this.modifiers());
            this.monster.exposed = false;
            const gained = this.gainFocus(out);
            this.hurtMonster(out, damage, true);
            out.lines.push(`${playerLine(this.data, this.player.weapon.weaponType, 'playerAttacks', move)} [[Guard broken, ${damage} damage${gained ? ', +1 Focus' : ''}]]`);
            return;
        }
        const damage = this.calc.playerDamage(this.player, this.stance, action.damage * 0.45, this.modifiers());
        this.monster.exposed = false;
        this.hurtMonster(out, damage, false, 'block');
        out.lines.push(`Your ${actionName} is the wrong tool for that guard. Most of it is wasted. [[${damage} damage]]`);
    }

    versusMagic(out, actionName, { move }) {
        const action = ACTIONS[actionName];
        let strength = 1;
        if (action.kind === 'attack') {
            const hit = this.strike(out, actionName, 0.8, 'You go for it before the spell can finish. ');
            if (this.over) return;
            if (hit && this.calc.chance(actionName === 'Quick Slice' ? 0.85 : 0.6)) {
                out.lines.push('The spell comes apart in its hands. [[Interrupted]]');
                return;
            }
        } else {
            strength = 0.5;
            out.lines.push('You brace, and the worst of it washes around you.');
        }
        this.castSpell(out, move, strength);
    }

    castSpell(out, spell, strength) {
        const m = this.monster;
        out.effects.push({ sound: 'magic' });
        if (spell === 'selfBuff') {
            m.heals += 1;
            const amount = Math.min(m.maxHealth - m.health, Math.round(m.maxHealth * 0.16 * strength));
            m.health += amount;
            out.effects.push({ target: 'monster', heal: amount });
            out.lines.push(`Its wounds close. [[${this.data.name} +${amount} health]]`);
        } else if (spell === 'attackBuff') {
            m.buffs += 1;
            const amount = strength < 1 ? 1 : 2;
            m.power += amount;
            out.lines.push(`Its blows will land harder from now on. [[+${amount} power]]`);
        } else {
            this.weakened = strength < 1 ? 2 : 3;
            this.hurtPlayer(out, Math.round(4 * strength) + 1, 'The strength drains out of you. [[Weakened]]');
        }
    }

    riftStrike(out) {
        const { player, calc } = this;
        const strike = RIFT_STRIKES[this.brand];
        this.focus = 0;
        const damage = calc.playerDamage(player, this.stance, strike.damage, this.modifiers());
        this.monster.exposed = false;
        out.effects.push({ sound: 'rift' });
        this.hurtMonster(out, damage, true, null);
        out.lines.push(this.brand === 'light'
            ? `The Soulbrand opens like a window at noon. Light goes through the ${this.data.name} and out the other side. [[${damage} damage]]`
            : `The Soulbrand drinks every shadow in reach and hands them back as one black edge. [[${damage} damage]]`);
        if (strike.healShare) {
            const healed = player.heal(player.stats.maxHealth * strike.healShare);
            if (healed) {
                out.effects.push({ target: 'player', heal: healed });
                out.lines.push(`Warmth floods back into your hands. [[+${healed} health]]`);
            }
        } else {
            const cost = Math.round(player.stats.maxHealth * strike.costShare);
            player.loseHealth(cost, 1);
            out.lines.push(`It takes its share from you as well. [[-${cost} health]]`);
        }
        if (this.intent && !this.over) out.lines.push('Whatever was coming at you a moment ago has been forgotten.');
    }

    /** Bosses change at half health. */
    checkPhase(out) {
        const m = this.monster;
        if (!m.boss || m.phase === 2 || m.health > m.maxHealth / 2) return;
        m.phase = 2;
        m.power += 2;
        m.guard *= 0.7;
        out.effects.push({ sound: 'rift', target: 'monster', phase: true });
        out.lines.push('The crack runs down the bell from top to bottom, and the light comes pouring out of it. The chains tear loose from the pillars, all of them, one after another. It is not guarding itself any more. It is only trying to stop you. [[The Warden is unbound: +2 power, fewer guards]]');
        if (this.ally) {
            m.heals = 9; m.exposed = true;
            out.effects.push({ ally: this.ally, sound: 'steel' });
            out.lines.push(`${allyLine(this.ally, 'bond')} [[It can no longer heal, and it is wide open]]`);
        }
    }

    // ---------- helpers ----------
    modifiers() { return { force: this.force, weakened: this.weakened > 0, exposed: this.monster.exposed }; }

    gainFocus() {
        if (this.focus >= MAX_FOCUS) return false;
        this.focus += 1;
        return true;
    }

    hurtMonster(out, amount, big = false, sound = 'hit') {
        this.monster.health = Math.max(0, this.monster.health - amount);
        out.effects.push({ target: 'monster', damage: amount, big, sound });
    }

    hurtPlayer(out, amount, text) {
        this.player.loseHealth(amount);
        out.effects.push({ target: 'player', damage: amount, sound: 'hurt' });
        out.lines.push(`${text} [[You take ${amount} damage]]`);
    }
}