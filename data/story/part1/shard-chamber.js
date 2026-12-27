/** The way to the great hall, the Shard Warden, and the shard. */
import { wardenSays } from "../../monsters/shardWarden.js";
import { onTheWay } from "../../../systems/Encounters.js";
import { both, nextGoal, canSaveTobin, hallStreet } from "./shared.js";

/** What you can ask Sylas in front of the door, once you know something, or once you believe that you do. */
const sylasQuestions = [
  {
    text: "You go to the bakery, don't you?",
    next: "SylasBakery",
    when: (g) => g.linked("bakery") && !g.flag("askedBakery"),
  },
  {
    text: "Why did you really stay in here?",
    next: "SylasPockets",
    when: (g) => (g.suspicion.Sylas || 0) >= 2 && !g.flag("askedPockets"),
  },
];

export const SHARD_CHAMBER_SCENES = {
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
                  "((A red scarf, and an oak beam, and hardly any air between them.))",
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
          : "You push. You kick. You ask it nicely. The amulet pulls so hard that the chain bites into your neck, but the doors do not move. The saints must mean the [[chapel]]. As for the teeth, something has been howling at the south end of the market, down on [[Butcher's Row]].",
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
          '"[[Sylas]]," he says, letting himself down from the stone over the door. He has a blue scarf and a smirk. "I have been watching you since the arch. You talk to yourself, did you know? I have been trying to kill that thing for two nights, and it takes two. I will take half of whatever it is sitting on. You can take the half that it hits."',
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
          "You put your hand on the wall. When you were small and could not sleep, your mother told you to walk through the house in your head, and turn the lights off one at a time. The hall. The stairs. The bathroom. You do it now, in the dark, with your eyes open. You get as far as the kitchen, and you leave that one on. ((I'll need it to see by, when I get back.))",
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
      ...sylasQuestions,
    ],
  },

  SylasWaits: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        content:
          '"So," says Sylas. "Brilliant plan one, or brilliant plan two?" He is already looking over your shoulder, at the light.',
      },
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
      ...sylasQuestions,
    ],
  },

  // The clock, and whatever was falling: two notes that belong together (data/story/tavern/notes.js)
  SylasBakery: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Sylas",
    do: { flags: { askedBakery: true }, xp: 10 },
    texts: (g) => [
      '<<"You go to the bakery. You knew that it was coming down.">>\n\n"It is on my way," says Sylas. He does not say on the way to what. He is looking at his hands.',
      '"It was [[six hands]], the first week," he says. He holds one hand on top of the other in the air, to show you. "Between the wood and his head. Then it was five. It doesn\'t move while you look at it. I have tried looking at it." He puts them away in his pockets. "I don\'t know what he is called. I have been calling him Loaf."',
      g.flag("tobin") === "saved" ?
        '<<"You could have told me.">>\n\n"And you would have made me carry him an hour earlier," says Sylas. "With my [[knee]]."'
      : '<<"You could have told me.">>\n\n"I did," says Sylas. "I said that something was already falling. I said it quite loudly, for me."',
    ],
    choices: [
      {
        text: "He has been to look at him every day. For a month",
        thought: true,
        next: "SylasWaits",
        do: { suspect: { Sylas: -2 } },
      },
      {
        text: "He watched it come down, and he measured it",
        thought: true,
        next: "SylasWaits",
        do: { suspect: { Sylas: 2 } },
      },
      {
        text: "I don't believe that he has ever told anybody",
        thought: true,
        next: "SylasWaits",
        do: { suspect: { Sylas: -1 } },
      },
    ],
  },

  SylasPockets: {
    at: "SHARD_CHAMBER",
    music: false,
    ambience: ["hush", "drone"],
    show: "Sylas",
    do: { flags: { askedPockets: true } },
    texts: [
      '<<"You didn\'t stay for the pockets.">>\n\n"I stayed [[partly]] for the pockets," says Sylas. He unwraps the lunch again, and he looks at it, and he wraps it up. "There are four hundred of them, and not one of them can shut his own eyes. Somebody ought to be up."',
      {
        show: "SylasAnnoyed",
        content:
          'It is quiet. You can see him hear what he has said. "To [[rob]] them," says Sylas.',
      },
    ],
    choices: [
      {
        text: "He stayed because of them. He'd rather die than admit it",
        thought: true,
        next: "SylasWaits",
        do: { suspect: { Sylas: -2 } },
      },
      {
        text: "That was very nicely done. He's good at this",
        thought: true,
        next: "SylasWaits",
        do: { suspect: { Sylas: 1 } },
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
          "You go in on your hands and knees. It is not a hall. The floor has gone, a long time ago, and there is only rock, and mist, and two pillars, going up into a light that has no window. A chain as thick as your leg goes in between them, and it is pulled so tight that it hums. You find a wet stone that is big enough, and you get down behind it.",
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
          "There is no floor in there, only rock and mist, and two pillars. A chain as thick as your leg goes in between them, and it is pulled so tight that it hums. In front of the light, something very tall lifts up its head, and its head is a bell.",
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
          "You put your hand on the wall. When you were small and could not sleep, your mother told you to walk through the house in your head, and turn the lights off one at a time. The hall. The stairs. The bathroom. You do it now, in the dark, with your eyes open. You get as far as the kitchen, and you leave that one on. ((I'll need it to see by, when I get back.))",
      },
      "It is not a hall. The floor has gone, a long time ago, and there is only rock, and mist, and two pillars going up into a light that has no window. A chain comes out of the dark, as thick as your leg, and it goes in between them, and it is pulled so tight that it hums.",
      "There is a hole in the roof, and it is a new one. Under it, behind the chain, a splinter of light hangs in the air and turns, and your heart slows down to match it.",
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
          "The Warden goes down on one knee, and then on both. The arms come down one by one, like people sitting down after a long day. It is still trying to stay in front of the shard. It leans on the chain, so that you will have to move it out of the way.",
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
          "The shard turns slowly in the air. It is singing, too low to hear. You feel it in your teeth. You put out your hand for it, and your hand stops. [[The chain is in the way.]]",
      },
      "It has jammed, right between the two pillars, and there is not enough room to get an arm past it. You follow it with your eyes. It comes in through the wall, on the side where the tower is. Then it goes down through the rock, and whatever is on the end of it must be very heavy.",
      {
        art: "BAZAAR_TOWER",
        content:
          "((It's the clock. It's one of the weights.)) You can see it in front of you: the tower, and the birds, and the hammer, a hand's width from the bell. All of it is hanging on this one link. ((If I pull that out, it finishes.))",
      },
      g.flag("tobin") && g.flag("tobin") !== "saved" ?
        {
          art: "TOBIN_LOOKING",
          sound: "timber",
          content: `And the street outside the bakery. There is a red scarf, and an oak beam, and between them there is not room for a hand any more. The clock will finish striking, and the beam will finish falling. You did know that. ${g.flag("tobin") === "heavy" ? "You knew it when you could not lift him." : "You knew it when you walked away."}`,
        }
      : {
          art: "BAZAAR_CROWD",
          content:
            "All of them are out there, with their baskets and their dogs, four hundred people in the middle of a step. ((They'll put their feet down.))",
        },
    ],
    choices: (g) => [
      {
        text: "Pull the chain loose",
        next: "ObtainFirstShard",
        do: { flags: { tobinDead: g.flag("tobin") !== "saved", chain: "pulled" } },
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
      "You go back to the doors. You push them, and you pull them, and you shout. They are twice the height of a house, and there is nothing on this side of them to hold on to.",
      {
        sound: "timber",
        content:
          "Behind you something gives, with a small, dry sound, like a knuckle. When you turn around, the link has moved by the width of your thumb. Then by the width of your hand. You did not touch it. You are quite sure, afterwards, that you did not touch it.",
      },
    ],
    next: "ObtainFirstShard",
  },

  ObtainFirstShard: {
    at: "SHARD_CHAMBER",
    do: { xp: 40 },
    texts: (g) => [
      g.flag("chain") === "pulled" ?
        "You get both of your hands around the link, and you put your foot against the pillar, and you lean back. Nothing happens, for so long that you begin to feel stupid. Then it comes out, all at once, and you are sitting on the floor."
      : "Then it comes out, all at once, and you are sitting on the floor.",
      {
        sound: "dragging",
        ambience: ["drone"],
        content:
          "The chain [[runs]]. It goes through between the pillars faster than you can look at it, and the rock shakes, and a long way under your feet something very heavy goes down, and down, and stops.",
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
          "The noise comes in like the sea. Dogs, and wheels, and a woman laughing, and four hundred people breathing in at once.",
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
      {
        art: "SHARD",
        ambience: ["hush"],
        sound: "rift",
        do: { items: [["arcane_shard", 1]] },
        content:
          "Where the chain was there is only air. You put out your hand, and you close it around the shard. It is warm, and heavier than it should be, and for one instant you are [[everywhere]].",
      },
      {
        art: "VOID",
        ambience: ["drone"],
        note: "vision",
        content:
          "You see a forest that whispers. A mage with glowing eyes, holding out her hand to you. A fortress in the sky, and something sitting on its throne. Two more lights, very far apart, and both of them are turning. Then you are only standing in a cave, holding a stone, and somewhere above you everybody is shouting at the same time.",
      },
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
      '"I had already picked out what I was going to do with your boots. I am quite upset." He looks at the bell on the floor for rather a long time, and then he is very busy with his sandwich. "It stood there for two nights," says Sylas. "It never once sat down. I kept meaning to bring it a chair."',
      '"Go to the forest in the east," he says. "Find [[Aria]]. And there are whispers in there. Don\'t answer them, even when they sound like you. That was free. I feel ill."',
    ],
    next: "ReturnToShop",
  },
};
