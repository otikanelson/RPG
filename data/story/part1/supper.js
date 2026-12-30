/** Supper in the shop: the empty chair, the stories, and the card game. */
import { SHOP_SOUND } from "./shared.js";

export const SUPPER_SCENES = {
  ElizaTable: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    art: "EMPTY_CHAIR",
    texts: [
      {
        art: "RAGNOR_BACKROOM",
        content:
          "The back room is small, and too warm. There are herbs drying on every beam, so that you have to bend your head. The one window has been boarded up from the inside, and there is a chair under it, turned to face the boards.",
      },
      "There is a table in the middle, laid for three. There are three candles on it, and somebody has lit two.",
      {
        voice: "Eliza",
        content: '"He will be hungry," says Eliza, when she sees you looking.',
      },
    ],
    choices: [
      { text: "Say nothing", next: "ElizaAsks" },
      {
        text: "Sit down in the empty chair",
        next: "ChairTaken",
        do: { annoy: { Eliza: 1 }, flags: { satInChair: true } },
      },
    ],
  },

  ChairTaken: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    art: "EMPTY_CHAIR",
    texts: [
      "It is only a chair. You are tired. You sit down in it, and the seat is [[warm]].",
      {
        voice: "Eliza",
        sound: "glass",
        content:
          "Eliza takes the plate away from in front of you without a word. She washes it, although there was nothing on it, and she dries it for a very long time.",
      },
    ],
    next: "ElizaAsks",
  },

  ElizaAsks: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      {
        show: "ElizaWorried",
        content:
          'Eliza has not eaten anything. She has been rolling a crumb under her finger, and now she stops, and takes a scrap of paper and a pen out of her apron. "May I ask you something? It is not for me." She looks at her hands. "The Keeper likes us to ask the new ones. For his records."',
      },
      {
        show: "ElizaTired",
        content: '"Do you remember your mother\'s voice?"',
      },
    ],
    choices: [
      {
        text: "Yes, Every word. Why?",
        next: "ElizaAnswered",
        do: { nudge: 0.04, flags: { voiceAnswer: "Every word" } },
      },
      {
        text: "What? I hear a sound maybe, but not words",
        next: "ElizaAnswered",
        do: { flags: { voiceAnswer: "The sound, but not the words" } },
      },
      {
        text: "No? My mother? What do you mean?",
        next: "ElizaAnswered",
        do: { nudge: -0.04, flags: { voiceAnswer: "No" } },
      },
    ],
  },

  ElizaAnswered: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      {
        sound: "pen",
        content:
          '"Thank you," says Eliza. She writes it on a scrap of paper, folds it very small, and puts it in a jar with the others. It is a large jar.',
      },
    ],
    choices: [
      {
        text: "How many people has she asked?",
        thought: true,
        next: "Supper",
        do: { suspect: { Eliza: 2 } },
      },
      {
        text: "It's a nice thing to collect, if you think about it",
        thought: true,
        next: "Supper",
      },
      {
        text: "She didn't like asking. Look at her hands",
        thought: true,
        next: "Supper",
        do: { suspect: { Eliza: 1 } },
      },
    ],
  },

  // ---------- supper: nobody leaves without it. Who tells you what depends on how you have behaved. ----------
  Supper: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: (g) => [
      g.annoyed.Ragnor >= 2 ?
        {
          sound: "thud",
          content:
            'Ragnor comes through with a pot, and puts it down hard enough to make the candles jump. "She says you\'re to eat," he says. He gives you the chipped bowl. You can see that there are bowls which are not chipped.',
        }
      : {
          show: "RagnorSmirk",
          sound: "thud",
          content:
            'Ragnor comes through with a pot, and puts it down hard enough to make the candles jump. "You\'ll eat," he says. "Nobody goes up that alley hungry. If it has to be a last meal, I won\'t have it said that it was small."',
        },
      {
        art: "ARMOURED_MAN",
        content:
          g.flag("askedHelmet") ?
            "The armored man is given a bowl as well. He turns his chair to the wall before he starts. You hear the spoon knock against metal, once, as if he had forgotten that it would."
          : "The armored man is given a bowl as well. He says thank you, and he does not touch it. The next time that you look, it is empty.",
      },
      {
        art: "EMPTY_CHAIR",
        content:
          g.flag("satInChair") ?
            "Eliza has set a fourth place for you. It is as far away from the empty chair as the table will allow."
          : "Eliza fills a bowl for the empty chair too. It stands there and goes cold, and nobody mentions it.",
      },
    ],
    choices: [
      {
        text: "What was it like here, before?",
        next: (g) => (g.annoyed.Eliza >= 2 ? "LanternRefused" : "LanternStory"),
      },
      {
        text: "Has this ever happened before?",
        next: (g) => (g.annoyed.Ragnor >= 2 ? "PriceStory" : "VossStory"),
      },
      { text: "Eat, and say nothing", next: "SilentSupper" },
    ],
  },

  SilentSupper: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "EMPTY_CHAIR",
    texts: [
      "So you eat. It is hot, and it is mostly turnip. Four spoons, one clock. Nobody says anything, and after a while it turns into a sort of contest.",
      {
        voice: "Ragnor",
        content:
          'Ragnor loses. "All right," he says, and he puts down his spoon. "All right. If nobody else is going to talk, I will."',
      },
    ],
    next: (g) => (g.annoyed.Ragnor >= 2 ? "PriceStory" : "VossStory"),
  },

  // Eliza's story. The lamplighter matters later; nobody here knows that.
  LanternStory: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { heardLantern: true } },
    texts: [
      {
        show: "ElizaTired",
        content:
          'Eliza pushes her bowl away and draws the nearest candle closer, so that the flame is between the two of you. "It was lighter," says Eliza. She thinks about it. "There were forty-one lanterns between the school and this door. Tobin counted them out loud every evening, and if he lost count we had to go back to the first one and start again."',
      },
      {
        show: "ElizaTired",
        content:
          '"There was a man who lit them. Everybody called him Wick. I don\'t think that anybody ever asked him what his name was. He had a pole that was taller than the houses, and he said good evening to every lamp. Not to us. To the lamps."',
      },
    ],
    choices: [
      { text: "Did Tobin really lose count?", next: "LanternTobin" },
      { text: "What happened to Wick?", next: "LanternWick" },
    ],
  },

  LanternTobin: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      {
        show: "ElizaTired",
        content:
          '"No," says Eliza. "He could count perfectly well." She looks at her bowl. "It was the winter that our mother died. He had worked out that for as long as we were still walking home, we had not got there yet. And if we had not got there yet, then it had not happened."',
      },
      {
        show: "ElizaWorried",
        content:
          '"Wick knew. He used to stand at the last lamp with his pole, and scratch his head, and pretend that he had forgotten how to light it. He would let us go round three times. He must have been so cold."',
      },
      {
        show: "MerchantRagnor",
        content:
          "Ragnor gets up to see to the fire. The fire does not need seeing to. He is there for some time.",
      },
    ],
    next: "SupperMore",
  },

  LanternWick: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      {
        show: "ElizaTired",
        content:
          '"I don\'t know," says Eliza. "He might have done about half of them when the sky tore. I was at the window, but I didn\'t see him then. He would have looked up for a time. And then he would have picked up his pole, and gone on to the next lamp."',
      },
      {
        art: "RAGNOR_STEPS",
        ambience: ["wind", "clock"],
        content:
          "Outside, at the far end of the lane, something makes a small, soft sound, like a breath. The line of light under the door gets a little weaker.",
      },
    ],
    next: "SupperMore",
  },

  LanternRefused: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    ambience: ["clock"],
    do: { flags: { heardLantern: true } },
    texts: [
      '"It was lighter," says Eliza.',
      "You wait for the rest of it. She looks at you, quite politely, until you understand that there is a rest of it, and that you are not going to be told.",
    ],
    next: "SupperMore",
  },

  // Ragnor's story, if he can stand you.
  VossStory: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { heardRagnor: true } },
    texts: [
      'Ragnor leans back until his chair creaks. He looks at the boarded window for a while, and begins to turn his spoon over and over on the table. "Once, if you mean the tear," says Ragnor. "A smaller one, in my grandfather\'s time. The weather that caused it only took the one street, and everybody left. Sensible. Everybody but a woman called Marta Voss."',
      '"Her husband had been out at the well when it went over. And she\'d told him that she would keep his supper warm. So she stayed, and she kept it warm. A week. A month."',
      "The spoon stops. \"Then one night there's a knock at the door, and it's him. Same coat. Same boots. He sits down, and he eats, and he says that it's very good.\"",
    ],
    choices: [
      { text: "She must have been happy", next: "VossHappy" },
      { text: "Was it really him?", next: "VossReally" },
    ],
  },

  VossHappy: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        show: "MerchantRagnor",
        content:
          '"She was. That\'s the thing. My grandfather went by there most evenings, and he said that you never saw a happier house."',
      },
      '"It was only the supper," he says. "It was turnips. Her husband couldn\'t stand turnips, the whole street knew it. And this one ate them every night for a month, and said that they were very good."',
    ],
    next: "VossEnd",
  },

  VossReally: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      'Ragnor does not answer straight away. He gets up and puts the lid on the pot, and stays there with his hand on it. "Same face. Same voice. Knew where the spoons were." He looks at you, and then he looks at something else. "But he\'d ask her things. What did we eat at the wedding? What did my mother call me? Just in passing. Like a man going through his own pockets."',
    ],
    next: "VossEnd",
  },

  VossEnd: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      '<<"So what happened?">>\n\n"Nothing happened," says Ragnor. "They lived there for forty years. She buried him, and she cried like anybody."',
      '"My grandfather asked her about it, right at the end. He said, Marta, did you never know? And she said, of course I knew. She said, he was polite, and he came home. The other one never did either."',
      {
        art: "EMPTY_CHAIR",
        ambience: ["clock"],
        content:
          "Nobody looks at the empty chair. You can hear all of them not looking at it.",
      },
    ],
    choices: [
      {
        text: "He told me that story for a reason, and he won't say which",
        thought: true,
        next: "SupperMore",
        do: { suspect: { Ragnor: 2 } },
      },
      {
        text: "It's only an old story. Every family has got one",
        thought: true,
        next: "SupperMore",
      },
      {
        text: "She knew. She just didn't mind",
        thought: true,
        next: "SupperMore",
      },
    ],
  },

  // Ragnor's other story, for people he can't stand.
  PriceStory: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { heardRagnor: true } },
    texts: [
      'Ragnor sits down sideways, with his shoulder to you, and stares into what is left in the pot. "There was a boy who came in here once," says Ragnor. He is not telling it to you. He is telling it to the pot. "Clean boy. Nice manners. He wanted to know what everything cost. Not to buy it. Only to know."',
      '"The lamp. The bread. The door. So I told him, and he wrote it all down. Then he asked me what the dog cost. Then he asked me what I cost."',
    ],
    choices: [
      { text: "What did you say?", next: "PriceSaid" },
      { text: "Is this about me?", next: "PriceMe" },
      {
        text: "I'm sorry for how I spoke",
        next: "PriceSorry",
        do: { light: 1, flags: { apologised: true } },
      },
    ],
  },

  PriceSaid: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      "He taps the table once with one thick finger. \"I said, more than you've got. And he thanked me, and bought one candle, and he went. I have never been so glad to see somebody's back.\"",
    ],
    next: "PriceEnd",
  },

  PriceMe: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      '"It\'s about a boy," says Ragnor. "I said so at the beginning." He scrapes the bottom of the pot for a while. It is a very unpleasant noise, and he does not hurry.',
    ],
    next: "PriceEnd",
  },

  PriceSorry: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      'Ragnor looks at you properly, for the first time in a while. "I know you are," he says. "It\'s easy to be sorry with a spoon in your hand. The axe stays under the counter." But he fills your bowl again, up to the chip.',
    ],
    next: "PriceEnd",
  },

  PriceEnd: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["clock"],
    texts: [
      {
        art: "COINS",
        sound: "coins",
        content:
          '"In the morning the dog was gone," says Ragnor. "And there was money on the step. I counted it. Then I counted it again."',
      },
      '"It was exactly right," he says.',
    ],
    next: "SupperMore",
  },

  SupperMore: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    art: "RAGNOR_BACKROOM",
    texts: (g) => [
      g.flag("heardLantern") && g.flag("heardRagnor") ?
        "The pot is empty. The candles have burned down, and somebody ought to say something, and nobody does."
      : "For a while there are only the spoons. The pot is not quite empty yet, and nobody seems to be in a hurry to go back to the front of the shop.",
    ],
    choices: [
      {
        text: "What was it like here, before?",
        next: (g) => (g.annoyed.Eliza >= 2 ? "LanternRefused" : "LanternStory"),
        when: (g) => !g.flag("heardLantern"),
      },
      {
        text: "Has this ever happened before?",
        next: (g) => (g.annoyed.Ragnor >= 2 ? "PriceStory" : "VossStory"),
        when: (g) => !g.flag("heardRagnor"),
      },
      {
        text: "Does nobody here find any of this strange?",
        next: "SupperStrange",
        when: (g) => !g.flag("supperStrange"),
      },
      { text: "Help to clear the table", next: "SupperHelp", do: { light: 1 } },
      { text: "Get up and leave the bowl", next: "SupperLeave" },
    ],
  },

  // One of them changes the subject, one of them shrugs, and one of them is quiet for too long.
  SupperStrange: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { supperStrange: true } },
    texts: (g) => [
      {
        content:
          '<<"There is a hole in the sky. Does nobody here find that strange?">>\n\n"Turnips have gone up," says Ragnor. "Did I tell you that? They were two for a penny, before." He gets up, and he looks for something in a drawer. He doesn\'t find it.',
      },
      {
        art: "ARMOURED_MAN",
        content:
          "The armored man lifts his shoulders, and lets them fall. It sounds like somebody putting down a box of spoons.",
      },
      {
        show: "ElizaTired",
        ambience: ["clock"],
        content: `Eliza doesn't say anything. She goes on not saying it for so long that you begin to hear the clock. "There was a year when I did," says Eliza. Then she ${g.annoyed.Eliza ? "takes your bowl away" : "asks you if you want any more"}.`,
      },
    ],
    next: "SupperMore",
  },

  SupperHelp: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: (g) =>
      g.annoyed.Eliza ?
        [
          {
            sound: "glass",
            content:
              "You carry the bowls to the basin. Eliza lets you. She washes, and you dry, and she does not say anything, but she does move over to make room.",
          },
          {
            do: { annoy: { Eliza: -1 } },
            content:
              g.flag("satInChair") ?
                '"It is Tobin\'s chair," she says, to the water. "I should have told you. You weren\'t to know." She gives you the next bowl. It is the one that nobody ate from. "Be careful with that one," she says.'
              : '"You missed a bit," she says, after a while. It is not very friendly. But she holds the bowl still for you while you do it again.',
          },
        ]
      : g.annoyed.Ragnor ?
        [
          {
            sound: "glass",
            content:
              "You carry the bowls to the basin. Eliza lets you. She washes, and you dry, and she does not say anything, but she does move over to make room.",
          },
        ]
      : [
          {
            sound: "glass",
            content:
              "You carry the bowls to the basin. She washes, and you dry. She stops at the one that nobody ate from, and holds it under the water for longer than it needs.",
          },
          {
            show: "Eliza",
            do: { items: [["minor_health", 1]] },
            content:
              '"The others never stayed until the end of the meal," she says. "They were always in such a hurry to be brave." She dries her hands, and takes a small bottle off the shelf, and puts it in your pocket herself.',
          },
        ],
    next: "ShopHub",
  },

  SupperLeave: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "EMPTY_CHAIR",
    texts: [
      "You get up. Behind you, somebody picks up your bowl, and puts it down inside the one that nobody ate from. They fit together perfectly. They are from the same set.",
    ],
    next: "ShopHub",
  },

  // ---------- the armored man's card game (once) ----------
  CardGame: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "ARMOURED_MAN",
    do: { flags: { playedCards: true } },
    texts: (g) => [
      {
        voice: "The armored man",
        content:
          'You sit down on the other side of his table, in front of the second hand of cards. He does not look up. "Those are not yours," he says. And then, after some time, "But you may hold them."',
      },
      "They are good cards. Whoever they were dealt to was winning.",
      ...(g.flag("askedHelmet") ?
        [
          {
            voice: "The armored man",
            content:
              '"You asked him what is under the helmet," says the armored man. "Nobody asks. They ask each other. You are the first one who said it where I could hear."',
          },
        ]
      : []),
    ],
    choices: [
      { text: "Play the highest card", next: "CardsHigh" },
      { text: "Play the lowest card", next: "CardsLow", do: { light: 1 } },
      { text: "Whose cards are these?", next: "CardsWhose" },
    ],
  },

  CardsHigh: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "ARMOURED_MAN",
    texts: [
      {
        voice: "The armored man",
        content:
          '"Yes," he says. "That is what he would have done. He always spent everything at once." He turns over a card of his own. It is a three.',
      },
      {
        sound: "coins",
        do: { gold: 8 },
        content:
          'He counts eight coins out of a gauntlet, and pushes them across the table with one finger. "He would not have thanked me either," he says, before you can.',
      },
    ],
    next: "CardsEnd",
  },

  CardsLow: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "ARMOURED_MAN",
    texts: [
      {
        voice: "The armored man",
        content:
          'He looks at the card for a long time. "He never did that," he says. "Eleven years, and he never once let me win."',
      },
      "His shoulders have begun to move. There is no sound coming out of the helmet, so you can't tell which one it is, laughing or the other thing. You decide not to ask.",
    ],
    next: "CardsEnd",
  },

  CardsWhose: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "ARMOURED_MAN",
    texts: [
      {
        voice: "The armored man",
        content:
          'The armored man lays his cards face down. The voice inside the helmet is slow, and sounds far off. "We were on the gate," he says. "The two of us. Eleven years. When it went over, he was standing about as far away from me as you are now."',
      },
      {
        voice: "The armored man",
        content: 'He squares up the other pile, the one in front of the empty place. "There was not very much to bury. So I dealt him in."',
      },
    ],
    next: "CardsEnd",
  },

  CardsEnd: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["clock"],
    art: "ARMOURED_MAN",
    texts: [
      {
        voice: "The armored man",
        content:
          '"I have not taken it off since then," he says. He touches the side of the helmet, very lightly, the way you would touch a sleeping animal. "I am not hiding anything. I am only afraid that it would come off [[too easily]]."',
      },
      "He holds out his hand for the cards. When you give them back to him you notice that he does not add them to his own. He squares them up, and lays them face down in front of nobody, and waits for them to take their turn.",
    ],
    next: "ShopHub",
  },
};
