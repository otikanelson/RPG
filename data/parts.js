/**
 * parts.js - one entry for each part of the game.
 *
 * The start page shows the picture of the current part. For a new part: add its wide
 * picture to START in systems/VisualAssets.js, add a line here, and change CURRENT_PART.
 */
import { VISUAL_ASSETS } from '../systems/VisualAssets.js';

export const PARTS = {
    1: { title: 'The Shattered Bazaar', startPicture: VISUAL_ASSETS.START.BAZAAR }
};

export const CURRENT_PART = PARTS[1];
