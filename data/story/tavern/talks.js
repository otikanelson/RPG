/**
 * talks.js - two people talking to each other. It starts when you have asked one of them enough and then ask the other
 * what they think, or when they are already at it when you walk in. The other half is in talks-more.js.
 *
 *   id, who        the two of them (the names from people/index.js)
 *   about          on the button: "About the step"
 *   lines          [who speaks, words]. Then the player takes a side, or stays out of it
 *   sides          likes: who is pleased (and wants to talk longer tonight), hurts: who has had enough of you for tonight
 *   outText, out   the button for not taking a side, and what happens then
 *   again          one line for another night, when they have got back to the same subject
 *
 * Where they stand is in the list at the end of this file.
 */
import { MORE_TALKS } from './talks-more.js';
import { TALK_SCENES } from './talk-scenes.js';

const FIRST_TALKS = [
    {
        id: 'PellDunstan', who: ['Pell', 'Dunstan'], about: 'the step',
        lines: [
            ['Pell', `"You never sweep your own step. On Sweeping Day, I mean," says Pell. "You do your neighbor's, and somebody does yours. That is the whole point of it. I did Dunstan's for fourteen years." He raises his voice, although Dunstan is only at the next table. "FOURTEEN."`],
            ['Dunstan', `"It was a very CLEAN step!" shouts Dunstan. "I told everybody!"`],
            ['Pell', `"And then one year I got up early," says Pell. "And there was a boy on mine, with a broom. I said, who sent you? And he said, the big man gives me a penny."`],
            ['Dunstan', `Dunstan has come over. He has brought his chair with him, and there is still somebody's coat on it. "He was a GOOD boy," he says. "He did the corners. I can't do corners. I did yours once, the first year, and you came out and did it all again after me."`],
            ['Pell', `Pell opens his mouth, and shuts it. "You saw that?" he says.`],
            ['Dunstan', `"Every YEAR I said, this time I will do it right," says Dunstan. "And then I said, no. He will want it done properly. So I got somebody who could."`]
        ],
        sides: [
            {
                text: 'He should have done it himself', likes: 'Pell', hurts: 'Dunstan',
                lines: [
                    ['Dunstan', `"Yes," says Dunstan. It is quite a small yes. He looks at his hands, as if they had let somebody down.`],
                    ['Pell', `Pell wipes the table. "It was a good job that the boy did," he says after a while, to nobody. "I never said that it wasn't."`]
                ]
            },
            {
                text: 'He wanted it to be good. That is why he paid', likes: ['Pell', 'Dunstan'],
                lines: [
                    ['Pell', `"Fourteen pennies," says Pell. He is counting them on his fingers. "And he never said a word. I believed that he had forgotten." He gets up, and he puts Dunstan's collar straight, quite roughly. "You are an idiot," he says.`],
                    ['Dunstan', `"I KNOW!" says Dunstan, and he hugs him.`]
                ]
            }
        ],
        out: [
            ['Pell', `"Next year," says Pell, "you will do it yourself. Corners and all."`],
            ['Dunstan', `"And you will come out and do it AGAIN," says Dunstan.\n\n"Naturally," says Pell.`]
        ],
        again: `Pell and Dunstan have got back to the step. They have reached the year with the snow.`
    },
    {
        id: 'PellNan', who: ['Pell', 'Nan'], about: 'supper',
        lines: [
            ['Nan', `"I said supper at seven. I have served supper at seven for thirty years," says Nan. "And on Tuesday HE came down the lane, and he called eight."`],
            ['Pell', `"It was eight," says Pell.`],
            ['Nan', `"There were forty people at my door with their bowls, and the potatoes were like stones. I had to give them bread, and a talking-to."`],
            ['Pell', `"I can't call seven because you have not finished your potatoes," says Pell. "It doesn't work that way around. The potatoes are supposed to come AFTER."`],
            ['Nan', `"It is seven when I say that it's supper," says Nan. "It always was. My mother did it like that, and in those days the man in the clock tower used to look out of his window, to see if there was smoke."`],
            ['Pell', `Something happens in Pell's face. He takes out his very small book. "What time did you put them on?" he says.\n\n"When the light got to the third shelf," says Nan.\n\n"Every day?" says Pell. "The same shelf?"`]
        ],
        sides: [
            {
                text: 'I would trust the potatoes', likes: 'Nan', hurts: null,
                lines: [
                    ['Pell', `"Potatoes," writes Pell. He underlines it. You can see what it costs him.`],
                    ['Nan', `"He can have the crust," says Nan.`]
                ]
            },
            {
                text: 'An hour is an hour', likes: 'Pell', hurts: 'Nan',
                lines: [
                    ['Pell', `"THANK you," says Pell.`],
                    ['Nan', `Nan looks at you, and then she looks at your bowl. She takes it away. It was not empty.`]
                ]
            }
        ],
        out: [
            ['Pell', `"I could come by in the mornings," says Pell. "I would only stand there. I would not touch anything."`],
            ['Nan', `"You will peel," says Nan.`]
        ],
        again: `Pell is standing in the kitchen door with his very small book, watching a potato.`
    },
    {
        id: 'PellTam', who: ['Pell', 'Tam'], about: 'the clock',
        lines: [
            ['Pell', `"It was four minutes slow," says Pell. "In the winter. I never liked to mention it."`],
            ['Tam', `"Three," says Tam. He does not look up from the jug.`],
            ['Pell', `"Four, on a cold night. I used to stand underneath, and count. And then it would make that noise, just before."`],
            ['Tam', `"That is the hammer going back," says Tam. "Like somebody breathing in."`],
            ['Pell', `Neither of them says anything for a bit. Pell has got his head on one side. So has Tam. They are both looking at the same place on the wall, and there isn't anything there.`],
            ['Pell', `"I don't miss it," says Pell. "It was very loud."\n\n"It was only a clock," says Tam.\n\nThen they both look at you, as if you had said something.`]
        ],
        sides: [
            {
                text: 'I would say four minutes', likes: 'Pell', hurts: null,
                lines: [
                    ['Pell', `"There," says Pell. "Four."`],
                    ['Tam', `"It had a cold," says Tam. He has gone quite red. It takes you a moment to understand that he is defending it.`]
                ]
            },
            {
                text: 'I would say three', likes: 'Tam', hurts: null,
                lines: [
                    ['Tam', `Tam nods, once.`],
                    ['Pell', `Pell considers it. "It may have been three and a half," he says. It is like watching a man give away a house.`]
                ]
            }
        ],
        outText: 'Say nothing',
        out: [
            ['Tam', `You don't say anything. Somewhere in the middle of the silence all three of you breathe in, at the same moment, and wait. And nothing strikes.`]
        ],
        again: `Pell and Tam are sitting side by side, and not talking. They look as if they were both listening to the same thing.`
    },
    {
        id: 'DunstanNan', who: ['Dunstan', 'Nan'], about: 'getting married',
        lines: [
            ['Dunstan', `Dunstan has got down on one knee. It takes him some time, and he has to hold on to a stool. "NAN!" he says. "Will you MARRY me?"`],
            ['Nan', `"No," says Nan. She does not stop ladling.`],
            ['Dunstan', `"GOOD!" says Dunstan. "When?"`],
            ['Nan', `"And what is it this week?" says Nan. "Last week it was the dumplings."`],
            ['Dunstan', `"It is the way that you walk through a crowd with a hot pan," says Dunstan. "Everybody moves. Even the FIRE moves."`],
            ['Nan', `Nan puts the ladle down. She looks at him, kneeling there in the wet with his shirt open. "Do that up," she says. "You will catch cold." She does it up herself, two buttons. Then she picks up the ladle again, rather fast.`]
        ],
        sides: [
            {
                text: 'Say yes, Nan', likes: 'Dunstan', hurts: null,
                lines: [
                    ['Nan', `"I had a husband," says Nan. "He was a very quiet man. I have been getting over the quiet for fifteen years." She gives Dunstan a bowl, so that he has something to do with his hands. "Ask me next week," she says.`]
                ]
            },
            {
                text: 'Leave her alone, Dunstan', likes: null, hurts: 'Nan',
                lines: [
                    ['Nan', `"Nobody asked YOU," says Nan. You are given the small bowl.`]
                ]
            }
        ],
        out: [
            ['Dunstan', `Dunstan gets up again. It takes two people. "She said next WEEK!" he tells them. She had not said anything of the kind. Behind the kitchen door, somebody is humming.`]
        ],
        again: `Dunstan is down on one knee again, in front of the kitchen. People are stepping over him with their bowls.`
    },
    {
        id: 'DunstanGarrick', who: ['Dunstan', 'Garrick'], about: 'the song',
        lines: [
            ['Garrick', `"It is a SLOW song," says Garrick. "It is about a man who loses his boat. You don't gallop it."`],
            ['Dunstan', `Dunstan is already on the second verse. He is keeping time on a table with both hands, and he is watching the feet of the people who are dancing.`],
            ['Garrick', `Garrick starts again from the beginning, louder, and at about half the speed. He has shut his eyes. He has a beautiful voice, which is a surprise, and he knows it, which isn't.`],
            ['Dunstan', `Dunstan finishes first. He bows. Then he sees that Garrick's mouth is still moving, and he looks worried, and he starts the whole song again from the top, to keep him company.`],
            ['Garrick', `"He does it on PURPOSE," says Garrick, in the middle of a line.`]
        ],
        sides: [
            {
                text: "It's better fast", likes: 'Dunstan', hurts: null,
                lines: [
                    ['Dunstan', `"THERE!" says Dunstan. The whole room takes it up, stamping.`],
                    ['Garrick', `Garrick holds out for one more verse. Then one of his boots begins to go, all by itself. He looks down at it as if it had sold him.`]
                ]
            },
            {
                text: "It's better slow", likes: 'Garrick', hurts: null,
                lines: [
                    ['Garrick', `Garrick sings it right through to the end. He loses the boat, and then he loses the oars, and by the last verse a man with a broken nose is crying into his sleeve.`],
                    ['Dunstan', `Dunstan claps the whole way through, in the wrong places.`]
                ]
            }
        ],
        outText: 'Sing it somewhere in between',
        out: [
            ['Garrick', `You try to sing it at a speed in between. It doesn't help anybody. All three of you are given a drink to stop.`]
        ],
        again: `Garrick and Dunstan are singing the one about the boat. One of them is already home.`
    },
    {
        id: 'DunstanCorbet', who: ['Dunstan', 'Corbet'], about: 'the Bishop',
        lines: [
            ['Corbet', `"You leave out the best part," says Corbet. "He came over the bridge first, the Bishop. And he didn't want to pay. So he gave my father a blessing."`],
            ['Dunstan', `"It is the HAT!" says Dunstan. "The hat goes FIRST!"`],
            ['Corbet', `"A whole blessing," says Corbet. "And my father looks at it, and he says, have you got anything smaller?"`],
            ['Dunstan', `Dunstan laughs so much that he has to sit down on somebody. Then he gets up again. "And THEN the oar!" he says.`],
            ['Corbet', `"I am telling it," says Corbet.\n\n"SO AM I!" says Dunstan, and he is.`]
        ],
        sides: [
            {
                text: 'The blessing is the best part', likes: 'Corbet', hurts: null,
                lines: [
                    ['Corbet', `"An educated person," says Corbet.`],
                    ['Dunstan', `Dunstan isn't offended. He is already telling it to somebody else, from the beginning, and this time he has put the blessing in. He has put it in the wrong place.`]
                ]
            },
            {
                text: 'The oar is the best part', likes: 'Dunstan', hurts: null,
                lines: [
                    ['Dunstan', `"She took the oar BACK!" says the whole of the next table, and Dunstan throws both of his arms in the air. Some of it goes on Corbet.`],
                    ['Corbet', `"Fine," says Corbet, wiping his face. "It is the oar. But it was a good blessing."`]
                ]
            }
        ],
        out: [
            ['Corbet', `In the end they tell it together. One of them does the Bishop, and the other one does the river. The river is better.`]
        ],
        again: `Corbet is telling the one about the Bishop, and Dunstan is standing behind him, doing the hat.`
    },
    {
        id: 'DunstanHesta', who: ['Dunstan', 'Hesta'], about: 'the goose',
        lines: [
            ['Hesta', `"You SANG," says Hesta. "The house was on fire. There were ten of us in a line, and you sang the one about the goose."`],
            ['Dunstan', `"It has a good SWING to it," says Dunstan. "One for the bucket, and one for the goose."`],
            ['Hesta', `"There were people crying. A woman had lost her roof. And you were doing the goose's voice."`],
            ['Dunstan', `"She laughed, though," says Dunstan. He holds up one finger. "The woman with the ROOF. Right at the end. I was watching her."`],
            ['Hesta', `Hesta opens her mouth, and nothing comes out of it. She looks down at her list, and she turns it over. "We did forty buckets," she says slowly, "in the time that we usually do thirty."`]
        ],
        sides: [
            {
                text: 'Then he should always sing', likes: 'Dunstan', hurts: null,
                lines: [
                    ['Hesta', `"At the end of the line," says Hesta. "The far END of it. And not the goose." She writes something down. You can read it upside down. It says: goose.`]
                ]
            },
            {
                text: 'There is a time to be quiet', likes: 'Hesta', hurts: 'Dunstan',
                lines: [
                    ['Hesta', `"That is all that I am saying," says Hesta.`],
                    ['Dunstan', `Dunstan looks from her to you. The smile slips a little on one side, and he pulls it up again. "I don't always KNOW when it is," he says.`]
                ]
            }
        ],
        out: [
            ['Hesta', `"Tomorrow," says Hesta. "Five o'clock. Bring your own bucket."`],
            ['Dunstan', `"ELEVEN!" says Dunstan.\n\n"Five," says Hesta. She holds up the fingers.`]
        ],
        again: `Somebody has asked for the one about the goose. "No," says Hesta, from the other side of the room.`
    },
    {
        id: 'NanErasmus', who: ['Nan', 'Erasmus'], about: 'reading at the table',
        lines: [
            ['Nan', `"There is a bowl in front of you," says Nan. "It was hot when I put it there."`],
            ['Erasmus', `"I have three pages left," says Erasmus.`],
            ['Nan', `"That is what you said about the last bowl."`],
            ['Erasmus', { show: 'ErasmusSkeptical', content: `"Madam, a man is standing on a roof," says Erasmus. "He has a letter in his hand, and he is about to open it. I can't leave him up there for the sake of a turnip."` }],
            ['Nan', `Nan takes the spoon, and she fills it, and she holds it in front of his face. "Read," she says.`],
            ['Erasmus', `He reads. She puts the spoon in. He turns the page. She puts the spoon in. Neither of them seems to find anything odd about it.`]
        ],
        sides: [
            {
                text: 'Let the man read', likes: 'Erasmus', hurts: null,
                lines: [
                    ['Nan', `"I AM letting him," says Nan. "Look at him. He has got more color than he has had all week. And he will tell you that it was the letter."`]
                ]
            },
            {
                text: 'He should put it down, and eat', likes: 'Nan', hurts: 'Erasmus',
                lines: [
                    ['Erasmus', { show: 'ErasmusAgitated', content: `"Put it DOWN?" says Erasmus. "On its face? With its back bent?" He holds the book against his chest, and he looks at you for a long moment. "I had expected better of you," he says.` }]
                ]
            }
        ],
        outText: 'What was in the letter?',
        out: [
            ['Erasmus', { show: 'ErasmusSmile', content: `"It was from his neighbor," says Erasmus. "She would like her ladder back."` }],
            ['Nan', `"Quite right," says Nan.`]
        ],
        again: `Nan is feeding Erasmus his soup again, one page at a time.`
    },
    {
        id: 'NanEmmerich', who: ['Nan', 'Emmerich'], about: 'the big bowl',
        lines: [
            ['Emmerich', `Sir Emmerich stands up. "Madam," he says. "That was the finest thing that has happened to a turnip in my lifetime."`],
            ['Nan', `Nan goes pink to the ears. "It is only soup," she says, and she gives him the big bowl.\n\nA man at the next table holds up his own. "MADAM," he says hopefully.\n\n"You will have what you are given," says Nan.`],
            ['Emmerich', `"I was at the Duke's table for nineteen years," says Sir Emmerich. "I was behind it, to be exact. There were swans."`],
            ['Nan', `"And were they any good?" says Nan. She has stopped pretending to wipe things.`],
            ['Emmerich', `"They were cold," he says. "It was a very long way from the kitchen. It had not occurred to anybody to walk faster."`]
        ],
        sides: [
            {
                text: 'Call her madam', likes: null, hurts: null,
                lines: [
                    ['Nan', `<<"Madam.">>\n\nNan looks you up and down. "HE means it," she says. You get the middle-sized bowl.`]
                ]
            },
            {
                text: "The big bowl isn't fair", likes: null, hurts: 'Nan',
                lines: [
                    ['Nan', `"Fair?" says Nan. "When you have stood behind a swan for nineteen years, then you can have the big bowl." The whole bench looks at you, until you apologize to it.`]
                ]
            }
        ],
        outText: 'Finish your soup',
        out: [
            ['Nan', `Later on she comes for the bowls. There is one potato left in his. She looks at it, and she shakes her head. "As if I didn't know," says Nan.`]
        ],
        again: `Sir Emmerich has got up to thank Nan for the bread. He is still thanking her.`
    },
    {
        id: 'CorbetGarrick', who: ['Corbet', 'Garrick'], about: 'an uncle',
        lines: [
            ['Corbet', `"So this pig comes up to the bridge," says Corbet. "It has got a green hat on, with a feather. And it is walking very slowly, and it is breathing like a pair of bellows."`],
            ['Garrick', `"That was my UNCLE," says Garrick, from the bar.`],
            ['Corbet', `"And I say, good evening, that will be a halfpenny for the pig."`],
            ['Garrick', `"He came home," says Garrick, "and he sat down, and he did not speak to anybody until the THURSDAY."`],
            ['Corbet', `"He paid, though," says Corbet. He can hardly get it out. "He looked at me, and he considered it, and he PAID."`],
            ['Garrick', `Garrick would like to be angry. You can see him trying. It gets as far as his beard, and the rings begin to jingle. "It was cheaper than the cart," he says.`]
        ],
        sides: [
            {
                text: 'You should say sorry to his uncle', likes: ['Garrick', 'Corbet'], hurts: null,
                lines: [
                    ['Corbet', `"I went to his funeral," says Corbet. He wipes his eyes, and for a moment it isn't only from laughing. "I took the halfpenny with me. I put it in with him. I said, here. You may need it."`],
                    ['Garrick', `Garrick looks at him for a while. "That was YOU?" he says.`]
                ]
            },
            {
                text: 'Did he look like a pig?', likes: 'Corbet', hurts: 'Garrick',
                lines: [
                    ['Garrick', `"He looked like ME," says Garrick. There is a terrible silence.`],
                    ['Corbet', `"But with a hat," says Corbet.`]
                ]
            }
        ],
        outText: 'Drink to him',
        out: [
            ['Garrick', `You all lift your mugs. "To my uncle," says Garrick. "To pigs," says Corbet, at exactly the same moment.`]
        ],
        again: `"Halfpenny," says Corbet, every time that Garrick goes past him. He has done it nine times.`
    },
    {
        id: 'CorbetEmmerich', who: ['Corbet', 'Emmerich'], about: 'standing still',
        lines: [
            ['Emmerich', `"The weight goes on the left foot," says Sir Emmerich. "Until the quarter. Then one moves it to the right. Nobody should be able to see it happen."`],
            ['Corbet', `"I used to lean on things," says Corbet.`],
            ['Emmerich', `Sir Emmerich shuts his eyes for a moment. "What things?" he says.\n\n"The bridge," says Corbet. "It was right there."`],
            ['Emmerich', `"And if somebody had come?"\n\n"They DID come," says Corbet. "It was a bridge."`],
            ['Corbet', `Corbet moves the salt about. "What did you do with your head?" he says. "All that time. I used to count ducks."`],
            ['Emmerich', `"I was not aware that one was allowed to," says Sir Emmerich. It is quiet for a moment. "I believe that I did ducks as well," he says.`]
        ],
        sides: [
            {
                text: 'Show me', likes: ['Corbet', 'Emmerich'], hurts: null,
                lines: [
                    ['Emmerich', `They both stand up, and they show you. Sir Emmerich looks as if he had been built there. Corbet looks as if he had been left there. A man comes in out of the rain, and he hangs his hat on Corbet.`]
                ]
            },
            {
                text: 'Did anybody ever attack you?', likes: null, hurts: null,
                lines: [
                    ['Emmerich', `"No," says Sir Emmerich. "That is how you know that it was done properly."`],
                    ['Corbet', `"Somebody hit me with a fish once," says Corbet. "But I don't believe that it was political."`]
                ]
            }
        ],
        outText: 'Leave them to it',
        out: [
            ['Emmerich', `When you look again they are both asleep, sitting up, side by side. One of them has his weight on the left.`]
        ],
        again: `Corbet and Sir Emmerich are standing by the door, not leaning on it. Corbet is in pain.`
    },
    {
        id: 'EmmerichErasmus', who: ['Emmerich', 'Erasmus'], about: 'the board',
        lines: [
            ['Erasmus', `There is a board between the books, with nine pieces left on it. Erasmus is looking at it as if it owed him money. "It is your move," he says.`],
            ['Emmerich', `"I am aware of it," says Sir Emmerich.`],
            ['Erasmus', `"It was your move yesterday."\n\n"It was a different move yesterday," says Sir Emmerich.`],
            ['Emmerich', `One move each night. They have been playing for two years. Sir Emmerich puts out his hand, and the people at the next table stop talking. He touches the smallest piece on the board, and he turns it, very slightly, so that it faces the other way.`],
            ['Erasmus', { show: 'ErasmusAgitated', content: `"Is that a MOVE?" says Erasmus.\n\n"He was cold," says Sir Emmerich. "He had his face to the window."` }]
        ],
        sides: [
            {
                text: 'That was a move', likes: 'Emmerich', hurts: null,
                lines: [
                    ['Erasmus', { show: 'ErasmusSkeptical', content: `"Then it is my turn," says Erasmus. "Tomorrow." He takes off his glasses, and he cleans them, and he looks at the little man again. "That is annoying," he says. "That is actually quite good."` }]
                ]
            },
            {
                text: "That wasn't a move", likes: 'Erasmus', hurts: null,
                lines: [
                    ['Emmerich', `Sir Emmerich bows. He turns the piece back to the window. He looks at it for a while, and then he moves the candle a little closer to it.`]
                ]
            }
        ],
        outText: 'Who is winning?',
        out: [
            ['Erasmus', `"WINNING?" they both say. They look at you with the same face.`]
        ],
        again: `Nobody has touched the board tonight. One of the pieces is wearing a very small scarf.`
    },
    {
        id: 'EmmerichTam', who: ['Emmerich', 'Tam'], about: 'a strap',
        lines: [
            ['Tam', `"It is only the strap," says Tam. He has got Sir Emmerich's breastplate on the bar in front of him, on its back, like a crab. "I can do it by tomorrow."`],
            ['Emmerich', `"I have no money," says Sir Emmerich. He says it in the voice in which you would say that the castle was surrounded.`],
            ['Tam', `"I don't want money. You could tell me something," says Tam. "You were there when they hung the bell. I was in bed, with my face."`],
            ['Emmerich', `Sir Emmerich gives it some thought. "The whole square was full," he says. "The Duke was in a bad temper, because it had not been named after him. And then they pulled the rope." He stops.`],
            ['Tam', `Tam has put down the strap. "Was it all right?" he says.`],
            ['Emmerich', `"He took off his hat," says Sir Emmerich. "I stood behind that man for nineteen years, and I never saw him do it for anybody. I don't believe he knew that he had done it."`]
        ],
        sides: [
            {
                text: 'You should be proud of it, Tam', likes: ['Tam', 'Emmerich'], hurts: null,
                lines: [
                    ['Tam', `Tam picks up the strap again. It is some time before he can find the hole in it. "There is no charge," he says.`]
                ]
            },
            {
                text: 'So the Duke had a heart', likes: null, hurts: null,
                lines: [
                    ['Emmerich', `"He had a hat," says Sir Emmerich. "I would not go further than that."`]
                ]
            }
        ],
        outText: 'Let them have a minute',
        out: [
            ['Tam', `Tam mends the strap. He mends the buckle too, and a dent that has been there for years, and he does it all without looking, because he is looking at something else.`]
        ],
        again: `Sir Emmerich has brought Tam another strap. There is nothing wrong with it that anybody can see.`
    },
    {
        id: 'EmmerichHesta', who: ['Emmerich', 'Hesta'], about: 'a bucket',
        lines: [
            ['Emmerich', `"I asked for a bucket," says Sir Emmerich. "I was given this." He puts it on the table. It is the size of a cup. There is a duck painted on it.`],
            ['Hesta', `"It was what there was," says Hesta. She doesn't look at him.`],
            ['Emmerich', `"I am seventy-one years old, madam. I have carried a king's chair down four flights of stairs, with the king in it."`],
            ['Hesta', `"I know. You told me," says Hesta. "You were gray when you told me. You were holding on to the wall."`],
            ['Emmerich', `Sir Emmerich looks into the little bucket. "I made sixty trips," he says. "I counted them."\n\n"I counted them too," says Hesta.`]
        ],
        sides: [
            {
                text: 'Give him a proper one', likes: 'Emmerich', hurts: null,
                lines: [
                    ['Hesta', `Hesta looks at him for a long time. She gets up, and she comes back with a real one. She has put it down before you see that there is a hole in the bottom. "That is the best one that I have got," she says.`],
                    ['Emmerich', `Sir Emmerich picks it up as if it were a sword. He has not noticed the hole. Or he has.`]
                ]
            },
            {
                text: 'Sixty trips is a lot', likes: ['Emmerich', 'Hesta'], hurts: null,
                lines: [
                    ['Hesta', `"It put out the baker's porch," says Hesta. "That was HIS porch. You can tell them that."`],
                    ['Emmerich', `Sir Emmerich sits up so straight that the bench creaks.`]
                ]
            }
        ],
        out: [
            ['Emmerich', `He takes the small bucket home with him. He carries it on the side where people can see it.`]
        ],
        again: `Sir Emmerich has polished the little bucket. You can see the duck from here.`
    },
    {
        id: 'TamGarrick', who: ['Tam', 'Garrick'], about: 'wood and iron',
        lines: [
            ['Garrick', `"Wood," says Garrick. "Wood is ALIVE. You can't tell me that a jug is alive."`],
            ['Tam', `"Wood rots," says Tam.`],
            ['Garrick', `"Iron RUSTS!"\n\n"You can mend rust," says Tam.`],
            ['Garrick', `"There is a barrel of my grandfather's that is still going down that river," says Garrick. "People have seen it. There is a duck living in it."`],
            ['Tam', `Tam turns it over in his mind. He is a fair man. "What holds it together?" he says.`],
            ['Garrick', `Garrick begins to answer. Then he stops. He puts his hand up to the three iron rings in his beard. "That," says Garrick, "is a low thing to say to a man."`]
        ],
        sides: [
            {
                text: 'Wood', likes: 'Garrick', hurts: null,
                lines: [
                    ['Garrick', `"THANK you," says Garrick. He knocks on the bar, and on his barrel, and on his own head. "All the same stuff," he says.`],
                    ['Tam', `Tam mends the mug that got broken in the knocking.`]
                ]
            },
            {
                text: 'Iron', likes: 'Tam', hurts: null,
                lines: [
                    ['Tam', `Tam looks at his boots. He is smiling, on the side that can. "It is only the rings," he says to Garrick. "The rest of it is very good."`]
                ]
            }
        ],
        outText: 'It takes both',
        out: [
            ['Garrick', `"That is what my wife used to say," says Garrick. "She was wrong about everything else." He puts out his hand. Tam shakes it, and Garrick pretends that it didn't hurt.`]
        ],
        again: `Garrick has bet Tam that a barrel lasts longer than a jug. They will both be dead when somebody finds out, and they are very pleased with it.`
    },
    {
        id: 'TamHesta', who: ['Tam', 'Hesta'], about: 'the same bucket',
        lines: [
            ['Hesta', `"It is leaking," says Hesta. She puts a bucket down on the bar. It has a patch on it, and a patch on the patch.`],
            ['Tam', `Tam picks it up in one hand, and turns it to the light. "Hello," he says to it. He goes a bit red. "This is the seventh time," he says to her.`],
            ['Hesta', `"You could just give me a new one."\n\n"You would not like a new one," says Tam. "You would put it down somewhere, and you would not go back for it."`],
            ['Hesta', `"It is a BUCKET, Tam."\n\n"It was at Rope Street," says Tam.`],
            ['Hesta', `Hesta does not say anything. She puts her hand on the rim of it. Then she takes her hand away again, and puts it in her pocket, as if it had been caught doing something. "Seven," she says. "Make it hold until Sunday."`]
        ],
        sides: [
            {
                text: 'Let her have a new one', likes: null, hurts: null,
                lines: [
                    ['Tam', `"She can have a new one," says Tam. "I have made it. It has been behind the door since the spring. She only has to ask for it."`],
                    ['Hesta', `Hesta looks at the old bucket. "Sunday," she says.`]
                ]
            },
            {
                text: 'Mend it again', likes: ['Tam', 'Hesta'], hurts: null,
                lines: [
                    ['Tam', `Tam is already doing it. He has got the patch ready in his pocket. He must have cut it before she came in.`]
                ]
            }
        ],
        out: [
            ['Hesta', `"What do I owe you?" says Hesta.`],
            ['Tam', `"Bring it back," says Tam. "That is all. Whatever it looks like. You bring it back." He is very careful to say it to the bucket.`]
        ],
        again: `Tam has Hesta's bucket on his knee. It isn't leaking. He is only checking.`
    },
    {
        id: 'TamErasmus', who: ['Tam', 'Erasmus'], about: 'a book about clocks',
        lines: [
            ['Tam', `"It says here that the small wheel turns to the left," says Tam. He is holding the book in both hands, as if it might fly away. "It doesn't."`],
            ['Erasmus', `"It was written by a professor," says Erasmus.`],
            ['Tam', `"It turns to the right. And that is not where the hammer goes. And that isn't a clock at all. That is a mill." He turns the page with one enormous finger. "Somebody has drawn a man in it," says Tam.`],
            ['Erasmus', { show: 'ErasmusAgitated', content: `"It is two hundred years old!" says Erasmus. "It is the only one that there is!"\n\n"Then everybody has been wrong for two hundred years," says Tam sadly.` }],
            ['Erasmus', { show: 'ErasmusSkeptical', content: `Erasmus takes off his glasses. Something terrible is happening behind his eyes. He holds out a pencil. "Write it in," he says. "In the margin. SMALL."` }]
        ],
        sides: [
            {
                text: "You can't write in a book", likes: null, hurts: null,
                lines: [
                    ['Erasmus', { show: 'ErasmusAgitated', content: `"I KNOW," says Erasmus. "I know. Don't look at me." He turns his chair around, so that he can't see it being done. "Is it neat?" he says, after a while.` }]
                ]
            },
            {
                text: 'Write it big, Tam', likes: 'Tam', hurts: null,
                lines: [
                    ['Tam', `"Oh, no," says Tam, shocked. He writes one word, very small. It takes him a quarter of an hour. It says: right.`]
                ]
            }
        ],
        outText: 'Hold the candle for them',
        out: [
            ['Erasmus', { show: 'ErasmusSmile', content: `By the end of the night there is a note on every page. On the first one Erasmus has written the name of the professor, very neatly, and then, just as large: and T. Voll.` }]
        ],
        again: `Tam has got to chapter four. "No," he says to it, quite gently.`
    },
    {
        id: 'GarrickHesta', who: ['Garrick', 'Hesta'], about: 'nine buckets',
        lines: [
            ['Hesta', `"Nine of them leak," says Hesta. "They are the ones that you made."`],
            ['Garrick', `"They are BUCKETS," says Garrick. "I am a cooper. I make things with a LID."`],
            ['Hesta', `"We passed them down the line, and by the time that they got to the fire there was a spoonful in each. I had a dozen people standing in a row, throwing spoonfuls."`],
            ['Garrick', `"And what were you doing with them?"\n\n"Putting out your house," says Hesta.`],
            ['Garrick', `There is a pause. Garrick strokes his beard. "And did it go out?" he says, in quite a different voice.`],
            ['Hesta', `"Half of it," says Hesta. "The half that we got to with Tam's buckets."`]
        ],
        sides: [
            {
                text: 'Make her some new ones', likes: 'Hesta', hurts: null,
                lines: [
                    ['Garrick', `"Nine," says Garrick. "By Friday. And I will put a RING on every one of them." He looks around, to see if anybody heard him. Everybody did. He looks a little frightened.`]
                ]
            },
            {
                text: 'They are good barrels, though', likes: 'Garrick', hurts: null,
                lines: [
                    ['Hesta', `"They are," says Hesta. "If there is ever a fire inside one, I will let you know."`]
                ]
            }
        ],
        out: [
            ['Garrick', `"Which half?" says Garrick, much later. Nobody has said anything for an hour.`],
            ['Hesta', `"The kitchen half," says Hesta.\n\n"Ah," says Garrick. "That is the good half."`]
        ],
        again: `There are nine new buckets behind the bar. Garrick is standing next to them, in case somebody wants to ask.`
    }
];

/** Where you find them when they are already talking: the room, and the place in it (rooms.js). */
const WHERE = {
    PellDunstan: 'big front', PellNan: 'kitchen stool', PellTam: 'big corner', DunstanNan: 'kitchen stool',
    DunstanGarrick: 'big floor', DunstanCorbet: 'big fire', DunstanHesta: 'big fire', NanErasmus: 'gallery table',
    NanEmmerich: 'big table', CorbetGarrick: 'big front', CorbetEmmerich: 'door way', EmmerichErasmus: 'gallery table',
    EmmerichTam: 'big corner', EmmerichHesta: 'big table', TamGarrick: 'big front', TamHesta: 'big corner',
    TamErasmus: 'gallery table', GarrickHesta: 'big fire', PellIsolde: 'stairs wall', PellWren: 'big floor',
    PellMaud: 'kitchen riverdoor', DunstanOsk: 'big bar', NanOsk: 'big bar', NanMaud: 'kitchen table',
    CorbetMaud: 'back bench', CorbetOsk: 'big bar', CorbetWren: 'big floor', EmmerichWren: 'stairs landing',
    EmmerichIsolde: 'stairs wall', TamIsolde: 'stairs landing', GarrickMaud: 'stairs landing', GarrickOsk: 'big bar',
    OskIsolde: 'big bar', OskErasmus: 'gallery table', MaudWren: 'kitchen riverdoor', MaudHesta: 'big fire',
    WrenIsolde: 'stairs cupboard', WrenHesta: 'door wall', WrenErasmus: 'gallery coat', IsoldeErasmus: 'gallery table'
};

export const TALKS = [...FIRST_TALKS, ...MORE_TALKS].map((talk) => { const [room, spot] = WHERE[talk.id].split(' '); const [open, close, sound] = TALK_SCENES[talk.id]; return { ...talk, room, spot, open, close, sound }; });
