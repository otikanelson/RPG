/** Sir Emmerich, the king's man. Correct, sad, dry. He says that the Duke died eleven years ago; Nan says twelve. */
export const EMMERICH = {
    name: 'Sir Emmerich', about: "The king's man", them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'almost', soft: 'remembering' }, stands: 'emmerich-rain',
    face: `A thin man in a wet red cloak is standing very straight by the wall. He looks at you, and all of his buttons seem to come to attention by themselves. "Ah," says Sir Emmerich. "I was told that it was not you. One is told a great many things." He bows, a little lower than you would for a stranger. "Then we have not met. I am sorry about that. I would have liked to say good evening to him."`,

    steps: [
        {   // 1. The hens
            start: `Sir Emmerich has been standing beside you for some time. He clears his throat, and looks about to see that nobody is listening. "May I ask you something about hens?" he says. He has clearly been building up to it.`,
            ask: "I don't know anything about hens",
            tell: [
                `"Nobody does," says Sir Emmerich. He brushes the rain from his sleeve. "I still go to work, you see. I put this on in the morning. There isn't a chair any more, so I stand in the yard."`,
                { face: 'soft', content: `"At first they were afraid of me. And now, when I stand to attention, they form a line." He turns his glass around, once. "I did not teach them. I want to be quite clear about that."` }
            ],
            more: { ask: 'Are they any good?', tell: `Sir Emmerich gives the question real thought. "The brown one drags her foot," he says. "But she has heart."` }
        },
        {   // 2. There is only one stool
            start: `You both reach the last free stool at the same moment. Sir Emmerich draws back his hand. He looks at the stool, and then at you, and waits. You wait. It could go on like this until the morning.`,
            ask: 'Please, sit down',
            tell: `"After you," says Sir Emmerich. In the end you each take half of it. You both do it at the same time, slowly, holding on to the wall, like two people who are getting into a cold bath. "There," he says, staring straight ahead, with his shoulder against yours. "That was very nearly correct."`,
            more: { ask: 'Do you do that for everybody?', tell: `"I did it for a king," says Sir Emmerich. He does not turn his head. "It would be odd to do less for people who have done something."` }
        },
        {   // 3. The king's chair. Eleven years
            start: `Across the room a man falls off his stool, and his friends stand over him and shout, "Long live the true king!" Sir Emmerich watches them. "You will have heard what they call him," he says. He does not seem to be angry about it. "Halvard. I stood behind his chair for nineteen years."`,
            ask: 'What happened to him?',
            tell: [
                { face: 'soft', note: 'eleven', content: `"It was eleven years ago. There was a storm over the roof, the worst that I have seen. He got up from his supper," says Sir Emmerich, "and he went out on the balcony, in front of everybody, and he ordered it to go away."` },
                { face: 'soft', sound: 'timber', content: `The wind shakes the shutters. He waits until it has finished. "And it did," he says. "It took the balcony with it."` },
                { face: 'soft', content: `He puts his hand flat on the table, as if he were making sure of it. "They looked for somebody else, for a while. Everyone thought that someone was seeing to it. And then it was spring."` }
            ],
            more: {
                ask: 'Where were you?',
                tell: `"I was holding the door for him," says Sir Emmerich. He says it in the same voice as everything else, and looks down into his glass.`,
                think: [
                    { text: 'He let it happen', suspect: 2 },
                    { text: 'He was only doing his job' },
                    { text: 'He wanted me to ask him that', suspect: 1 }
                ]
            }
        },
        {   // 4. What he would have said, if anybody had asked him
            serious: true,
            start: `The candle between you has burned low. Sir Emmerich has not moved for some time. "Nineteen years," he says. He is not really talking to you. "And in all that time nobody ever once turned around."`,
            ask: 'What would you have said?',
            tell: [
                `He thinks about it for a long time. He looks at it from all sides, like something that has been in a drawer.`,
                { face: 'soft', content: `"I would have said, come inside, sir," says Sir Emmerich. "It is cold, and your soup is on the table, and it is only weather."` },
                { face: 'soft', content: `He moves the glass a little further away from him. "I had it ready. I had practiced it, on the stairs. And then he said, the door, Emmerich. So I opened the door."` }
            ],
            more: { ask: 'Would he have listened?', tell: `"No," says Sir Emmerich. The corner of his mouth moves. "But he would have been told."` }
        },
        {   // 5. An order
            start: `Sir Emmerich stands up. He does up his top button, and pulls his cloak straight, and turns to face you. "I wonder if you would do something for me," he says. "It is a foolish thing. It is only that nobody has given me an order in eleven years."`,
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
                    tell: `"Sir," says Sir Emmerich. He sits down, and picks up his spoon. He eats everything in the bowl, without stopping, with a straight back. He even eats the last potato. Somewhere behind you, in the kitchen, somebody drops a plate.`
                },
                {
                    text: 'Stand down',
                    do: { light: 1, flags: { emmerichOrder: 'down' } },
                    tell: [
                        `For a moment he does not move. Then he undoes the red cloak, folds it into a square, and puts it on the empty stool. He looks a good deal smaller without it.`,
                        { face: 'soft', content: `"I had wondered what it would be like," says Sir Emmerich. He puts a hand on his own shoulder, as if something were missing. "It is rather drafty," he says.` }
                    ]
                }
            ]
        }
    ],

    // Silence is the best thing that you can give him.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. Sir Emmerich looks at you sideways, and bends his head. It was, apparently, the correct thing to say.`,
            `The two of you sit and look straight in front of you. After a while you notice that you are sitting up straighter. He has noticed too.`
        ]
    },
    tease: {
        lines: [
            `<<"Do the hens salute you?">>\n\n"Only the officers," says Sir Emmerich. His face does not move at all.`,
            `<<"Is that cloak heavy, or is it only you?">>\n\nSir Emmerich lifts his arm and looks at the sleeve, which drips. "It is wet," he says. "It has been wet since the spring. One gets used to carrying it."`
        ]
    },
    hurt: `Sir Emmerich looks at the wall just behind your head, very politely.`,
    sorry: `Sir Emmerich brings his eyes back to you. "It is forgotten," he says.`,
    drink: [
        { sound: 'glass', content: `Sir Emmerich stands up to receive it. "You are very kind," he says. He pours half of it into your mug, exactly half, and holds them side by side to check.` },
        { sound: 'glass', content: `"To absent company," says Sir Emmerich, and lifts it. He does not look at the stool on his left. He does not look at the one on his right, either.` }
    ],
    turn: [
        `Sir Emmerich rises an inch from his seat. "I must not keep you from your duties," he says. It is his way of closing a door.`,
        `Sir Emmerich looks into his glass, as if there were something at the bottom of it that needed guarding.`
    ],
    busy: `Sir Emmerich lifts one finger from the glass. It means, not now, and it means it very politely.`,
    again: [
        `Sir Emmerich sees you and nods, very correctly, as if you were on parade.`,
        `Sir Emmerich is on his feet before you have found the chair.`,
        `"Nothing to report," says Sir Emmerich, without being asked.`
    ],
    beat: `Sir Emmerich does not ask. He turns his glass around, once.`,
    hard: {
        ask: 'Why did you open the door for him?',
        tell: [
            `"He said please," says Sir Emmerich.`,
            { face: 'soft', content: `"In nineteen years he had never said it. Not to the king, and not to the surgeon." He looks at the hand that did it, and turns it over. "I was so surprised," says Sir Emmerich, "that I did it quite quickly."` }
        ],
        think: [{ text: 'He wanted him to go out there', suspect: 2 }, { text: 'He would have opened any door', suspect: -2 }]
    },
    noticed: `"You are watching me," says Sir Emmerich. "I don't mind it. I would have put somebody there to watch me a long time ago." He does not get up for you, though. It is a small thing. Everybody at the next table has seen it.`,
    wrong: `Sir Emmerich gets to his feet, which is how you know.`,
    away: {
        Tam: `"He has taken my strap away to look at it," says Sir Emmerich, and holds up his empty belt. "He looked at it as if it were ill."`,
        Hesta: `"She is out there in it," says Sir Emmerich, with his eyes on the window. "I offered to go. She gave me a look. I have been dismissed by kings who were less clear."`
    }
};
