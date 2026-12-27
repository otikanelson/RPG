/** The Shattered Bazaar: arriving, the crowd, and the counting child. */
import {
  both,
  BAZAAR,
  withSylas,
  canSaveTobin,
  secondChance,
  inTheCrowd,
} from "./shared.js";
import { childNeedsShoe } from "./missions/small-shoe.js";

export const BAZAAR_SCENES = {
  BazaarExploration: {
    ...BAZAAR,
    do: {
      flags: { bazaarSeen: true },
      discover: ["OLD_CHAPEL", "SHARD_CHAMBER"],
      objective: "Explore the frozen bazaar and find the shard",
    },
    texts: [
      {
        art: "BAZAAR_LANTERNS",
        content:
          "You step through the arch, and the sound stops. The wind, your boots, your own breathing. It is like putting your head under water.",
      },
      {
        art: "BAZAAR_CROWD",
        content:
          "The bazaar is full. That is what nobody told you. You had thought that it would be empty. There are hundreds of people here, with their baskets and their dogs, and every one of them has stopped.",
      },
      {
        art: "BAZAAR_MARKET",
        content:
          "There are stalls down both sides, under striped cloth. Oranges, candles, knives, a barrel of eels tied in one still knot. The steam over a pan of chestnuts is standing up like wool. Between a woman's hand and a shopkeeper's there is a coin, in the air, showing its edge.",
      },
      {
        art: "FROZEN_MAN",
        content:
          'You have to turn sideways to get between them. They are warm. You can feel it coming off their faces as you go by.\n\n<<"Sorry. Sorry.">>\n\nAfter the first few you notice that you are whispering it.',
      },
      {
        art: "BAZAAR_MARKET",
        content:
          "There is a market at home on Saturdays, two streets from you. You always go too late, when they are packing up, and the man with the fruit gives you the soft ones for nothing. ((I don't even know his name.)) You look at the faces, and you wish that you had asked.",
      },
      {
        art: "BAZAAR_TOWER",
        content:
          "Above the roofs there is a clock tower. The hammer has stopped a hand's width from the bell. The birds have stopped as well. Behind them the sky is cracked like a plate, and through the cracks there is a color that you do not have a word for.",
      },
      {
        art: "BAZAAR_TOWER",
        content:
          "At home the man upstairs plays the same song on the piano every night, and every night he stops at the same place. You lie there, and you wait for the rest of it. You are looking at the hammer. ((Go on. Finish it.))",
      },
      {
        art: "FROZEN_MAN",
        ambience: ["hush", "heartbeat"],
        content:
          "When you look down again, the man in front of you is looking at you. He was looking at you before. You are almost sure that he was.",
      },
      {
        art: "BAZAAR_TOWER",
        voice: "?",
        sound: "rift",
        content:
          'Then something speaks, inside your head, in a voice like a cracked bell. [["Another one. How many of you must I break?"]]',
      },
    ],
    choices: [
      { text: "Go in among the crowd", next: "BazaarWalk" },
      { text: "Keep to the walls", next: "StealthApproach" },
    ],
  },

  BazaarHub: {
    ...BAZAAR,
    hub: true,
    texts: (g) => [
      both(g) ?
        {
          art: "BAZAAR_TOWER",
          content:
            "The crowd stands and waits. The key and the talisman knock together in your pouch, and each time they do, one of the birds over the tower is a little further on than it was.",
        }
      : {
          art: "BAZAAR_CROWD",
          content:
            "You stand in the middle of the stopped market. The chapel is to the north, with green light under its gate. To the south the street goes down towards a red glow that never flickers. A long way to the east, past the last of the crowd, is the great hall, and the amulet pulls towards it like a dog that has seen its own house.",
        },
    ],
    choices: [
      { text: "Go in among the crowd", next: "BazaarWalk", when: inTheCrowd },
      {
        text: "Call out whoever is watching you",
        next: "StealthApproach",
        when: (g) => !g.flag("sylas"),
      },
      {
        text: "Find Sylas and take his offer",
        next: "SylasSecondThoughts",
        when: (g) =>
          g.flag("sylas") === "refused" &&
          (!g.has("beast_talisman") || (g.flag("tobin") && canSaveTobin(g))),
      },
      {
        text: "Head for Butcher's Row",
        next: "HoundsApproach",
        when: (g) =>
          g.map.discovered.includes("BUTCHERS_ROW") &&
          g.flag("sylas") !== "ally" &&
          g.flag("sylas") !== "refused" &&
          !g.flag("houndsSlain"),
      },
      {
        text: "Head for Butcher's Row alone",
        next: "HoundsApproach",
        when: (g) => g.flag("sylas") === "refused" && !g.flag("houndsSlain"),
      },
      {
        text: "Follow Sylas into the passages",
        next: "AcceptSylasHelp",
        when: (g) => g.flag("sylas") === "ally" && !g.flag("slimeSlain"),
      },
      {
        text: "Walk to the great hall",
        hint: "A long way, and you may not be alone",
        next: "HallWalk",
      },
      {
        text: "Go to the chapel",
        next: (g) =>
          g.flag("hoursSolved") ? "ChapelCrypt"
          : g.flag("chapelSeen") ? "ChapelDoor"
          : "ChapelArrival",
        when: (g) => !g.has("crypt_key"),
      },
      { text: "Open the map", action: "map" },
    ],
  },

  // ---------------------------------------------------------------- in among the frozen people
  BazaarWalk: {
    ...BAZAAR,
    hub: true,
    texts: (g) => [
      {
        art: "FROZEN_MAN",
        content:
          g.flag("walked") ?
            "The man with the beard is still looking at you. You have come in from the other side this time."
          : "You go from face to face. A woman is laughing with her head back, and you can see all of her teeth. A boy is falling over a dog. The longer you look at them, the more it seems that they are being very, very patient with you.",
      },
      ...(g.flag("childSeen") ?
        []
      : [
          {
            art: "BAZAAR_CHILD",
            voice: "?",
            do: { flags: { walked: true } },
            content:
              "Somewhere further in, somebody is counting. It is a child's voice, and it is in no hurry.",
          },
        ]),
    ],
    choices: [
      {
        text: "Look for a red scarf",
        next: "MonsterEncounter",
        when: (g) => !g.flag("tobin"),
      },
      {
        text: "Fetch Tobin, with Sylas",
        hint: "Costs 12 health",
        next: "TobinCarry",
        when: (g) => g.flag("tobin") === "heavy" && withSylas(g),
        do: { flags: { tobin: "saved" }, light: 2, health: -12 },
      },
      {
        text: "Go back to the bakery",
        hint: (g) => (withSylas(g) ? "You will not go back twice" : undefined),
        next: (g) => (withSylas(g) ? "BakeryAgain" : "TobinHeavy"),
        when: secondChance,
      },
      {
        text: "Follow the counting",
        next: "CountingChild",
        when: (g) => !g.flag("childSeen"),
      },
      {
        text: "Go back to the girl who was counting",
        next: "ChildShoe",
        when: childNeedsShoe,
      },
      {
        text: "The woman with the folded hands",
        next: "LetterWoman",
        when: (g) => g.flag("letter") && !g.flag("letterDone"),
      },
      { text: "Get out of the crowd", next: "BazaarHub" },
    ],
  },

  // ---------------------------------------------------------------- the child who counts
  CountingChild: {
    ...BAZAAR,
    ambience: ["hush", "drone"],
    do: { flags: { childSeen: true, walked: true } },
    texts: [
      {
        art: "BAZAAR_CHILD",
        voice: "?",
        content:
          '"...six," she says. "Seven."\n\nShe is standing by herself in the middle of the street, with her back to you. Two plaits, and a shawl that is too big for her. Everybody around her is as still as furniture.',
      },
      {
        art: "BAZAAR_CHILD",
        content:
          "You walk around her, to see her face. She must turn as you do, although you do not see it. However far around you go, it is the back of her head. She is standing on one leg. The other foot is on top of it, to keep warm. It is bare.",
      },
      {
        art: "BAZAAR_CHILD",
        voice: "?",
        content:
          '"Eight," she says. She waits. "Nine."\n\nThen she does not say anything for a while. "It\'s hide and seek," she says. "I\'m not allowed to look. Are you counting too?"',
      },
    ],
    choices: [
      {
        text: "Yes",
        next: "ChildAnswered",
        do: { flags: { countAnswer: "Yes" } },
      },
      {
        text: "No. I am only passing",
        next: "ChildAnswered",
        do: { nudge: -0.04, flags: { countAnswer: "No, only passing" } },
      },
      {
        text: "I will count with you",
        next: "ChildAnswered",
        do: { nudge: 0.04, flags: { countAnswer: "I will count with you" } },
      },
    ],
  },

  ChildAnswered: {
    ...BAZAAR,
    texts: [
      {
        art: "BAZAAR_CHILD",
        voice: "?",
        content: '"All right," she says. "[[Ten.]]"',
      },
      {
        art: "BAZAAR_CHILD",
        content:
          "You wait for eleven. It does not come. After some time you put your hand in front of where her mouth ought to be, and there is no breath, and you see that she is as still as all the others.\n\nYou leave rather quickly. You do not look for anybody who might be hiding.",
      },
    ],
    next: "BazaarWalk",
  },
};
