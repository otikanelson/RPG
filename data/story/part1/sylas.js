/** Sylas: meeting him, his offer, his cache, and refusing him. */
import { MONSTERS } from "../../../systems/BattleDialogue.js";
import { nextGoal, BAZAAR } from "./shared.js";

export const SYLAS_SCENES = {
  // ---------------------------------------------------------------- Sylas
  // Sylas is annoying, funny and selfish, and he only warms up in later parts. If you insult him or
  // tell him that you don't care about money (flag sylasCut), he takes most of the gold and you can't argue.
  StealthApproach: {
    ...BAZAAR,
    do: { flags: { sylas: "met" } },
    texts: [
      {
        art: "BAZAAR_MARKET",
        content:
          "You keep to the walls, behind the stalls, where the customers never look. It is all barrels here, and rope, and back doors, and it smells of fish and lamp oil. The gold light does not reach this far. You have gone the length of the street before you understand what is wrong with it. You have been counting the people who are leaning in doorways, and there is one more than there was.",
      },
      {
        art: "SYLAS_HIDDEN",
        voice: "?",
        ambience: ["hush", "heartbeat"],
        content:
          '"Don\'t move," somebody says, right beside your ear. "There is something enormous behind you."',
      },
      {
        art: "SYLAS_HIDDEN",
        content:
          "You don't move. You don't breathe. Your heart is going like a drum. It is a long time before you notice that the hood next to you is shaking, and that it is trying not to laugh.",
      },
      {
        show: "SylasSmirk",
        content:
          '"Your [[face]]," he says. "Oh, that was good. A month I have been in here, and nobody has jumped at anything." He wipes his eyes. "[[Sylas.]] You will have heard of me. No? Well, you are not from here, and it shows, it is mostly the walk. You have come for the shard."',
      },
    ],
    choices: [
      { text: "How do you know about the shard?", next: "SylasExplanation" },
      { text: "How long have you been in here?", next: "SylasAlonePlace" },
      {
        text: "Give me back my purse, thief",
        next: "SylasInsulted",
        do: {
          flags: { sylasCut: "thief" },
          remark: { who: "Sylas", text: "Sylas will remember that." },
        },
      },
    ],
  },

  SylasInsulted: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        sound: "coins",
        content:
          "You put your hand to your belt. The purse is there. When you look up he is holding both his hands in the air, with the fingers spread, and he looks delighted.",
      },
      {
        show: "SylasAnnoyed",
        content:
          '"[[Thief]]," he says. "You have known me for one minute. I had not even [[started]]." He puts a hand on his heart. "No, no. I am not hurt. I am going to think about it very quietly, at some point when you need me."',
      },
    ],
    choices: [
      { text: "How do you know about the shard?", next: "SylasExplanation" },
      { text: "Can you help me or not?", next: "SylasOffer" },
    ],
  },

  SylasAlonePlace: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        content:
          '"A month. It has been wonderful. Four hundred people, and not one of them interrupts." He takes an apple out of a frozen man\'s hand, bites it, makes a face, and puts it back with the bite turned inwards. "This one owes me money. He has been avoiding me by standing still."',
      },
      '"I had my hand in his coat when it happened. I felt his heart stop, just between one beat and the next. I thought, well, that is me hanged." He pats the man on the cheek. It goes on a little too long. "And then I looked around, and I thought, hanged by [[who]]?"',
    ],
    choices: [
      { text: "How do you know about the shard?", next: "SylasExplanation" },
      { text: "Can you help me?", next: "SylasOffer" },
    ],
  },

  SylasExplanation: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      'Sylas looks left and right over the heads of the frozen crowd, though none of them can hear, and then bends close to you. "[[Everybody]] knows about the shard. Well, I do, and nobody else in here is saying anything. Two nights ago the sky broke, and a bit of it fell out. It went straight through the roof of the great hall. I was robbing a priest at the time. I said excuse me."',
      {
        art: "BAZAAR_TOWER",
        voice: "Sylas",
        content:
          '<<"And that stopped the clock?">>\n\n"No, no. That was a month ago. That was only the [[ground]]. It shook, and the clock began to strike, and it got stuck, and so did everybody else. I don\'t know why. I have asked all of them."',
      },
      {
        voice: "Sylas",
        content:
          'He looks up at the hall. "And there is something sitting on your shard. It came the same night. It has got a bell for a head, and it is in a terrible mood. It says that it is the [[Warden]]. It says so a lot."',
      },
    ],
    choices: [
      {
        text: "And what would wake them up?",
        next: "WardenInformation",
      },
      { text: "Say nothing", next: "SylasOffer" },
    ],
  },

  WardenInformation: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        note: "falling",
        content:
          '"I have no idea," says Sylas. "I am in no hurry. One day it all starts again, and four hundred people find out that their pockets are empty. I mean to be some way away by then." He looks at the crowd, and he goes on looking. "For some of them, something was already falling."',
      },
      {
        art: "BAZAAR_CROWD",
        voice: "Sylas",
        content:
          '"I could move them, I suppose. But they are heavy, and it takes two, and nobody is paying me." He sniffs. "It is three shards that you need, you know. This is one. All three, and the hole in the sky shuts, and everybody claps. I looked into it. There is no money in it at all."',
      },
    ],
    choices: [
      {
        text: "He's had a month. He could have done something",
        thought: true,
        next: "SylasOffer",
        do: { suspect: { Sylas: 2 } },
      },
      {
        text: "He wants me to ask him why he hasn't",
        thought: true,
        next: "SylasOffer",
      },
      {
        text: "At least he says it to my face",
        thought: true,
        next: "SylasOffer",
      },
    ],
  },

  SylasOffer: {
    ...BAZAAR,
    show: "Sylas",
    texts: [
      {
        note: "locks",
        content:
          'Sylas holds up two fingers and walks you a little way along the stalls, ducking under the outstretched arm of a woman who is in the middle of paying for bread. "Two locks on the hall. The [[Crypt Key]] is in the chapel. You can get that one. It is dark and there are stairs, and I have a bad knee, on and off. But the [[Beast Talisman]] belongs to me. I found it. I found it in somebody\'s house, in a box, under a floor."',
      },
      {
        content:
          '"And I know a way in, under the streets. It will not see us coming. It will see [[you]], eventually, but by then I will be behind you."',
        when: (g) => !g.has("beast_talisman"),
      },
      {
        content:
          'He sees the talisman at your belt, and he stops. "You went to see the dogs," he says. "By yourself. With [[that]]." He is looking at your weapon. For a moment he cannot think of anything funny. It passes. "Well, I still know a way in under the streets. It will not see us coming."',
        when: (g) => g.has("beast_talisman"),
      },
      {
        show: "SylasSmirk",
        note: "sylas",
        content:
          '"Half of whatever we find. That is the friendly price. There is no other price, I only call it that so that you feel special."',
      },
    ],
    choices: [
      {
        text: "Half, and not a coin more",
        hint: "Easier fights, half the treasure",
        next: "AcceptSylasHelp",
        do: { flags: { sylas: "ally" }, discover: ["HIDDEN_PASSAGES"] },
      },
      {
        text: "Fine. I don't care about the money",
        hint: "Easier fights",
        next: "AcceptSylasHelp",
        do: (g) => ({
          flags: { sylas: "ally", sylasCut: g.flag("sylasCut") || "money" },
          discover: ["HIDDEN_PASSAGES"],
          remark: {
            who: "Sylas:happy",
            text: "Sylas looks very pleased about something.",
          },
        }),
      },
      {
        text: "Refuse and go alone",
        hint: "Harder fights, all the treasure",
        next: "RefuseSylas",
        do: { flags: { sylas: "refused" }, discover: ["BUTCHERS_ROW"] },
      },
    ],
  },

  SylasSecondThoughts: {
    ...BAZAAR,
    texts: [
      {
        art: "SYLAS_HIDDEN",
        content:
          'You do not find him.\n\n<<"Sylas?">>\n\nIt is only an empty doorway. The doorway sighs with happiness.',
      },
      {
        show: "SylasSmirk",
        content:
          '"I heard howling," he says. "I said to myself, Sylas, that is the sound of somebody coming back to say sorry. The price has gone up. It is most of it now. I would write it down for you, but I would only have to charge you for the paper."',
      },
    ],
    choices: [
      {
        text: "Fine. Most of it",
        hint: "Easier fights, very little treasure",
        next: (g) =>
          g.has("beast_talisman") ? "BazaarHub" : "AcceptSylasHelp",
        do: {
          flags: { sylas: "ally", sylasCut: "late" },
          discover: ["HIDDEN_PASSAGES"],
        },
      },
      { text: "I was only passing", next: "BazaarHub" },
    ],
  },

  RefuseSylas: {
    ...BAZAAR,
    show: "Sylas",
    do: { objective: nextGoal },
    texts: [
      {
        show: "SylasAnnoyed",
        content:
          '"By yourself," says Sylas. "Lovely. Can I have your boots? Afterwards, I mean. I am not a monster." He measures them against his own foot. "There is another talisman, if you like pain. It is on a collar, and the collar is on a dog. [[Butcher\'s Row]], at the south end. That one is free. I want to watch."',
      },
      {
        art: "BAZAAR_MARKET",
        content:
          "Then there is only a wall. The bazaar feels larger than it did a minute ago. You can hear somebody whistling, two streets away, and it is not until he stops that you wish he would go on.",
      },
    ],
    next: "BazaarHub",
  },

  // ---------------------------------------------------------------- Sylas's route: the passages
  AcceptSylasHelp: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip", "drone"],
    do: { meet: "cache" },
    texts: (g) =>
      g.flag("cacheSeen") ?
        [
          {
            show: "SylasAnnoyed",
            content:
              'Sylas is sitting at the top of the steps with his chin in his hands. "It is still in there," he says. "It is still in my [[money]]."',
          },
          {
            show: g.encounter.monster,
            sound: "dragging",
            ambience: ["drip", "drone", "heartbeat"],
            content: MONSTERS[g.encounter.monster].introText,
          },
        ]
      : [
          {
            do: { flags: { cacheSeen: true } },
            show: "SylasSmirk",
            content:
              '"Partners!" says Sylas. He spits in his hand and holds it out, and takes it away again just before you get there. "You were really going to. That is disgusting." Two streets further on he lifts up a paving stone. "You first. Mind the third step. There isn\'t one."',
          },
          {
            voice: "Sylas",
            content:
              'The old drains run under the market like the roots of something. It smells of iron, and old rain. Grey light comes down through the gratings, and when you look up you can see the soles of people\'s shoes. Water is falling here. It is the first thing that you have seen move all day. "Yes, yes, water," says Sylas. "I come down here to listen to it, sometimes. For my [[knee]]."',
          },
          {
            voice: "Sylas",
            content:
              'There is a chain along the wall, as thick as your arm. You put out a hand, to lean on it. "Not on that," says Sylas. "It goes a long way up, and a long way down, and it is [[tight]]. I don\'t like a thing to be that tight. I don\'t even breathe on it."',
          },
          {
            show: "Sylas",
            content: `He stops at an iron door. "My private bank," he says. ${g.has("beast_talisman") ? '"You have your own talisman, so I only want the money out.' : '"The talisman is on the shelf at the back.'} Don\'t touch anything else. I have counted it, and I will count [[you]] on the way out." He puts his hand on the door, and it moves. He looks at that. "I shut this," he says.`,
          },
          {
            voice: "Sylas",
            ambience: ["drip", "drone", "heartbeat"],
            content:
              'The floor is wet, and it is red, and it is moving. There are a great many coins in it. "That is my [[retirement]]," says Sylas faintly.',
          },
          {
            show: g.encounter.monster,
            sound: "dragging",
            ambience: ["drip", "drone", "heartbeat"],
            content: MONSTERS[g.encounter.monster].introText,
          },
          {
            show: g.encounter.monster,
            voice: "Sylas",
            content: '"After you," says Sylas, and he pushes you to the front.',
          },
        ],
    choices: [
      {
        text: "Fight beside him",
        battle: (g) => ({
          monster: g.encounter.monster,
          win: "CacheTreasure",
          options: { ally: "Sylas" },
        }),
      },
      {
        text: "Pull him back up the stairs",
        hint: "Prepare first",
        next: "BazaarHub",
      },
    ],
  },

  CacheTreasure: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip"],
    show: "Sylas",
    do: {
      flags: { slimeSlain: true },
      items: [
        ["beast_talisman", 1],
        ["major_health", 1],
      ],
      achievement: {
        id: "partners",
        name: "Partners",
        text: "Got Sylas his retirement back.",
      },
    },
    texts: (g) => [
      {
        show: "place",
        content:
          "It is only a wet floor now. Sylas asks you to go in first, because of his knee. By the time that you come out, he has found a box of coins, and he is sitting on the bottom step, counting it, with his back to you.",
      },
      ...(g.flag("sylasCut") ?
        [
          {
            show: "SylasSmirk",
            sound: "coins",
            content:
              'There are three piles. "This one is mine," says Sylas. "This one is yours. And this big one here is for my [[feelings]]." He sweeps the two larger ones into his coat before you have sat down.',
          },
          {
            thief:
              '"You called me a thief," he says kindly. "I could not sleep if I had made a liar of you."',
            money:
              '"You said that you did not care about the money. I was very moved. I have told several people."',
            late: '"Most of it, we said. This is what [[most]] looks like. A lot of people have never seen it up close."',
          }[g.flag("sylasCut")],
        ]
      : [
          {
            show: "SylasSmirk",
            sound: "coins",
            content:
              'There are two piles. One of them is much bigger. "That one only [[looks]] bigger," says Sylas. "It is the light. And I have a larger pocket, so it would be silly not to use it. And I did most of the shouting."',
          },
        ]),
    ],
    choices: (g) =>
      g.flag("sylasCut") ?
        [
          {
            text: "Take what is left",
            hint: "+8 gold",
            next: "CacheTalk",
            do: { gold: 8 },
          },
        ]
      : [
          {
            text: "Let him have the bigger pile",
            hint: "+20 gold",
            next: "CacheTalk",
            do: { gold: 20, flags: { sylasFriend: true } },
          },
          {
            text: "Half means half",
            hint: "+35 gold",
            next: "CacheTalk",
            do: { gold: 35 },
          },
        ],
  },

  CacheTalk: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip"],
    show: "Sylas",
    do: { objective: nextGoal },
    texts: (g) => [
      g.flag("sylasCut") ?
        {
          show: "SylasSmirk",
          content:
            '"Don\'t sulk," says Sylas. "It makes you look like my sister, and she still owes me for the horse." He jingles when he stands up. He does it twice, to make sure that you heard.',
        }
      : g.flag("sylasFriend") ?
        {
          show: "SylasAnnoyed",
          content:
            '"Really?" he says. "You are not going to argue? I had a whole [[speech]]." He looks at the pile, and at you, and he is quite put out. He gives you the speech anyway. It has a rhyme in it.',
        }
      : {
          show: "SylasAnnoyed",
          content:
            '"[[Half]]," he says, in your voice, and it is a good imitation. He pushes fifteen coins across the step, one at a time, saying goodbye to each of them by name.',
        },
      {
        show: "Sylas",
        content:
          '"I could have gone out through the wall, that first night. I had one leg over it. And then I thought, all those pockets." He is throwing coins into the falling water, one after another, and you do not think that he knows he is doing it. "Here is a stupid question. Say that you got out. There is a door, and you are through it, and it is warm in there. [[Would you come back?]]"',
      },
    ],
    choices: [
      {
        text: "Yes",
        next: "CacheAnswered",
        do: { nudge: 0.04, flags: { comeBack: "Yes" } },
      },
      {
        text: "I would want to",
        next: "CacheAnswered",
        do: { flags: { comeBack: "I would want to" } },
      },
      {
        text: "No",
        next: "CacheAnswered",
        do: { nudge: -0.04, flags: { comeBack: "No" } },
      },
    ],
  },

  CacheAnswered: {
    at: "HIDDEN_PASSAGES",
    music: false,
    ambience: ["drip"],
    show: "Sylas",
    texts: [
      {
        show: "SylasSmirk",
        content:
          '"Ha," says Sylas. "Wrong. The right answer is, how much?" He laughs at that for longer than it deserves, and then he stops, and he looks at the water for a while.',
      },
      (g) =>
        `"${g.has("crypt_key") ? "You have the key already. I saw it. I am trying not to look impressed," : "Go and get your key,"}" he says. "I will be at the hall. I would come with you, but I have thought about it, and I don't want to. If you die, please do it somewhere that I can find you. I have my eye on those boots."`,
    ],
    next: "BazaarHub",
  },

  PassagesRevisit: {
    at: "HIDDEN_PASSAGES",
    hub: true,
    music: false,
    ambience: ["drip", "drone"],
    texts: [
      'The water is still falling. Sylas has scratched arrows into the stone for you at every turning. Beside one of them he has written, "Not this way." Under that, "I mean it." Under that is a bill, for the chalk.',
    ],
    choices: [
      { text: "Follow the tunnel to the great hall", next: "ShardGate" },
      { text: "Climb back up to the market", next: "BazaarHub" },
      { text: "Open the map", action: "map" },
    ],
  },
};
