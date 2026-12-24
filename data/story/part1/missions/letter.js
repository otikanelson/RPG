/** Side mission: the "Dear Mother" letter and the woman in the blue hood. */
import { BAZAAR } from "../shared.js";

export const LETTER_SCENES = {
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
};
