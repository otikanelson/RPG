/**
 * parts.js - one entry for each part of the game.
 *
 * The start page shows the picture of the current part, and one plate for each entry in this list.
 *   startPicture   the wide picture. A part that has one can be played
 *   plate          the picture on the plate, further down
 *   title          leave it out as long as the part has no name
 * For a new part: add its wide picture to START in systems/VisualAssets.js, fill in its line here, and change CURRENT_PART.
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const { START, LOCATIONS } = VISUAL_ASSETS;

export const PARTS = {
    1: { name: 'Part 1', title: 'The Shattered Bazaar', startPicture: START.BAZAAR, plate: START.BAZAAR },
    2: { name: 'Part 2', title: 'The Forest of Forgotten Whispers', plate: LOCATIONS.EAST_GATE },
    3: { name: 'Parts 3, 4 and 5' }
};

export const CURRENT_PART = PARTS[1];
