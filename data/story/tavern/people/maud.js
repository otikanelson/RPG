/** Maud, who catches eels. Blunt, wet, smells of river. Luckier than she deserves. */
export const MAUD = {
    name: 'Maud', about: 'She catches eels', them: 'her', they: 'She',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'cold', soft: 'halfsmile' }, stands: 'maud-dart',

    face: `A broad woman in a wet coat is sitting with a basket between her feet, and the basket is moving. She looks you over from the boots up, the way that she might look at something in a net. "Hm," says Maud, and shifts the basket.`,

    steps: [
        {   // 1. You are standing in the wet
            start: `Water is running off the hem of Maud's coat. There is a puddle all around her, and it is getting bigger, and you are standing in it. She looks down at your boots. "That's mine," says Maud.`,
            ask: 'The puddle?',
            tell: `"I brought it in," says Maud, and wrings her cuff into it. "That's good river, that is." She moves her basket by an inch, so that there is room for both of your feet. "You can stay. You don't smell of soap. I can't be doing with soap. They smell it a mile off, and they go and sulk under a stone."`,
            more: { ask: 'Who does?', tell: `Maud peers into the basket, and pushes something back down. "Eels," she says. "And my sister."` }
        },
        {   // 2. Eels, and people who are like eels
            start: `Maud has been looking at you for some time, with her head on one side. You pretend not to notice. She goes on looking. "You're a perch," she says at last.`,
            ask: 'Is that good?',
            tell: `"It's honest. A perch looks worried because it IS worried," says Maud. She points across the room with a wet finger, at one person after another. "Pell, he's a perch, too. Hesta is a pike, and don't you tell her, because she'd like it. Garrick is a bream. Big, and flat, and all over the place, and you get one dinner out of him. And Osk's a stone. Everything lives under him."`,
            more: { ask: 'And what are you?', tell: `Maud holds up the net that she is mending, and looks at you through one of the holes. "I'm the one with the net," she says.` }
        },
        {   // 3. The river at night
            start: `The noise in the room gets louder. Maud winces, and pulls her stool round so that her back is to it. "There's nobody on the river at night but me," she says. "That's why I go. It's the only place in this town where nobody is telling you about it."`,
            ask: "Isn't it dangerous?",
            tell: [
                `"The river? No. The river only wants to get past," says Maud. She lays her hand flat, and slides it along the table. "I sit in the boat, and I put the lantern out, and after a bit you can hear them go by underneath. Thousands of them. They are all going the same way, down to the sea, and not one has ever come back and said what was in it."`,
                { face: 'soft', content: `She picks a silver scale off her sleeve, and looks at both sides of it. "They go in the autumn, when they are old. They turn silver, and they stop eating," says Maud. "You can put a wall in front of them, and they will get out, and go around it through the grass. I've seen them do it. So I put my net down, and I let them cross the road."` }
            ],
            more: { ask: 'You let them go?', tell: `Maud flicks the scale into the fire. "Only the silver ones," she says. "I'm not soft. They taste of nothing."` }
        },
        {   // 4. What comes up in her nets
            at: ['river'], serious: true,
            start: `Maud is sitting on the steps down to the river, with the net over her knees and the black water just below. She is picking at a knot. "You get other things in a net," she says, without looking at you. "Boots, mostly. A chair, once. It was a good chair."`,
            ask: 'And after a weather?',
            tell: [
                { face: 'soft', content: `"After a weather I go out before anybody's up," says Maud. "There are always some that went in, and nobody saw it. I know where the river puts things down. There's a place for it, under the tannery, where the water goes slow." She pulls the knot tight. "So I go and see who's there."` },
                { face: 'soft', content: `"I bring them up to the fish steps. I put their hair straight, and I go home," says Maud. "And then somebody finds them. It's a nicer thing to hear than, the eel woman had him in her boat." She looks straight at you, and waits, to see what you are going to do about it.` }
            ],
            more: {
                ask: 'Does nobody know that it is you?',
                tell: `Maud goes back to the knot. "Hesta does," she says. "She came down one morning, and she had a blanket with her. She held out the other end of it," says Maud. "That's all that she's ever said about it."`,
                think: [
                    { text: 'What else does she not tell people?', suspect: 2 },
                    { text: 'Somebody has to do it' },
                    { text: 'I would want to be told', suspect: 1 }
                ]
            }
        },
        {   // 5. Her first weight
            start: `Maud feels about in the pocket of her coat. She takes hold of your wrist and turns your hand over. "Here," she says. She puts something cold into your hand, and she closes your fingers around it. It is an old piece of lead with a hole through it, about as big as a thumb. "That was my first weight. It has never come up empty. I don't know why I'm giving it to you. I expect that I'm ill."`,
            options: [
                {
                    text: 'Thank you. I will look after it',
                    do: { light: 1, flags: { maudWeight: true } },
                    tell: `"Don't look after it," says Maud, and turns back to her basket. "It's lead. Keep it in your pocket on the throwing side. It stops your arm from having ideas." She has already turned around. "If you beat me with it," she says, "I want it back."`
                },
                {
                    text: "I can't take this. It's your luck",
                    do: { light: 1, flags: { maudWeight: true } },
                    tell: `"My luck's not in there," says Maud. "My luck is that I get up at three." She pushes your hand away, with the weight in it. For somebody who handles fish she does it very carefully.`
                },
                {
                    text: 'What does it do?', stay: true,
                    tell: `Maud picks it off your hand, lets it drop into the nearest mug, and fishes it out again. "It makes a thing go to the bottom, and stay there," she says. "You'd be surprised how often you want that."`
                }
            ]
        }
    ],

    quiet: {
        lines: [
            `You don't say anything. Maud sits and steams by the fire, and doesn't either. Water runs out of her sleeve, and you both watch where it goes.`,
            `Maud looks at you, and at the basket. "Go on, say something," she says after a while. "You are frightening the eels."`
        ]
    },
    // The way to be friends with Maud is to be rude to her.
    tease: {
        good: true,
        lines: [
            `<<"You smell like the inside of a boot.">>\n\n"Thank you," says Maud. "That's the good one. The other one is worse."`,
            `<<"I've seen bigger eels.">>\n\n"On what?" says Maud. "On a PLATE?" She hits you on the arm, quite hard. It is how you can tell.`
        ]
    },
    hurt: `Maud pulls her basket in close, and looks at you as if you had been in the net too long.`,
    sorry: `Maud thinks about it, and pushes a stool out with her wet boot. "I've been called worse by a fish," she says.`,
    drink: [
        `Maud drinks it without moving her elbow, the way that a drain does. "Cold in there," she says. She means in herself.`,
        `You put a mug in front of her. "What do you want?" says Maud. You don't want anything. She looks into the mug, to see where the hook is.`
    ],
    turn: [
        `Something in the basket moves. "Not you," says Maud to it, and she goes to see to it.`,
        `"Right," says Maud. She has got up at three, and it is finished, as if somebody had pulled out a plug.`
    ],
    again: [
        `"Still a perch," says Maud. She sounds quite pleased about it.`,
        `Maud moves over. There is a dry place under where she was. It has never been seen before.`,
        `"Hold that," says Maud, and you are holding an eel. She has only gone to scratch her nose.`
    ],
    beat: `Maud wrings out one of her sleeves. It takes some time.`,
    hard: {
        ask: 'Why do you always win?',
        tell: `"Because I don't mind losing," says Maud. "They all mind. You can see it in their wrists." She looks at yours. "You mind about something," she says. "It isn't darts."`,
        think: [{ text: 'She sees more than she lets on', suspect: 2 }, { text: 'She has only thrown a lot of darts', suspect: -2 }]
    },
    noticed: `"You've got a face on you like low water," says Maud. "Whatever it is that you've lost, I haven't got it." She moves her basket to her other side.`,
    wrong: `"Right," says Maud. "Hold this." It is an eel. You are friends again.`,
    away: {
        Hesta: `"She'll be somewhere with a bucket," says Maud. "She was like that when she was ten."`,
        Wren: `"Have you still got all your buttons?" says Maud. "Then she's not in."`
    }
};
