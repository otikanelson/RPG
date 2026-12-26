/** shared.js - small helpers that several files of Part 1 use. */
import { VISUAL_ASSETS } from "../../../systems/VisualAssets.js";
import { HALL_STREETS } from "../road.js";

export const both = (g) => g.has("crypt_key") && g.has("beast_talisman");

export const nextGoal = (g) =>
  both(g) ? "Return to the Shard Chamber with the key and the talisman"
  : g.has("crypt_key") ? "Find the Beast Talisman"
  : g.has("beast_talisman") ? "Find the Crypt Key in the Chapel of Hours"
  : "Find the Crypt Key and the Beast Talisman";

/** The bookshop is not on the map: it belongs to the world you leave. */
export const SHOP = {
  name: "The Last Page",
  art: VISUAL_ASSETS.LOCATIONS.BOOKSHOP,
  about: "",
};

/** Every scene in Ragnor's cellar: no music, only the fire and the one clock that still runs. */
export const SHOP_SOUND = { music: false, ambience: ["fire", "clock"] };

/** Everywhere among the frozen people: no music, only the ringing in your ears. */
export const BAZAAR = {
  at: "BAZAAR_STREETS",
  music: false,
  ambience: ["hush"],
};

/** A wrong answer at the chapel door takes a quarter of your full health, so four of them kill you. */
export const doorAnswer = (scene) => (g) =>
  g.stats.health > 0 ? scene : "DoorKills";

/**
 * Tobin only lives if he is carried home, and that takes two people: you, and Sylas once you work with him.
 * If you could have carried him and did not, you get one more chance and never a third.
 * flag tobin: undefined | 'heavy' (you tried by yourself) | 'left' | 'robbed' | 'saved' (he is in the shop)
 */
export const withSylas = (g) => g.flag("sylas") === "ally";

export const canSaveTobin = (g) =>
  g.flag("tobin") !== "saved" && !g.flag("tobinTwice");

export const secondChance = (g) =>
  (g.flag("tobin") === "left" || g.flag("tobin") === "robbed") &&
  !g.flag("tobinTwice") &&
  (withSylas(g) || !g.flag("tobinHeavy"));

export const inTheCrowd = (g) =>
  !g.flag("tobin") ||
  (g.flag("tobin") === "heavy" && withSylas(g)) ||
  secondChance(g) ||
  !g.flag("childSeen") ||
  (g.flag("letter") && !g.flag("letterDone"));

/** The empty streets between the crowd and the great hall. */
export const hallStreet = (g) => ({
  name: "The way to the great hall",
  about: "",
  ...HALL_STREETS[g.flag("hallAt") === "far" ? 1 : 0],
});

/** What became of the woman with the letter. */
export const onTheWayHome = (g) =>
  ({
    given: [
      {
        art: "FROZEN_WOMAN",
        content:
          "There is a woman in a blue hood standing quite still in the middle of all of it, and for a moment your stomach turns over. Then you see that she is reading. She gets to the end, and she looks up, and she starts to ask people about an old gentleman who writes everything down.",
      },
    ],
    bottle: [
      {
        art: "FROZEN_WOMAN",
        content:
          "There is a woman in a blue hood sitting on a step with a letter in her lap. She is coughing. She is going through the straw in her basket with one hand, over and over, as if she might have missed something.",
      },
    ],
    torn: [
      {
        art: "FROZEN_WOMAN",
        content:
          'There is a woman in a blue hood stopping people in the road. She has half a letter, and she is asking if anybody has seen the rest. She asks you.\n\n<<"No.">>\n\nYou keep your hand in your pocket.',
      },
    ],
  })[g.flag("letterDone")] || [
    {
      art: "FROZEN_WOMAN",
      ambience: ["wind"],
      content:
        "Everybody is laughing, or shouting somebody's name. In the middle of it there is a woman in a blue hood, and she is crying. She has half a letter in her hands, and she keeps turning it over, as if the rest of it might be on the back. People dance around her. One of them takes her by the arm to dance with her, and then he sees her face, and he lets go.",
    },
    ...(g.flag("letter") ?
      [
        {
          art: "LETTER",
          sound: "page",
          content:
            "You put your hand in your pocket. [[The other half is there.]] You had forgotten it. You push your way through to where she was standing, and it takes too long, and she has gone.",
        },
      ]
    : []),
  ];
