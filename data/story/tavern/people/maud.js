/** Maud, who catches eels. Blunt, wet, smells of river. Luckier than she deserves. */
export const MAUD = {
    name: 'Maud', about: 'She catches eels', them: 'her', they: 'She',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'cold', soft: 'halfsmile' }, stands: 'maud-dart',

    steps: [
        {   // 1. You are standing in the wet
            start: `There is a puddle around Maud, and it is getting bigger. You are standing in it. "That's mine," says Maud.`,
            ask: 'The puddle?',
            tell: `"I brought it in," says Maud. "That's good river, that is." She moves her basket by an inch, so that there is room for both of your feet. "You can stay. You don't smell of soap. I can't be doing with soap. They smell it a mile off, and they go and sulk under a stone."`,
            more: { ask: 'Who does?', tell: `"Eels," says Maud. "And my sister."` }
        },
        {   // 2. Eels, and people who are like eels
            start: `"You're a perch," says Maud. She has been looking at you for a while with her head on one side.`,
            ask: 'Is that good?',
            tell: `"It's honest. A perch looks worried because it IS worried," says Maud. "Pell, he's a perch, too. Hesta is a pike, and don't you tell her, because she'd like it. Garrick is a bream. Big, and flat, and all over the place, and you get one dinner out of him. And Osk's a stone. Everything lives under him."`,
            more: { ask: 'And what are you?', tell: `"I'm the one with the net," says Maud.` }
        },
        {   // 3. The river at night
            start: `"There's nobody on the river at night but me," says Maud. "That's why I go. It's the only place in this town where nobody is telling you about it."`,
            ask: "Isn't it dangerous?",
            tell: [
                `"The river? No. The river only wants to get past," says Maud. "I sit in the boat, and I put the lantern out, and after a bit you can hear them go by underneath. Thousands of them. They are all going the same way, down to the sea, and not one has ever come back and said what was in it."`,
                `She picks something off her sleeve. "They go in the autumn, when they are old. They turn silver, and they stop eating," says Maud. "You can put a wall in front of them, and they will get out, and go around it through the grass. I've seen them do it. So I put my net down, and I let them cross the road."`
            ],
            more: { ask: 'You let them go?', tell: `"Only the silver ones," says Maud. "I'm not soft. They taste of nothing."` }
        },
        {   // 4. What comes up in her nets
            at: ['river'], serious: true,
            start: `"You get other things in a net," says Maud. She is not looking at you. She is looking at a knot. "Boots, mostly. A chair, once. It was a good chair."`,
            ask: 'And after a weather?',
            tell: [
                `"After a weather I go out before anybody's up," says Maud. "There are always some that went in, and nobody saw it. I know where the river puts things down. There's a place for it, under the tannery, where the water goes slow." She pulls the knot tight. "So I go and see who's there."`,
                `"I bring them up to the fish steps. I put their hair straight, and I go home," says Maud. "And then somebody finds them. It's a nicer thing to hear than, the eel woman had him in her boat." She looks at you, to see what you are going to do about it.`
            ],
            more: {
                ask: 'Does nobody know that it is you?',
                tell: `"Hesta does," says Maud. "She came down one morning, and she had a blanket with her. She held out the other end of it. That's all that she's ever said about it."`,
                think: [
                    { text: 'What else does she not tell people?', suspect: 2 },
                    { text: 'Somebody has to do it' },
                    { text: 'I would want to be told', suspect: 1 }
                ]
            }
        },
        {   // 5. Her first weight
            start: `"Here," says Maud. She puts something cold into your hand, and she closes your fingers around it. It is an old piece of lead with a hole through it, about as big as a thumb. "That was my first weight. It has never come up empty. I don't know why I'm giving it to you. I expect that I'm ill."`,
            options: [
                {
                    text: 'Thank you. I will look after it',
                    do: { light: 1, flags: { maudWeight: true } },
                    tell: `"Don't look after it," says Maud. "It's lead. Keep it in your pocket on the throwing side. It stops your arm from having ideas." She has already turned around. "If you beat me with it," she says, "I want it back."`
                },
                {
                    text: "I can't take this. It's your luck",
                    do: { light: 1, flags: { maudWeight: true } },
                    tell: `"My luck's not in there," says Maud. "My luck is that I get up at three." She pushes your hand away, with the weight in it. For somebody who handles fish she does it very carefully.`
                },
                {
                    text: 'What does it do?', stay: true,
                    tell: `"It makes a thing go to the bottom, and stay there," says Maud. "You'd be surprised how often you want that."`
                }
            ]
        }
    ],

    quiet: {
        lines: [
            `You don't say anything. Maud doesn't either. Water runs out of her sleeve, and you both watch where it goes.`,
            `"Go on, say something," says Maud after a while. "You are frightening the eels."`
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
    hurt: `Maud looks at you as if you had been in the net too long.`,
    sorry: `"I've been called worse by a fish," says Maud.`,
    drink: [
        `Maud drinks it without moving her elbow, the way that a drain does. "Cold in there," she says. She means in herself.`,
        `"What do you want?" says Maud. You don't want anything. She looks into the mug, to see where the hook is.`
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
