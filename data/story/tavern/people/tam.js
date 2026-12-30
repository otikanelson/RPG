/** Tam Voll, the bell founder. Huge, gentle, mends things. */
export const TAM = {
    name: 'Tam Voll', about: 'The bell founder', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'shy', soft: 'sad' }, stands: 'tam-jug',
    face: `The biggest man that you have ever seen is sitting on two stools. Half of his face is burned. He looks at your left hand before he looks at anything else. There is an old scar across the thumb. He gives it a small nod, as if it were a job that had turned out all right.`,

    steps: [
        {   // 1. The jug that he is mending
            at: ['jug'],
            start: `Tam has a broken jug in his lap and a little pot of something that smells of fish. He is mending the handle. His fingers are as thick as candles, and the crack is as thin as a hair, and neither of them seems to be in any hurry.`,
            ask: 'Whose is it?',
            tell: [
                `"Nobody's," says Tam, without looking up. "It is the jug's." He holds it up to the light and turns it around.`,
                `"People say, throw it out, it is broken. It isn't broken. It is two things now, that is all." He presses the two edges together, and holds them there. "You only have to remind them," he says.`
            ],
            more: { ask: 'How often have you mended it?', tell: `"This one?" says Tam. He runs his nail along the lines in it, counting. "Nine times. There is not much left of it that is jug."` }
        },
        {   // 2. Doors that are too low
            start: { sound: 'thud', content: `Something thumps, and the lamps shake. Tam has come in from the yard. He rubs his forehead, and sits down beside you. Above the door there is a mark on the wood, worn smooth and a little bit shiny, exactly as high as his head.` },
            ask: 'Does that hurt?',
            tell: `"It used to," says Tam. "It has got used to me." He looks around at the ceiling, and the stairs, and the chairs. "Everything is made for somebody else," he says. "You learn to come in sideways. My mother said that I was born with my head down, like a person going through a door."`,
            more: { ask: "Why don't you build yourself a bigger one?", tell: `Tam thinks about that while he picks a splinter out of the bench. "Then people would see it," he says. "And they would know how big it has to be."` }
        },
        {   // 3. The bell that burned him
            start: `You have been careful not to look at the side of his face. Tam works on for a while. "It was the bell," he says. He has seen you not looking. "People don't like to ask, so I say it first. It saves time."`,
            ask: 'What happened?',
            tell: [
                { face: 'soft', content: `"I was twenty. We were pouring the big one, for the clock. The mold cracked, and I stood in the wrong place," says Tam. "You don't hear it, the metal. You only think, that's a nice light."` },
                { sound: 'bell', content: `He blows the dust off the handle. "It was a good bell, though. We poured the rest of it the same night. You can hear it from the hills." He stops, and listens. "You could, I mean."` }
            ],
            more: { ask: 'You stayed to finish it?', tell: `"It was hot," says Tam. He seems surprised to be asked. "You can't leave it when it's hot."` }
        },
        {   // 4. Why he doesn't go near the clock any more
            at: ['jug'], serious: true,
            start: (g) => (g.flag('bazaarSeen')
                ? `Tam has stopped working. He sits with his head on one side, and then he sees that yours is too. "You have been in there," he says. "Under the clock. I know, because you keep stopping to listen for it. So do I."`
                : `Tam has stopped working. He lifts one great finger. "Do you hear that?" he says. You listen. There is the fire, and the rain. "No," says Tam. "That is what I mean."`),
            ask: 'Is it broken?',
            tell: [
                { face: 'soft', content: `"There are four hundred and six parts in that clock, and I have had every one of them in my hand," says Tam. "I went and stood as close as they let me, and I listened, and it is not broken. It is only [[holding its breath]]."` },
                { face: 'soft', note: 'wheel', content: `He has got hold of the little iron wheel on the string around his neck. He does not seem to know that he is doing it. "Four hundred and seven," says Tam. "There were four hundred and seven."` }
            ],
            more: {
                ask: 'What is that wheel?',
                tell: `Tam looks down, and finds it in his fingers. "I took it out to clean it. It is such a small one. You would not believe that it did anything," he says. "I was going to put it back in the morning." He tucks it inside his shirt, and leaves his hand over the place. "And that was the day," says Tam.`,
                think: [
                    { text: 'He thinks that he did it. Did he?', suspect: 2 },
                    { text: 'It was the ground, and not a wheel' },
                    { text: "He hasn't told anybody else", suspect: 1 }
                ]
            }
        },
        {   // 5. The little wheel
            at: ['jug'],
            start: { sound: 'coins', content: `Tam pushes the jug aside. He lifts the string over his head, takes off the little wheel, and lays it on the wood between you. It is no bigger than a button. "If it was you," he says quietly, "would you tell them?"` },
            options: [
                {
                    text: 'Yes. I would tell them',
                    do: { light: 1, flags: { tamWheel: 'tell' } },
                    tell: `"I had a feeling that you would say that," says Tam. He looks at the room, and at everybody in it who has got somebody standing in that market. "I will do it when it starts again," he says. "They will be happy, then. It is easier to be angry with a person when you are happy."`
                },
                {
                    text: 'It was the ground. Everybody felt it',
                    do: { flags: { tamWheel: 'ground' } },
                    tell: `"Everybody felt the ground," says Tam. "I am the only one who has got the wheel." He puts it back on its string. But he stands up a little straighter after that, and hits his head on the lamp.`
                },
                {
                    text: 'Give it to me. I can put it back',
                    do: { flags: { tamWheel: 'offered' } },
                    tell: `Tam closes his hand over it, and it disappears completely. "It goes on the left, behind the second hammer," he says. "And you would have to climb up there, in the quiet, with all of them looking." He shakes his head slowly. "No. I took it out. It should be me."`
                }
            ]
        }
    ],

    // He talks best when nobody is waiting for it. He has heard every joke about his size.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. Tam's shoulders come down from around his ears. He goes on working, and after a while he begins to talk, as if it were his own idea.`,
            `You hold the jug steady for him while he works. Nobody says anything. It is some time before you notice that he has started to talk.`
        ]
    },
    tease: {
        bad: true,
        lines: [
            `<<"Mind the ceiling.">>\n\n"Yes," says Tam. "People do say that." He bends his head a little lower. He does not look angry. It would be easier if he did.`,
            `<<"Does the bar know that you're leaning on it?">>\n\nTam takes his arms off the bar. He looks for somewhere else to put them. In the end he goes and stands outside, under the low roof, where it is raining.`
        ]
    },
    hurt: `Tam sees you coming, and makes room for you. He makes a great deal of room. He moves all the way to the other end.`,
    sorry: `"That's all right," says Tam. "I have heard all of them. There are only four." He pats the place beside him. "You did the second one."`,
    drink: [
        { sound: 'glass', content: `Tam takes the mug in two fingers, the way that other people hold an egg. "Thank you," he says. He finds a small crack in it, and mends it before he drinks.` },
        { sound: 'glass', content: `"I will break it," says Tam, when you give it to him. He drinks, and sets it down without a sound. He doesn't break it. He looks very proud of both of you.` }
    ],
    turn: [
        `Tam holds the jug up to the light, and turns it around, and goes on working. He has used up his words.`,
        `"I am not used to it," says Tam. He means the talking. He goes back to his jug.`
    ],
    busy: `Tam smiles at you, as far as the burn lets him, and shakes his head. There is no talk left in him tonight.`,
    again: [
        `Tam looks up, and nods, and goes on working on his jug.`,
        `Tam has mended your stool. You had not known that it was broken. "It wasn't," says Tam. "It was only going to be."`,
        `Tam moves along the bench to make room for you. It is the right amount, this time.`
    ],
    beat: `Tam puts his thumb over the crack in the jug, as if it might hear.`,
    hard: {
        ask: 'Are you sure that it was the ground?',
        tell: [
            `His hands stop moving. "No," says Tam.`,
            { face: 'soft', content: `He waits for you to say something. He waits for quite a long time, with the jug in his lap. He has been waiting for a month for somebody to say it.` }
        ],
        think: [{ text: 'Then perhaps it was him', suspect: 2 }, { text: "You can't stop the world with a wheel", suspect: -2 }]
    },
    noticed: `Tam has seen how you look at him. He turns the burned side of his face towards you. He must have learned, a long time ago, that people stop looking then.`,
    wrong: `Tam turns his face back again. "It's all right," he says. "I look like somebody who has done something. I have often thought so."`,
    away: {
        Pell: `"He comes and stands beside me, some nights. At the end of the market," says Tam. "We don't say anything. He has a piece of bread with him."`,
        Garrick: `"It is quiet without him," says Tam. He listens to it. "I can't say that I don't like him," he says. It is a long speech, for Tam, and it is about Garrick.`,
        Hesta: `"She has got my bucket," says Tam. He looks at the empty place under the bench. "I have mended that bucket seven times."`
    }
};
