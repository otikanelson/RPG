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
      { sound: "timber", content: "Something falls over in the cellar behind Hesta. She doesn't jump. She only closes her eyes for a second." },
      { voice: "Hesta", content: '"The fire drives them up," she says. "They live under the houses. They are not used to the light, and they are not used to us."' },
      { show: "Cellar Rat", sound: "dragging", content: "It comes up the steps on its stomach. It is a rat. It is also about as big as a dog, and its skin is hanging off it in strips.\n\n((That's a rat?))" },
      { voice: "Hesta", content: '"You have a knife," says Hesta. "I have a bucket. After you."' },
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
