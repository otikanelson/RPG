/** Osk, who owns the tavern. He says very little, he counts everything, and he never drinks. */
export const OSK = {
    name: 'Osk', about: 'He owns the place', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'watching', soft: 'gentle' }, stands: 'osk-mug',
    drinkText: 'Buy him a drink',
    face: `You come up to the bar. Osk is drying a mug, and he stops. He looks at you for a bit too long. Then he reaches to the end of the shelf, behind all the others, takes down a mug, and puts it in front of you. There is a chip in the handle. It fits your thumb exactly.`,

    steps: [
        {   // 1. You haven't paid
            start: `Osk fills the mug. He does not push it over. He rests both hands on the bar, one on each side of it, and waits. He has the look of a man who can wait for a long time, and who has done it for a living.`,
            ask: 'What do I owe you?',
            tell: [
                `"One," says Osk.`,
                { sound: 'coins', content: `You find a coin and put it on the bar. He turns it over, and puts it in a box underneath. Then he takes the box out again, and turns the coin around, so that it faces the same way as the others. "Thank you," says Osk. He lets go of the mug. It seems to be the end of his speech.` }
            ],
            more: { ask: 'Does anybody else ever pay you?', tell: `Osk stops with the box halfway under the bar. "Yes," he says. He thinks about it, for longer than you expect. "Isolde," says Osk, and the box goes back in its place.` }
        },
        {   // 2. Which stair creaks
            start: { sound: 'timber', content: `You are at the bar with your back to the stairs. Osk is drying a mug, slowly. Behind you, somebody starts to climb, and the old wood creaks under each step. Osk does not look up. "Pell," he says.` },
            ask: 'How do you know?',
            tell: [
                `You turn around. It is Pell, halfway up, with one hand on the rail. "The fourth one creaks for him. The ninth one creaks for everybody," says Osk. "Garrick misses out the seventh. He put his foot through it, and I mended it, and he doesn't believe me."`,
                { sound: 'footsteps', content: `Something small and quick goes past you, and all the way up the stairs. Osk goes on drying. "Nobody," he says.\\n\\n<<"That was somebody.">>\\n\\nOsk holds the mug up to the candle and looks for a mark. "That was a child who is in bed," he says.` }
            ],
            more: {
                ask: 'And me?',
                tell: [
                    { face: 'soft', content: `Osk puts the mug down. For the first time tonight, he looks straight at you. "You stop on the twelfth," he says. "Everybody does, who isn't from here. It is the one that leans out."` },
                    `((He knows that I am not from here. I never told him that.))\\n\\nHe waits a moment, to see what you will do. Then he picks up the mug again.`
                ],
                think: [
                    { text: 'He has been counting my steps', suspect: 2 },
                    { text: 'He listens. That is his job' },
                    { text: 'I am not the first one who stopped there', suspect: 1 }
                ]
            }
        },
        {   // 3. The slate
            start: `Osk turns his back to you and reaches up with the chalk. A big slate hangs behind the bar. There are no names on it. There is a boot, and a fish, and a hat with a line through it, and something that could be a hen. Behind each of them there are marks, in bundles of five. He adds one to the fish.`,
            ask: 'Can you read that?',
            tell: `"I can't read anything else," says Osk. He says it the way that other people tell you the size of their shoes. "My father could. I was going to learn it when it got quieter."\\n\\nHe looks along the bar, from one end to the other, at all the elbows. "So I draw them. They like it," he says. He points with the chalk. "The fish is Maud. The boot is Pell."`,
            more: { ask: 'Which one is Dunstan?', tell: [
                `Osk does not say anything. He takes his cloth, which has been hanging over the bottom of the slate, and lifts it away.`,
                `Under it there is a very large bell, and the marks behind it go all the way down, and around the corner, and along the edge of the shelf. "He is paying it off," says Osk, and hangs the cloth back.`
            ] }
        },
        {   // 4. Whose debt he pays himself
            at: ['chairs', 'slate'], serious: true,
            start: `Osk has got a wet cloth in one hand and the chalk in the other. He wipes out one of the marks behind a small drawing of a loaf. Then he feels in his own apron, takes out a coin, and puts it in the box. He does it quickly, as if he would like you not to have seen.`,
            ask: 'Whose is that one?',
            tell: [
                { face: 'soft', content: `"The baker's," says Osk. He watches the wet place on the slate until it is dry. "His wife is in there. In the market. She went to get salt, and he had a headache, so he stayed in bed."` },
                `He nods toward the door, where the coats hang. A big man is standing among them with his back to the room. "He comes in, and he says, the same again, Osk. So I give him the same again," says Osk. "If he had to pay for it, he would have to know how much it was."`,
                { sound: 'coins', content: `Osk takes the box out, and turns the coin around, so that it faces the same way as the others. "I know how much it is," he says.` }
            ],
            more: { ask: 'Could you not give him less?', tell: `Osk looks over at the big man among the coats, whose lips are moving. "I tried that," says Osk. "He sat outside the market until it was light, and he told her about his day." He puts the cloth over his shoulder. "In here he only tells the coats."` }
        },
        {   // 5. What the house owes
            start: [
                `The bar is nearly empty. Osk looks to the left, and to the right, and leans toward you. "I want to show you something," he says. It is the longest thing that he has said tonight.`,
                { sound: 'glass', content: `He moves the bottles aside, one by one. Behind them there is a second slate, quite a small one. There is a bucket on it, and a jug, and an egg. "That is the other one," says Osk. "That one is what I owe." The last drawing on it is new. It is two boots, and they don't match. You look down at your own feet.` }
            ],
            options: [
                {
                    text: "You don't owe me anything",
                    do: { light: 1, flags: { oskSlate: 'stays' } },
                    tell: `Osk shakes his head. "That is not for you to say," he says. "It isn't your slate." He puts the bottles back in front of it, one at a time, with their labels to the wall.`
                },
                {
                    text: 'Then give it to the baker',
                    do: { light: 2, flags: { oskSlate: 'baker' } },
                    tell: `Osk looks at you for a while. Then he drags a stool over, climbs up on it, and draws a thin line, very straight, from the two boots all the way across to the loaf on the big slate.\\n\\n"That is how it's done," he says, from up there. He sounds as if he had been wondering whether anybody else knew.`
                },
                {
                    text: 'What does it get me?',
                    do: { flags: { oskSlate: 'beer' } },
                    tell: `"Small beer," says Osk. "Until one of us is dead." He fills a mug and puts it in front of you, and his hand moves toward the chalk, and stops. He does not make a mark for it. It looks as if it hurt him a little.`
                }
            ]
        }
    ],

    // Two people who don't say anything are the best customers that he has.
    quiet: {
        good: true,
        lines: [
            `Neither of you says anything. Osk wipes a mug, and gives it to you, and you put it on the shelf. He gives you another. There is nothing in the world that he would rather do with a person.`,
            `You don't say anything. The fire settles. Osk looks at you, and nods. It is as if you had both signed something.`
        ]
    },
    tease: {
        lines: [
            `<<"You talk too much, Osk.">>\\n\\nOsk considers it with the cloth still in his hand, and nods. He does not say another word until the candle has burned down by the width of a finger.`,
            `<<"You could smile. It's free.">>\\n\\n"Nothing is free," says Osk. But something happens beside his mouth, and he wipes it off with the cloth.`
        ]
    },
    hurt: `You put your hand on the bar. Osk does not look at you. He waits until you take it away, and then he wipes the place where it was.`,
    sorry: `"Hm," says Osk. He reaches under the bar, brings out your mug with the chip in it, and puts it in front of you.`,
    drink: [
        { sound: 'glass', content: `Osk pours it, and then he turns and puts it on the shelf behind him, at the end of a long row of others. "I will have it when I close," he says. You look at the dust on the first one.` },
        { sound: 'coins', content: `"I don't drink," says Osk. "I know what is in it." He puts your coins in the box anyway, and turns them around.` }
    ],
    turn: [
        `Somebody holds up an empty mug at the other end of the bar. Osk is there before the arm is straight.`,
        `Osk picks up the next mug, and looks through the bottom of it at the light. You are finished, apparently.`
    ],
    again: [
        `Before you have sat down, Osk puts your mug in front of you. The chip is on the right side already.`,
        `"Twelfth stair," says Osk, over the mug that he is drying. "You went straight over it this morning." He sounds nearly proud.`,
        `Osk moves his cloth along the bar, so that there is a dry place for your elbow. Nobody else has got one.`
    ],
    beat: `Osk does not ask what you are thinking. He turns the mug over, and puts it down with the others.`,
    hard: {
        ask: 'How many people like me have slept up there?',
        tell: [
            `Osk goes on wiping. "I don't count those," he says.\\n\\n<<"You count everything.">>`,
            { face: 'soft', content: `The cloth stops. "Yes," says Osk. He puts the mug down, and picks up another one. It is already dry. He wipes it for a long time.` }
        ],
        think: [{ text: 'He knows the number', suspect: 2 }, { text: "He didn't want to frighten me", suspect: -2 }]
    },
    noticed: `Osk has put a mug in front of you tonight. It is an ordinary one, with no chip. He watches from the other end of the bar to see if you have noticed.`,
    wrong: `Osk looks at you. Then he takes the ordinary mug away. He does not say anything about it. He brings the right one, and fills it to the top.`,
    away: {
        Dunstan: `"It is cheaper without him," says Osk. He keeps looking at the door.`,
        Hesta: `"Out," says Osk. There is a brick in the oven, for her feet. He takes it out, feels it with the back of his hand, and puts it back.`,
        Isolde: `Osk points at the chairs, which are upside down on one table by the door. "She has gone home. She goes at the same time every night," he says. "I put the chairs up by it."`
    }
};
