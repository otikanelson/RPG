/**
 * tutorials.js - the small help cards. Each one comes once, the first time that the player does something new.
 * Two short lines at most. They can be read again in Settings.
 *
 * To add one: write it here, and then either put card: 'itsName' on a scene (it comes when the scene is ready for an
 * answer; card can also be a function of the player), or call tutorial.show('itsName') (ui/Tutorial.js).
 * The quiet questions that change the difficulty never get one.
 */
export const TUTORIALS = {
    journal: { title: 'The journal', lines: ['Important things are written down in here by themselves.', 'Press J, or the word Journal at the top, to open it.'] },
    note: { title: 'You learned something', lines: ['It is in the journal now.', 'Different people know different things.'] },
    pair: { title: 'Two notes', lines: ['Two notes can belong together.', 'Press one of them, and then the other one.'] },
    thought: { title: 'What you think', lines: ['You decide what to think of people.', 'Nobody will tell you if you are right.'] },
    bag: { title: 'Something new', lines: ['It is in your bag.', 'Press the picture of your weapon, at the bottom, to put things on or to drink them.'] },
    map: { title: 'The map', lines: ['Press a place, and then Travel.', 'The roads are not safe. Something may find you on the way.'] },
    talk: { title: 'Talking to people', lines: ['You can ask, say nothing, tease them, or buy them a drink.', 'Not everybody likes the same thing.'] },
    fight: { title: 'A fight', lines: ['Look at how it is going to attack.', 'Then choose the answer that stops it.'] },
    level: { title: 'You have learned enough', lines: ['The bar next to your level is full.', 'Sleep at the Drowned Lantern, and you go up a level.'] },
    death: { title: 'Dying', lines: ['After the first time it costs gold, and some of your health.', 'Sleeping at the Drowned Lantern gives the health back.'] }
};
