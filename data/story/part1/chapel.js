/** The Chapel of Hours: the door with the questions, and the crypt. */
import { nextGoal, doorAnswer } from "./shared.js";

export const CHAPEL_SCENES = {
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
};
