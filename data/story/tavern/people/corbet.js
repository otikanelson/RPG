/** Corbet, who guarded the bridge. Lets people off, tells stories. The one story that he doesn't tell is his fourth step. */
export const CORBET = {
    name: 'Corbet', about: 'He guarded the bridge', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'serious', soft: 'homesick' }, stands: 'corbet-broom',
    face: `An old man in a soldier's coat with a black dog on the chest is sitting at the end of a bench. He moves up for you before you have asked him to, and puts his mug where there will be room for yours. Then he looks at the mug, and takes it back. "Evening, stranger," says Corbet.`,

    steps: [
        {   // 1. You didn't pay
            start: `Corbet watches you sit down. He looks at the door, and then at you, and then at the door again. "You didn't pay, you know," he says out of the side of his mouth, as if he were doing you a favor. "When you came in here. I am not angry. I only have to say it."`,
            ask: 'What happens now?',
            tell: `"Now I have to chase you," says Corbet. He looks down at his knees, and rubs one of them, and all three of them think about it. "You would get a good start," he says. "You would get a very good start. I have never actually caught anybody. One of them came back and asked me if I was all right."`,
            more: { ask: 'And if I pay?', tell: `"Nobody has ever tried it," says Corbet. He looks quite worried, and puts both hands under the table. "I don't know what I would do with my hands."` }
        },
        {   // 2. Pigs in hats
            start: `Corbet lays a row of spoons across the table to make a bridge, and stands the salt at one end of it. "I will tell you the cleverest thing that I ever saw," he says. "It had four legs, and it was wearing a bonnet."`,
            ask: 'A pig?',
            tell: [
                `"A pig is a halfpenny," says Corbet, and walks a crust of bread up to the salt. "But a man on foot goes over for nothing. So they put hats on the pigs. Good evening, Corbet, this is my uncle. And the uncle has got his nose in my boots."`,
                { face: 'laugh', content: `He wipes his eyes with the back of his hand. "I let them through," he says, and hops the crust over the spoons. "If you have gone to the trouble of a hat."` }
            ],
            more: { ask: 'Every time?', tell: `"Once I asked," says Corbet. "I said, and what does your uncle do? And she said, he is retired. She didn't even stop to think." He lifts his mug to the whole table. "To pigs," he says.` }
        },
        {   // 3. Twenty-two years on a bridge
            start: `Corbet is rubbing the black dog on his coat with his thumb. Most of the stitches of one ear are gone. "Twenty-two years," he says, and taps it. "In the same place. My wife used to say that she had married a gatepost."`,
            ask: "Didn't you get bored?",
            tell: [
                `"Of a BRIDGE?" says Corbet. He sits up straight. "Everybody goes over a bridge. Brides go over it, and dead people, and a man with a bear. You only have to stand still, and the whole world comes past, and it wipes its feet."`,
                { face: 'soft', content: `He moves one of the spoons out of line, and looks at the gap. "And now nobody comes," says Corbet. "I stood there for a week, after the ground shook. It was like waiting for people who have already been."` }
            ],
            more: { ask: 'Who was the man with the bear?', tell: `"I never found out," says Corbet, and shakes his head over it. "He told me that it was his uncle."` }
        },
        {   // 4. The one person he should not have let over
            at: ['step'], serious: true,
            start: `Corbet is sitting on the cold step, with the kitchen door shut behind him. He is not grinning. It makes him look like his own older brother. "He let everybody through," he says to the dark. "That is what they will put on my grave. Here lies Corbet. He let everybody through."`,
            ask: 'Who should you have stopped?',
            tell: [
                { face: 'soft', content: `He does not answer for some time. Then he shifts over, so that you can sit. "There was a boy," says Corbet. "It was at night, and it was the year that they were fighting about the river. He had a helmet on that came down over his ears. And he had drawn a mustache on himself, with soot. He had done it very carefully."` },
                { face: 'soft', note: 'bridgeBoy', content: `"Men go over for nothing. He didn't know that. He thought that he had to pay, and he hadn't got a penny, so he gave me his [[spoon]]," says Corbet. "And I thought, well. He has gone to the trouble."` },
                { face: 'soft', content: `He looks at his hands. One of them goes up toward his forehead, and stops. "I saluted him," he says. "You should have seen how he walked."` }
            ],
            more: {
                ask: 'Did he come back?',
                tell: `Corbet looks up the lane, the way that a man looks along a road. "I was on that bridge for a good many years after that," he says. "I looked at every single one that came over it."`,
                think: [
                    { text: 'He knows whose boy that was', suspect: 2 },
                    { text: 'He has been carrying that for a long time' },
                    { text: 'Why is he telling me?', suspect: 1 }
                ]
            }
        },
        {   // 5. The spoon. The first answer is only there if the player has put the two notes together
            at: ['step', 'spoons'],
            start: [
                `Corbet looks toward the kitchen. The door is shut. He puts something down between the two of you, and keeps his hand over it for a long time.`,
                { sound: 'glass', content: `When he takes the hand away, there is a spoon. It is a good one. It is worn thin on one side, the way that they get when the same person has stirred with them for years. "I eat with it every night," says Corbet. "I have never said anything to anybody. What would you do with it?"` }
            ],
            options: [
                {
                    text: 'Leave it in your bowl. She does the washing-up',
                    when: (g) => g.linked('boy'),
                    do: { light: 2, flags: { spoonBack: true } },
                    tell: `Corbet does not ask how you know. He turns the spoon over, and then he turns it over again. "She would know who had it," he says. "She would know how long." The fire settles. Then he gets up, and carries his own bowl to the kitchen, which nobody does, and comes back without it. He sits down. He does not know what to do with his hand.`
                },
                {
                    text: 'Keep it. You were the last one who saw him',
                    tell: `"That is what I say," says Corbet. "That is what I have been saying for years." He puts it back inside his shirt, behind the dog, and buttons the coat over it. It does not seem to have made him feel any better.`
                },
                {
                    text: 'Whose is it?', stay: true,
                    tell: `Corbet looks at the kitchen door, and then quickly away from it. "If I told you that, you would look at her," he says, and puts his hand over the spoon again.`
                }
            ]
        }
    ],

    // He can't stand silence, and he loves being teased.
    quiet: {
        lines: [
            `You don't say anything. Corbet puts up with it for a little while, and drums his fingers. "This is how it was in the winters," he says. "I used to talk to the chain."`,
            `Neither of you says anything. A log falls over in the fire. "Halt," says Corbet to the log.`
        ]
    },
    tease: {
        good: true,
        lines: [
            `<<"Twenty-two years, and you never caught anybody.">>\n\n"I caught a pig once," says Corbet. "It had come to give itself up." He hits the table with the flat of his hand, so that the spoons jump, and moves his stool closer.`,
            `<<"I heard that the bridge is glad of the rest.">>\n\nCorbet puts his hand over the black dog, as if you had shot it. "That is a terrible thing to say about a bridge," he says. He is delighted.`
        ]
    },
    hurt: `Corbet puts his boot up on the end of the bench, where you were going to sit. "Bridge is shut," he says.`,
    sorry: `Corbet thinks about it, and takes his boot down. "No harm done," he says.`,
    drink: [
        { sound: 'glass', content: `Corbet holds up the mug. "To people who pay," he says. He looks around the room. "Both of them."` },
        { sound: 'glass', content: `"A penny for the mug, and a halfpenny for what is in it," says Corbet. He holds out his arm like a bar, and then lifts it, and pretends to let you through.` }
    ],
    turn: [
        `"Move along, now," says Corbet, and waves you on. "You are holding up the traffic." There isn't any traffic.`,
        `Corbet puts his feet up on the stool that you have just left, and shuts his eyes. The bridge is closed.`
    ],
    busy: `Corbet does not open his eyes. "Bridge is shut," he says. "There is a pig on it."`,
    again: [
        `Corbet sees you, and lifts his mug. "To pigs," he says.`,
        `Corbet looks you over, as if you had a cart behind you. "Pass," he says. You are the only person that he says it to.`,
        `"No hat?" says Corbet. He shakes his head. "You are not even trying."`
    ],
    beat: `Corbet waits, and gives up waiting. He moves the salt a little further along his bridge.`,
    hard: {
        ask: 'What did he look like, that boy?',
        tell: [
            `"Like his mother," says Corbet.`,
            { face: 'soft', content: `Then he stops, with his mug halfway to his mouth. "I expect," he says. "They mostly do." He drinks, and looks at everything in the room except the kitchen door.` }
        ],
        think: [{ text: 'He should tell her', suspect: 2 }, { text: 'How could he tell her?', suspect: -2 }]
    },
    noticed: `"I used to look at people like that," says Corbet. "It was my job. You get a crease, just here." He points between your eyes. He has not pushed the stool out for you.`,
    wrong: `Corbet pushes the stool out with his foot. "No harm done," he says. "I have been let off more often than anybody in this town. It would look bad."`,
    away: {
        Garrick: `"He is looking for his hat," says Corbet, and nods at the door. "It went out by itself."`,
        Emmerich: `"Listen," says Corbet. You listen. "That is him, out in the yard, standing to attention. You can hear his knees."`,
        Dunstan: `"He has gone out to see if it is eleven," says Corbet.`
    }
};
