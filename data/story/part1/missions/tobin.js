/** Side mission: Tobin, Eliza's brother. */
import { nextGoal, SHOP_SOUND, BAZAAR, withSylas } from "../shared.js";

export const TOBIN_SCENES = {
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
};
