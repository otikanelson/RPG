/** The gallery, up under the noise: Erasmus, five children and a dog, and a very slow game. */
export const IN_THE_GALLERY = [
    {
        id: 'children', who: ['Erasmus'], room: 'gallery', spot: 'coat', parts: ['early'], weight: 2,
        doing: 'Reading to the children', cast: ['erasmus-children'], leave: '(Go away on your toes)',
        nights: [
            {
                look: `At the top of the stairs there is a window, and a candle, and Erasmus. There are also five children and a dog. They are sitting on his coat.\n\n"'...and the rind should be firm,'" Erasmus reads, "'but not hard.'"\n\nThe children hold their breath.`,
                choices: [
                    { text: 'Is that the book about cheese?', cheer: 4, tell: `"SHH!" says the smallest one. "They are going to CUT it."` },
                    { text: 'You should do the voices', cheer: 6, tell: [`"There are no voices," says Erasmus. "It is cheese."\n\nThe children look at you. So you sit down, and you do the cheese. Nobody will let you stop for twenty minutes.`, { show: 'ErasmusSmile', content: `"That was not bad," says Erasmus afterwards, when the coat is empty. "The blue one was a little loud."` }] }
                ],
                again: `They have got to chapter four. It is about knives.`
            },
            {
                look: `Tonight it is the book about drains. There are nine children on the coat, and a man who says that he is only waiting for his wife. "'The second pipe,'" Erasmus reads, "'joins the first pipe on the left.'" Somebody gasps.`,
                choices: [
                    { text: 'What does the third pipe do?', cheer: 4, tell: `"DON'T TELL HIM!" says the smallest one to all of the others.` },
                    { text: '(Sit down on the coat)', do: { heal: 10 }, tell: `There is a bit of sleeve free. Somebody leans on you straight away, and goes to sleep. It is about drains, and it is warm, and for four whole chapters nothing is your job.` }
                ],
                again: `The man's wife has come. She is sitting on the coat, too.`
            },
            {
                look: `"I can't find the place," says Erasmus. He has lost his glasses. They are on top of his head. Nobody is telling him. All five children have got their hands over their mouths, and the dog is looking at the ceiling.`,
                choices: [
                    { text: 'Have you looked on the floor?', cheer: 5, tell: `He looks on the floor. A small noise comes out of the coat, like a kettle.` },
                    { text: 'They are on your head', cheer: 4, tell: { show: 'ErasmusSmile', content: `"Are they?" says Erasmus. He feels for them. "So they are," he says. He looks along the row, at one face after the other. "I was wondering," says Erasmus, "how long you could keep it up." There is another pair in his pocket. There has been the whole time.` } }
                ],
                again: `Now the dog is wearing them.`
            }
        ]
    },
    {
        id: 'board', who: ['Erasmus', 'Emmerich'], room: 'gallery', spot: 'table', parts: ['supper', 'late'], weight: 1.8,
        doing: 'Playing a very slow game', cast: ['board-game'],
        near: {
            Erasmus: { text: '(Sit down at the end of the table)', tell: [`You sit down. Nobody looks up. It is quite restful to be nobody.`, `You sit down at the end of the table. There is a cushion there now.`] },
            Emmerich: { text: "(Stand behind Sir Emmerich's chair)", tell: [`You go and stand behind Sir Emmerich's chair. He sits up. After a while he turns around, and he looks at you. "So that is what it is like," he says.`, `You stand behind his chair again. He does not turn around this time. He only moves his head by a very small amount, and it means thank you.`] }
        },
        nights: [
            {
                look: `Erasmus and Sir Emmerich are sitting on the two sides of a very small board, with one candle between them. Neither of them is moving. It feels as if you had walked into a church.`,
                choices: [
                    { text: 'Whose move is it?', cheer: 4, tell: `"His," they both say.` },
                    { text: '(Look at the board)', tell: { art: 'board', content: `There are nine pieces left on it. One of them is a button. "The real one fell into the soup," says Erasmus. "He was never the same afterwards."` } },
                    { text: 'How long does it go on?', tell: `"That depends on how it ends," says Sir Emmerich.` }
                ],
                again: `Somebody has breathed on a piece. They are discussing it.`
            },
            {
                look: `There is a piece of paper on the board tonight. It says: BACK SOON. NOBODY TOUCH ANYTHING. The two of them are standing at the window with their backs to you, and they are looking at the rain.`,
                choices: [
                    { text: '(Move one of the pieces)', cheer: 6, tell: { art: 'board', content: `You move the smallest one by a single square. When they come back they look at the board, and then they look at each other. Nobody says anything for a very long time. "Oh, that is GOOD," says Erasmus. Sir Emmerich bows to him.` } },
                    { text: "(Don't touch anything)", tell: `You put your hands behind your back. It is harder than you would have believed. Then a piece falls over, all by itself. You look at it, and it looks at you.` }
                ],
                again: `They are back. They have not noticed anything. You are nearly sure.`
            },
            {
                look: `They have changed sides. "He wanted to see it from over there," says Sir Emmerich.\n\n"It is much worse from over here," says Erasmus.`,
                choices: [
                    { text: 'Who is winning now?', tell: `They think about it. "The board," says Sir Emmerich.` },
                    { text: '(Move the candle)', cheer: 4, tell: `A shadow falls across the whole of the left side. They both lean forward. "I had not seen THAT," says Erasmus.` }
                ],
                again: `They have changed back. Each of them says that it was his idea.`
            }
        ]
    },
    {
        id: 'alone', who: ['Erasmus'], room: 'gallery', spot: 'table', parts: ['early', 'supper', 'late', 'last'], weight: 1.3,
        doing: 'Reading', cast: ['erasmus-book'],
        near: { Erasmus: { text: '(Sit down in the other chair)', tell: [`You sit down. He turns the candle a little, so that it is not in your eyes.`, `The other chair has got no books on it tonight.`] } },
        nights: [
            {
                look: `Erasmus is at the table by the window, with a candle and a full glass, and more books than the table was made for. He holds up one finger until he has got to the end of the page. Then he puts a strip of paper in the book, and shuts it. "Yes?" he says.`,
                choices: [
                    { text: '(Look at the top of the pile)', tell: `There is one about bees, and there is one about a war, and there is one about a war with bees. "That one is a novel," says Erasmus.` },
                    { text: "Isn't it too loud up here?", tell: `"I like it loud," says Erasmus. "As long as it isn't talking to ME."` }
                ],
                again: `Erasmus holds up one finger. He is still on the same page. It must be a good one.`
            },
            {
                look: [
                    `Somebody has put a wet hat down on one of Erasmus's books. He has been looking at it for some time, and nobody has come to get it.`,
                    { show: 'ErasmusAgitated', content: `"Whose hat is that?" says Erasmus. "No. Don't tell me. If I know, then I will have to dislike him."` }
                ],
                choices: [
                    { text: '(Take it away)', tell: `Erasmus lifts the book, and he holds it upside down, and he lets it drip. "It is about the desert," he says. "It will do it good."` },
                    { text: "It's the baker's", cheer: 4, tell: { show: 'ErasmusAgitated', content: `"I asked you not to tell me," says Erasmus. He shuts his eyes for a moment. "There. Now I dislike him. It is such a lot of work."` } }
                ],
                again: `The book is hanging over the rail, to dry. Every now and then a page falls on somebody.`
            },
            {
                look: [
                    `Erasmus has taken the books off the second chair, and he has pushed it out a little. He is still on the page that he was reading when you came in.`,
                    { show: 'ErasmusSmile', content: `"Oh, is it you?" says Erasmus. "I was just about to start a new chapter. It can wait. It has waited for two hundred years."` }
                ],
                choices: [
                    { text: '(Ask him to read you a bit)', tell: `He reads you one sentence, because he likes it. It is about a man who can't find his own gate. You both look at it for a while.` },
                    { text: 'Can I bring you something?', tell: `"People," says Erasmus. "But not many, and not for long. One, say. Until the end of the chapter."` }
                ],
                again: `The chair is still pushed out.`
            }
        ]
    }
];
