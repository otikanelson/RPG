/**
 * extras.js - where side quests and secret missions put their things in the tavern. The tavern itself never needs changing.
 *
 *   { room: 'yard', when: (g) => ..., text: 'Ask about the hole in the square', hint, next: 'TrollTar' }     a thing to do in a room
 *   { who: 'Pell',  when: (g) => ..., text: 'About the hours', hint, next: 'RightTimePell' }                 something to say to
 *                                                                              somebody, when you are standing next to them
 *
 * Rooms:   door big kitchen back stairs gallery yard bed
 * People:  Erasmus Nan Pell Dunstan Corbet Emmerich Tam Garrick Hesta Osk Maud Wren Isolde (Ragnor Eliza Corin)
 *
 * The scenes themselves are in the files of the quest. When they are over, use next: 'TavernHub': that is always the room
 * where the player was standing. How well he knows somebody: g.folk.Pell?.step (0 to 5) and g.folk.Pell?.met.
 */
export const EXTRAS = [
];
