/**
 * BattleTest.js - only for battle-test.html. A list of fights, so that they can be tried without playing the story.
 * It has the same separate save as the tavern test. Your real save is safe.
 */
import controller from './GameController.js';
import gameLogic from './GameLogic.js';
import { STORY } from '../data/story/part1/index.js';
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const place = { name: 'Battle test', about: '', art: VISUAL_ASSETS.LOCATIONS.ALLEY_YARD };

/** The level that you have for the fight, and what you carry. */
const ready = (level) => () => {
    gameLogic.reset();
    gameLogic.setFlags({ difficulty: 'hard', brand: 'light', hasMap: true });
    gameLogic.stats.level = level;
    gameLogic.stats.maxHealth = gameLogic.stats.health = 100 + (level - 1) * 10;
    const gear = level > 4 ? ['steel_axe', 'leather_vest', 'iron_helm'] : level > 1 ? ['short_sword', 'leather_vest'] : [];
    gear.forEach((id) => { gameLogic.addItem(id); gameLogic.equip(id); });
    gameLogic.changed();
    return {};
};
const fight = (text, monster, level, hint, options = {}) => ({ text, hint: hint || `You are level ${level}`, do: ready(level), battle: { monster, win: 'BattleTest', options } });
const list = (choices) => ({ place, music: false, hub: true, texts: ['Choose a fight.'], choices: [...choices, { text: 'Back', next: 'BattleTest' }] });

Object.assign(STORY, {
    BattleTest: {
        place, music: false, hub: true, texts: ['What do you want to test?'],
        choices: [
            { text: 'The first fight, with Hesta', hint: 'This is how the game teaches you', do: ready(1), next: 'CellarRat' },
            { text: 'Monsters on the road', next: 'TestRoad' },
            { text: 'Stronger monsters, and bosses', next: 'TestBosses' },
            { text: 'Only the action fight', hint: 'Rings, and A S D F and Space', next: 'TestAction' }
        ]
    },
    // The scene with Hesta goes on to the story, so here it comes back to the list.
    HestaGoes: { place, music: false, texts: ['(In the game, the story goes on here.)'], next: 'BattleTest' },
    TestRoad: list([
        fight('Hollow Ones', 'Hollow Ones', 1), fight('Shadow Beast', 'Shadow Beast', 1), fight('Wailing Shade', 'Wailing Shade', 1),
        fight('Hooked Drowner', 'Hooked Drowner', 3), fight('Tide Reaper', 'Tide Reaper', 3), fight('Many-Armed Dead', 'Many-Armed Dead', 4),
        fight('The Lamplighter', 'Lamplighter', 2)
    ]),
    TestBosses: list([
        fight('The Dissolved', 'Slime Beast', 2), fight('Hell Hounds', 'Hell Hounds', 3), fight('Rift Troll', 'Rift Troll', 4),
        fight('Blood Beast', 'Blood Beast', 6), fight('Shard Warden', 'Shard Warden', 7)
    ]),
    TestAction: list([
        fight('Blood Beast, second life', 'Blood Beast', 6, 'One hit, and it gets up again', { startHealth: 0.01, lead: 'player', opening: 'It is nearly dead.' }),
        fight('Shard Warden, second life', 'Shard Warden', 7, 'One hit, and it gets up again', { startHealth: 0.01, lead: 'player', opening: 'It is nearly dead.' }),
        fight('Ten seconds in a fight: Tide Reaper', 'Tide Reaper', 3, 'It comes after one or two rounds', { startHealth: 0.62, burst: true }),
        fight('Ten seconds in a fight: Rift Troll', 'Rift Troll', 4, 'It comes after one or two rounds', { startHealth: 0.62, burst: true })
    ])
});
controller.goTo('BattleTest');
