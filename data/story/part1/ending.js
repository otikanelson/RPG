/** The end of Part 1. */
import { onTheWayHome } from "./shared.js";

export const ENDING_SCENES = {
  ReturnToShop: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    do: { objective: "Say goodbye, then leave by the East Gate" },
    texts: (g) =>
      g.flag("tobinDead") ?
        [
          {
            show: "place",
            content:
              "You walk back through streets full of people hugging each other. The bell is still ringing. There are dogs everywhere, and a smell of burnt chestnuts, and an old man is standing in his own doorway, patting the wall. At the shop the door is standing open, for the first time since you have known it.",
          },
          ...onTheWayHome(g),
          {
            art: "ELIZA_GRIEF",
            content:
              "They have already heard. Eliza is sitting at the table with a red scarf in front of her. She does not look up when you come in.",
          },
          g.flag("tobin") === "robbed" ?
            '"They said that his purse was gone," she says. "Somebody took it before. While he was just standing there." She looks up then, and you see her see it, there on your belt, with her own stitching along the seam.'
          : g.flag("promise") ?
            '"You promised," she says. She does not say it in an angry way. You think that it would be easier if she had.'
          : '"Did you see him in there?" she says. "Before?" You open your mouth. She watches you decide what to say, and that is an answer.',
          {
            show: "MerchantRagnor",
            content:
              'Ragnor walks you to the steps. He seems much smaller. "You saved the town," he says. "I know that. They\'ll be putting up a statue." He holds the door. "You don\'t need to come back here."',
          },
        ]
      : [
          {
            show: "place",
            content:
              "You walk back through streets full of people hugging each other. The bell is still ringing. There are dogs everywhere, and a smell of burnt chestnuts, and an old man is standing in his own doorway, patting the wall. At the shop the door is standing open, for the first time since you have known it.",
          },
          ...onTheWayHome(g),
          {
            show: "place",
            content:
              "You stop at the corner for a minute, before they can see you. Nobody will have noticed yet that you are gone. It is only one night. There will be the email, and the washing, and a letter from the bank. [[Two more,]] you think. [[Then the washing.]] You have never looked forward to it so much.",
          },
          'You can hear them from the lane. "...[[weeks]], Tobin! You were gone for weeks! I thought that you were..." "I got the bread, though." "I will [[kill]] you." "Has anybody seen my hat?" A young man in a red scarf is being hugged hard enough to change his shape.',
          ...(g.flag("purse") ?
            [
              {
                voice: "Tobin",
                content:
                  '"I had a purse," says Tobin. He is patting his belt. "Eliza, you made it for me. I must have dropped it." He looks at you, and he smiles, because he does not know you, and you are the person who carried him home. You put your hand over your own belt.',
              },
            ]
          : []),
          {
            show: "ElizaHappy",
            content:
              'Eliza sees you over his shoulder. She crosses the room and holds your borrowed face in both her hands, and she looks for you in it, right at the back, until she finds you. "Thank you," she says. "Whoever you are."',
          },
          {
            show: g.flag("greedy") ? "MerchantRagnor" : "RagnorSmirk",
            content:
              g.flag("greedy") ?
                'Ragnor blows his nose like a trumpet. Then he puts twenty gold on the counter, next to the twenty that he gave you before. "I had you wrong," he says gruffly. "I don\'t often. Take it before I recover."'
              : 'Ragnor blows his nose like a trumpet, reaches under the counter, and puts down two of the good potions and a heap of coins. "No charge," he says. It clearly causes him physical pain. "Don\'t [[ever]] tell anyone that I said that."',
          },
        ],
    next: (g) => (g.flag("tobinDead") ? "ImdallReturns" : "ShopGift"),
  },

  ShopGift: {
    at: "MERCHANTS_SHOP",
    show: "Eliza",
    do: (g) => {
      g.mend();
      return { heal: "full", gold: 30, items: [["major_health", 2]] };
    },
    texts: [
      'You stay for supper. There is soup, and the famous bread, which is a month old and has to be sawn. Tobin recites something that he has composed for the occasion. He rhymes "shard" with "cart". Nobody has the heart to stop him, and for about an hour you forget to be afraid.',
      "Afterwards you dry the plates, because you can't sit still while somebody else does it. You were brought up that way. You put them in the wrong cupboard. At home they go on the left, over the kettle. Eliza moves them without a word, and then she lights the lamp in the window, and you have to look at something else for a while.",
    ],
    next: "ImdallReturns",
  },

  ImdallReturns: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: (g) => [
      {
        show: "place",
        content:
          "The amulet calls you to the square at dusk. The fires are out, and the smoke is lying in the streets like fog. Somebody has set candles along the edge of the melted fountain, and there are people sitting around it, wrapped in blankets, not saying very much. He is waiting on the far side, by himself. The ash all around him is perfectly smooth.",
      },
      '"Oh, [[well done]]," says V\'ial Imdall, and he claps his hands together like a man whose horse has come in. "The first shard! And so quickly. Do you know, I had quite resigned myself to... but here you are. Here you are."',
      '"One," he says, and he holds up one finger. "Two more, and that dreadful hole will shut. And then..." He looks at the finger for a while, as if he were waiting for it to go on. He puts it away. "The next one is in the forest, to the east," he says. "You are [[good]] at this."',
      '"Did you do your part?" you say.\n\n"My...? Oh! Yes. Yes, that went very nicely, thank you for asking." You wait for the rest of it, but that seems to be all.',
      "He holds out his hand for it. He does it so naturally, so kindly, that your arm has begun to move before you have told it to.",
      g.flag("ninth") || g.flag("hasList") ?
        "You think of a grey cloak at the bottom of a hole, and nine neat crosses in a row. [[Asked too many questions.]]"
      : g.flag("erasmus") ?
        "You think of a man by a window, with his finger on the page. [[He is always very polite. He is also a liar.]]"
      : "You think of the bell, and the way that it looked at you. You wonder what you did to it.",
    ],
    choices: (g) => [
      {
        text: '"The Warden said that I was evil."',
        next: "ImdallConfront",
        do: { flags: { imdall: "confronted" } },
      },
      {
        text: '"I\'d rather carry it myself."',
        next: "ImdallDeflect",
        do: { flags: { imdall: "careful" } },
      },
      {
        text: "Give him the shard",
        next: "ImdallGive",
        do: { flags: { imdall: "trusted" } },
      },
    ],
  },

  ImdallConfront: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: (g) => [
      '"Did it?" he says, and his face falls. "Oh, how horrible for you. You mustn\'t mind it. They go strange, left alone with a thing like that for so long. They think that everybody is a thief." He takes your hand and pats it. "You have started four hundred hearts today. Does that sound evil to you?"',
      g.flag("hasList") ?
        'You take the page out of your boot, unfold it, and hold it up. For the first time since you met him, V\'ial Imdall has nothing prepared. It lasts for perhaps a second. "I write down the names," he says softly, "because nobody else would. I hope that you will never have to understand that."'
      : '"I have lost a great many friends to those shards. I will not pretend otherwise. I carry it as well as I can." His eyes are wet. They are really very good.',
      '"Keep it, if that makes you easier. Bring me all three together. I can wait." He leans on his staff, and for a moment there is no old man there at all, only something patient wearing a hat. "I am [[extremely]] good at waiting."',
    ],
    next: "EndSequence",
  },

  ImdallDeflect: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      '"Of course, of course!" He takes his hand back at once. "Very wise. It has chosen you, after all." He beams at you. You beam at him. It is one of the most frightening conversations of your life.',
      '"East, then," he says. "Through the forest. You will meet a young mage there. Pay her no mind, she is quite [[confused]]." He pats your cheek with two dry fingers. "Do take care of that face. They are so difficult to come by."',
    ],
    next: "EndSequence",
  },

  ImdallGive: {
    at: "TOWN_SQUARE",
    show: "V'ial Imdall",
    texts: [
      "You put it into his hand. For a heartbeat the light of the shard shines up through his fingers, and it shows you the bones. There are too many of them.",
      'Then he yelps and drops it, and it hits the ash and rolls to a stop against your boot. His palm is smoking. "Ah," says Imdall, after a while. He is still smiling. "It seems that it will only be carried by [[you]]. How very vexing. I mean, how very fitting."',
      '"Then you must bring them all to me together, when it is done. East, now. Through the forest. Quickly." He tucks the burned hand up into his sleeve, where he perhaps thinks that you will not see it healing.',
    ],
    next: "EndSequence",
  },

  EndSequence: {
    at: "EAST_GATE",
    show: "place",
    do: {
      objective: "Part 1 complete",
      achievement: {
        id: "part1",
        name: "The Shattered Bazaar",
        text: "Completed Part 1.",
      },
    },
    texts: (g) => [
      "There is not much left of the East Gate. The towers have come down across the road, and the doors are lying where they fell. There is a guard's hut, with two chairs in it and two cups. Beyond that the ground is black and wet, and the trees that are still standing have no branches. The real forest begins behind them, where it is already dark.",
      g.flag("lamp") === "notYet" ?
        "You leave Beggerit by the East Gate as the lamps come on. They come on one at a time, a little way apart, and you do not see who is lighting them. Behind you there are voices, and hammering, and somebody singing a dirty song about a bishop. In front of you, the road goes in under the trees."
      : "You leave Beggerit by the East Gate as the lamps come on. Behind you there are voices, and hammering, and somebody singing a filthy song about a bishop. In front of you, the road goes in under the trees.",
      {
        show: "place",
        content:
          "It is a bit more than twenty minutes on foot, this time. You turn up your collar, out of habit, although it is not raining. [[Kitchen,]] you think. [[Light off. Shoes off. Bed.]] You say it over to yourself in time with your steps, like a shopping list. And then forty pages, in bed, with the lamp on. You have started to wonder about the doctor.",
      },
      "The shard is warm against your ribs. One. Two more to go. And at the other end of a thread that you cannot feel, somebody is reeling in, very slowly, and humming.",
      g.flag("brand") === "light" ?
        "The mark in your palm gives off just enough light to walk by. It isn't much. You find that you are glad of it."
      : "The mark in your palm is cold, and the dark between the trees seems to make a little room for you. You find that you are not sure how you feel about that.",
      "Then the forest leans down and whispers your name. Not the name that they call you here. [[Your own one.]] It has got the voice exactly right.",
    ],
    next: "PartOneEnd",
  },

  PartOneEnd: {
    at: "EAST_GATE",
    show: "place",
    texts: (g) => {
      const minutes = Math.max(1, Math.round(g.playSeconds / 60));
      const lean = g.tally.light - g.tally.shadow;
      return [
        [
          "[[END OF PART 1: THE SHATTERED BAZAAR]]",
          `Time played: ${minutes} minutes.   Level reached: ${g.stats.level}.`,
          `Battles: ${g.tally.fights}.   Perfect answers: ${g.tally.perfect}.   Defeats: ${g.tally.defeats}.`,
          [
            g.flag("tobinDead") ?
              "Tobin did not come home."
            : "Tobin came home.",
            {
              friend: "Sylas says that you are his best customer.",
              enemy: "Sylas will be waiting for you in the forest.",
              respect: "Sylas still wants your boots.",
            }[g.flag("sylasEnd")] || "",
            {
              confronted: "Imdall says not to mind what the Warden said.",
              careful: "You are carrying the shard yourself.",
              trusted: "Imdall is very proud of you.",
            }[g.flag("imdall")] || "",
          ]
            .filter(Boolean)
            .join(" "),
          lean > 1 ? "The Soulbrand is leaning towards the [[light]]."
          : lean < -1 ? "The Soulbrand is leaning towards the [[shadow]]."
          : "The Soulbrand has not made up its mind about you.",
          "To be continued in Part 2: The Forest of Forgotten Whispers.",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ];
    },
    choices: [{ text: "Return to the main menu", action: "menu" }],
  },
};
