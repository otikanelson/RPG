/** The shop whenever you come back. */
import { SHOP_SOUND } from "./shared.js";

/** You stepped over it on the first day. */
const SHOE =
  "On the other side of the lane there is a cartwheel, and a birdcage, and one small shoe.";

/** What you can ask Eliza once you know something, or once you believe that you do. */
const elizaQuestions = (g) => [
  // Two notes that belong together: data/story/tavern/notes.js
  ...(g.linked("thumb") && !g.flag("askedThumb") ?
    [{ text: "Did you tie up this thumb?", next: "ElizaThumb" }]
  : []),
  ...((g.suspicion.Eliza || 0) >= 2 && g.annoyed.Eliza < 2 && !g.flag("askedJar") ?
    [{ text: "What does he do with the answers?", next: "ElizaJar" }]
  : []),
];

export const SHOP_SCENES = {
  ShopHub: {
    at: "MERCHANTS_SHOP",
    hub: true,
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: (g) => [
      ...(g.flag("justBought") ?
        [
          g.flag("ledgerSeen") ?
            {
              do: { flags: { justBought: null } },
              art: "COINS",
              sound: "pen",
              content:
                "Ragnor writes it in the ledger, and blows on the ink, and waits until it is dry before he looks at you again.",
            }
          : {
              do: { flags: { justBought: null, ledgerSeen: true } },
              art: "COINS",
              sound: "pen",
              content:
                "Ragnor writes it in the ledger. There are three kinds of handwriting on the page. One of them is round, and careless, and it stops halfway down. He sees you looking, and shuts the book.",
            },
        ]
      : []),
      // She makes the strong ones again, now that he is home (missing in data/ItemRegistry.js).
      ...(g.flag("tobin") === "saved" && !g.flag("burner") ?
        [
          {
            do: { flags: { burner: true } },
            show: "Eliza",
            sound: "glass",
            content:
              'Eliza has lit the small burner in the back room. There is dust on it. "This one isn\'t for headaches," she says, and she puts a narrow bottle up on the shelf, in the place that was empty. "[[Don\'t]] drink it for fun."',
          },
        ]
      : []),
      // Dying a lot shows. They each notice it once.
      g.tally.defeats >= 4 && !g.flag("elizaNoticed") ?
        {
          do: { flags: { elizaNoticed: true } },
          show: g.annoyed.Eliza >= 2 ? "ElizaAnnoyed" : "ElizaWorried",
          content:
            g.annoyed.Eliza >= 2 ?
              "Eliza looks at the state of you. She opens her mouth, and then she remembers that she is not talking to you, and she goes back to her bottles."
            : 'Eliza takes one look at you and fetches a wet cloth. She cleans something off the side of your face. "You have to [[sleep]] sometimes," she says. "Go to the Lantern. Lie down. The sky will still be broken in the morning."',
        }
      : g.tally.defeats >= 10 && !g.flag("ragnorNoticed") ?
        {
          do: { flags: { ragnorNoticed: true } },
          show: "MerchantRagnor",
          content:
            g.annoyed.Ragnor >= 2 ?
              '"Don\'t bleed on the floor," says Ragnor.'
            : '"Sit down before you fall down," says Ragnor. He looks at your arms, and your neck, and the way that you are standing. "I have seen men come off the wall looking better than that," he says. "And we were [[carrying]] those."',
        }
        // How they feel about you comes next; otherwise, what has happened.
      : g.annoyed.Ragnor >= 2 ?
        'There is an empty hook on the wall where the big axe used to hang. Ragnor sees you looking. "Sold," he says. You both know that nobody else has been in.'
      : g.annoyed.Eliza >= 2 ?
        {
          art: "RAGNOR_BACKROOM",
          content:
            "Somebody has moved the strong potions to the top shelf, behind the lamp oil. Eliza is in the back room with the door half shut. She does not come out.",
        }
      : g.annoyed.Ragnor === 1 ?
        '"You again," says Ragnor, without looking up. "The shelves haven\'t moved."'
      : g.flag("tobin") === "saved" ?
        {
          art: "RAGNOR_CELLAR",
          content:
            "Tobin is standing by the fire with a blanket around him and one hand up. Ragnor says good morning to him, very quietly, when he thinks that nobody can hear.",
        }
      : g.flag("bazaarSeen") ?
        {
          show: "MerchantRagnor",
          content:
            "\"You've been inside,\" says Ragnor. It isn't a question. \"You're walking like them. Like you're waiting to be allowed.\" He pushes the good chair towards you with his foot.",
        }
      : g.tally.fights > 2 ?
        {
          show: "RagnorSmirk",
          content:
            'Ragnor looks you up and down and counts your limbs. "Still four," he says. "Good. Dead customers never come back. Mostly."',
        }
      : {
          art: "RAGNOR_CELLAR",
          content:
            "The fire ticks, and the clock ticks, and now and then a card is turned over. Ragnor pretends to read his ledger. Eliza pretends that she is not watching the door.",
        },
    ],
    choices: [
      {
        text: "Browse the shelves",
        hint: "Weapons, armor, potions",
        action: "shop",
      },
      { text: "Talk to Eliza", next: "ElizaTalk" },
      {
        text: "Sit with the armored man",
        next: "CardGame",
        when: (g) => !g.flag("playedCards"),
      },
      { text: "Any advice for a fight?", next: "RagnorAdvice" },
      {
        text: "What did he buy, the man before me?",
        next: "RagnorBuyer",
        when: (g) =>
          (g.suspicion.Ragnor || 0) >= 2 && g.annoyed.Ragnor < 2 && !g.flag("askedBuyer"),
      },
      {
        text: "Leave the shop",
        next: (g) =>
          g.annoyed.Ragnor >= 3 && !g.flag("sleepAnswer") ?
            "RagnorAsks"
          : "LeavingShop",
      },
    ],
  },

  RagnorAdvice: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: (g) =>
      g.annoyed.Ragnor >= 2 ?
        [
          '"Yes," says Ragnor. "Don\'t die in here." He turns a page of his ledger. When you go on standing there, he turns it back again, and reads it a second time.',
        ]
      : [
          {
            show: "RagnorSmirk",
            content: 'Ragnor does not look up from his counting. He points over his shoulder at a shelf with a pen. "Advice is free. Good advice is on the second shelf."',
          },
          'He relents. "All right. Whatever wants to kill you will show you how, first. A big swing, you [[block]]. A sharp point, you [[parry]]. Anything wide, get out of the way of it."',
          '"Same with their guards. Hard ones want a heavy hand. Slanted ones want a deep thrust. If it goes to smoke on you, be [[quick]]. And change your footing. I\'ve buried three men who only knew the one stance, and I liked two of them."',
          '"And there will be something sitting on that shard," he says. "There always is. Hit it hard, and get out, and shut that sky for us."',
        ],
    next: "ShopHub",
  },

  ElizaTalk: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: (g) =>
      g.flag("tobin") === "saved" ?
        [
          {
            show: "ElizaHappy",
            content:
              "Eliza has pulled her stool up next to him. She is telling him everything that he has missed, and when you come in she stops, and goes a little red.",
          },
          {
            show: "ElizaSmirk",
            content:
              '"He is a much better listener like this," she says. "Go and start that clock. I have got to the part where he owes me an apology."',
          },
        ]
      : g.flag("tobin") === "robbed" ?
        [
          {
            show: "ElizaTired",
            content:
              'She asks if you have seen him.\n\n<<"It\'s a big bazaar.">>\n\nTobin\'s coins are very heavy in your pouch, and you have the odd feeling that she can hear them.',
            do:
              g.flag("elizaHeard") ?
                {}
              : { annoy: { Eliza: 2 }, flags: { elizaHeard: true } },
          },
          {
            show: "ElizaAnnoyed",
            content: '"Yes," says Eliza, after a moment. "I suppose it is."',
          },
        ]
      : g.flag("tobin") === "heavy" ?
        [
          "You tell her that you have found him. You tell her about the beam, because she can see that there is something, and that he is too heavy for you by yourself.",
          {
            show: "ElizaWorried",
            content:
              '"Then find somebody," says Eliza. She has gone very white. "There must be [[somebody]] in there who can still walk. Please. Before that clock starts."',
          },
        ]
      : g.flag("tobin") === "left" ?
        [
          {
            show: "ElizaTired",
            content:
              "You tell her that you saw him. You tell her that he looked peaceful. You do not tell her about the beam.",
          },
          {
            show: "ElizaWorried",
            content:
              '"But he was all right?" she says.\n\n<<"Nothing can happen to him while the clock is stopped.">>\n\nIt is nearly true, and you leave very quickly.',
          },
        ]
      : [
          {
            art: "ELIZA_GRIEF",
            content:
              "You find her at the table with her face in her hands. When she hears you she takes them away, and she is trying not to look tearful. You would almost have believed it.",
          },
          {
            art: "ElizaTired",
            content:
              "\"He is twenty-three,\" she says. \"He thinks that he is a poet. He is not a poet. He rhymed 'heart' with 'cart' four times in one verse, and I told him so. That was the last thing I told him.\"",
          },
          {
            art: "ElizaWorried",
            content: '"The scarf is red. Please just look for the red."',
          },
        ],
    choices: (g) =>
      g.flag("tobin") || g.flag("saidDead") ?
        elizaQuestions(g).length ?
          [...elizaQuestions(g), { text: "Leave her to it", next: "ShopHub" }]
        : undefined
      : [
          ...elizaQuestions(g),
          { text: "I will look for the red", next: "ShopHub" },
          {
            text: "He is probably dead, Eliza",
            next: "ElizaCold",
            do: { annoy: { Eliza: 2 }, shadow: 1, flags: { saidDead: true } },
          },
        ],
    next: "ShopHub",
  },

  // The answer lets you keep the suspicion, or drop it.
  RagnorBuyer: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { askedBuyer: true } },
    texts: [
      {
        sound: "page",
        content:
          'Ragnor has the ledger open on the counter, with a finger under one line. When the question comes, the finger stops. Ragnor shuts the ledger. Then he opens it again, a good way further back, and he turns it around, so that you can read it. A knife, and a pouch, and two blankets.\n\n<<"Why two?">>\n\n"I don\'t ask," says Ragnor.',
      },
      '"He came in once more, after that," he says. "He wanted to sell me the pouch back. I said, I don\'t do that. And he laughed, and he said that it had been worth a try." He is rubbing at something on the counter. There isn\'t anything there. "It\'s a good pouch," says Ragnor. "I could have given him something for it."',
    ],
    choices: [
      {
        text: "He's a shopkeeper. He remembers what people bought. That could really be all of it",
        thought: true,
        next: "ShopHub",
        do: { suspect: { Ragnor: -2 } },
      },
      {
        text: "He knew that something was wrong with that man, and he sold him a knife anyway",
        thought: true,
        next: "ShopHub",
        do: { suspect: { Ragnor: 1 } },
      },
      {
        text: "He's sorry about it, and he'd rather eat the ledger than say so",
        thought: true,
        next: "ShopHub",
        do: { suspect: { Ragnor: -1 } },
      },
    ],
  },

  ElizaJar: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { askedJar: true } },
    texts: [
      {
        show: "ElizaTired",
        content:
          'Eliza looks toward the front of the shop first. Then she takes the big jar down from its shelf, and holds it against her apron. "He reads them," says Eliza. "He came for the jar once, and he couldn\'t wait until he was home. He sat down there, by the fire, and he read every single one of them. He laughed at some. He was quite kind about it."',
      },
      {
        show: "ElizaTired",
        content:
          '<<"And you never asked him what they\'re for?">>\n\n"I did ask," says Eliza. "He said that it does him good to know that somebody still remembers." She moves the jar a little further back on its shelf.',
      },
      {
        show: "ElizaTired",
        content:
          '"He asked me as well. I was the first one. I said, [[every word]]." She looks at the jar. "I still say it to myself, at night," says Eliza. "To make sure."',
      },
    ],
    choices: [
      {
        text: "He could really just be an old man who likes other people's letters",
        thought: true,
        next: "ShopHub",
        do: { suspect: { Eliza: -2 } },
      },
      {
        text: "She doesn't like it, and she does it anyway. That can't be all of it",
        thought: true,
        next: "ShopHub",
        do: { suspect: { Eliza: 1 } },
      },
      {
        text: "To make sure of what?",
        thought: true,
        next: "ShopHub",
      },
    ],
  },

  ElizaThumb: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { askedThumb: true }, xp: 10 },
    texts: [
      {
        show: "ElizaWorried",
        content:
          'You put your left hand on the counter. Eliza looks at the scar. She puts one finger on it, as if she wanted to find out if it was still warm. "It was a bread knife," she says. "I told him not to use that hand for a week. He used it the same evening. He came back to show me that it had opened."',
      },
      {
        show: "ElizaTired",
        content:
          '<<"What was he like?">>\n\n"He always brought the cup back," says Eliza. She takes her finger away. In the front of the shop Ragnor has stopped turning pages. "Not in here," she says, very quietly. "Ask me when I am somewhere else."',
      },
    ],
    next: "ShopHub",
  },

  ElizaCold: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    ambience: ["clock"],
    texts: [
      {
        art: "ELIZA_STANDING",
        voice: "Eliza",
        content:
          "She does not cry. She nods, slowly, as if you had told her the price of something.",
      },
      {
        art: "EMPTY_CHAIR",
        voice: "Eliza",
        content:
          '"I would like you to go and stand in the other room now," she says. On the table behind her, one of the two candles has gone out.',
      },
    ],
    next: "ShopHub",
  },

  // Only when he has had enough of you. It sounds like an insult, and it is one of the quiet questions.
  // Holding on to a memory makes the game harder, here and with Eliza (Otika, 26 Dec 2026).
  RagnorAsks: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      'You are halfway to the door when he says it, to the ledger and not to you.\n\n"How do you sleep at night?"',
    ],
    choices: [
      {
        text: "Like the dead",
        next: "RagnorNods",
        do: { nudge: -0.04, flags: { sleepAnswer: "Like the dead" } },
      },
      {
        text: "I don't think I do",
        next: "RagnorNods",
        do: { flags: { sleepAnswer: "I don't think I do" } },
      },
      {
        text: "I dream about a kitchen",
        next: "RagnorNods",
        do: { nudge: 0.04, flags: { sleepAnswer: "I dream about a kitchen" } },
      },
    ],
  },

  RagnorNods: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        sound: "pen",
        content:
          'He had not expected an answer. He looks at you for a moment, and then he writes it down, in the column where he keeps what people owe. "Mind the third step," he says.',
      },
    ],
    next: "LeavingShop",
  },

  LeavingShop: {
    at: "MERCHANTS_SHOP",
    hub: true,
    show: "place",
    music: false,
    ambience: ["wind"],
    art: "RAGNOR_STEPS",
    texts: (g) => [
      g.flag("beastSlain") ?
        `You climb the steps back up to the street, and you hear him lock the door behind you. It is colder than it was, and the ash has filled in your footprints from before. The alley is only a doorway now, and beyond it is the bazaar.${g.flag("shoe") ? "" : ` ${SHOE}`}`
      : "You climb the steps back up to the street, and you hear him lock the door behind you. It is colder than it was, and the ash has filled in your footprints from before. Every shutter in the lane is closed, and there is no light behind any of them. The lane bends once and then narrows into the alley. You stand there for a moment and listen. Somebody in there has just stopped moving, too.",
      ...(g.flag("shoe") || g.flag("beastSlain") ? [] : [SHOE]),
      ...(g.flag("tavernSeen") ?
        []
      : [
          {
            voice: "Ragnor",
            content:
              '"Lantern [[first]]," says Ragnor, through the door. "Left at the top, the tall one with the lights on. Sit down. Have some soup. I\'ve sold things to people who went straight in there, and I never got to sell them anything else."',
          },
        ]),
    ],
    choices: [
      {
        text: "Go to the Drowned Lantern",
        hint: "Soup, a fire and a bed",
        next: "TavernArrival",
        when: (g) => !g.flag("tavernSeen"),
      },
      {
        text: "Enter the Dark Alley",
        next: "MonsterBattle",
        when: (g) => !g.flag("beastSlain"),
      },
      {
        text: "Look at the small shoe", // missions/small-shoe.js
        next: "LaneShoe",
        when: (g) => !g.flag("shoe"),
      },
      {
        text: "Go through to the bazaar",
        next: (g) => (g.flag("bazaarSeen") ? "BazaarHub" : "BazaarExploration"),
        when: (g) => g.flag("beastSlain"),
      },
      { text: "Open the map", hint: "Travel anywhere you know", action: "map" },
      { text: "Go back inside", next: "ShopHub" },
    ],
  },
};
