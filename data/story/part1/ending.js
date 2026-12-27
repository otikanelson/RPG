/** The end of Part 1. */
import { onTheWayHome } from "./shared.js";
import { tonight } from "../../../systems/House.js";
import { twoShoes } from "./missions/small-shoe.js";

/** Nobody sings the old one any more, once it has come out what happened to him (missions/bishop.js). */
const song = (g) =>
  g.flag("bishop") === "truth" ? "" : " a dirty song about a bishop";

export const ENDING_SCENES = {
  ReturnToShop: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    do: { objective: "Say goodbye, then leave by the East Gate" },
    texts: (g) =>
      g.flag("tobinDead") ?
        [
          {
            show: "place",
            content:
              "You walk back through streets full of people hugging each other. The bell is still ringing. There are dogs everywhere, and a smell of burnt chestnuts, and an old man is standing in his own doorway, patting the wall. At the shop the door is standing open, for the first time since you have known it.",
          },
          ...onTheWayHome(g),
          ...twoShoes(g),
          {
            art: "ELIZA_GRIEF",
            content:
              "They have already heard. Eliza is sitting at the table with a red scarf in front of her. She does not look up when you come in.",
          },
          g.flag("tobin") === "robbed" ?
            '"They said that his purse was gone," she says. "Somebody took it before. While he was just standing there." She looks up then, and you see her see it, there on your belt, with her own stitching along the seam.'
          : g.flag("promise") ?
            '"You promised," she says. She does not say it in an angry way. It would be easier if she had.'
          : '"Did you see him in there?" she says. "Before?" You open your mouth. She watches you decide what to say, and that is an answer.',
          {
            show: "MerchantRagnor",
            content:
              'Ragnor walks you to the steps. He seems much smaller. "You saved the town," he says. "I know that. They\'ll be putting up a statue." He holds the door. "You don\'t need to come back here."',
          },
        ]
      : [
          {
            show: "place",
            content:
              "You walk back through streets full of people hugging each other. The bell is still ringing. There are dogs everywhere, and a smell of burnt chestnuts, and an old man is standing in his own doorway, patting the wall. At the shop the door is standing open, for the first time since you have known it.",
          },
          ...onTheWayHome(g),
          ...twoShoes(g),
          {
            show: "place",
            content:
              `You stop at the corner for a minute, before they can see you. Nobody will have noticed yet that you are gone. ${tonight(g).n > 1 ? "It is only a few nights" : "It is only one night"}. There will be the email, and the washing, and a letter from the bank. ((Two more. Then the washing.)) You have never looked forward to it so much.`,
          },
          'You can hear them from the lane. "...[[weeks]], Tobin! You were gone for weeks! I thought that you were..." "I got the bread, though." "I will [[kill]] you." "Has anybody seen my hat?" A young man in a red scarf is being hugged hard enough to change his shape.',
          ...(g.flag("purse") ?
            [
              {
                voice: "Tobin",
                content:
                  '"I had a purse," says Tobin. He is patting his belt. "Eliza, you made it for me. I must have dropped it." He looks at you, and he smiles, because he does not know you, and you are the person who carried him home. You put your hand over your own belt.',
              },
            ]
          : []),
          {
            show: "ElizaHappy",
            content:
              'Eliza sees you over his shoulder. She crosses the room and holds your borrowed face in both her hands, and she looks for you in it, right at the back, until she finds you. "Thank you," she says. "Whoever you are."',
          },
          {
            show: g.flag("greedy") ? "MerchantRagnor" : "RagnorSmirk",
            content:
              g.flag("greedy") ?
                'Ragnor blows his nose like a trumpet. Then he puts twenty gold on the counter, next to the twenty that he gave you before. "I had you wrong," he says gruffly. "I don\'t often. Take it before I recover."'
              : 'Ragnor blows his nose like a trumpet, reaches under the counter, and puts down two of the good potions and a heap of coins. "No charge," he says. It clearly causes him physical pain. "Don\'t [[ever]] tell anyone that I said that."',
          },
        ],
    next: (g) => (g.flag("tobinDead") ? "ImdallReturns" : "ShopGift"),
  },

  ShopGift: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    do: (g) => {
      g.mend();
      return { heal: "full", gold: 30, items: [["major_health", 2]] };
    },
    texts: [
      'You stay for supper. There is soup, and the famous bread, which is a month old, and still warm. Nobody says anything about that. Tobin recites something that he has composed for the occasion. He rhymes "shard" with "cart". Nobody has the heart to stop him, and for about an hour you forget to be afraid.',
      "Afterwards you dry the plates, because you can't sit still while somebody else does it. You were brought up that way. You put them in the wrong cupboard. At home they go on the left, over the kettle. Eliza moves them without a word, and then she lights the lamp in the window, and you have to look at something else for a while.",
    ],
    next: "ImdallReturns",
  },

  // In Part 1 Imdall is an honorable old mage: warm, proud of the player, and a bit forgetful (Otika, 26 Dec 2026).
  // Every answer ends with him having the shard, and he never tricks the player out of it.
  // The player does not ask him about the Warden: it would show that he knows him.
  ImdallReturns: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      {
        art: "STREET_RUINS",         // the square's own picture is still on fire
        content:
          "The amulet calls you to the square at dusk. The fires are out. Somebody has set candles along the edge of the melted fountain, and there are people sitting around it, wrapped in blankets, not saying very much. V'ial Imdall is going from one to the next with a pot of soup. He has been doing it for some time, and nobody has told him that it is cold.",
      },
      'Then he sees you, and he forgets the soup. "You are [[back]]," says Imdall. He puts the pot down on somebody\'s foot. He walks all the way around you, and he counts your arms, and he looks very pleased with the number. "Oh, well done," he says. "Well [[done]]."',
      'He holds up one finger. "That is one. Two more, and that dreadful hole will shut. And then..." He looks at the finger for a while, as if he were waiting for it to go on. He puts it away.\n\n<<"Did you do your part?">>\n\n"My...? Oh! Yes. Yes, that went very nicely, thank you for asking."',
      {
        when: (g) => g.flag("erasmus"),
        content: "((He can't swim. That's all that anybody has got against him.))",
      },
      {
        art: "IMDALL_REACH",
        content:
          "He holds out his hand for the shard. It is an old hand, with ink on it, and it shakes a little.",
      },
    ],
    choices: [
      {
        text: "Here. It's heavier than it looks",
        next: "ImdallGive",
        do: { flags: { imdall: "trusted" } },
      },
      {
        text: "Can't I carry it myself?",
        next: "ImdallDeflect",
        do: { flags: { imdall: "careful" } },
      },
      {
        text: "Is everybody all right?",
        next: "ImdallCount",
        do: { flags: { imdall: "asked" } },
      },
      {
        text: "What is this?",
        hint: "Show him the list from the chapel",
        next: "ImdallConfront",
        when: (g) => g.flag("hasList"),
        do: { flags: { imdall: "list" } },
      },
    ],
  },

  ImdallGive: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      {
        art: "SHARD",
        content:
          'You put it into his hand. He holds it up to the candles, and the light goes all over his face, and for a moment you can see what he must have looked like when he was young. "There you are," he says. He says it to the shard.',
      },
    ],
    next: "ImdallWraps",
  },

  ImdallDeflect: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      '"You can," says Imdall at once. "You found it." He sits down on the edge of the fountain, and he moves over, so that there is room for you. You both look up at the hole. It makes no sound at all.',
      '"It is only that it can\'t do much good in a pocket," he says after a while. "It has to go back up there. I was going to see to it tonight." He doesn\'t hold out his hand again. He only sits there, and offers you some of the soup.\n\nIt is very cold. You give him the shard.',
    ],
    next: "ImdallWraps",
  },

  ImdallCount: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: (g) => [
      ...(g.flag("tobinDead") ?
        [
          'Imdall lowers his hand. "Four hundred and nine," he says. "I stood at the end of the market, and I counted them as they came out." He takes out his little book, and he finds the page, and he shows it to you. There is one name on it. [[Tobin.]] Under it, in very small letters, it says: Went out for the bread.\n\n"I thought that somebody should write that down," says Imdall.',
        ]
      : [
          'Imdall lowers his hand. "Four hundred and nine," he says. "I stood at the end of the market, and I counted them as they came out. And they have all gone home to supper." He beams at you. "I counted them twice. It was so nice the first time."',
        ]),
      "You give him the shard. He had forgotten to ask for it again.",
    ],
    next: "ImdallWraps",
  },

  // Only if you tore the list of names out of the register in the chapel.
  ImdallConfront: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      "You unfold the page, and you hold it up. Nine names, and nine crosses.",
      'Imdall reads it, all the way down, and his lips move a little. "They came to help," he says. "The same as you. I write down the names, because nobody else would." He folds the page up again, along your folds, and he gives it back to you. "I should have told you," he says. "I did mean to."',
    ],
    choices: [
      {
        text: "He knows them by heart. That's more than anybody else does",
        thought: true,
        next: "ImdallListGiven",
        do: { flags: { nineNames: "kind" } },
      },
      {
        text: 'Nine people. And he "meant to"',
        thought: true,
        next: "ImdallListGiven",
        do: { flags: { nineNames: "doubt" }, suspect: { "V'ial Imdall": 1 } },
      },
    ],
  },

  ImdallListGiven: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: ["You give him the shard."],
    next: "ImdallWraps",
  },

  ImdallWraps: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    do: { take: ["arcane_shard"] },
    texts: [
      {
        sound: "pen",
        content:
          'He wraps the shard in a handkerchief. Then he pats his pockets until he finds a piece of string and a small paper label. He writes one word on it, and he ties it on. [[Sky.]] "So that I don\'t lose it," says Imdall.\n\n((That\'s exactly how I would have done it.))',
      },
      '"The next one is in the forest, to the east," he says. "There is a young mage in there. Do be patient with her. She gets quite [[confused]]." He does up the top button of your coat, because it is getting cold. "You are good at this," says Imdall. "I am so glad that it was you."',
      {
        // You left the troll to its digging, or you asked it for the door (missions/troll.js). Nobody finds out what it wanted.
        when: (g) => ["gave", "digging"].includes(g.flag("troll")),
        art: "troll-hole",
        content:
          "The digging has stopped. You notice it on your way out of the square. The hole is empty, and somebody has swept it. Everything that was in it is standing beside the fountain in rows, with the big things at the back: a cart, and a birdcage, and a wooden leg, and seven left shoes. People are walking along the rows with their candles, quite quietly, the way that you do in a shop. There isn't any troll.",
      },
      {
        art: "STREET_RUINS",
        voice: "V'ial Imdall",
        content:
          'When you look back from the corner, somebody has told him about the soup. "Is it?" he is saying. "Oh dear. And you [[ate]] it?"',
      },
    ],
    // One last drink first (data/story/tavern/last-drink.js), unless you have never been there.
    next: (g) => (g.flag("tavernSeen") ? "LastDrink" : "EndSequence"),
  },

  EndSequence: {
    at: "EAST_GATE",
    show: "place",
    do: {
      objective: "Part 1 complete",
      achievement: {
        id: "part1",
        name: "The Shattered Bazaar",
        text: "Completed Part 1.",
      },
    },
    texts: (g) => [
      "There is not much left of the East Gate. The towers have come down across the road, and the doors are lying where they fell. There is a guard's hut, with two chairs in it and two cups. Beyond that the ground is black and wet, and the trees that are still standing have no branches. The real forest begins behind them, where it is already dark.",
      g.flag("lamp") === "notYet" ?
        `You leave Beggerit by the East Gate as the lamps come on. They come on one at a time, a little way apart, and you do not see who is lighting them. Behind you there are voices, and hammering, and somebody singing${song(g)}. In front of you, the road goes in under the trees.`
      : `You leave Beggerit by the East Gate as the lamps come on. Behind you there are voices, and hammering, and somebody singing${song(g)}. In front of you, the road goes in under the trees.`,
      {
        voice: "Hesta",
        // In the new tavern you may have seen her sit down already.
        content: `Hesta is sitting beside the road, on her bucket. She has turned it upside down. ${g.folk.Hesta?.met ? "" : "It is the first time that you have seen her sit. "}She looks at you, and then at the trees. "Go on, then," she says.`,
      },
      "It is a bit more than twenty minutes on foot, this time. You turn up your collar, out of habit, although it is not raining. You try to work out what day it is. If it is Wednesday, then your sister has rung by now. ((I'll ring her back. Before I've even got my coat off.))",
      "You put your hand in your pocket for the shard, and it isn't there. It takes you a moment to remember that you gave it to him.",
      g.flag("brand") === "light" ?
        "The mark in your palm gives off just enough light to walk by. It isn't much. You find that you are glad of it."
      : "The mark in your palm is cold, and the dark between the trees seems to make a little room for you. You find that you are not sure how you feel about that.",
      "Then the forest leans down and whispers your name. Not the name that they call you here. [[Your own one.]] It has got the voice exactly right.",
    ],
    next: "PartOneEnd",
  },

  PartOneEnd: {
    at: "EAST_GATE",
    show: "place",
    texts: (g) => {
      const minutes = Math.max(1, Math.round(g.playSeconds / 60));
      const lean = g.tally.light - g.tally.shadow;
      return [
        [
          "[[END OF PART 1: THE SHATTERED BAZAAR]]",
          `Time played: ${minutes} minutes.   Level reached: ${g.stats.level}${g.waiting ? `, and ${g.waiting} more as soon as you sleep` : ""}.\nBattles: ${g.tally.fights}.   Perfect answers: ${g.tally.perfect}.   Defeats: ${g.tally.defeats}.`,
          [
            g.flag("tobinDead") ?
              "Tobin did not come home."
            : "Tobin came home.",
            {
              friend: "Sylas says that you are his best customer.",
              enemy: "Sylas will be waiting for you in the forest.",
              respect: "Sylas still wants your boots.",
            }[g.flag("sylasEnd")] || "",
            "Imdall is very proud of you.",
          ]
            .filter(Boolean)
            .join(" ") + "\n" + (
            lean > 1 ? "The Soulbrand is leaning towards the [[light]]."
            : lean < -1 ? "The Soulbrand is leaning towards the [[shadow]]."
            : "The Soulbrand has not made up its mind about you."
          ),
          "To be continued in Part 2: The Forest of Forgotten Whispers.",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ];
    },
    choices: [
      { text: "Watch the credits", action: "credits" },
      { text: "Return to the main menu", action: "menu" },
    ],
  },
};
