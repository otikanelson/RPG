/** Pell, an hour caller. Careful, proud, worries. How a person is written: see index.js in this folder. */

/** He knows what time it is, since The Right Time (part1/missions/right-time.js). */
const solved = (g) => ['ten', 'together'].includes(g.flag('rightTime'));

export const PELL = {
    name: 'Pell', about: 'An hour caller', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'shocked', soft: 'worried' }, stands: 'pell-paper',
    face: `Pell is writing when you stop beside his table. He looks up at you, and his pen stops. Then he looks down at his paper, takes a little ruler, and very neatly crosses out a name that was already on it.\n\n"And how is yours spelled?" says Pell. He writes it down slowly, and he does not look up while he does it.`,

    steps: [
        {   // 1. Somebody is in his seat
            at: ['cards', 'table'],
            start: `Pell stops what he is doing. He looks at you, then at the stool that you have sat down on, then at you again. He wipes a small clean place on the table with his sleeve.\n\n"That is my seat, though," he says, quietly, so that nobody else will hear. "I am not going to make anything of it. I have only sat in it since I was twenty-four."`,
            ask: 'What is wrong with the other one?',
            tell: [
                `Pell turns to the stool beside you, and looks at it as if it had said something rude.\n\n"It faces the door," he says. "If you face the door, then you see everybody who comes in. And then you see everybody who doesn't."`,
                { face: 'soft', sound: 'thud', content: `He stops there. Behind you the door bangs in the wind, and he does not turn his head. He puts his mug down exactly in the middle of the place that he has wiped. "I like to face the wall," says Pell. "A wall has never let me down."` }
            ],
            more: {
                ask: 'Do you want it back?',
                tell: `You start to get up, and Pell puts out his hand. "No, no. You are warm there now," he says.\n\nHe takes the other stool instead. Before he sits on it, he turns it around, so that it faces the wall. The floor is not flat, and it takes him some time to get all four of its legs to agree.`
            }
        },
        {   // 2. His feet, and new shoes (Dunstan will want to know which foot is the bigger one). If Dunstan was quicker, he has them already
            at: ['cards', 'table'],
            start: (g) => (g.flag('pellShoes')
                ? `Under the table, Pell has a new shoe in his lap. The other one is still on his foot. He is tipping the new one toward the candle and looking down inside it, to see how it was made.`
                : `Something knocks against your ankle. Pell has taken one of his shoes off under the table, where he thinks that nobody will see it. He holds it on his knee and looks down into it, the way that you would look down a well.`),
            ask: (g) => (g.flag('pellShoes') ? 'Where did you get them?' : 'Is something in there?'),
            tell: (g) => (g.flag('pellShoes')
                ? [
                    `Pell glances around the room before he answers. "They were on my step," he says. "There was no name on them. I went to every house in Rope Street, and nobody would say."`,
                    { face: 'soft', content: `He pushes his foot into the shoe, and ties it, and unties it, and ties it properly. The old pair sit by the leg of his chair, with their mouths open. "Those had come in at the bottom," says Pell. "There was a good part of Fish Lane in them."` }
                ]
                : [
                    `Pell lifts the shoe over the table and turns it upside down. "Rope Street," he says, and some grit falls out. He shakes it again. "And a good part of Fish Lane. They have come in through the bottom."`,
                    { face: 'cross', content: `He pushes his thumb through the hole, and waggles it at you from the other side. "New ones are fourteen gold," says Pell. His voice goes up. A man at the next table looks around. "Fourteen! I have had coats that did not cost that. I have had winters that did not cost that."` }
                ]),
            more: {
                ask: (g) => (g.flag('pellShoes') ? 'Do they fit?' : 'Do your feet hurt?'),
                tell: (g) => (g.flag('pellShoes') === 'left'
                    ? `Pell stretches both feet out from under the table, and you both look at them. "The left one is a little bigger than the other. So is my left foot," he says. He is quiet for a while. "I have never told anybody that."`
                    : g.flag('pellShoes')
                        ? `"Nearly," says Pell. He stands up and walks to the end of the table and back, rolling a little, like a man on a boat. He sits down again, pleased. "They are very good shoes. I don't want to hear a word against them."`
                        : `Pell rubs the bottom of his foot through the stocking. "Only the left one. It is bigger than the other," he says. "It has always been the one that does the work. The right one just comes along."\n\nHe puts the shoe back on, and ties it, and unties it, and ties it properly. Then he leans in close. "I would be obliged if you did not tell Dunstan," says Pell. "He would make a song of it."`)
            }
        },
        {   // 3. Calling the hours
            at: ['cards', 'table'],
            start: `Pell has put his brass bell on the table, and he is polishing it with the end of his scarf. When you look at it, he sits up a little.\n\n"I suppose that you have been wondering what I do," he says. You had not been. "People do wonder. They hear it every night of their lives, and they never once ask who it is."`,
            ask: 'So what do you do?',
            tell: (g) => [
                { sound: 'bell', content: `Pell gives the bell one small shake, and then grips it fast to stop the noise. Two people look up. "I call the hours," he says. "You walk about at night, and you shout what time it is. You need a bell, and strong shoes, and it helps if you don't mind being hated. And you need a clock."` },
                { face: 'soft', content: `He looks past you at the wall, where there is a pale round patch, as if something used to hang there. ${solved(g) ? `"For a month we only guessed," he says. "I don't like to think about it. All of those people, getting up."` : `"It stopped a month ago. So now I guess. Dunstan guesses as well. He is always wrong."`}` }
            ],
            more: {
                ask: 'Do you call all of them?',
                tell: [
                    `"All but one," says Pell. He says it easily, and goes on polishing the bell. "There is one between three and four that I leave out. I go home, and I have a piece of bread, and I come out again."`,
                    { face: 'soft', content: `((Wait. Between three and four? There is no hour between three and four.))\n\nYou look at Pell, to see if he is joking. He breathes on the bell and rubs the place with his scarf. "Nobody has ever complained," he says.` }
                ],
                think: [
                    { text: 'He knows something about that hour', suspect: 2 },
                    { text: 'He only wants his piece of bread' },
                    { text: "I didn't like that, and I don't know why", suspect: 1 }
                ]
            }
        },
        {   // 4. What he does for Dunstan
            at: ['bells'], serious: true,
            start: `The two of you are a few steps behind Dunstan, who is singing to nobody. Pell has been quiet. Now he moves around you, so that he is between Dunstan and the road.\n\n"I walk on the outside," he says suddenly, as if you had been arguing about it. "When the two of us go home. I always walk on the side where the carts are."`,
            ask: 'Why?',
            tell: [
                `Pell nods at the big back ahead of you. "Because he doesn't look," he says. "He is singing, or he is waving to somebody, and he steps straight out. And a cart makes a great deal of noise, you know. A cart and two horses."`,
                { face: 'soft', content: `Up ahead, Dunstan stops to wave at a window with nobody in it. Pell stops too, and waits, and walks on when he does. It is some way before he speaks again. "So I walk on the outside," says Pell. "It is no trouble."` }
            ],
            more: {
                ask: 'Does he know that you do it?',
                tell: `Dunstan turns around, beams at you both, and goes on singing. Pell lifts two fingers to him. "He thinks that I like the view," says Pell.`
            }
        },
        {   // 5. A favor
            at: ['cards', 'table'],
            start: (g) => (solved(g)
                ? `Pell waits until the people at the next table have gone. Then he pulls his stool close to yours, and puts both hands around his mug. He has gone a little pink.\n\n"Can I ask you something? You are allowed to say no," he says. "We have got the nights right. It is the DAYS. I have got thirty-one of them, since it stopped, and Dunstan has got thirty-three. ${g.flag('bazaarSeen') ? 'You go in and out of that place' : 'You are going to go into that place'}. You might hear which one it is."`
                : `Pell waits until the people at the next table have gone. Then he pulls his stool close to yours, and puts both hands around his mug. He has gone a little pink.\n\n"Can I ask you something? You are allowed to say no," he says. "${g.flag('bazaarSeen') ? 'You go in and out of that place' : 'You are going to go into that place'}. You might hear what the time really is. Somebody will, in the end."`),
            options: [
                {
                    text: 'You will be the first to know',
                    do: { light: 1, flags: { pellFirst: true } },
                    tell: `Pell lets out a long breath. "Quietly, though," he says, and looks across the room to where Dunstan is. "Don't shout it. If it is nearer to his, then I would like to have a minute."\n\nHe folds his hands on the table. "I would only want to go over and tell him that he was right, before somebody else does. They would do it badly."`
                },
                {
                    text: 'What if Dunstan was right?',
                    tell: `Pell thinks about it with his whole face. "Then Dunstan was right," he says. "It has happened before. It was a Tuesday. He bought everybody in here a drink, and then he could not pay for them, and I did, and it was the best night of that year."\n\nHe looks at the wall, and he almost smiles. "I told him that it was luck," says Pell.`
                },
                {
                    text: 'Does it matter, if nobody can tell?',
                    tell: `Pell does not answer at once. He wipes the table, although there is nothing on it. "There are people in there, standing still," he says. "When it starts again, the first thing that they will ask is how long it was. So somebody has to have kept count."\n\nHe folds the cloth, and lines it up with the edge. "Even if he kept it wrong," says Pell.`
                }
            ]
        }
    ],

    // Saying nothing makes him nervous, and he can't stand being teased.
    quiet: {
        lines: [
            `You don't say anything. Pell smiles at you, and waits, and drums on the table, and waits for as long as he can stand it, which is not very long. "Is it the table?" he says, and he lifts your mug to look under it. "I can do the table again."`,
            `Neither of you says anything. The fire cracks. Pell's lips begin to move, and you can just hear him counting. When he gets to sixty he looks pleased, and he starts again.`
        ]
    },
    tease: {
        bad: true,
        lines: [
            `<<"Nine o'clock, is it? Are you sure?">>\n\nPell puts down his mug very carefully. He goes red from the neck up, like a glass being filled. "I don't come to where YOU work," he says. He turns his stool to the wall, and this time he turns himself with it.`,
            `<<"I think you missed a bit. On the table.">>\n\nPell looks at the table. Then he looks at you, and it goes on for longer than you would like. The cloth stays in his hand. "I know that I am a joke," he says. "I only ask people to do it when I have gone home." He turns to the wall.`
        ]
    },
    hurt: `Pell is sitting with his back to the room. He does not turn around when you stop beside him. "I am busy," he says to the wall.`,
    sorry: `Pell listens without turning. Then he begins to move his stool, a little at a time, until it is nearly facing you. "I don't sleep very well," he says, to your hands. "I know that it is not a large thing, what I do. It is only that nobody else was doing it."`,
    drink: [
        { sound: 'glass', content: `You put the two mugs down. Pell looks into his to see how much there is, and then he leans over and looks into yours. "They are the same," he says. He seems to like you better for it.` },
        { sound: 'pen', content: `Pell wraps both hands around the new mug. "I will have to get you one back," he says. He takes out a very small book, licks his pencil, and writes it down. "Thursday," says Pell.` }
    ],
    turn: [
        `Pell has taken out his cloth, and started to do the edge of the table again. It seems to be a thing that he does alone.`,
        `"Well," says Pell. "I must not keep you." He gives you a polite little nod, and turns back to his wall.`
    ],
    busy: `Pell shuts his little book. "I have said more than I meant to," he says. "I usually do. Come back another night."`,
    again: (g) => [
        solved(g) ? `Pell sees you coming, and speaks before you have sat down. "It is a quarter to eight," he says. He has not looked at anything. "I am nearly sure of it. I can't tell you how nice that is."` : `Pell sees you coming, and frowns up at the ceiling. "It is about nine," he says. He thinks about it. "It feels like nine."`,
        `Pell pats the stool beside the wall. "Your seat is free," he says. He means his own.`,
        `Pell moves over, and wipes the place with his sleeve before you sit down in it.`
    ],
    beat: `Pell does not know what you have been thinking. He moves his mug a little to the left, and waits.`,
    hard: {
        ask: "What happens in the hour that you don't call?",
        tell: [
            `Pell stops moving. He looks at the wall for so long that you look at it too.`,
            { face: 'soft', content: `"I did call it once," he says. His voice is very low. "It was my first winter. I stood at the top of Rope Street, and I called it. And somebody called it back."` },
            { face: 'soft', sound: 'bell', content: `He rubs his arms. "From the bottom of the hill. The same words. It was very well done. He had my voice better than I have." Pell finishes his drink, and puts his hand over the bell. "That was before Dunstan. I was the only caller, then. So I have a piece of bread."` }
        ],
        think: [{ text: 'He is making that up', suspect: 2 }, { text: 'Then who was calling back?' }, { text: 'I would have a piece of bread too', suspect: -2 }]
    },
    noticed: `You have been looking at Pell in a certain way, and he has noticed. He takes the bell off the table and puts it in his pocket, as if you might take it. "I don't know what it is that I have done," he says. "I have gone through all of it. I wish that somebody would just tell me."`,
    wrong: `"Oh," says Pell. His shoulders come down. He takes the bell out of his pocket, and puts it back on the table, where it was. "I would have confessed to something, in another minute."`,
    away: {
        Dunstan: `Pell looks at the door before he answers. "He is late," he says. "He is always late. It is later than it should be." He has put his hat on the stool next to him, so that nobody else can have it.`,
        Tam: `Pell shrugs, and goes on wiping. "He will be mending something," he says. "Or he is standing in front of it and thinking about it. It comes to the same thing."`
    }
};
