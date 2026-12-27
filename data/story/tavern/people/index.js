/**
 * The people in the Drowned Lantern. One file for each of them.
 *
 * To add somebody: copy a file, change it, add it to the list below, give them pictures in ../pictures.js, and give them
 * something to do in ../acts/. Without something to do nobody can find them.
 *
 * A person:
 *   name, about, them, they     how the game talks about them
 *   faces       which of their four faces is which: { normal, laugh, cross, soft }      stands: how they stand around
 *   face        the first time that they see you
 *   steps       five. Each one: start (they begin), ask (what you say), tell (the answer), more: { ask, tell }
 *                 or options: [{ text, tell, do, when, stay }] when you have to decide something (only the fifth)
 *                 at: ['step'] = only while they are doing that (../acts/), serious: true = only one of these in an evening
 *                 think: the thoughts to pick from. suspect: 2 or 1 makes them more suspicious, -2 less, and nothing leaves it alone
 *   quiet       what happens when you say nothing     good: true = they like it
 *   tease       what happens when you tease them      good: true = they like it, bad: true = they want you to say sorry
 *   drink, turn (they go back to what they were doing), again (after all five steps), beat (a small pause)
 *   hard        a harder question, and what to think of the answer. It is only there when the player suspects them
 *   noticed     when the player is sure about them, and wrong = you were wrong about them
 *   away        about somebody who is not here tonight
 *
 * Words can be plain, or { content: `...`, note: 'nameOfANote', face: 'laugh', art: 'cradle' }, or a list of those (one screen each).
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
import { OSK } from './osk.js';
import { MAUD } from './maud.js';
import { WREN } from './wren.js';
import { ISOLDE } from './isolde.js';

export const PEOPLE = {
    Pell: PELL, Dunstan: DUNSTAN, Nan: NAN, Corbet: CORBET, Emmerich: EMMERICH, Tam: TAM, Garrick: GARRICK, Hesta: HESTA, Erasmus: ERASMUS,
    Osk: OSK, Maud: MAUD, Wren: WREN, Isolde: ISOLDE
};
