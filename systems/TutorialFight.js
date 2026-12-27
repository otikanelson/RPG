/**
 * TutorialFight.js - the fight with the Cellar Rat. It has the same rules as every other fight, with three differences:
 *   - each round is written down in LESSONS (data/monsters/cellarRat.js), and comes back until the right move is used
 *   - nothing is left to luck, so that a right answer always works
 *   - your health stops at 1, and then somebody helps you: over = 'saved'
 * Without lessons it is an ordinary little fight that you cannot lose.
 */
import { Fight } from './BattleActions.js';
import { STANCES } from './BattleCalculations.js';
import { monsterLine, openLine } from './BattleDialogue.js';
import { LESSONS, HURT_LESSON } from '../data/monsters/cellarRat.js';

export class TutorialFight extends Fight {
    constructor(player, data, options) {
        super(player, data, { ...options, difficulty: 'hard', nudge: 0, losses: 0 });
        this.steps = options.lessons ? LESSONS : null;
        this.at = 0;
        if (!this.steps) return;
        this.monster.health = this.monster.maxHealth = 130;
        this.calc.chance = (p) => p >= 0.6;
    }

    get step() { return this.steps?.[this.at]; }
    get over() {
        if (this.monster.health <= 0) return 'win';
        return this.player.stats.health <= 1 ? 'saved' : null;
    }

    begin() {
        if (!this.steps) return super.begin();
        const { step } = this;
        this.round += 1;
        this.stanceSwitched = false;
        this.lead = step.lead;
        if (step.focus) this.focus = step.focus;
        const [kind, move] = step.move || [];
        this.intent = kind ? { kind, move, type: { attack: this.data.attackTypes, defend: this.data.defendTypes }[kind]?.[move] || 'magic' } : null;
        const line = kind ? monsterLine(this.data, this.player.weapon.weaponType, kind, move) : openLine(this.data);

        let lesson = this.missed ? step.again : step.teach;
        const { health, maxHealth } = this.player.stats;
        if (!this.toldHurt && step.lead === 'player' && health < maxHealth * 0.6 && this.player.count('minor_health')) {
            this.toldHurt = true;
            lesson += `\n${HURT_LESSON}`;
        }
        return { lines: [line], effects: [], over: null, lesson };
    }

    /** The button that should shine: the move, or the way to it. */
    get shine() {
        if (!this.step || this.step.quiet) return null;
        const { press } = this.step;
        if (press[0] === 'Rift Strike') return press[0];
        const { actions } = STANCES[this.stance];
        const here = actions.find((a) => press.includes(a));
        return here || Object.values(STANCES).find((s) => s.actions.includes(press[0])).name;
    }

    act(actionName) {
        const { step } = this;
        const right = step?.press.includes(actionName);
        const out = super.act(actionName);
        if (!step || out.over === 'saved') return out;
        this.missed = !right;
        if (right) this.at += 1;
        if (this.at >= this.steps.length) { this.monster.health = 0; out.over = 'win'; }
        return out;
    }

    /** The third diamond comes in the lesson that explains it, and not before. */
    gainFocus() { return this.steps && !this.step?.focus && this.focus >= 2 ? false : super.gainFocus(); }

    hurtMonster(out, amount, ...rest) {
        // It can only be beaten in the last lesson.
        const last = !this.steps || this.at === this.steps.length - 1 && this.focus === 0;
        super.hurtMonster(out, amount, ...rest);
        if (!last) this.monster.health = Math.max(8, this.monster.health);
    }

    hurtPlayer(out, amount, text) {
        this.player.loseHealth(amount, 1);
        out.effects.push({ target: 'player', damage: amount, sound: 'hurt' });
        out.lines.push(`${text} [[You take ${amount} damage]]`);
    }
}
