/** Side mission: the Hell Hounds in Butcher's Row. */
import { MONSTERS } from "../../../../systems/BattleDialogue.js";
import { nextGoal } from "../shared.js";

export const HOUNDS_SCENES = {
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
};
