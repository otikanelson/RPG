/**
 * extras.js - where side quests and secret missions put their things in the tavern. The tavern itself never needs changing.
 *
 * A quest is one file in data/story/part1/missions/, and one name in the list QUESTS below. All of these are optional:
 *   scenes   its scenes outside the tavern
 *   inside   its scenes in the tavern. When they are over, use next: 'TavernHub': that is always the room where you were standing
 *   extras   things to say or do in the tavern:
 *              { who: 'Pell', when: (g) => ..., text: 'About the hours', hint, next: 'SomeScene' }     when you stand next to him
 *              { room: 'yard', when: (g) => ..., text: 'Look into the well', hint, next: 'SomeScene' }  a button in a room
 *   acts     what somebody is doing because of the quest (systems/House.js). first: true = it comes before everything else
 *   comes    (g) => who has to be here tonight, whatever happens             away   (g) => who stays at home
 *   full     (g) => true when the house has to be full
 *   greets   (g) => a scene for when you come in, or null
 *   happens  (g) => a scene that comes between two things that you do, or null
 *
 * Rooms:   door big kitchen back stairs gallery yard bed
 * People:  Erasmus Nan Pell Dunstan Corbet Emmerich Tam Garrick Hesta Osk Maud Wren Isolde (Ragnor Eliza Corin)
 * How well the player knows somebody: g.folk.Pell?.step (0 to 5) and g.folk.Pell?.met. What people say about a quest
 * afterwards is in news.js.
 */
import { RIGHT_TIME } from '../part1/missions/right-time.js';
import { TROLL } from '../part1/missions/troll.js';
import { SMALL_SHOE } from '../part1/missions/small-shoe.js';
import { BISHOP } from '../part1/missions/bishop.js';

export const QUESTS = [RIGHT_TIME, TROLL, SMALL_SHOE, BISHOP];

const together = (what) => Object.assign({}, ...QUESTS.map((q) => q[what]));
const all = (what) => QUESTS.flatMap((q) => q[what] || []);
const ask = (what) => (g) => [...new Set(QUESTS.flatMap((q) => q[what]?.(g) || []))];

export const QUEST_SCENES = together('scenes');
export const QUEST_SCENES_INSIDE = together('inside');
export const EXTRAS = all('extras');
export const EXTRA_ACTS = all('acts');
export const mustCome = ask('comes');
export const stayAway = ask('away');
export const mustBeFull = (g) => QUESTS.some((q) => q.full?.(g));
export const greeting = (g) => ask('greets')(g)[0] || null;
export const interruption = (g) => ask('happens')(g)[0] || null;
