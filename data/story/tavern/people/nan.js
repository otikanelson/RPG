/** Nan, the cook. Feeds people so that they can't leave. Nobody connects her fourth step with Corbet's. The player can. */
export const NAN = {
    name: 'Nan', about: 'The cook', them: 'her', they: 'She',
    faces: { normal: 'straight', laugh: 'laughing', cross: 'eyebrow', soft: 'soft' }, stands: 'nan-potato',
    drinkText: 'Make her sit down for a minute',
    face: `A broad woman is chopping onions at the long table. She looks up, and the knife stops. She looks at you for as long as it takes a drop to run down the window. Then the knife goes on again. "You are letting the heat out," says Nan.`,

    steps: [
        {   // 1. You are too thin
            start: `Nan wipes her hands, takes you by the chin, and turns your face to the light. She does not like what she finds. "You are too thin," she says. "I don't know what they do with people, where you are from. I don't think that they look at them."`,
            ask: "I'm not hungry",
            tell: [
                `"Nobody asked you if you were hungry," says Nan. She takes a bowl down and fills it. "Hungry is when you are nine, and you have been up a tree. This is soup. You eat it because it is there, and because somebody stood over it."`,
                { face: 'soft', content: `She stands over you with the ladle and watches you eat three spoonfuls. "There," she says, as if she had put out a fire.` }
            ],
            more: { ask: 'What is in it?', tell: `"Onions," says Nan, and goes back to chopping them. She seems to think that this is a full answer.` }
        },
        {   // 2. Who took the good spoon (Corbet has it)
            start: `Nan is counting spoons into a jug. She gets to the end, and tips them out, and counts them again. "Somebody in this house has got my good spoon," she says. She does not say it loudly. All the same, on the other side of the door, half of the room looks at what it is holding.`,
            ask: "How do you know that it's one of them?",
            tell: [
                `"Because I can hear it," says Nan. "All the others scrape. They are cheap, and they scrape, and I lie in bed and I still hear them. And then there is one that doesn't. Somebody out there eats his soup every night without a sound."`,
                { sound: 'glass', content: `She stands in the kitchen door with the jug on her hip, and looks along the benches, slowly, from one end to the other. Heads go down over bowls. "I had that spoon from my mother," says Nan.` }
            ],
            more: { ask: 'What will you do to him?', tell: `"Nothing," says Nan. She lifts down a very large dish. "I am going to give everybody else pudding."` }
        },
        {   // 3. Three bad weathers, three generations of soup. She says twelve years. Sir Emmerich says eleven
            start: `The wind gets into the chimney and blows smoke across the kitchen. Nan does not stop stirring. "My mother cooked through all of the bad weathers, and her mother cooked through the ones before that," she says. "The roof goes, and people stand about in the road, and what they say is, what is there to eat?"`,
            ask: 'You just carried on cooking?',
            tell: { note: 'twelve', content: `"I had a pie in, the night that the old Duke went," says Nan, and pats the side of the oven. "Twelve years. You don't forget a pie like that. The whole oven walked across the kitchen, and I walked after it. I said, you are not going anywhere with my pie."` },
            more: { ask: 'And then?', tell: `"And then I took it out when it was done," says Nan. She tastes what is on the ladle. "He was dead already. It wanted another ten minutes."` }
        },
        {   // 4. Whom she still lays a plate for
            at: ['sitting', 'potato'], serious: true,
            start: `There is one plate too many on the end of the long table. You have counted them twice. It has a knife and a spoon, and a piece of bread with a cloth over it, and nobody ever sits there. Nan sees you looking.`,
            ask: 'Whose is that?',
            tell: [
                { face: 'soft', content: `"That is only in case," says Nan. She sits down, which you have not often seen, and straightens the spoon. "My youngest. He was sixteen. It was the Duke's last fight, the one about the river, and they were shouting for men in the square. He could hear it from his bed."` },
                { face: 'soft', note: 'nanBoy', content: `"He took his father's helmet off that hook." She points without looking. The hook is empty. "It came down over his ears. I heard him go. I didn't get up. I thought, he will get as far as the bridge, and they will laugh at him, and he will be back for his breakfast."` },
                { face: 'soft', content: `She puts the cloth back over the bread, and tucks the edges in. "So I put it out," says Nan.` }
            ],
            more: { ask: 'How long ago was that?', tell: `Nan lifts the corner of the cloth and presses the bread with her thumb. "It is fresh bread," she says. "If that is what you are asking."` }
        },
        {   // 5. The plate
            start: `You are about to sit down in your usual place. "Not there," says Nan. She takes you by the sleeve, and walks you along to the end of the table, to the plate with the cloth on it. "It is only a plate," she says, and takes the cloth off. "It does no good to anybody like that."`,
            options: [
                {
                    text: 'Sit down and eat',
                    do: { heal: 'full', light: 1, flags: { nanPlate: true } },
                    tell: `You sit down. The bread is still warm. She stands behind you with her hands folded, and this time she does not say anything about your elbows. When you have finished she washes the plate herself, and puts it back in the same place, with a clean cloth. "Same time tomorrow," says Nan.`
                },
                {
                    text: "I can't take his place",
                    do: { flags: { nanPlate: true } },
                    tell: `"No," says Nan. "You can't. I was not offering you that. I was offering you supper." She waits, with her hand on the back of the chair. It is a very ordinary chair. After a while you find that you are sitting on it.`
                },
                {
                    text: 'What if he comes back?',
                    do: { light: 1, flags: { nanPlate: true } },
                    tell: `"Then he can shout at you himself," says Nan. "He had a good pair of lungs. He can have the chair, and you can have the bench, and I will get out another plate." She pulls the chair out for you, and it scrapes on the stones. "I have got other plates," she says.`
                }
            ]
        }
    ],

    // Somebody who works and says nothing is the best kind of person. Teasing her is a mistake that you make once.
    quiet: {
        good: true,
        lines: [
            `You don't say anything. You pick up a knife and go on peeling. Nan does not say anything either, and watches you do it. It is possibly the nicest thing that you could have said.`,
            `You get to the bottom of the bowl without a word. She takes it, fills it again, and puts it back, without one.`
        ]
    },
    tease: {
        lines: [
            `<<"It needs salt.">>\n\nThe whole kitchen goes quiet. Nan takes the bowl away, and looks into it. "A man said that to me once," she says. "He did the washing-up until Easter." She gives it back to you. You eat it.`,
            `<<"I have had better.">>\n\n"I should hope so," says Nan. "You are still too thin for it to have been much better." She folds her arms, and does not take her eyes off your spoon.`
        ]
    },
    hurt: `Nan is at the pot, with her back to you. She does not look up.`,
    sorry: `Nan goes on stirring for a long time. Then she puts a bowl on the table, and pushes it toward you. "Eat," she says.`,
    drink: [
        { sound: 'coins', content: `You give the boy two coins to do the washing-up. Nan sits down. She looks at her own hands in her lap, as if somebody had left them there. "Well," she says. "So this is what it looks like from here."` },
        `"I don't drink when there is a fire lit," says Nan. But she takes the stool, and puts her feet up on a barrel, and lets out a breath that she has been holding since the morning.`
    ],
    turn: [
        { sound: 'glass', content: `Something hisses on the fire. Nan has gone before the sound has.` },
        `Nan stands up and taps the side of your bowl. "You will sit there until that is finished," she says. She does not mean the talking.`
    ],
    busy: `Nan goes past with a pot held out in front of her. "I have got forty people and one ladle," she says. "Later."`,
    again: [
        `"Is that bowl empty?" says Nan over her shoulder. It is not. She waits.`,
        `Nan puts bread in your pocket as she goes by. She does not stop, and she does not look at you.`,
        `"There you are," says Nan. The bowl was already on the table. It is still too hot to eat, so she knew almost exactly when you would come.`
    ],
    beat: `Nan looks at you, to see if there is more. She wipes her hands on her apron. They were clean already.`,
    hard: {
        ask: 'How well did you know him?',
        tell: [
            `She does not ask you who. She stops chopping, and looks at a place by the wall, where there is a small table with one stool.`,
            { face: 'soft', note: 'thursday', content: `"He sat over there. Every Thursday, and no onions," says Nan. "He paid for two suppers, and he ate one, and he looked at the other one until it was cold."` },
            { face: 'soft', content: `She folds her cloth into a square, and then into a smaller square. "I never asked him who it was for," she says. "You always think that you will ask the next time."` }
        ],
        think: [{ text: 'And she never asked him if he was all right', suspect: 2 }, { text: 'She remembered the onions', suspect: -2 }]
    },
    noticed: `Everybody at the table has been given soup but you. It is the first time. It is surprising how much you notice it. "If you have something to say about my kitchen," says Nan, with her fists on the table, "you can come and say it in my kitchen."`,
    wrong: `Nan says nothing at all. She takes down a bowl, fills it to the very top, and sets it in front of you without spilling any. That is how she says it.`,
    away: {
        Dunstan: `"Not in yet," says Nan. She listens toward the door. "It is very peaceful. I don't like it."`,
        Emmerich: `"He will be out in the yard, standing," says Nan, and jerks her head at the window. "I send the boy out to him with something hot. And he salutes him! The boy is seven. He has been no use to me since."`,
        Pell: `"If he is out, then it is before nine," says Nan. "If he is in, then it is after. It is all that anybody ever needed him for, and don't you tell him that I said so."`
    }
};
