/** Nan, the cook. Feeds people so that they can't leave. Nobody connects her fourth step with Corbet's. The player can. */
export const NAN = {
    name: 'Nan', about: 'The cook', them: 'her', they: 'She',
    drinkText: 'Make her sit down for a minute',
    moods: [
        {
            hint: 'Bossy tonight',
            sight: `Nan has come out of the kitchen to see whether people are finishing. She stands behind them with her hands folded until they do.`,
            open: `"Elbows," says Nan. You take them off the table. You had not known that they were on it.`
        },
        {
            hint: 'Tired tonight',
            sight: `Nan is sitting down. Nobody in the room has ever seen it before, and they are all pretending not to look.`,
            open: `"My feet have gone home without me," says Nan. "Sit. You don't have to talk. Just eat where I can see it."`
        },
        {
            hint: 'Pleased tonight',
            sight: `Nan is leaning in the kitchen door with a spoon in her hand. She is looking at a row of empty bowls, the way that other people look at the sea.`,
            open: `"Look at that," says Nan. She tips up an empty bowl, so that you can see the bottom of it. "He wiped it. With his BREAD." She looks as if she might frame it.`
        }
    ],
    face: {
        lines: `Nan puts a bowl down in front of you before you have asked for anything. "No onions," she says. "I picked them out for..." She stops. She looks at you, and then she looks at the bowl, for quite a long time. "No," says Nan. "Well. That was somebody else." She takes it away again, and she comes back with onions.`,
        think: [
            { text: 'She knows more about him than that', suspect: 2 },
            { text: 'She is only being kind' },
            { text: 'I wish that people would finish their sentences', suspect: 1 }
        ]
    },

    steps: [
        {   // 1. You are too thin
            start: `"You are too thin," says Nan. "I don't know what they do with people, where you are from. I don't think that they look at them."`,
            ask: "I'm not hungry",
            tell: `"Nobody asked you if you were hungry," says Nan. She fills the bowl. "Hungry is when you are nine, and you have been up a tree. This is soup. You eat it because it is there, and because somebody stood over it." She watches you eat three spoonfuls. "There," she says, as if she had put out a fire.`,
            more: { ask: 'What is in it?', tell: `"Onions," says Nan. She seems to think that this is a full answer.` }
        },
        {   // 2. Who took the good spoon (Corbet has it)
            start: `"Somebody in this room has got my good spoon," says Nan. She does not say it loudly. All the same, half of the room looks at what it is holding.`,
            ask: "How do you know that it's one of us?",
            tell: `"Because I can hear it," says Nan. "All the others scrape. They are cheap, and they scrape, and I lie in bed and I still hear them. And then there is one that doesn't. Somebody in here eats his soup every night without a sound." She looks along the benches, slowly, from one end to the other. "I had that spoon from my mother," she says.`,
            more: { ask: 'What will you do to him?', tell: `"Nothing," says Nan. "I am going to give everybody else pudding."` }
        },
        {   // 3. Three bad weathers, three generations of soup. She says twelve years. Sir Emmerich says eleven
            start: `"My mother cooked through the last bad weather, and her mother cooked through the one before," says Nan. "The roof goes, and people stand about in the road, and what they say is, what is there to eat?"`,
            ask: 'You just carried on cooking?',
            tell: { note: 'twelve', content: `"I had a pie in, the night that the old Duke went," says Nan. "Twelve years. You don't forget a pie like that. The whole oven walked across the kitchen, and I walked after it. I said, you are not going anywhere with my pie."` },
            more: { ask: 'And then?', tell: `"And then I took it out when it was done," says Nan. "He was dead already. It wanted another ten minutes."` }
        },
        {   // 4. Whom she still lays a plate for
            start: `There is always one plate too many on the end of that table. You have counted them twice. It has a knife and a spoon, and a piece of bread with a cloth over it, and nobody ever sits there.`,
            ask: 'Whose is that?',
            tell: [
                `"That is only in case," says Nan. She straightens the spoon. "My youngest. He was sixteen. It was the Duke's last fight, the one about the river, and they were shouting for men in the square. He could hear it from his bed."`,
                { note: 'nanBoy', content: `"He took his father's helmet off that hook. It came down over his ears," says Nan. "I heard him go. I didn't get up. I thought, he will get as far as the bridge, and they will laugh at him, and he will be back for his breakfast." She puts the cloth back over the bread. "So I put it out," she says.` }
            ],
            more: { ask: 'How long ago was that?', tell: `"It is fresh bread," says Nan. "If that is what you are asking."` }
        },
        {   // 5. The plate
            start: `"Not there," says Nan. You had been about to sit down in the usual place. She takes you by the sleeve, and she walks you along to the end of the table, to the plate with the cloth on it. "It is only a plate," she says. "It does no good to anybody like that."`,
            options: [
                {
                    text: 'Sit down and eat',
                    do: { heal: 'full', light: 1, flags: { nanPlate: true } },
                    tell: `You sit down. The bread is still warm. She stands behind you with her hands folded, and this time she does not say anything about your elbows. When you have finished she washes the plate herself, and she puts it back in the same place, with a clean cloth. "Same time tomorrow," says Nan.`
                },
                {
                    text: "I can't take his place",
                    do: { flags: { nanPlate: true } },
                    tell: `"No," says Nan. "You can't. I was not offering you that. I was offering you supper." She waits, with her hand on the back of the chair. It is a very ordinary chair. After a while you find that you are sitting on it.`
                },
                {
                    text: 'What if he comes back?',
                    do: { light: 1, flags: { nanPlate: true } },
                    tell: `"Then he can shout at you himself," says Nan. "He had a good pair of lungs. He can have the chair, and you can have the bench, and I will get out another plate." She pulls the chair out for you. "I have got other plates," she says.`
                }
            ]
        }
    ],

    // Somebody who eats and says nothing is the best kind of person. Teasing her is a mistake that you make once.
    quiet: {
        good: true,
        lines: [
            `You don't say anything, and you eat. Nan does not say anything either, and she watches you do it. It is possibly the nicest thing that you could have said.`,
            `You finish the bowl without a word. She fills it again, without one.`
        ]
    },
    tease: {
        lines: [
            `<<"It needs salt.">>\n\nThe room goes completely quiet. Nan takes the bowl away, and looks into it. "A man said that to me once," she says. "He did the washing-up until Easter." She gives it back to you. You eat it.`,
            `<<"I have had better.">>\n\n"I should hope so," says Nan. "You are still too thin for it to have been much better." She does not take her eyes off your spoon.`
        ]
    },
    hurt: `Nan does not look up.`,
    sorry: `"Eat," says Nan.`,
    drink: [
        `You give the boy two coins to do the washing-up. Nan sits down. She looks at her own hands in her lap, as if somebody had left them there. "Well," she says. "So this is what it looks like from here."`,
        `"I don't drink when there is a fire lit," says Nan. But she takes the stool, and she puts her feet up on a barrel, and she lets out a breath that she has been holding since the morning.`
    ],
    turn: [
        `Something hisses in the kitchen. Nan has gone before the sound has.`,
        `"You will sit there until that is finished," says Nan. She does not mean the talking.`
    ],
    busy: `"I have got forty people and one ladle," says Nan. "Later."`,
    again: [
        `"Is that bowl empty?" says Nan. It is not. She waits.`,
        `Nan puts bread in your pocket as she goes by. She does not stop, and she does not look at you.`,
        `"There you are," says Nan. The bowl was already on the table. It is still too hot to eat, so she knew almost exactly when.`
    ],
    beat: `Nan wipes her hands on her apron. They were clean already.`,
    hard: {
        ask: 'How well did you know him?',
        tell: { note: 'thursday', content: `She does not ask you who. "He sat over there. Every Thursday, and no onions," says Nan. "He paid for two suppers, and he ate one, and he looked at the other one until it was cold." She folds her cloth into a square, and then into a smaller square. "I never asked him who it was for. You always think that you will ask the next time."` },
        think: [{ text: 'And she never asked him if he was all right', suspect: 2 }, { text: 'She remembered the onions', suspect: -2 }]
    },
    noticed: `"If you have something to say about my kitchen, you can come and say it in my kitchen," says Nan. There is no soup in front of you. It is the first time. It is surprising how much you notice it.`,
    wrong: `Nan says nothing at all. A bowl arrives. It is full to the very top, which is how she says it.`,
    away: {
        Dunstan: `"Not in yet," says Nan. "It is very peaceful. I don't like it."`,
        Emmerich: `"He will be out in the yard, standing," says Nan. "I send the boy out to him with something hot. And he salutes him! The boy is seven. He has been no use to me since."`,
        Pell: `"If he is out, then it is before nine," says Nan. "If he is in, then it is after. It is all that anybody ever needed him for, and don't you tell him that I said so."`
    }
};
