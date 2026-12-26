/** Sir Emmerich, the king's man. Correct, sad, dry. He says that the Duke died eleven years ago; Nan says twelve. */
export const EMMERICH = {
    name: 'Sir Emmerich', about: "The king's man", them: 'him', they: 'He',
    moods: [
        {
            hint: 'Stiff tonight',
            sight: `In the corner there is an old soldier in a red cloak. Sir Emmerich has one bottle in front of him, and one glass, and an empty stool on each side.`,
            open: `"Good evening," says Sir Emmerich. He says it as if there were somebody behind you who might be listening.`
        },
        {
            hint: 'Remembering tonight',
            sight: `Sir Emmerich has his head on his fist. The glass in front of him is full, and it has been full for a long time.`,
            open: `You have to say his name twice. "I beg your pardon," says Sir Emmerich. "I was on duty."`
        },
        {
            hint: 'Almost smiling tonight',
            sight: `Sir Emmerich is sitting very straight, and there is an egg on the table in front of him. He is looking at it with something that is nearly a smile.`,
            open: `"Do sit down," says Sir Emmerich. "I have had some news from the hens."`
        }
    ],
    face: `Sir Emmerich looks at you, and all of his buttons seem to come to attention by themselves. "Ah," he says. "I was told that it was not you. One is told a great many things." He bows, a little lower than you would for a stranger. "Then we have not met," says Sir Emmerich. "I am sorry about that. I would have liked to say good evening to him."`,

    steps: [
        {   // 1. He stands up when you sit down
            start: `He gets to his feet when you sit down. You get up again, because it seems rude not to. He waits. You wait. It could go on like this until the morning.`,
            ask: 'Please, sit down',
            tell: `"After you," says Sir Emmerich. In the end you both do it at the same time, slowly, holding on to the table, like two people getting into a cold bath. "There," he says. "That was very nearly correct."`,
            more: { ask: 'Do you do that for everybody?', tell: `"I did it for a king," says Sir Emmerich. "It would be odd to do less for people who have done something."` }
        },
        {   // 2. The hens
            start: `"May I ask you something about hens?" says Sir Emmerich. He has clearly been building up to it.`,
            ask: "I don't know anything about hens",
            tell: `"Nobody does," says Sir Emmerich. "I still go to work, you see. I put this on in the morning. There isn't a chair any more, so I stand in the yard. At first they were afraid of me. And now, when I stand to attention, they form a line." He turns his glass around, once. "I did not teach them. I want to be quite clear about that."`,
            more: { ask: 'Are they any good?', tell: `"The brown one drags her foot," says Sir Emmerich. "But she has heart."` }
        },
        {   // 3. The king's chair. Eleven years
            start: `"You will have heard what they call him," says Sir Emmerich. "The true king of Orlenmark. In here they say it when somebody falls off a stool." He does not seem to be angry about it. "Halvard. I stood behind his chair for nineteen years."`,
            ask: 'What happened to him?',
            tell: [
                { note: 'eleven', content: `"It was eleven years ago. There was a storm over the roof, the worst that I have seen. He got up from his supper," says Sir Emmerich, "and he went out on the balcony, in front of everybody, and he ordered it to go away."` },
                `"And it did," he says. "It took the balcony with it." He puts his hand flat on the table, as if he were making sure of it. "They looked for somebody else, for a while. Everyone thought that someone was seeing to it. And then it was spring."`
            ],
            more: {
                ask: 'Where were you?',
                tell: `"I was holding the door for him," says Sir Emmerich.`,
                think: [
                    { text: 'He let it happen', suspect: 2 },
                    { text: 'He was only doing his job' },
                    { text: 'He wanted me to ask him that', suspect: 1 }
                ]
            }
        },
        {   // 4. What he would have said, if anybody had asked him
            start: `"Nineteen years," says Sir Emmerich. He is not really talking to you. "And in all that time nobody ever once turned around."`,
            ask: 'What would you have said?',
            tell: [
                `He thinks about it for a long time. He looks at it from all sides, like something that has been in a drawer.`,
                `"I would have said, come inside, sir," says Sir Emmerich. "It is cold, and your soup is on the table, and it is only weather." He moves the glass a little further away from him. "I had it ready. I had practiced it, on the stairs. And then he said, the door, Emmerich. So I opened the door."`
            ],
            more: { ask: 'Would he have listened?', tell: `"No," says Sir Emmerich. "But he would have been told."` }
        },
        {   // 5. An order
            start: `"I wonder if you would do something for me," says Sir Emmerich. He has stood up. He has done up his top button. "It is a foolish thing. It is only that nobody has given me an order in eleven years."`,
            options: [
                {
                    text: 'Stand guard on the door tonight',
                    // Whatever was waiting in the lane has gone: nothing finds you on your next trip.
                    do: (g) => { g.roads.justMet = true; return { flags: { emmerichOrder: 'guard' } }; },
                    tell: [
                        `"Sir," says Sir Emmerich. He is at the door before you have finished the word.`,
                        `He stands there all night, with the rain coming in on one side of him. Nothing comes up the lane. In the morning there are marks in the mud, quite large ones. They get as far as the step, and then they go away again.`
                    ]
                },
                {
                    text: 'Eat your supper. All of it',
                    do: { light: 1, flags: { emmerichOrder: 'supper' } },
                    tell: `"Sir," says Sir Emmerich. He sits down, and he picks up his spoon. He eats everything in the bowl. He even eats the last potato. Somewhere behind you, in the kitchen, somebody drops a plate.`
                },
                {
                    text: 'Stand down',
                    do: { light: 1, flags: { emmerichOrder: 'down' } },
                    tell: `For a moment he does not move. Then he undoes the red cloak, and he folds it, and he puts it on the empty stool. He looks a good deal smaller without it. "I had wondered what it would be like," says Sir Emmerich. He puts a hand on his own shoulder, as if something were missing. "It is rather drafty," he says.`
                }
            ]
        }
    ],

    // Silence is the best thing that you can give him.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. Sir Emmerich bends his head. It was, apparently, the correct thing to say.`,
            `The two of you sit and look straight in front of you. After a while you notice that you are sitting up straighter. He has noticed too.`
        ]
    },
    tease: {
        lines: [
            `<<"Do the hens salute you?">>\n\n"Only the officers," says Sir Emmerich. His face does not move at all.`,
            `<<"Is that cloak heavy, or is it only you?">>\n\nSir Emmerich looks at his sleeve. "It is wet," he says. "It has been wet since the spring. One gets used to carrying it."`
        ]
    },
    hurt: `Sir Emmerich looks at the wall behind you, very politely.`,
    sorry: `"It is forgotten," says Sir Emmerich.`,
    drink: [
        `Sir Emmerich stands up to receive it. "You are very kind," he says. He pours half of it into your mug, exactly half, and he holds them side by side to check.`,
        `"To absent company," says Sir Emmerich. He does not look at the stool on his left. He does not look at the one on his right, either.`
    ],
    turn: [
        `"I must not keep you from your duties," says Sir Emmerich. It is his way of closing a door.`,
        `Sir Emmerich looks into his glass, as if there were something at the bottom of it that needed guarding.`
    ],
    busy: `Sir Emmerich lifts one finger from the glass. It means, not now, and it means it very politely.`,
    again: [
        `Sir Emmerich nods to you, very correctly, as if you were on parade.`,
        `Sir Emmerich is on his feet before you have found the chair.`,
        `"Nothing to report," says Sir Emmerich.`
    ],
    beat: `Sir Emmerich turns his glass around, once.`,
    hard: {
        ask: 'Why did you open the door for him?',
        tell: `"He said please," says Sir Emmerich. "In nineteen years he had never said it. Not to the king, and not to the surgeon." He looks at the hand that did it. "I was so surprised," he says, "that I did it quite quickly."`,
        think: [{ text: 'He wanted him to go out there', suspect: 2 }, { text: 'He would have opened any door', suspect: -2 }]
    },
    noticed: `"You are watching me," says Sir Emmerich. "I don't mind it. I would have put somebody there to watch me a long time ago." He does not get up for you, though. It is a small thing. Everybody at the next table has seen it.`,
    wrong: `Sir Emmerich gets to his feet, which is how you know.`,
    away: {
        Nan: `"Madam has retired," says Sir Emmerich. He has stacked up his own bowl, and the bowls of four other people, in order of size.`,
        Tam: `"He has taken my strap away to look at it," says Sir Emmerich. "He looked at it as if it were ill."`,
        Hesta: `"She is out there in it," says Sir Emmerich. "I offered to go. She gave me a look. I have been dismissed by kings who were less clear."`
    }
};
