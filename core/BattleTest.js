/**
 * BattleTest.js - only for battle-test.html. A list of fights, so that they can be tried without playing the story.
 * It has the same separate save as the tavern test. Your real save is safe.
 */
import controller from './GameController.js';
import gameLogic from './GameLogic.js';
import { STORY } from '../data/story/part1/index.js';
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

/** Who to fight, and the level you have for it. */
const FIGHTS = [['Hollow Ones', 1], ['Hollow Ones', 3]];

const ready = (level) => () => {
    gameLogic.reset();
    gameLogic.setFlags({ difficulty: 'hard', brand: 'light', hasMap: true });
    gameLogic.stats.level = level;
    gameLogic.stats.maxHealth = gameLogic.stats.health = 100 + (level - 1) * 10;
    if (level > 1) { gameLogic.addItem('short_sword'); gameLogic.equip('short_sword'); }
    gameLogic.changed();
    return {};
};

STORY.BattleTest = {
    place: { name: 'Battle test', about: '', art: VISUAL_ASSETS.LOCATIONS.ALLEY_YARD }, music: false, hub: true,
    texts: ['Choose a fight.'],
    choices: FIGHTS.map(([monster, level]) => ({
        text: monster, hint: level === 1 ? 'Level 1, with the knife' : `Level ${level}, with a sword`,
        do: ready(level), battle: { monster, win: 'BattleTest' }
    }))
};
controller.goTo('BattleTest');
