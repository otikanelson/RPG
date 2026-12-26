/**
 * Part 1: The Shattered Bazaar. This file only collects the scenes.
 *
 * One file for each place, and one for each mission (in missions/). To add a mission: make a file there,
 * and add it to the two lists below. Things that several files need are in shared.js.
 * How a scene is written is explained at the top of systems/DialogueEngine.js.
 * Run `node tools/check-story.mjs` after editing: it finds dead links, scenes nobody can reach,
 * and estimates how long the part takes to play.
 */
import { TAVERN_SCENES } from "../tavern.js";
import { NEW_TAVERN_SCENES } from "../tavern/index.js";
import { NEW_TAVERN } from "../../../core/Switches.js";
import { ROAD_SCENES } from "../road.js";
import { BOOKSHOP_SCENES } from "./bookshop.js";
import { IMDALL_SCENES } from "./imdall.js";
import { HESTA_SCENES } from "./hesta.js";
import { SHOP_ARRIVAL_SCENES } from "./shop-arrival.js";
import { SUPPER_SCENES } from "./supper.js";
import { SHOP_SCENES } from "./shop.js";
import { ALLEY_SCENES } from "./alley.js";
import { ROAD_AND_SQUARE_SCENES } from "./road-and-square.js";
import { TAVERN_IN_PART_1 } from "./tavern.js";
import { BAZAAR_SCENES } from "./bazaar.js";
import { SYLAS_SCENES } from "./sylas.js";
import { CHAPEL_SCENES } from "./chapel.js";
import { SHARD_CHAMBER_SCENES } from "./shard-chamber.js";
import { ENDING_SCENES } from "./ending.js";
import { TROLL_SCENES } from "./missions/troll.js";
import { LETTER_SCENES } from "./missions/letter.js";
import { TOBIN_SCENES } from "./missions/tobin.js";
import { HOUNDS_SCENES } from "./missions/hounds.js";

export const FIRST_SCENE = "Prologue";

export const STORY = {
  // In every part: the guests of the tavern, and whatever finds you on the road
  ...(NEW_TAVERN ? NEW_TAVERN_SCENES : TAVERN_SCENES),      // core/Switches.js
  ...ROAD_SCENES,

  // Places
  ...BOOKSHOP_SCENES,
  ...IMDALL_SCENES,
  ...HESTA_SCENES,
  ...SHOP_ARRIVAL_SCENES,
  ...SUPPER_SCENES,
  ...SHOP_SCENES,
  ...ALLEY_SCENES,
  ...ROAD_AND_SQUARE_SCENES,
  ...TAVERN_IN_PART_1,
  ...BAZAAR_SCENES,
  ...SYLAS_SCENES,
  ...CHAPEL_SCENES,
  ...SHARD_CHAMBER_SCENES,
  ...ENDING_SCENES,

  // Missions
  ...TROLL_SCENES,
  ...LETTER_SCENES,
  ...TOBIN_SCENES,
  ...HOUNDS_SCENES,
};
