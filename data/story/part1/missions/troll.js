/** Side mission: the Rift Troll in the square. */

export const TROLL_SCENES = {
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
};
