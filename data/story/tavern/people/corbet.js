/** Corbet, who guarded the bridge. Lets people off, tells stories. The one story that he doesn't tell is his fourth step. */
export const CORBET = {
    name: 'Corbet', about: 'He guarded the bridge', them: 'him', they: 'He',
    moods: [
        {
            hint: 'Bored tonight',
            sight: `Corbet has built a small bridge out of spoons. He is charging the salt to go over it.`,
            open: `"Halt," says Corbet. He has not got the strength to say it properly. "Who goes there. Never mind. Go there."`
        },
        {
            hint: 'Homesick for his bridge tonight',
            sight: `Corbet is looking at the door. He has been looking at it for some time, the way that a dog looks at a door.`,
            open: `"You can't hear the water from in here," says Corbet. "I keep thinking that somebody has turned it off."`
        },
        {
            hint: 'Up to something tonight',
            sight: `There is a man by the fire in an old mail hood, with a black dog sewn on his chest. That is Corbet. He grins at you as if the two of you had done something terrible together, and got away with it.`,
            open: `"Don't look now," says Corbet, "but I have put the baker's hat on the cat." You look. The cat does not seem to mind.`
        }
    ],
    face: `"Your usual..." says Corbet. He has already pushed the stool out for you with his foot. The grin stays where it is, but for a moment there is nobody behind it. Then he pulls the stool back again, and he looks at it, and he pushes it out a second time, as if he were starting over. "Sit down, stranger," says Corbet. "I have never seen you before in my life."`,

    steps: [
        {   // 1. Is that chair a toll road?
            start: `"That is a toll road, though," says Corbet. He means the stool. "One penny to sit down. A halfpenny, if you are a pig."`,
            ask: "And if I don't pay?",
            tell: `"Then I have to chase you," says Corbet. He looks at his knees, and all three of them think about it. "You would get a good start," he says. "You would get a very good start. I have never actually caught anybody. One of them came back and asked me if I was all right."`,
            more: { ask: 'What if I am a pig?', tell: `"Then I will want to see a hat," says Corbet.` }
        },
        {   // 2. Pigs in hats
            start: `"I will tell you the cleverest thing that I ever saw," says Corbet. "It had four legs, and it was wearing a bonnet."`,
            ask: 'A pig?',
            tell: `"A pig is a halfpenny," says Corbet. "But a man on foot goes over for nothing. So they put hats on the pigs. Good evening, Corbet, this is my uncle. And the uncle has got his nose in my boots." He wipes his eyes. "I let them through. If you have gone to the trouble of a hat."`,
            more: { ask: 'Every time?', tell: `"Once I asked," says Corbet. "I said, and what does your uncle do? And she said, he is retired. She didn't even stop to think." He lifts his mug. "To pigs," he says.` }
        },
        {   // 3. Twenty-two years on a bridge
            start: `"Twenty-two years," says Corbet. He taps the black dog on his chest. "In the same place. My wife used to say that she had married a gatepost."`,
            ask: "Didn't you get bored?",
            tell: `"Of a BRIDGE?" says Corbet. "Everybody goes over a bridge. Brides go over it, and dead people, and a man with a bear. You only have to stand still, and the whole world comes past, and it wipes its feet." He moves one of the spoons. "And now nobody comes. I stood there for a week, after the sky tore. It was like waiting for people who have already been."`,
            more: { ask: 'Who was the man with the bear?', tell: `"I never found out," says Corbet. "He told me that it was his uncle."` }
        },
        {   // 4. The one person he should not have let over
            start: `Corbet is not grinning. It makes him look like his own older brother. "He let everybody through," he says. "That is what they will put on my grave. Here lies Corbet. He let everybody through."`,
            ask: 'Who should you have stopped?',
            tell: [
                `"There was a boy," says Corbet. "It was at night, and it was the year that they were fighting about the river. He had a helmet on that came down over his ears. And he had drawn a mustache on himself, with soot. He had done it very carefully."`,
                { note: 'bridgeBoy', content: `"Men go over for nothing. He didn't know that. He thought that he had to pay, and he hadn't got a penny, so he gave me his [[spoon]]," says Corbet. "And I thought, well. He has gone to the trouble." He looks at his hands. "I saluted him," he says. "You should have seen how he walked."` }
            ],
            more: {
                ask: 'Did he come back?',
                tell: `"I was on that bridge for a good many years after that," says Corbet. "I looked at every single one that came over it."`,
                think: [
                    { text: 'He knows whose boy that was', suspect: 2 },
                    { text: 'He has been carrying that for a long time' },
                    { text: 'Why is he telling me?', suspect: 1 }
                ]
            }
        },
        {   // 5. The spoon. The first answer is only there if the player has put the two notes together
            start: `Corbet puts something on the table, and he keeps his hand over it. When he takes the hand away, there is a spoon. It is a good one. It is worn thin on one side, the way that they get when the same person has stirred with them for years. "I eat with it every night," he says. "I have never said anything to anybody. What would you do with it?"`,
            options: [
                {
                    text: 'Leave it in your bowl. She does the washing-up',
                    when: (g) => g.linked('boy'),
                    do: { light: 2, flags: { spoonBack: true } },
                    tell: `Corbet does not ask how you know. He turns the spoon over, and then he turns it over again. "She would know who had it," he says. "She would know how long." The fire settles. Then he gets up, and he carries his own bowl to the kitchen, which nobody does, and he comes back without it. He sits down. He does not know what to do with his hand.`
                },
                {
                    text: 'Keep it. You were the last one who saw him',
                    tell: `"That is what I say," says Corbet. "That is what I have been saying for years." He puts it back inside his shirt, behind the dog. It does not seem to have made him feel any better.`
                },
                {
                    text: 'Whose is it?', stay: true,
                    tell: `"If I told you that, you would look at her," says Corbet, and he puts his hand over it again.`
                }
            ]
        }
    ],

    // He can't stand silence, and he loves being teased.
    quiet: {
        lines: [
            `You don't say anything. Corbet puts up with it for a little while. "This is how it was in the winters," he says. "I used to talk to the chain."`,
            `Neither of you says anything. A log falls over in the fire. "Halt," says Corbet to the log.`
        ]
    },
    tease: {
        good: true,
        lines: [
            `<<"Twenty-two years, and you never caught anybody.">>\n\n"I caught a pig once," says Corbet. "It had come to give itself up." He hits the table with the flat of his hand, and he moves his stool closer.`,
            `<<"I heard that the bridge is glad of the rest.">>\n\nCorbet puts his hand on the black dog, as if you had shot it. "That is a terrible thing to say about a bridge," he says. He is delighted.`
        ]
    },
    hurt: `"Bridge is shut," says Corbet.`,
    sorry: `"No harm done," says Corbet.`,
    drink: [
        `Corbet holds up the mug. "To people who pay," he says. "Both of them."`,
        `"A penny for the mug, and a halfpenny for what is in it," says Corbet, and he pretends to let you through.`
    ],
    turn: [
        `"Move along, now," says Corbet. "You are holding up the traffic." There isn't any traffic.`,
        `Corbet puts his feet up on the stool that you have just left, and he shuts his eyes. The bridge is closed.`
    ],
    busy: `"Bridge is shut," says Corbet. "There is a pig on it."`,
    again: [
        `Corbet lifts his mug. "To pigs," he says.`,
        `"Pass," says Corbet. You are the only person that he says it to.`,
        `"No hat?" says Corbet. He shakes his head. "You are not even trying."`
    ],
    beat: `Corbet moves the salt a little further along his bridge.`,
    hard: {
        ask: 'What did he look like, that boy?',
        tell: `"Like his mother," says Corbet. Then he stops, with his mug halfway. "I expect," he says. "They mostly do." He drinks, and he looks at everything in the room except the kitchen door.`,
        think: [{ text: 'He should tell her', suspect: 2 }, { text: 'How could he tell her?', suspect: -2 }]
    },
    noticed: `"I used to look at people like that," says Corbet. "It was my job. You get a crease, just here." He points between your eyes. He has not pushed the stool out.`,
    wrong: `"No harm done," says Corbet. "I have been let off more often than anybody in this town. It would look bad."`,
    away: {
        Garrick: `"He is looking for his hat," says Corbet. "It went out by itself."`,
        Emmerich: `"Listen," says Corbet. You listen. "That is him, out in the yard, standing to attention. You can hear his knees."`,
        Dunstan: `"He has gone out to see if it is eleven," says Corbet.`
    }
};
