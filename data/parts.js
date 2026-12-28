/**
 * parts.js - one entry for each part of the game.
 *
 * The start page shows the wide picture of the current part, and one line for each entry in this list.
 *   startPicture   the wide picture. A part that has one can be played
 *   title          leave it out as long as the part has no name
 * For a new part: add its wide picture to START in systems/VisualAssets.js, fill in its line here, and change CURRENT_PART.
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

const { START } = VISUAL_ASSETS;

export const PARTS = {
    1: { name: 'Part 1', title: 'The Shattered Bazaar', startPicture: START.BAZAAR },
    2: { name: 'Part 2', title: 'The Forest of Forgotten Whispers' },
    3: { name: 'Part 3' },
    4: { name: 'Part 4' },
    5: { name: 'Part 5' }
};

export const CURRENT_PART = PARTS[1];
