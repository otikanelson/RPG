/**
 * TestStart.js - starts the game in the middle, for testing. Open tavern-test.html to use it.
 * Tobin is home, the bazaar has been seen, and the tavern is full of everybody who can be there.
 * The rewind window (ui/Rewind.js) can change who is here, and it can jump to any conversation.
 */
import gameLogic from './GameLogic.js';
import { NOTES } from '../data/journal.js';

export function startTavernTest(controller) {
    gameLogic.reset();
    gameLogic.setFlags({
        testRoom: 'full',                       // 'empty', 'few', 'full', or leave it out to let the game decide
        difficulty: 'hard', brand: 'light',
        metEliza: true, hasMap: true, tavernSeen: true, erasmus: true, journalOffered: true, askedWeather: true, askedSword: true, ninth: true,
        beastSlain: true, bazaarSeen: true, tobin: 'saved'
    });
    gameLogic.stats.gold = 100;
    gameLogic.addItem('journal');
    // What you would have been told by now, so that notes can be put together.
    for (const id of ['weather', 'others', 'dead', 'body', 'liar', 'duke', 'children', 'swordGirl', 'ninth']) gameLogic.addNote(id);
    for (const [id, note] of Object.entries(NOTES)) if (note.known?.(gameLogic)) gameLogic.addNote(id);
    gameLogic.readNotes();
    gameLogic.map.discovered = ['TOWN_SQUARE', 'DROWNED_LANTERN'];
    gameLogic.changed();
    controller.goTo('TavernEnter');
}
