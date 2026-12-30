/** People who are only here on some evenings: Ragnor or Eliza (when Tobin is home), and Corin. How they get here: ../visitors.js */
import { isHere } from '../../../../systems/House.js';

const visits = (g, who) => g.flag('visits')?.[who] || 0;

export const VISITORS_AT_HOME = [
    // ---------------------------------------------------------------- Ragnor
    {
        id: 'ragnor', who: ['Ragnor'], room: 'big', spot: 'front', parts: ['early', 'supper'], weight: 60,
        doing: 'Reading the price list', cast: ['ragnor-prices'], leave: 'Leave him to it',
        nights: [
            {
                look: `The list of prices is chalked on a board over the bar. Ragnor is standing in front of it in his good coat with his arms folded, and he is reading it from the top to the bottom. Then he reads it again, from the bottom to the top. "TWO," says Ragnor. "For SOUP."\n\n"With bread," says Osk.`,
                choices: [
                    { text: 'It is very good soup', cheer: 5, tell: `"I don't doubt it," says Ragnor. "I am asking what it has got IN it." Osk tells him. He needs four words for it. "You are losing money on the turnips," says Ragnor. Osk has stopped wiping. "Go on," says Osk. You leave them alone. It would feel wrong to stand there and watch.` },
                    { text: 'What would you charge for soup?', cheer: 4, tell: `"I don't sell soup," says Ragnor. "If I did, nobody could afford it."` }
                ],
                again: `Ragnor and Osk have got their heads together over a piece of paper. Neither of them has blinked for some time.`
            },
            {
                look: `Ragnor has found out what Nan pays for salt. He has had to sit down. "In the Duke's time," he is saying to a man who only wanted to get past, "in the DUKE'S time, that would have been twice as much."`,
                choices: [
                    { text: 'Why twice as much?', tell: { note: 'spite', content: `"Because he put a tax on it. So that the king wouldn't get any," says Ragnor. "The king was two hundred miles away. He had his own salt. I don't suppose that he ever heard about it." He looks into his mug. "We ate without salt for six years," says Ragnor, "to teach a man a lesson who was having his dinner."` } },
                    { text: 'You could sell her some', cheer: 4, tell: `"I DO sell her some," says Ragnor. He looks at the paper again, with a terrible look on his face. "This is MY price," he says. "She has been telling people my PRICE."` }
                ],
                again: `Ragnor is explaining salt to the baker. The baker is crying.`
            },
            {
                look: `Garrick has seen Ragnor, and Ragnor has seen Garrick, and both of them are looking at the ceiling. "There is the matter of a DOOR," says Ragnor to the ceiling.`,
                when: (g) => isHere(g, 'Garrick'),
                choices: [
                    { text: 'What door?', cheer: 5, tell: `"MINE," says Ragnor. "He leaned on it."\n\n"It was a WEAK door," says Garrick.\n\n"It was a very strong door," says Ragnor, "until it had you on it."` },
                    { text: '(Look at the ceiling, too)', cheer: 5, tell: `There is a wet patch up there that looks like a horse. After a while all three of you have agreed about the horse. Nobody mentions the door again.` }
                ],
                again: `They have found a second horse.`
            }
        ]
    },
    {
        id: 'ragnorLate', who: ['Ragnor'], room: 'big', spot: 'front', parts: ['late'], weight: 60,
        doing: 'On his third drink', cast: ['ragnor-bottle'], leave: 'Leave him to it',
        nights: [
            {
                once: true,
                look: `Ragnor has had two drinks, and he is being careful with the third one. He has put something down on the table, and he is not looking at it. It is a bottle, about as big as your thumb. "That is not a present," says Ragnor.`,
                choices: [
                    {
                        text: 'What is it?', cheer: 4, do: { items: [['ragnor_bottle', 1]], light: 1 },
                        tell: [
                            `"It is a mistake," says Ragnor. "Eliza made it when she was nine. She wanted to make a very big one, and she got a very small one that doesn't stop." He turns it upside down over his mug. A drop comes out, and then another drop. It is still full. "You can't sell a thing like that," he says. "People would only ever buy one."`,
                            `"It doesn't do much. It gets you back on your feet, and that is all. I had it for Tobin, when he was small, for his knees." He pushes it over to you with one finger, and he looks at the wall. "You carried him," says Ragnor. "All the way. I went and walked it, afterwards. It is one thousand, two hundred and six steps. I'm not going to PAY you for them. I only wanted you to know that somebody had counted."`
                        ]
                    }
                ],
                again: `Ragnor is counting the bottles behind the bar, from here, with one eye shut.`
            },
            {
                look: `Ragnor is looking at the stairs. A small boy is coming down them, and he jumps the last three. Ragnor's hand has gone out before the boy has even landed. He looks at the hand. He puts it back in his pocket. "He used to do that," says Ragnor. "On the cellar steps. Every single time."`,
                choices: [
                    { text: 'Does he still do it?', tell: `"Since Tuesday," says Ragnor. He finds that there is something in his eye, and he is very rude to it.` },
                    { text: '(Fill up his mug)', tell: `He looks into it, to see how much it was. "That's a good measure," he says. He pushes the money for it back to you, along the edge of the table, where he thinks that you won't see it.` }
                ],
                again: `Ragnor is telling somebody what the chair is worth that he is sitting on. The man looks worried.`
            }
        ]
    },
    // ---------------------------------------------------------------- Eliza
    {
        id: 'elizaKitchen', who: ['Eliza'], room: 'kitchen', spot: 'stool', parts: ['early', 'supper'], weight: 60, when: (g) => visits(g, 'Eliza') <= 1,
        doing: "Smelling things on Nan's shelf", cast: ['eliza-laughing'], seen: ['eliza-door'], leave: 'Leave her to it',
        nights: [
            {
                look: `Eliza has got her sleeves rolled up, and she is going along the shelf in the kitchen, and she smells at each jar. "That isn't thyme," she says.\n\n"It has been thyme for thirty years," says Nan.\n\n"It's a very small sort of poison," says Eliza.`,
                choices: [
                    { text: 'How small?', cheer: 6, tell: `"You would need a whole spoon of it," says Eliza.\n\nNan looks at the jar. She looks at the big pot. "And if somebody had been putting in a pinch?" says Nan. "Every day?"\n\n"Then I would like to LOOK at them," says Eliza. "They must be the healthiest people in the country."` },
                    { text: '(Smell it)', cheer: 4, tell: `It smells of thyme. Then, a good deal later, it smells of something else. You sit down for a moment. "Yes," says Eliza. "THAT."` }
                ],
                again: `Eliza has written new labels for the whole shelf. Nan is standing behind her, and she is turning them all to the wall.`
            }
        ]
    },
    {
        id: 'elizaTable', who: ['Eliza'], room: 'big', spot: 'table', parts: ['early', 'supper'], weight: 60, when: (g) => visits(g, 'Eliza') > 1,
        doing: 'Where she can see the door', cast: ['eliza-door'], leave: 'Leave her to it',
        nights: [
            {
                look: `Eliza is sitting where she can see the door. She has got both hands around a mug, and she has not drunk any of it. Every time that the door opens she looks up, and it is somebody, and she looks down again, and she smiles a little at herself.`,
                choices: [
                    { text: 'He is at home, Eliza', tell: `"I know," says Eliza. "I know that he is. I shut the door on him myself." She looks up. It is a man with a goat. "I only haven't told my neck yet," she says.` },
                    { text: "(Stand so that she can't see the door)", cheer: 6, tell: `She leans to the left. You lean to the left. She leans to the right. She begins to laugh. "All right," says Eliza. "All RIGHT." She turns her chair around, and she drinks.` }
                ],
                again: `The door opens. Eliza doesn't look. You can see what it costs her.`
            },
            {
                cast: ['eliza-laughing'],
                look: `There is a row of small flames in front of Eliza, in saucers. One of them is blue. "That one is lavender," she is telling the whole table. "And that one is for coughs. And that one is only pretty."`,
                choices: [
                    { text: 'What does the blue one do?', cheer: 5, tell: `"It makes people tell the truth," says Eliza. Everybody at the table moves back. She laughs so much that she blows it out. "It's SALT," says Eliza.` },
                    { text: "(Blow out the pretty one)", cheer: 3, tell: `It comes on again by itself. Eliza is watching your face. She has obviously been waiting for somebody to do that.` }
                ],
                again: `Somebody has brought Eliza his grandmother's cough. The grandmother has come with it.`
            }
        ]
    },
    {
        id: 'elizaLate', who: ['Eliza'], room: 'big', spot: 'table', parts: ['late'], weight: 60,
        doing: (g) => (g.flag('elizaSecret') ? 'It is late for her' : 'She keeps looking at you'), cast: ['eliza-door'], leave: 'Leave her alone',
        nights: [
            {
                once: true,
                look: `It has got late. Eliza has moved her chair back, out of the light. She has been turning her mug around for some time. "Can I tell you something?" she says. "You don't have to do anything about it."`,
                choices: [
                    {
                        text: 'Of course', cheer: -6, do: { flags: { elizaSecret: true } },
                        tell: [
                            { cast: ['eliza-secret'], ambience: ['fire'], content: `She looks at your face, and then she looks at your hands instead. "Him," says Eliza. "I didn't really know him. He used to come in for string. He was always polite to the cat."` },
                            { cast: ['eliza-secret'], content: `"The last time, he didn't buy anything. He asked my father for something from the cellar, so that he would go away. And then he took hold of my sleeve. He said, I am going to the Keeper tonight. If I come back, and I am not myself, then please tell the next ones. Tell them not to go to him." She is speaking so quietly that you have to watch her mouth. "He was crying," says Eliza. "He said please."` },
                            { cast: ['eliza-secret'], ambience: ['fire', 'heartbeat'], note: 'warning', content: `"And then you came in, in his coat, and you asked where you were. And I gave you a potion, and a map, and I told you the way." She puts both hands around the mug. "I didn't say it," says Eliza. "I have never told anybody that I didn't."` }
                        ]
                    },
                    { text: "Why didn't you?", after: 0, cheer: 0, tell: `"Because I don't know if it's true," says Eliza. "He didn't say why. And the Keeper was the first one who came to us, after Tobin. He sat with me for a whole afternoon." She looks at the door. "I expect that he was only ill," she says. "People say all sorts of things when they are ill. Don't they?"` },
                    { text: "It wouldn't have changed anything", after: 0, cheer: 0, tell: `She looks at you for a long time. "That is what I say, too," says Eliza. "I say it every night."` },
                    { text: '(Put your hand on hers)', after: 0, cheer: 0, do: { light: 1 }, tell: `She looks at it. It is his hand. It has got the scar on it. She doesn't take hers away. "It's warm," says Eliza after a while. She says it as if she had been wondering.` }
                ],
                again: `Eliza is looking into her mug. She has said what she had to say, and she looks a bit lighter, and a bit frightened.`
            },
            {
                cast: ['eliza-laughing'],
                look: `Eliza has got one hand over her eyes, and her shoulders are shaking. For a moment your stomach drops. Then you see that she is laughing. "They told me the one about the pig," she says. "The one with the hat. It had an UNCLE."`,
                choices: [
                    { text: 'He was retired', cheer: 6, tell: `She has to put her head down on the table. "DON'T," says Eliza into the wood.` },
                    { text: 'Shall I walk you home?', tell: `"In a minute," says Eliza. She wipes her eyes, and she looks at the room, and the fire, and the baker. "I had forgotten that it was here," she says. "All of this. It was here the whole time."` }
                ],
                again: `"An UNCLE," says Eliza to herself.`
            }
        ]
    },
    // ---------------------------------------------------------------- Corin
    {
        id: 'corinAsleep', who: ['Corin'], room: 'big', spot: 'fire', parts: ['early', 'supper', 'late', 'last'], weight: 80, when: (g) => g.flag('corin') === 'asleep',
        doing: 'Asleep', art: 'fire', cast: ['corin-asleep'], leave: '(Go away on your toes)',
        nights: [
            {
                look: `Corin is asleep on the bench by the fire, under four blankets. They don't match. Somebody has put a stool on each side of him, so that he can't fall off, and somebody has put a bowl on one of them, with a plate over it.`,
                choices: [
                    { text: '(Put another blanket over him)', cheer: 1, tell: `It is the fifth one. He is hardly there any more. "Is he COLD?" says a man behind you, and he takes off his coat.` },
                    { text: '(Change the cloth on his side)', cheer: 1, do: { light: 1 }, tell: `It is clean. Somebody has done it already, and not long ago. There is a list on the wall behind him, of who does it when. You write your two boots at the bottom.` }
                ],
                again: `He says something in his sleep. It sounds like a street.`
            }
        ]
    },
    {
        id: 'corinAwake', who: ['Corin'], room: 'big', spot: 'fire', parts: ['early', 'supper', 'late'], weight: 30, when: (g) => g.flag('corin') === 'awake',
        doing: 'Sitting up', art: 'fire', cast: ['corin-soup'], leave: 'Let him eat',
        nights: [
            {
                once: true,
                look: `Corin is sitting up, with a bowl in his hands. He is clean, and he looks younger. He gets half to his feet when he sees you, and then his side reminds him. "They told me who got up first," he says.`,
                choices: [
                    { text: 'What were the other towns like?', cheer: 0, tell: [
                        `"There was one where nobody talks before noon," says Corin. "I knocked, and they held up a sign. It said, WE ARE VERY SORRY. They had it ready." He eats a spoonful. "And there was one where all of the houses are round. They asked me which side I had come in from. And when I showed them, they shut that side."`,
                        { note: 'towns', content: `"And then there was one where they were very kind," says Corin. "They gave me a bed. In the morning a woman brought me a coat, and she called me by a name. It wasn't mine. She told me that I had always lived there." He looks into the bowl. "I was so tired," he says. "I nearly stayed."` }
                    ] },
                    { text: 'And yours?', after: 0, cheer: 0, tell: `"Ours was just a town," says Corin.` },
                    { text: 'How is your side?', tell: `"Fourteen people have looked at it," says Corin. "One of them was a goat."` }
                ],
                again: `Corin is eating very slowly. Each time that he gets near to the bottom, somebody fills it up.`
            },
            {
                look: `Corin is standing in the line with the others, with a bucket in his good hand. "Not that one," Hesta is saying to him. "That one's a hat."`,
                when: (g) => isHere(g, 'Hesta'),
                choices: [
                    { text: 'You should be lying down', tell: `"So should she," says Corin.` },
                    { text: '(Take the other end)', cheer: 4, tell: `You carry it between you as far as the door. He doesn't say anything. It is the first time that you have seen him smile.` }
                ],
                again: `Hesta has put Corin on the list. He looks at it as if it were a medal.`
            },
            {
                look: `Corin has got a piece of paper on his knees, and he is drawing the way home on it, for somebody who has never been there. It goes over the edge.`,
                choices: [
                    { text: 'When will you go?', tell: `"When there's something to go back with," says Corin. He looks around at the room. "I had thought that it would have to be money," he says.` },
                    { text: '(Look at the map)', tell: `There is a tree on it, and a well, and a very small house with a crooked chimney. He has gone over that one twice. "You turn left there," says Corin. He keeps his finger on it.` }
                ],
                again: `He has started on a second piece of paper.`
            }
        ]
    }
];

