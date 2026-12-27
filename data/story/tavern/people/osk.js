/** Osk, who owns the tavern. He says very little, he counts everything, and he never drinks. */
export const OSK = {
    name: 'Osk', about: 'He owns the place', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'watching', soft: 'gentle' }, stands: 'osk-mug',
    drinkText: 'Buy him a drink',
    face: `Osk looks at you for a bit too long. Then he takes a mug from the end of the shelf, from behind all the others, and he puts it down in front of you. There is a chip in the handle. It fits your thumb exactly.`,

    steps: [
        {   // 1. You haven't paid
            start: `Osk stands there and waits. He has the look of a man who can wait for a long time, and who has done it for a living.`,
            ask: 'What do I owe you?',
            tell: `"One," says Osk.\n\nYou find a coin. He turns it over, and he puts it in a box under the bar. Then he takes the box out again, and he turns the coin around, so that it faces the same way as the others. "Thank you," says Osk. It seems to be the end of his speech.`,
            more: { ask: 'Does anybody else ever pay you?', tell: `"Yes," says Osk. He thinks about it. "Isolde," he says.` }
        },
        {   // 2. Which stair creaks
            start: `Somebody is going up the stairs behind you. Osk does not look around. "Pell," he says.`,
            ask: 'How do you know?',
            tell: `"The fourth one creaks for him. The ninth one creaks for everybody," says Osk. "Garrick misses out the seventh. He put his foot through it, and I mended it, and he doesn't believe me."\n\nSomething small and quick goes past, all the way up. "Nobody," says Osk.\n\n<<"That was somebody.">>\n\n"That was a child who is in bed," says Osk.`,
            more: {
                ask: 'And me?',
                tell: `"You stop on the twelfth," says Osk. "Everybody does, who isn't from here. It is the one that leans out."`,
                think: [
                    { text: 'He has been counting my steps', suspect: 2 },
                    { text: 'He listens. That is his job' },
                    { text: 'I am not the first one who stopped there', suspect: 1 }
                ]
            }
        },
        {   // 3. The slate
            start: `There are no names on the big slate. There is a boot, and a fish, and a hat with a line through it, and something that could be a hen. Behind each of them there are marks in chalk, in bundles of five.`,
            ask: 'Can you read that?',
            tell: `"I can't read anything else," says Osk. He says it the way that other people tell you the size of their shoes. "My father could. I was going to learn it when it got quieter." He looks along the bar, from one end to the other. "So I draw them. They like it. The fish is Maud. The boot is Pell."`,
            more: { ask: 'Which one is Dunstan?', tell: `Osk moves his cloth. Under it there is more slate. There is a very large bell, and the marks behind it go all the way down, and around the corner, and along the edge of the shelf.\n\n"He is paying it off," says Osk.` }
        },
        {   // 4. Whose debt he pays himself
            at: ['chairs', 'slate'], serious: true,
            start: `Osk has got a wet cloth in one hand and the chalk in the other. He wipes out one of the marks behind a small drawing of a loaf. Then he takes a coin out of his own pocket, and he puts it in the box.`,
            ask: 'Whose is that one?',
            tell: [
                `"The baker's," says Osk. He watches the wet place on the slate until it is dry. "His wife is in there. In the market. She went to get salt, and he had a headache, so he stayed in bed."`,
                `"He comes in, and he says, the same again, Osk. So I give him the same again. If he had to pay for it, he would have to know how much it was." He turns the coin around, so that it faces the same way as the others. "I know how much it is," says Osk.`
            ],
            more: { ask: 'Could you not give him less?', tell: `"I tried that," says Osk. "He sat outside the market until it was light, and he told her about his day." He puts the cloth over his shoulder. "In here he only tells the coats."` }
        },
        {   // 5. What the house owes
            start: `"I want to show you something," says Osk. It is the longest thing that he has said tonight. He moves the bottles, and behind them there is a second slate, quite a small one. There is a bucket on it, and a jug, and an egg. "That is the other one," he says. "That one is what I owe." The last drawing on it is new. It is two boots, and they don't match.`,
            options: [
                {
                    text: "You don't owe me anything",
                    do: { light: 1, flags: { oskSlate: 'stays' } },
                    tell: `"That is not for you to say," says Osk. "It isn't your slate." He puts the bottles back in front of it, one at a time, with their labels to the wall.`
                },
                {
                    text: 'Then give it to the baker',
                    do: { light: 2, flags: { oskSlate: 'baker' } },
                    tell: `Osk looks at you for a while. Then he draws a thin line, very straight, from the two boots all the way across to the loaf on the big slate. He has to climb on a stool to do it. "That is how it's done," says Osk. He sounds as if he had been wondering whether anybody else knew.`
                },
                {
                    text: 'What does it get me?',
                    do: { flags: { oskSlate: 'beer' } },
                    tell: `"Small beer," says Osk. "Until one of us is dead." He puts a mug in front of you, and he does not make a mark for it. It looks as if it hurt him a little.`
                }
            ]
        }
    ],

    // Two people who don't say anything are the best customers that he has.
    quiet: {
        good: true,
        lines: [
            `Neither of you says anything. Osk wipes a mug, and he gives it to you, and you put it on the shelf. There is nothing in the world that he would rather do with a person.`,
            `You don't say anything. Osk nods. It is as if you had both signed it.`
        ]
    },
    tease: {
        lines: [
            `<<"You talk too much, Osk.">>\n\nOsk considers it, and he nods. He does not say another word until the candle has burned down by the width of a finger.`,
            `<<"You could smile. It's free.">>\n\n"Nothing is free," says Osk. But something happens beside his mouth, and he wipes it off with the cloth.`
        ]
    },
    hurt: `Osk wipes the place where your hand was.`,
    sorry: `"Hm," says Osk. He gives you your mug back.`,
    drink: [
        `Osk pours it, and he puts it on the shelf behind him, at the end of a long row of others. "I will have it when I close," he says. You look at the dust on the first one.`,
        `"I don't drink," says Osk. "I know what is in it." He puts your coins in the box anyway, and he turns them around.`
    ],
    turn: [
        `Somebody holds up an empty mug at the other end of the bar. Osk is there before the arm is straight.`,
        `Osk picks up the next mug, and he looks through the bottom of it at the light. You are finished, apparently.`
    ],
    again: [
        `Osk puts your mug in front of you. The chip is on the right side already.`,
        `"Twelfth stair," says Osk. "You went straight over it this morning." He sounds nearly proud.`,
        `Osk moves his cloth, so that there is a dry place for your elbow. Nobody else has got one.`
    ],
    beat: `Osk turns the mug over, and he puts it down on the others.`,
    hard: {
        ask: 'How many people like me have slept up there?',
        tell: `Osk goes on wiping. "I don't count those," he says.\n\n<<"You count everything.">>\n\n"Yes," says Osk. He puts the mug down, and he picks up another one. It is already dry.`,
        think: [{ text: 'He knows the number', suspect: 2 }, { text: "He didn't want to frighten me", suspect: -2 }]
    },
    noticed: `Osk has put another mug in front of you tonight. It is an ordinary one. He watches to see if you have noticed.`,
    wrong: `Osk takes the ordinary mug away. He does not say anything about it, and he fills the right one to the top.`,
    away: {
        Dunstan: `"It is cheaper without him," says Osk. He keeps looking at the door.`,
        Hesta: `"Out," says Osk. There is a brick in the oven, for her feet. He takes it out, and he feels it, and he puts it back.`,
        Isolde: `"She has gone home. She goes at the same time every night," says Osk. "I put the chairs up by it."`
    }
};
