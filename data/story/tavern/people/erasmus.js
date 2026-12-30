/**
 * Erasmus, who reads in the gallery. Dry, prickly, kind without showing it. He is always here, also when everybody else is out.
 * The things that he tells you about the weather, the sword and the journal are in part1/tavern.js.
 */
const QUESTIONS = (g) => !g.flag('askedWeather') || !g.has('journal') || (g.flag('ninth') && !g.flag('askedSword'));

export const ERASMUS = {
    name: 'Erasmus', about: 'The man with the books', them: 'him', they: 'He',
    faces: {}, stands: 'erasmus-book',        // he has five pictures of his own: show: 'ErasmusSmile' (systems/VisualAssets.js)
    drinkText: 'Buy him a candle',
    questions: (g) => (QUESTIONS(g) ? [{ text: 'I have a question', next: 'ErasmusAsk' }] : []),
    face: { show: 'ErasmusSkeptical', content: `Up in the gallery, a bald man in small round glasses is sitting behind a wall of books. He reads to the end of his line before he looks up. "You have come up here on purpose," says Erasmus. "People usually come up here to get away from the singing."` },

    steps: [
        {   // 1. The draft
            start: `You sit down in the only empty chair. Cold air runs across the back of your neck, and the candle leans over sideways. "You are in the draft," says Erasmus, still reading. "I put the chair there so that nobody would stay."`,
            ask: 'Does it work?',
            tell: { show: 'ErasmusSmile', content: `Erasmus looks at you over the top of the page. "Not on the interesting ones," he says. He puts three books on the window ledge, one on top of another, and the candle stands up straight. "There," he says. "That is what the second volume is for. I have read it. It is better as a wall."` },
            more: { ask: 'What are you reading?', tell: `He shuts the book on one finger, and reads the back of it to himself. "It is about a man who goes on a very long journey to find out something that his own neighbors could have told him," says Erasmus. Then he looks at you, and he remembers who he is talking to. "It is not very good," he says kindly.` }
        },
        {   // 2. People who fold pages
            start: { show: 'ErasmusAgitated', content: `Erasmus is holding a book up to the candle, and he has gone white around the mouth. "Look at this," he says. "Somebody has folded the corner."` },
            ask: 'Is that so bad?',
            tell: { show: 'ErasmusAgitated', content: `"There is a strip of paper in every book on this table. I cut them myself," says Erasmus. "And a man sits down, and he reads ten pages, and he wants to go to bed. And what does he do? He breaks its EAR." He flattens the corner with his thumb. He does it for a long time, the way that you stroke a dog.` },
            more: { ask: 'I always fold mine', tell: { show: 'ErasmusSkeptical', content: `Erasmus looks at you over the top of his glasses. He moves the whole pile a little further away from you. "I am not angry," he says. "I only want to be able to see your hands."` } }
        },
        {   // 3. Why he came here to read
            start: `Erasmus is putting his books into piles, with all the backs facing him. He does it without hurrying. "You have not asked me why I don't read at home," he says, and sets the last one down. "Most people get to it by the second drink."`,
            ask: "Why don't you?",
            tell: [
                `Erasmus puts his hand on the nearest pile. "This is the library," he says.`,
                { show: 'ErasmusWarning', content: `He takes off his glasses and holds them in his lap. "I was the librarian. There were four thousand of them, in a house with a green door. And then there was a fire. It had a name, and I don't use it."` },
                { show: 'ErasmusSmile', content: `He hooks the glasses back over his ears. "There is time for one armful," says Erasmus. "You find out very quickly what you love. I was quite proud of mine, until I got outside, and I looked at which ones I had taken." He straightens them. "Three of these are about cheese."` }
            ],
            more: {
                ask: 'Was there anybody else in there?',
                tell: { show: 'ErasmusWarning', content: `"It was a Sunday," says Erasmus. He turns a page. He had not finished the last one.` },
                think: [
                    { text: 'That was not an answer', suspect: 2 },
                    { text: "He doesn't want to talk about it, and that is fine" },
                    { text: 'He turned that page too soon', suspect: 1 }
                ]
            }
        },
        {   // 4. The book that he has never finished
            at: ['alone'], serious: true,
            start: `The house has gone quiet, and Erasmus has not turned a page for a long time. One book is always on the table, a little apart from the others, and he never opens it. Tonight it is under his hand.`,
            ask: 'What is that one?',
            tell: [
                { show: 'ErasmusSmile', content: `He moves his thumb along the edge of the cover. "My wife used to read to me, because of my eyes," says Erasmus. "This was the last one. It is about a murder, in a house with too many doors. She did all of the voices. She was a terrible butler."` },
                `"She got as far as page three hundred and twelve," he says. "There are nineteen pages left. I could read them at any time. It would take me a quarter of an hour." He takes his hand off it. "And then it would be finished," says Erasmus.`
            ],
            more: {
                ask: "Don't you want to know who did it?",
                tell: { show: 'ErasmusWarning', content: `Erasmus puts his hand back on the cover. "I would know, then," he says. "And she wouldn't."` }
            }
        },
        {   // 5. Who is it that you don't like?
            start: { show: 'ErasmusSkeptical', content: `Erasmus shuts his book, although he is only in the middle of a chapter. He looks down over the rail at the room, and then at you. "Let me ask you something," he says quietly. "Everybody in this town has got something in his pocket. Who is it that you don't like?"` },
            options: [
                {
                    text: 'The Keeper',
                    do: { suspect: { "V'ial Imdall": 1 } },
                    tell: { show: 'ErasmusWarning', content: `"Good. Now tell me why, and don't use the word smile," says Erasmus. He waits. "It is harder than you would expect, isn't it? All that I have got is a man who can't swim, and a long swim. It is a very bad feeling, not to like somebody who has only ever been kind to you." He taps the table. "Write it down. It may only be the pipe."` }
                },
                {
                    text: 'You',
                    do: { suspect: { Erasmus: 1 } },
                    tell: { show: 'ErasmusSmile', content: `"ME," says Erasmus. He is delighted. "Of course. I give you something to write in, and I tell you what belongs in it. I would look at me very hard." He turns the candle, so that it shines on his own face. "Well?" he says. "Go on. Look."` }
                },
                {
                    text: 'Nobody. Not yet',
                    tell: `Erasmus gives a slow nod. "Then you are ahead of me," he says. "Everybody starts with somebody, and then they spend the whole book looking for the reasons. I did it. I started with the pipe." He opens his book again. "Stay there for as long as you can," he says. "It is the only good chair in the house."`
                }
            ]
        }
    ],

    // Two people reading, or one reading and one not talking, is the best evening that he knows.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. Erasmus reads for a while, and you look at the fire. At the bottom of the page he moves the candle, so that it is between the two of you.`,
            `You sit there, and he reads. Somebody laughs on the stairs. After a time he turns the book a little, so that you can see the pictures.`
        ]
    },
    tease: {
        lines: [
            `<<"Does anything ever happen in those?">>\n\n"People ask questions, and nobody answers them," says Erasmus, and turns over. "I find it very true to life."`,
            { show: 'ErasmusSkeptical', content: `<<"You could fold that corner, to keep your place.">>\n\n"I know what you are doing," says Erasmus. One corner of his mouth goes up. He puts it back.` }
        ]
    },
    hurt: `You stand beside the table. Erasmus does not look up. He turns a page.`,
    sorry: `Erasmus reads to the end of the line. Then he pushes the other chair out with his foot. "Sit down," he says. "You are letting the draft in."`,
    drink: [
        `You set a new candle on the table. Erasmus puts it next to the old one, and lights it. He can see both pages at the same time now. He reads the left one twice, just because he can.`,
        `"I never touch the drink. But this I will use," says Erasmus. He turns the candle around until he has found the best side of it.`
    ],
    turn: [
        `Erasmus has found his place again. You can tell, because you have disappeared.`,
        `"I will just finish this page," says Erasmus. It is a thick book.`
    ],
    busy: `Erasmus holds up one finger. He does not put it down again.`,
    again: [
        `Erasmus pushes the chair out for you with his foot. He does not look up.`,
        `"Chapter nine," says Erasmus. "They are washing the rind."`,
        `Erasmus puts a strip of paper in front of you on the table. It is for your own book. He has cut it very straight.`
    ],
    beat: `Erasmus lines up the edges of his books.`,
    hard: {
        ask: 'Who was in the library on that Sunday?',
        tell: { show: 'ErasmusWarning', content: `Erasmus takes a long time to shut the book. "There was a girl who did the dusting. She read everything. She was not supposed to," says Erasmus. "She got out with a second armful, because I had told her that there was time. And then she went back for a third. I had not said that there was time, then. But I had said it before, you see." He puts one hand flat on the pile. "All of the good ones are hers," he says. "I took the cheese."` },
        think: [{ text: 'He let her go back in', suspect: 2 }, { text: 'He has never come out of there', suspect: -2 }]
    },
    noticed: `Erasmus has put books on the other chair again. "You have crossed me out, or you have underlined me," says Erasmus. "I can never tell from this side."`,
    wrong: { show: 'ErasmusSmile', content: `"Don't apologize," says Erasmus. He takes the books off the chair. "It was very good work. You only had the wrong man. I do it all the time."` },
    away: {
        Emmerich: `"It is his move," says Erasmus. He looks at the board between the books. "It has been his move since Tuesday."`,
        Tam: `"He has borrowed a book," says Erasmus. "He carried it out in both hands, like a bird."`
    }
};
