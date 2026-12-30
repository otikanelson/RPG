/** Garrick, the cooper. Loud, vain about his beard, generous. */
export const GARRICK = {
    name: 'Garrick', about: 'The cooper', them: 'him', they: 'He',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'outraged', soft: 'moved' }, stands: 'garrick-barrel',
    face: `A man with a great red beard and iron rings in it takes your arm above the elbow, and feels it, the way that you look over a good tool. "He owed me a rematch," says Garrick. "You will have to do it. It is a good arm. He never knew what to do with it."`,

    steps: [
        {   // 1. Arm wrestling
            at: ['arm', 'barrels'],
            start: `Garrick sits down across from you and plants his elbow on the wood. Then he moves the mugs out of the way. He does it slowly, one at a time, so that people have got time to come over. He opens his hand, and waits.`,
            ask: 'Go on, then',
            tell: [
                `You put your hand in his.`,
                { face: 'laugh', sound: 'thud', content: `You are looking at the ceiling before you have understood that it has started. There is a ring of faces up there, looking down at you, and most of them are being kind about it. "You lasted longer than the baker," says Garrick, and hauls you up.` }
            ],
            more: { ask: 'Best of three?', tell: `"THAT is the spirit," says Garrick, and puts his elbow back. He does it again. This time he lets you have a look at it first.` }
        },
        {   // 2. The beard, and the rings in it
            start: `Garrick is combing his beard with a small wooden comb. He stops. "You are looking at the beard," he says. You weren't. You are now.`,
            ask: 'What are the rings for?',
            tell: [
                `"Every cooper makes one good barrel," says Garrick. "Most of them ONLY make one. When it is so tight that it will still be holding beer when your grandchildren are dead, your master takes a ring off it, and he puts it on YOU."`,
                `He lifts his chin, so that you can see all of them, and they click together. "Three," says Garrick. "I would have more, but my neck is only a neck."`
            ],
            more: { ask: 'Who gave you the third one?', tell: { face: 'soft', content: `Garrick takes the lowest ring between two fingers. "He was dead by then," he says. "I had to put that one on by myself. I said what he would have said." He clears his throat. "He would have said, it's all right, I suppose."` } }
        },
        {   // 3. Barrels
            start: `Garrick slaps the side of a barrel, and puts his ear to it, and nods. Somebody at the next table laughs at him. "Barrels," says Garrick. "Everybody laughs. And then I ask them what they keep things in."`,
            ask: 'What do you keep in yours?',
            tell: [
                `"Beer. Fish. Nails. My aunt," says Garrick. "Only for one afternoon. There was a weather." He knocks on the one that you are leaning on. "That is mine. That one over there is mine too. And the Bishop was buried in one of mine."`,
                { face: 'soft', note: 'barrel', content: `He turns his mug around in his hands. "Well," says Garrick. "They buried the barrel. They never did find the Bishop."` }
            ],
            more: {
                ask: 'Then what was in it?',
                tell: `"It was a very good barrel," says Garrick. He looks at the ceiling. He goes on looking at it for longer than there is ceiling.`,
                think: [
                    { text: 'He knows what was in it', suspect: 2 },
                    { text: 'He is only proud of his barrels' },
                    { text: 'That is not an answer', suspect: 1 }
                ]
            }
        },
        {   // 4. The barrel that he can't bring himself to sell
            serious: true,
            start: `There is a small barrel behind the others, with a cloth over it. A man puts his mug down on it. Garrick picks the mug up, gives it back to him, and wipes the place with his own sleeve. He does not shout. It is very strange to see.`,
            ask: 'What is that one?',
            tell: [
                { face: 'soft', content: `"That one is not for sale," says Garrick. He kneels down, which takes some time, and lifts the cloth. It is only half a barrel, cut the long way, on two curved pieces of wood.` },
                { face: 'soft', sound: 'creak', content: `He touches it with one finger, and it tips, and comes back, and tips. "It rocks," says Garrick. "Barrels are not supposed to rock. It is the best thing that I ever made, and I have never put a ring on for it."` }
            ],
            more: { ask: 'Who did you make it for?', tell: `"It was for the spring," says Garrick. He stops it rocking with his hand, and puts the cloth back. "And then we didn't need it."` }
        },
        {   // 5. It is only taking up room
            start: `Garrick is standing with his hands on his hips, looking at the little barrel under its cloth. "It is taking up room," he says. "I have been telling myself that. I said, Garrick, it is only wood, and there are people sleeping on the stairs."`,
            options: [
                {
                    text: 'There is a baby upstairs, sleeping in a drawer',
                    do: { light: 2, flags: { cradle: true } },
                    tell: `Garrick looks at the ceiling. "In a DRAWER?" he says. He is so angry that two people get up and leave. Then he picks up the little barrel, cloth and all, and carries it up the stairs in both arms. He goes very slowly, and he does not bump it on anything, the whole way up.`
                },
                {
                    text: "Keep it. It isn't in anybody's way",
                    tell: `"No," says Garrick. "It isn't, is it?" He moves the whole row of barrels along, scraping, to make more room around it. "That is what I said as well," he says.`
                },
                {
                    text: 'You could sell it',
                    tell: `"To WHO?" says Garrick. He looks around the room as if he were really considering it. He looks at all of them, one after another, and none of them is good enough. "No," he says.`
                }
            ]
        }
    ],

    // Silence worries him. Teasing is how you make a friend of him.
    quiet: {
        lines: [
            `You don't say anything. Garrick can't bear it. He looks at you, and down at his beard, and at you. "Is something wrong with it?" he says.`,
            `Nobody says anything. Garrick starts to hum. He hums a whole song, and does the drums on the table.`
        ]
    },
    tease: {
        good: true,
        lines: [
            `<<"Is there a man behind that, or is it all beard?">>\n\n"Nobody has ever got far enough in to find out," says Garrick. He bangs on the bar with his fist. "Give this one a drink!" he shouts. "This one is paying."`,
            `<<"I heard that your barrels leak.">>\n\nThe whole bar holds its breath. Garrick begins to shake, from the boots up, and it comes out at the top as a laugh like a cart going over a bridge. "WHO said that?" he says. "I will drown him in one."`
        ]
    },
    hurt: `Garrick turns on his stool until you are talking to his back. His back has nothing to say to you.`,
    sorry: `"I had FORGOTTEN it," says Garrick, and turns around much too quickly. He hadn't.`,
    drink: [
        { sound: 'glass', content: `Garrick wraps his whole hand around it. "Now THAT," he says, "is a friend." He says it to the mug.` },
        { sound: 'glass', content: `Garrick drinks it in one go, and puts the mug upside down on his head, to show everybody that it is empty. It wasn't, quite.` }
    ],
    turn: [
        `Somebody at the end of the bar says that he can lift more than Garrick can. "Excuse me," says Garrick. He gives you his mug to hold.`,
        `Garrick has found somebody who has not heard about the rings. You have lost him.`
    ],
    busy: `Garrick has his chin in the air, and three people are admiring it. "Not now," he says. "I am being looked at."`,
    again: [
        `"Best of three?" says Garrick, and moves the mugs out of the way.`,
        `"HERE is the one who lasted longer than the baker!" shouts Garrick. The baker is sitting right there.`,
        `Garrick rolls the good barrel over for you to sit on. He knocks on it first, to ask it.`
    ],
    beat: `Garrick straightens the three rings in his beard. They were straight.`,
    hard: {
        ask: 'What did you put in that barrel?',
        tell: [
            `Garrick looks over his shoulder, and pulls you close by the collar.`,
            { face: 'soft', content: `"Stones," he says. "From the fish steps. Six of us went to pick it up, and it came up like a hat. And his housekeeper was standing there, in her good coat, with the flowers. So I said that I had forgotten the lid."` },
            { face: 'soft', content: `He rubs his beard. "She thanked me for how heavy it was," says Garrick. "She brings flowers every spring. I have never told anybody. And if YOU do, I will sit on you."` }
        ],
        think: [{ text: 'What else has he put stones in?', suspect: 2 }, { text: 'That was a kind thing to do', suspect: -2 }]
    },
    noticed: `"You are looking at me like a customer," says Garrick. "The kind that knocks on things." He does not move the mugs, and he does not put his elbow on the table.`,
    wrong: `"I KNEW it," says Garrick. He hugs you. There is a noise somewhere in your back, like a small door opening.`,
    away: {
        Corbet: `"Good," says Garrick, and pulls a small green hat out of his coat. "Then I can wear my hat."`,
        Tam: `"He has gone home to be tall," says Garrick. He looks at the empty end of the bar for a while. "You would expect to have more room without him," he says.`,
        Dunstan: `"It is quiet, isn't it?" says Garrick, and cups his ear. "I can hear myself sing."`
    }
};
