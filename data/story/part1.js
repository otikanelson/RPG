/**
 * part1.js - the full script of Part 1: The Shattered Bazaar.
 *
 * Only story lives here. How a scene is played is explained at the top of
 * systems/DialogueEngine.js. Run `node tools/check-story.mjs` after editing: it finds
 * dead links, scenes nobody can reach, and estimates how long the part takes to play.
 */
import { lookOf } from "../../systems/PlaceLooks.js";
import { VISUAL_ASSETS } from "../../systems/VisualAssets.js";
import { DIFFICULTIES } from "../../systems/BattleCalculations.js";
import { MONSTERS } from "../../systems/BattleDialogue.js";
import { wardenSays } from "../shardWarden.js";
import { onTheWay } from "../../systems/Encounters.js";
import { TAVERN_SCENES, TAVERN_LEVEL } from "./tavern.js";
import { ROAD_SCENES, HALL_STREETS, lineFor } from "./road.js";

export const FIRST_SCENE = "Prologue";

const both = (g) => g.has("crypt_key") && g.has("beast_talisman");
const nextGoal = (g) =>
  both(g) ? "Return to the Shard Chamber with the key and the talisman"
  : g.has("crypt_key") ? "Find the Beast Talisman"
  : g.has("beast_talisman") ? "Find the Crypt Key in the Chapel of Hours"
  : "Find the Crypt Key and the Beast Talisman";

/** The bookshop is not on the map: it belongs to the world you leave. */
const SHOP = {
  name: "The Last Page",
  art: VISUAL_ASSETS.LOCATIONS.BOOKSHOP,
  about: "",
};

/** Every scene in Ragnor's cellar: no music, only the fire and the one clock that still runs. */
const SHOP_SOUND = { music: false, ambience: ["fire", "clock"] };

/** Everywhere among the frozen people: no music, only the ringing in your ears. */
const BAZAAR = { at: "BAZAAR_STREETS", music: false, ambience: ["hush"] };

/** A wrong answer at the chapel door takes a quarter of your full health, so four of them kill you. */
const doorAnswer = (scene) => (g) => (g.stats.health > 0 ? scene : "DoorKills");

/**
 * Tobin only lives if he is carried home, and that takes two people: you, and Sylas once you work with him.
 * If you could have carried him and did not, you get one more chance and never a third.
 * flag tobin: undefined | 'heavy' (you tried by yourself) | 'left' | 'robbed' | 'saved' (he is in the shop)
 */
const withSylas = (g) => g.flag("sylas") === "ally";
const canSaveTobin = (g) =>
  g.flag("tobin") !== "saved" && !g.flag("tobinTwice");
const secondChance = (g) =>
  (g.flag("tobin") === "left" || g.flag("tobin") === "robbed") &&
  !g.flag("tobinTwice") &&
  (withSylas(g) || !g.flag("tobinHeavy"));
const inTheCrowd = (g) =>
  !g.flag("tobin") ||
  (g.flag("tobin") === "heavy" && withSylas(g)) ||
  secondChance(g) ||
  !g.flag("childSeen") ||
  (g.flag("letter") && !g.flag("letterDone"));

/** The empty streets between the crowd and the great hall. */
const hallStreet = (g) => ({
  name: "The way to the great hall",
  about: "",
  ...HALL_STREETS[g.flag("hallAt") === "far" ? 1 : 0],
});

/** What became of the woman with the letter. */
const onTheWayHome = (g) =>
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
          "There is a woman in a blue hood stopping people in the road. She has half a letter, and she is asking if anybody has seen the rest. She asks you. You say no. You keep your hand in your pocket.",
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

export const STORY = {
  // Things that find you while you travel on the map (data/story/road.js)
  ...TAVERN_SCENES,
  ...ROAD_SCENES,

  // =====================================================================
  // PROLOGUE - THE AWAKENED RIFT
  // =====================================================================
  // Your last evening at home. What the player should know by the end of it:
  //   who you are    somebody ordinary on the way home, who left the kitchen light on
  //   why you go in  the last bus is gone and it is raining
  //   (Now and then, later on, you think about home again: the light, the bus, the walk, the toast. Ordinary things.)
  //   what is wrong  this shop was never here before, and it has been expecting you
  // Lines marked PICTURE are waiting for their own picture. Until then they borrow one.
  Prologue: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "SHOP_INSIDE",
    texts: [
      {
        art: "SHOP_STREET",
        content:
          "You have missed the last bus. It is raining, it is twenty minutes on foot, and you left the kitchen light on this morning. You have been thinking about that light all day.",
      },
      // Planted here for later: the Soulbrand, Eliza's question about her voice.
      {
        art: "SHOP_STREET",
        content:
          "It was your mother's rule. Never leave a light on in an empty room. She used to say it on Sunday mornings, with her back to you, over the noise of the kettle. You are a grown adult, and you can still hear exactly how she said it.",
      },
      {
        art: "SHOP_STREET",
        content:
          "There is a book in your bag, wrapped in a plastic one because of the rain. It is a murder mystery. They nearly always are. You have forty pages to go, and you have been saving them for tonight. You are almost sure that it was the doctor.",
      },
      {
        art: "SHOP_DOOR",
        content:
          "You have walked down this street for years. There is a pharmacy, and then there is a laundrette. Tonight there is a door between them.",
      },
      {
        sound: "bell",
        content:
          "You step into the bookstore to get out of the rain. That is all. You will think about it later, how small a reason it was.",
      },
      {
        art: "SHOP_COUNTER",
        content:
          "The store is called The Last Page. There is nobody behind the counter. A lamp is on, and beside it is a cup of tea, still steaming, with a skin on it as though it has been there for days.",
      },
      {
        sound: "page",
        content:
          '"Hello?" you say.\n\nNobody answers. Somewhere behind the shelves, somebody turns a page.',
      },
    ],
    next: "BookshopLook",
  },
  BookshopLook: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "SHOP_INSIDE",
    texts: (g) => [
      g.flag("sawCounter") || g.flag("sawShelves") || g.flag("sawWindow") ?
        {
          sound: "page",
          content:
            "The rain has not let up. Behind the shelves, another page turns.",
        }
      : "It is a long, narrow shop, and the shelves go up until you can't see them any more. It smells of old paper and wet coats, although yours is the only coat. There is one chair, by the window, and it has been pulled out ready. You only have to wait for the rain.",
    ],
    choices: [
      {
        text: "Look behind the counter",
        next: "BookshopCounter",
        when: (g) => !g.flag("sawCounter"),
      },
      {
        text: "Take a book from the shelves",
        next: "BookshopShelves",
        when: (g) => !g.flag("sawShelves"),
      },
      {
        text: "Look out of the window",
        next: "BookshopWindow",
        when: (g) => !g.flag("sawWindow"),
      },
      { text: "See who is behind the shelves", next: "BookshopDesk" },
    ],
  },
  BookshopCounter: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "SHOP_COUNTER",
    do: { flags: { sawCounter: true } },
    texts: [
      "Beside the tea there is a saucer full of buttons. Shirt buttons, coat buttons, and small ones shaped like ducks. The one on top still has its thread.",
      "A card leans against the lamp. It says [[Back soon]], in small, patient handwriting. The card has gone yellow.",
      "You look at the tea again. There is less of it.",
    ],
    next: "BookshopLook",
  },
  BookshopShelves: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "SHOP_SHELVES",
    do: { flags: { sawShelves: true } },
    texts: [
      {
        sound: "page",
        content:
          "It is a mystery, and it is one that you haven't read. There is a body in the library before you have even finished the first page. You have one rule, and it is that you never look at the end. You look at the end. The last page has been cut out.",
      },
      "It was done with care, and something very sharp. You try the next book, and the one after it. They all stop in the middle of a sentence, just before somebody says who did it.",
    ],
    next: "BookshopLook",
  },
  BookshopWindow: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "NIGHT_BUS",
    do: { flags: { sawWindow: true } },
    texts: [
      "The last bus goes past. It is the one you missed a quarter of an hour ago. Somebody has changed one letter on the sign.",
      "Every seat is taken. Nobody on it is talking, and [[all of them are looking at the shop]].",
    ],
    next: "BookshopLook",
  },
  BookshopDesk: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "SHOP_DESK",
    texts: [
      "There is nobody behind the shelves. There is a desk, and two candles, and one open book. The candles have only just been lit.",
      "The wall above the desk is covered with drawings of circles, one on top of another, as if somebody had been trying for years to get it right.",
      {
        art: "BOOK_OPEN",
        content:
          "A pair of glasses is lying on the page. You touch them. They are still [[warm]].",
      },
      {
        art: "BOOK_OPEN",
        sound: "page",
        content:
          "The left page is empty. The right page is full, line after line in a small, patient hand, and you have read half of it before you understand that it is a list of [[names]].",
      },
      {
        art: "BOOK_OPEN",
        content:
          "You know some of them. The woman who used to run the pharmacy. A boy from your school, whose family moved away one summer and never said where.",
      },
      {
        art: "BOOK_OPEN",
        content: "The last one is yours. [[The ink is still wet.]]",
      },
      // PICTURE: the shop window with the raindrops stopped in the air
      {
        art: "BOOK_GLOWING",
        ambience: ["drone"],
        content:
          "The rain has stopped. Not the sound of it. [[The rain.]] It is hanging outside the window, every drop, and on the empty page a circle has begun to draw itself.",
      },
      {
        art: "DESK_GLOWING",
        ambience: ["drone", "heartbeat"],
        content: "Then, one after another, so do all the circles on the wall.",
      },
    ],
    choices: [
      {
        text: "Touch the page",
        next: "PrologueTouch",
        do: { flags: { opened: "touched" } },
      },
      {
        text: "Close the book",
        next: "PrologueShut",
        do: { flags: { opened: "shut" } },
      },
    ],
  },
  PrologueTouch: {
    place: SHOP,
    music: false,
    ambience: ["drone"],
    art: "BOOK_GLOWING",
    texts: [
      "The paper is warm, the way a chair is warm when somebody has only just left it. Your finger does not stop at the page.",
      "It does not hurt. You will remember being surprised by that.",
    ],
    next: "Falling",
  },
  PrologueShut: {
    place: SHOP,
    music: false,
    ambience: ["cut"],
    art: "BOOK_CLOSED",
    texts: [
      "You close it, and hold it closed with both hands. You can feel it breathing.",
      {
        art: "DESK_GLOWING",
        ambience: ["drone", "heartbeat"],
        sound: "page",
        content:
          "It waits until you are tired. Then it opens, gently, like a door opened by someone who knows that you are standing behind it.",
      },
    ],
    next: "Falling",
  },
  Falling: {
    place: {
      name: "Nowhere",
      art: VISUAL_ASSETS.LOCATIONS.BOOKSHOP,
      about: "",
    },
    music: false,
    ambience: ["drone", "heartbeat"],
    art: "VOID",
    texts: [
      "You fall for a long time. There is no wind. There is only the sense of a great many people standing very close to you in the dark, being quiet so as not to frighten you.",
      "You think about the kitchen light. You should have turned it off. You try to hear your mother say so, and it takes you a moment to find her.",
      {
        voice: "?",
        content:
          'Somewhere above you, or below, a voice is counting. It is in no hurry. "...five. Six. Seven..."',
      },
    ],
    next: "Intro",
  },

  // =====================================================================
  // THE TOWN SQUARE
  // =====================================================================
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
      '"And then I go home?" you say.\n\n"[[Home]]," says Imdall, very warmly, as if it were a place where he had once been on holiday. "Yes. Well. Once the hole is shut, we can..." He notices a thread on your sleeve. He picks it off, and holds it up to the light, and looks at it from both ends. "There," he says. "That was bothering me."',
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

  // The woman with the bucket. She knows no more than anybody else, and she says so. Then she sends you on your way.
  HestaMeets: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA",
    texts: [
      {
        voice: "?",
        content:
          '"He does that," says somebody. It is the woman who gave you the water. She has put her bucket down, and she is looking along the empty street without much interest. "You turn around, and he has gone to see to something. You get used to it."',
      },
      {
        art: "HESTA_CLOSE",
        voice: "Hesta",
        content:
          'She pulls her blue cloak tighter around her, and shivers. She is younger than you thought. She has not slept, and she has not stopped, and she looks as if she might bite the next person who asks her to. "[[Hesta]]," she says.',
      },
      {
        art: "HESTA_CLOSE",
        voice: "Hesta",
        content:
          '"He didn\'t tell me anything," you say.\n\n"No," says Hesta. "But that is all there is. There is a hole in the sky. Three shards will shut it, and one of them is in our bazaar. I could say it again more slowly, but it would not get any longer."',
      },
    ],
    next: "HestaAsk",
  },
  HestaAsk: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: (g) => [
      g.flag("hestaAsked") ?
        {
          voice: "Hesta",
          content: 'She looks at the smoke, and then at you. "Well?" she says.',
        }
      : {
          voice: "Hesta",
          content:
            '"Go on, then," she says. "You have got until that roof comes down."',
        },
    ],
    choices: [
      {
        text: "Where do I go first?",
        next: "HestaFood",
        when: (g) => !g.flag("hestaFood"),
      },
      {
        text: "Is there nobody else who can do it?",
        next: "HestaElse",
        when: (g) => !g.flag("hestaElse"),
      },
      {
        text: "Does this happen a lot?",
        next: "HestaWeather",
        when: (g) => !g.flag("hestaWeather"),
      },
      {
        text: "You must know something",
        next: "HestaPush",
        when: (g) => g.flag("hestaElse") && !g.flag("hestaSlip"),
      },
      {
        text: "Let me help with the buckets",
        next: "HestaBuckets",
        when: (g) => !g.flag("hestaBuckets"),
        do: { light: 1, xp: 10 },
      },
      { text: "I should go", next: "HestaGoes" },
    ],
  },
  HestaFood: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaAsked: true, hestaFood: true } },
    texts: [
      {
        voice: "Hesta",
        content:
          '"Ragnor\'s," says Hesta. "Down some steps, off the crooked lane. He sells everything, and he will tell you what it cost him. He would open for the end of the world, as long as it had money. He did, in fact."',
      },
      {
        voice: "Hesta",
        content:
          '"And then the [[Drowned Lantern]]. The tall, crooked house with the lights on. Get something hot inside you, and sit down for ten minutes. You are the color of a candle." She pushes your collar straight, quite hard. "Everybody wants to be brave first, and eat afterwards. It should be the other way around."',
      },
    ],
    next: "HestaAsk",
  },
  HestaElse: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaAsked: true, hestaElse: true } },
    texts: [
      {
        art: "STREET_BURNING",
        voice: "Hesta",
        content:
          '"Look at them," says Hesta. There are eleven people in the line. One of them is a boy with a saucepan. "That is the baker. That one teaches sums. We can put out a fire, if it is not a very big one, and we can sweep. We are good at sweeping."',
      },
      {
        voice: "Hesta",
        content:
          '"I don\'t know anything about shards. I know about buckets. You do yours, and I will do mine, and then I am going to lie down for a week."',
      },
    ],
    choices: [
      { text: "(What do I know about shards?)", next: "HestaThink" },
      { text: "I don't know anything either", next: "HestaEither" },
    ],
  },

  HestaThink: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        art: "STREET_RUINS",
        content: (g) =>
          g.flag("askedShards") ?
            "What do you know about shards? You go through it. They are old. They are warm. There are three of them, and an old man drew you a picture of a bag. You go through it a second time, in case there was more."
          : "What do you know about shards? You go through it. There are three of them. One is in the bazaar. That is all of it. You could have asked him what they are, while he was busy with the thread on your sleeve.",
      },
      {
        voice: "Hesta",
        content:
          '"You have gone quiet," says Hesta. "People go quiet, and then they sit down in the road. Don\'t sit down in the road."',
      },
    ],
    next: "HestaAsk",
  },
  HestaEither: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        voice: "Hesta",
        content:
          '"I don\'t know anything either," you say.\n\nHesta looks at you properly for the first time. "No," she says. "I don\'t suppose that you do." She pulls the wet cloth off her neck, and tears it in half, and gives you the half that is cleaner. "Well. That is two of us."',
      },
    ],
    next: "HestaAsk",
  },
  HestaWeather: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaAsked: true, hestaWeather: true } },
    texts: [
      {
        voice: "Hesta",
        content:
          '"It is [[weather]]," says Hesta, as if you had asked her what rain was. "It is fire, or it is wind, or the ground shakes, or it is the rot. This was fire. You get up, and you see who is still there, and you find a broom. My mother has been through nine."',
      },
      {
        voice: "Hesta",
        note: "weather",
        content:
          '"And do they always leave a hole?" you say.\n\n"No," says Hesta. "That is new." She looks up at it, but not for long. "The big ones get names. This one is [[T\'Kr]]. It is easier to swear at a thing when it has got a name."',
      },
    ],
    next: "HestaAsk",
  },
  // Third time of asking. She is very tired, and it comes out.
  HestaPush: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        voice: "Hesta",
        content:
          '"You must know something," you say. "You live here."\n\n"I know which wells have got ash in them," says Hesta. "I know that the roof on the corner is going to come down, and I know who will not leave until it does. What do you want me to say?"',
      },
    ],
    choices: [
      { text: "Who am I supposed to be?", next: "HestaSlip" },
      { text: "Nothing. I'm sorry", next: "HestaAsk", do: { light: 1 } },
    ],
  },
  HestaSlip: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaSlip: true } },
    texts: [
      {
        voice: "Hesta",
        note: "others",
        content:
          '"I [[don\'t know]]," says Hesta, so loudly that the boy with the saucepan turns around. "I don\'t know much about the dead, and I don\'t know anything about rifts. That is his business. He brings people in, from all sorts of places, and they stand there and look at their hands, exactly like that. And then they go off and do it, and mostly they do it well enough. That is all I know."',
      },
      {
        ambience: ["fire", "heartbeat"],
        voice: "Hesta",
        content:
          '"The [[dead]]?" you say.\n\nHesta does not answer. She bends down for the bucket, and then she sees that it is empty, and she stays there, holding the handle. "I have been up for two nights," she says. "I didn\'t know him. I only helped to carry him."',
      },
      {
        art: "HANDS",
        ambience: ["wind", "heartbeat"],
        note: "dead",
        content:
          "You look at the scar across the left thumb. It is an old one, and it has healed very well. Somebody must have cleaned it, and tied it up, and told him not to use that hand for a week. [[He was dead this morning,]] you think. You close the hand, and it closes.",
      },
      {
        ambience: ["fire", "wind"],
        voice: "Hesta",
        content:
          '"You would have found out," says Hesta. She is not unkind about it. "You are standing up, and you are warm. It is a good deal more than he was." She looks at the line, and the line looks away. "Eat something," she says. "Please."',
      },
    ],
    next: "HestaAsk",
  },
  HestaBuckets: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "STREET_BURNING",
    do: { flags: { hestaAsked: true, hestaBuckets: true } },
    texts: [
      {
        sound: "glass",
        content:
          "You stand in the line, between the baker and the boy with the saucepan. The buckets come from the left, and they are heavy, and they go away to the right, and they come back light. Nobody talks. After a while your arms are shaking, and your new hands have got blisters on them. That makes them feel a little more like yours.",
      },
      {
        art: "HESTA",
        voice: "Hesta",
        content:
          "The house is still burning. The one next to it isn't. \"That will do,\" says Hesta. From the look on the baker's face, she does not say it often.",
      },
    ],
    next: "HestaAsk",
  },
  HestaGoes: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        voice: "Hesta",
        content:
          '"Go on, then," says Hesta. "Shut that hole, and I will never carry another bucket as long as I live."',
      },
      {
        art: "STREET_BURNING",
        sound: "timber",
        content:
          "There is a long crack from the next street, and a great many sparks go up. Somebody screams her name. She has already picked up the bucket, and she runs towards it, with the cloak coming off one shoulder, and the whole line runs after her.",
      },
      {
        art: "STREET_RUINS",
        ambience: ["wind", "drone"],
        content:
          "The square is very big without them. A shop sign is swinging, a door is open, and on one of the doorsteps there is a pair of boots that somebody put out to be cleaned.",
      },
      {
        art: "SHOP_STREET",
        ambience: ["rain"],
        content:
          "You think: the light is still on in the kitchen. It is a stupid thing to think. There is a hole in the sky. But you can see it quite clearly, the one bulb, and the cup in the sink, and the chair with your other coat on it. [[I'll turn it off when I get in,]] you tell yourself, as if you were only late.",
      },
      {
        art: "STREET_RUINS",
        ambience: ["wind", "drone"],
        content:
          "You have a rusty knife in your belt that you do not remember owning. You have two hands that are not yours, and a job to do. It has started to snow, or else it is still only ash.",
      },
    ],
    choices: [
      { text: "Walk forward", next: "wrongDirection" },
      { text: "Look at the amulet", next: "rightDirection" },
    ],
  },

  // =====================================================================
  // FINDING THE WAY
  // =====================================================================
  wrongDirection: {
    at: "ASHEN_ROAD",
    texts: [
      "You walk forward along what you assume to be the street. You have no actual direction, so it is all instinct. Your instincts, it turns out, are from a city with street names.",
      "There are carts standing in the road with no horses. There is a line of washing across a garden, and every shirt on it has gone grey. The wind comes from in front of you, and it smells of wet smoke, and there is no sound in it at all. No birds. You had not known how much you were used to birds.",
      "An hour passes. Then possibly another. The houses thin out into fields, and the fields are black as far as you can see. Whatever happened here did not stop at the town wall.",
      {
        content:
          "At home it is twenty minutes from the bus stop to your door. You know every step of it. The pharmacy, the laundrette, the wall with the cat. You used to complain about that walk. [[I will never complain about it again,]] you think, and then you think that you probably will, and that cheers you up a little.",
      },
      "You are just admitting to yourself that you are lost when something flickers at the edge of your eye. A shadow, low and quick, slips off the road behind you and back towards the houses. There was nothing there to cast it.",
      "If you did not know any better, you would follow it. It is the first thing you have seen move since you got here. On the other hand, it moved like something that wanted to be followed.",
    ],
    choices: [
      {
        text: "Follow the shadow",
        next: "MonsterBattle",
        do: { flags: { brave: true } },
      },
      { text: "Keep moving forward", next: "Dehydration" },
    ],
  },
  Dehydration: {
    at: "ASHEN_ROAD",
    do: { harm: 0.25 },
    texts: [
      "You give the shadow a hard sideways look and keep walking. It seems like the mature decision for almost an hour.",
      "By then your lips have split and you are cursing Imdall under your breath, wondering what he expected of you with so little to go on. That is when you remember that he did mention the amulet. It finds people. Presumably it also finds places.",
      "You reach a fork in the road. Both sides look like they lead to nowhere, and one of the nowheres is starting to tilt.",
      'There is a figure ahead, dark against the haze. You try to say "help". What comes out is mostly dust. You take three steps towards it, and the ground comes up to save you the trouble of a fourth.',
    ],
    next: "Rescue",
  },
  Rescue: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { heal: "full", flags: { metEliza: true, rescued: true } },
    texts: [
      {
        art: "RAGNOR_BACKROOM",
        content:
          "The world comes back in pieces. A ceiling hung with dead flowers. Something boiling. Two fingers on the inside of your wrist, and somebody counting under their breath.",
      },
      {
        show: "ElizaWorried",
        content:
          '"There you are," she says. She has hair the color of autumn leaves, and she has not slept. "I am [[Eliza]]. You were lying in the road. People were stepping over you."',
      },
      {
        sound: "glass",
        content:
          "She gives you a cup of water. You drink it, and she watches the whole way down, as if she were not sure that it would stay in.",
      },
      {
        show: "RagnorSmirk",
        sound: "pen",
        content:
          '"One blanket," says a man in the doorway. He is writing it down. "One cup. One cup of water." Then he looks up. "[[Ragnor]]. It\'s my floor that you were bleeding on."',
      },
      {
        show: "ElizaSmirk",
        content:
          '"He will not charge you," says Eliza. "He only likes to count things. It helps."',
      },
    ],
    choices: [
      { text: "Where am I?", next: "MoreInfo" },
      { text: "What do you sell here?", next: "SalesExplanation" },
    ],
  },
  rightDirection: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["wind"],
    texts: [
      {
        art: "AMULET",
        content:
          "You hold the amulet up by its chain. The green part swings, and steadies, and goes on pointing the same way when you turn your hand. [[It is a compass.]] You wonder what it thinks is north.",
      },
      {
        art: "STREET_RUINS",
        content:
          "You follow it out of the square and down a crooked lane, stepping over a cartwheel, a birdcage, one small shoe. Nobody moves behind the shutters. You can hear them not moving.",
      },
      {
        art: "RAGNOR_STEPS",
        sound: "bell",
        content:
          "There is a sign, too burned to read, and beside it some steps that go down a long way for a shop. At the bottom is a door with light around the edges. You push it, and a bell rings.",
      },
      {
        art: "RAGNOR_CELLAR",
        ambience: ["fire", "clock"],
        content:
          "It is a cellar. There are bottles up to the ceiling, and a fire somewhere, and a clock. It takes you a moment to understand why the clock is a comfort. It is the first one that you have heard since you came here.",
      },
      '"Shut the door," says somebody. "You\'re letting the outside in." The man at the counter is not tall, but he is wide, and there is an axe within reach of either hand. "Buying, or lost?"',
    ],
    choices: [
      { text: "Lost", next: "InventoryExplanation" },
      { text: "Buying", next: "SalesExplanation" },
    ],
  },
  InventoryExplanation: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { knowsBody: true } },
    texts: [
      '"Lost," he says. He looks at your face for too long. Then he looks at the pouch on your belt. "I sold that. Good pouch. Holds more than it should. I sold it to whoever you were [[before]]."',
      {
        art: "ARMOURED_MAN",
        voice: "The armoured man",
        content:
          '"Sit," says another voice. You had taken it for a suit of armour that somebody had propped up by the wall. It is playing cards. "Sit, or stand. But not behind me."',
      },
      {
        art: "ARMOURED_MAN",
        content:
          "It turns over a card. There is a second hand of cards on the table, face down, in front of nobody. It seems to be losing.",
      },
      {
        show: "RagnorSmirk",
        content:
          "\"He came in to wait until the fires went out,\" says the man at the counter. \"I'm [[Ragnor]]. I don't ask what's under the helmet, and he doesn't ask what's in the stew.\"",
      },
    ],
    choices: [
      { text: "You knew who I was before?", next: "BodyQuestion" },
      {
        text: "So what is under the helmet?",
        next: "HelmetQuestion",
        do: { annoy: { Ragnor: 1 }, flags: { askedHelmet: true } },
      },
      { text: "What are you selling?", next: "SalesExplanation" },
    ],
  },
  HelmetQuestion: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["clock"],
    texts: [
      { art: "ARMOURED_MAN", content: "The cards stop." },
      {
        art: "ARMOURED_MAN",
        content:
          "Nobody says anything. In the quiet you listen for the sound of him breathing. You listen for quite a long time.",
      },
      {
        ambience: ["fire", "clock"],
        content:
          '"I said that I [[don\'t ask]]," says Ragnor. The cards start again.',
      },
    ],
    next: "SalesExplanation",
  },
  BodyQuestion: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      'Ragnor wipes a bottle that is already clean. "Knew the face. Not the name. Paid in full and said thank you, so it stuck."',
      '"Bought that knife as well. I said that it was a bad knife. They said it only had to last the week." He puts the bottle back, and turns it until the label faces the wall.',
      '"You\'re not the first to come back in different," he says. "It\'s the shock. That\'s what people say. So I say it too."',
    ],
    next: "SalesExplanation",
  },
  SalesExplanation: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        show: "RagnorSmirk",
        content:
          "\"Potions, if you mean to get hurt. Leather, if you mean to get hurt less. And for thirty gold I'll sell you something better than that knife, because I'm the one who has to look at it.\"",
      },
      '"You\'ll be asking about the bazaar next," he says. He is not smiling now. "They all ask about the bazaar. The new ones."',
    ],
    choices: [
      { text: "Show me what you have", action: "shop", next: "ShopFirstVisit" },
      { text: "What about the bazaar?", next: "Info" },
      {
        text: "And if I just took something?",
        next: "Threat",
        do: { annoy: { Ragnor: 2 }, shadow: 1, flags: { threatened: true } },
      },
    ],
  },
  Threat: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["clock"],
    texts: [
      { art: "ARMOURED_MAN", content: "The cards stop." },
      '"You could," says Ragnor. He does not reach for either of the axes. He only looks tired. "People have. We put them out in the lane afterwards, and in the morning somebody has always been and [[tidied them away]]."',
      {
        sound: "thud",
        content:
          'He takes the big axe down from its hook on the wall and puts it under the counter, where you can\'t see it. "Now then," he says. "The bazaar."',
      },
    ],
    next: "Info",
  },
  MoreInfo: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      '"This is Beggerit," says Eliza. "What is left. There used to be lanterns across every street. My brother and I used to count them on the way home."',
      {
        show: "MerchantRagnor",
        content:
          '"Then [[T\'Kr]] came through," says Ragnor. "Went over us the way a cart goes over a frog. I don\'t think it knew. There was one in my grandfather\'s time as well. You sweep up."',
      },
      {
        voice: "Ragnor",
        content:
          '"It left a hole in the sky," he says. "The Keeper says that it takes three shards to shut it. One of them is in our own bazaar. I\'d get it myself, if I had the knees."',
      },
      {
        show: "ElizaWorried",
        content:
          '"Most people got out. Not all of them." She folds a cloth in half, and then in half again, until it will not go any smaller. "The Keeper is writing everybody down. He has been very kind about it. He came here himself."',
      },
    ],
    choices: [
      { text: "Show me what you have", action: "shop", next: "ShopFirstVisit" },
      { text: "I'm looking for the bazaar", next: "Info" },
    ],
  },
  ShopFirstVisit: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        do: { flags: { justBought: null, ledgerSeen: true } },
        art: "COINS",
        sound: "pen",
        when: (g) => g.flag("justBought"),
        content:
          "Ragnor writes it in the ledger. There are three kinds of handwriting on the page. One of them is round, and careless, and it stops halfway down.",
      },
      {
        when: (g) => !g.flag("justBought") && !g.flag("ledgerSeen"),
        content:
          '"Only looking," says Ragnor. "That\'s free. It\'s the only thing in here that is." He straightens a bottle that was already straight.',
      },
      {
        when: (g) => g.flag("justBought"),
        content: "He sees you looking, and shuts the book.",
      },
      '"The bazaar," he says. "You\'d better hear it from her."',
    ],
    next: "Info",
  },
  Info: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { metEliza: true } },
    texts: [
      {
        art: "ELIZA_STANDING",
        content:
          'A young woman is standing in the door of the back room with her arms full of herbs. You do not know how long she has been there. "My daughter," says Ragnor, much more quietly. "[[Eliza]]."',
        when: (g) => !g.flag("rescued"),
      },
      '"The bazaar did not burn," says Eliza. "That is the strange part. When the sky tore, the market clock began to strike, and it never finished. Everybody who was in there is [[still]] in there. Standing up. With their eyes open."',
      {
        art: "HERBS",
        note: "clock",
        content:
          '"You can walk in. You can touch their faces. They are warm." She has been grinding something in a bowl while she talks. There is nothing left in it but dust, and she goes on grinding.',
      },
      {
        show: "ElizaWorried",
        note: "tobin",
        content:
          '"My brother went out for bread. His name is [[Tobin]]. He has a red scarf, because I made him wear it."',
      },
      {
        show: "MerchantRagnor",
        content:
          "\"And the shard's in there with them,\" says Ragnor. \"You bring that out, and the clock starts, and they all come home. Then it's two more, and that hole shuts for good. That's the job. It's a good job. I'd be proud to have it on my gravestone.\"",
      },
      {
        show: "MerchantRagnor",
        content:
          "\"She'd go herself if I didn't lock the door,\" says Ragnor. \"So I lock the door. She hasn't forgiven me. I'd think less of her if she had.\"",
      },
      'Eliza unrolls a sheet of stained parchment on the counter, and holds the corners down with both hands. "This was his. Every street in Beggerit. It is yours, if you will look for him."',
    ],
    next: "InfoChoice",
  },
  TobinLike: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { askedTobin: true } },
    texts: [
      {
        show: "ElizaWorried",
        content:
          '"He gives things away," says Eliza. "He gave my winter boots to a man who already had boots. I asked him why, and he said that the man had looked at them."',
      },
      {
        show: "RagnorSmirk",
        content:
          '"He gave away a barrel of my nails," says Ragnor. "One at a time. To children. He told them that they were seeds."',
      },
      {
        show: "ElizaWorried",
        content:
          '"He hums when he is frightened," says Eliza. "He doesn\'t know that he does it." She stops. You can see her listening, and you can see her notice that she is doing it. "It is very quiet in there," she says.',
      },
    ],
    next: "InfoChoice",
  },
  KeeperAsk: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { askedKeeper: true } },
    texts: [
      '"He was the first to come," says Eliza. "It was the week after it happened. He sat with me for a whole afternoon. He wanted to know everything about Tobin. What he liked, and what he was afraid of. Nobody else had asked."',
      {
        show: "MerchantRagnor",
        content:
          '"He paid for his tea," says Ragnor. From him, that seems to be the highest praise there is.',
      },
    ],
    next: "InfoChoice",
  },
  InfoChoice: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      "The map lies on the counter between you. She has not let go of the corners.",
    ],
    choices: [
      {
        text: "What is he like, your brother?",
        next: "TobinLike",
        when: (g) => !g.flag("askedTobin"),
      },
      {
        text: "Does the Keeper know about him?",
        next: "KeeperAsk",
        when: (g) => !g.flag("askedKeeper"),
      },
      {
        text: "I'll find him. I promise",
        next: "TakeMap",
        do: { flags: { promise: true }, light: 1 },
      },
      { text: "I'll keep an eye out", next: "TakeMap" },
      {
        text: "What is it worth to you?",
        next: "TakeMapPaid",
        do: {
          shadow: 1,
          gold: 20,
          annoy: { Ragnor: 1, Eliza: 1 },
          flags: { greedy: true },
        },
      },
    ],
  },
  TakeMapPaid: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        art: "COINS",
        sound: "coins",
        content:
          "Ragnor counts out twenty gold, one coin at a time. It takes him a long while, because he does not look at the coins. He looks at you.",
      },
      '"There," he says. "Now we both know."',
    ],
    next: "TakeMap",
  },
  TakeMap: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: {
      discover: [
        "ASHEN_ROAD",
        "TOWN_SQUARE",
        "MERCHANTS_SHOP",
        "DARK_ALLEY",
        "DROWNED_LANTERN",
        "BAZAAR_STREETS",
      ],
      objective: (g) =>
        g.flag("beastSlain") ?
          "Go through the alley to the bazaar"
        : "Eat something at the Drowned Lantern, then go through the Dark Alley to the bazaar",
      flags: { hasMap: true },
    },
    texts: [
      "The map is covered in round, careless handwriting: which doors stick, which dogs bite, which grandmothers will try to feed you. Somebody has gone over it afterwards, in ink, and crossed out some of the grandmothers.",
      '"The scroll at the top of your sight will open it," says Eliza. "If a place is marked, you can walk to it. Go to the [[Drowned Lantern]] before you do anything else. There is soup, and a fire, and you can sleep there as often as you like. Nobody should go in there on an empty stomach."',
      {
        when: (g) => g.annoyed.Eliza >= 1,
        note: "alley",
        content:
          '"The only way into the bazaar is through the alley. Things have moved in there." There is a potion in her hand. She looks at it, and then she looks at you, and she puts it back in her apron.',
      },
      {
        do: { items: [["minor_health", 1]] },
        sound: "glass",
        note: "alley",
        content:
          '"The only way into the bazaar now is through the alley." She gives you a potion, and closes your fingers around it. "Things have moved in there. They are not always the same ones."',
        when: (g) => !g.annoyed.Eliza && !g.flag("beastSlain"),
      },
      {
        do: { items: [["minor_health", 1]] },
        sound: "glass",
        note: "alley",
        content:
          '"The only way into the bazaar is through the alley. It has been quieter." She looks at the fresh cuts on your hands. She gives you a potion, and she does not ask.',
        when: (g) => !g.annoyed.Eliza && g.flag("beastSlain"),
      },
    ],
    next: "ElizaTable",
  },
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
          '"May I ask you something? It is not for me." She looks at her hands. "The Keeper likes us to ask the new ones. For his records."',
      },
      { show: "Eliza", content: '"Do you remember your mother\'s voice?"' },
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
    next: "Supper",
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
            "The armoured man is given a bowl as well. He turns his chair to the wall before he starts. You hear the spoon knock against metal, once, as if he had forgotten that it would."
          : "The armoured man is given a bowl as well. He says thank you, and he does not touch it. The next time that you look, it is empty.",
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
      '"It was lighter," says Eliza. She thinks about it. "There were forty-one lanterns between the school and this door. Tobin counted them out loud every evening, and if he lost count we had to go back to the first one and start again."',
      '"There was a man who lit them. Everybody called him Wick. I don\'t think that anybody ever asked him what his name was. He had a pole that was taller than the houses, and he said good evening to every lamp. Not to us. To the lamps."',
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
        show: "ElizaWorried",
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
      '"He had done about half of them when the sky tore," says Eliza. "I was at the window. I saw him look up at it. He looked for quite a long time. And then he picked up his ladder, and he went on to the next lamp."',
      {
        show: "ElizaWorried",
        content:
          '"Father shouted to him to come in. He said that the dark was no excuse." She turns her spoon over, and then back. "We found the ladder."',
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
      '"Once," says Ragnor. "In my grandfather\'s time. A smaller one. It only took the one street, and everybody left. Sensible. Everybody but a woman called Marta Voss."',
      '"Her husband had been out at the well when it went over. And she\'d told him that she would keep his supper warm. So she stayed, and she kept it warm. A week. A month."',
      "\"Then one night there's a knock at the door, and it's him. Same coat. Same boots. He sits down, and he eats, and he says that it's very good.\"",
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
        show: "RagnorSmirk",
        content:
          '"She was. That\'s the thing. My grandfather went by there every evening, and he said that you never saw a happier house."',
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
      '"Same face. Same voice. Knew where the spoons were." He looks at you, and then he looks at something else. "But he\'d ask her things. What did we eat at the wedding? What did my mother call me? Just in passing. Like a man going through his own pockets."',
    ],
    next: "VossEnd",
  },
  VossEnd: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      '"So what happened?" you say.\n\n"Nothing happened," says Ragnor. "They lived there for forty years. She buried him, and she cried like anybody."',
      '"My grandfather asked her about it, right at the end. He said, Marta, did you never know? And she said, of course I knew. She said, he was polite, and he came home. The other one never did either."',
      {
        art: "EMPTY_CHAIR",
        ambience: ["clock"],
        content:
          "Nobody looks at the empty chair. You can hear all of them not looking at it.",
      },
    ],
    next: "SupperMore",
  },

  // Ragnor's other story, for people he can't stand.
  PriceStory: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { heardRagnor: true } },
    texts: [
      '"There was a boy who came in here once," says Ragnor. He is not telling it to you. He is telling it to the pot. "Clean boy. Nice manners. He wanted to know what everything cost. Not to buy it. Only to know."',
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
      "\"I said, more than you've got. And he thanked me, and bought one candle, and he went. I have never been so glad to see somebody's back.\"",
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
      { text: "Help to clear the table", next: "SupperHelp", do: { light: 1 } },
      { text: "Get up and leave the bowl", next: "SupperLeave" },
    ],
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
            show: "ElizaSmirk",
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

  // ---------- the armoured man's card game (once) ----------
  CardGame: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    art: "ARMOURED_MAN",
    do: { flags: { playedCards: true } },
    texts: (g) => [
      {
        voice: "The armoured man",
        content:
          'You sit down on the other side of his table, in front of the second hand of cards. He does not look up. "Those are not yours," he says. And then, after some time, "But you may hold them."',
      },
      "They are good cards. Whoever they were dealt to was winning.",
      ...(g.flag("askedHelmet") ?
        [
          {
            voice: "The armoured man",
            content:
              '"You asked him what is under the helmet," says the armoured man. "Nobody asks. They ask each other. You are the first one who said it where I could hear."',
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
        voice: "The armoured man",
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
        voice: "The armoured man",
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
        voice: "The armoured man",
        content:
          '"We were on the gate," he says. "The two of us. Eleven years. When it went over, he was standing about as far away from me as you are now."',
      },
      {
        voice: "The armoured man",
        content: '"There was not very much to bury. So I dealt him in."',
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
        voice: "The armoured man",
        content:
          '"I have not taken it off since then," he says. He touches the side of the helmet, very lightly, the way you would touch a sleeping animal. "I am not hiding anything. I am only afraid that it would come off [[too easily]]."',
      },
      "He holds out his hand for the cards. When you give them back to him you notice that he does not add them to his own. He squares them up, and lays them face down in front of nobody, and waits for them to take their turn.",
    ],
    next: "ShopHub",
  },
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
          show: "RagnorSmirk",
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
        text: "Sit with the armoured man",
        next: "CardGame",
        when: (g) => !g.flag("playedCards"),
      },
      { text: "Any advice for a fight?", next: "RagnorAdvice" },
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
    show: "RagnorSmirk",
    ...SHOP_SOUND,
    texts: (g) =>
      g.annoyed.Ragnor >= 2 ?
        [
          '"Yes," says Ragnor. "Don\'t die in here." He turns a page of his ledger. When you go on standing there, he turns it back again, and reads it a second time.',
        ]
      : [
          '"Advice is free. Good advice is on the second shelf." He relents. "All right. Whatever wants to kill you will show you how, first. A big swing, you [[block]]. A sharp point, you [[parry]]. Anything wide, get out of the way of it."',
          '"Same with their guards. Hard ones want a heavy hand. Slanted ones want a deep thrust. If it goes to smoke on you, be [[quick]]. And change your footing. I\'ve buried three men who only knew the one stance, and I liked two of them."',
          '"And the thing in the great hall, they call it the Warden," he says. "It\'s the only one that stands between you and that shard. Hit it hard, and get out, and shut that sky for us."',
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
            content:
              "She asks if you have seen him. You say that it is a big bazaar. Tobin's coins are very heavy in your pouch, and you have the odd feeling that she can hear them.",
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
          "You tell her that you saw him. You tell her that he looked peaceful. You do not tell her about the beam.",
          {
            show: "ElizaWorried",
            content:
              '"But he was all right?" she says. You say that nothing can happen to him while the clock is stopped. It is perfectly true, and you leave very quickly.',
          },
        ]
      : [
          {
            art: "ELIZA_GRIEF",
            content:
              "You find her at the table with her face in her hands. When she hears you she takes them away, and she is is trying not to look tearful. You would have believed it.",
          },
          {
            art: "ELIZA_GRIEF",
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
        undefined
      : [
          { text: "I will look for the red", next: "ShopHub" },
          {
            text: "He is probably dead, Eliza",
            next: "ElizaCold",
            do: { annoy: { Eliza: 2 }, shadow: 1, flags: { saidDead: true } },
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
        do: { nudge: 0.04, flags: { sleepAnswer: "Like the dead" } },
      },
      {
        text: "I don't think I do",
        next: "RagnorNods",
        do: { flags: { sleepAnswer: "I don't think I do" } },
      },
      {
        text: "I dream about a kitchen",
        next: "RagnorNods",
        do: { nudge: -0.04, flags: { sleepAnswer: "I dream about a kitchen" } },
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
        "You climb the steps back up to the street, and you hear him lock the door behind you. It is colder than it was, and the ash has filled in your footprints from before. The alley is only a doorway now, and beyond it is the bazaar."
      : "You climb the steps back up to the street, and you hear him lock the door behind you. It is colder than it was, and the ash has filled in your footprints from before. Every shutter in the lane is closed, and there is no light behind any of them. The lane bends once and then narrows into the alley. You stand there for a moment and listen. Somebody in there has just stopped moving, too.",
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
        text: "Go through to the bazaar",
        next: (g) => (g.flag("bazaarSeen") ? "BazaarHub" : "BazaarExploration"),
        when: (g) => g.flag("beastSlain"),
      },
      { text: "Open the map", hint: "Travel anywhere you know", action: "map" },
      { text: "Go back inside", next: "ShopHub" },
    ],
  },

  // =====================================================================
  // THE DARK ALLEY - first battle
  // =====================================================================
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
            "You try to remember what you were worried about this morning. There was an email that you had not answered. You had read it four times on the bus. [[I'm sorry for the late reply,]] you think, wiping your weapon on your sleeve, and something comes out of you that is nearly a laugh.",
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

  // =====================================================================
  // SIDE PLACES
  // =====================================================================
  RoadRevisit: {
    at: "ASHEN_ROAD",
    hub: true,
    texts: (g) => [
      g.flag("roadCache") ?
        "The road is still long and still empty, and the wind still comes across the fields with nothing to stop it. The signpost still points at nothing. You have the feeling that if you walked far enough you would arrive back where you started, and that somebody would be taking notes."
      : "The road out of Beggerit runs between black fields to a signpost with its arms burned off. The wind comes across with nothing to stop it, and it tastes of smoke. A long way behind you, the town is a red line. Someone has tied a bundle to the signpost, high up, the way you would leave something for a friend who was late.",
    ],
    choices: [
      {
        text: "Take down the bundle",
        next: "RoadCache",
        when: (g) => !g.flag("roadCache"),
      },
      { text: "Go back to the square", next: "SquareRevisit" },
      { text: "Open the map", action: "map" },
    ],
  },
  RoadCache: {
    at: "ASHEN_ROAD",
    do: {
      flags: { roadCache: true },
      items: [["elixir_of_force", 1]],
      gold: 10,
    },
    texts: [
      'Inside there is an elixir, ten gold, and a note: "Meet me at the ford. If I\'m not there by dark, go without me." The bundle was never opened. You hope that means they went together.',
    ],
    next: "RoadRevisit",
  },
  SquareRevisit: {
    at: "TOWN_SQUARE",
    hub: true,
    texts: (g) => [
      g.flag("trollSlain") ?
        "The square is quiet. The fires have burned down to a glow in the doorways, and somebody has begun to stack the bricks that can be used again. Ash has already started to fill in the hole, as if the town would rather not talk about it."
      : g.flag("bazaarSeen") ?
        "The fires have burned down to a glow in the doorways, and the bucket line has gone. There is a sound in the square now. Digging. By the melted fountain, on the exact spot where you woke up, something enormous is throwing up ash with both hands."
      : "The fires have burned down to a glow in the doorways. The fountain has a skin of ash on it, like milk. Your own outline is still there in the ash where you woke up. Beside it are two smaller hollows, where he sat and waited for you to wake up.",
    ],
    choices: [
      {
        text: "Challenge the troll",
        hint: "Optional, and dangerous",
        battle: { monster: "Rift Troll", win: "TrollDefeated" },
        when: (g) => g.flag("bazaarSeen") && !g.flag("trollSlain"),
      },
      {
        text: "Visit the shop",
        next: "ShopHub",
        when: (g) => g.flag("hasMap"),
      },
      { text: "Open the map", action: "map" },
    ],
  },
  TrollDefeated: {
    at: "TOWN_SQUARE",
    do: {
      flags: { trollSlain: true },
      items: [["void_reaver", 1]],
      achievement: {
        id: "troll",
        name: "Finders Keepers",
        text: "Dug up what the Rift Troll was looking for.",
      },
    },
    texts: [
      "You wait until you are sure it is dead. Then you wait a bit longer. Then you climb down into the hole.",
      "There is a sword at the bottom, wrapped in a grey traveling cloak. The blade is dark red and does not quite reflect the sky. [[Void Reaver]], says a voice that might be the amulet. It sounds as though it is remembering a friend.",
      "The cloak still has somebody's name stitched in the collar. You can't read the language, but you know what it is. It is what you put in a coat so that it finds its way home.",
      {
        note: "ninth",
        content:
          "There is a page in the pocket, torn from a very small book. The handwriting is neat. [[Avatar the ninth. Chose light. Reached the chamber. Asked too many questions.]]",
      },
      "You read it several times. Then you count, carefully, what that makes you.",
    ],
    choices: [
      {
        text: "Bury the cloak properly",
        next: "SquareRevisit",
        do: { light: 1, flags: { ninth: true, buried: true } },
      },
      {
        text: "Take the sword and go",
        next: "SquareRevisit",
        do: { flags: { ninth: true } },
      },
    ],
  },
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
          '"What did he lie about?" you say.\n\n"I can\'t prove anything. He told me once that he can\'t swim. A week later he told me about a long swim that he had had, and how cold it was." He holds up one finger, and then he does not seem to know what to do with it. "It is not a crime. I only noticed."',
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
          '"And the names?" you say.\n\n"The king had a wife, and he had children," says Erasmus. "People say that the Duke had them killed. It was never proved. I want you to notice that I said that." He lines up the edges of his books. "And some people say that the weather is the children."',
      },
      {
        note: "children",
        ambience: ["fire", "wind"],
        content:
          '"Then [[T\'Kr]]..." you say.\n\n"Was somebody\'s boy," says Erasmus. "So they say." He opens his book again, and he finds his place. It is some time before he turns the page.',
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
        next: (g) => (g.flag("erasmus") ? "ErasmusAsk" : "ErasmusTalk"),
        when: (g) =>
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

  // =====================================================================
  // THE SHATTERED BAZAAR
  // =====================================================================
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
          'You have to turn sideways to get between them. They are warm. You can feel it coming off their faces as you go by. You say "sorry" to the first few, and then you notice that you are whispering it.',
      },
      {
        art: "BAZAAR_MARKET",
        content:
          "There is a market at home on Saturdays, two streets from you. You always go too late, when they are packing up, and the man with the fruit gives you the soft ones for nothing. [[I don't even know his name,]] you think. You look at the faces, and you wish that you had asked.",
      },
      {
        art: "BAZAAR_TOWER",
        content:
          "Above the roofs there is a clock tower. The hammer has stopped a hand's width from the bell. The birds have stopped as well. Behind them the sky is cracked like a plate, and through the cracks there is a color that you do not have a word for.",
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
          "You walk around her, to see her face. She must turn as you do, although you do not see it. However far around you go, it is the back of her head.",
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

  // ---------------------------------------------------------------- the letter from the alley (side quest)
  LetterWoman: {
    ...BAZAAR,
    do: { flags: { walked: true } },
    texts: [
      {
        art: "FROZEN_WOMAN",
        content:
          "You have walked past her twice. She has a blue hood, and her eyes are down, and her hands are folded over something, very carefully, the way you would hold a bird.",
      },
      {
        art: "FROZEN_WOMAN",
        content:
          "It is half a sheet of paper. It is torn down one side. You take the other half out of your pocket. You do not really need to hold them together, but you do.",
      },
      {
        art: "LETTER",
        sound: "page",
        content:
          '"[[Dear Mother, please don\'t worry.]] I have found work, and it is indoors. It is for an old gentleman who writes everything down. He is very kind. He asks about you all the time. He wants to know what you sound like when you call me in for supper."',
      },
      {
        art: "FROZEN_WOMAN",
        content:
          "She had only got the first half. She was on her way to ask somebody about the rest of it. In the basket on her arm there is a bottle packed in straw, with a label in the same writing. For your chest, Mother.",
      },
    ],
    choices: [
      {
        text: "Put the letter in her hands",
        next: "LetterGiven",
        do: {
          light: 1,
          xp: 30,
          flags: { letterDone: "given" },
          achievement: {
            id: "letter",
            name: "Please Don't Worry",
            text: "Delivered the other half.",
          },
        },
      },
      {
        text: "Give her the letter, and take the bottle",
        hint: "Major Health Potion",
        next: "LetterBottle",
        do: {
          shadow: 1,
          items: [["major_health", 1]],
          flags: { letterDone: "bottle" },
        },
      },
      {
        text: "Tear it up. She is better off not knowing",
        next: "LetterTorn",
        do: { flags: { letterDone: "torn" } },
      },
    ],
  },
  LetterGiven: {
    ...BAZAAR,
    texts: [
      {
        art: "FROZEN_WOMAN",
        content:
          "You slide it in under her thumb, where the first half is. The two edges meet. You did not think that a face could change when it cannot move, and it does not. It is only that you know something now that she is going to know.",
      },
    ],
    next: "BazaarWalk",
  },
  LetterBottle: {
    ...BAZAAR,
    texts: [
      {
        art: "FROZEN_WOMAN",
        content:
          "You need it more than she does. It is quite likely to be true. The straw keeps the shape of the bottle after you have taken it out, and you push it down a little with your fingers, so that it does not show.",
      },
    ],
    next: "BazaarWalk",
  },
  LetterTorn: {
    ...BAZAAR,
    texts: [
      {
        art: "FROZEN_WOMAN",
        sound: "page",
        content:
          "You tear it into small pieces, and then you do not know what to do with the pieces. You put them in your pocket. For the rest of the evening you keep finding them.",
      },
    ],
    next: "BazaarWalk",
  },

  // ---------------------------------------------------------------- Tobin: two chances, and no third
  MonsterEncounter: {
    ...BAZAAR,
    do: { flags: { walked: true } },
    texts: [
      {
        art: "BAZAAR_CROWD",
        content:
          "You look for red. A red apron. A red kite. A red door. It is surprising how much red there is, once you need one piece of it.",
      },
      {
        art: "BAZAAR_LANTERNS",
        content:
          "It takes you out of the crowd and into a side street, with washing hung across it, and flowerpots, and a cat on a wall in the middle of a yawn. You can smell bread. It has been the same bread for a month, and it is still perfectly fresh.",
      },
      {
        art: "BAZAAR_LANTERNS",
        content:
          "On Sundays your mother burned the toast. She did it every single week. She would scrape it over the sink, and say that it was better for you like that, and you would eat it, because she was watching. You stand in the street with your eyes shut and breathe in. [[Five more seconds,]] you think. [[Then I'll go.]]",
      },
      {
        art: "TOBIN_LOOKING",
        content:
          "Then there it is, outside the bakery. A young man in a scarf that somebody made him wear. He has one hand up in front of him. He is looking at something over your head, and he has only just begun to be afraid of it.",
      },
      {
        art: "TOBIN_LOOKING",
        sound: "timber",
        ambience: ["hush", "heartbeat"],
        content:
          "You look up as well. The front of the bakery is coming down. It has been coming down for weeks. There is an oak beam in the air above him, as thick as your body, and between the beam and his hair there is room for two hands, one on top of the other. When time starts again, it will finish falling.",
      },
      {
        art: "TOBIN_LOOKING",
        content:
          "[[Tobin.]] He is a big man, and he is as stiff as a door, and there is broken stone everywhere. There is also a purse on his belt, with somebody's neat stitching along the seam. It is not a small one.",
      },
    ],
    choices: (g) => [
      withSylas(g) ?
        {
          text: "Fetch Sylas, and carry him home",
          hint: "Costs 12 health",
          next: "TobinCarry",
          do: { flags: { tobin: "saved" }, light: 2, health: -12 },
        }
      : {
          text: "Try to lift him",
          next: "TobinHeavy",
          do: { flags: { tobin: "heavy", tobinHeavy: true }, light: 1 },
        },
      {
        text: "Take the purse",
        hint: "+35 gold",
        next: "TobinRobbed",
        do: { flags: { tobin: "robbed", purse: true }, shadow: 2, gold: 35 },
      },
      {
        text: "Leave him. Nothing can fall while time is stopped",
        next: "TobinLeft",
        do: { flags: { tobin: "left" } },
      },
    ],
  },
  TobinHeavy: {
    ...BAZAAR,
    do: {
      flags: { tobinHeavy: true },
      objective: "Find somebody to help you carry Tobin home",
    },
    texts: [
      {
        art: "TOBIN_LOOKING",
        content:
          "You get your arms around him, and you pull. He does not bend. You try it with your back, and then with your legs, and something in your shoulder makes a small, clear sound. He has moved about as far as the width of your thumb.",
      },
      {
        art: "TOBIN_LOOKING",
        sound: "timber",
        content:
          "You sit down in the stones until you can breathe. Even if you got him out from under it, there is the whole length of the alley after that, and all the steps. [[It would take two of you.]] You look around the street. There are hundreds of people here, and none of them can take his feet.",
      },
    ],
    next: "BazaarWalk",
  },
  TobinCarry: {
    ...BAZAAR,
    texts: [
      {
        art: "TOBIN_LOOKING",
        voice: "Sylas:cross",
        content:
          '"You want me to [[carry]] somebody," says Sylas. "For nothing. Say it again, slowly. I want to remember it when I am old." He walks around Tobin once, and pats his pockets, and finds the bread, and puts it back with a look of great disappointment. Then he takes the feet.',
      },
      {
        art: "TOBIN_FALLEN",
        sound: "thud",
        content:
          "It takes both of you, and it takes a long time. Something tears in your shoulder. When he is clear you have to put him down in the road, and you sit there next to him. The beam is still hanging in the air behind you. There is nobody under it now.",
      },
    ],
    next: "TobinStreets",
  },
  TobinStreets: {
    ...BAZAAR,
    texts: [
      {
        art: "BAZAAR_LANTERNS",
        voice: "Sylas:cross",
        content:
          '"Left. No, [[my]] left," says Sylas. He complains in every street. It is his knee, and then it is his back, and then it is the way that you breathe. Tobin goes along between you with one hand up in front of him, looking at the sky.',
      },
      {
        show: "Sylas",
        ambience: ["wind", "drone"],
        content:
          'In the alley Sylas stops, and you nearly drop your end. He is trying on Tobin\'s hat. "He is not using it," he says.',
      },
    ],
    next: "TobinHome",
  },
  TobinHome: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: {
      xp: 60,
      objective: nextGoal,
      achievement: {
        id: "tobin",
        name: "The Red Scarf",
        text: "Carried Tobin home.",
      },
    },
    texts: [
      {
        art: "RAGNOR_STEPS",
        sound: "thud",
        ambience: ["wind"],
        content:
          "You knock with your foot, because your hands are full. When the door opens, Sylas is not there any more. You did not see him go. You are holding up all of Tobin by yourself.",
      },
      {
        show: "MerchantRagnor",
        content:
          "Ragnor does not say anything. He looks. Then he puts the axe down on the floor, and he takes his son out of your arms, as if he weighed nothing at all.",
      },
      {
        art: "EMPTY_CHAIR",
        content:
          "He will not bend, so he cannot sit. They stand him up by the fire, next to the empty chair, with a blanket around him. He still has the bread.",
      },
      {
        show: "ElizaHappy",
        do: { annoy: { Ragnor: -9, Eliza: -9 } },
        content:
          'Eliza puts both of her hands on his face. She is laughing, and it takes her a while to stop. "He went back for the [[bread]]," she says. "He is so stupid." It is the first time that you have seen her face with nothing in front of it.',
      },
      '"He won\'t wake up until the clock starts," you say.\n\n"I know," says Eliza. She puts his scarf straight. "But now I can wait in the same room."',
    ],
    next: "ShopHub",
  },
  TobinRobbed: {
    ...BAZAAR,
    texts: [
      {
        art: "TOBIN_LOOKING",
        sound: "coins",
        content:
          "The purse comes off easily. He does not mind. He goes on looking up, past your shoulder, with that beginning of fear on his face. You keep wanting to turn around.",
      },
      {
        art: "HAND_BLACK",
        content:
          "Thirty-five gold. You tie it to your own belt, and the mark in your palm goes cool, all at once, and quite pleasantly. It is like a hand being put into yours.",
      },
    ],
    next: "BazaarWalk",
  },
  TobinLeft: {
    ...BAZAAR,
    texts: [
      {
        art: "TOBIN_LOOKING",
        content:
          "It is perfectly logical. The beam cannot fall, and he cannot be hurt, and you have a shard to find. You walk away. You are careful not to look back, and you notice how careful you are being.",
      },
    ],
    next: "BazaarWalk",
  },
  BakeryAgain: {
    ...BAZAAR,
    ambience: ["hush", "heartbeat"],
    do: { flags: { tobinTwice: true } },
    texts: (g) => [
      {
        art: "TOBIN_LOOKING",
        content: "He is where you left him. Of course he is.",
      },
      {
        art: "TOBIN_LOOKING",
        sound: "timber",
        content:
          "You put your hand between the beam and his hair, to see. There was room for two hands before. Now there is room for one.",
      },
      {
        art: "TOBIN_LOOKING",
        content: `You stand there with your hand in the gap. Nothing in this street moves. You know that it does not. ${g.flag("purse") ? "The purse is very heavy. " : ""}[[You also know that you will not come here a third time.]]`,
      },
    ],
    choices: [
      {
        text: "Carry him home with Sylas",
        hint: "Costs 20 health",
        next: "TobinReturn",
        do: { flags: { tobin: "saved" }, light: 2, health: -20 },
      },
      {
        text: "Carry him home, and give back the purse",
        hint: "Costs 20 health and 35 gold",
        next: "TobinReturn",
        when: (g) => g.flag("purse") && g.stats.gold >= 35,
        do: {
          flags: { tobin: "saved", purse: false },
          light: 2,
          health: -20,
          gold: -35,
        },
      },
      { text: "Walk away", next: "TobinLost", do: { shadow: 1 } },
    ],
  },
  TobinReturn: {
    ...BAZAAR,
    texts: [
      {
        art: "TOBIN_FALLEN",
        sound: "thud",
        content:
          "It is worse than you thought it would be. There is so little room that you have to do it lying on your back beside him, with the beam over your own face as well, pushing with your heels, while Sylas pulls. He is telling you what he will do with your boots.",
      },
      {
        art: "TOBIN_FALLEN",
        content:
          "When he is clear you go on lying there for a while, next to him, both of you looking at the sky. You would like to say that you were always going to come back. He does not contradict you.",
      },
    ],
    next: "TobinStreets",
  },
  TobinLost: {
    ...BAZAAR,
    texts: [
      {
        art: "FROZEN_MAN",
        content:
          "You take your hand out of the gap, and you go. Nobody says anything. There are four hundred people in this market, and you have never been looked at by so many people in your life.",
      },
    ],
    next: "BazaarHub",
  },

  // ---------------------------------------------------------------- Sylas
  // Sylas is annoying, funny and selfish, and he only warms up in later parts. If you insult him or
  // tell him that you don't care about money (flag sylasCut), he takes most of the gold and you can't argue.
  StealthApproach: {
    ...BAZAAR,
    do: { flags: { sylas: "met" } },
    texts: [
      {
        art: "BAZAAR_MARKET",
        content:
          "You keep to the walls, behind the stalls, where the customers never look. It is all barrels here, and rope, and back doors, and it smells of fish and lamp oil. The gold light does not reach this far. You have gone the length of the street before you understand what is wrong with it. You have been counting the people who are leaning in doorways, and there is one more than there was.",
      },
      {
        art: "SYLAS_HIDDEN",
        voice: "?",
        ambience: ["hush", "heartbeat"],
        content:
          '"Don\'t move," somebody says, right beside your ear. "There is something enormous behind you."',
      },
      {
        art: "SYLAS_HIDDEN",
        content:
          "You don't move. You don't breathe. Your heart is going like a drum. It is a long time before you notice that the hood next to you is shaking, and that it is trying not to laugh.",
      },
      {
        show: "SylasSmirk",
        content:
          '"Your [[face]]," he says. "Oh, that was good. A month I have been in here, and nobody has jumped at anything." He wipes his eyes. "[[Sylas.]] You will have heard of me. No? Well, you are not from here, and it shows, it is mostly the walk. You have come for the shard."',
      },
    ],
    choices: [
      { text: "How do you know about the shard?", next: "SylasExplanation" },
      { text: "How long have you been in here?", next: "SylasAlonePlace" },
      {
        text: "Give me back my purse, thief",
        next: "SylasInsulted",
        do: {
          flags: { sylasCut: "thief" },
          remark: { who: "Sylas", text: "Sylas will remember that." },
        },
      },
    ],
  },
  SylasInsulted: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        sound: "coins",
        content:
          "You put your hand to your belt. The purse is there. When you look up he is holding both his hands in the air, with the fingers spread, and he looks delighted.",
      },
      {
        show: "SylasAnnoyed",
        content:
          '"[[Thief]]," he says. "You have known me for one minute. I had not even [[started]]." He puts a hand on his heart. "No, no. I am not hurt. I am going to think about it very quietly, at some point when you need me."',
      },
    ],
    choices: [
      { text: "How do you know about the shard?", next: "SylasExplanation" },
      { text: "Can you help me or not?", next: "SylasOffer" },
    ],
  },
  SylasAlonePlace: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        content:
          '"A month. It has been wonderful. Four hundred people, and not one of them interrupts." He takes an apple out of a frozen man\'s hand, bites it, makes a face, and puts it back with the bite turned inwards. "This one owes me money. He has been avoiding me by standing still."',
      },
      '"I had my hand in his coat when it happened. I felt his heart stop, just between one beat and the next. I thought, well, that is me hanged." He pats the man on the cheek. It goes on a little too long. "And then I looked around, and I thought, hanged by [[who]]?"',
    ],
    choices: [
      { text: "How do you know about the shard?", next: "SylasExplanation" },
      { text: "Can you help me?", next: "SylasOffer" },
    ],
  },
  SylasExplanation: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      '"[[Everybody]] knows about the shard. It sat under that hall for three hundred years and made the wells taste nice. I tried to steal it when I was nine. It was not even locked up. It was only very, very boring. Then the sky split, and it did the one thing that it could do. It stopped the clock."',
      {
        art: "BAZAAR_TOWER",
        voice: "Sylas",
        content:
          '"So it is not a curse, before you start. People always want it to be a curse. It is a [[hand held over a cut]]. And the thing that guards it is tied to it. Cut that, and it is only a very cross old bell. I worked that out by myself. You may say that you are impressed. I will wait."',
      },
    ],
    choices: [
      {
        text: "Then what happens to them if I take it?",
        next: "WardenInformation",
      },
      { text: "Say nothing", next: "SylasOffer" },
    ],
  },
  WardenInformation: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        note: "falling",
        content:
          '"It all starts again, and four hundred people find out that their pockets are empty. I mean to be some way away by then." He looks at the crowd, and he goes on looking. "For some of them, something was already falling."',
      },
      {
        art: "BAZAAR_CROWD",
        voice: "Sylas",
        content:
          '"I could move them, I suppose. But they are heavy, and it takes two, and nobody is paying me." He sniffs. "It is three shards that you need, you know. This is one. All three, and the hole in the sky shuts, and everybody claps. I looked into it. There is no money in it at all."',
      },
    ],
    next: "SylasOffer",
  },
  SylasOffer: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        note: "locks",
        content:
          '"Two locks on the hall. The [[Crypt Key]] is in the chapel. You can get that one. It is dark and there are stairs, and I have a bad knee, on and off. But the [[Beast Talisman]] belongs to me. I found it. I found it in somebody\'s house, in a box, under a floor."',
      },
      {
        content:
          '"And I know a way in, under the streets. It will not see us coming. It will see [[you]], eventually, but by then I will be behind you."',
        when: (g) => !g.has("beast_talisman"),
      },
      {
        content:
          'He sees the talisman at your belt, and he stops. "You went to see the dogs," he says. "By yourself. With [[that]]." He is looking at your weapon. For a moment he cannot think of anything funny. It passes. "Well, I still know a way in under the streets. It will not see us coming."',
        when: (g) => g.has("beast_talisman"),
      },
      {
        show: "SylasSmirk",
        note: "sylas",
        content:
          '"Half of whatever we find. That is the friendly price. There is no other price, I only call it that so that you feel special."',
      },
    ],
    choices: [
      {
        text: "Half, and not a coin more",
        hint: "Easier fights, half the treasure",
        next: "AcceptSylasHelp",
        do: { flags: { sylas: "ally" }, discover: ["HIDDEN_PASSAGES"] },
      },
      {
        text: "Fine. I don't care about the money",
        hint: "Easier fights",
        next: "AcceptSylasHelp",
        do: (g) => ({
          flags: { sylas: "ally", sylasCut: g.flag("sylasCut") || "money" },
          discover: ["HIDDEN_PASSAGES"],
          remark: {
            who: "Sylas:happy",
            text: "Sylas looks very pleased about something.",
          },
        }),
      },
      {
        text: "Refuse and go alone",
        hint: "Harder fights, all the treasure",
        next: "RefuseSylas",
        do: { flags: { sylas: "refused" }, discover: ["BUTCHERS_ROW"] },
      },
    ],
  },
  SylasSecondThoughts: {
    ...BAZAAR,
    texts: [
      {
        art: "SYLAS_HIDDEN",
        content:
          "You do not find him. You say his name once, to an empty doorway, and the doorway sighs with happiness.",
      },
      {
        show: "SylasSmirk",
        content:
          '"I heard howling," he says. "I said to myself, Sylas, that is the sound of somebody coming back to say sorry. The price has gone up. It is most of it now. I would write it down for you, but I would only have to charge you for the paper."',
      },
    ],
    choices: [
      {
        text: "Fine. Most of it",
        hint: "Easier fights, very little treasure",
        next: (g) =>
          g.has("beast_talisman") ? "BazaarHub" : "AcceptSylasHelp",
        do: {
          flags: { sylas: "ally", sylasCut: "late" },
          discover: ["HIDDEN_PASSAGES"],
        },
      },
      { text: "I was only passing", next: "BazaarHub" },
    ],
  },
  RefuseSylas: {
    ...BAZAAR,
    show: "Sylas",
    do: { objective: nextGoal },
    texts: [
      {
        show: "SylasAnnoyed",
        content:
          '"By yourself," says Sylas. "Lovely. Can I have your boots? Afterwards, I mean. I am not a monster." He measures them against his own foot. "There is another talisman, if you like pain. It is on a collar, and the collar is on a dog. [[Butcher\'s Row]], at the south end. That one is free. I want to watch."',
      },
      {
        art: "BAZAAR_MARKET",
        content:
          "Then there is only a wall. The bazaar feels larger than it did a minute ago. You can hear somebody whistling, two streets away, and it is not until he stops that you wish he would go on.",
      },
    ],
    next: "BazaarHub",
  },

  // ---------------------------------------------------------------- solo route: the hounds
  HoundsApproach: {
    at: "BUTCHERS_ROW",
    music: false,
    ambience: ["hush", "drone"],
    do: { meet: "row" },
    texts: (g) => [
      "Butcher's Row is a narrow street that runs downhill, with a gutter along the middle of it and iron hooks over all the doors. It is on fire, and the fire is not moving. It hangs in the doorways in long orange rags. You can walk between the flames, if you are careful. There is no sound, and no smoke. You put your hand near one of them, and it is hot.",
      "At the far end there is a kennel. Somebody has painted three names over the door, in a child's letters. BISCUIT. DUCHESS. SIR BARKS. The door has been burned open from the inside.",
      {
        show: g.encounter.monster,
        sound: "dragging",
        ambience: ["hush", "drone", "heartbeat"],
        content: MONSTERS[g.encounter.monster].introText,
      },
      {
        show: g.encounter.monster,
        content:
          g.has("beast_talisman") ?
            "There is a collar, somewhere deep in the neck, and a small brass tag on it. You wish that you had not seen the tag."
          : "There is a collar, somewhere deep in the neck. On the collar there is a talisman, and beside the talisman there is a small brass tag. You wish that you had not seen the tag.",
      },
    ],
    choices: [
      {
        text: "Fight",
        battle: (g) => ({
          monster: g.encounter.monster,
          win: "HoundsDefeated",
        }),
      },
      { text: "Back away slowly", next: "BazaarHub" },
    ],
  },
  HoundsDefeated: {
    at: "BUTCHERS_ROW",
    music: false,
    ambience: ["hush"],
    do: {
      flags: { houndsSlain: true },
      items: [["beast_talisman", 1]],
      achievement: {
        id: "hounds",
        name: "Good Dogs",
        text: "Put the Hell Hounds to rest without help.",
      },
    },
    texts: [
      (g) =>
        g.flag("sylas") === "ally" && g.flag("slimeSlain") ?
          "You kneel down in the ash and undo the collar. Something on it growls when you touch it. It is a talisman, just like the one in your pouch, and the two of them go quiet when they meet."
        : "You kneel down in the ash and undo the collar. The talisman growls when you touch it. Then it settles into your hand, and you would swear that it leans.",
      "The brass tag says SIR BARKS. IF FOUND PLEASE RETURN TO THE BAKERY. You turn it over. On the back somebody has scratched two more names, to make it fair.",
      "There are chalk lines on the kennel floor, under the ash. A circle, with a triangle inside it. They are very neat. It looks like the work of somebody who wanted to try a thing out, before doing it to anything larger.",
    ],
    choices: [
      {
        text: "Hang the tag on the kennel door",
        next: "BazaarHub",
        do: { light: 1, objective: nextGoal },
      },
      {
        text: "Take the talisman and go",
        next: "BazaarHub",
        do: { objective: nextGoal },
      },
    ],
  },
  RowRevisit: {
    at: "BUTCHERS_ROW",
    hub: true,
    music: false,
    ambience: ["hush"],
    texts: [
      "The fire is still hanging in the doorways. There is nothing else in Butcher's Row now, except cold ash, and three names over a door.",
    ],
    choices: [
      { text: "Back to the market", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },

  // ---------------------------------------------------------------- Sylas's route: the passages
  AcceptSylasHelp: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip", "drone"],
    do: { meet: "cache" },
    texts: (g) =>
      g.flag("cacheSeen") ?
        [
          {
            show: "SylasAnnoyed",
            content:
              'Sylas is sitting at the top of the steps with his chin in his hands. "It is still in there," he says. "It is still in my [[money]]."',
          },
          {
            show: g.encounter.monster,
            sound: "dragging",
            ambience: ["drip", "drone", "heartbeat"],
            content: MONSTERS[g.encounter.monster].introText,
          },
        ]
      : [
          {
            do: { flags: { cacheSeen: true } },
            show: "SylasSmirk",
            content:
              '"Partners!" says Sylas. He spits in his hand and holds it out, and takes it away again just before you get there. "You were really going to. That is disgusting." Two streets further on he lifts up a paving stone. "You first. Mind the third step. There isn\'t one."',
          },
          {
            voice: "Sylas",
            content:
              'The old drains run under the market like the roots of something. It smells of iron, and old rain. Grey light comes down through the gratings, and when you look up you can see the soles of people\'s shoes. Water is falling here. It is the first thing that you have seen move all day. "Yes, yes, water," says Sylas. "I come down here to listen to it, sometimes. For my [[knee]]."',
          },
          {
            show: "Sylas",
            content: `He stops at an iron door. "My private bank," he says. ${g.has("beast_talisman") ? '"You have your own talisman, so I only want the money out.' : '"The talisman is on the shelf at the back.'} Don\'t touch anything else. I have counted it, and I will count [[you]] on the way out." He puts his hand on the door, and it moves. He looks at that. "I shut this," he says.`,
          },
          {
            voice: "Sylas",
            ambience: ["drip", "drone", "heartbeat"],
            content:
              'The floor is wet, and it is red, and it is moving. There are a great many coins in it. "That is my [[retirement]]," says Sylas faintly.',
          },
          {
            show: g.encounter.monster,
            sound: "dragging",
            ambience: ["drip", "drone", "heartbeat"],
            content: MONSTERS[g.encounter.monster].introText,
          },
          {
            show: g.encounter.monster,
            voice: "Sylas",
            content: '"After you," says Sylas, and he pushes you to the front.',
          },
        ],
    choices: [
      {
        text: "Fight beside him",
        battle: (g) => ({
          monster: g.encounter.monster,
          win: "CacheTreasure",
          options: { ally: "Sylas" },
        }),
      },
      {
        text: "Pull him back up the stairs",
        hint: "Prepare first",
        next: "BazaarHub",
      },
    ],
  },
  CacheTreasure: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip"],
    show: "Sylas",
    do: {
      flags: { slimeSlain: true },
      items: [
        ["beast_talisman", 1],
        ["major_health", 1],
      ],
      achievement: {
        id: "partners",
        name: "Partners",
        text: "Got Sylas his retirement back.",
      },
    },
    texts: (g) => [
      {
        show: "place",
        content:
          "It is only a wet floor now. Sylas asks you to go in first, because of his knee. By the time that you come out, he has found a box of coins, and he is sitting on the bottom step, counting it, with his back to you.",
      },
      ...(g.flag("sylasCut") ?
        [
          {
            show: "SylasSmirk",
            sound: "coins",
            content:
              'There are three piles. "This one is mine," says Sylas. "This one is yours. And this big one here is for my [[feelings]]." He sweeps the two larger ones into his coat before you have sat down.',
          },
          {
            thief:
              '"You called me a thief," he says kindly. "I could not sleep if I had made a liar of you."',
            money:
              '"You said that you did not care about the money. I was very moved. I have told several people."',
            late: '"Most of it, we said. This is what [[most]] looks like. A lot of people have never seen it up close."',
          }[g.flag("sylasCut")],
        ]
      : [
          {
            show: "SylasSmirk",
            sound: "coins",
            content:
              'There are two piles. One of them is much bigger. "That one only [[looks]] bigger," says Sylas. "It is the light. And I have a larger pocket, so it would be silly not to use it. And I did most of the shouting."',
          },
        ]),
    ],
    choices: (g) =>
      g.flag("sylasCut") ?
        [
          {
            text: "Take what is left",
            hint: "+8 gold",
            next: "CacheTalk",
            do: { gold: 8 },
          },
        ]
      : [
          {
            text: "Let him have the bigger pile",
            hint: "+20 gold",
            next: "CacheTalk",
            do: { gold: 20, flags: { sylasFriend: true } },
          },
          {
            text: "Half means half",
            hint: "+35 gold",
            next: "CacheTalk",
            do: { gold: 35 },
          },
        ],
  },
  CacheTalk: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip"],
    show: "Sylas",
    do: { objective: nextGoal },
    texts: (g) => [
      g.flag("sylasCut") ?
        {
          show: "SylasSmirk",
          content:
            '"Don\'t sulk," says Sylas. "It makes you look like my sister, and she still owes me for the horse." He jingles when he stands up. He does it twice, to make sure that you heard.',
        }
      : g.flag("sylasFriend") ?
        {
          show: "SylasAnnoyed",
          content:
            '"Really?" he says. "You are not going to argue? I had a whole [[speech]]." He looks at the pile, and at you, and he is quite put out. He gives you the speech anyway. It has a rhyme in it.',
        }
      : {
          show: "SylasAnnoyed",
          content:
            '"[[Half]]," he says, in your voice, and it is a good imitation. He pushes fifteen coins across the step, one at a time, saying goodbye to each of them by name.',
        },
      {
        show: "Sylas",
        content:
          '"I could have gone out through the wall, that first night. I had one leg over it. And then I thought, all those pockets." He is throwing coins into the falling water, one after another, and you do not think that he knows he is doing it. "Here is a stupid question. Say that you got out. There is a door, and you are through it, and it is warm in there. [[Would you come back?]]"',
      },
    ],
    choices: [
      {
        text: "Yes",
        next: "CacheAnswered",
        do: { nudge: 0.04, flags: { comeBack: "Yes" } },
      },
      {
        text: "I would want to",
        next: "CacheAnswered",
        do: { flags: { comeBack: "I would want to" } },
      },
      {
        text: "No",
        next: "CacheAnswered",
        do: { nudge: -0.04, flags: { comeBack: "No" } },
      },
    ],
  },
  CacheAnswered: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip"],
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        content:
          '"Ha," says Sylas. "Wrong. The right answer is, how much?" He laughs at that for longer than it deserves, and then he stops, and he looks at the water for a while.',
      },
      (g) =>
        `"${g.has("crypt_key") ? "You have the key already. I saw it. I am trying not to look impressed," : "Go and get your key,"}" he says. "I will be at the hall. I would come with you, but I have thought about it, and I don't want to. If you die, please do it somewhere that I can find you. I have my eye on those boots."`,
    ],
    next: "BazaarHub",
  },
  PassagesRevisit: {
    at: "HIDDEN_PASSAGES",
    hub: true,
    music: false,
    ambience: ["drip", "drone"],
    texts: [
      'The water is still falling. Sylas has scratched arrows into the stone for you at every turning. Beside one of them he has written, "Not this way." Under that, "I mean it." Under that is a bill, for the chalk.',
    ],
    choices: [
      { text: "Follow the tunnel to the great hall", next: "ShardGate" },
      { text: "Climb back up to the market", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },

  // =====================================================================
  // THE CHAPEL OF HOURS
  // =====================================================================
  ChapelArrival: {
    at: "OLD_CHAPEL",
    do: { flags: { chapelSeen: true } },
    texts: [
      "The Chapel of Hours stands at the top of the market with its doors open and green light lying across the steps. You came here once a day, if you lived in Beggerit, to be told what time it was. It must have been quite a comfort.",
      {
        art: "CHAPEL_NAVE",
        content:
          "It is dark inside, and very tidy. The benches are all in their rows. There is one long window at the far end, and the light comes in through it as if it had been told to wait there.",
      },
      {
        art: "CHAPEL_NAVE",
        content:
          "It is the sort of quiet that you get at home at three in the morning, when the fridge stops humming and you notice that it had been humming. You always lie there and wait for it to start again. You are doing it now.",
      },
      {
        art: "CHAPEL_RING",
        content:
          "Behind the altar there is a round room. Four stone saints stand in a ring, one for each quarter of the day. Dawn has her eyes open wide. Noon holds a pair of scales. Dusk is sewing something closed. Midnight has a book, and he is still writing.",
      },
      {
        art: "CHAPEL_RING",
        content:
          "Behind them is a wall painting, black with candle smoke. It shows the founding of the city, three hundred years ago: a dome, a shining stone and a line of people holding hands around it. At the end of the line stands an old man. Someone has painted him with great care.",
      },
      {
        art: "CHAPEL_RING",
        content:
          "You know that nose. You know those hands. [[He has not aged a day.]]",
      },
      {
        art: "CHAPEL_RING",
        content:
          "Beneath the painting there is a round door with no handle. Words are cut into it, and the letters fill with light as you come near.",
      },
    ],
    next: "ChapelDoor",
  },
  ChapelDoor: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    texts: [
      '[["Four keep the hours, and each keeps one thing more. Dawn opens the eye. Noon weighs the heart. Dusk closes the wound. Midnight remembers the name."]]',
      {
        when: (g) => !g.flag("hoursMissed"),
        content:
          '"You may be wrong," says the door. It has the voice of a very old librarian. "People often are. But it costs a great deal to be wrong here, and nobody has ever been wrong [[four times]]."',
      },
      '"Three came to our steps on the same night. Tell me who should answer them. First came a [[thief]], with bread under his coat and hungry children at home. He asked: was I wrong? Which of us must answer?"',
    ],
    choices: [
      {
        text: "Dawn",
        next: doorAnswer("HoursWrong1"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      { text: "Noon", next: "Hours2" },
      {
        text: "Dusk",
        next: doorAnswer("HoursWrong1"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      {
        text: "Midnight",
        next: doorAnswer("HoursWrong1"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
    ],
  },
  DoorKills: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["heartbeat"],
    do: (g) => {
      const paid = g.die();
      g.setFlags({ doorCost: paid.health + paid.lasting });
    },
    texts: (g) => [
      {
        sound: "defeat",
        content:
          "The cold goes in, and this time it does not come out again. You sit down on the floor in front of the door. You had not decided to. You can see all four of the saints from here, and then three, and then one.",
      },
      {
        ambience: ["hush"],
        do: (g) => ({ heal: Math.round(g.stats.maxHealth * 0.4) }),
        content:
          "The amulet drags you back. You are lying on the chapel steps, and your teeth are knocking together. There is not much of you left. Behind you the door is waiting, and it will ask you everything again from the beginning.",
      },
      ...(g.flag("doorCost") ?
        [
          `It takes you longer to get up this time. [[You lose ${g.flag("doorCost")} maximum health.]]${g.falls.scars ? " Most of that will close again if you sleep." : ""}`,
        ]
      : []),
    ],
    next: "DoorAgain",
  },
  DoorAgain: {
    at: "OLD_CHAPEL",
    hub: true,
    music: false,
    ambience: ["hush"],
    texts: [
      "The green light lies across the steps. You could go back in. You could also get warm first.",
    ],
    choices: [
      {
        text: "Go back to the door",
        hint: (g) =>
          g.stats.health <= g.stats.maxHealth / 2 ?
            "You are badly hurt"
          : undefined,
        next: "ChapelDoor",
      },
      { text: "Return to the market", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },
  HoursWrong1: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    texts: [
      '"No," says the door sadly, and something cold goes through your chest like a draught through a keyhole. "He did not ask to be seen, or healed, or remembered. He asked whether he was [[wrong]]. Think of what each one holds."',
    ],
    next: "ChapelDoor",
  },
  Hours2: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    texts: [
      'The scales in Noon\'s hand tip, very slightly, and come level again. "Yes. Only the one who weighs can say."',
      '"Next came a [[mother]], whose son went into the river and was never found. She did not ask for him back. She asked: when I am gone too, who will know that he was here? Which of us must answer?"',
    ],
    choices: [
      {
        text: "Dawn",
        next: doorAnswer("HoursWrong2"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      {
        text: "Noon",
        next: doorAnswer("HoursWrong2"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      {
        text: "Dusk",
        next: doorAnswer("HoursWrong2"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      { text: "Midnight", next: "Hours3" },
    ],
  },
  HoursWrong2: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    texts: [
      '"No," says the door, and the cold goes through you again. "She knows that wound will not close. She asks only that somebody keeps his [[name]]."',
    ],
    next: "Hours2",
  },
  Hours3: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    texts: [
      "The pen in Midnight's hand scratches once across the stone page. You cannot see what he writes. You think you could guess.",
      '"Last came a [[stranger]], from very far away. The stranger wore a face that belonged to somebody else, and did not know it. They asked us nothing at all. They should have. Which of us must answer the question they did not ask?"',
      "It is very quiet. All four of the saints appear to be looking at you.",
    ],
    choices: [
      { text: "Dawn", next: "HoursSolved" },
      {
        text: "Noon",
        next: doorAnswer("HoursWrong3"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      {
        text: "Dusk",
        next: doorAnswer("HoursWrong3"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
      {
        text: "Midnight",
        next: doorAnswer("HoursWrong3"),
        do: { harm: 0.25, flags: { hoursMissed: true } },
      },
    ],
  },
  HoursWrong3: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    texts: [
      '"Not yet," says the door, and it sounds almost kind, although the cold is just the same. "The stranger does not need judging, or mending, or remembering. The stranger needs to [[see]]."',
    ],
    next: "Hours3",
  },
  HoursSolved: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    do: { flags: { hoursSolved: true }, xp: 30 },
    texts: (g) => [
      {
        note: "thread",
        content:
          "Dawn's stone eyes shine, and for the length of one breath you see yourself from the outside. A borrowed face. A green light in the chest, like a hook. And a [[thread]] running from the hook, up through the roof and away, towards something that is holding the other end.",
      },
      "Then it is gone, and the door is rolling aside.",
      ...(g.flag("hoursMissed") ?
        []
      : [
          '"You did not guess once," says the old voice. "It has been a long time since anybody listened. Take what was left here for the one who would." On the sill lies a dark pendant on a chain. [[It blurs a little when you look at it.]]',
        ]),
    ],
    next: (g) => (g.flag("hoursMissed") ? "ChapelCrypt" : "HoursReward"),
  },
  HoursReward: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_RING",
    music: false,
    ambience: ["hush"],
    do: {
      items: [["shadow_pendant", 1]],
      achievement: {
        id: "hours",
        name: "A Good Listener",
        text: "Answered all three questions without a mistake.",
      },
    },
    texts: [
      "You hang the pendant around your neck. In the polished stone of the doorway your reflection arrives half a second late. Useful, if somebody is trying to hit it. You can put it on from your equipment before the next fight.",
    ],
    next: "ChapelCrypt",
  },
  ChapelCrypt: {
    at: "OLD_CHAPEL",
    hub: true,
    art: "CHAPEL_NAVE",
    music: false,
    ambience: ["drip", "drone"],
    texts: [
      "Beyond the door, steps lead down to the crypt. It is a low room with a curved ceiling, and the walls are cut into shelves for the dead, right up to the top. The air is warm, and it smells of wax and pennies. The Crypt Key hangs above the altar on a silver nail. It is brighter down here than it should be. Somebody has lit all the candles.",
      {
        show: "Blood Beast",
        sound: "dragging",
        ambience: ["drip", "drone", "heartbeat"],
        content:
          "Then the candles get up. They are standing on skulls, and the skulls are standing on its back, and there is blood coming down between them, over its head, and off its chin, and across the floor to your boots. It has the key behind it. It does not seem to want to move.",
      },
    ],
    choices: [
      {
        text: "Fight",
        battle: { monster: "Blood Beast", win: "BloodBeastDefeated" },
      },
      { text: "Not yet. Go back and prepare", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },
  BloodBeastDefeated: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_NAVE",
    music: false,
    ambience: ["hush"],
    do: {
      items: [
        ["crypt_key", 1],
        ["major_health", 1],
      ],
      achievement: {
        id: "chapel",
        name: "Last Rites",
        text: "Put out all the candles in the Chapel of Hours.",
      },
    },
    texts: [
      "It is quiet in the crypt. The smoke from all the candles has gathered under the ceiling, and it is turning there, slowly. The stain on the floor is only a stain. You take the key down from its nail, and it is so cold that it burns.",
      "On the altar there is a register. Weddings, births, deaths, three hundred years of them in a hundred different hands. The last page lists the people who came down here on the final morning. Somebody wrote it quickly, and got to forty-one.",
      {
        note: "list",
        content:
          "Next to it is a second list, much shorter, in handwriting that you know by now. It is neat and very small. It is headed [[AVATARS]]. There are nine names, and nine crosses. Under them is a tenth line. It is still blank.",
      },
    ],
    choices: [
      {
        text: "Read the forty-one names aloud",
        next: "ChapelNames",
        do: { light: 1, flags: { avatars: true } },
      },
      {
        text: "Tear out the list of avatars",
        next: "ChapelList",
        do: { flags: { avatars: true, hasList: true } },
      },
    ],
  },
  ChapelNames: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_NAVE",
    music: false,
    ambience: ["hush"],
    do: { heal: 25 },
    texts: [
      "It takes a while. You get some of them wrong, probably. When you say the last one, all the candles in the chapel lean towards you, just slightly, as if someone has let out a breath. The ache in your arms is not as bad as it was.",
    ],
    next: "ChapelLeave",
  },
  ChapelList: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_NAVE",
    music: false,
    ambience: ["hush"],
    texts: [
      "You fold the page small and put it in your boot. One day soon you are going to hold it up in front of a certain old man and watch what his face does. The mark in your palm gives a slow, interested throb.",
    ],
    next: "ChapelLeave",
  },
  ChapelLeave: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_NAVE",
    music: false,
    ambience: ["hush"],
    hub: true,
    do: { objective: nextGoal },
    texts: [
      "You come up out of the crypt into the green light. The saints have gone back to their work. On the wall, the old man is smiling at a point just behind you.",
    ],
    choices: [
      { text: "Return to the market", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },
  ChapelRevisit: {
    at: "OLD_CHAPEL",
    art: "CHAPEL_NAVE",
    music: false,
    ambience: ["hush"],
    hub: true,
    texts: [
      "The chapel is peaceful. Midnight is still writing. If you stand close, you can hear the pen.",
    ],
    choices: [
      { text: "Return to the market", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },

  // =====================================================================
  // THE SHARD CHAMBER
  // =====================================================================
  // The way to the hall is longer than it looks, and past the crowd things can move.
  // flag hallAt remembers how far you have come, so that a fight on the way carries on from there.
  HallWalk: {
    at: "BAZAAR_STREETS",
    place: hallStreet,
    music: false,
    ambience: ["hush"],
    do: { flags: { hallAt: "near" } },
    texts: (g) =>
      g.flag("gateSeen") ?
        [
          {
            ambience: ["wind", "drone"],
            content:
              "You leave the crowd behind you again, one person at a time, until there is nobody. The wind starts where the people stop.",
          },
        ]
      : [
          {
            art: "BAZAAR_TOWER",
            content:
              "From the middle of the market the great hall looked close. It is only that it is so big. You walk towards it for a long time, and it does not get any nearer.",
          },
          {
            art: "BAZAAR_LANTERNS",
            content:
              "The crowd gets thinner. There is somebody every few steps, and then there is somebody on every corner. The last one is a boy with a hoop. He is standing on one foot, with his back to you, looking at the market as if he wished that he had stayed in it.",
          },
          {
            ambience: ["wind", "drone"],
            content:
              "After that there is nobody. The lamps are out in these streets. A shutter swings, and stops, and swings again, and dust runs along the gutter. It takes you a moment to understand what is wrong. [[Things can move here.]]",
          },
        ],
    next: (g) =>
      onTheWay(g, "hall", "SHARD_CHAMBER", g.flag("gateSeen") ? 0.35 : 1) ?
        "RoadEncounter"
      : "HallFar",
  },
  HallFar: {
    at: "BAZAAR_STREETS",
    place: hallStreet,
    music: false,
    ambience: ["wind", "drone"],
    do: { flags: { hallAt: "far" } },
    texts: (g) => [
      g.flag("gateSeen") ?
        "The street climbs. You know where the loose stones are now. You keep to the middle, away from the doors."
      : "The street climbs, and there are weeds between the stones. It smells of cold iron and old rain. The hall is above you now, and it takes up most of the sky. You can feel it humming through the soles of your boots.",
    ],
    next: (g) =>
      onTheWay(g, "hall", "SHARD_CHAMBER", 0.4) ? "RoadEncounter" : "ShardGate",
  },
  ShardGate: {
    at: "SHARD_CHAMBER",
    hub: true,
    show: "place",
    do: { flags: { gateSeen: true, hallAt: null }, discover: ["BUTCHERS_ROW"] },
    texts: (g) =>
      both(g) ?
        [
          "The great hall stands by itself at the east end of the market. The doors are twice the height of a house. The Crypt Key turns in the left lock with a sound like a sigh. You press the Beast Talisman into the right one, and somewhere inside a very large animal seems to roll over and go back to sleep.",
          ...(g.flag("tobin") && g.flag("tobin") !== "saved" ?
            [
              {
                art: "TOBIN_LOOKING",
                sound: "timber",
                content:
                  "You think about a red scarf, and an oak beam, and how little air there was between them.",
              },
            ]
          : []),
          "The seam between the doors begins to shine.",
        ]
      : [
          "The great hall stands by itself at the east end of the market, at the top of a flight of white steps. There are four hundred people in this market, and not one of them is standing on the steps. The air is cold here, and it hums.",
          "The doors are twice the height of a house. There are two locks in them. One is shaped like a key, with four small saints carved around it. The other is a round hollow lined with tooth marks.",
          g.has("crypt_key") || g.has("beast_talisman") ?
            "One of them you can open now. The other stays shut, and the doors do not so much as tremble."
          : "You push. You kick. You say please. The amulet pulls so hard that the chain bites into your neck, but the doors do not move. The saints must mean the [[chapel]]. As for the teeth, something has been howling at the south end of the market, down on [[Butcher's Row]].",
        ],
    choices: [
      {
        text: "Go in",
        next: (g) =>
          g.flag("sylas") === "ally" ? "ApproachShardChamber"
          : g.flag("sylas") === "refused" ? "WardenConfrontation"
          : "SylasLastOffer",
        when: both,
      },
      { text: "Rest first. Back to the market", next: "BazaarHub", when: both },
      {
        text: "Return to the market",
        next: "BazaarHub",
        when: (g) => !both(g),
        do: { objective: nextGoal },
      },
      { text: "Open the map", action: "map" },
    ],
  },
  SylasLastOffer: {
    at: "SHARD_CHAMBER",
    show: "Sylas",
    music: false,
    ambience: ["hush", "drone"],
    texts: [
      {
        art: "SYLAS_HIDDEN",
        voice: "?",
        content:
          '"Both locks," says a voice, from somewhere above your head. "By [[yourself]]. I had a bet on you. I had it with myself, so I have lost, and I have also won."',
      },
      {
        show: "SylasSmirk",
        content:
          '"[[Sylas]]," he says, letting himself down from the stone over the door. He has a blue scarf and a smirk. "I have been watching you since the arch. You talk to yourself, did you know? I have been trying to kill that thing for a month, and it takes two. I will take half of whatever it is sitting on. You can take the half that it hits."',
      },
    ],
    choices: [
      {
        text: "Half, then. Come on",
        hint: "Easier fight, half the treasure",
        next: "ApproachShardChamber",
        do: { flags: { sylas: "ally" } },
      },
      {
        text: "Half. But first, help me carry somebody",
        next: "BazaarHub",
        when: (g) => g.flag("tobin") && canSaveTobin(g),
        do: { flags: { sylas: "ally" } },
      },
      {
        text: "I work alone",
        hint: "Harder fight, all the treasure",
        next: "WardenConfrontation",
        do: { flags: { sylas: "refused" } },
      },
    ],
  },
  ApproachShardChamber: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Sylas",
    texts: [
      {
        show: "place",
        content:
          "Behind the doors there is a long passage of black stone, worn smooth down the middle by a great many feet. It is very cold. There is a light at the far end that gets brighter and dimmer, brighter and dimmer, like something asleep.",
      },
      {
        show: "place",
        content:
          "You put your hand on the wall. When you were small and could not sleep, your mother told you to walk through the house in your head, and turn the lights off one at a time. The hall. The stairs. The bathroom. You do it now, in the dark, with your eyes open. You get as far as the kitchen, and you leave that one on. [[I'll need it to see by,]] you think, [[when I get back.]]",
      },
      {
        show: "SylasAnnoyed",
        content:
          'Sylas is waiting under the last archway, eating somebody\'s lunch. "You took your time," he says. "I have two plans. They are both brilliant, and in one of them you do all the work."',
      },
      {
        show: "SylasSmirk",
        content:
          '"One. I make a noise at the back, and it goes to look, and you hit it from behind as hard as you can. It will start the fight hurt. Then you are by yourself, because I will be running. I run beautifully. You should watch, if you have a moment."',
      },
      '"Two. We do it together, like idiots. I stay in the dark and cut it when I can. That one is longer." He wraps up the rest of the lunch and puts it away carefully. "It is also the one where [[I]] might get hurt. I want you to understand how serious that is."',
    ],
    choices: [
      {
        text: "Trust Sylas's plan",
        hint: "The Warden starts wounded and exposed",
        next: "SylasDistraction",
      },
      {
        text: "Face the Warden together",
        hint: "Sylas fights beside you",
        next: "WardenConfrontationDuo",
      },
    ],
  },
  SylasDistraction: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    texts: [
      {
        show: "place",
        content:
          "You go in on your hands and knees. It is not a hall. The floor has gone, a long time ago, and there is only rock, and mist, and two pillars wound with chains, going up into a light that has no window. You find a wet stone that is big enough, and you get down behind it.",
      },
      "You count to thirty in the dark. At twenty-eight, on the far side of the hall, somebody begins to sing. It is a dirty song about a bishop. He has a good voice. It does not shake until the third verse.",
      {
        show: "Shard Warden",
        content:
          "Something that you had taken for part of the wall lifts up its head. It is a bell, and there is a light in it. It turns towards the singing, and all of its arms turn with it. Its back is to you. There is a crack in the bell, and you will never get a better chance than this.",
      },
    ],
    choices: [
      {
        text: "Strike from behind",
        battle: {
          monster: "Shard Warden",
          win: "DefeatWarden",
          options: { startHealth: 0.75, exposed: true },
        },
      },
    ],
  },
  WardenConfrontationDuo: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Sylas",
    texts: [
      '"Together," says Sylas. "Really? I only said that one so that the first one would sound good." He looks at you for rather a long time. Then he takes out two knives. "If I die, I am telling everybody that it was your fault," he says, and he is gone.',
      {
        show: "Shard Warden",
        sound: "bell",
        content:
          "There is no floor in there, only rock and mist, and two pillars with chains around them. There is somebody on one of the chains, high up. Sylas does not look. In front of the light, something very tall lifts up its head, and its head is a bell.",
      },
      {
        show: "Shard Warden",
        content: () =>
          `"${wardenSays("greet")}" it says. It is not looking at Sylas. It is only looking at you.`,
      },
    ],
    choices: [
      {
        text: "Fight",
        battle: {
          monster: "Shard Warden",
          win: "DefeatWarden",
          options: { ally: "Sylas" },
        },
      },
    ],
  },
  WardenConfrontation: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    texts: [
      "Behind the doors there is a long passage of black stone, worn smooth down the middle by a great many feet. It is very cold. There is a light at the far end that gets brighter and dimmer, brighter and dimmer, like something asleep. You go in alone, and the doors close behind you without a sound.",
      {
        show: "place",
        content:
          "You put your hand on the wall. When you were small and could not sleep, your mother told you to walk through the house in your head, and turn the lights off one at a time. The hall. The stairs. The bathroom. You do it now, in the dark, with your eyes open. You get as far as the kitchen, and you leave that one on. [[I'll need it to see by,]] you think, [[when I get back.]]",
      },
      "It is not a hall. The floor has gone, a long time ago, and there is only rock, and mist, and two pillars going up into a light that has no window. There are chains wound around both of them. At the foot of the pillars a splinter of light hangs in the air and turns, and your heart slows down to match it.",
      "Somebody is hanging from the long chain between the pillars, very high up. He has been there for some time. He is turning too. There is something round and bright on his neck, and it catches the light each time that he comes around. [[You put your hand up to your own.]]",
      {
        show: "Shard Warden",
        sound: "bell",
        content:
          'What you had taken for a third pillar turns around. It has a cracked bell where its head should be, and a great many thin arms, and it goes very still when it sees you. [["I have broken this face before,"]] it says.',
      },
      {
        show: "Shard Warden",
        content: () =>
          `It comes forward until it is between you and the shard. It is shaking. It takes you a moment to understand that it is not afraid. It is [[angry]].\n\n"${wardenSays("greet")}"`,
      },
    ],
    choices: [
      {
        text: "Fight",
        battle: {
          monster: "Shard Warden",
          win: "DefeatWarden",
          options: { goldBonus: 1.6 },
        },
      },
      { text: "Protected from whom?", next: "WardenQuestion" },
    ],
  },
  WardenQuestion: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Shard Warden",
    do: { flags: { askedWarden: true } },
    texts: [
      "The light in the bell goes out for a moment. You have the feeling that you have said something very rude.",
      () =>
        `"From [[whom]]?" it says. All of its hands have closed.\n\n"${wardenSays("fromWhom")}"`,
    ],
    choices: [
      {
        text: "Fight",
        battle: {
          monster: "Shard Warden",
          win: "DefeatWarden",
          options: { goldBonus: 1.6 },
        },
      },
    ],
  },
  DefeatWarden: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Shard Warden",
    do: () => ({
      flags: { wardenSlain: true, wardenWord: wardenSays("last") },
      achievement: {
        id: "warden",
        name: "Unbound",
        text: "Defeated the Shard Warden.",
      },
    }),
    texts: [
      {
        sound: "bell",
        content:
          "The Warden goes down on one knee, and then on both. The arms come down one by one, like people sitting down after a long day. It is still trying to stay in front of the shard. It leans on it, so that you will have to move it out of the way.",
      },
      (g) =>
        `The light in the bell is very small now. It is looking at the mark in your palm.\n\n"${g.flag("wardenWord")}" it says, and it goes out.`,
      "It is quiet. You have done what you came here to do. Behind it, the shard is still turning.",
    ],
    next: "TheShard",
  },
  TheShard: {
    at: "SHARD_CHAMBER",
    show: "place",
    music: false,
    ambience: ["hush"],
    do: { objective: "Take the shard" },
    texts: (g) => [
      {
        art: "SHARD",
        content:
          "The shard turns slowly in the air. It is singing, too low to hear. You feel it in your teeth.",
      },
      g.flag("tobin") && g.flag("tobin") !== "saved" ?
        {
          art: "TOBIN_LOOKING",
          sound: "timber",
          content: `It shows you the street outside the bakery. There is a red scarf, and an oak beam, and between them there is not room for a hand any more. When you take this, the clock will finish striking, and the beam will finish falling. You did know that. ${g.flag("tobin") === "heavy" ? "You knew it when you could not lift him." : "You knew it when you walked away."}`,
        }
      : {
          art: "BAZAAR_CROWD",
          content:
            "It shows you the market, from very high up. All of them are there, with their baskets and their dogs, four hundred people in the middle of a step. When you take this, they will put their feet down.",
        },
    ],
    choices: (g) => [
      {
        text: "Take the shard",
        next: "ObtainFirstShard",
        do: { flags: { tobinDead: g.flag("tobin") !== "saved" } },
      },
      ...(g.flag("tobin") && g.flag("tobin") !== "saved" ?
        [{ text: "Go back for him", next: "TooLate" }]
      : []),
    ],
  },
  TooLate: {
    at: "SHARD_CHAMBER",
    show: "place",
    music: false,
    ambience: ["hush", "heartbeat"],
    do: { flags: { tobinDead: true } },
    texts: [
      "You go back to the doors. You push them, and you pull them, and you shout. You find the marks of other hands on the inside, all at about the height of your own.",
      {
        art: "SHARD",
        content:
          "When you turn around, the light is closer than it was. It is just in front of you. You do not reach for it. You are quite sure, afterwards, that you did not reach for it.",
      },
    ],
    next: "ObtainFirstShard",
  },
  ObtainFirstShard: {
    at: "SHARD_CHAMBER",
    do: { items: [["arcane_shard", 1]], sound: "rift", xp: 40 },
    texts: (g) => [
      "You close your hand around it. It is warm, and heavier than it should be, and for one instant you are [[everywhere]].",
      {
        art: "VOID",
        ambience: ["drone"],
        note: "vision",
        content:
          "You see a forest that whispers. A mage with glowing eyes, holding out her hand to you. A fortress in the sky, and something sitting on its throne. Two more lights, very far apart, and both of them are turning. Then you are only standing in a cave, holding a stone.",
      },
      {
        art: "BAZAAR_TOWER",
        sound: "bell",
        ambience: [],
        content:
          "Then, high above the market, the hammer falls the last hand's width, and the bell of Beggerit [[rings]].",
      },
      {
        art: "BAZAAR_CROWD",
        ambience: ["wind"],
        content:
          "The noise comes in like the sea. Dogs, and wheels, and Petra laughing, and four hundred people breathing in at once.",
      },
      g.flag("tobinDead") ?
        {
          art: "BAZAAR_CROWD",
          sound: "thud",
          content:
            "And one long wooden crash. And then, in that part of the street, a different sort of silence.",
        }
      : {
          art: "BAZAAR_LANTERNS",
          sound: "thud",
          content:
            "And one long wooden crash, over by the bakery. You wait for somebody to scream. Nobody does. There was nobody under it.",
        },
      ...(g.flag("childSeen") ?
        [
          {
            art: "BAZAAR_CHILD",
            voice: "?",
            content:
              'And somewhere in the middle of it, quite clearly, a little girl. "Ready or not," she says. "[[Here I come.]]"',
          },
        ]
      : []),
    ],
    next: (g) => (g.flag("sylas") === "ally" ? "SylasShare" : "SylasAlone"),
  },
  SylasShare: {
    at: "SHARD_CHAMBER",
    show: "Sylas",
    texts: (g) => [
      {
        show: "SylasSmirk",
        content:
          'Somebody is clapping, slowly. Sylas comes out from behind a pillar with blood on his sleeve and dust in his hair, and he is limping on the wrong leg. "We did it!" he says. "I say [[we]]. I am being generous. Did you see me? You should have seen me."',
      },
      g.flag("sylasCut") ?
        '"Now. Our arrangement," he says. He has already done the sum. He has done it on the wall, in chalk, and it takes up most of the wall.'
      : '"Now. Our arrangement," he says, and he holds out his hand, and wiggles the fingers.',
    ],
    choices: [
      {
        text: "Pay him his share",
        hint: "-30 gold",
        when: (g) => !g.flag("sylasCut"),
        next: "EndSequenceOne",
        do: { gold: -30, light: 1, flags: { sylasEnd: "friend" } },
      },
      {
        text: "Pay him what he says you owe",
        hint: "-45 gold",
        when: (g) => g.flag("sylasCut"),
        next: "EndSequenceOne",
        do: { gold: -45, light: 1, flags: { sylasEnd: "friend" } },
      },
      {
        text: "Refuse to share",
        next: "EndSequenceOneBad",
        do: { shadow: 1, flags: { sylasEnd: "enemy" } },
      },
    ],
  },
  EndSequenceOne: {
    at: "SHARD_CHAMBER",
    show: "Sylas",
    texts: [
      'He counts it. Then he counts it again, slower, looking at you the whole time. Then he bites one. "I am not saying that I don\'t trust you," says Sylas. "I am saying it with my teeth."',
      '"You paid. Nobody ever [[pays]]. I don\'t know what to do with my face." He puts the money away in four different places. "All right. This one is free, and I will deny it. Go to the forest in the east. There is a mage called [[Aria]]. She does not like me, so she must have good judgement. And there are whispers in there. They will use your own voice. Don\'t answer them. You are not that interesting to talk to."',
      '"If you need a door opened, say my name in a dark corner," he says. "I won\'t come. But I would like to think of you standing there."',
    ],
    next: "ReturnToShop",
  },
  EndSequenceOneBad: {
    at: "SHARD_CHAMBER",
    show: "Sylas",
    texts: [
      {
        show: "SylasAnnoyed",
        content:
          '"No?" says Sylas. He waits for you to say that you are joking. It is strange to see him wait for somebody else\'s joke. "[[No.]] I see. That is what I would have done. I just would have done it with more style."',
      },
      '"I cheat people, you know. I am very good at it. I had not got around to cheating you yet." He pulls the hood down over his eyes. "Keep it. It is a long way to the forest, and it is [[dark]], and I know every inch of it."',
      {
        art: "BAZAAR_MARKET",
        content:
          'He is gone. A moment later you check your pouch. The gold is all there. There is a note tucked in beside it that was not there before. It says, "I could have." Under that, it says, "Boots."',
      },
    ],
    next: "ReturnToShop",
  },
  SylasAlone: {
    at: "SHARD_CHAMBER",
    show: "Sylas",
    do: { flags: { sylasEnd: "respect" } },
    texts: [
      {
        show: "SylasSmirk",
        content:
          'Somebody is clapping, slowly. Sylas is sitting high up in the rock with his legs hanging down. He has brought something to eat. "I would have helped," he says. "But I was so [[comfortable]]."',
      },
      '"I had already picked out what I was going to do with your boots. I am quite upset." He looks at the bell on the floor, and then at the one who is hanging from the chain, and then he is very busy with his sandwich. "The others never got this far. I always had to go and find another chair."',
      '"Go to the forest in the east," he says. "Find [[Aria]]. And there are whispers in there. Don\'t answer them, even when they sound like you. That was free. I feel ill."',
    ],
    next: "ReturnToShop",
  },

  // =====================================================================
  // EPILOGUE
  // =====================================================================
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
          {
            art: "ELIZA_GRIEF",
            content:
              "They have already heard. Eliza is sitting at the table with a red scarf in front of her. She does not look up when you come in.",
          },
          g.flag("tobin") === "robbed" ?
            '"They said that his purse was gone," she says. "Somebody took it before. While he was just standing there." She looks up then, and you see her see it, there on your belt, with her own stitching along the seam.'
          : g.flag("promise") ?
            '"You promised," she says. She does not say it in an angry way. You think that it would be easier if she had.'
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
          {
            show: "place",
            content:
              "You stop at the corner for a minute, before they can see you. Nobody will have noticed yet that you are gone. It is only one night. There will be the email, and the washing, and a letter from the bank. [[Two more,]] you think. [[Then the washing.]] You have never looked forward to it so much.",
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
            show: "RagnorSmirk",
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
      'You stay for supper. There is soup, and the famous bread, which is a month old and has to be sawn. Tobin recites something that he has composed for the occasion. He rhymes "shard" with "cart". Nobody has the heart to stop him, and for about an hour you forget to be afraid.',
      "Afterwards you dry the plates, because you can't sit still while somebody else does it. You were brought up that way. You put them in the wrong cupboard. At home they go on the left, over the kettle. Eliza moves them without a word, and then she lights the lamp in the window, and you have to look at something else for a while.",
    ],
    next: "ImdallReturns",
  },
  ImdallReturns: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: (g) => [
      {
        show: "place",
        content:
          "The amulet calls you to the square at dusk. The fires are out, and the smoke is lying in the streets like fog. Somebody has set candles along the edge of the melted fountain, and there are people sitting around it, wrapped in blankets, not saying very much. He is waiting on the far side, by himself. The ash all around him is perfectly smooth.",
      },
      '"Oh, [[well done]]," says V\'ial Imdall, and he claps his hands together like a man whose horse has come in. "The first shard! And so quickly. Do you know, I had quite resigned myself to... but here you are. Here you are."',
      '"One," he says, and he holds up one finger. "Two more, and that dreadful hole will shut. And then..." He looks at the finger for a while, as if he were waiting for it to go on. He puts it away. "The next one is in the forest, to the east," he says. "You are [[good]] at this."',
      '"Did you do your part?" you say.\n\n"My...? Oh! Yes. Yes, that went very nicely, thank you for asking." You wait for the rest of it, but that seems to be all.',
      "He holds out his hand for it. He does it so naturally, so kindly, that your arm has begun to move before you have told it to.",
      g.flag("ninth") || g.flag("hasList") ?
        "You think of a grey cloak at the bottom of a hole, and nine neat crosses in a row. [[Asked too many questions.]]"
      : g.flag("erasmus") ?
        "You think of a man by a window, with his finger on the page. [[He is always very polite. He is also a liar.]]"
      : "You think of the bell, and the way that it looked at you. You wonder what you did to it.",
    ],
    choices: (g) => [
      {
        text: '"The Warden said that I was evil."',
        next: "ImdallConfront",
        do: { flags: { imdall: "confronted" } },
      },
      {
        text: '"I\'d rather carry it myself."',
        next: "ImdallDeflect",
        do: { flags: { imdall: "careful" } },
      },
      {
        text: "Give him the shard",
        next: "ImdallGive",
        do: { flags: { imdall: "trusted" } },
      },
    ],
  },
  ImdallConfront: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: (g) => [
      '"Did it?" he says, and his face falls. "Oh, how horrible for you. You mustn\'t mind it. They go strange, left alone with a thing like that for so long. They think that everybody is a thief." He takes your hand and pats it. "You have started four hundred hearts today. Does that sound evil to you?"',
      g.flag("hasList") ?
        'You take the page out of your boot, unfold it, and hold it up. For the first time since you met him, V\'ial Imdall has nothing prepared. It lasts for perhaps a second. "I write down the names," he says softly, "because nobody else would. I hope that you will never have to understand that."'
      : '"I have lost a great many friends to those shards. I will not pretend otherwise. I carry it as well as I can." His eyes are wet. They are really very good.',
      '"Keep it, if that makes you easier. Bring me all three together. I can wait." He leans on his staff, and for a moment there is no old man there at all, only something patient wearing a hat. "I am [[extremely]] good at waiting."',
    ],
    next: "EndSequence",
  },
  ImdallDeflect: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      '"Of course, of course!" He takes his hand back at once. "Very wise. It has chosen you, after all." He beams at you. You beam at him. It is one of the most frightening conversations of your life.',
      '"East, then," he says. "Through the forest. You will meet a young mage there. Pay her no mind, she is quite [[confused]]." He pats your cheek with two dry fingers. "Do take care of that face. They are so difficult to come by."',
    ],
    next: "EndSequence",
  },
  ImdallGive: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      "You put it into his hand. For a heartbeat the light of the shard shines up through his fingers, and it shows you the bones. There are too many of them.",
      'Then he yelps and drops it, and it hits the ash and rolls to a stop against your boot. His palm is smoking. "Ah," says Imdall, after a while. He is still smiling. "It seems that it will only be carried by [[you]]. How very vexing. I mean, how very fitting."',
      '"Then you must bring them all to me together, when it is done. East, now. Through the forest. Quickly." He tucks the burned hand up into his sleeve, where he perhaps thinks that you will not see it healing.',
    ],
    next: "EndSequence",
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
        "You leave Beggerit by the East Gate as the lamps come on. They come on one at a time, a little way apart, and you do not see who is lighting them. Behind you there are voices, and hammering, and somebody singing a dirty song about a bishop. In front of you, the road goes in under the trees."
      : "You leave Beggerit by the East Gate as the lamps come on. Behind you there are voices, and hammering, and somebody singing a filthy song about a bishop. In front of you, the road goes in under the trees.",
      {
        show: "place",
        content:
          "It is a bit more than twenty minutes on foot, this time. You turn up your collar, out of habit, although it is not raining. [[Kitchen,]] you think. [[Light off. Shoes off. Bed.]] You say it over to yourself in time with your steps, like a shopping list. And then forty pages, in bed, with the lamp on. You have started to wonder about the doctor.",
      },
      "The shard is warm against your ribs. One. Two more to go. And at the other end of a thread that you cannot feel, somebody is reeling in, very slowly, and humming.",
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
          `Time played: ${minutes} minutes.   Level reached: ${g.stats.level}.`,
          `Battles: ${g.tally.fights}.   Perfect answers: ${g.tally.perfect}.   Defeats: ${g.tally.defeats}.`,
          [
            g.flag("tobinDead") ?
              "Tobin did not come home."
            : "Tobin came home.",
            {
              friend: "Sylas says that you are his best customer.",
              enemy: "Sylas will be waiting for you in the forest.",
              respect: "Sylas still wants your boots.",
            }[g.flag("sylasEnd")] || "",
            {
              confronted: "Imdall says not to mind what the Warden said.",
              careful: "You are carrying the shard yourself.",
              trusted: "Imdall is very proud of you.",
            }[g.flag("imdall")] || "",
          ]
            .filter(Boolean)
            .join(" "),
          lean > 1 ? "The Soulbrand is leaning towards the [[light]]."
          : lean < -1 ? "The Soulbrand is leaning towards the [[shadow]]."
          : "The Soulbrand has not made up its mind about you.",
          "To be continued in Part 2: The Forest of Forgotten Whispers.",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ];
    },
    choices: [{ text: "Return to the main menu", action: "menu" }],
  },
};
