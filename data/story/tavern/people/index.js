/**
 * The people in the Drowned Lantern. One file for each of them.
 *
 * To add somebody: copy a file, change it, add it to the list below, and add the pictures to SCENES, FACES and PORTRAITS
 * in systems/VisualAssets.js (TAVERN_ and then the name that you use here). They come in by themselves after that.
 *
 * A person:
 *   name, about, them, they     how the game talks about them
 *   moods       three: the usual one, a bad one, a good one (in a good one they talk longer)
 *                 hint = on the button and under the picture, sight = how they look from across the room, open = how they begin
 *   face        the first time that they see you: they know this face
 *   steps       five. Each one: start (they begin), ask (what you say), tell (the answer), more: { ask, tell }
 *                 or options: [{ text, tell, do, when, stay }] when you have to decide something
 *                 think: the thoughts to pick from. suspect: 2 or 1 makes them more suspicious, -2 less, and nothing leaves it alone
 *   quiet       what happens when you say nothing     good: true = they like it
 *   tease       what happens when you tease them      good: true = they like it, bad: true = they want you to say sorry
 *   drink, turn (back to their mug), busy (you come back too soon), again (after all five steps), beat (a small pause)
 *   hard        a harder question, and what to think of the answer. It is only there when the player suspects them
 *   noticed     when the player is sure about them, and wrong = you were wrong about them
 *   away        about somebody who is not here tonight
 *
 * Words can be plain, or { content: `...`, note: 'nameOfANote', show: 'ErasmusSmile' }, or a list of those (one screen each).
 */
import { PELL } from './pell.js';
import { DUNSTAN } from './dunstan.js';
import { NAN } from './nan.js';
import { CORBET } from './corbet.js';
import { EMMERICH } from './emmerich.js';
import { TAM } from './tam.js';
import { GARRICK } from './garrick.js';
import { HESTA } from './hesta.js';
import { ERASMUS } from './erasmus.js';

export const PEOPLE = {
    Pell: PELL, Dunstan: DUNSTAN, Nan: NAN, Corbet: CORBET, Emmerich: EMMERICH, Tam: TAM, Garrick: GARRICK, Hesta: HESTA, Erasmus: ERASMUS
};
