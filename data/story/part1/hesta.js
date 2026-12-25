/** Hesta and the line of buckets. */

export const HESTA_SCENES = {
  // The woman with the bucket. She knows no more than anybody else, and she says so. Then she sends you on your way.
  HestaMeets: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA",
    texts: [
      {
        voice: "?",
        content:
          '"He does that," says somebody. It is the woman who gave you the water. She has put her bucket down, and she is looking along the empty street without much interest. "You turn around, and he has gone to see to something. You get used to it."',
      },
      {
        art: "HESTA_CLOSE",
        voice: "Hesta",
        content:
          'She pulls her blue cloak tighter around her, and shivers. She is younger than you thought. She has not slept, and she has not stopped, and she looks as if she might bite the next person who asks her to. "[[Hesta]]," she says.',
      },
      {
        art: "HESTA_CLOSE",
        voice: "Hesta",
        content:
          '"He didn\'t tell me anything," you say.\n\n"No," says Hesta. "But that is all there is. There is a hole in the sky. Three shards will shut it, and one of them is in our bazaar. I could say it again more slowly, but it would not get any longer."',
      },
    ],
    next: "HestaAsk",
  },

  HestaAsk: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: (g) => [
      g.flag("hestaAsked") ?
        {
          voice: "Hesta",
          content: 'She looks at the smoke, and then at you. "Well?" she says.',
        }
      : {
          voice: "Hesta",
          content:
            '"Go on, then," she says. "You have got until that roof comes down."',
        },
    ],
    choices: [
      {
        text: "Where do I go first?",
        next: "HestaFood",
        when: (g) => !g.flag("hestaFood"),
      },
      {
        text: "Is there nobody else who can do it?",
        next: "HestaElse",
        when: (g) => !g.flag("hestaElse"),
      },
      {
        text: "Does this happen a lot?",
        next: "HestaWeather",
        when: (g) => !g.flag("hestaWeather"),
      },
      {
        text: "You must know something",
        next: "HestaPush",
        when: (g) => g.flag("hestaElse") && !g.flag("hestaSlip"),
      },
      {
        text: "Let me help with the buckets",
        next: "HestaBuckets",
        when: (g) => !g.flag("hestaBuckets"),
        do: { light: 1, xp: 10 },
      },
      { text: "I should go", next: "HestaGoes" },
    ],
  },

  HestaFood: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaAsked: true, hestaFood: true } },
    texts: [
      {
        voice: "Hesta",
        content:
          '"Ragnor\'s," says Hesta. "Down some steps, off the crooked lane. He sells everything, and he will tell you what it cost him. He would open for the end of the world, as long as it had money. He did, in fact."',
      },
      {
        voice: "Hesta",
        content:
          '"And then the [[Drowned Lantern]]. The tall, crooked house with the lights on. Get something hot inside you, and sit down for ten minutes. You are the color of a candle." She pushes your collar straight, quite hard. "Everybody wants to be brave first, and eat afterwards. It should be the other way around."',
      },
    ],
    next: "HestaAsk",
  },

  HestaElse: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaAsked: true, hestaElse: true } },
    texts: [
      {
        art: "STREET_BURNING",
        voice: "Hesta",
        content:
          '"Look at them," says Hesta. There are eleven people in the line. One of them is a boy with a saucepan. "That is the baker. That one teaches sums. We can put out a fire, if it is not a very big one, and we can sweep. We are good at sweeping."',
      },
      {
        voice: "Hesta",
        content:
          '"I don\'t know anything about shards. I know about buckets. You do yours, and I will do mine, and then I am going to lie down for a week."',
      },
    ],
    choices: [
      { text: "(What do I know about shards?)", next: "HestaThink" },
      { text: "I don't know anything either", next: "HestaEither" },
    ],
  },

  HestaThink: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        art: "STREET_RUINS",
        content: (g) =>
          g.flag("askedShards") ?
            "What do you know about shards? You go through it. They are old. They are warm. There are three of them, and an old man drew you a picture of a bag. You go through it a second time, in case there was more."
          : "What do you know about shards? You go through it. There are three of them. One is in the bazaar. That is all of it. You could have asked him what they are, while he was busy with the thread on your sleeve.",
      },
      {
        voice: "Hesta",
        content:
          '"You have gone quiet," says Hesta. "People go quiet, and then they sit down in the road. Don\'t sit down in the road."',
      },
    ],
    next: "HestaAsk",
  },

  HestaEither: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        voice: "Hesta",
        content:
          '"I don\'t know anything either," you say.\n\nHesta looks at you properly for the first time. "No," she says. "I don\'t suppose that you do." She pulls the wet cloth off her neck, and tears it in half, and gives you the half that is cleaner. "Well. That is two of us."',
      },
    ],
    next: "HestaAsk",
  },

  HestaWeather: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaAsked: true, hestaWeather: true } },
    texts: [
      {
        voice: "Hesta",
        content:
          '"He is [[weather]]," Hesta says, as if you\'d asked her what rain was. "There was fire, and times the very ground trembles. Doesn\'t rot well in beggerit, bless the stars for that. Once it passes, you pick yourself up, see who is left standing, and take to a broom. I know souls who\'ve seen enough of it to lose their hatred."',
      },
      {
        voice: "Hesta",
        note: "weather",
        content:
          '"And do they always leave a hole?" you say.\n\n"No," says Hesta. "Not always" She looks up at it, but not for long. "It was [[T\'Kr]]." Your eyes linger at her for a minute like the sentence didn\'t end. "It is easier to swear at a thing when it has got a name."',
      },
    ],
    next: "HestaAsk",
  },

  // Third time of asking. She is very tired, and it comes out.
  HestaPush: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        voice: "Hesta",
        content:
          '"You must know something," you say. "You live here."\n\n"I know which wells have got ash in them," says Hesta. "I know that the roof on the corner is going to come down, and I know who will not leave until it does. What do you want me to say?"',
      },
    ],
    choices: [
      { text: "Who am I supposed to be?", next: "HestaSlip" },
      { text: "Nothing. I'm sorry", next: "HestaAsk", do: { light: 1 } },
    ],
  },

  HestaSlip: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    do: { flags: { hestaSlip: true } },
    texts: [
      {
        voice: "Hesta",
        note: "others",
        content:
          '"I [[don\'t know]]," says Hesta, so loudly that the boy with the saucepan turns around. "I don\'t know much about the dead, and I don\'t know anything about rifts. That is his business. He brings people in, from all sorts of places, and they stand there and look at their hands, exactly like that. And then they go off and do it, and mostly they do it well enough. That is all I know."',
      },
      {
        ambience: ["fire", "heartbeat"],
        voice: "Hesta",
        content:
          '"The [[dead]]?" you say.\n\nHesta does not answer. She bends down for the bucket, and then she sees that it is empty, and she stays there, holding the handle. "I have been up for two nights," she says. "I didn\'t know him. I only helped to carry him."',
      },
      {
        art: "HANDS_ASH",
        ambience: ["wind", "heartbeat"],
        note: "dead",
        content:
          "You look at the scar across the left thumb. It is an old one, and it has healed very well. Somebody must have cleaned it, and tied it up, and told him not to use that hand for a week. [[He was dead this morning,]] you think. You close the hand, and it closes.",
      },
      {
        ambience: ["fire", "wind"],
        voice: "Hesta",
        content:
          '"You would have found out," says Hesta. She is not unkind about it. "You are standing up, and you are warm. It is a good deal more than he was." She looks at the line, and the line looks away. "Eat something," she says. "Please."',
      },
    ],
    next: "HestaAsk",
  },

  HestaBuckets: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "STREET_BURNING",
    do: { flags: { hestaAsked: true, hestaBuckets: true } },
    texts: [
      {
        sound: "glass",
        content:
          "You stand in the line, between the baker and the boy with the saucepan. The buckets come from the left, and they are heavy, and they go away to the right, and they come back light. Nobody talks. After a while your arms are shaking, and your new hands have got blisters on them. That makes them feel a little more like yours.",
      },
      {
        art: "HESTA",
        voice: "Hesta",
        content:
          "The house is still burning. The one next to it isn't. \"That will do,\" says Hesta. From the look on the baker's face, she does not say it often.",
      },
    ],
    next: "HestaAsk",
  },

  HestaGoes: {
    at: "TOWN_SQUARE",
    music: false,
    ambience: ["fire", "wind"],
    art: "HESTA_CLOSE",
    texts: [
      {
        voice: "Hesta",
        content:
          '"Go on, then," says Hesta. "Shut that hole, and do your part, maybe do it well enough that I will never carry another bucket again as long as I live."',
      },
      {
        art: "STREET_BURNING",
        sound: "timber",
        content:
          "There is a long crack from the next street, and a great many sparks go up. Somebody screams her name. She has already picked up the bucket, and she runs towards it, with the cloak coming off one shoulder, and the whole line runs after her.",
      },
      {
        art: "STREET_RUINS",
        ambience: ["wind", "drone"],
        content:
          "The square is very big without them. A shop sign is swinging, a door is open, and on one of the doorsteps there is a pair of boots that somebody put out to be cleaned.",
      },
      {
        art: "SHOP_STREET",
        ambience: ["rain"],
        content:
          "You think: the light is still on in the kitchen. It is a stupid thing to think. There is a hole in the sky. But you can see it quite clearly, the one bulb, and the cup in the sink, and the chair with your other coat on it. [[I'll turn it off when I get in,]] you tell yourself, as if you were only late.",
      },
      {
        art: "STREET_RUINS",
        ambience: ["wind", "drone"],
        content:
          "You have a rusty knife in your belt that you do not remember owning. You have two hands that are not yours, and a job to do. It has started to snow, or else it is still only ash.",
      },
    ],
    choices: [
      { text: "Walk forward", next: "wrongDirection" },
      { text: "Look at the amulet", next: "rightDirection" },
    ],
  },
};
