/** Isolde, who makes candles. Sharp, neat, goes home early. Nobody asks her why, and she doesn't say. */
export const ISOLDE = {
    name: 'Isolde', about: 'She makes candles', them: 'her', they: 'She',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'eyebrow', soft: 'warm' }, stands: 'isolde-candle',
    drinkText: 'Get her something hot',

    face: `A small, neat woman with a basket of candles on her arm is trimming a wick with her nails. She holds the flame up toward you, the way that you would to read a label, and looks, and puts it down again. "Hm," says Isolde. "Stand a little to the left. You are making it lean."`,

    steps: [
        {   // 1. Don't lean on that
            start: `You stop on the stairs and rest your hand on the rail. "Don't lean on that," says Isolde, from three steps up. You take your hand away. There is a candle on the rail, as thin as a finger. You had not seen it.`,
            ask: 'Did I break it?',
            tell: `"You breathed on it," says Isolde. She comes down, takes it between two fingers, and rolls it on the flat of her hand until it is straight. "People lean. They lean on things, and they lean on each other, and then they are surprised." She puts it back. "Now you may breathe," she says. "Out. To the side."`,
            more: { ask: "Doesn't it hurt, when you put them out?", tell: `She shows you the ends of her fingers. They are as smooth as the candles. "It is only the first two hundred that hurt," says Isolde.` }
        },
        {   // 2. Bad candles, and who sells them
            start: `Isolde picks a black stub out of a holder, sniffs it, and makes a face. The next moment it is under your nose. "Smell that," she says, as if it had done something.`,
            ask: 'What am I smelling?',
            tell: `"Sheep," says Isolde. "Sheep, and lies. He sells them by the east wall, six for a penny, and he calls them wax. They spit, and they stink, and they are out before you have found your other shoe." She drops it into her basket with two fingers. "If a thing is only going to do one job in its life," she says, "then it ought to do it properly."`,
            more: { ask: 'Did you tell him that?', tell: `"I buy one from him every week," says Isolde. "I put it in my window, and I put one of mine next to it. I don't have to say anything."` }
        },
        {   // 3. Candles that tell the time
            start: `Isolde has sat down on the stairs with a brush and a small pot of red. She turns a new candle slowly in her fingers, and a thin line goes around it. There are several already, all exactly the same distance apart.`,
            ask: 'What are the lines for?',
            tell: `She does not look up until the line has met itself. "One line is one hour," says Isolde. "You light it when the sun goes down, and then you look at it. It is not difficult. My mother made them, and her mother did, before there was any clock." She looks along the lines, as if they were children, and she wanted to see if they were standing straight. "And then they built that tower, and nobody wanted them. And now it has stopped, and they all stand in the road and ask the sky."`,
            more: { ask: "Why don't you tell them?", tell: `"They have got two men who shout it at them for nothing," says Isolde. "Nobody ever counts the lines."` }
        },
        {   // 4. Why there is one in her window every night
            at: ['stays'], serious: true,
            start: `Isolde has not gone home tonight. Her coat is on, and her basket is on her arm, and she has been like that since they started to sing. She has got one candle in front of her, and she is looking at how much of it is left.`,
            ask: "Aren't you late?",
            tell: [
                { face: 'soft', content: `"There is one burning in my window, at home," says Isolde. "I am testing the wax. It has to be looked at every night, and at the same time, or it isn't a test."` },
                { face: 'soft', content: `She does not move. "It is a very good candle," she says. "It will still be there in the morning. I know exactly how long it takes. I made it." She straightens the one in front of her, although it is straight. "I only wanted to find out what it is like," says Isolde, "to be somebody who is out."` }
            ],
            more: {
                ask: 'How long have you been testing it?',
                tell: `Isolde turns the candle round once before she answers. "A month," she says.`,
                think: [
                    { text: 'Nobody tests wax for a month', suspect: 2 },
                    { text: 'It must be very good wax' },
                    { text: "I won't ask" }
                ]
            }
        },
        {   // 5. A proper candle
            start: `Isolde waits until you are both alone on the stairs. Then she takes something out of the bottom of her basket. It is as thick as your wrist, and it is wrapped in clean paper. "That is for you," she says. "You don't have to thank me. It is only that I have seen the light under your door. You have been burning one of HIS."`,
            options: [
                {
                    text: 'Light it now',
                    do: { light: 1, flags: { isoldeCandle: 'lit' } },
                    tell: `"NOW?" says Isolde. "In here? With all of these?" But she is already doing it. She holds her hand around it until it has made up its mind. Nobody says anything, but after a while all the people on the stairs have moved a little closer to it. "Yes," says Isolde. "Well. That is what they are supposed to look like."`
                },
                {
                    text: 'I will keep it for the forest',
                    do: { flags: { isoldeCandle: 'kept' } },
                    tell: `"Then keep it dry," says Isolde. "And don't put it on the ground. And don't let anybody lean on it." She thinks about it. "And if you see somebody's window," she says, "then put it out. You won't need it any more."`
                },
                {
                    text: 'Put it in your window, next to the other one',
                    do: { light: 2, flags: { isoldeCandle: 'window' } },
                    tell: `Isolde does not say anything. She wraps it up again, and it takes her three tries to get the paper straight. "That would be a waste," she says. "One is enough, if it is a good one." But she puts it back in her basket, right at the bottom, underneath all of the others.`
                }
            ]
        }
    ],

    // She can hear when somebody is only being quiet, and when he is waiting.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. Isolde looks at you, and then she gives you the basket to hold. It is a promotion.`,
            `Neither of you says anything. The flame between you stands up perfectly straight. She sees that you have noticed it.`
        ]
    },
    tease: {
        bad: true,
        lines: [
            `<<"It's only a candle.">>\n\nIsolde looks at you for exactly as long as it takes to be sorry. "Then you won't need one," she says. She reaches over, puts out the one next to you, with two fingers, and she goes up the stairs in the dark.`,
            `<<"Do you talk to them, too?">>\n\n"They listen," says Isolde, and goes on trimming. She does not say it as a joke, and she doesn't say anything else.`
        ]
    },
    hurt: `Isolde has taken away the candle from where you are standing.`,
    sorry: `Isolde looks at you for a long moment. "Well," she says. She puts the candle back, exactly where it was. "You said it. Most people only look at their feet."`,
    drink: [
        `Isolde drinks it standing up, with her basket on her arm. She turns the mug around first, until she has found the clean side.`,
        `"That is not necessary," says Isolde. She holds it until it is nearly cold. She seems to have wanted it for that.`
    ],
    turn: [
        `"That one is spitting," says Isolde. She means a candle at the other end of the stairs. She goes to have a word with it.`,
        `Isolde looks at the candle, and then she looks at the door. She takes up her basket.`
    ],
    again: [
        `Isolde looks at your sleeves. "Clean," she says. She sounds surprised.`,
        `There is a new candle at your end of the rail. It is one of the good ones.`,
        `"You may lean on that," says Isolde. "The other one."`
    ],
    beat: `Isolde cuts a wick. It is shorter now by almost nothing.`,
    hard: {
        ask: 'Who do you light it for?',
        tell: `"For whoever is out," says Isolde. She does not have to think. She says it quickly, like somebody who has had the answer ready for some time. "That is what a window is for."`,
        think: [{ text: 'She had practiced that', suspect: 2 }, { text: 'It is a good answer', suspect: -2 }]
    },
    noticed: `"If you want to look at something," says Isolde, "then look at that." She points at a candle. You look at it. When you turn around again she isn't there.`,
    wrong: `Isolde nods. "Yes. You were," she says. She lights the candle next to you again. "It happens to people when they don't get enough light."`,
    away: {
        Tam: `"He will be somewhere with his arms up," says Isolde. She looks at the ceiling, as if she missed him. "It is an inch lower without him."`,
        Emmerich: `"He has got two hundred of my candles, and he has never lit one of them," says Isolde. "I would like to see his room."`,
        Wren: `"Then who has got my candle ends?" says Isolde.`
    }
};
