/** Finding Ragnor's shop, the first talk with Ragnor and Eliza, and the map. */
import { SHOP_SOUND } from "./shared.js";

export const SHOP_ARRIVAL_SCENES = {
  wrongDirection: {
    at: "ASHEN_ROAD",
    texts: [
      "You walk forward along what you assume to be the street. You have no actual direction, so it is all instinct. Your instincts, it turns out, are from a city with street names.",
      "There are carts standing in the road with no horses. There is a line of washing across a garden, and every shirt on it has gone gray. The wind comes from in front of you, and it smells of wet smoke, and there is no sound in it at all. No birds. You had not known how much you were used to birds.",
      "An hour passes. Then possibly another. The houses thin out into fields, and the fields are black as far as you can see. Whatever happened here did not stop at the town wall.",
      {
        content:
          "At home it is twenty minutes from the bus stop to your door. You know every step of it. The pharmacy, the laundrette, the wall with the cat. You used to complain about that walk. ((I will never complain about it again.)) You probably will, and that cheers you up a little.",
      },
      "You are just admitting to yourself that you are lost when something flickers at the edge of your eye. A shadow, low and quick, slips off the road behind you and back towards the houses. There was nothing there to cast it.",
      "If you did not know any better, you would follow it. It is the first thing you have seen move since you got here. On the other hand, it moved like something that wanted to be followed.",
    ],
    choices: [
      {
        text: "Follow the shadow",
        next: "MonsterBattle",
        do: { flags: { brave: true } },
      },
      { text: "Keep moving forward", next: "Dehydration" },
    ],
  },

  Dehydration: {
    at: "ASHEN_ROAD",
    do: { harm: 0.25 },
    texts: [
      "You give the shadow a hard sideways look and keep walking. It seems like the mature decision for almost an hour.",
      "By then your lips have split and you are cursing Imdall under your breath, wondering what he expected of you with so little to go on. That is when you remember that he did mention the amulet. It finds people. Presumably it also finds places.",
      "You reach a fork in the road. Both sides look like they lead to nowhere, and one of the nowheres is starting to tilt.",
      'There is a figure ahead, dark against the haze.\n\n<<"Help.">>\n\nWhat comes out is mostly dust. You take three steps towards it, and the ground comes up to save you the trouble of a fourth.',
    ],
    next: "Rescue",
  },

  Rescue: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { heal: "full", flags: { metEliza: true, rescued: true } },
    texts: [
      {
        art: "RAGNOR_BACKROOM",
        content:
          "The world comes back in pieces. A ceiling hung with dead flowers. Something boiling. Two fingers on the inside of your wrist, and somebody counting under their breath.",
      },
      {
        show: "ElizaGrief",
        content:
          '"There you are," she says. She has hair the color of autumn leaves, and she has not slept. "I am [[Eliza]]. You were lying in the road. People were stepping over you."',
      },
      {
        show: "ElizaGrief",
        sound: "glass",
        content:
          "She gives you a cup of water. You drink it, and she watches the whole way down, as if she were not sure that it would stay in.",
      },
      {
        show: "MerchantRagnor",
        sound: "pen",
        content:
          '"One blanket," says a man in the doorway. He is writing it down. "One cup. One cup of water." Then he looks up. "[[Ragnor]]. It\'s my floor that you were bleeding on."',
      },
      {
        show: "ElizaTired",
        content:
          '"He will not charge you," says Eliza. "He only likes to count things. It helps."',
      },
    ],
    choices: [
      { text: "Where am I?", next: "MoreInfo" },
      { text: "What do you sell here?", next: "SalesExplanation" },
    ],
  },

  rightDirection: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["wind"],
    texts: [
      {
        art: "AMULET",
        content:
          "You hold the amulet up by its chain. The green part swings, and steadies, and goes on pointing the same way when you turn your hand. [[It is a compass.]] ((So what does it think is north?))",
      },
      {
        art: "STREET_RUINS",
        content:
          "You follow it out of the square and down a crooked lane, stepping over a cartwheel, a birdcage, one small shoe. Nobody moves behind the shutters. You can hear them not moving.",
      },
      {
        art: "RAGNOR_STEPS",
        sound: "bell",
        content:
          "There is a sign, too burned to read, and beside it some steps that go down a long way for a shop. At the bottom is a door with light around the edges. You push it, and a bell rings.",
      },
      {
        art: "RAGNOR_CELLAR",
        ambience: ["fire", "clock"],
        content:
          "It is a cellar. There are bottles up to the ceiling, and a fire somewhere, and a clock. It takes you a moment to understand why the clock is a comfort. It is the first one that you have heard since you came here.",
      },
      '"Shut the door," says somebody. "You\'re letting the outside in." The man at the counter is not tall, but he is wide, and there is an axe within reach of either hand. "Buying, or lost?"',
    ],
    choices: [
      { text: "Lost", next: "InventoryExplanation" },
      { text: "Buying", next: "SalesExplanation" },
    ],
  },

  InventoryExplanation: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    do: { flags: { knowsBody: true } },
    texts: [
      '"Lost," he says. He looks at your face for too long. Then he looks at the pouch on your belt. "I sold that. Good pouch. Holds more than it should. I sold it to whoever you were [[before]]."',
      {
        art: "ARMOURED_MAN",
        voice: "The armored man",
        content:
          '"Sit," says another voice. You had taken it for a suit of armor that somebody had propped up by the wall. It is playing cards. "Sit, or stand. But not behind me."',
      },
      {
        art: "ARMOURED_MAN",
        content:
          "It turns over a card. There is a second hand of cards on the table, face down, in front of nobody. It seems to be losing.",
      },
      {
        show: "RagnorSmirk",
        content:
          "\"He came in to wait until the fires went out,\" says the man at the counter. \"I'm [[Ragnor]]. I don't ask what's under the helmet, and he doesn't ask what's in the stew.\"",
      },
    ],
    choices: [
      { text: "You knew who I was before?", next: "BodyQuestion" },
      {
        text: "So what is under the helmet?",
        next: "HelmetQuestion",
        do: { annoy: { Ragnor: 1 }, flags: { askedHelmet: true } },
      },
      { text: "What are you selling?", next: "SalesExplanation" },
    ],
  },

  HelmetQuestion: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["clock"],
    texts: [
      { art: "ARMOURED_MAN", content: "The cards stop." },
      {
        art: "ARMOURED_MAN",
        content:
          "Nobody says anything. In the quiet you listen for the sound of him breathing. You listen for quite a long time.",
      },
      {
        ambience: ["fire", "clock"],
        content:
          '"I said that I [[don\'t ask]]," says Ragnor. The cards start again.',
      },
    ],
    next: "SalesExplanation",
  },

  BodyQuestion: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      'Ragnor wipes a bottle that is already clean. "Knew the face. Not the name. Paid in full and said thank you, so it stuck."',
      '"Bought that knife as well. I said that it was a bad knife. They said it only had to last the week." He puts the bottle back, and turns it until the label faces the wall.',
      '"You\'re not the first to come back in different," he says. "It\'s the shock. That\'s what people say. So I say it too."',
    ],
    choices: [
      {
        text: "He's only telling me half of it",
        thought: true,
        next: "SalesExplanation",
        do: { suspect: { Ragnor: 2 } },
      },
      {
        text: "He sold somebody a bad knife, and he knew it. I'd turn the label around, too",
        thought: true,
        next: "SalesExplanation",
      },
      {
        text: "I don't know what to make of him",
        thought: true,
        next: "SalesExplanation",
        do: { suspect: { Ragnor: 1 } },
      },
    ],
  },

  SalesExplanation: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        show: "RagnorSmirk",
        content:
          "Ragnor spreads his hands over the things on the shelves, and goes along them without looking. \"Potions, if you mean to get hurt. Leather, if you mean to get hurt less. And for thirty gold I'll sell you something better than that knife, because I'm the one who has to look at it.\"",
      },
      '"You\'ll be asking about the bazaar next," he says. He is not smiling now. "Everybody did, for the first week."',
    ],
    choices: [
      { text: "Show me what you have", action: "shop", next: "ShopFirstVisit" },
      { text: "What about the bazaar?", next: "Info" },
      {
        text: "And if I just took something?",
        next: "Threat",
        do: { annoy: { Ragnor: 2 }, shadow: 1, flags: { threatened: true } },
      },
    ],
  },

  Threat: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    ambience: ["clock"],
    texts: [
      { art: "ARMOURED_MAN", content: "The cards stop." },
      '"You could," says Ragnor. He does not reach for either of the axes. He only looks tired. "People have. We put them out in the lane afterwards, and in the morning somebody has always been and [[tidied them away]]."',
      {
        sound: "thud",
        content:
          'He takes the big axe down from its hook on the wall and puts it under the counter, where you can\'t see it. "Now then," he says. "The bazaar."',
      },
    ],
    next: "Info",
  },

  MoreInfo: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    texts: [
      {
        show: "ElizaGrief",
        content:
          'Eliza sits down on an upturned crate, so that she can see you properly, and Ragnor goes on working behind her. "You are in [[Beggerit]], and this is my father\'s store," says Eliza. "What is left. There were lanterns across every street. My brother and I used to count them on our way home."',
      },
      {
        show: "MerchantRagnor",
        content:
          'Ragnor does not stop stacking. He talks over his shoulder. "First it was the [[ground]]," says Ragnor. "A month back. It shook for about as long as it takes to say so. It didn\'t even get a name. We had only just swept up."',
      },
      {
        show: "MerchantRagnor",
        content:
          '"Then a Weather came through. [[T\'Kr]]," says Ragnor. "Went over us the way a cart goes over a frog. They used to come by less often, and not as bad. There was one in my grandfather\'s time as well. People learnt to sweep up. These days even the brooms need sweeping."',
      },
      {
        show: "ElizaGrief",
        voice: "Ragnor",
        content:
          '"It left a hole in the sky," he says. "The Keeper says that it takes three shards to shut it. One of them is in our own bazaar. I\'d get it myself, if I had the knees."',
      },
      {
        show: "ElizaGrief",
        content:
          '"Most people got out. Not all of them." She folds a cloth in half, and then in half again, until it will not go any smaller. "The Keeper is writing everybody down. He has been very kind about it. He came here himself."',
      },
    ],
    choices: [
      { text: "Show me what you have", action: "shop", next: "ShopFirstVisit" },
      { text: "I'm looking for the bazaar", next: "Info" },
    ],
  },

  ShopFirstVisit: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        do: { flags: { justBought: null, ledgerSeen: true } },
        art: "COINS",
        sound: "pen",
        when: (g) => g.flag("justBought"),
        content:
          "Ragnor writes it in the ledger. There are three kinds of handwriting on the page. One of them is round, and careless, and it stops halfway down.",
      },
      {
        when: (g) => !g.flag("justBought") && !g.flag("ledgerSeen"),
        content:
          '"Only looking," says Ragnor. "That\'s free. It\'s the only thing in here that is." He straightens a bottle that was already straight.',
      },
      {
        when: (g) => g.flag("justBought"),
        content: "He sees you looking, and shuts the book.",
      },
      '"The bazaar," he says. "You\'d better hear it from her."',
    ],
    next: "Info",
  },

  Info: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { metEliza: true } },
    texts: [
      {
        art: "ELIZA_STANDING",
        content:
          'A young woman is standing in the door of the back room with her arms full of herbs. You do not know how long she has been there. "My daughter," says Ragnor, much more quietly. "[[Eliza]]."',
        when: (g) => !g.flag("rescued"),
      },
      '"The bazaar did not burn," says Eliza. "That is the strange part. It had stopped already. A month ago the ground shook, and the market clock began to strike, and it never finished. Everybody who was in there is [[still]] in there. Standing up. With their eyes open."',
      {
        art: "HERBS",
        note: "clock",
        content:
          '"You can walk in. You can touch their faces. They are warm." She has been grinding something in a bowl while she talks. There is nothing left in it but dust. She sits down, and she tilts her head down, and she goes on grinding.',
      },
      {
        show: "MerchantRagnor",
        content:
          '"They carried some of them out, the first week," says Ragnor. "It didn\'t help. They stood in people\'s kitchens, with one foot in the air, and looked at them. So they carried them back again."',
      },
      {
        show: "ElizaTired",
        note: "tobin",
        content:
          '"My brother went out for bread. His name is [[Tobin]]. He has a red scarf, because I made him wear it."',
      },
      {
        show: "ElizaTired",
        content:
          '"I have looked for him," says Eliza. "In every street except for one. The houses in that one are still coming down. My father held on to me with both arms."',
      },
      {
        show: "ElizaTired",
        content:
          "Your sister rings on Wednesdays. Now and then you look at the phone, and you let it ring. ((I'll pick up next time. I will.))",
      },
      {
        show: "MerchantRagnor",
        content:
          "\"And now the shard's in there with them,\" says Ragnor. \"It came down two nights ago, the Keeper says, right through the roof of the great hall. You bring that out. Then it's two more, and that hole shuts for good. That's the job. It's a good job. I'd be proud to have it on my gravestone.\"",
      },
      {
        show: "MerchantRagnor",
        content:
          '<<"And will that wake them up?">>\n\nRagnor looks at his daughter, and then he looks at his hands. "I don\'t know," he says. "Nobody does."',
      },
      {
        show: "MerchantRagnor",
        content:
          "\"She'd go herself if I didn't lock the door,\" says Ragnor. \"So I lock the door. She hasn't forgiven me. I'd think less of her if she had.\"",
      },
      {
        show: "ElizaTired",
        content:
          'Eliza unrolls a sheet of stained parchment on the counter, and holds the corners down with both hands. "This was his. Every street in Beggerit. It is yours, if you will look for him."',
      },
    ],
    next: "InfoChoice",
  },

  TobinLike: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { askedTobin: true } },
    texts: [
      {
        show: "ElizaTired",
        content:
          '"He gives things away," says Eliza. "He gave my winter boots to a man who already had boots. I asked him why, and he said that the man had looked at them."',
      },
      {
        show: "MerchantRagnor",
        content:
          '"He gave away a barrel of my nails," says Ragnor. "One at a time. To children. He told them that they were seeds."',
      },
      {
        show: "ElizaWorried",
        content:
          '"He hums when he is frightened," says Eliza. "He doesn\'t know that he does it." She stops. You can see her listening, and you can see her notice that she is doing it. "It is very quiet in there," she says.',
      },
    ],
    next: "InfoChoice",
  },

  KeeperAsk: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: { flags: { askedKeeper: true } },
    texts: [
      {
        show: "ElizaTired",
        content:
          '"He was the first to come," says Eliza. "It was the week after it happened. He sat with me for a whole afternoon. He wanted to know everything about Tobin. What he liked, and what he was afraid of. Nobody else had asked."',
      },
      {
        show: "MerchantRagnor",
        content:
          '"He paid for his tea," says Ragnor. From him, that seems to be the highest praise there is.',
      },
    ],
    next: "InfoChoice",
  },

  InfoChoice: {
    at: "MERCHANTS_SHOP",
    show: "ElizaTired",
    ...SHOP_SOUND,
    texts: [
      "The map lies on the counter between you. She has not let go of the corners.",
    ],
    choices: [
      {
        text: "What is he like, your brother?",
        next: "TobinLike",
        when: (g) => !g.flag("askedTobin"),
      },
      {
        text: "Does the Keeper know about him?",
        next: "KeeperAsk",
        when: (g) => !g.flag("askedKeeper"),
      },
      {
        text: "I'll find him. I promise",
        next: "TakeMap",
        do: { flags: { promise: true }, light: 1 },
      },
      { text: "I'll keep an eye out", next: "TakeMap" },
      {
        text: "What is it worth to you?",
        next: "TakeMapPaid",
        do: {
          shadow: 1,
          gold: 20,
          annoy: { Ragnor: 1, Eliza: 1 },
          flags: { greedy: true },
        },
      },
    ],
  },

  TakeMapPaid: {
    at: "MERCHANTS_SHOP",
    show: "MerchantRagnor",
    ...SHOP_SOUND,
    texts: [
      {
        art: "COINS",
        sound: "coins",
        content:
          "Ragnor counts out twenty gold, one coin at a time. It takes him a long while, because he does not look at the coins. He looks at you.",
      },
      '"There," he says. "Now we both know."',
    ],
    next: "TakeMap",
  },

  TakeMap: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    ...SHOP_SOUND,
    do: {
      discover: [
        "ASHEN_ROAD",
        "TOWN_SQUARE",
        "MERCHANTS_SHOP",
        "DARK_ALLEY",
        "DROWNED_LANTERN",
        "BAZAAR_STREETS",
      ],
      objective: (g) =>
        g.flag("beastSlain") ?
          "Go through the alley to the bazaar"
        : "Eat something at the Drowned Lantern, then go through the Dark Alley to the bazaar",
      flags: { hasMap: true },
    },
    texts: [
      "The map is covered in round, careless handwriting: which doors stick, which dogs bite, which grandmothers will try to feed you. Somebody has gone over it afterwards, in ink, and crossed out some of the grandmothers.",
      '"The scroll at the top of your sight will open it," says Eliza. "If a place is marked, you can walk to it. Go to the [[Drowned Lantern]] before you do anything else. There is soup, and a fire, and a bed, and none of it costs much. Nobody should go in there on an empty stomach."',
      {
        when: (g) => g.annoyed.Eliza >= 1,
        note: "alley",
        content:
          '"The only way into the bazaar is through the alley. Things have moved in there." There is a potion in her hand. She looks at it, and then she looks at you, and she puts it back in her apron.',
      },
      {
        do: { items: [["minor_health", 1]] },
        sound: "glass",
        note: "alley",
        content:
          '"The only way into the bazaar now is through the alley." She gives you a potion, and closes your fingers around it. "Things have moved in there. They are not always the same ones."',
        when: (g) => !g.annoyed.Eliza && !g.flag("beastSlain"),
      },
      {
        do: { items: [["minor_health", 1]] },
        sound: "glass",
        note: "alley",
        content:
          '"The only way into the bazaar is through the alley. It has been quieter." She looks at the fresh cuts on your hands. She gives you a potion, and she does not ask.',
        when: (g) => !g.annoyed.Eliza && g.flag("beastSlain"),
      },
    ],
    next: "ElizaTable",
  },
};
