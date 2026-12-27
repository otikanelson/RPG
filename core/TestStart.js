/**
 * TestStart.js - starts the game in the tavern, for testing. Open tavern-test.html to use it.
 * It begins the way that the real game does: with the first visit, when nobody is home.
 * The rewind window (ui/Rewind.js) can jump to any later moment, and it uses the functions below.
 */
import gameLogic from './GameLogic.js';
import { NOTES } from '../data/journal.js';
import { roll } from '../data/story/tavern/evening.js';
import { change } from '../systems/House.js';
import { know } from '../systems/Talking.js';

/** As if you had just come from Ragnor's shop, for the first time. */
function beginning() {
    gameLogic.reset();
    gameLogic.setFlags({ difficulty: 'hard', brand: 'light', metEliza: true, hasMap: true });
    gameLogic.stats.health = 60;
    for (const id of ['weather', 'others', 'dead', 'body']) gameLogic.addNote(id);
    gameLogic.map.discovered = ['TOWN_SQUARE', 'DROWNED_LANTERN'];
}
const readUp = () => {
    for (const [id, note] of Object.entries(NOTES)) if (note.known?.(gameLogic)) gameLogic.addNote(id);
    gameLogic.readNotes();
    gameLogic.changed();
};

export function startTavernTest(controller) {
    beginning();
    readUp();
    controller.goTo('TavernArrival');
}

/** Later in Part 1: Tobin is home, the bazaar has been seen, and Erasmus has given you the journal. What you know of people stays. */
export function laterInPartOne() {
    gameLogic.setFlags({ tavernSeen: true, erasmus: true, journalOffered: true, askedWeather: true, askedSword: true, ninth: true, beastSlain: true, bazaarSeen: true, tobin: 'saved', tobinDead: false });
    if (gameLogic.stats.gold < 100) gameLogic.stats.gold = 100;
    gameLogic.addItem('journal');
    for (const id of ['liar', 'weatherNames', 'swordGirl', 'ninth']) gameLogic.addNote(id);
    readUp();
}

/** An evening with everybody in it, in the room that you want, with the candle burned down as far as you want. */
export function eveningWithEverybody(room = 'big', burnt = 0) {
    laterInPartOne();
    gameLogic.setFlags({ testRoom: 'full' });
    roll(gameLogic, room);
    gameLogic.setFlags({ testRoom: undefined });
    change(gameLogic, { burnt, offer: null });
}

// ---------------------------------------------------------------- the side quests: just before they begin
const forget = (...flags) => gameLogic.setFlags(Object.fromEntries(flags.map((f) => [f, undefined])));

/** It is late, everybody is here, and you know the two hour callers a little. */
export function beforeRightTime() {
    eveningWithEverybody('big', 8);
    forget('rightTime', 'rightClue', 'rightQuiet', 'noticedDunstan');
    for (const id of ['Pell', 'Dunstan']) Object.assign(know(gameLogic, id), { met: true, step: Math.max(2, know(gameLogic, id).step) });
}
/** You have seen the bazaar, and something is digging in the square. For the fight there is a better sword. */
export function beforeTroll() {
    laterInPartOne();
    forget('troll', 'trollSlain', 'trollWater', 'trollTar', 'trollChain', 'trollSilence', 'hole', 'potBack', 'ninth', 'buried');
    gameLogic.addItem('short_sword');
    gameLogic.heal(999);
}
/** The shoe is lying in the lane. Or: it is in your pocket, and you have met the child who counts. */
export function beforeShoe(pocket = false) {
    laterInPartOne();
    forget('shoe', 'shoeAsked', 'shoeSeen', 'childSeen');
    gameLogic.removeQuest('small_shoe');
    if (pocket) { gameLogic.setFlags({ shoe: 'bag', childSeen: true }); gameLogic.addItem('small_shoe'); }
}
/** Dunstan has told you the story. Or: you have found the other two pieces as well, and you have put them together. */
export function beforeBishop(together = false) {
    eveningWithEverybody('big', 4);
    forget('bishop', 'oarSeen', 'graveMet', 'graveTalk', 'graveSeen');
    gameLogic.addNote('bishop');
    if (!together) return;
    gameLogic.setFlags({ oarSeen: true, graveMet: true, graveTalk: true });
    for (const id of ['oar', 'hatOff']) gameLogic.addNote(id);
    gameLogic.linkNotes('hat');
}
