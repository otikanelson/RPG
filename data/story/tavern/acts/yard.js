/** The yard, in the rain: Sir Emmerich and nine hens. */
export const IN_THE_YARD = [
    {
        id: 'hens', who: ['Emmerich'], room: 'yard', spot: 'wall', parts: ['early', 'supper'], weight: 2.5,
        doing: 'On parade with the hens', cast: ['emmerich-rain'],
        near: {
            Emmerich: {
                text: '(Stand next to him)',
                tell: [
                    `You go and stand next to him in the rain. After a while he moves half a step to the left, so that you can have the better puddle. Neither of you says anything. It is much nicer than it ought to be.`,
                    `You take up your place next to him. He has kept the puddle for you.`,
                    `You stand next to him. You have started to do it with your weight on the left foot.`
                ]
            }
        },
        nights: [
            {
                look: { cast: ['emmerich-rain', 'hens'], content: `There is a small roof along one wall. Nine hens are standing under it, in a line. Sir Emmerich is standing in front of them, where there is no roof, and the rain is running off his nose.\n\n"At ease," says Sir Emmerich. One of them sits down.` },
                choices: [
                    { text: "You're getting wet", tell: `"Yes," says Sir Emmerich. "But they are not."` },
                    { text: 'What did the brown one do?', cheer: 4, tell: `The brown one is at the end, with her back to him. "There was an incident with a worm," says Sir Emmerich. "I would rather not go into it in front of the others."` }
                ],
                again: `Eight of them are looking straight in front of them. The brown one is looking at you.`
            },
            {
                cast: ['emmerich-almost'],
                look: `Sir Emmerich is standing very straight in front of his nine hens, and he is holding an egg in both of his hands. He is looking at it with something that is nearly a smile. "I have had some news from the ranks," he says.`,
                choices: [
                    { text: 'Which one was it?', cheer: 4, tell: `"Nobody has come forward," says Sir Emmerich. "I believe that they are protecting one another." He is so proud of them that he has to look at the wall.` },
                    { text: 'What will you do with it?', cheer: 4, tell: `He looks at it for a long time. "I had thought of writing to its mother," says Sir Emmerich.` }
                ],
                again: `He has put the egg in his glove. The other glove is on the hen.`
            },
            {
                cast: ['emmerich-remembering'],
                look: `The hens have gone in. Sir Emmerich is still standing there, in front of the empty wall. You have to say his name twice. "I beg your pardon," he says. "I was on duty."`,
                choices: [
                    { text: 'They have all gone in', tell: `"So they have," says Sir Emmerich. He does not move. "One of them might come back for something," he says.` },
                    { text: '(Bring him something hot)', tell: `He holds it under his chin until the rain has filled it up again. Then he drinks it. "Excellent," says Sir Emmerich.` }
                ],
                again: `Somebody has come back for something. It is the brown one.`
            }
        ]
    }
];
