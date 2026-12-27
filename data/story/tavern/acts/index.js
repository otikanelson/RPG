/**
 * Everything that somebody can be doing in the Drowned Lantern. One file for each room.
 * How an act is written is explained at the top of systems/House.js.
 */
import { AT_THE_DOOR } from './door.js';
import { IN_THE_BIG_ROOM } from './big.js';
import { IN_THE_KITCHEN } from './kitchen.js';
import { IN_THE_BACK_ROOM } from './back.js';
import { ON_THE_STAIRS } from './stairs.js';
import { IN_THE_GALLERY } from './gallery.js';
import { IN_THE_YARD } from './yard.js';
import { VISITORS_AT_HOME } from './visitors.js';

export const ACTS = [...AT_THE_DOOR, ...IN_THE_BIG_ROOM, ...IN_THE_KITCHEN, ...IN_THE_BACK_ROOM, ...ON_THE_STAIRS, ...IN_THE_GALLERY, ...IN_THE_YARD, ...VISITORS_AT_HOME];
