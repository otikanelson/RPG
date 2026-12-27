/**
 * TestStart.js - starts the game in the tavern, for testing. Open tavern-test.html to use it.
 * It begins the way that the real game does: with the first visit, when nobody is home.
 * The rewind window (ui/Rewind.js) can jump to any later moment, and it uses the functions below.
 */
import gameLogic from './GameLogic.js';
import { NOTES } from '../data/journal.js';
import { roll } from '../data/story/tavern/evening.js';
import { change } from '../systems/House.js';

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
