/** The town square: waking up, V'ial Imdall, your questions, and the Soulbrand. */
import { DIFFICULTIES } from "../../../systems/BattleCalculations.js";

export const IMDALL_SCENES = {
  // Imdall is a kind old man with some strange habits. He never quite finishes an answer about going home,
  // or about why he needs help, and he is always in a hurry just then. It should be odd, not threatening.
  Intro: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire", "drone"],
    art: "IMDALL_PIPE",
    do: { objective: "Wake up" },
    texts: [
      {
        art: "WAKING",
        content:
          "You are lying on your side in a road. There is a sword on the stones in front of you, and there is a hand beside it. You wonder whose it is. You try to move your fingers, and the hand moves.",
      },
      {
        art: "WAKING",
        voice: "?",
        content:
          '"Leave the sword," says somebody above you. "It\'s broken, I\'m afraid. I did look. Now, can you count these for me?"\n\nHe is holding up three fingers. "Three," you say.\n\n"[[Good.]] That is a very good start."',
      },
      {
        art: "SQUARE_BURNING",
        content:
          "You sit up. It is a town square, or it was one. There is a fountain in the middle of it that has melted, and set again, like a candle. The houses all around have lost their roofs, and there is a red light moving about inside them. Ash is coming down on everything, quite gently. Where it lands on your face it is still warm.",
      },
      {
        content:
          "The man beside you is old, with a pipe in his mouth and sleeves that are too short for him. There is a blanket over your legs, and you think that it might be his. He has been smoothing the ash flat with the side of his hand while he waited. He has done a very large, neat circle of it, with the two of you in the middle.",
      },
      {
        voice: "V'ial Imdall",
        art: "SQUARE_BURNING",
        content:
          '"You came down rather hard," he says. "Take your time. Nobody is chasing us at the moment." He is not looking at you. He is looking at a place just beside your head, and he nods to it, politely, before he comes back.\n\n"[[Does it hurt?]]"',
      },
    ],
    choices: [
      {
        text: "I can't feel anything",
        next: "HeWrites",
        do: { flags: { difficulty: "hard" } },
      },
      {
        text: "Only when I breathe",
        next: "HeWrites",
        do: { flags: { difficulty: "veryHard" } },
      },
      {
        text: "Everywhere",
        next: "HeWrites",
        do: { flags: { difficulty: "brutal" } },
      },
    ],
  },

  HeWrites: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "BOOK_CROSSED",
    texts: [
      {
        voice: "V'ial Imdall",
        sound: "pen",
        content:
          '"I see," he says, and he pats his pockets until he finds a small book and a pen. "I write everything down. It is my age. If I don\'t, it is gone by supper." He licks the end of the pen first, every time, and then he makes a face, as if he had forgotten that he does not like the taste.',
      },
      {
        sound: "thud",
        content: (g) =>
          `He turns the book around so that you can see it. He has written: [[${DIFFICULTIES[g.flag("difficulty")]?.name || "Hard"}.]]\n\nIt is in ink. It will stay that way until you begin again.`,
      },
    ],
    next: "mageIntro",
  },

  mageIntro: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    do: { objective: "Find out where you are" },
    texts: [
      '"[[V\'ial Imdall]]," he says, and holds out his hand. It takes you a moment to understand that it is a name. "Keeper of this city. It sounds very grand. It is mostly ledgers, and drains."',
      'He goes on shaking your hand for a little too long. Then he turns it over and looks at the back of it, and presses each of the knuckles with his thumb, one after another. "Good," he says. He says it to the hand.',
      {
        art: "SQUARE_BURNING",
        content:
          "Behind him the town is on fire. It is quieter than you would have thought. It ticks, and it settles, and now and then a whole wall sits down with a sigh. People are going past with buckets, in a line, with wet cloths over their mouths, and a woman with dark hair is shouting at them to go faster.",
      },
      {
        art: "STREET_BURNING",
        voice: "V'ial Imdall",
        content:
          '"This is [[Beggerit]]," he says. "You are not seeing it at its best. In the spring there are flowers in all of the windows."',
      },
      {
        art: "HESTA",
        voice: "?",
        content:
          'The woman puts down her bucket to look at you, and hands you a cup of water without being asked. "Is this the one?" she says to him. "Looks half dead. Have you given them anything to eat?"',
      },
      '"I was getting to it," says Imdall. He asks her how her mother\'s knee is, and she tells him, at some length. He listens with his eyes shut, and his lips move a little, as if he were learning it by heart.',
    ],
    choices: [
      { text: "What happened here?", next: "avatarDefined" },
      {
        text: '"The one"? Which one?',
        next: "avatarDefined",
        do: { flags: { askedAnother: true } },
      },
    ],
  },

  avatarDefined: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    texts: [
      {
        note: "avatar",
        content:
          '"An Avatar," he says. "Somebody from outside, who comes when we need help. I am sorry that nobody asked you first. I would have. The book does not work that way."',
        when: (g) => g.flag("askedAnother"),
      },
      {
        note: "avatar",
        content:
          '"You have come in halfway through, I am afraid," he says. "You are what we call an Avatar. It means somebody from outside, who comes when we need help. I am sorry that nobody asked you first."',
        when: (g) => !g.flag("askedAnother"),
      },
      {
        art: "HANDS",
        ambience: ["wind", "heartbeat"],
        content:
          "You hold up both of your hands. They are not your hands. They are bigger, and there is a scar across the left thumb that you never got. You turn them over twice, in case it helps.",
      },
      {
        art: "SQUARE_BURNING",
        ambience: ["wind", "fire"],
        voice: "V'ial Imdall",
        content:
          '"Something called [[T\'Kr]] came through," he says. "It is not wicked. There is no more mind in it than there is in a storm. My grandmother lost a whole street to one like it. It goes by, and afterwards we sweep up."',
      },
      {
        art: "STREET_SNOW_RIFT",
        voice: "V'ial Imdall",
        note: "hole",
        content:
          '"But this one tore a hole in the sky on its way past, and the hole is not closing." He points with the pipe. Over the rooftops the clouds are the color of a bruise, and there is a long crack in them with a light behind it. Underneath, in one narrow place, the ash is falling [[upwards]]. "While that is open, things will keep coming through it."',
      },
      {
        voice: "V'ial Imdall",
        art: "STREET_SNOW_RIFT",
        note: "shards",
        content:
          '"Three [[Arcane Shards]] will shut it. The first is in the bazaar, on the other side of town. You will know it when you see it."',
      },
      '"And then I go home?" you ask.\n\n"[[Home]]," says Imdall, very warmly, as if it were a place where he had once been on holiday. "Yes. Well. When you\'ve found all three shards, I will help you with the rift which pulled you away from home." He notices a thread on your sleeve. He picks it off, and holds it up to the light, and looks at it from both ends. "There," he says. "That was bothering me."',
    ],
    next: "ImdallAsk",
  },

  // Ask him as much as you like. He answers kindly, and it is never quite what you asked.
  ImdallAsk: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    texts: (g) => [
      g.flag("imdallAsked") ?
        '"Go on," says Imdall. He is cleaning out his pipe with a very small knife. "I like a question."'
      : '"You will have questions," says Imdall. He sits down next to you in the ash, with some trouble, and he looks pleased to be asked. "I would."',
    ],
    choices: [
      {
        text: "Whose body is this?",
        next: "ImdallBody",
        when: (g) => !g.flag("askedSoul"),
      },
      { text: "Why me?", next: "ImdallWhy", when: (g) => !g.flag("askedWhy") },
      {
        text: "What are these shards?",
        next: "ImdallShards",
        when: (g) => !g.flag("askedShards"),
      },
      {
        text: "You didn't say if I go home",
        next: "ImdallHome",
        when: (g) => !g.flag("askedHome"),
      },
      { text: "Just tell me what to do", next: "avatarExplanation" },
    ],
  },

  ImdallBody: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    do: { flags: { imdallAsked: true, askedSoul: true } },
    texts: [
      '"Yours, for now," he says. "You could not bring your own, so you were lent one. It is a good strong one. You will get used to the feet."',
      {
        note: "body",
        content:
          '"Who had it before?" you say.\n\n"Somebody with excellent teeth," says Imdall. "You will be glad of those." He taps one of his own with the end of the pen. "They are the first thing to go, teeth."',
      },
    ],
    next: "ImdallAsk",
  },

  ImdallWhy: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    do: { flags: { imdallAsked: true, askedWhy: true } },
    texts: [
      '"You opened the book," he says. "I do wish that I had something better to tell you. A prophecy, perhaps. People like a prophecy."',
      '"It was raining," you say. "I only went in to get dry."\n\n"There," says Imdall kindly. "You see? You came in out of the rain. I have known people do it for much worse reasons."',
    ],
    next: "ImdallAsk",
  },

  ImdallShards: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    do: { flags: { imdallAsked: true, askedShards: true } },
    texts: [
      {
        content:
          '"They are old," says Imdall. "They are warm, if you hold one. They were all one thing, a long time ago, and I think that they would like to be again." He makes three marks in the ash with his finger, and draws a line around them. "Bring them together, and they pull. The hole shuts. It is like the string on a bag."',
      },
      {
        sound: "pen",
        content:
          '"What was it?" you say. "Before it broke?"\n\n"Do you know, that is a very good question," says Imdall. He takes out the little book, and he writes the question down. He underlines it. Then he puts the book away.',
      },
    ],
    next: "ImdallAsk",
  },

  ImdallHome: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    do: { flags: { imdallAsked: true, askedHome: true } },
    texts: [
      '"No," says Imdall. "I didn\'t, did I?" He turns around so that he is facing you. "Is there somebody waiting for you?"\n\n"There is a light on," you say. It sounds very small when you say it here. "In the kitchen. I left it on."',
      {
        sound: "pen",
        content:
          '"In the [[kitchen]]," says Imdall, and he writes that down too, slowly, as if he wanted to get it right. "That is a good thing to have. You think about that light, when you are tired. You will be surprised how far it gets you." He pats your knee. "Now. Can you stand, do you think?"',
      },
    ],
    next: "ImdallAsk",
  },

  avatarExplanation: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "fire"],
    art: "IMDALL_PIPE",
    texts: [
      '"Well, I can\'t send you in there with nothing," says Imdall. He puts the pipe down on a doorstep and holds out both of his hands, closed, like an uncle with a sweet. He is humming. It is the same three notes, over and over, and he does not seem to know that he is doing it. "Pick one."',
      {
        ambience: ["wind", "drone"],
        content:
          "He opens them. In the left hand there is a small flame. In the right there is a small piece of the dark, curled up like a cat.",
      },
      '"This is the [[Soulbrand]]. The light will mend you, when you need it. The shadow hits a good deal harder, but it takes a little back. They are both perfectly good. I always tell people to choose the one that they like the look of."',
    ],
    choices: [
      {
        text: "Take the light",
        hint: "Rift Strike heals you",
        next: "SoulbrandLight",
        do: { flags: { brand: "light" }, light: 1, sound: "rift" },
      },
      {
        text: "Take the shadow",
        hint: "Rift Strike hits far harder, at a cost",
        next: "SoulbrandShadow",
        do: { flags: { brand: "shadow" }, shadow: 1, sound: "rift" },
      },
    ],
  },

  SoulbrandLight: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "heartbeat", "drone"],
    art: "HANDS_ASH",
    texts: [
      "The flame goes in under the skin and lies down there, quite comfortably. It is warm. For a moment nothing hurts, and you can smell your own kitchen on a Sunday morning.",
      {
        art: "IMDALL_PIPE",
        sound: "pen",
        content:
          '"Light," says Imdall, and he writes it down. "Lovely. You will be glad of that later on."',
      },
    ],
    next: "ImdallLeaves",
  },

  SoulbrandShadow: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind", "heartbeat", "drone"],
    art: "HAND_BLACK",
    texts: [
      "It takes the fingers first. They go black to the second joint, and it is cold, like putting your hand into a river. Then you close your fist, and you feel as if you could break a wall with it.",
      {
        voice: "V'ial Imdall",
        sound: "pen",
        content:
          '"Shadow," says Imdall, and he writes it down. "It looks worse than it is. Everybody says that about the fingers. It is only skin."',
      },
    ],
    next: "ImdallLeaves",
  },

  ImdallLeaves: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["wind"],
    art: "STREET_SNOW_ASH",
    do: { objective: "Find the bazaar on the far side of town" },
    texts: [
      {
        art: "IMDALL_REACH",
        note: "amulet",
        content:
          'He helps you up, with one hand under your elbow. Then he takes a green amulet out of his sleeve and hangs it around your neck. "This knows the way," he says. "It pulls a little, when you are close." He tucks it inside your collar, and pats it flat, twice.',
      },
      {
        art: "IMDALL_PIPE",
        content:
          '"You live here," you say. "You know the way. Why haven\'t you got them yourself?"\n\n"Oh, one tries," says Imdall. "One does try. But sometimes a person needs a little..." He turns his hand over in the air, looking for the word. "[[Help]]," he says, and he seems pleased with it. "Everybody does, sometimes. It is nothing to be ashamed of. And so I..."',
      },
      {
        art: "IMDALL_PIPE",
        note: "imdall",
        content:
          'He stops, with his head on one side, like somebody who has heard his name called in another room.\n\n"Goodness, is that the time?" he says. There is no clock. "Off you go. Quickly, now. I have my own part to do, you know, while you are doing yours. It is no good at all if they are not done [[together]]."',
      },
      {
        art: "STREET_BURNING",
        content:
          '"What part?" you say, but he is already going, stepping over things and waving to people. "Eat something!" he calls, without turning around. "You will be [[fine]]! I have a good feeling about you!"',
      },
      {
        art: "STREET_RUINS",
        ambience: ["wind"],
        content:
          "In the books, somebody always leaves just before the questions get good. You go after him. He is an old man in a heavy cloak, and he is not even walking fast. He goes around the corner, next to a cart with no horse. You go around the corner, next to the cart.",
      },
      {
        art: "STREET_RUINS",
        ambience: ["wind", "drone"],
        content:
          "It is a long, straight street with a high wall on both sides. There is nobody in it. A little pipe smoke is still hanging in the air, at about the height of his mouth. You put your hand through it, and then that has gone as well.",
      },
    ],
    next: "HestaMeets",
  },
};
