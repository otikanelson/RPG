/** Wren, who sweeps. About twenty, quick, nosy, and she keeps everything that she finds. */
export const WREN = {
    name: 'Wren', about: 'She sweeps', them: 'her', they: 'She',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'caught', soft: 'listening' }, stands: 'wren-shelf',

    steps: [
        {   // 1. Lift your feet
            start: `"Foot," says Wren. You lift one. She sweeps under it. "The other one," says Wren. "I'm not a magician."`,
            ask: 'Did you find anything?',
            tell: `"Sand," says Wren. She looks into the dustpan as if she were reading it. "White. So you've been by the south wall. And that's candle wax, and that's a bit of somebody's pie." She turns one of your boots over, and she runs her thumb along the edge of it. "And you walk on the outsides," she says. "You never used to do that."\n\nShe has gone on to the next pair before you have thought of an answer.`,
            more: { ask: 'Do you do that with everybody?', tell: `"It is all on the floor," says Wren. "People only ever look up. That's why nobody knows anything."` }
        },
        {   // 2. What people drop
            start: `"Guess what people drop the most," says Wren.`,
            ask: 'Money?',
            tell: `"No! They pick THAT up," says Wren. "Buttons. And then bread, and then pins. And after that it is bits of paper, with something on them that they were going to say to somebody." She takes one out of her sleeve. It has been folded so often that it is nearly round. "They practice it under the table. And then they get up, and they don't say it, and they drop it. I've got a whole box."`,
            more: { ask: 'What do they say?', tell: `"I don't know yet. I'm only up to K," says Wren. She looks at the paper from both ends. "This one has got two Ks in it," she says. "So it's probably rude."` }
        },
        {   // 3. Her shelf of lost things
            start: `"Do you want to see it?" says Wren. She doesn't say what. She has already got hold of your sleeve.`,
            ask: 'See what?',
            tell: [
                `There is a cupboard under the stairs, and behind the brooms in it there is a shelf. There are keys on it, and thimbles, and half of a comb, and a glass eye, and one glove after another. Each thing has got its own place, with a line of chalk around it.`,
                `"They can have them back," says Wren. "They only have to ask. Nobody ever asks."\n\n((We have got one of those at work. With labels.))`
            ],
            more: { ask: 'And if nobody ever comes?', tell: `"Then I've got them," says Wren. "That isn't the same as nobody having them."` }
        },
        {   // 4. The thing that she has not found
            at: ['under'], serious: true,
            start: `Wren has got her cheek on the boards, and she is looking along the floor, the way that you look along a street. "I do this every night, when they've gone," she says. "I go from one wall to the other one. I have never told anybody what for."`,
            ask: 'What are you looking for?',
            tell: [
                `"My mother's ring. It came off in the wind. The big one, in Rope Street, four years ago," says Wren. "I had hold of her hand. I was the one who had hold of it. And then I had only got the glove."`,
                `She moves the candle a little further along. "It won't be in HERE," says Wren. "I do know that. But everybody comes in here in the end. And they have all got mud on their boots."`
            ],
            more: {
                ask: 'Is that why you do the boots?',
                tell: `Wren looks at you as if you were something on the floor that she had not expected. "Nobody has ever asked me that," she says. "Don't you tell Nan. She thinks that I'm tidy."`,
                think: [
                    { text: "She goes through everybody's things", suspect: 2 },
                    { text: 'I would look, too' },
                    { text: 'What does she do when she finds something else?', suspect: 1 }
                ]
            }
        },
        {   // 5. A button
            start: `"Hold out your hand," says Wren. "Shut your eyes. No, properly." She drops something into it. It is a button. It is made of horn, and it has got a bit of gray thread in it. You look down at your coat. There is a place where there is only the thread. "It was by the door," says Wren. "I've had it for ages."`,
            options: [
                {
                    text: 'Can you sew it on?',
                    do: { light: 1, flags: { wrenButton: 'sewn' } },
                    tell: `She does it there and then, with her tongue between her teeth, and she won't let you breathe. She bites off the thread. "There," says Wren. "Now you're all here."`
                },
                {
                    text: 'Put it back on your shelf',
                    do: { light: 1, flags: { wrenButton: 'shelf' } },
                    tell: `She looks at you as if you had given HER something. She puts it next to the glass eye, and she draws a very neat line of chalk around it. "You can have it back," says Wren. "You only have to ask."`
                },
                {
                    text: 'Whose was it?', stay: true,
                    tell: `"Yours," says Wren. "It's your coat. That's how it works."`
                }
            ]
        }
    ],

    quiet: {
        lines: [
            `You don't say anything. Wren stops sweeping, and she listens to it. "You're doing that on purpose," she says.`,
            `You keep your mouth shut. Wren looks at your pockets instead. It is worse.`
        ]
    },
    tease: {
        lines: [
            `<<"You missed a bit.">>\n\n"That's YOU," says Wren. "You're standing on it."`,
            `<<"Does Nan know that you're reading her floor?">>\n\n"Nan can't read," says Wren. "I've got two letters more than she has."`
        ]
    },
    hurt: `Wren sweeps the dust over your feet.`,
    sorry: `"All right," says Wren. She sweeps it off again.`,
    drink: [
        `Wren drinks half of it, and she looks at the floor through the bottom of the mug. "Everything is further away," she says. She seems to like it.`,
        `"Is it a big one?" says Wren. She holds it in both hands. By the time that you look again there is a spoon in it, and she has gone, and it wasn't your spoon.`
    ],
    turn: [
        `Somebody has dropped something at the other end of the room. Wren has gone before it has stopped rolling.`,
        `"Feet," says Wren. She is not talking to you any more. She is talking to your feet.`
    ],
    again: [
        `"South wall again," says Wren. She has not even looked up.`,
        `Wren puts something in your pocket as she goes by. It is your own handkerchief.`,
        `"I'm up to R!" says Wren.`
    ],
    beat: `Wren sweeps the same board twice, to have a reason for standing there.`,
    hard: {
        ask: 'What did you take out of my pocket?',
        tell: `"Nothing!" says Wren. Then she takes her hand out of her apron, and she gives you your handkerchief. It has been washed. It has been ironed, too. "You blow your nose like a goose," she says. "I couldn't listen to it."`,
        think: [{ text: 'And what did she find before that?', suspect: 2 }, { text: 'That was a kind thing to steal', suspect: -2 }]
    },
    noticed: `"I haven't GOT it," says Wren. You had not asked her for anything. She turns out both of her pockets. There is a great deal in them, and none of it is yours.`,
    wrong: `"Everybody thinks that it's me," says Wren. "It mostly is." She puts the things back in her pockets, one at a time.`,
    away: {
        Garrick: `"You can always tell when he's not in," says Wren. "The boards come back up."`,
        Hesta: `"She's been and gone," says Wren. "Look. Bucket, bucket, bucket, and one foot. She was carrying somebody."`
    }
};
