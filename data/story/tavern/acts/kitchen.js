/** The kitchen: Nan, and Maud with her eels. */
import { know } from '../../../../systems/Talking.js';

export const IN_THE_KITCHEN = [
    {
        id: 'eel', who: ['Nan', 'Maud'], room: 'kitchen', spot: 'table', parts: ['early'], weight: 2.5,
        doing: 'Arguing about an eel', cast: ['nan-potato', 'maud-eel'],
        near: {
            Nan: { text: '(Peel something for Nan)', tell: [`She puts a knife into one of your hands, and a potato into the other one. You can't remember agreeing to it.`, `There is a bowl for you now. It is always the same bowl.`] },
            Maud: { text: '(Help Maud with the basket)', tell: [`It weighs about as much as a person, and all of it is moving.`, `You take one handle, and she takes the other one. They have got used to you. They have stopped banging on the lid.`] }
        },
        nights: [
            {
                look: `It is as hot as the inside of a loaf. Nan is at one end of the table with a knife. At the other end there is a broad woman in a wet leather coat, and she is holding up an eel that is as long as her arm.\n\n"Four," says Nan.\n\n"Four is for a dead one," says Maud. "Look at him. He has got years in him."\n\n"I don't WANT him to have years in him," says Nan.`,
                choices: [
                    { text: 'He looks expensive to me', do: (g) => { know(g, 'Maud').liked = g.flag('tavern').n; }, tell: `"THANK you," says Maud. "Somebody with eyes."\n\n"Nobody asked the stranger," says Nan. But she is looking at the eel in a different way. "Four and a half," she says.` },
                    { text: 'He looks a bit thin', do: (g) => { know(g, 'Nan').liked = g.flag('tavern').n; }, tell: `"THIN?" says Maud. She holds him up to the lamp, so that he can defend himself. Nan does not say anything. She puts her hand on your shoulder, quite heavily, the way that you do it with a horse that you are thinking of keeping.` },
                    {
                        text: 'Is that one getting away?', cheer: 9, then: 'kitchen',
                        tell: [
                            `They both look down. There is a wet line across the floor, and it goes under the cupboard.`,
                            { art: 'eel-chase', content: `For a while nobody in the kitchen has any dignity at all. Nan has got the tongs. Maud has got her hat. You have got both hands around something that is made of muscle and bad temper, and it is going up your sleeve.\n\n"Don't let GO of him!" shouts Maud.\n\n<<"I'm not holding him! He's holding ME!">>` },
                            { cast: ['nan-floor', 'maud-eel'], content: `In the end it is Maud who gets him. She does it without looking, by the tail, like a person who is picking up a glove. "Five," says Maud.\n\nNan is sitting on the floor. She has flour in her hair. "Five," she says. "He has earned it."` },
                            { art: 'sink', cast: ['dish-man'], content: `At the stone sink a very old man is drying the dishes. He has not turned around once. He puts the plates away on the left, over the kettle. Nan gets up, and she takes them down again, and she puts them on the other side. "Every night," says Nan. "I have told him and told him. He says that that is where they go."` }
                        ]
                    }
                ],
                again: `"Four and a half," says Nan. "And that is because I am tired."`
            },
            {
                look: `"Three," Nan is saying.\n\n"Three and a KISS," says Maud.\n\n"Three and a half," says Nan quickly. There is a basket on the table between them, and the lid is moving.`,
                choices: [
                    { text: '(Look into the basket)', tell: `There are nine of them in there, and they all look up. You put the lid back on. "They do that," says Maud.` },
                    { text: 'Why not just say four?', cheer: 4, tell: `They both look at you with the same face. "Then it would be over," says Nan.` },
                    { text: '(Sit down on the lid)', cheer: 5, tell: `You sit on it, to be helpful. For the rest of the evening you can feel them talking about you.` }
                ],
                again: `They have got to three and three quarters. Somebody has brought them chairs.`
            },
            {
                look: `Maud has put a very small eel down on the table, on a plate of his own. "That one isn't for sale," she says. "He has only come to see."`,
                choices: [
                    { text: 'Has he got a name?', cheer: 4, tell: `"He's an eel," says Maud. "He's called Eel."\n\n"That is what you called the last one," says Nan.\n\n"That WAS the last one," says Maud.` },
                    { text: '(Give him a bit of bread)', cheer: 4, tell: `He doesn't want it. Nan turns around, and she looks at the plate, and at the bread, and at him. "He's too thin," says Nan. She breaks it up smaller.` }
                ],
                again: `The small eel is looking at the oven. "Don't tell him," says Nan.`
            }
        ]
    },
    {
        id: 'potato', who: ['Nan'], room: 'kitchen', spot: 'table', parts: ['early', 'supper'], weight: 1.2,
        doing: 'Cooking', cast: ['nan-potato'],
        near: { Nan: { text: '(Peel something for her)', tell: [`She puts a knife into one of your hands, and a potato into the other one. You can't remember agreeing to it.`, `There is a bowl for you now. It is always the same bowl.`] } },
        nights: [
            {
                look: (g) => (g.flag('firstPotato')
                    ? `"Somebody finished my potato," says Nan, "on the night when we were all out with the buckets. They went around it the wrong way." She is looking at your hands.`
                    : `Nan is standing at the long table, and she is going through a hill of potatoes like somebody who is reading a letter. The peel comes off in one piece, every time.`),
                choices: [
                    { text: 'That was me', when: (g) => g.flag('firstPotato'), cheer: 4, tell: `"I KNOW that it was you," says Nan. She gives you another one. "Now do it the right way around."` },
                    { text: '(Try to do one in one piece)', tell: `You get halfway around, and it breaks. Nan looks at it. "Short hair," she says. "That's what that means. Or a fish is going to die. My mother never told me which one it was."` },
                    { text: 'Can I taste the soup?', tell: `She holds out the spoon, and she watches your face, and not the spoon. "Well?" says Nan.\n\n<<"It's good.">>\n\n"I know that it's GOOD," says Nan. "I wanted to see if YOU did."` }
                ],
                again: `The hill of potatoes has not got any smaller. Nan seems to find that comforting.`
            },
            {
                cast: ['nan-soft'],
                look: `Nan is leaning in the kitchen door with a spoon in her hand. She is looking at a row of empty bowls, the way that other people look at the sea. "Look at that," she says. She tips one of them up, so that you can see the bottom of it. "He wiped it. With his BREAD." She looks as if she might frame it.`,
                choices: [
                    { text: 'Who was it?', tell: `"I don't know," says Nan. "And if I find out, then I will be too nice to him, and he'll stop."` },
                    { text: "(Look for the one that isn't empty)", tell: `There is one. There is a piece of turnip in it. Nan has put it behind the others, with its face to the wall.` }
                ],
                again: `Another empty one comes in. "Oh," says Nan. "OH."`
            },
            {
                cast: ['nan-eyebrow'],
                look: `Nan has come to the kitchen door to see whether people are finishing. She stands there with her hands folded until they do. "Elbows," says Nan. You had not even been sitting down.`,
                choices: [
                    { text: '(Put your elbows down)', tell: `You put them down. You had not known that they were up.` },
                    { text: '(Stand next to her, and fold your hands)', cheer: 5, tell: `You both stand there, and you look. A whole bench begins to eat faster. One man finishes somebody else's. "You've got a gift," says Nan.` }
                ],
                again: `"Chew," says Nan, to a man on the other side of the room.`
            }
        ]
    },
    {
        id: 'pie', who: ['Nan'], room: 'kitchen', spot: 'oven', parts: ['supper'], weight: 2,
        doing: 'Taking out the pie', cast: ['nan-straight'], seen: ['nan-potato'],
        near: { Nan: { text: '(Hold the oven door for her)', tell: [`You hold it with a cloth around your hand. It is like holding the door for the sun.`, `You have got the cloth before she asks. She nods at it.`] } },
        nights: [
            {
                look: `"STAND BACK," says Nan. Nobody is anywhere near her. She opens the oven, and the whole house goes quiet. In the big room somebody has stopped in the middle of a verse. The pie is as wide as the wheel of a cart, and it is exactly the right brown.`,
                choices: [
                    { text: '(Take a deep breath)', cheer: 4, tell: `So does everybody else. You can hear forty people doing it, on the other side of the door.` },
                    { text: "What's in it?", tell: `"Pie," says Nan.` },
                    { text: '(Carry it in for her)', cheer: 9, then: 'big', tell: `It is the most dangerous thing that you have done since you came here. Everybody gets out of your way. A man takes off his hat. When you have put it down your arms are shaking, and somebody starts to clap.` }
                ],
                again: `The pie is resting. Everybody is being very quiet, so that it can.`
            },
            {
                look: `There is a piece missing from the edge of the crust. It is about as big as a child's hand. Nan is looking at it, and the kitchen boy is looking at the ceiling.`,
                cast: ['nan-eyebrow', 'kitchen-boy'],
                choices: [
                    { text: 'It was me', do: { light: 1 }, tell: `Nan looks at you, and she looks at the flour on the boy's nose. "Then YOU can wash up," she says. The boy salutes you with his ladle. He really means it.` },
                    { text: 'It was the cat', cheer: 4, tell: `The cat looks up from the good chair. It has never been so insulted. "The cat doesn't like crust," says Nan. "The cat likes eel."` },
                    { text: '(Say nothing)', cheer: 5, tell: `Nobody says anything. It goes on for so long that the boy confesses, and then somebody behind you does, and then a man in the door, whom nobody had asked.` }
                ],
                again: `The boy is washing up. He is singing. It must have been a very good piece.`
            }
        ]
    },
    {
        id: 'sitting', who: ['Nan'], room: 'kitchen', spot: 'stool', parts: ['late'], weight: 3,
        doing: 'Sitting down', cast: ['nan-sitting'],
        near: { Nan: { text: "(Do the last of the potatoes, so that she doesn't have to)", tell: [{ art: 'laid-plate', content: `You take the knife, and you sit down at the long table with the bowl. From here you can see all the way to the other end of it. Nan watches your hands.` }, `You take the bowl, and she doesn't stop you. She only turns the lamp a little, so that you can see better.`] } },
        nights: [
            {
                look: `Nan is sitting down. Nobody in the house has ever seen it before. The kitchen boy is standing guard in front of her with a ladle. "My feet have gone home without me," says Nan. "You don't have to talk. Just stand where I can see you."`,
                choices: [
                    { text: '(Bring her a bowl of her own soup)', cheer: 4, tell: `She looks at it as if it were in a foreign language. Then she eats it. "It wants salt," says Nan. She sounds almost happy. "I have been telling them for thirty years that it doesn't."` },
                    { text: '(Salute the boy)', cheer: 4, tell: `He salutes back, with the ladle. There was still some soup in it.` }
                ],
                again: `Nan has got one shoe off. Everybody is pretending that they can't see it.`
            },
            {
                look: `The fire in the stove has gone down to a red line. Nan is sitting in front of it with her hands in her lap, and she is listening to the house.`,
                choices: [
                    { text: 'What can you hear?', tell: `"Thirty-eight of them are asleep, and two aren't," says Nan. "And one of them is pretending." You don't ask her which one.` },
                    { text: '(Put some wood on the fire)', tell: `"Leave it," says Nan. "It has been told what to do all day."` }
                ],
                again: `"Thirty-nine," says Nan after a while.`
            }
        ]
    },
    // ---------------------------------------------------------------- Maud by the water
    {
        id: 'basket', who: ['Maud'], room: 'kitchen', spot: 'riverdoor', parts: ['early', 'supper'], weight: 0.8,
        doing: 'Just up from the river', cast: ['maud-straight'], seen: ['maud-eel'],
        near: { Maud: { text: '(Hold the bucket still for her)', tell: [`You put your arms around it. There is a lot going on in there.`, `You hold it, and you look at the ceiling. It is easier if you don't look at them.`] } },
        nights: [
            {
                look: `Maud has come up from the river, and she is wringing herself out in the back door, one sleeve at a time. There is a good deal of river in her.`,
                choices: [
                    { text: '(Hold the other end of the coat)', cheer: 4, tell: `You twist one way, and she twists the other way. Something falls out of it, and it goes off under the stove. "Leave him," says Maud. "He's paid."` },
                    { text: 'Is it always as wet as this?', tell: `"It's a RIVER," says Maud.` }
                ],
                again: `Maud has started on the second sleeve.`
            },
            {
                look: `Maud is counting eels into a bucket. "Four, five, stay there, six," she says. She looks into it. "Five."`,
                choices: [
                    { text: '(Count with her)', cheer: 4, tell: `You get to ten, and Maud gets to eight. The eels don't agree with either of you.` },
                    { text: 'Was there ever a Mr. Maud?', cheer: 4, tell: `"There was a man from the north," says Maud. "He cried when it rained. It was never going to work."` }
                ],
                again: `"Six," says Maud. She puts the lid on, quickly, while it is true.`
            }
        ]
    },
    {
        id: 'river', who: ['Maud'], room: 'kitchen', spot: 'riverdoor', parts: ['late'], weight: 2.5,
        doing: 'On the steps to the river', art: 'river-door', cast: ['maud-halfsmile'], seen: ['maud-dart'],
        near: { Maud: { text: '(Carry the empty basket down for her)', tell: [`It weighs nothing at all now. You put it down on the last dry step, and she moves it up by one. "It's coming up," says Maud.`, `You put it on the third step tonight. She doesn't move it.`] } },
        nights: [
            {
                look: { ambience: ['rain', 'drip'], content: `The low door at the back of the kitchen is open. Behind it there are some wet steps, and then there is only black water, going past. Maud is sitting on the top step. She is letting her feet hang down into the dark.` },
                choices: [
                    { text: 'Can you swim?', tell: `"No," says Maud. "If you can swim, you're in there for HOURS."` },
                    { text: '(Throw a bit of bread in)', tell: `It goes past the end of the steps. Then there is a small sound, and it isn't there any more. "That was polite of you," says Maud.` }
                ],
                again: `The water has come up as far as the second step. Maud has moved her feet, and nothing else.`
            },
            {
                look: { ambience: ['drip'], content: `"Shh," says Maud, before you have got to the door. She has put her lantern out. "Listen. They're going over the stones."` },
                choices: [
                    { text: '(Listen)', tell: `At first there is only the water. Then there is something under the water, like a long sleeve that is being pulled across a table. It goes on for a very long time. ((How many of them ARE there?))` },
                    { text: 'Where are they going?', tell: `"Down," says Maud.` }
                ],
                again: `She lights the lantern again. The water looks as if nothing had been in it.`
            }
        ]
    }
];
