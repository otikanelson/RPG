/**
 * Dunstan, an hour caller. Loud, happy, kisses foreheads.
 * He can't hear well, and he hides it. Nobody says so. That is why his answers never quite fit the questions.
 */
const talkedAboutFeet = (g) => (g.folk.Pell?.step || 0) >= 2;

export const DUNSTAN = {
    name: 'Dunstan', about: 'An hour caller', them: 'him', they: 'He',
    moods: [
        {
            hint: 'Sleepy tonight',
            sight: `Dunstan is asleep sitting up, with a smile on his face. Every now and then one of his feet dances.`,
            open: `Dunstan opens one eye. "I was up all NIGHT," he says. "It is the only way to do it."`
        },
        {
            hint: 'Far away tonight',
            sight: `Dunstan is smiling at the fire. It is the right smile, but he has left it there and gone somewhere else.`,
            open: `Dunstan does not look around when you sit down. You have to touch his arm. He jumps, as if you had come up through the floor, and then he laughs, very loudly, and for a bit too long.`
        },
        {
            hint: 'Dancing tonight',
            sight: `Dunstan is dancing with a chair. He is being very careful of its feet.`,
            open: `"HOLD THIS!" says Dunstan, and he gives you a mug, and then another mug, and then a boot. It isn't his.`
        }
    ],
    face: `"YOU'RE BACK!" shouts Dunstan. He picks you up. He actually picks you up, off the floor, with both arms. "THEY SAID THAT YOU WERE..." Then he sees somebody's face over your shoulder, and he puts you down again, slowly, the way that you put down something that belongs to a shop. "New," says Dunstan. "They said that you were new. WELCOME!"`,

    steps: [
        {   // 1. Dance with me
            start: `"Come on!" says Dunstan. "On your FEET. You can't sit down in a place like this, you will stick to it."`,
            ask: "There isn't any music",
            tell: `"Is there not?" says Dunstan. He looks around at the people's feet, and at their hands on the tables, until he finds one that is tapping. "THERE it is," he says. He takes both of your hands. He dances the way that some people fall down stairs. But he is never off the beat, not once, and he never takes his eyes off that hand.`,
            more: {
                ask: "You're standing on my foot",
                tell: `"THANK you!" says Dunstan. He is very pleased. "My mother taught me."`
            }
        },
        {   // 2. The Bishop
            start: `"Did you ever hear about the BISHOP?" says Dunstan. Behind you, somebody groans, and somebody else moves his chair closer.`,
            ask: 'Which bishop?',
            tell: [
                { note: 'bishop', content: `"He came here once. Only once! He went in the river, by the fish steps. HAT FIRST," says Dunstan. "My gran held out an oar to him, and he said, madam, do you know who I am? And she thought about it. And she took the oar back."` },
                `He laughs until he has to hold on to the table. Four people at the next table say the last line along with him. They have heard it before. They would be sorry not to hear it again.`
            ],
            more: {
                ask: 'And what happened to him after that?',
                tell: `"To the HAT?" says Dunstan. "Oh, the hat was fine. It went past here the next morning. My gran waved."`
            }
        },
        {   // 3. Why he loves the night
            start: `Dunstan has got his bell out, and he is polishing it with somebody's scarf. It is a big one. It has been dropped a great many times.`,
            ask: "Don't you mind the dark?",
            tell: `"It IS a nice bell," says Dunstan. "Me and Pell, we call the hours. He does it like a man who is reading out a bill. I do it so that they know there is somebody UP." He breathes on the bell. "That is all that they want, you know. They wake up, and it is dark, and they don't care if it is two or three. They think, there goes that fool Dunstan. And they turn over."`,
            more: {
                ask: 'What time is it now?',
                tell: `"ELEVEN!" shouts Dunstan, before you have finished. "You have to feel an hour in your [[stomach]]. Did Pell say nine? Poor Pell. He has no ear for it."`
            }
        },
        {   // 4. The day under the bell
            start: `Dunstan has stopped smiling. He does not look unhappy. It is only that you had believed his face was made like that. "I was up there," he says. "In the tower. Did Pell tell you?"`,
            ask: 'When the sky tore?',
            tell: [
                `"I take a pie up to the clock on my day off. It is the best view in town," says Dunstan. "And the light went funny. I looked up, and the big bell was coming over, right above my head. It was going to strike. And I thought, now THAT is going to be loud."`,
                `"And it was," he says. "And I came down all those stairs, and everybody was standing in the market with their mouths open. And it was so QUIET." He looks around at the whole roaring room, and he smiles at it. "It has been very quiet since," says Dunstan.`
            ],
            more: {
                ask: "Why didn't you stop, like the rest of them?",
                tell: `"CHERRY!" says Dunstan. "They do a very good cherry."`,
                think: [
                    { text: 'He is hiding something from me', suspect: 2 },
                    { text: 'He has had a lot to drink' },
                    { text: 'That is not what I asked him', suspect: 1 }
                ]
            }
        },
        {   // 5. Shoes for Pell. The answer is in Pell's second step
            start: `Dunstan looks over both of his shoulders. Then he leans in, and he whispers. People on the stairs turn around. "I am going to get him some SHOES," he whispers. "Pell. But one of his feet is bigger than the other, and I can't ask him. [[Which one?]]"`,
            options: [
                {
                    text: 'The left one',
                    do: (g) => ({ light: 1, flags: { pellShoes: 'left', pellFeet: talkedAboutFeet(g) } }),
                    tell: `You point at your own left shoe. Dunstan looks at it, as if he were learning it by heart. "LEFT," he says. "He will think that it was the baker." He puts one finger on his lips. Three people on the stairs put one on theirs, too.`
                },
                {
                    text: 'The right one',
                    do: (g) => ({ flags: { pellShoes: 'right', pellFeet: talkedAboutFeet(g) } }),
                    tell: `You point at your own right shoe. "RIGHT!" says Dunstan. He slaps the table. "I would have said the other one! It is a good thing that I asked." He puts one finger on his lips. Three people on the stairs put one on theirs, too.`
                },
                {
                    text: 'Can you not just ask him?',
                    do: (g) => ({ flags: { pellShoes: 'both', pellFeet: talkedAboutFeet(g) } }),
                    tell: `"ASK him?" says Dunstan. "He would say that he doesn't need any. He has said that he doesn't need any since I was thirty." He thinks about it so hard that he stops moving. "I will get him two pairs," he says. "And he can throw half of them away."`
                }
            ]
        }
    ],

    // Silence and teasing make no difference to him. He doesn't notice either of them.
    quiet: {
        lines: [
            `You don't say anything. It makes no difference at all. Dunstan nods, and laughs, and says, "That is what I told THEM!"`,
            `You sit with him, and you both watch the fire. He is humming something. It is a good deal louder than he thinks it is.`
        ]
    },
    tease: {
        lines: [
            `<<"Is that your shirt, or did somebody die in it?">>\n\n"THANK you!" says Dunstan. "It was a present."`,
            `<<"You are the worst dancer I have ever seen.">>\n\n"EVERY night!" says Dunstan proudly. "Twice on Sundays."`
        ]
    },
    hurt: `Dunstan has his back to you.`,
    sorry: `"ELEVEN!" says Dunstan. He forgave you some time ago.`,
    drink: [
        `"Is that for ME?" says Dunstan. He holds it up so that the whole room can see. They have all seen somebody buy him a drink before. They cheer anyway.`,
        `Dunstan kisses you on the forehead, and then he kisses the mug, and then he is not sure which of you to go on with.`
    ],
    turn: [
        `Somebody goes past with a tray, and Dunstan goes with it.`,
        `Dunstan gets up to dance. He holds out a hand to you, and waits, and then he takes the chair instead.`
    ],
    busy: `"LATER!" says Dunstan. He is dancing with a broom. "She gets jealous."`,
    again: [
        `"ELEVEN!" says Dunstan happily.`,
        `Dunstan moves three people along the bench, by lifting them, and he pats the place.`,
        `"HERE is somebody who can dance," says Dunstan to the whole room. It isn't true.`
    ],
    beat: `Dunstan beams at you. He has no idea that you are thinking.`,
    hard: {
        ask: '(Quietly) Did you hear what I asked you?',
        do: { flags: { noticedDunstan: true } },        // for later: The Right Time
        tell: [
            `You ask it quietly, and you keep your hand in front of your mouth. Dunstan goes on smiling. He looks at your hand, and then at your eyes, and the smile stays exactly where it is.`,
            `"It is very LOUD in here," he says. And then, more quietly than you have ever heard him say anything: "Don't tell Pell."`
        ],
        think: [{ text: 'He is lying to his best friend', suspect: 2 }, { text: "I won't tell anybody", suspect: -2 }]
    },
    noticed: `Dunstan has seen how you are looking at him. He turns around, to see who it is that you are angry with. There is only a wall there.`,
    wrong: `"ELEVEN!" says Dunstan, and he pours half of his drink into yours. He forgave you some time ago.`,
    away: {
        Pell: `"He is out CALLING," says Dunstan. "Listen!" He holds up a finger, and you both listen, and there is only the rain. "There he goes," says Dunstan. "NINE. What did I tell you?"`,
        Nan: `"She is making up her mind," says Dunstan. "It takes her a week. Then she says no."`,
        Hesta: `"Don't SAY it," says Dunstan. "She comes when you say it. And she brings buckets."`
    }
};
