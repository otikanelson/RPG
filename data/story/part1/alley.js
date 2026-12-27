/** The Dark Alley: the first battle, and coming back later. */
import { lookOf } from "../../../systems/PlaceLooks.js";
import { MONSTERS } from "../../../systems/BattleDialogue.js";
import { lineFor } from "../road.js";
import { SHOP_SOUND } from "./shared.js";

export const ALLEY_SCENES = {
  MonsterBattle: {
    at: "DARK_ALLEY",
    show: "place",
    music: false,
    ambience: ["place", "drone"],
    do: { meet: "alley" },
    texts: (g) => [
      g.flag("brave") && !g.flag("hasMap") ?
        "You follow it all the way back into town, around a corner, and into an alley. Whatever it was, it is not here. Something else is."
      : lookOf(g, "DARK_ALLEY").enter,
      {
        show: g.encounter.monster,
        ambience: ["place", "drone", "heartbeat"],
        sound: MONSTERS[g.encounter.monster].sound,
        content: MONSTERS[g.encounter.monster].introText,
      },
      {
        show: g.encounter.monster,
        content:
          "There is no room to go around it. You pat yourself down for anything that could help. The amulet has started to hum.",
      },
    ],
    choices: [
      {
        text: "Fight",
        battle: (g) => ({ monster: g.encounter.monster, win: "AlleyCleared" }),
      },
    ],
  },

  AlleyCleared: {
    at: "DARK_ALLEY",
    show: "place",
    music: false,
    ambience: ["place"],
    do: {
      flags: { beastSlain: true },
      achievement: {
        id: "first_blood",
        name: "Afraid of Nothing",
        text: "Got through the Dark Alley.",
      },
    },
    texts: (g) => {
      const { lastWords } = MONSTERS[g.encounter.monster] || {};
      return [
        ...(lastWords ? [{ voice: "?", content: lineFor(g, lastWords) }] : []),
        "Then there is nobody in the alley but you. Your hands are shaking. They are not even your hands, and they are shaking.",
        {
          content:
            "You try to remember what you were worried about, before all of this. There was an email that you had not answered. A woman wanted to know if anybody had handed in a toy rabbit. Somebody had. The three months were over last week, and they threw it away. ((I'm sorry for the late reply. I'm sorry about the rabbit.)) You wipe your weapon on your sleeve, and something comes out of you that is nearly a laugh.",
        },
        "There are chalk drawings on the wall, and a hopscotch grid on the ground. Children used to play here. You fought all over it, and it is not even smudged.",
      ];
    },
    next: (g) => (g.flag("hasMap") ? "AlleyExit" : "AlleyToShop"),
  },

  AlleyToShop: {
    at: "DARK_ALLEY",
    ambience: ["place"],
    texts: [
      "On the other side of the crates there is a lane, and in the lane there is a lit window with a painted sign above it. The amulet tugs towards it like a dog that has smelled dinner.",
      'You could go straight on. But you are bleeding on a borrowed body, and your entire plan so far has been "walk forward". A door with a light behind it seems like an improvement.',
    ],
    next: "rightDirectionShort",
  },

  rightDirectionShort: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        art: "RAGNOR_STEPS",
        sound: "bell",
        content:
          "The steps go down a long way for a shop. You leave a handprint on the wall at every one of them. At the bottom there is a door with light around the edges, and a bell.",
      },
      'The man at the counter is not tall, but he is wide. He looks at the blood, and what you are holding, and the state of your sleeves. "You\'ve met the alley," he says. "Shut the door. Buying, or lost?"',
    ],
    choices: [
      { text: "Lost", next: "InventoryExplanation" },
      { text: "Buying", next: "SalesExplanation" },
    ],
  },

  AlleyExit: {
    at: "DARK_ALLEY",
    hub: true,
    ambience: ["place"],
    texts: [
      "The way ahead is clear. At the far end of the alley there is an arch, and under the arch the light is wrong. It is evening light, thick and gold, and it is not evening. There is a smell of oranges and hot sugar. There is no sound coming through at all.",
    ],
    choices: [
      { text: "Step through the arch", next: "BazaarExploration" },
      {
        text: "Search the alley first",
        next: "AlleySearch",
        when: (g) => !g.flag("alleySearched"),
      },
      { text: "Open the map", hint: "Go back and prepare", action: "map" },
    ],
  },

  AlleySearch: {
    at: "DARK_ALLEY",
    ambience: ["place"],
    do: {
      flags: { alleySearched: true, letter: true },
      items: [["minor_health", 1]],
      gold: 12,
    },
    texts: [
      {
        art: "SATCHEL",
        content:
          "Behind the crates there is a satchel with a broken strap. Whoever dropped it was running. There is a potion in it, and twelve gold, and a clean shirt, ironed and folded by somebody who cared how it looked.",
      },
      {
        art: "LETTER",
        sound: "page",
        content:
          'At the bottom there is half a letter. It has been torn down the middle, and burned a little. It must have been read many times, because it is soft as cloth. The top line says, "[[Dear Mother, please don\'t worry]]", and after that you can only make out pieces of it. You put it in your pocket. Somebody will be waiting for that.',
      },
    ],
    next: "AlleyExit",
  },

  AlleyRevisit: {
    at: "DARK_ALLEY",
    hub: true,
    ambience: ["place"],
    texts: (g) => [
      `${lookOf(g, "DARK_ALLEY").again} You did not take a wrong turn. There is only one alley. The hopscotch grid is where it was, and somebody has added a square to it. You decide not to think about who.`,
    ],
    choices: [
      {
        text: "Go through to the bazaar",
        next: (g) => (g.flag("bazaarSeen") ? "BazaarHub" : "BazaarExploration"),
      },
      {
        text: "Search behind the crates",
        next: "AlleySearch2",
        when: (g) => !g.flag("alleySearched"),
      },
      { text: "Open the map", action: "map" },
    ],
  },

  AlleySearch2: {
    at: "DARK_ALLEY",
    ambience: ["place"],
    do: {
      flags: { alleySearched: true, letter: true },
      items: [["minor_health", 1]],
      gold: 12,
    },
    texts: [
      {
        art: "SATCHEL",
        content:
          "Behind the crates there is a satchel with a broken strap. Whoever dropped it was running. There is a potion in it, and twelve gold, and a clean shirt, ironed and folded by somebody who cared how it looked.",
      },
      {
        art: "LETTER",
        sound: "page",
        content:
          'At the bottom there is half a letter. It has been torn down the middle, and burned a little. It must have been read many times, because it is soft as cloth. The top line says, "[[Dear Mother, please don\'t worry]]", and after that you can only make out pieces of it. You put it in your pocket. Somebody will be waiting for that.',
      },
    ],
    next: "AlleyRevisit",
  },
};
