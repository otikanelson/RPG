/** Tam Voll, the bell founder. Huge, gentle, mends things. */
export const TAM = {
    name: 'Tam Voll', about: 'The bell founder', them: 'him', they: 'He',
    moods: [
        {
            hint: 'Shy tonight',
            sight: `Tam Voll is standing at the end of the bar, trying to take up less of it. He is a very large man. One side of his face is an old burn.`,
            open: `Tam moves over to make room for you. There was already room. Now there is enough for a horse.`
        },
        {
            hint: 'Angry at the clock tonight',
            sight: `Tam Voll has his back to the window. On a clear night you can see the top of the clock tower from there, and he has hung his coat over the glass.`,
            open: `"I am not in a temper," says Tam quietly. The handle comes off the mug in his hand. He looks at it. "That is not a temper," he says. "That is only the mug."`
        },
        {
            hint: 'Busy tonight, and happy',
            sight: `Tam Voll has five broken jugs in front of him, in a row, and he is whistling under his breath.`,
            open: `"Hold that," says Tam, and he gives you a very small nail. It takes you some time to work out that this is a great honor.`
        }
    ],
    // The scar on the left thumb is from Hesta's scene: "Somebody must have cleaned it, and tied it up."
    face: `Tam looks at your left hand before he looks at anything else. There is an old scar across the thumb. "That healed up nicely," he says. Then he goes dark red, on the side of his face that can. "I mean," says Tam. "It is a nice thumb." He does not look at your hands again all night. He does it so carefully that you can't help noticing.`,

    steps: [
        {   // 1. The jug that he is mending
            start: `He is mending the handle of a jug. His fingers are as thick as candles, and the crack is as thin as a hair, and neither of them seems to be in any hurry.`,
            ask: 'Whose is it?',
            tell: `"Nobody's," says Tam. "It is the jug's." He holds it up to the light and turns it around. "People say, throw it out, it is broken. It isn't broken. It is two things now, that is all. You only have to remind them."`,
            more: { ask: 'How often have you mended it?', tell: `"This one?" says Tam. He counts the lines in it. "Nine times. There is not much left of it that is jug."` }
        },
        {   // 2. Doors that are too low
            start: `There is a mark on the wood above the tavern door, worn smooth, and a little bit shiny. It is exactly as high as Tam's forehead.`,
            ask: 'Does that hurt?',
            tell: `"It used to," says Tam. "It has got used to me." He looks around at the ceiling, and the stairs, and the chairs. "Everything is made for somebody else," he says. "You learn to come in sideways. My mother said that I was born with my head down, like a person going through a door."`,
            more: { ask: "Why don't you build yourself a bigger one?", tell: `"Then people would see it," says Tam. "And they would know how big it has to be."` }
        },
        {   // 3. The bell that burned him
            start: `"It was the bell," says Tam. He has seen you not looking. "People don't like to ask, so I say it first. It saves time."`,
            ask: 'What happened?',
            tell: `"I was nineteen. We were pouring the big one, for the clock. The mold cracked, and I stood in the wrong place," says Tam. "You don't hear it, the metal. You only think, that's a nice light." He blows the dust off the handle. "It was a good bell, though. We poured the rest of it the same night. You can hear it from the hills. You could, I mean."`,
            more: { ask: 'You stayed to finish it?', tell: `"It was hot," says Tam. He seems surprised to be asked. "You can't leave it when it's hot."` }
        },
        {   // 4. Why he doesn't go near the clock any more
            start: (g) => (g.flag('bazaarSeen')
                ? `"You have been in there," says Tam. "Under the clock. I know, because you keep stopping to listen for it. So do I."`
                : `"Do you hear that?" says Tam. You listen. There is the fire, and the rain. "No," he says. "That is what I mean."`),
            ask: 'Is it broken?',
            tell: [
                `"There are four hundred and six parts in that clock, and I have had every one of them in my hand," says Tam. "I went and stood as close as they let me, and I listened, and it is not broken. It is only [[holding its breath]]."`,
                { note: 'wheel', content: `He has got hold of the little iron wheel on the string around his neck. He does not seem to know that he is doing it. "Four hundred and seven," says Tam. "There were four hundred and seven."` }
            ],
            more: {
                ask: 'What is that wheel?',
                tell: `"I took it out to clean it. It is such a small one. You would not believe that it did anything," says Tam. "I was going to put it back in the morning." He tucks it inside his shirt. "And that was the day," he says.`,
                think: [
                    { text: 'He thinks that he did it. Did he?', suspect: 2 },
                    { text: 'It was the sky, and not a wheel' },
                    { text: "He hasn't told anybody else", suspect: 1 }
                ]
            }
        },
        {   // 5. The little wheel
            start: `"If it was you," says Tam, "would you tell them?" He has taken the little wheel off its string, and it is lying on the bar between you. It is no bigger than a button.`,
            options: [
                {
                    text: 'Yes. I would tell them',
                    do: { light: 1, flags: { tamWheel: 'tell' } },
                    tell: `"I had a feeling that you would say that," says Tam. He looks at the room, and at everybody in it who has got somebody standing in that market. "I will do it when it starts again," he says. "They will be happy, then. It is easier to be angry with a person when you are happy."`
                },
                {
                    text: 'It was the sky. Everybody saw it',
                    do: { flags: { tamWheel: 'sky' } },
                    tell: `"Everybody saw the sky," says Tam. "I am the only one who saw the wheel." He puts it back on its string. But he stands a little straighter after that, and he hits his head on the lamp.`
                },
                {
                    text: 'Give it to me. I can put it back',
                    do: { flags: { tamWheel: 'offered' } },
                    tell: `Tam closes his hand over it, and it disappears completely. "It goes on the left, behind the second hammer," he says. "And you would have to climb up there, in the quiet, with all of them looking. No. I took it out. It should be me."`
                }
            ]
        }
    ],

    // He talks best when nobody is waiting for it. He has heard every joke about his size.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. Tam's shoulders come down from around his ears. He goes on working, and after a while he begins to talk, as if it were his own idea.`,
            `You hold the jug steady for him while he works. Nobody says anything. It is some time before you notice that he has started.`
        ]
    },
    tease: {
        bad: true,
        lines: [
            `<<"Mind the ceiling.">>\n\n"Yes," says Tam. "People do say that." He bends his head a little lower. He does not look angry. It would be easier if he did.`,
            `<<"Does the bar know that you're leaning on it?">>\n\nTam takes his arms off the bar. He looks for somewhere else to put them. In the end he goes and stands outside, under the low roof, where it is raining.`
        ]
    },
    hurt: `Tam makes room for you at the bar. He makes a great deal of room. He has moved to the other end of it.`,
    sorry: `"That's all right," says Tam. "I have heard all of them. There are only four." He makes room for you. "You did the second one."`,
    drink: [
        `Tam takes the mug in two fingers, the way that other people hold an egg. "Thank you," he says. He mends a small crack in it before he drinks.`,
        `"I will break it," says Tam. He doesn't. He looks very proud of both of you.`
    ],
    turn: [
        `Tam holds the jug up to the light, and turns it around, and goes on working. He has used up his words.`,
        `"I am not used to it," says Tam. He means the talking. He goes back to his jug.`
    ],
    busy: `Tam smiles at you, as far as the burn lets him, and shakes his head. There is none left tonight.`,
    again: [
        `Tam holds the jug up to the light, and turns it around, and goes on working.`,
        `Tam has mended your stool. You had not known that it was broken. "It wasn't," says Tam. "It was only going to be."`,
        `Tam makes room for you. It is the right amount, this time.`
    ],
    beat: `Tam puts his thumb over the crack in the jug, as if it might hear.`,
    hard: {
        ask: 'Are you sure that it was the sky?',
        tell: `"No," says Tam.\n\nHe waits for you to say something. He waits for quite a long time. He has been waiting for a month for somebody to say it.`,
        think: [{ text: 'Then perhaps it was him', suspect: 2 }, { text: "You can't stop the world with a wheel", suspect: -2 }]
    },
    noticed: `Tam has seen how you look at him. He turns the burned side of his face towards you. He must have learned, a long time ago, that people stop looking then.`,
    wrong: `"It's all right," says Tam. He turns his face around again. "I look like somebody who has done something," he says. "I have often thought so."`,
    away: {
        Pell: `"He comes and stands beside me, some nights. At the end of the market," says Tam. "We don't say anything. He has a piece of bread with him."`,
        Garrick: `"It is quiet without him," says Tam. He listens to it. "I can't say that I don't like him," he says. It is a long speech, for Tam, and it is about Garrick.`,
        Hesta: `"She has got my bucket," says Tam. "I have mended that bucket eleven times."`
    }
};
