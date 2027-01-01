/**
 * cellar-rat.js - the first fight of the game, between Hesta and the road to Ragnor.
 * It teaches the player how to fight. What it teaches is in data/monsters/cellarRat.js.
 */
const AT_HESTA = { at: "TOWN_SQUARE", music: false, ambience: ["fire", "wind"], art: "HESTA_CLOSE" };
const fight = (lessons) => ({ monster: "Cellar Rat", win: "CellarRatOver", options: { tutorial: true, lessons, lead: "player" } });

export const CELLAR_RAT_SCENES = {
  CellarRat: {
    ...AT_HESTA,
    texts: [
      {
        art: "CELLAR_DOOR",
        sound: "timber",
        content:
          "Hesta bends for her bucket, and stops halfway. Behind her, two cellar doors lie open against a burnt house. Stone steps go down into the black. Something down there has just fallen over.",
      },
      {
        art: "HESTA_LISTENING",
        voice: "Hesta",
        content:
          'She doesn\'t jump. She only shuts her eyes, as if somebody had asked her for one more thing today. "Tell me that was a beam," says Hesta.',
      },
      { art: "CELLAR_DOOR", sound: "dragging", content: "Something scrapes on stone. It stops. It scrapes again, closer. A beam does not do that." },
      {
        art: "RAT_EYES",
        ambience: ["fire", "wind", "heartbeat"],
        content:
          "The boy with the saucepan sees it first. He points, and backs away. Low in the dark are two small orange lights. They are near the bottom of the steps. Then they are halfway up.",
      },
      {
        art: "RAT_EYES",
        voice: "Hesta",
        content:
          '"The fire drives them up," says Hesta, not looking away. "They live under the houses. They are not used to the light, and they are not used to us." She moves so that the boy is behind her.',
      },
      {
        art: "RAT_ON_STEPS",
        sound: "dragging",
        content:
          "The smell comes first: wet fur and old smoke. Then a long nose, and a paw with fingers like a person's, which takes hold of the top step. It drags itself up on its stomach. It is a rat. It is also as big as a dog, and its skin hangs off it in strips.\n\n((That's a rat?))",
      },
      {
        art: "RAT_RISES",
        sound: "hit",
        content: "It gets to its feet and looks along the line of people. They all step back. A moment later you notice that you haven't.",
      },
      {
        art: "KNIFE_DRAWN",
        sound: "blades",
        voice: "Hesta",
        content: '"You have a knife," says Hesta. "I have a bucket." She thinks about it. "After you."\n\nYour hand finds the handle.',
      },
    ],
    choices: [
      { text: "Take out the knife", hint: "Learn how to fight", battle: fight(true) },
      { text: "I have done this before", hint: "The same fight, without the lessons", battle: fight(false) },
    ],
  },

  CellarRatOver: {
    ...AT_HESTA,
    texts: (g) =>
      g.flag("ratSaved")
        ? [
            { sound: "bell", content: "There is a noise like a church bell. Hesta has hit it with the bucket. It goes down the steps a good deal faster than it came up." },
            { voice: "Hesta", content: 'She looks at the dent. "That was my good one," she says.' },
          ]
        : [{ voice: "Hesta", content: '"Good," says Hesta. She sounds surprised.\n\n((I fought a rat. I fought a rat, and I\'m sweating.))' }],
    next: "HestaGoes",
  },
};
