/** Pell, an hour caller. Careful, proud, worries. How a person is written: see index.js in this folder. */
export const PELL = {
    name: 'Pell', about: 'An hour caller', them: 'him', they: 'He',
    moods: [
        {
            hint: 'Fussy tonight',
            sight: `Pell is wiping the table in front of him with his sleeve. When he has finished, he wipes it again in the other direction.`,
            open: `"Mind the edge," says Pell. "I have just done the edge."`
        },
        {
            hint: 'Worried tonight',
            sight: `Pell keeps looking at the window, and then at his hands, and then at the window.`,
            open: `"Is it getting darker, or is it only dark?" says Pell. He moves his candle a little closer to him. "Never mind. You would have said."`
        },
        {
            hint: 'Quietly funny tonight',
            sight: `Pell is saying something to his mug, with a very straight face. The man beside him has beer coming out of his nose.`,
            open: `"I have been told that I am no fun," says Pell. "I have written down who said it, and I have put the time."`
        }
    ],
    face: `"You are in my..." says Pell, and then he sees who is sitting in it. The color goes out of him, one piece at a time. "Oh," he says. "No. It is only the face. They did tell me. They told me, and I said that I would be perfectly normal about it." He is being perfectly normal about it. He has moved his mug four times.`,

    steps: [
        {   // 1. Somebody is in his seat
            start: `"That is my seat, though," says Pell. "I am not going to make anything of it. I have only sat in it since I was twenty-four."`,
            ask: 'What is wrong with the other one?',
            tell: `He looks at the stool beside you as if it had said something. "It faces the door," he says. "If you face the door, then you see everybody who comes in. And then you see everybody who doesn't." He puts his mug exactly in the middle of the place that he has wiped. "I like to face the wall. A wall has never let me down."`,
            more: {
                ask: 'Do you want it back?',
                tell: `"No, no. You are warm there now," says Pell. He sits down on the other stool. He turns it around first, so that it faces the wall. It takes him some time to get all four of its legs to agree.`
            }
        },
        {   // 2. His feet, and new shoes (Dunstan will want to know which foot is the bigger one). If Dunstan was quicker, he has them already
            start: (g) => (g.flag('pellShoes')
                ? `Pell has got new shoes on. He has taken one of them off again, and he is looking into it, to see how it was done.`
                : `Pell has taken one of his shoes off, under the table, where he thinks that nobody will see it. He is looking into it the way that you would look down a well.`),
            ask: (g) => (g.flag('pellShoes') ? 'Where did you get them?' : 'Is something in there?'),
            tell: (g) => (g.flag('pellShoes')
                ? `"They were on my step," says Pell. "There was no name on them. I went to every house in Rope Street, and nobody would say." He puts the shoe on, and ties it, and unties it, and ties it properly. "The old ones had come in at the bottom," he says. "There was a good part of Fish Lane in them."`
                : `"Rope Street," says Pell. "And a good part of Fish Lane. They have come in through the bottom." He shows you the hole. He can put his thumb through it. "New ones are fourteen gold. Fourteen! I have had coats that did not cost that. I have had winters that did not cost that."`),
            more: {
                ask: (g) => (g.flag('pellShoes') ? 'Do they fit?' : 'Do your feet hurt?'),
                tell: (g) => (g.flag('pellShoes') === 'left'
                    ? `"The left one is a little bigger than the other. So is my left foot," says Pell. He looks down at them for a while. "I have never told anybody that," he says.`
                    : g.flag('pellShoes')
                        ? `"Nearly," says Pell. He walks to the end of the table and back, like a man on a boat. "They are very good shoes," he says. "I don't want to hear a word against them."`
                        : `"Only the left one. It is bigger than the other," says Pell. "It has always been the one that does the work. The right one just comes along." He puts the shoe on again, and ties it, and unties it, and ties it properly. "I would be obliged if you did not tell Dunstan. He would make a song of it."`)
            }
        },
        {   // 3. Calling the hours
            start: `"I suppose that you have been wondering what I do," says Pell. You had not been. "People do wonder. They hear it every night of their lives, and they never once ask who it is."`,
            ask: 'So what do you do?',
            tell: `"I call the hours. You walk about at night, and you shout what time it is," says Pell. "You need a bell, and strong shoes, and it helps if you don't mind being hated. And you need a clock." He looks at the wall for a while. "It stopped a month ago. So now I guess. Dunstan guesses as well. He is always wrong."`,
            more: {
                ask: 'Do you call all of them?',
                tell: `"All but one," says Pell. "There is one between three and four that I leave out. I go home, and I have a piece of bread, and I come out again."\n\n((There are no hours between three and four.))\n\n"Nobody has ever complained," he says.`,
                think: [
                    { text: 'He knows something about that hour', suspect: 2 },
                    { text: 'He only wants his piece of bread' },
                    { text: "I didn't like that, and I don't know why", suspect: 1 }
                ]
            }
        },
        {   // 4. What he does for Dunstan
            start: `"I walk on the outside," says Pell. He says it suddenly, as if you had been arguing about it. "When the two of us go home. I always walk on the side where the carts are."`,
            ask: 'Why?',
            tell: `"Because he doesn't look," says Pell. "He is singing, or he is waving to somebody, and he steps straight out. And a cart makes a great deal of noise, you know. A cart and two horses. You would think that anybody..." He stops. He lines up his mug with the edge of the table. "So I walk on the outside," he says. "It is no trouble."`,
            more: {
                ask: 'Does he know that you do it?',
                tell: `"He thinks that I like the view," says Pell.`
            }
        },
        {   // 5. A favor
            start: (g) => `"Can I ask you something? You are allowed to say no," says Pell. He has gone a little pink. "${g.flag('bazaarSeen') ? 'You go in and out of that place' : 'You are going to go into that place'}. You might hear what the time really is. Somebody will, in the end."`,
            options: [
                {
                    text: 'You will be the first to know',
                    do: { light: 1, flags: { pellFirst: true } },
                    tell: `"Quietly, though," says Pell. "Don't shout it across the room. If it is nearer to his, then I would like to have a minute." He folds his hands. "I would only want to go over and tell him that he was right, before somebody else does. They would do it badly."`
                },
                {
                    text: 'What if Dunstan was right?',
                    tell: `"Then Dunstan was right," says Pell. He thinks about it with his whole face. "It has happened before. It was a Tuesday. He bought everybody in here a drink, and then he could not pay for them, and I did, and it was the best night of that year." He looks at the wall. "I told him that it was luck."`
                },
                {
                    text: 'Does it matter, if nobody can tell?',
                    tell: `"There are people in there, standing still," says Pell. "When it starts again, the first thing that they will ask is how long it was. So somebody has to have kept count." He wipes the table, although there is nothing on it. "Even if he kept it wrong."`
                }
            ]
        }
    ],

    // Saying nothing makes him nervous, and he can't stand being teased.
    quiet: {
        lines: [
            `You don't say anything. Pell waits for as long as he can stand it, which is not very long. "Is it the table?" he says. "I can do the table again."`,
            `Neither of you says anything. Pell starts to count under his breath. When he gets to sixty he looks pleased, and he starts again.`
        ]
    },
    tease: {
        bad: true,
        lines: [
            `<<"Nine o'clock, is it? Are you sure?">>\n\nPell puts down his mug. He goes red from the neck up, like a glass being filled. "I don't come to where YOU work," he says. He turns his stool to the wall, and this time he turns himself with it.`,
            `<<"I think you missed a bit. On the table.">>\n\nPell looks at the table. Then he looks at you, and it goes on for longer than you would like. "I know that I am a joke," he says. "I only ask people to do it when I have gone home." He turns to the wall.`
        ]
    },
    hurt: `"I am busy," says Pell to the wall.`,
    sorry: `"I don't sleep very well," says Pell. He turns his stool around, a little at a time, until it is nearly facing you. "I know that it is not a large thing, what I do. It is only that nobody else was doing it."`,
    drink: [
        `Pell looks into the mug to see how much there is, and then he looks into yours. "They are the same," he says. He seems to like you better for it.`,
        `"I will have to get you one back," says Pell. He takes out a very small book, and he writes it down. "Thursday," he says.`
    ],
    turn: [
        `Pell has started to do the edge of the table again. It seems to be a thing that he does alone.`,
        `"Well," says Pell. "I must not keep you." He turns back to his wall.`
    ],
    busy: `"I have said more than I meant to," says Pell. "I usually do. Come back another night."`,
    again: [
        `"It is about nine," says Pell. He thinks about it. "It feels like nine."`,
        `"Your seat is free," says Pell. He means his own.`,
        `Pell moves over, and he wipes the place before you sit down in it.`
    ],
    beat: `Pell moves his mug a little to the left.`,
    hard: {
        ask: "What happens in the hour that you don't call?",
        tell: [
            `Pell looks at the wall for so long that you look at it too.`,
            `"I did call it once," he says. "It was my first winter. I stood at the top of Rope Street, and I called it. And somebody called it back." He rubs his arms. "From the bottom of the hill. The same words. It was very well done. He had my voice better than I have." He finishes his drink. "That was before Dunstan. I was the only caller, then. So I have a piece of bread."`
        ],
        think: [{ text: 'He is making that up', suspect: 2 }, { text: 'Then who was calling back?' }, { text: 'I would have a piece of bread too', suspect: -2 }]
    },
    noticed: `You have been looking at Pell in a certain way, and he has noticed. He has put his bell in his pocket, as if you might take it. "I don't know what it is that I have done," he says. "I have gone through all of it. I wish that somebody would just tell me."`,
    wrong: `"Oh," says Pell. He breathes out, and he puts the bell back on the table, where it was. "I would have confessed to something, in another minute."`,
    away: {
        Dunstan: `"He is late," says Pell. "He is always late. It is a quarter to... It is later than it should be." He has put his hat on the stool next to him, so that nobody else can have it.`,
        Nan: `"She has gone to lie down," says Pell. "It must be serious. She has left the spoons out."`,
        Tam: `"He will be mending something," says Pell. "Or he is standing in front of it and thinking about it. It comes to the same thing."`
    }
};
