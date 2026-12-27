/**
 * What Erasmus says that belongs to Part 1: what he has against the Keeper, the journal, the names of the weathers, and the
 * red sword. Everything else about the Drowned Lantern is in data/story/tavern/.
 */
export const TAVERN_IN_PART_1 = {
  ErasmusTalk: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire"],
    do: { flags: { erasmus: true }, xp: 15 },
    texts: [
      {
        show: "ErasmusSkeptical",
        content:
          '"Shut the door, please. The candle doesn\'t like it," he says. There isn\'t a door. Then he does look up, and he looks for some time. He takes the books off the other chair, one by one, and pushes it out for you with his foot. "[[Erasmus]]. Everybody else has gone out with a bucket. The soup is downstairs, and the beds are upstairs, and there is a saucer for the money. You had better sit down before you fall down."',
      },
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
    card: "journal",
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
          '"Nobody will ever tell you the whole of anything," says Erasmus. "You get a bit of it here, and a bit of it there. And now and then two of the bits belong [[next to each other]]. Put your finger on the one, and then on the other one, and look at them for a while. It is the only part of it that I enjoy."',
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
        text: "Does nobody else find all of this strange?",
        next: "ErasmusStrange",
        when: (g) => g.flag("askedWeather") && !g.flag("askedStrange"),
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
    // He answers what he was asked, and a little more. The rest of it is with other people.
    texts: [
      {
        show: "ErasmusSkeptical",
        content:
          '"If you ask downstairs, they will tell you that it is easier to blame a thing that has got a name," says Erasmus. "They are quite right. I blame the baker for most things." He straightens a book that was straight. "But nobody ever says who gave them the names."',
      },
      {
        show: "ErasmusWarning",
        note: "weatherNames",
        ambience: ["fire", "wind"],
        content:
          '"There are people who believe that they were somebody\'s [[children]]," says Erasmus.\n\n<<"Whose?">>\n\n"I said that there are people who believe it," says Erasmus. He opens his book again, and he finds his place. It is some time before he turns the page.',
      },
    ],
    next: "ErasmusAsk",
  },

  ErasmusStrange: {
    at: "DROWNED_LANTERN",
    show: "Erasmus",
    music: false,
    ambience: ["fire", "creak"],
    do: { flags: { askedStrange: true } },
    texts: [
      {
        show: "ErasmusSkeptical",
        content:
          '"Everybody does," says Erasmus. "[[Once.]]" He takes off his glasses, and he cleans them on his sleeve, and he puts them on again.',
      },
      {
        show: "ErasmusWarning",
        content:
          '"I have got a book about that somewhere," he says. He looks along the pile, and he puts his finger on one of them. There is a strip of paper in it, close to the end. He looks at it for a while. "I was going to tell you what it says," says Erasmus.',
      },
    ],
    next: "ErasmusAsk",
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
