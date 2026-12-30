/** Hesta, who runs the buckets. You know her from the square (part1/hesta.js). In here she is warm, and tired, and nearly happy. */
export const HESTA = {
    name: 'Hesta', about: 'She runs the buckets', them: 'her', they: 'She',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'trying', soft: 'kind' }, stands: 'hesta-lantern',
    drinkText: 'Get her something hot',
    face: `Hesta is coming past with a bucket in each hand. She stops, and looks you up and down, the way that you look at a house where you once put out a fire. "You look better, standing up," she says. Then she hears herself. She puts one bucket down. "Have you eaten?" says Hesta.`,

    steps: [
        {   // 1. Sit down before you fall down
            start: `Hesta is moving down the long table with the bread. "Sit down before you fall down," she says, without looking. She says it to you, and to the man behind you, and to a coat that is hanging on a chair.`,
            ask: 'When did YOU last sit down?',
            tell: [
                `She stops with the bread in her hand. She has to think. "What is today?" says Hesta. You don't know either. "Then it was the day before that."`,
                { face: 'soft', content: `She sits down on the edge of the bench, with her back very straight, like somebody who is only waiting for a cart. "I can't do it properly any more," she says. "If I lean back, somebody shouts fire."` }
            ],
            more: { ask: 'Lean back. I will listen for you', tell: `She looks at you as if it might be a trick. Then she lets herself go back against the wall, a little at a time, and shuts her eyes. You count. You get as far as four. A log drops in the fire, and she is on her feet. "What was that?" says Hesta.` }
        },
        {   // 2. Buckets
            at: ['cards', 'bucket'],
            start: `Your foot hits something under the table, and it rings. It is another bucket. It has a dent in it, and a patch, and a patch on the patch. Hesta has folded her cloak and put it inside. She moves it closer to her own feet.`,
            ask: 'Do you take that everywhere?',
            tell: `"People walk off with them," says Hesta. She lifts the bucket into her lap and runs her thumb around the patch. "You put a bucket down for one minute, and somebody is keeping a hen in it. I had thirty, before this. I have got twenty-one. Two of those are hats."`,
            more: { ask: 'What makes a good bucket?', tell: `Hesta turns it upside down, and knocks on the bottom, and listens. Then she looks at you. "Somebody on the other end of it," she says.` }
        },
        {   // 3. How she came to be in charge
            start: `A man comes to the table to ask Hesta where the sand goes. She tells him. A woman comes to ask who has the ladder. She tells her. When they have gone, Hesta lets out a breath. "Everybody has got the idea that I was chosen," she says. "As if there had been a meeting."`,
            ask: 'So who put you in charge?',
            tell: [
                `"It was four years ago, and it was the wind. We were all standing in the road, looking at it," says Hesta. "And I was cold. So I said, well, don't just STAND there. And forty people turned around, and they looked at me, and they said, what shall we do?"`,
                { face: 'soft', content: `She drinks something hot, too fast, and makes a face. "I had wanted somebody to say it to me," says Hesta.` }
            ],
            more: { ask: "Couldn't you stop?", tell: `"I tried. I told them that I was not in charge," says Hesta. "And they said, all right, who is?" Somebody calls her name from the door. She lifts one finger without turning her head. "And then I had to go and arrange it."` }
        },
        {   // 4. Someone she could not carry
            at: ['lantern', 'situp'], serious: true,
            start: `The room has gone quiet. Hesta has both hands around her mug, and she is looking at the stairs. There are children asleep on them, all the way up, under coats. You can see her lips move. She is counting.`,
            ask: 'Are they all there?',
            tell: [
                `"These are," says Hesta. She counts them again, with one finger this time. "There was a house in Rope Street, that time with the wind. The stairs had gone, and there were three of them up there. And I have got two arms."`,
                { face: 'soft', content: `She puts the mug down. "I said that I would come back," she says. "I did. I was quick. I was really very quick." She turns her hands over, and looks at both sides of them.` },
                { face: 'soft', content: `On the stairs a child rolls over, and Hesta does not breathe until it is still. "So now I bring a bucket for each of them," she says. "And then there is nothing to choose."` }
            ],
            more: {
                ask: 'Nobody could have carried three',
                tell: `Hesta gives you a small, polite smile. "No," she says. "Everybody tells me that. It is very kind of them. One day somebody will say it, and I am going to believe it."`,
                think: [
                    { text: 'She has left something out', suspect: 2 },
                    { text: 'She is so tired' },
                    { text: 'She has told that story before', suspect: 1 }
                ]
            }
        },
        {   // 5. Ten minutes
            at: ['situp'],
            start: `The fire is low. Hesta pushes the bread away, folds her arms on the table, and puts her head down on them. "Ten minutes," she says into her sleeve. "Wake me in ten minutes. Not eleven." She is asleep before she gets to the end of it.`,
            options: [
                {
                    text: 'Let her sleep',
                    do: { light: 2, flags: { hestaSlept: true } },
                    tell: [
                        `You sit there all night. Each time that somebody comes in at the door you shake your head at him, and he takes off his boots, and crosses the room on his toes.`,
                        `Grey light comes into the window. Hesta sits up, with a piece of bread stuck to her face. "What burned down?" she says.\\n\\n<<"Nothing.">>\\n\\n"Nothing?" says Hesta. "Nothing at ALL?" She looks almost insulted.`
                    ]
                },
                {
                    text: 'Wake her after ten minutes',
                    do: { light: 1, xp: 10 },
                    tell: [
                        `You count to six hundred, because there is no clock. When you touch her shoulder she gets up all at once, like something on a string. She has the bucket in her hand before her eyes are open.`,
                        { face: 'soft', content: `"Good," says Hesta. Then she really looks at you. "You said that you would, and you did," she says. "Do you know how many people that is?"` }
                    ]
                },
                {
                    text: 'Put your coat over her', stay: true,
                    tell: `You take off your coat, and put it over her shoulders very carefully. She opens one eye. "Who is cold?" says Hesta. She is already pulling it off. "Give it to THEM."`
                }
            ]
        }
    ],

    // She likes people who shut up and pass the bread.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. You only sit beside her, and watch the fire. "Thank you," says Hesta, after a long while.`,
            `You push the bread over to her. She tears it in two, and eats one half, and pushes the other half back. Neither of you mentions it.`
        ]
    },
    tease: {
        lines: [
            `<<"I could have put that fire out with one bucket.">>\\n\\n"Good," says Hesta. "You start at five." She licks her pencil and writes it down. You are fairly sure that she was joking, and you are fairly sure that you will be there.`,
            `<<"Do you shout at people in your sleep, too?">>\\n\\n"They tell me that it is my best work," says Hesta. She does not even look up.`
        ]
    },
    hurt: `Hesta goes past you with the bread, and gives some to everybody at the table but you. She has no time for you.`,
    sorry: `Hesta looks at you, and looks at the full tub of water by the door. "Fine," she says. "Take the other end of this."`,
    drink: [
        { sound: 'glass', content: `You bring her something hot. Hesta holds it against her cheek for a while before she drinks any of it. "I had forgotten about hot," she says.` },
        { sound: 'pen', content: `"What do I owe you?" says Hesta, with her hand already in her apron. You shake your head. She does not know what to do with that. She writes it on her list anyway.` }
    ],
    turn: [
        `The door bangs, and Hesta is on her feet. It is only the cat. She sits down again, but she has gone, really.`,
        `"Right," says Hesta. She says it to herself, and it sounds like a person picking something up.`
    ],
    busy: `Hesta is bent over her list. "If it isn't on fire, it can wait," she says. "Is it on fire?"`,
    again: [
        `Hesta looks up from her list. "Still alive," she says. She means you. She sounds as if she had a small bet on it.`,
        `Hesta moves her bucket, so that you can have the good end of the bench.`,
        `Hesta comes in from the door, rubbing her arms. "Nothing is burning," she says. "I keep going out to look."`
    ],
    beat: `Hesta waits to see if you are going to say it. You don't. She pushes her hair back with her wrist, and it comes down again.`,
    hard: {
        ask: 'How did you choose?',
        tell: [
            `She does not pretend that she hasn't understood. She looks at the stairs for a long time before she answers.`,
            { face: 'soft', content: `"Two of them were screaming," says Hesta. "The third one was only looking at me. He was so quiet. So I decided that he was all right."` }
        ],
        think: [{ text: 'She chose, and she knows it', suspect: 2 }, { text: 'There was no right one', suspect: -2 }]
    },
    noticed: `Hesta bangs a bucket down in front of you. "What?" she says. "Say it, or pick up a bucket. I haven't got time for a person who stands there with a face on."`,
    wrong: `"Fine," says Hesta. "Good. That is one thing off the list." She takes out her pencil, and really does cross something off the list.`,
    away: {
        Tam: `"I left him a bucket to look at," says Hesta, and nods toward the kitchen. "He talks to them, you know. He doesn't know that I can hear."`,
        Garrick: `"If he is not in here," says Hesta, without looking up, "then somebody in the street is being told about the rings."`,
        Dunstan: `"He was at the end of the line, and he was singing," says Hesta. She checks that nobody is near. "We went twice as fast. Don't tell him that."`
    }
};
