/** The bookshop: your last evening, and the fall. */
import { VISUAL_ASSETS } from "../../../systems/VisualAssets.js";
import { SHOP } from "./shared.js";

export const BOOKSHOP_SCENES = {
  // Your last evening at home. What the player should know by the end of it:
  //   who you are    somebody ordinary on the way home, who left the kitchen light on
  //   why you go in  the last bus is gone and it is raining
  //   what you do    the lost property office at the bus station
  //   (Now and then, later on, you think about home again. Ordinary things. Each of them comes once, or twice at the most,
  //   and it has to be exact, because later in the story he starts to mix them up. The list: claude/ideas-to-check.md, part 2)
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
          "You work in the lost property office at the bus station. You write a label for everything that people leave behind, and you keep it for three months, and almost nobody ever comes. Tonight you were writing a label for an umbrella, and you missed the last bus, [[from a bus station]].",
      },
      {
        art: "SHOP_DOOR",
        content:
          "You have walked down this street for years. There is a pharmacy, and then there is a laundrette. Tonight there is a door between them. The rain has got into the paint on the sign, and you can only read BOOKS.",
      },
      {
        sound: "bell",
        content:
          "You step into the bookstore to get out of the rain. That is all. You will think about it later, how small a reason it was.",
      },
      {
        art: "SHOP_COUNTER",
        content:
          "There is nobody behind the counter. A lamp is on, and beside it is a cup of tea, still steaming, with a skin on it as though it has been there for days.",
      },
      {
        sound: "page",
        content:
          '<<"Hello?">>\n\nNobody answers. Somewhere behind the shelves, somebody turns a page.',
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
        "The rain has not let up. Your coat has made a puddle on the floor. You move a little to one side, as if it might be somebody else's."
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
      "A card leans against the lamp. It says [[Back soon]]. The card has gone yellow.",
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
          "It is a mystery, and it is one that you haven't read. There can't be many of those. There is a body in the library before you have even finished the first page. You have one rule, and it is that you never look at the end. You look at the end. The last page has been cut out.",
      },
      "It was done with care, and something very sharp. You put the book back where it was.",
    ],
    next: "BookshopLook",
  },

  BookshopWindow: {
    place: SHOP,
    music: false,
    ambience: ["rain"],
    art: "SHOP_STREET",
    do: { flags: { sawWindow: true } },
    texts: [
      "There is nobody in the street. The rain is coming down past the lamp, and a cat is going home, close to the wall, the way that they do.",
      "It gets as far as the door of the shop, and it stops. Then it goes out into the road, into the rain, and [[all the way around]].",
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
          "The left page is empty. The right page is full, line after line in a small, patient hand, down to about the middle, and you have read half of it before you understand that it is a list of [[names]].",
      },
      {
        art: "BOOK_OPEN",
        content:
          "You know some of them. The woman who used to run the pharmacy. She kept sweets under the counter, for children who had to wait. ((Lemon ones.))",
      },
      {
        art: "BOOK_OPEN",
        content:
          "And a boy from your school. When you were nine you broke a window, and they said that it was him. That summer his family moved away, and they never said where. ((I never told anybody.))",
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
      "((My bag. I've left my bag in there.)) Somebody is going to have to write a label for it.",
      {
        voice: "?",
        content:
          'Somewhere above you, or below, a voice is counting. It is in no hurry. "...five. Six. Seven..."',
      },
    ],
    next: "Intro",
  },
};
