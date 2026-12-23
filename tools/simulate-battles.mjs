// Plays thousands of fights without a browser, to check the balance.
// Run from the project folder:  node tools/simulate-battles.mjs
import { GameLogic } from '../core/GameLogic.js';
import { Fight } from '../systems/BattleActions.js';
import { MONSTERS } from '../systems/BattleDialogue.js';
import { atLevel } from '../systems/Encounters.js';
import { ACTIONS, STANCES, MAX_FOCUS } from '../systems/BattleCalculations.js';

const rand = (l) => l[Math.floor(Math.random() * l.length)];

function play({ monster, level, weapon, armor, potions, skill, brand, options = {} }) {
    const p = new GameLogic();
    p.stats.level = level; p.stats.maxHealth = p.stats.health = 100 + (level - 1) * 10;
    p.addItem(weapon); p.equip(weapon);
    armor.forEach((a) => { p.addItem(a); p.equip(a); });
    p.inventory.consumables = { ...potions };
    const f = new Fight(p, atLevel(MONSTERS[monster], level), { brand, difficulty, ...options });
    f.lead = Math.random() < 0.5 ? 'player' : 'monster';
    for (let n = 0; n < 200; n++) {
        let r = f.begin();
        if (r.over) return { win: r.over === 'win', rounds: f.round, hp: p.stats.health };
        if (p.stats.health < p.stats.maxHealth * 0.4) for (const id of ['major_health', 'minor_health']) if (f.useItem(id)) break;
        let choice;
        if (Math.random() < skill) {
            if (f.focus === MAX_FOCUS) choice = 'Rift Strike';
            else if (f.intent) {
                const answer = Object.keys(ACTIONS).find((a) => ACTIONS[a].beats === f.intent.type);
                if (answer && !STANCES[f.stance].actions.includes(answer)) {
                    const s = Object.keys(STANCES).find((k) => STANCES[k].actions.includes(answer));
                    if (f.focus > 1) f.switchStance(s);
                }
                choice = STANCES[f.stance].actions.includes(answer) ? answer
                    : STANCES[f.stance].actions.find((a) => ACTIONS[a].kind === (f.intent.kind === 'attack' ? 'defend' : 'attack'));
            } else choice = STANCES[f.stance].actions[0];
        } else choice = rand(STANCES[f.stance].actions);
        r = f.act(choice);
        if (r.over) return { win: r.over === 'win', rounds: f.round, hp: p.stats.health };
    }
}

const cases = [
    ['Shadow Beast', 1, 'rusty_knife', ['leather_cloak'], { minor_health: 2 }],
    ['Hollow Ones', 1, 'rusty_knife', ['leather_cloak'], { minor_health: 2 }],
    ['Wailing Shade', 1, 'rusty_knife', ['leather_cloak'], { minor_health: 2 }],
    ...['Shadow Beast', 'Hollow Ones', 'Wailing Shade', 'Hooked Drowner', 'Tide Reaper', 'Lamplighter'].map((m) => [m, 2, 'short_sword', ['leather_vest'], { minor_health: 2 }, {}, 'level 2']),
    ...['Shadow Beast', 'Hollow Ones', 'Wailing Shade', 'Hooked Drowner', 'Tide Reaper', 'Many-Armed Dead'].map((m) => [m, 4, 'steel_axe', ['leather_vest', 'iron_helm'], { minor_health: 2 }, {}, 'level 4']),
    ['Slime Beast', 1, 'short_sword', ['leather_cloak'], { minor_health: 3 }],
    ['Hell Hounds', 2, 'short_sword', ['leather_vest'], { minor_health: 3 }],
    ['Blood Beast', 2, 'short_sword', ['leather_vest'], { minor_health: 3 }],
    ['Rift Troll', 3, 'steel_axe', ['leather_vest', 'iron_helm'], { minor_health: 2, major_health: 1 }],
    ['Shard Warden', 3, 'steel_axe', ['leather_vest', 'iron_helm'], { minor_health: 3, major_health: 1 }],
    ['Shard Warden', 3, 'short_sword', ['leather_vest'], { minor_health: 3, major_health: 1 }, { ally: 'Sylas' }, 'with Sylas'],
    ['Shard Warden', 3, 'short_sword', ['leather_vest'], { minor_health: 3, major_health: 1 }, { startHealth: 0.75, exposed: true }, 'distracted'],
    ['Shard Warden', 4, 'void_reaver', ['leather_vest', 'iron_helm'], { minor_health: 3, major_health: 1 }, {}, 'with Void Reaver']
];
const N = Number(process.argv[3]) || 4000;
console.log('Win rate / average rounds / health left when winning');
console.log('fight'.padEnd(34), 'careful player'.padEnd(20), 'average player'.padEnd(20), 'random buttons');
const difficulty = process.argv[2] || 'hard';
console.log('Difficulty:', difficulty, '(or run with veryHard / brutal)');
for (const [monster, level, weapon, armor, potions, options, note] of cases) {
    const cells = [0.9, 0.55, 0].map((skill) => {
        let w = 0, r = 0, h = 0;
        for (let i = 0; i < N; i++) {
            const x = play({ monster, level, weapon, armor, potions, skill, options, brand: i % 2 ? 'light' : 'shadow' });
            r += x.rounds; if (x.win) { w++; h += x.hp; }
        }
        return `${Math.round(100 * w / N)}% / ${(r / N).toFixed(1)} / ${Math.round(h / (w || 1))}`.padEnd(20);
    });
    console.log(`${monster}${note ? ` (${note})` : ''}`.padEnd(34), ...cells);
}
