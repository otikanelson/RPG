/**
 * Erasmus, who reads by the window. Dry, prickly, kind without showing it. He is always here, also when the room is empty.
 * The things that he tells you about the weather, the sword and the journal are in part1/tavern.js.
 */
const QUESTIONS = (g) => !g.flag('askedWeather') || !g.has('journal') || (g.flag('ninth') && !g.flag('askedSword'));

export const ERASMUS = {
    name: 'Erasmus', about: 'The man with the books', them: 'him', they: 'He',
    drinkText: 'Buy him a candle',
    questions: (g) => (QUESTIONS(g) ? [{ text: 'I have a question', next: 'ErasmusAsk' }] : []),
    moods: [
        {
            hint: 'Reading tonight',
            sight: `Erasmus is at the table by the window, with a candle and a full glass, and more books than the table was made for.`,
            open: `Erasmus holds up one finger until he has got to the end of the page. Then he puts a strip of paper in the book, and shuts it. "Yes?" he says.`
        },
        {
            hint: 'Bothered tonight',
            sight: `Somebody has put a wet hat down on one of Erasmus's books. He has been looking at it for some time, and nobody has come to get it.`,
            open: { show: 'ErasmusAgitated', content: `"Whose hat is that?" says Erasmus. "No. Don't tell me. If I know, then I will have to dislike him."` }
        },
        {
            hint: 'Lonely tonight',
            sight: `Erasmus has taken the books off the second chair, and he has pushed it out a little. He is still on the page that he was reading when you came in.`,
            open: { show: 'ErasmusSmile', content: `"Oh, is it you?" says Erasmus. "I was just about to start a new chapter. It can wait. It has waited for two hundred years."` }
        }
    ],
    face: { lines: [{ show: 'ErasmusSkeptical', content: `"You have come over here on purpose," says Erasmus. "People usually come over here to get away from the singing."` }] },

    steps: [
        {   // 1. The draft
            start: `"You are in the draft," he says. "I put the chair there so that nobody would stay."`,
            ask: 'Does it work?',
            tell: { show: 'ErasmusSmile', content: `"Not on the interesting ones," says Erasmus. He puts three books on the window ledge, one on top of another, and the candle stands up straight. "There," he says. "That is what the second volume is for. I have read it. It is better as a wall."` },
            more: { ask: 'What are you reading?', tell: `"It is about a man who goes on a very long journey to find out something that his own neighbors could have told him," says Erasmus. He looks at you, and he remembers who he is talking to. "It is not very good," he says kindly.` }
        },
        {   // 2. People who fold pages
            start: { show: 'ErasmusAgitated', content: `Erasmus is holding a book up to the candle, and he has gone white around the mouth. "Look at this," he says. "Somebody has folded the corner."` },
            ask: 'Is that so bad?',
            tell: { show: 'ErasmusAgitated', content: `"There is a strip of paper in every book on this table. I cut them myself," says Erasmus. "And a man sits down, and he reads ten pages, and he wants to go to bed. And what does he do? He breaks its EAR." He flattens the corner with his thumb. He does it for a long time, the way that you stroke a dog.` },
            more: { ask: 'I always fold mine', tell: { show: 'ErasmusSkeptical', content: `Erasmus looks at you over the top of his glasses. He moves the whole pile a little further away from you. "I am not angry," he says. "I only want to be able to see your hands."` } }
        },
        {   // 3. Why he came here to read
            start: `"You have not asked me why I don't read at home," says Erasmus. "Most people get to it by the second drink."`,
            ask: "Why don't you?",
            tell: [
                `"This is the library," says Erasmus. He puts his hand on the nearest pile. "I was the librarian. There were four thousand of them, in a house with a green door. And then there was a fire. It had a name, and I don't use it."`,
                { show: 'ErasmusSmile', content: `"There is time for one armful," he says. "You find out very quickly what you love. I was quite proud of mine, until I got outside, and I looked at which ones I had taken." He straightens them. "Three of these are about cheese."` }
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
            start: `There is one book that he never opens. It is always on the table, a little apart from the others, and tonight it is under his hand.`,
            ask: 'What is that one?',
            tell: [
                { show: 'ErasmusSmile', content: `"My wife used to read to me, because of my eyes," says Erasmus. "This was the last one. It is about a murder, in a house with too many doors. She did all of the voices. She was a terrible butler."` },
                `"She got as far as page three hundred and twelve," he says. "There are nineteen pages left. I could read them at any time. It would take me a quarter of an hour." He takes his hand off it. "And then it would be finished," says Erasmus.`
            ],
            more: {
                ask: 'I have one like that. Forty pages left',
                tell: { show: 'ErasmusSmile', content: `"And who did it?" says Erasmus.\n\n<<"The doctor.">>\n\n"It is usually the doctor," says Erasmus. You have never seen him look so happy. He pours his full glass into yours. "Don't hurry," he says.` }
            }
        },
        {   // 5. Who is it that you don't like?
            start: { show: 'ErasmusSkeptical', content: `"You read that kind of book too, so I will ask you what I would ask anybody who does," says Erasmus. He shuts his own. "Everybody in this town has got something in his pocket. Who is it that you don't like?"` },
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
                    tell: `"Then you are ahead of me," says Erasmus. "Everybody starts with somebody, and then they spend the whole book looking for the reasons. I did it. I started with the pipe." He opens his book again. "Stay there for as long as you can," he says. "It is the only good chair in the house."`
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
            `<<"Does anything ever happen in those?">>\n\n"People ask questions, and nobody answers them," says Erasmus. "I find it very true to life."`,
            { show: 'ErasmusSkeptical', content: `<<"You could fold that corner, to keep your place.">>\n\n"I know what you are doing," says Erasmus. One corner of his mouth goes up. He puts it back.` }
        ]
    },
    hurt: `Erasmus turns a page.`,
    sorry: `"Sit down," says Erasmus. "You are letting the draft in."`,
    drink: [
        `Erasmus puts the new candle next to the old one, and lights it. He can see both pages at the same time now. He reads the left one twice, just because he can.`,
        `"I never touch the drink. But this I will use," says Erasmus. He turns the candle around until he has found the best side of it.`
    ],
    turn: [
        `Erasmus has found his place again. You can tell, because you have disappeared.`,
        `"I will just finish this page," says Erasmus. It is a thick book.`
    ],
    busy: `Erasmus holds up one finger. He does not put it down again.`,
    again: [
        `Erasmus pushes the chair out for you with his foot. He does not look up.`,
        `"Page forty," says Erasmus. "It is not the gardener."`,
        `Erasmus puts a strip of paper in front of you on the table. It is for your own book. He has cut it very straight.`
    ],
    beat: `Erasmus lines up the edges of his books.`,
    hard: {
        ask: 'Who was in the library on that Sunday?',
        tell: { show: 'Erasmus', content: `"There was a girl who did the dusting. She read everything. She was not supposed to," says Erasmus. "She got out with a second armful, because I had told her that there was time. And then she went back for a third. I had not said that there was time, then. But I had said it before, you see." He puts one hand flat on the pile. "All of the good ones are hers," he says. "I took the cheese."` },
        think: [{ text: 'He let her go back in', suspect: 2 }, { text: 'He has never come out of there', suspect: -2 }]
    },
    noticed: `"You have crossed me out, or you have underlined me," says Erasmus. "I can never tell from this side." The other chair has got books on it again.`,
    wrong: { show: 'ErasmusSmile', content: `"Don't apologize," says Erasmus. He takes the books off the chair. "It was very good work. You only had the wrong man. I do it all the time."` },
    away: {
        Nan: (g) => (g.flag('spoonBack')
            ? `"She has gone to count the spoons," says Erasmus. "She came out of there singing. I had to read the same line twice."`
            : `"She has gone to count the spoons," says Erasmus. "She is always one short."`),
        Emmerich: `"It is his move," says Erasmus. He looks at the board between the books. "It has been his move since Tuesday."`,
        Tam: `"He has borrowed a book," says Erasmus. "He carried it out in both hands, like a bird."`
    }
};
