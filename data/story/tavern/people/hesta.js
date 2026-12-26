/** Hesta, who runs the buckets. You know her from the square (part1/hesta.js). She comes in late, and she never takes off her cloak. */
export const HESTA = {
    name: 'Hesta', about: 'She runs the buckets', them: 'her', they: 'She',
    drinkText: 'Get her something hot',
    moods: [
        {
            hint: 'Giving orders tonight',
            sight: `Hesta is standing at the bar with her cloak on, pointing at people. The ones that she points at get up.`,
            open: `"You," says Hesta. "Good. Hold this." It is a list. She takes it back, and crosses something out, and gives it to you again.`
        },
        {
            hint: 'Worn out tonight',
            sight: `Hesta is asleep with her eyes open. There is a bucket between her feet, the way that other people bring a dog.`,
            open: `"Don't be nice to me," says Hesta. "I will only lie down on the floor."`
        },
        {
            hint: 'Laughing at last',
            sight: `Somebody by the door is laughing so hard that she has had to put down her bucket. It takes you a moment to see that it is Hesta. You had not known that she could.`,
            open: `"Don't ask me," says Hesta. She wipes her eyes with her wrist. "It was the baker's trousers. You would have had to be there. HE wasn't. It was only the trousers."`
        }
    ],
    face: `Hesta looks at you across the table, the way that you look at a house where you once put out a fire. "You look better, sitting up," she says. Then she hears herself. "Eat something," says Hesta.`,

    steps: [
        {   // 1. Sit down before you fall down
            start: `"Sit down before you fall down," says Hesta. She says it to you, and to the man behind you, and to a coat.`,
            ask: 'When did YOU last sit down?',
            tell: `She has to think. "What is today?" says Hesta. You don't know either. "Then it was the day before that." She sits down on the edge of the bench, with her back straight, like somebody who is only waiting for a cart. "I can't do it properly any more," she says. "If I lean back, somebody shouts fire."`,
            more: { ask: 'Lean back. I will listen for you', tell: `She looks at you as if it might be a trick. Then she leans back. She gets as far as four. "What was that?" says Hesta.` }
        },
        {   // 2. Buckets
            start: `There is a bucket under the table. It has a dent in it, and a patch, and a patch on the patch. She has got one foot on it.`,
            ask: 'Do you take that everywhere?',
            tell: `"People walk off with them," says Hesta. "You put a bucket down for one minute, and somebody is keeping a hen in it. I had thirty, before this. I have got nineteen. Two of those are hats."`,
            more: { ask: 'What makes a good bucket?', tell: `"Somebody on the other end of it," says Hesta.` }
        },
        {   // 3. How she came to be in charge
            start: `"Everybody has got the idea that I was chosen," says Hesta. "As if there had been a meeting."`,
            ask: 'So who put you in charge?',
            tell: `"It was four years ago, and it was the wind. We were all standing in the road, looking at it," says Hesta. "And I was cold. So I said, well, don't just STAND there. And forty people turned around, and they looked at me, and they said, what shall we do?" She drinks something hot, too fast. "I had wanted somebody to say it to me," she says.`,
            more: { ask: "Couldn't you stop?", tell: `"I tried. I told them that I was not in charge," says Hesta. "And they said, all right, who is? And then I had to go and arrange it."` }
        },
        {   // 4. Someone she could not carry
            start: `Hesta has got both hands around her mug, and she is looking at the stairs. There are children asleep on them, all the way up. You can see her lips move. She is counting.`,
            ask: 'Are they all there?',
            tell: [
                `"These are," says Hesta. She counts them again. "There was a house in Rope Street, that time with the wind. The stairs had gone, and there were three of them up there. And I have got two arms."`,
                `She puts the mug down. "I said that I would come back," she says. "I did. I was quick. I was really very quick." She looks at her hands, on both sides. "So now I bring a bucket for each of them," says Hesta. "And then there is nothing to choose."`
            ],
            more: {
                ask: 'Nobody could have carried three',
                tell: `"No," says Hesta. "Everybody tells me that. It is very kind of them. One day somebody will say it, and I am going to believe it."`,
                think: [
                    { text: 'She has left something out', suspect: 2 },
                    { text: 'She is so tired' },
                    { text: 'She has told that story before', suspect: 1 }
                ]
            }
        },
        {   // 5. Ten minutes
            start: `"Ten minutes," says Hesta. She has put her head down on the table, next to the bread. "Wake me in ten minutes. Not eleven." She is asleep before she gets to the end of it.`,
            options: [
                {
                    text: 'Let her sleep',
                    do: { light: 2, flags: { hestaSlept: true } },
                    tell: [
                        `You sit there all night. Each time that somebody comes in at the door you shake your head at him, and he takes off his boots.`,
                        `In the morning she sits up, with a piece of bread stuck to her face. "What burned down?" says Hesta.\n\n<<"Nothing.">>\n\n"Nothing?" she says. "Nothing at ALL?" She looks almost insulted.`
                    ]
                },
                {
                    text: 'Wake her after ten minutes',
                    do: { light: 1, xp: 10 },
                    tell: `You count to six hundred, because there is no clock. When you touch her shoulder she gets up, all at once, like something on a string. She has the bucket in her hand before her eyes are open. "Good," says Hesta. Then she really looks at you. "You said that you would, and you did," she says. "Do you know how many people that is?"`
                },
                {
                    text: 'Put your coat over her', stay: true,
                    tell: `You put your coat over her, very carefully. She opens one eye. "Who is cold?" says Hesta. "Give it to THEM."`
                }
            ]
        }
    ],

    // She likes people who shut up and pass the bread.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. "Thank you," says Hesta, after a while.`,
            `You push the bread over to her. She eats it. Neither of you mentions it.`
        ]
    },
    tease: {
        lines: [
            `<<"I could have put that fire out with one bucket.">>\n\n"Good," says Hesta. "You start at five." She writes it down. You are fairly sure that she was joking, and you are fairly sure that you will be there.`,
            `<<"Do you shout at people in your sleep, too?">>\n\n"They tell me that it is my best work," says Hesta.`
        ]
    },
    hurt: `Hesta has got no time for you.`,
    sorry: `"Fine," says Hesta. "Take the other end of this."`,
    drink: [
        `Hesta holds it against her face for a while before she drinks any of it. "I had forgotten about hot," she says.`,
        `"What do I owe you?" says Hesta. You shake your head. She does not know what to do with that. She writes it on her list anyway.`
    ],
    turn: [
        `Somebody opens the door, and Hesta is on her feet. It is only the cat. She sits down again, but she has gone, really.`,
        `"Right," says Hesta. She says it to herself, and it sounds like a person picking something up.`
    ],
    busy: `"If it isn't on fire, it can wait," says Hesta. "Is it on fire?"`,
    again: [
        `"Still alive," says Hesta. She means you. She sounds as if she had a small bet on it.`,
        `Hesta moves her bucket, so that you can have the good end of the bench.`,
        `"Nothing is burning," says Hesta. "I keep going out to look."`
    ],
    beat: `Hesta pulls her cloak tighter around her.`,
    hard: {
        ask: 'How did you choose?',
        tell: `She does not pretend that she hasn't understood. "Two of them were screaming," says Hesta. "The third one was only looking at me. He was so quiet. So I decided that he was all right."`,
        think: [{ text: 'She chose, and she knows it', suspect: 2 }, { text: 'There was no right one', suspect: -2 }]
    },
    noticed: `"What?" says Hesta. "Say it, or pick up a bucket. I haven't got time for a person who stands there with a face on."`,
    wrong: `"Fine," says Hesta. "Good. That is one thing off the list." She really does cross something off the list.`,
    away: {
        Tam: `"I left him a bucket to look at," says Hesta. "He talks to them, you know. He doesn't know that I can hear."`,
        Garrick: `"If he is not in here, then somebody in the street is being told about the rings," says Hesta.`,
        Dunstan: `"He was at the end of the line, and he was singing," says Hesta. "We went twice as fast. Don't tell him that."`
    }
};
