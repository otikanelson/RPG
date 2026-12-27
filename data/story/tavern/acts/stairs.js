/** The stairs: Tam who holds things up, Isolde with her candles, and Wren's cupboard. */
import { isHere } from '../../../../systems/House.js';
import { know } from '../../../../systems/Talking.js';

export const ON_THE_STAIRS = [
    {
        id: 'shelf', who: ['Tam'], room: 'stairs', spot: 'landing', parts: ['early'], weight: 2.5,
        doing: 'Holding something up', cast: ['tam-shelf'],
        near: { Tam: { text: '(Keep him company)', tell: [`You stand there with him. He looks quite pleased to have somebody next to him who is doing nothing.`] } },
        nights: [
            {
                look: (g) => [
                    `Tam Voll is standing on the landing with both of his arms above his head. He is holding up a shelf. There are books on it, and a jug, and the cat.${g.flag('firstShelf') ? ` "It was on the floor," says Tam. "And then somebody stood it against the wall. So I knew that somebody wanted it."` : ''}`,
                    `"Garrick has gone to get a nail," says Tam.\n\n<<"When?">>\n\nHe thinks about it. "It was still light," says Tam.`
                ],
                choices: [
                    { text: 'Shall I take the cat?', cheer: 4, tell: `You lift it down. The cat tells you what it thinks of you. Tam's shoulders come up by the width of a hand. "Oh," he says. "It was the CAT."` },
                    { text: "Why don't you put it down?", tell: `"Then it would be on the floor," says Tam.` },
                    {
                        text: '(Hold the other end)', cheer: 4,
                        tell: (g) => [
                            `It is a great deal heavier than he had made it look. You stand there next to each other with your arms up, like two people who are being robbed. "They put things on it when they go past," says Tam. "I don't like to say anything."`,
                            ...(isHere(g, 'Isolde') ? [{ cast: ['isolde-candle', 'tam-shelf'], content: `A neat woman comes up the stairs with a basket of candles. She changes the one on the wall, and she puts the old one out with her bare fingers. Then she looks at the two of you. "Is that a game?" says Isolde.\n\n"No," says Tam.\n\n"Good night, then," says Isolde.` }] : [])
                        ]
                    },
                    { text: "I'll find him", when: (g) => isHere(g, 'Garrick') && !g.flag('nail'), do: { flags: { nail: 'looking' } }, then: 'stairs', tell: `"There is no hurry," says Tam. His arms are shaking a little.` }
                ],
                again: `Somebody has put a hat on the shelf. "Evening, Tam," he says as he goes past.`
            },
            {
                cast: ['tam-shy'],
                look: `The shelf is up. There is one nail in it. Tam is standing next to it, to be on the safe side.`,
                choices: [
                    { text: '(Put your mug on it)', cheer: 4, tell: `You put it down very gently. The whole landing waits. The shelf waits, too. Tam lifts your mug off again. "Let's not hurry it," he says.` },
                    { text: 'Who needs a shelf on the stairs?', tell: `"People get as far as here, and then they want to put something down," says Tam. "And there was never anywhere to put it." He goes red, on the side that can. "It's for the jug, really," he says.` }
                ],
                again: `Tam has turned his back on the shelf, to show it that he trusts it.`
            },
            {
                cast: ['tam-shy', 'kitchen-boy'],
                look: `Tam is holding up the kitchen boy by the back of his trousers, and the kitchen boy is cleaning the big lamp. "Left a bit," says the boy.`,
                choices: [
                    { text: 'Can I go next?', cheer: 6, tell: `Tam looks at you, and he looks at the lamp. "You'd have to keep still," he says. So up you go. The view is very good. There is half a pie on top of the lamp, and it isn't an old one. The boy is looking at you. You don't say a word about it, and you never will.` },
                    { text: "Isn't he heavy?", tell: `"Who?" says Tam.` }
                ],
                again: `The lamp is very clean. The boy says that it needs another quarter of an hour.`
            }
        ]
    },
    {
        id: 'candles', who: ['Isolde'], room: 'stairs', spot: 'wall', parts: ['early', 'supper'], weight: 2,
        doing: 'Changing the candles', cast: ['isolde-candle'],
        near: { Isolde: { text: '(Carry the basket up for her)', tell: [`She looks at your hands first. Then she lets you. You go one step behind her, and you hold it as if there were eggs in it.`, `She has put the basket down on your side.`] } },
        nights: [
            {
                look: `A neat woman is coming up the stairs with a basket on her arm. At every candle she stops, and she looks at it as if it had been talking in class. She puts out an old one with her bare fingers, and she puts a new one in its place.`,
                choices: [
                    { text: 'Good evening', tell: `"We will see about that," says Isolde. She is looking at the wick.` },
                    { text: '(Look into the basket)', tell: `There are forty candles in it, and all of them are lying exactly straight. You take your hand out of there again, very slowly.` }
                ],
                again: `Isolde has gone up four steps. Behind her everything is a little brighter, and it doesn't dare to flicker.`
            },
            {
                look: `Isolde has sat down on a step, which she has wiped first, and she is putting her candles in order, from the longest to the shortest.`,
                choices: [
                    {
                        text: 'What is the smallest one that you ever made?', cheer: -3,
                        tell: [
                            `She holds up her little finger. "There were four of them," says Isolde. "And a large one. They were for the king's wife, and for her children." She puts a candle back into the line. "The small ones burn down first. People don't think of that, when they order them."`,
                            { note: 'children', content: `<<"What happened to them?">>\n\n"Somebody had it done. They say that it was the Duke," says Isolde. "Nobody has ever proved it. I only know that he paid for the candles, and that he didn't ask what they cost." She looks along the line, with one eye shut.` }
                        ]
                    },
                    { text: '(Put the longest one first)', tell: `She looks at it, and she moves it by the width of a hair. "Nearly," says Isolde.` }
                ],
                again: `The line is finished. Isolde is looking at it, and nobody is allowed to go up the stairs until she has.`
            },
            {
                look: `Isolde is standing completely still on the landing, and she is listening. "That one," she says. She goes up four steps, and she pinches out a candle that looks exactly like all the others.`,
                choices: [
                    { text: 'What was wrong with it?', tell: `"It was about to," says Isolde.` },
                    { text: '(Point at another one)', cheer: 4, tell: `She looks at it, and she looks at you. She bends down to it, and she listens, and one of her eyebrows goes up. "Well," says Isolde. She pinches it out. You have no idea how you did that.` }
                ],
                again: `She is still listening. You find that you are breathing through your nose.`
            }
        ]
    },
    {
        id: 'stays', who: ['Isolde'], room: 'stairs', spot: 'wall', parts: ['late'], weight: 6, when: (g) => know(g, 'Isolde').step === 3,
        doing: 'She has not gone home', cast: ['isolde-one-candle'],
        near: { Isolde: { text: '(Go and stand next to her)' } },
        nights: [
            {
                look: `There is somebody at the top of the stairs, where the music only just gets to. It is Isolde. It is long after her time.`,
                choices: [{ text: '(Bring her a chair)', tell: `She looks at the chair. "I am not staying," says Isolde. She sits down on the very edge of it, with her basket on her knees.` }],
                again: `The music has got to a slow one. She has not moved.`
            }
        ]
    },
    {
        id: 'lost', who: ['Wren'], room: 'stairs', spot: 'cupboard', parts: ['supper'], weight: 1.6,
        doing: 'In the cupboard under the stairs', cast: ['wren-shelf'],
        near: { Wren: { text: '(Hold the lantern for her)', tell: [`You put your arm and the lantern in through the little door. The rest of you doesn't fit.`, `She gives you the lantern. It has got a line of chalk around it, too.`] } },
        nights: [
            {
                look: `The small door under the stairs is open, and there is a light in it. Wren has got a button in her hand, and she is holding it up against all of the other buttons.`,
                choices: [
                    { text: 'Does it match?', tell: `"They never match," says Wren. "That's why they're here."` },
                    { text: '(Give her something for it)', cheer: 4, tell: `You look through your pockets. There is a bit of string, and a dried bean. She takes the bean. She wants to know where you found it, and when, and what the weather was like.` }
                ],
                again: `Wren is telling the button about the others.`
            },
            {
                look: `Somebody has come to get something back. He is an old man, and he is standing in front of the little door with his hat in his hands, and he can't see it anywhere.`,
                choices: [
                    { text: 'What did you lose?', tell: `"I don't remember," says the old man. "I only know that I had it when I came in." Wren looks along her shelf. She takes her time. Then she gives him a thimble. He puts it in his pocket, and he thanks her, and he goes away quite happy.\n\n"It wasn't his," says Wren.` },
                    { text: '(Let him look)', tell: `He looks at everything, one after the other, with his hands behind his back, the way that rich people look at paintings. "Very nice," he says in the end. He will come again tomorrow.` }
                ],
                again: `Wren has moved the glass eye to the front. "So that they've got something to look at," she says.`
            }
        ]
    }
];
