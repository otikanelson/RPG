/** The Ashen Road and the town square when you come back. */

export const ROAD_AND_SQUARE_SCENES = {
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
};
