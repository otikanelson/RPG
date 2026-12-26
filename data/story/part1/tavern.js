/** The Drowned Lantern in Part 1: arriving, resting, and Erasmus. The room and its guests are in data/story/tavern.js. */
import { TAVERN_LEVEL } from "../tavern.js";
import { NEW_TAVERN } from "../../../core/Switches.js";

export const TAVERN_IN_PART_1 = {
  TavernArrival: {
    at: "DROWNED_LANTERN",
    music: false,
    ambience: ["fire", "creak"],
    do: (g) => ({
      flags: { tavernSeen: true },
      ...(g.flag("beastSlain") ?
        {}
      : { objective: "Go through the Dark Alley to the bazaar" }),
    }),
    texts: [
      {
        art: "TAVERN_OUTSIDE",
        ambience: ["rain", "creak"],
        content:
          "It has begun to rain. It is the first thing to come down all day that is not ash. The Drowned Lantern stands where three lanes meet, four floors of it, each one leaning out a little further than the one below. The sign swings on its chains. All the other houses in the street are dark, and this one has a light in every window that you can see.",
      },
      {
        art: "TAVERN_OUTSIDE",
        ambience: ["rain", "creak"],
        content:
          "Under the low roof at the side there is a hatch, with a fire behind it, and somebody is handing out mugs of soup to people with black hands and wet hair. They drink it standing up. Then they pick up their buckets, and go back down the hill.",
      },
      {
        art: "TAVERN_BAR",
        content:
          "The door sticks, and then it doesn't. It is warm inside. There is a big stone fireplace with the fire going, and soup on a hook above it, and a red rug that somebody has been proud of. All of the chairs are pushed back, as though the whole room had got up in the middle of supper to go and carry buckets.",
      },
      {
        art: "TAVERN_COUNTER",
        content:
          "There is a long bar, with stools, and a slate on the wall with a great many names on it. You stand there with your hands held out to the fire. You had not noticed that they were cold. You had not noticed that they were yours.",
      },
      {
        show: "Erasmus",
        content:
          "One person has stayed behind. He is sitting by the window, a long, thin, bald man with small round glasses. He has a candle, and a full glass, and more books than the table was made for. He is frowning at a page, and he does not look up.",
      },
      {
        show: "ErasmusSkeptical",
        content:
          '"Shut the door, please. The candle doesn\'t like it," he says. Then he does look up, and he looks for some time. He takes the books off the other chair, one by one, and pushes it out for you with his foot. "[[Erasmus]]. The beds are free, and so is the soup. You had better sit down before you fall down."',
      },
    ],
    choices: [
      {
        text: "Eat the soup, and listen",
        hint: "Restores all health",
        next: "ErasmusTalk",
        do: { heal: "full" },
      },
      { text: "I only came to rest", next: "TavernHub" },
    ],
  },

  ErasmusTalk: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire"],
    do: { flags: { erasmus: true }, xp: 15 },
    texts: [
      {
        show: "ErasmusSmile",
        content:
          '"This is the best tavern in Beggerit," says Erasmus, and he turns a page. "It is also the worst one. The other two fell down." One corner of his mouth goes up, and then he puts it back.',
      },
      {
        show: "ErasmusSkeptical",
        content:
          '"So you are going for the shard. Good. Somebody ought to." He looks at you over the top of his glasses. "The Keeper sent you, did he? With the pipe?" He keeps one finger on the page, so that he will not lose his place. "He is always very polite," he says. "[[He is also a liar.]]"',
      },
      {
        show: "ErasmusWarning",
        note: "liar",
        content:
          '<<"What did he lie about?">>\n\n"I can\'t prove anything. He told me once that he can\'t swim. A week later he told me about a long swim that he had had, and how cold it was." He holds up one finger, and then he does not seem to know what to do with it. "It is not a crime. I only noticed."',
      },
      {
        show: "ErasmusSmile",
        sound: "glass",
        do: { items: [["elixir_of_force", 1]] },
        content:
          'He pours his glass into a small bottle, without spilling any, and puts the cork in. "Take it. I never touch it. I only like to have something to hold while I read," he says. "It goes down like a house falling over, but you will hit things much [[harder]]. And eat the soup. I have been looking at it all day, and it deserves somebody."',
      },
    ],
    next: "ErasmusJournal",
  },

  // Optional. Everything important that you were told before this is already in it (data/journal.js).
  ErasmusJournal: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire"],
    texts: (g) =>
      g.flag("journalOffered") ?
        [
          {
            show: "ErasmusSmile",
            content:
              '"I left it out," says Erasmus. The small brown book is on the corner of the table, on top of all of the others. "I thought that you would be back for it."',
          },
        ]
      : [
          {
            show: "ErasmusSkeptical",
            content:
              '"One more thing," says Erasmus. "You will have noticed that people in this town are extremely [[annoying]]. You ask them where the well is, and they tell you about their mother\'s knee. By the time that they get to the well, you have forgotten that you were thirsty."',
          },
          {
            sound: "page",
            content:
              'He takes a small brown book from the bottom of a pile, without moving the pile, and he pushes it across the table. "So you write down the part that matters, and you throw away the rest. It is empty, except for the first page. I did that one, so that you can see how it is done."',
          },
        ],
    choices: [
      {
        text: "Take the journal",
        next: "JournalTaken",
        do: { items: [["journal", 1]], flags: { journalOffered: true } },
      },
      {
        text: "I will remember it",
        next: "TavernHub",
        do: { flags: { journalOffered: true } },
      },
    ],
  },

  JournalTaken: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire"],
    texts: (g) => [
      {
        sound: "pen",
        content:
          "You borrow his pen, and you write fast, before you can forget any of it. You put down everything that you have been told since you woke up, in whatever order it comes. You had thought that there was a lot of it. It does not take up very much room.",
      },
      ...(g.flag("hestaSlip") ?
        [
          {
            sound: "pen",
            ambience: ["fire", "heartbeat"],
            content:
              "There is one line that takes you longer than the others. You write that he was dead. Then you see that you have written it in somebody else's handwriting. Of course you have. It is his hand.",
          },
        ]
      : [
          {
            sound: "pen",
            content:
              "It is not your handwriting. It leans the wrong way, and it is neater than yours. You look at it, and then you go on.",
          },
        ]),
      {
        sound: "page",
        content:
          "You have always wanted one of these. The people in your books have a small one, in the inside pocket. They never get anybody to tell them the whole story. They get a bit of it here, and a bit of it there, and they put two of the bits [[next to each other]], and look at them for a long time.",
      },
      {
        show: "ErasmusSkeptical",
        content:
          '"The book at the top of your sight will open it," says Erasmus. "Don\'t write down everything. If you write down everything, you are only another person who talks too much."',
      },
    ],
    next: "TavernHub",
  },

  ErasmusAsk: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire"],
    texts: [
      'Erasmus holds up one finger until he has got to the end of the page. Then he puts a strip of paper in the book, and shuts it. "Yes?" he says.',
    ],
    choices: [
      {
        text: "Why does the weather have names?",
        next: "ErasmusWeather",
        when: (g) => !g.flag("askedWeather"),
      },
      {
        text: "Have you seen this sword before?",
        next: "ErasmusSword",
        when: (g) => g.flag("ninth") && !g.flag("askedSword"),
      },
      {
        text: "I'll take that journal",
        next: "ErasmusJournal",
        when: (g) => !g.has("journal"),
      },
      { text: "Nothing. Go on reading", next: "TavernHub" },
    ],
  },

  ErasmusWeather: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire"],
    do: { flags: { askedWeather: true } },
    texts: [
      {
        show: "ErasmusSkeptical",
        content:
          '"Because people like to have somebody to blame," says Erasmus. "There has always been weather. It is in the oldest book that I have got. But they will tell you that it was never as bad as this until the old [[Duke]]."',
      },
      {
        content:
          '"His father was the king of [[Orlenmark]], and he was thrown out. The new king was very polite about it. He made the son the Duke of Beggerit, which is the largest town in the country, and he expected to be thanked. The Duke never forgave him. Everything that he did for the rest of his life, he did to spite that man. Wars, some of it. We were standing underneath."',
      },
      {
        show: "ErasmusWarning",
        note: "duke",
        content:
          '"He outlived him, in the end. He even got the crown. Then the weather got worse, and it killed him, and people said that it had come for him." He turns the candle a little, so that it burns evenly. "They still call him the true king of Orlenmark, here. It is not a compliment."',
      },
      {
        show: "ErasmusSkeptical",
        content:
          '<<"And the names?">>\n\n"The king had a wife, and he had children," says Erasmus. "People say that the Duke had them killed. It was never proved. I want you to notice that I said that." He lines up the edges of his books. "And some people say that the weather is the children."',
      },
      {
        note: "children",
        ambience: ["fire", "wind"],
        content:
          '<<"Then [[T\'Kr]]...">>\n\n"Was somebody\'s boy," says Erasmus. "So they say." He opens his book again, and he finds his place. It is some time before he turns the page.',
      },
    ],
    next: "ErasmusAsk",
  },

  TavernHub: {
    at: "DROWNED_LANTERN",
    hub: true,
    music: false,
    ambience: ["fire", "creak"],
    texts: (g) => [
      {
        empty: {
          art: "TAVERN_BAR",
          content:
            "The fire crackles. There are beds upstairs with the covers turned down, and there is a bench by the fire that looks even better. In here, nothing is broken.",
        },
        few: {
          art: "TAVERN_FIRE",
          content:
            "The bench by the fire is free. The soup is hot, and nobody is asking you for anything.",
        },
        full: {
          art: "TAVERN_CROWD",
          content:
            "Somebody has kept you a place on the bench by the fire. It is not possible to hear yourself think in here. It is a great relief.",
        },
      }[TAVERN_LEVEL(g)],
    ],
    choices: [
      {
        text: "Sleep by the fire",
        hint: (g) =>
          g.falls.scars ?
            "Restores all health, and closes your scars"
          : "Restores all health",
        next: "TavernRest",
        do: (g) => ({ flags: { slept: true, mended: g.mend() }, heal: "full" }),
      },
      {
        text: "See who is here",
        next: "TavernPeople",
        when: (g) => TAVERN_LEVEL(g) !== "empty",
      },
      {
        text: "Talk to Erasmus",
        next: (g) =>
          !g.flag("erasmus") ? "ErasmusTalk"
          : NEW_TAVERN ? "TavernErasmus"
          : "ErasmusAsk",
        when: (g) =>
          NEW_TAVERN ||
          !g.flag("erasmus") ||
          !g.flag("askedWeather") ||
          !g.has("journal") ||
          (g.flag("ninth") && !g.flag("askedSword")),
      },
      { text: "Open the map", action: "map" },
      {
        text: "Leave for the alley",
        next: (g) => (g.flag("beastSlain") ? "AlleyRevisit" : "MonsterBattle"),
      },
    ],
  },

  TavernRest: {
    at: "DROWNED_LANTERN",
    texts: (g) => [
      g.flag("bazaarSeen") ?
        "You lie down on the bench by the fire, with your boots on. You sleep, and dream of a market where everyone is moving except you. A young man in a red scarf keeps trying to hand you a loaf of bread. You wake up rested, and sad, and very hungry."
      : "You lie down on the bench by the fire, with your boots on, and you mean to close your eyes for a minute. The wood settles, and the sign creaks outside. You dream about the bookshop. The rain is still hanging in the window, and behind the counter someone with your face is reading a blank page. You wake up rested.",
      ...(g.flag("mended") ?
        [
          "You move your shoulders, one at a time, and nothing pulls. The scars have closed while you slept.",
        ]
      : []),
    ],
    next: "TavernWake",
  },

  ErasmusSword: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    do: { flags: { askedSword: true } },
    texts: [
      {
        show: "ErasmusAgitated",
        content:
          'You lay the red blade on the table. "Not on the [[books]]," says Erasmus, and then he sees what it is, and he leaves it where it is.',
      },
      {
        show: "ErasmusSmile",
        content:
          '"That has been in here before," he says. "On that very chair. A tall girl. She beat me at darts, twice, and she sang about it."',
      },
      {
        note: "swordGirl",
        content:
          '"She was off to see the Keeper about something. She never came back for her change." He slides the sword across to you again with one finger, and he straightens the books that it was lying on. "It was four coins. I have still got them. If you see her, you might tell her so."',
      },
    ],
    next: "TavernHub",
  },
};
