/** The big room: dancing, cards, the bar, barrels, and a toll on the kitchen door. */
import { mark, tonight } from '../../../../systems/House.js';
import { know } from '../../../../systems/Talking.js';
import { owed } from '../money.js';

const NUMBERS = { 2: 'Two', 6: 'Six' };
/** Helping Garrick with the barrels is a job, and it is there every evening. */
const JOB = {
    text: 'Carry some of them for him', hint: 'He pays 4 gold', cheer: 2, do: { gold: 4 },
    tell: [`There are nine of them, and they go down the steps into the cellar. Garrick carries one on each shoulder, and he sings. You carry one with both of your arms, and you don't.`, { sound: 'coins', content: `"Do you see?" says Garrick at the bottom. "It is all in the beard." He gives you four coins. They are warm.` }]
};
const past = (g) => { mark(g, 'past:kitchen'); };

export const IN_THE_BIG_ROOM = [
    // ---------------------------------------------------------------- Dunstan
    {
        id: 'dance', who: ['Dunstan'], room: 'big', spot: 'floor', parts: ['early', 'supper'], weight: 2,
        doing: 'Dancing', cast: ['dunstan-dance'],
        near: { Dunstan: { text: 'Dance with him', tell: [`You go and stand in front of him. The chair is put to one side, with a bow.`, `You go around twice. He talks the whole way.`, `He has kept this one for you.`] } },
        nights: [
            {
                look: `A fiddle is going somewhere, and the floor is shaking. Somebody has pushed the tables back against the wall, and Dunstan is dancing with a chair. He is being very careful of its feet.`,
                choices: [
                    { text: 'You dropped your partner', when: (g) => know(g, 'Dunstan').first === tonight(g).n, tell: `He turns around, and he sees the chair, lying on its side. He goes down on one knee next to it. "She has been THROUGH things," says Dunstan. He stands it up, and he kisses it on the back, and he looks at you until you have said sorry to it.`, cheer: 4 },
                    { text: 'Has she got a sister?', cheer: 4, tell: `Dunstan looks around the room for one. He comes back with a stool. "She is SHY," he says. "You have to start slowly."` },
                    { text: '(Clap for them)', tell: `You clap. Somebody else does, too, and then a whole bench. Dunstan makes the chair take a bow. It is very well brought up.` }
                ],
                again: `Dunstan and the chair are doing a slow one.`
            },
            {
                look: `The floor is shaking with feet. Dunstan comes out of the middle of it, red and wet, and makes straight for you. "HOLD THIS!" says Dunstan, and he gives you a mug, and then another mug, and then a boot. It isn't his. He needs both of his hands. He is teaching four people a dance that goes in a circle, and three of them are going the other way.`,
                choices: [
                    { text: '(Drink one of the mugs)', cheer: 4, tell: `"GOOD!" says Dunstan as he comes past. The next time that he comes past he has brought you another one.` },
                    { text: '(Put the boot on)', tell: `It is still warm. Somebody hops up to you, and he looks at it for some time. "I have got one just like that," he says, and he hops away again.` },
                    { text: 'Which way is the right way?', cheer: 5, tell: `"THAT way!" says Dunstan, and all five of them let go of each other to point. When they join hands again everybody is going the right way, and the baker is in it. He looks as surprised as anybody.` }
                ],
                again: `The circle has turned into a line, and the line has gone up the stairs.`
            },
            {
                look: `Dunstan is dancing with the broom tonight. The chair is standing against the wall, by itself. Somebody has bought it a drink.`,
                choices: [
                    { text: '(Dance with the chair)', cheer: 6, tell: `You pick it up. It is a better dancer than you had expected. "She was just getting OVER it!" says Dunstan. He takes her back, and now you have got the broom.\n\n"That's my BROOM," says Wren.` },
                    { text: '(Sit down on the chair)', cheer: 1, tell: `The whole room says "Oh," all at the same time. You get up again. Somebody pats the chair.` }
                ],
                again: `The broom is leading.`
            }
        ]
    },
    {
        id: 'asleep', who: ['Dunstan'], room: 'big', spot: 'front', parts: ['early', 'supper', 'late'], when: (g) => know(g, 'Dunstan').met,
        doing: 'Not dancing, for once', cast: ['dunstan-faraway'], seen: ['dunstan-bell'],
        near: { Dunstan: { text: '(Sit down next to him)', tell: [`He moves over. He has kept a place warm, and you don't know who it was for.`, `You sit down next to him, and he leans on you, the way that a wall would.`] } },
        nights: [
            {
                look: `Dunstan is asleep sitting up, with a smile on his face. Every now and then one of his feet dances. Then he opens one eye. "I was up all NIGHT," he says. "It is the only way to do it."`,
                choices: [
                    { text: '(Put a blanket over him)', tell: `He pulls it up to his chin with both hands. "Thank you, Gran," says Dunstan. It is the quietest thing that you have ever heard him say. He is asleep.` },
                    { text: '(Take the mug out of his hand)', tell: `You have got it nearly as far as the table. He takes it back without opening his eyes, and he drinks from it, and he gives it to you again. "You're WELCOME," says Dunstan.` }
                ],
                again: `One of his feet is still dancing. The other one has gone home.`
            },
            {
                look: `Dunstan is smiling at the fire. It is the right smile, but he has left it there and gone somewhere else. You have to touch his arm. He jumps, as if you had come up through the floor, and then he laughs, very loudly, and for a bit too long.`,
                choices: [
                    { text: 'Where were you?', tell: `"HERE!" says Dunstan. "The whole time!" He pushes you closer to the fire, as if you had been the one who was away.` },
                    { text: '(Look at the fire with him)', tell: `"That one looks like Pell," says Dunstan after a while. He means a log. It has got a very straight back, and it isn't giving off much light. "It will still be going in the morning, though," he says. "You wait."` }
                ],
                again: `Dunstan is looking at the log that looks like Pell. Somebody has put it more to the front.`
            }
        ]
    },
    // ---------------------------------------------------------------- the card table
    {
        id: 'cards', who: ['Hesta', 'Pell'], room: 'big', spot: 'table', parts: ['early', 'supper'], weight: 2.5,
        doing: 'Playing cards', cast: ['hesta-bucket', 'pell-score'], leave: 'Give the cards back',
        near: {
            Hesta: { text: "Put more hot water in Hesta's bucket", tell: [`There is a kettle next to the fire. You pour, and Hesta shuts her eyes, and her shoulders come down. "Don't stop," she says.`, `You get the kettle. She lifts her feet for you, and she does not even look up from her cards.`] },
            Pell: { text: "Hold Pell's ruler for him", tell: [`You hold it, and he draws a line along it, and then he looks at the line from the side. "You have got a steady hand," says Pell. It seems to be the best thing that he can say about a person.`, `He holds out the ruler. It is your job now.`] }
        },
        nights: [
            {
                look: [
                    `Hesta and Pell are sitting across from each other at a small table by the wall, with a candle, a pile of greasy cards and a sheet of paper covered in numbers. Pell holds his cards close to his chest. Hesta slaps hers down.`,
                    `Hesta is not wearing her cloak. It is over the back of her chair, to dry. Her sleeves are rolled up, and her hair has come down on one side, and both of her feet are in a bucket. There is steam coming off it.`,
                    `She sees you looking at the bucket. "Don't say anything," says Hesta. She kicks a stool out from the table for you. "Do you play?"`
                ],
                choices: [
                    { text: 'What are you playing?', tell: [`You sit down on the stool. "Goose," says Hesta. It is the name of the card game.\n\n"It is not Goose," says Pell. "Goose has rules." He is keeping the score, in very neat columns. He is losing by two hundred and six.`, { art: 'my-cards', sound: 'page', content: `Hesta licks her thumb and deals. You get five cards. Two of them are from another pack. One of them is not a card. It is a list of buckets.` }] },
                    { text: 'Play the list of buckets', after: 0, cheer: 5, tell: [`It is your turn. They are both watching your hand. You put the list down on the table, face up, as if it were a card. Hesta looks at it for a long time. "That is a strong card," she says.\n\n"It is NOT a card!" says Pell.`, `"It has got twenty-one on it," says Hesta. "What have you got?"\n\nPell looks at what he has got. He has got a four.`] },
                    { text: "(Look at Hesta's sleeve)", after: 0, cheer: 4, tell: `There is a corner of something sticking out of it. She sees that you have seen it. She puts one finger on her lips, and with the other hand, under the table, she gives you a queen.` },
                    { text: 'Pell, what are the rules?', after: 0, tell: `"You pick one up, and you put one down," says Pell. "And then she wins."` }
                ],
                again: `Pell has started a new column. It is for things that are not cards.`
            },
            {
                look: `Hesta and Pell are still at the small table with their cards. They have got to a new sheet of paper. Pell is losing by three hundred and forty. "It is only numbers," he says. He does not look as if he believed it. Hesta has got her feet in the bucket again, and there is a card behind her ear.`,
                choices: [
                    { text: 'There is a card behind your ear', cheer: 4, tell: `"That is for later," says Hesta.\n\n"You can't HAVE a later," says Pell. "There is no later in Goose." He looks at his paper for a while, and he draws a new line on it, for later.` },
                    {
                        text: 'Does it never bother you? All of this?', cheer: -2,
                        tell: [
                            `You have been watching them count points under a broken sky for some while, and it comes out before you can stop it. "All of what?" says Hesta. She picks up a card.\n\n<<"The hole in the sky. The market. Everybody just goes on.">>`,
                            { cast: ['pell-worried'], content: `Pell puts his pencil down, and he moves it until it is straight. "I believe that it is your turn," he says. Behind the bar Osk has stopped wiping a mug. He looks at you for a bit too long. Then he goes on wiping it.` },
                            { cast: ['hesta-kind'], content: `"My gran made a list," says Hesta to her cards. "Everything that wasn't right. She wrote it on the wall, next to the stove. And when the wall was full, she had it painted." She puts down three queens. "It was a nice yellow," says Hesta.` }
                        ]
                    },
                    { text: '(Take a card)', tell: { art: 'my-cards', content: `You take the one on the top. It is the queen of something. The something has been painted over. "Put it back," says Hesta. "That is Thursday's."` } }
                ],
                again: `"Three hundred and sixty," says Pell. Nobody had asked him.`
            },
            {
                look: `Hesta and Pell are at their table by the wall. Tonight they are not using cards. It is still Goose, their card game. They are playing it with spoons, because the cat is asleep on the pack.`,
                choices: [
                    { text: 'Who is winning?', tell: `"I am," says Hesta.\n\n"It is not clear," says Pell. He has drawn a small picture of each spoon, and he has written its name under it.` },
                    { text: '(Lift the cat)', cheer: 4, tell: `The cat gets longer, and it stays where it is. There are three queens stuck to its stomach. "So THAT is where," says Hesta. She gives it a bit of cheese, as if it had earned it.` },
                    { text: "(Hide one of Pell's spoons)", tell: `You put it up your sleeve. Pell looks at the table for a long time, and he counts, and he crosses out a spoon. "I must have made a mistake," he says. He looks so unhappy about it that you put it back. He writes that down, too.` }
                ],
                again: `The cat has turned over. "That is a new game, then," says Hesta.`
            }
        ]
    },
    {
        id: 'bucket', who: ['Hesta'], room: 'big', spot: 'fire', parts: ['early', 'supper'], weight: 0.7,
        doing: 'By the fire', cast: ['hesta-bucket'],
        near: { Hesta: { text: '(Put more hot water in her bucket)', tell: [`You get the kettle. She moves her feet to one side for you. "Up to there," says Hesta, and she shows you a place on her leg, and then she shows you a higher one.`, `You pour. "You are getting good at that," says Hesta. "I might write you down for it."`] } },
        nights: [
            {
                look: `Hesta has got the good chair by the fire, and both of her feet are in a bucket. There is a second bucket on her knees, and she is looking for the hole in it.`,
                choices: [
                    { text: 'There it is', tell: `You put your finger on it. "No, that's the OLD one," says Hesta. She shows you. There are two. "I am looking for the new one." She has been chewing something, and she sticks it in there with her thumb.` },
                    { text: 'Are you off duty?', cheer: 4, tell: `"I am never off duty," says Hesta. "I am only sitting down." She moves her toes, and it splashes. "If you tell anybody that I was happy in here," she says, "then you will be carrying sand until you are forty."` }
                ],
                again: `The water has gone cold. She has not noticed. She is looking at the fire, and nothing is wrong with it.`
            },
            {
                cast: ['hesta-lantern'],
                look: `Hesta is standing on a chair, and she is pointing at people. The ones that she points at get up. "You," she says. "Good. Hold this." It is a list. She takes it back, and crosses something out, and gives it to you again.`,
                choices: [
                    { text: 'What do I do with it?', cheer: 4, tell: `"You hold it," says Hesta. "And I say, as you can see on the list. And then nobody asks me anything." She points at it. "As you can see on the list," she says to a man with a beard. He looks at it, and he nods, and he goes to get his boots.` },
                    { text: '(Read it)', tell: `It says: Monday, buckets. Tuesday, buckets. Wednesday, sand. Thursday, the thing with the goose. Friday, buckets. At the bottom, very small, it says: sit down.\n\nThat is the only one that has not been crossed out.` }
                ],
                again: `Hesta points at you, and then she thinks better of it. "No," she says. "You've got the list."`
            },
            {
                cast: ['hesta-laughing'],
                look: [
                    `Somebody by the fire is laughing so hard that she has had to put down her bucket. It takes you a moment to see that it is Hesta. You had not known that she could.`,
                    `"Don't ask me," says Hesta. She wipes her eyes with her wrist. "It was the baker's trousers. You would have had to be there. HE wasn't. It was only the trousers."`
                ],
                choices: [
                    { text: 'What were they doing?', cheer: 5, tell: `"Going down the HILL!" says Hesta. "By THEMSELVES!" It is some time before anybody can say anything.` },
                    { text: '(Laugh with her)', cheer: 5, tell: `You don't know what you are laughing at. It doesn't seem to matter. When you have both stopped, she looks at you, and it starts again.` }
                ],
                again: `"There they go," says Hesta to herself, and she is off again.`
            }
        ]
    },
    {
        id: 'table', who: ['Pell'], room: 'big', spot: 'table', parts: ['early', 'supper'], weight: 0.7,
        doing: 'At his table', cast: ['pell-score'],
        near: { Pell: { text: '(Sit down at his table)', tell: [`He looks at the bench, and he wipes it, and then he lets you.`, `He has already wiped your place.`] } },
        nights: [
            {
                look: `Pell sits alone at a small table, very upright, while the room shouts around him. He is wiping the table in front of him with his sleeve. When he has finished, he wipes it again in the other direction. "Mind the edge," says Pell. "I have just done the edge."`,
                choices: [
                    { text: '(Do the legs)', cheer: 4, tell: `You get down on the floor, and you wipe the legs. When you come up again, Pell is looking at you the way that other people look at a sunrise. "All FOUR?" he says.` },
                    { text: "It will only get dirty again", tell: `"Yes," says Pell. He thinks about it. "So will you," he says. "And you still wash."` }
                ],
                again: `Pell has found a crumb. He is deciding what to do about it.`
            },
            {
                look: `Pell is at his table with his little book shut in front of him. The rain runs down the glass. He keeps looking at the window, and then at his hands, and then at the window. "Is it getting darker, or is it only dark?" he says. He moves his candle a little closer to him.`,
                choices: [
                    { text: 'It is only dark', tell: `"Thank you," says Pell. "That is what I had put." He shows you his book. It says: only dark. There is a question mark behind it, and he crosses it out.` },
                    { text: 'What are you listening for?', tell: `"Nothing," says Pell. "That is what I am listening for."` }
                ],
                again: `Pell is counting something on his fingers, and he has run out of them.`
            },
            {
                cast: ['pell-laughing'],
                look: `Pell is saying something to his mug, with a very straight face. The man beside him has beer coming out of his nose. "I have been told that I am no fun," says Pell. "I have written down who said it, and I have put the time."`,
                choices: [
                    { text: 'Who was it?', cheer: 5, tell: `Pell opens his book, and he runs his finger down the page. "Everybody," he says. "But at different times."` },
                    { text: 'Say it again. I missed it', cheer: 4, tell: `"It doesn't work if you have not heard the part about the goose," says Pell. He thinks about it. "It doesn't really work if you have," he says.` }
                ],
                again: `The man beside him has had to go and stand outside.`
            }
        ]
    },
    // ---------------------------------------------------------------- Osk
    {
        id: 'bar', who: ['Osk'], room: 'big', spot: 'bar', parts: ['early', 'supper'], weight: 2,
        doing: 'Behind the bar', art: 'bar', cast: ['osk-mug'],
        near: { Osk: { text: 'Pass him the wet mugs', tell: [`You pass, and he wipes. After a while you have both got the speed of it.`, `The wet mugs are standing on your side of the bar already.`] } },
        nights: [
            {
                once: true,
                look: (g) => [
                    `The man behind the bar is thin, and gray, and very quiet. He is wiping a mug. He looks at you over it, and he does not stop wiping.`,
                    g.flag('saucer')
                        ? `"${NUMBERS[g.flag('saucer')]}," says Osk. It takes you a moment. He means the saucer, on the night when nobody was here. He draws a line through something on the slate.`
                        : `"Nothing," says Osk. It takes you a moment. He means the saucer, on the night when nobody was here. He draws a line on the slate. He isn't angry. He is only writing it down.`
                ],
                choices: [
                    { text: 'Here. For that night', hint: '3 gold', when: (g) => !g.flag('saucer') && g.stats.gold >= 3, do: { gold: -3, light: 1, flags: { saucer: 2 } }, tell: { sound: 'coins', content: `You put three coins on the bar. Osk looks at them, and he wipes out the line with his thumb. "Hm," says Osk. It is warmer than it sounds.` } },
                    { text: 'Is this your place?', tell: `"Yes," says Osk.\n\nYou wait. He wipes. "It was my father's," he says, much later, when you have both forgotten what the question was.` },
                    { text: 'Why is it called the Drowned Lantern?', cheer: 4, tell: `"There was a lantern," says Osk. He puts the mug down, and he picks up the next one. "It drowned."` }
                ],
                again: `Osk is wiping a mug. It may be the same one.`
            },
            {
                look: `The bar is three planks on barrels, and it is wet from end to end. Behind it Osk is wiping a mug, and he is looking at the room, and his lips are moving. He is counting. He gets to the end. Then he looks at you, and he adds one.`,
                choices: [
                    { text: '(Count with him)', tell: `You get to fifty-two. "Fifty-four," says Osk. He points. There is one under the table, and there is one on the way out.` },
                    {
                        text: 'What is the oldest thing in here?',
                        tell: [
                            { sound: 'coins', content: `Osk thinks about it. Then he feels along the back of the shelf, and he puts a coin on the bar. It is so worn that there is hardly a man on it any more. "The old king," says Osk. "The one before."` },
                            { note: 'dukeFather', content: `He turns it over. "The Duke was his boy. They threw the father out, and they gave the son this town, so that he wouldn't make a fuss."\n\n<<"And did he?">>\n\nOsk looks at the bar, and at the buckets, and at the rain that is coming in. "Yes," he says. He puts the coin back.` }
                        ]
                    },
                    { text: 'Is everybody in?', tell: `Osk looks at the door. "Nearly," he says.` }
                ],
                again: `Osk is counting again. Somebody has moved.`
            },
            {
                look: `You lean on the bar. On the other side of it Osk has got two mugs in front of him that look exactly the same, and he is moving one of them a little to the left.`,
                choices: [
                    { text: 'What is wrong with that one?', tell: `"It is the baker's," says Osk. "He holds on to it when he is telling it something. So it has to be one that can take it."` },
                    { text: 'Can I wipe one?', tell: `He looks at your hands, on both sides. Then he gives you a mug, and a cloth, and about as much room as a cat needs. You wipe it. He holds it up to the light. "Hm," says Osk, and he wipes it again. But he puts it with the clean ones.` }
                ],
                again: `The mug has gone back to the right.`
            }
        ]
    },
    {
        id: 'slate', who: ['Osk'], room: 'big', spot: 'bar', parts: ['late'], weight: 3,
        doing: 'Writing on the slate', art: 'bar', cast: ['osk-slate'],
        near: { Osk: { text: 'Hold the chalk for him', tell: [`He gives you the chalk while he looks for the cloth. You hold it with two fingers, as if it were alive.`, `He holds out the chalk without turning around.`] } },
        nights: [
            {
                look: `It is late, and the noise has sunk to a murmur. Osk has turned his back on the room, and he is writing on the slate. It makes a small dry noise. People get quieter when they hear it, and they look into their mugs, to see how much they have had.`,
                choices: [
                    { text: 'I want to pay what I owe', when: (g) => owed(g) > 0 && g.stats.gold > 0, go: 'TavernPay' },
                    { text: 'What is that one?', tell: `"A hen," says Osk.\n\n<<"Is it?">>\n\nHe looks at it from the side. "It was going to be Garrick," he says.` },
                    { text: 'Some of them never get any marks', cheer: -1, tell: `There are more than twenty of them, in a row, all along the top. The chalk has gone gray. "They are in the market," says Osk. "You don't wipe a man out because he's late."` }
                ],
                again: `The chalk has stopped. Everybody breathes out.`
            },
            {
                look: `Osk is cleaning the slate. He does it once a month. He washes it from the top to the bottom, and then he draws everybody again from the beginning, so that their edges are sharp.`,
                choices: [
                    { text: 'I want to pay what I owe', when: (g) => owed(g) > 0 && g.stats.gold > 0, go: 'TavernPay' },
                    { text: 'You remember all of that?', tell: `"It's only numbers," says Osk. "The difficult part is the hat."` },
                    { text: '(Hold the water for him)', tell: `You hold the bowl. He washes out the boot, and the fish, and the bell. For a moment there is nobody on it at all. He stands there with the chalk in his hand, and he does not move until the first one is back.` }
                ],
                again: `Osk is doing the hat. It is his third try.`
            }
        ]
    },
    {
        id: 'chairs', who: ['Osk'], room: 'big', spot: 'floor', parts: ['last'], weight: 3,
        doing: 'Putting up the chairs', cast: ['osk-chairs'],
        near: { Osk: { text: '(Help him with the chairs)', tell: [`You lift, and he turns them over. They have all got something carved on the bottom. You don't ask.`, `You do the ones on the left. He has left them for you.`] } },
        nights: [
            {
                look: `The last candles are low. Most people have gone up to sleep, or are asleep where they sit. Osk is putting the chairs up on the tables. He does it very quietly, so that nobody feels that he has to go. He has left yours until last.`,
                choices: [
                    { text: '(Take the other side of the room)', tell: `You do the left side, and he does the right side. In the middle there is one chair left, and you both put a hand on it. "She stays down," says Osk. It is the one that Dunstan dances with. He puts her next to the fire.` },
                    { text: 'Do you ever go to bed?', tell: `"When they stop," says Osk. He looks at the ceiling. You can hear somebody turn over.` }
                ],
                again: `Osk is looking at the last chair. He lifts it by one leg, and he puts it down again.`
            },
            {
                look: `The chairs are up. Osk is going from one candle to the next with a little brass hat on a stick, and he puts them out. The room gets smaller each time.`,
                choices: [
                    { text: '(Do the last one)', tell: `He gives you the stick. You put the hat on the flame, and then there is only the fire. "Good," says Osk in the dark.` },
                    { text: "Isn't Isolde supposed to do that?", tell: `"She doesn't like to see it," says Osk.` }
                ],
                again: `There is one candle left. He seems to be giving it a bit more time.`
            }
        ]
    },
    // ---------------------------------------------------------------- Garrick
    {
        id: 'barrels', who: ['Garrick'], room: 'big', spot: 'front', parts: ['early'], weight: 2,
        doing: 'Carrying barrels', cast: ['garrick-barrel'],
        near: { Garrick: { text: '(Take the other end)', tell: [`It turns out that you have taken all of it. Garrick has let go, so that he can use both of his hands to talk.`, `You put your shoulder under it. "Left," says Garrick. "Your OTHER left."`] } },
        nights: [
            {
                look: `A man with rings in his beard comes past with a barrel on his shoulder. "Mind," he is saying. "Mind. MIND." He is talking to the cat.`,
                choices: [
                    { text: 'Where does it go?', tell: `"Where it always goes," says Garrick. "On my shoulder. I have been past here three times. Somebody has put a TABLE where I wanted to put it." He goes around again.` },
                    { text: 'Is that full?', cheer: 4, tell: `He puts it down, and he knocks on it, and he listens. Then he lets you listen, too. "No," says Garrick. "But it WANTS to be."` },
                    JOB
                ],
                again: `"Mind," says Garrick. The cat has not moved, and it isn't going to.`
            },
            {
                look: `Garrick has put a barrel down in the middle of the room, and he is walking around it. "Look at THAT," he says to a woman who is trying to get past. "There is not a nail in it. Not ONE."`,
                choices: [
                    { text: 'Then what holds it together?', cheer: 4, tell: `"FEAR," says Garrick. "Every one of those boards is afraid of all the others." He is so pleased with this that he goes and tells it to somebody else.` },
                    { text: '(Look for a nail)', cheer: 4, tell: `There is one on the inside, near the bottom. Garrick takes it out with two fingers, and he puts it behind his ear. "That was for TAM," he says, much too loudly.` },
                    JOB
                ],
                again: `The woman has got past. He is telling it to the barrel.`
            },
            {
                look: `Garrick is rolling a barrel across the floor with his foot. There is a child in it. You can hear it all the way to the bar.`,
                choices: [
                    { text: 'Do it again!', cheer: 5, tell: `"AGAIN!" shouts the barrel, too. Garrick looks at you. "Do you see what I have to live with?" he says. He has already turned it around.` },
                    { text: '(Get into the next one)', cheer: 8, tell: `It is dark in there, and it smells of plums, and then for a while it is not like anything at all. When you have crawled out again there are four children looking at you with respect. One of them has to hold you up.` },
                    JOB
                ],
                again: `There is a line now, for the barrel. Pell is standing in it. He says that he is only looking.`
            }
        ]
    },
    {
        id: 'arm', who: ['Garrick'], room: 'big', spot: 'front', parts: ['supper', 'late'],
        doing: 'Leaning on the bar', cast: ['garrick-arm'],
        near: { Garrick: { text: '(Put your elbow on the bar)', tell: [`Garrick looks at your elbow. He looks at it with real love.`, `Your elbow has got its own place on that bar by now.`] } },
        nights: [
            {
                look: `Garrick is leaning back against the bar with a mug in the air. There are three iron rings in his enormous beard, and they are all exactly level. "THERE you are," he says. "I was telling them that you would come over. People do. It is like the tide."`,
                choices: [
                    { text: 'What else were you telling them?', cheer: 4, tell: `"That I once held up a bridge," says Garrick.\n\n"It was a plank," says somebody at the back.\n\n"It was a plank that people were WALKING on," says Garrick.` },
                    { text: 'The left one is crooked', cheer: 5, tell: `Nobody breathes. Garrick puts up his hand, very slowly, and he feels for it. It isn't crooked. "Don't," says Garrick, "DO that." He has gone quite pale under there.` }
                ],
                again: `Garrick is telling them about the plank. It has got longer.`
            },
            {
                cast: ['garrick-outraged'],
                look: `Garrick is standing with his back to the room. It is a very big back, and it is telling everybody that he is not upset. "I am not talking tonight," he says. He waits. He waits a bit longer. "Somebody," says Garrick, "called one of my barrels a BUCKET."`,
                choices: [
                    { text: 'Who would say a thing like that?', tell: `"HESTA," says Garrick to the wall. "And she meant it as a COMPLIMENT."` },
                    { text: 'What is the difference?', cheer: 5, tell: `He turns around, all of him. "The DIFFERENCE?" says Garrick. He has to put his mug down for it. "A bucket is open. It will take anything, from anybody. A barrel has to make up its MIND." It has cheered him up completely.` }
                ],
                again: `The back is still turned. One eye is looking over it, to see who is there.`
            },
            {
                cast: ['garrick-moved'],
                look: `Garrick is holding a baby. He holds it the way that other men hold a winning hand, so that everybody can see. It has got hold of his beard, and he has not said a word about it. "Shh," says Garrick. From him it sounds like a landslide. "She has only just gone off. Her mother is asleep on the stairs."`,
                choices: [
                    { text: '(Hold out your finger)', tell: `She takes it, without waking up. So now she has got both of you. It is a good half hour before either of you can have a drink.` },
                    { text: 'What is her name?', tell: `"They can't agree on one," Garrick whispers. "So I call her Barrel." He looks over his shoulder. "Don't tell her mother."` }
                ],
                again: `Garrick is humming. All the mugs on the bar are humming, too.`
            }
        ]
    },
    // ---------------------------------------------------------------- Tam
    {
        id: 'jug', who: ['Tam'], room: 'big', spot: 'corner', parts: ['supper', 'late'], weight: 2.5,
        doing: 'Mending things', cast: ['tam-jug'],
        near: { Tam: { text: '(Hold the candle for him)', tell: [`You hold the light close to his hands. They are as big as spades, and they don't shake at all.`, `He does not have to tell you any more where to hold it.`] } },
        nights: [
            {
                look: `Tam Voll is standing at the end of the bar, trying to take up less of it. He is a very large man. One side of his face is an old burn. There is a jug in front of him, in two pieces. He moves over to make room for you. There was already room. Now there is enough for a horse.`,
                choices: [
                    { text: 'Is that from tonight?', tell: `"It was near the edge," says Tam. "And then Dunstan said good evening to it."` },
                    { text: '(Look for the missing piece)', cheer: 4, tell: `You go down on your knees among everybody's socks. It is under the cat. It is about as big as a tooth. You put it into his hand. "Oh, there you are," says Tam. He is talking to the piece.` }
                ],
                again: `The jug is in one piece again. Tam looks at it as if it might change its mind.`
            },
            {
                look: `Tam Voll has his back to the window. On a clear night you can see the top of the clock tower from there, and he has hung his coat over the glass. "I am not in a temper," he says quietly. The handle comes off the mug in his hand. He looks at it. "That is not a temper," says Tam. "That is only the mug."`,
                choices: [
                    { text: '(Give him your mug)', tell: `He puts it down very carefully, where he can't reach it. "Thank you," says Tam. "I would only do it again." He starts to mend the first one.` },
                    { text: '(Take the coat off the window)', tell: `There is nothing to see. It is only rain. Tam looks at it for a while, with both of his hands flat on the table. "You're right," he says. "It isn't its fault."` }
                ],
                again: `The coat is still on the window. The mug has got its handle back. It is on the other side now.`
            },
            {
                look: `Tam Voll has five broken jugs in front of him, in a row, and he is whistling under his breath. "Hold that," he says, and he gives you a very small nail. It takes you some time to work out that this is a great honor.`,
                choices: [
                    { text: 'What do I do with it?', tell: `"Nothing," says Tam. "Just don't put it down." An hour later he holds out his hand without looking, and you give it to him. It is exactly the right one.` },
                    { text: 'Who broke all of these?', cheer: 4, tell: `"Everybody," says Tam happily. "It was a very good evening."` }
                ],
                again: `There are four jugs now, and one very interesting one.`
            }
        ]
    },
    // ---------------------------------------------------------------- Corbet
    {
        id: 'broom', who: ['Corbet'], room: 'big', spot: 'kitchendoor', parts: ['early', 'supper'], weight: 2.5, guards: 'kitchen',
        doing: 'Guarding the kitchen door', cast: ['corbet-broom'],
        near: { Corbet: { text: '(Lean on the wall next to him)', tell: [`There is room for two behind the broom. It is quite a good place. You can see everybody, and you don't have to do anything about it.`, `He gives you one end of the broom to hold. "Hold it like you mean it," says Corbet.`] } },
        nights: [
            {
                look: `There is a broom across the kitchen door, and Corbet is standing behind it with his chest out. "Halt," says Corbet. "One penny. A halfpenny, if you are a pig."`,
                choices: [
                    { text: 'Oink', cheer: 6, do: past, then: 'kitchen', tell: [`Corbet looks you up and down. He takes his time over it. "Then where is your hat?" he says.`, `Behind him somebody passes a hat over his shoulder. It is the baker's. You put it on. "Good evening, sir," says Corbet, and he lifts the broom. "My regards to your mother."`] },
                    { text: 'Wren told me about you', when: (g) => g.flag('wrenWarned'), cheer: 4, tell: `"Did she," says Corbet. He leans on the broom. "That girl owes this bridge fourpence."\n\n"It's a DOOR," says Wren, from the other end of the room.\n\n"It is what you make of it," says Corbet.` },
                    { text: '(Duck under the broom)', cheer: 5, do: past, then: 'kitchen', tell: `You are through before he has finished the word. "I will have to CHASE you!" shouts Corbet. He doesn't move. "I am chasing you!" he shouts, a moment later.` },
                    { text: 'Here is your penny', hint: '1 gold', when: (g) => g.stats.gold > 0, do: (g) => { past(g); return { gold: -1 }; }, then: 'kitchen', cheer: 3, tell: { sound: 'coins', content: `Corbet looks at the coin in his hand. He turns it over. "It's REAL," he says to the whole room. He is so surprised that he forgets to lift the broom, and you have to do it yourself.` } }
                ],
                again: `"Halt," says Corbet. He knows perfectly well who it is.`
            },
            {
                look: `The broom is across the kitchen door again. There is a small sign on it tonight, with a picture of a penny on it, and a picture of a pig. "It has all been made official," says Corbet.`,
                choices: [
                    { text: 'I am with the Bishop', cheer: 5, do: past, then: 'kitchen', tell: `"Then that will be a blessing," says Corbet. He holds out his hand for it. "And make it a good one. The last one didn't work."` },
                    { text: 'There is no bridge here', tell: `"That is what they said to the man who built the first one," says Corbet.` },
                    { text: 'My uncle is coming behind me', cheer: 6, do: past, then: 'kitchen', tell: `Corbet looks over your shoulder. The cat is sitting there. He takes off his hood to it. "Good evening, sir," says Corbet. "Retired?" He lets both of you through.` }
                ],
                again: `Corbet has added a duck to the sign. "They have been getting away with it," he says.`
            },
            {
                look: `Corbet has got a queue. There are five people in front of the broom with their bowls in their hands, and none of them seems to know what he is waiting for.`,
                choices: [
                    { text: '(Stand in the queue)', cheer: 4, do: past, then: 'kitchen', tell: `You stand there for some time. It turns out to be quite a good queue. Somebody has got a story about a ladder. When you are at the front Corbet says, "Next," and you are nearly sorry that it is over.` },
                    { text: 'Nan is coming', cheer: 7, do: past, then: 'kitchen', tell: `The broom is leaning against the wall, and Corbet is looking at the ceiling with his hands behind his back. So is the whole queue. You walk straight through the middle of it.` }
                ],
                again: `The queue has got longer. There is a dog in it.`
            }
        ]
    },
    {
        id: 'spoons', who: ['Corbet'], room: 'big', spot: 'fire', parts: ['supper'], weight: 1.2,
        doing: 'Up to something', cast: ['corbet-straight'], seen: ['corbet-broom'],
        near: { Corbet: { text: '(Move up next to him)', tell: [`You move up. He puts his elbow where your elbow wants to go, and you both pretend that it isn't happening.`, `You move up next to him. He has saved you half of the elbow room.`] } },
        nights: [
            {
                look: `Corbet has built a small bridge out of spoons. He is charging the salt to go over it. "Halt," he says. He has not got the strength to say it properly. "Who goes there. Never mind. Go there."`,
                choices: [
                    { text: '(Send the pepper across)', cheer: 5, tell: `"Business?" says Corbet to the pepper. You do the voice. The pepper is going to visit its sister. Corbet asks it so many questions about her that it has to come back another day.` },
                    { text: '(Take one spoon away)', cheer: 4, tell: `Nothing happens. You look at each other. Corbet takes one away, too. It goes on like that for quite a long time, and in the end there is one spoon, lying on the table. "Still a bridge," says Corbet. "THAT is workmanship."` }
                ],
                again: `There is a line of things waiting to go over. The mustard is trying to push in.`
            },
            {
                cast: ['corbet-laughing'],
                look: [`Corbet grins at you as if the two of you had done something terrible together, and got away with it.`, { art: 'fire', cast: ['cat-hat'], content: `"Don't look now," says Corbet, "but I have put the baker's hat on the cat." You look. The cat does not seem to mind.` }],
                choices: [
                    { text: 'Does the baker know?', cheer: 5, tell: `The baker is standing right next to the cat. He is telling it that it has got a very familiar face.` },
                    { text: 'It suits him', cheer: 4, tell: `"HER," says Corbet. "And don't say it so loudly. She will want shoes."` }
                ],
                again: `The cat has gone out in the hat. Two people have said good evening to it.`
            }
        ]
    },
    {
        id: 'step', who: ['Corbet'], room: 'big', spot: 'kitchendoor', parts: ['late'], weight: 2,
        doing: 'Sitting on the step', art: 'kitchen-doorway', cast: ['corbet-step'],
        near: { Corbet: { text: '(Sit down next to him on the step)', tell: [`The step is warm on one side, from the oven, and cold on the other side, from the room. He gives you the warm half.`, `He has moved over already. The broom is on his other side.`] } },
        nights: [
            {
                look: `Corbet is sitting on the step of the kitchen door, with the broom across his knees. Nobody has gone through for an hour. He is looking at the front door, the way that a dog looks at a door. "You can't hear the water from in here," he says. "I keep thinking that somebody has turned it off."`,
                choices: [
                    { text: '(Go through the door, and come back)', tell: `You go through. You wait for a moment next to the oven, and then you come out again. "Good evening," says Corbet. He has sat up. "Did you have a good trip?"` },
                    { text: 'Put your ear on the wall', tell: `You both do it. There is something, very far down. It could be the river. It could be the old man at the sink. "That's her," says Corbet. He shuts his eyes.` }
                ],
                again: `Corbet has lifted the broom for a moth.`
            },
            {
                look: `The broom is standing in the corner tonight, and Corbet is sitting on the step next to it. They look like two people who have had words.`,
                choices: [
                    { text: 'What did it do?', tell: `"It isn't a chain," says Corbet. "I know that it isn't. And it knows that I know." He pats it.` },
                    { text: 'Did many people come over, at night?', tell: `"Only the ones who had a reason," says Corbet. "You don't ask them, at night. You hold up the lantern, so that they can see their feet."` }
                ],
                again: `He is holding hands with the broom. It seems to be all right again.`
            }
        ]
    },
    // ---------------------------------------------------------------- Wren, and Hesta on her rounds
    {
        id: 'under', who: ['Wren'], room: 'big', spot: 'floor', parts: ['late'], weight: 2,
        doing: 'Under the tables', cast: ['wren-floor'],
        near: { Wren: { text: '(Hold the candle for her)', tell: [{ art: 'under-the-tables', content: `You go down on your knees, and you push the candle along in front of the two of you. From down here the room is all legs.` }, { art: 'under-the-tables', content: `You do the left side of the table, and she does the right side.` }] } },
        nights: [
            {
                look: `You nearly step on a hand. There is a candle on the floor, and behind the candle there is Wren, flat on her stomach, looking under the tables.`,
                choices: [
                    { text: 'What have you found?', tell: `She holds them up, one after another. "A pin. A bean. Half a letter. Somebody's tooth," says Wren. "It's a little one. They'll want that back." She puts it in a different pocket.` },
                    { text: '(Get down there with her)', tell: { art: 'under-the-tables', content: `It is another country down there. There are forty pairs of socks, and all of them are steaming. Somebody has drawn a ship on the underside of the table, very carefully, where nobody would ever see it. "That was there before me," says Wren.` } }
                ],
                again: `"Foot," says a voice from under the table.`
            },
            {
                look: `Wren is under the longest table, with her candle. You can only see her feet. One of them is wearing a man's sock.`,
                choices: [
                    { text: '(Lift your foot before she asks)', tell: `"Thank you," says the table.` },
                    { text: 'Have you lost something?', tell: `"No," says Wren, much too quickly. "It's a floor. I'm only looking at it."` }
                ],
                again: `The candle has got as far as the bar.`
            }
        ]
    },
    {
        id: 'lantern', who: ['Hesta'], room: 'big', spot: 'stairfoot', parts: ['late'], weight: 2,
        doing: 'Checking that everything is all right', cast: ['hesta-lantern'],
        near: { Hesta: { text: '(Go around the house with her)', tell: [`You go behind her with the lantern, and you hold it where she is looking. The stove door. The cellar. The window that doesn't shut. At each of them she nods, once. You end up back at the foot of the stairs.`, `You do the shutters. She does everything again that you have done, but she does it very politely.`] } },
        nights: [
            {
                look: `Hesta has got her cloak on again, and a lantern in her hand. She is going around the room, and she touches things: the stove, the shutters, the bucket by the stairs, the head of a child who is asleep on a sack.`,
                choices: [
                    { text: 'Is everything all right?', tell: `"So far," says Hesta. She touches the post of the door. She goes two steps, and then she goes back, and she touches it again.` },
                    { text: 'Shall I do the cellar?', tell: `"I've done the cellar," says Hesta. She looks at you. "Do it again," she says. "Tell me that it's still there."\n\nYou go down. You come back up. <<"It's still there.">>\n\n"Good," says Hesta. She seems to feel better.` }
                ],
                again: `Hesta is looking at a candle. The candle is behaving itself.`
            },
            {
                look: [{ art: 'children-asleep', cast: [], content: `Hesta is standing at the bottom of the stairs with her lantern, and she has not moved for a while. There are children asleep on the steps, all the way up, under other people's coats.` }],
                choices: [
                    { text: '(Pull up one of the blankets)', tell: `There is one whose feet are out. You cover them. They come out again. You cover them. "You can do that all night," says Hesta. "I have."` },
                    { text: 'Whose are they?', tell: `"Everybody's," says Hesta.` }
                ],
                again: `She is counting them. She looks quite happy with the number.`
            }
        ]
    },
    {
        id: 'situp', who: ['Hesta'], room: 'big', spot: 'fire', parts: ['last'], weight: 3,
        doing: 'Not going home', art: 'fire', cast: ['hesta-asleep'],
        near: { Hesta: { text: '(Sit up with her)', tell: [`You get a stool, and you put another piece of wood on the fire. Neither of you says that you are staying.`, `Your stool is where you left it. She has put a cushion on it.`] } },
        nights: [
            {
                look: `Hesta came back to check, and she has checked. Now she is sitting at the end of the table by the fire with half a loaf in front of her. She does not look as if she could get up again.`,
                choices: [
                    { text: 'Go home, Hesta', tell: `"I AM home," says Hesta. There is bread on her chin. "It rains in there as well. But in here there is somebody to hear it with."` },
                    { text: '(Cut some bread for her)', tell: `She eats it without looking at it. "That's good," she says. Then she does look at it. "Is that NAN'S?" says Hesta. "Does she KNOW?"` }
                ],
                again: `Her head has gone down as far as her hand.`
            },
            {
                cast: ['hesta-kind'],
                look: `Hesta is sitting by what is left of the fire, and she is mending a sock. It isn't hers.`,
                choices: [
                    { text: 'Whose is it?', tell: `"I don't know," says Hesta. "It was cold."` },
                    { text: '(Hold the wool)', tell: `You hold out both of your hands, and she winds it around them. So now you can't leave. She seems to have planned it.` }
                ],
                again: `She has started on the second sock. It doesn't go with the first one.`
            }
        ]
    },
    // ---------------------------------------------------------------- the baker. He has no story of his own. Ask Osk
    {
        id: 'baker', who: [], name: 'The baker', room: 'big', spot: 'stairfoot', parts: ['early', 'supper', 'late'], weight: 1.4,
        doing: 'He is drunk', cast: ['baker-stair'], leave: 'Leave him to it',
        nights: [
            {
                look: `The baker is drunk. He is standing at the bottom of the stairs, and he is explaining to the first step that he will pay it on Friday.`,
                choices: [
                    { text: 'Which Friday?', cheer: 4, tell: `He looks at you with great respect. "THAT," says the baker, "is exactly what IT said."` },
                    { text: '(Pay the step)', cheer: 4, tell: `You put a button on it. The baker shakes your hand, and then he shakes hands with the rail.` }
                ],
                again: `He has got to the second step. It is asking for more.`
            },
            {
                cast: ['baker-coat'],
                look: `The baker has got his arm around a wet coat that is hanging by the fire. He is telling it a secret.`,
                choices: [{ text: '(Listen)', tell: `"He means well," the baker is saying. "But he has got nobody to look after him." It is his own coat.` }],
                again: `He is doing up the coat's buttons, so that it won't catch cold.`
            },
            {
                look: `The baker is looking for his hat. He has looked under the benches, and behind the barrels, and inside a jug. He is wearing it.`,
                choices: [
                    { text: 'What does it look like?', cheer: 4, tell: `"Like a hat," says the baker. "But MINE." You help him to look for a while. It seems rude not to.` },
                    { text: '(Take it off his head, and give it to him)', cheer: 5, tell: `He looks at it, and he looks at you, and his eyes fill with tears. He puts it on. He feels his head. "Where is my HAT?" says the baker.` }
                ],
                again: `He is asking the cat if she has seen it. She has.`
            },
            {
                look: `The baker is apologizing to a door. He has walked into it, and he wants it to know that it was his own fault.`,
                choices: [{ text: 'I am sure that it forgives you', cheer: 4, tell: `"It hasn't SAID so," says the baker. You both wait. Somebody opens it from the other side. "Oh, THANK you," says the baker.` }],
                again: `He is holding the door open for the other door.`
            },
            {
                cast: ['baker-asleep'],
                look: `The baker is asleep, sitting up, with his hat on. There is a full mug on his stomach, and it goes up and down when he breathes.`,
                choices: [
                    { text: '(Take the mug away)', tell: `You put out your hand. The whole table shakes its head at you. They have got money on it.` },
                    { text: '(Put some money on it, too)', hint: '1 gold', when: (g) => g.stats.gold > 0, do: (g) => (Math.random() < 0.5 ? { gold: 2, flags: { bakerBet: true } } : { gold: -1, flags: { bakerBet: false } }), cheer: 6, tell: (g) => (g.flag('bakerBet') ? `You put your money on the end of the song. He sneezes, and the mug goes up, and it comes down again on exactly the same place. Everybody who had known better has to pay you.` : `You put your money on the end of the song. It nearly gets there. He turns over in the last line, and he does not wake up, although he is now quite wet.`) }
                ],
                again: `Up. Down. Nobody at that table is drinking.`
            },
            {
                look: `The baker has found a man who agrees with him. It is his own shadow, on the wall by the fire.`,
                choices: [{ text: '(Go and stand next to the shadow)', cheer: 5, tell: `Now there are two of them. "You have brought a FRIEND!" says the baker to the wall. He goes to get another mug.` }],
                again: `They have had an argument. The shadow is not looking at him.`
            },
            {
                look: `The baker is teaching the cat to count. "One," he says, and he holds up a finger. The cat looks at it. "GOOD," says the baker.`,
                choices: [{ text: 'What comes after one?', tell: `The baker looks at his hand for a long time. "We haven't done that yet," he says.` }],
                again: `"One," says the baker. The cat yawns. "She's got it," he says.`
            }
        ]
    }
];
