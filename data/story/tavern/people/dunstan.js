/**
 * Dunstan, an hour caller. Loud, happy, kisses foreheads.
 * He can't hear well, and he hides it. Nobody says so. That is why his answers never quite fit the questions.
 */
const talkedAboutFeet = (g) => (g.folk.Pell?.step || 0) >= 2;

export const DUNSTAN = {
    name: 'Dunstan', about: 'An hour caller', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'worried', soft: 'faraway' }, stands: 'dunstan-dance',
    face: { cast: ['dunstan-hug'], content: `"YOU'RE BACK!" shouts Dunstan. He picks you up. He actually picks you up, right off the floor. Then he sees somebody's face over your shoulder. He puts you down again, slowly, the way that you put down something that belongs to a shop. "New," says Dunstan. "They said that you were new. WELCOME!"` },

    face: { cast: ['dunstan-hug'], content: `A very big man with a brass bell on his belt turns around and sees you. "YOU'RE BACK!" shouts Dunstan. He picks you up. He actually picks you up, right off the floor.\n\nThen he sees somebody's face over your shoulder. He puts you down again, slowly, the way that you put down something that belongs to a shop. "New," says Dunstan. "They said that you were new. WELCOME!"` },

    steps: [
        {   // 1. Dance with me
            at: ['dance'],
            start: `Dunstan is dancing by himself in the middle of the floor, and the benches have been pushed back to give him room. He sees you, and dances over. "Come on!" he says. "On your FEET. You can't stand still in a place like this, you will stick to it."`,
            ask: "There isn't any music",
            tell: [
                `"Is there not?" says Dunstan. He stops with one foot in the air. He looks around at the people's feet, and at their hands on the tables, until he finds one that is tapping. "THERE it is."`,
                { face: 'laugh', sound: 'thud', content: `He takes both of your hands. You would not call it dancing. It is more like helping a cupboard down the stairs. But he is never off the beat, not once, and he never takes his eyes off that tapping hand.` }
            ],
            more: {
                ask: "You're standing on my foot",
                tell: `"THANK you!" says Dunstan. He is very pleased, and he does not move the foot. "My mother taught me."`
            }
        },
        {   // 2. The Bishop
            // When it has come out what happened, he doesn't tell it any more (part1/missions/bishop.js). Never say why.
            start: (g) => (g.flag('bishop') === 'truth'
                ? `Dunstan is sitting still by the fire, with both of his hands around his mug. He is looking at the place above the chimney. "I used to tell a story here," he says, without turning his head.`
                : `Dunstan drags his stool to the fire and slaps both of his knees. "Did you ever hear about the BISHOP?" he says. Behind you, somebody groans, and somebody else moves his chair closer.`),
            ask: (g) => (g.flag('bishop') === 'truth' ? 'It was a good one' : 'Which bishop?'),
            tell: (g) => (g.flag('bishop') === 'truth' ? [{ face: 'soft', content: `"Every NIGHT," says Dunstan. "And everybody laughed." He nods for a while, and turns the mug around. "It was a good place for a laugh," he says.` }] : [
                { note: 'bishop', content: `"He came here once. Only once! He went in the river, by the fish steps. HAT FIRST," says Dunstan. He shows you the hat going in, with his hand. "My gran held out an oar to him, and he said, madam, do you know who I am? And she thought about it. And she took the oar back."` },
                { face: 'laugh', content: `He laughs until he has to hold on to the table. Four people at the next table say the last line along with him. They have heard it before. They would be sorry not to hear it again.` }
            ]),
            more: {
                ask: (g) => (g.flag('bishop') === 'truth' ? 'Did your gran tell it to you?' : 'And what happened to him after that?'),
                tell: (g) => (g.flag('bishop') === 'truth'
                    ? [{ face: 'soft', content: `"When I was in BED," says Dunstan. "I had a fever. I was in bed the whole of that week, and she sat on the end of it, and she did all the voices." He looks down into his mug. "I was so COLD," he says.` }]
                    : [`"To the HAT?" says Dunstan. "Oh, the hat was fine. It went past here the next morning." He waves at the floor, as if something were floating by. "My gran waved."`,
                        `<<"Did you see it?">>\n\n"I was FOUR!" says Dunstan. He throws up both hands. "I was in BED! I missed the whole THING!" He has never got over it.`])
            }
        },
        {   // 3. Why he loves the night
            at: ['bells', 'asleep'],
            start: `Dunstan sits down with his big brass bell on his knees. It has been dropped a great many times. He takes a scarf from the next chair, which is not his scarf, and begins to polish.`,
            ask: "Don't you mind the dark?",
            tell: [
                `Dunstan holds the bell up to the light. "It IS a nice bell," he says. "Me and Pell, we call the hours. He does it like a man who is reading out a bill. I do it so that they know there is somebody UP."`,
                { face: 'soft', content: `He breathes on the bell and rubs. "That is all that they want, you know," says Dunstan. "They wake up, and it is dark, and they don't care if it is two or three. They think, there goes that fool Dunstan. And they turn over."` }
            ],
            more: {
                ask: 'What time is it now?',
                tell: (g) => (['ten', 'together'].includes(g.flag('rightTime'))
                    ? `"Ask PELL!" says Dunstan. He holds up his bell, and it clanks. "He has got the candle, and I have got THIS. It takes two of us. I don't know how people do it by themselves."`
                    : { sound: 'bell', content: `"ELEVEN!" shouts Dunstan, before you have finished, and swings the bell. "You have to feel an hour in your [[stomach]]. Did Pell say nine? Poor Pell. He has no ear for it."` })
            }
        },
        {   // 4. The day under the bell
            at: ['asleep', 'bells'], serious: true,
            start: `Dunstan has stopped smiling. He does not look unhappy. It is only that you had believed his face was made like that. He waits until nobody is near. "I was up there," he says quietly. "In the tower. Did Pell tell you?"`,
            ask: 'When the ground shook?',
            tell: [
                { face: 'soft', content: `"I take a pie up to the clock on my day off. It is the best view in town," says Dunstan. "And the light went funny. I looked up, and the big bell was coming over, right above my head." He holds one great hand flat above his own hair. "It was going to strike. And I thought, now THAT is going to be loud."` },
                { face: 'soft', sound: 'bell', content: `The hand stays where it is for a while. "And it was," he says. "And I came down all those stairs, and everybody was standing in the market with their mouths open. And it was so QUIET."` },
                `He looks around at the whole roaring room, and smiles at it. "It has been very quiet since," says Dunstan.`
            ],
            more: {
                ask: "Why didn't you stop, like the rest of them?",
                tell: `"CHERRY!" says Dunstan. He pats his stomach and smiles at you. "They do a very good cherry."`,
                think: [
                    { text: 'He is hiding something from me', suspect: 2 },
                    { text: 'He has had a lot to drink' },
                    { text: 'That is not what I asked him', suspect: 1 }
                ]
            }
        },
        {   // 5. Shoes for Pell. The answer is in Pell's second step
            start: `Dunstan squeezes onto the step beside you. He looks over one shoulder, and then over the other. Then he leans in, and he whispers, and people on the stairs turn around. "I am going to get him some SHOES," he whispers. "Pell. But one of his feet is bigger than the other, and I can't ask him. [[Which one?]]"`,
            options: [
                {
                    text: 'The left one',
                    do: (g) => ({ light: 1, flags: { pellShoes: 'left', pellFeet: talkedAboutFeet(g) } }),
                    tell: `You point at your own left shoe. Dunstan bends right over and looks at it, as if he were learning it by heart. "LEFT," he says. "He will think that it was the baker." He puts one finger on his lips. Three people on the stairs put one on theirs, too.`
                },
                {
                    text: 'The right one',
                    do: (g) => ({ flags: { pellShoes: 'right', pellFeet: talkedAboutFeet(g) } }),
                    tell: `You point at your own right shoe. "RIGHT!" says Dunstan, and slaps the step. "I would have said the other one! It is a good thing that I asked." He puts one finger on his lips. Three people on the stairs put one on theirs, too.`
                },
                {
                    text: 'Can you not just ask him?',
                    do: (g) => ({ flags: { pellShoes: 'both', pellFeet: talkedAboutFeet(g) } }),
                    tell: `"ASK him?" says Dunstan. "He would say that he doesn't need any. He has said that he doesn't need any since I was thirty." He thinks about it so hard that he stops moving altogether. Then he brightens. "I will get him two pairs," he says. "And he can throw half of them away."`
                }
            ]
        }
    ],

    // Nothing that you say or don't say can offend him.
    quiet: {
        lines: [
            `You don't say anything. Dunstan doesn't mind. He hums something, and beats it out on your shoulder, and leaves room in it for you.`,
            `You stand next to him, and you both watch the fire. Now and then he nudges you, and points out a good bit.`
        ]
    },
    tease: {
        lines: [
            `<<"Is that your shirt, or did somebody die in it?">>\n\n"THANK you!" says Dunstan. He holds it out by the front so that you can see all of it. "It was a present."`,
            `<<"You are the worst dancer I have ever seen.">>\n\n"I KNOW!" says Dunstan. He is delighted, and does a little of it. "And look how many people it has made happy!"`
        ]
    },
    hurt: `Dunstan has turned his chair around. All that you can see is the great wide back of him.`,
    sorry: `Dunstan looks surprised, and then he pulls a stool out for you with his foot. He has forgiven you already. He has forgotten what it was.`,
    drink: [
        { sound: 'glass', content: `"Is that for ME?" says Dunstan. He stands up and holds it so that the whole room can see. They have all seen somebody buy him a drink before. They cheer anyway.` },
        { sound: 'glass', content: `Dunstan takes the mug, kisses you on the forehead, and then kisses the mug, and then he is not sure which of you to go on with.` }
    ],
    turn: [
        `Somebody goes past with a tray, and Dunstan gets up and goes with it.`,
        `Dunstan gets up to dance. He holds out a hand to you, and waits, and then he takes the chair instead.`
    ],
    busy: `Dunstan goes past, dancing with a broom. "LATER!" he says over its head. "She gets jealous."`,
    again: [
        `Dunstan is holding the cat by its front paws. He has taught it to dance. Nobody has told the cat.`,
        `Dunstan moves three people along the bench, by lifting them, and he pats the place for you.`,
        `"HERE is somebody who can dance," says Dunstan to the whole room, and puts his arm around you. It isn't true.`
    ],
    beat: `Dunstan beams at you over his mug. He has no idea that you are thinking.`,
    hard: {
        ask: '(Quietly) Did you hear what I asked you?',
        do: { flags: { noticedDunstan: true } },        // for later: The Right Time
        tell: [
            `You ask it quietly, and you keep your hand in front of your mouth. Dunstan goes on smiling. He looks at your hand, and then at your eyes, and the smile stays exactly where it is.`,
            { face: 'soft', content: `"It is very LOUD in here," he says. He looks across the room, to where Pell is wiping a table. And then, more quietly than you have ever heard him say anything: "Don't tell Pell."` }
        ],
        think: [{ text: 'He is lying to his best friend', suspect: 2 }, { text: "I won't tell anybody", suspect: -2 }]
    },
    noticed: `Dunstan has seen how you are looking at him. His mug stops halfway. He turns around, to see who it is that you are angry with. There is only a wall there.`,
    wrong: `Dunstan looks pleased, and pours half of his drink into yours. He had not known that there was anything wrong.`,
    away: {
        Pell: (g) => (['ten', 'together'].includes(g.flag('rightTime'))
            ? `"He is out CALLING," says Dunstan. "Listen!" He holds up a finger, and you both listen, and there is only the rain. "There he goes," says Dunstan. "Isn't he GOOD?"`
            : `"He is out CALLING," says Dunstan. "Listen!" He holds up a finger, and you both listen, and there is only the rain. "There he goes," says Dunstan. "NINE. What did I tell you?"`),
        Hesta: `Dunstan puts his hand quickly over your mouth. "Don't SAY it," he says, and watches the door. "She comes when you say it. And she brings buckets."`
    }
};
