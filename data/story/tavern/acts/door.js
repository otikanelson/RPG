/** By the front door: Wren and the boots, Isolde who goes home early, and the two hour callers on their way out. */
import { know } from '../../../../systems/Talking.js';

/** As long as nobody knows what time it is. */
const guessing = (g) => !['ten', 'together'].includes(g.flag('rightTime'));

export const AT_THE_DOOR = [
    {
        id: 'boots', who: ['Wren'], room: 'door', spot: 'wall', parts: ['early'], weight: 4,
        doing: 'Collecting the boots', cast: ['wren-boots'],
        near: { Wren: { text: 'Hold the string for her', tell: [`You hold out the string, and she ties knots in it without looking, faster than you can count them.`, `She throws you the string. You have both got used to it.`] } },
        nights: [
            {
                once: true,
                look: [
                    { sound: 'thud', content: `It is raining so hard that the lane has a current. The door opens before you have touched it, and a young woman with a broom looks at your feet.\n\n"Boots," says Wren.` },
                    `Behind her there is a whole wall of them, thirty or forty pairs, all wet, and each pair has a bit of string around it and a number in chalk. "You get them back when you go," says Wren. "You get SOME back when you go."`
                ],
                choices: [
                    { text: "Those two aren't a pair", tell: `She looks where you are pointing. Number nine is a brown left and a black left. "That is how he came in," says Wren.` },
                    { text: 'Does nobody mind?', tell: `"Nan minds mud," says Wren. "So nobody else has to mind anything." She hangs your boots on a nail, and she gives you a number. "And if Corbet asks you for a penny, you don't owe him one."`, do: { flags: { wrenWarned: true } } }
                ],
                again: `"You're letting it in," says Wren. She means the weather.`
            },
            {
                look: `The wall of boots has got longer. "Twenty-four," says Wren, and she has given you your number before you have got your foot out. She has tied her hair up tonight, with somebody's shoelace.`,
                choices: [
                    { text: 'Whose shoelace is that?', tell: `"He hasn't noticed yet," says Wren. Behind her a man goes past into the big room. He is walking like somebody on a ship.` },
                    { text: 'Is everybody in?', tell: `She looks along the wall. "Those are Tam's," says Wren. They are as big as cradles, and there is a cat in the left one. "And those neat ones are Isolde's. I put them at the other end." She looks again. "They've moved," she says.` }
                ],
                again: `Wren is stuffing a pair of boots with straw. She is telling them something.`
            },
            {
                look: `A man without any boots on is standing in the door, and he is holding up two left ones. "These are not mine," he is saying.\n\n"They were when you went home in them," says Wren.`,
                choices: [
                    { text: '(Give him one of yours)', cheer: 5, tell: `He puts it on. He looks down at himself. One of them is brown, and one of them is black, and one of them is yours. "That's better," he says, and he goes out into the rain. "You'll get it back," says Wren. "You'll get SOMETHING back."` },
                    { text: 'How do you keep them apart?', tell: `"I don't," says Wren. "They all get home in the end. It's only the people who get mixed up."` }
                ],
                again: `Wren is hanging up a wooden leg. "Sixty-three," she says to somebody.`
            }
        ]
    },
    {
        id: 'leaving', who: ['Isolde'], room: 'door', spot: 'way', parts: ['late'],
        when: (g) => know(g, 'Isolde').step !== 3,
        doing: 'Going home', cast: ['isolde-leaving'], leave: 'Good night',
        near: { Isolde: { text: '(Do up her lantern for her)', tell: [`The little door of the lantern sticks. You hold it, and she puts the light in, and neither of you burns yourself.`, `She gives you the lantern before you have offered. It still sticks.`] } },
        nights: [
            {
                look: `Isolde is at the door, with her coat done up to the neck and her basket on her arm. In the big room somebody has just got to the good part of a song. She does not turn around for it.`,
                choices: [
                    { text: 'Are you going already?', tell: `"I always go now," says Isolde. She looks at the candle by the door, and she turns it around by a very small amount. "That one will last until four. Don't let anybody tell you that it won't."` },
                    { text: '(Hold the door open)', tell: { ambience: ['rain', 'wind'], content: `The rain comes in as far as your feet. She puts up her collar, and she puts one hand around her lantern, and she goes out. You watch the light until it gets to the corner. It goes quite fast, for somebody who is only going home.` }, then: 'door' }
                ],
                again: `Isolde is doing up her last button. She has done it up already.`
            },
            {
                look: `Isolde has got one arm in her coat. Tam has got hold of the other sleeve, because he was trying to help, and neither of them knows how to go on from there.`,
                when: (g) => (g.flag('tavern')?.who || []).includes('Tam'),
                choices: [
                    { text: 'You can let go now, Tam', cheer: 4, tell: `Tam lets go. "Sorry," he says to the sleeve. Isolde puts her arm in it by herself, and she does up all nine buttons. "Good night, Mr. Voll," she says. When the door is shut, Tam is still holding his hand in the same place.`, then: 'door' },
                    { text: 'Stay for one more song', tell: `She looks at the door of the big room, and she looks at the rain. "I have left something burning," says Isolde. She does not seem to be worried about it.` }
                ],
                again: `Neither of them has moved.`
            }
        ]
    },
    {
        id: 'bells', who: ['Pell', 'Dunstan'], room: 'door', spot: 'way', parts: ['supper', 'late'], weight: 1.6,
        doing: 'Going out to call the hours', cast: ['pell-bell', 'dunstan-bell'], leave: 'Good night, both of you',
        near: {
            Pell: { text: 'Walk with Pell to the corner', tell: [{ art: 'lane', cast: ['two-bells'], ambience: ['rain', 'wind'], content: `Dunstan has gone back in to get his hat. He is wearing it. You and Pell walk ahead as far as the corner, and you wait for him there, under the edge of somebody's roof.` }, { art: 'lane', cast: ['two-bells'], ambience: ['rain', 'wind'], content: `You walk as far as the corner with him. He has brought a second lantern tonight. He does not say who it is for.` }] },
            Dunstan: { text: 'Carry the big bell for Dunstan', tell: [`It is like carrying a calf. Pell has gone ahead with the lantern, and Dunstan walks next to the bell, to keep it company.`, `You take the bell. You know by now where to hold it, so that it keeps its mouth shut.`] }
        },
        nights: [
            {   // after The Right Time (part1/missions/right-time.js)
                when: (g) => g.flag('rightTime') === 'ten',
                look: `There is a candle in Pell's lantern with thin red lines on it. "Isolde has lent it to us," says Pell. "It is coming up to nine. We both say so."\n\n"But I say it FIRST tonight!" says Dunstan. "HE was first last night!"`,
                choices: [
                    { text: 'Say it at the same time', tell: `They look at each other. You can see that it has never come up. "At the same TIME?" says Dunstan.\n\n"We would have to practice," says Pell. He takes out his pencil.` },
                    { text: 'Who was closer, in the end?', tell: `"I was," say both of them.` }
                ],
                again: `"One," says Pell. "Two. On three." They both say it on two.`
            },
            {
                when: (g) => g.flag('rightTime') === 'together',
                look: `Pell has got one of Isolde's candles in his lantern, and he is counting the lines under his breath. Then he holds up his fingers, close to his chest, as if they were cold. Dunstan looks at them. "NINE!" shouts Dunstan. They haven't gone out yet. In the big room three people get up and put on their coats.`,
                choices: [
                    { text: '(Nod to Pell)', tell: `Pell does something to his gloves. "He has always been the louder one," says Pell. "I am only saving my throat."` },
                    { text: '(Wave to Dunstan)', cheer: 4, tell: `Dunstan waves back with the bell. It is a mistake, indoors. Somewhere upstairs a baby starts to cry, and somebody else starts to sing to it, and it takes a while before it is quiet again.` }
                ],
                again: `Dunstan is doing up Pell's top button for him. Pell is holding the candle, so that he can see it.`
            },
            {
                when: guessing,
                look: [
                    `There is a great deal of coat in the doorway. Pell has got a small bell, and a lantern, and a list. Dunstan has got a bell as big as a bucket, and somebody else's hat.`,
                    `"It is about nine," says Pell.\n\n"It is ELEVEN!" says Dunstan.\n\n"Then we will do both," says Pell, "like last night."`
                ],
                choices: [
                    { text: 'I would say nine', tell: `"Thank you," says Pell. He writes your name down.\n\n"And how would HE know?" says Dunstan cheerfully. He does up Pell's top button for him.` },
                    { text: 'I would say eleven', tell: `"HA!" says Dunstan. He wants to ring the bell about it, and Pell gets his hand inside it just in time. "Not indoors," says Pell. He has got a bruise there, from all of the other times.` },
                    { text: 'Do people ever throw things at you?', cheer: 4, tell: `"Boots," says Pell. "A cabbage. Once it was a clock."\n\n"That one was a PRESENT!" says Dunstan.` }
                ],
                again: `They have got as far as the step. "After you," says Pell. "No, after YOU," says Dunstan. They get stuck.`
            },
            {
                when: guessing,
                look: `They have both got their coats on, and they are not going out. Dunstan has put the lantern down on the step, and the two of them are looking at the rain. It is coming down so hard that it is jumping back up.`,
                choices: [
                    { text: 'It will stop in a minute', tell: `"That is what you said last night," says Dunstan.\n\n<<"No, I didn't.">>\n\n"SOMEBODY did," says Dunstan. "And he was wrong, too."` },
                    { text: 'Does anybody notice, if you stay in?', tell: `Pell thinks about it. "Nobody has ever told me that they heard me," he says. "But I was ill once, in the winter. And in the morning there were forty people in the lane, in their nightshirts, and they wanted to know what had happened."` }
                ],
                again: `"NOW," says Dunstan. They don't move. "No," he says. "Now."`
            }
        ]
    }
];
