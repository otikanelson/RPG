/**
 * news.js - what people say when something has happened in town, or when you have done something.
 * Each of them says it once, the next time that you sit down with them, and it makes them want to talk longer.
 *   id, when: (g) => true once it has happened, says: { Name: words }     words can be a function: null means nothing to say
 */
export const NEWS = [
    // ---------- what came out of a conversation in here
    {
        id: 'spoon', when: (g) => g.flag('spoonBack'), says: {
            Nan: [
                `There is a spoon on the plate at the end of the table, next to the bread. It is worn thin on one side. "It was in the washing-up," says Nan. "At the bottom of a bowl. As if it had never been anywhere else."`,
                `She does not tell you whose bowl it was. She puts the cloth straight. Then she goes back to the kitchen, and she comes out again with the big bowl, and she carries it across the room to Corbet, and she stands there until he has finished.`
            ],
            Corbet: `Corbet is eating his soup with one of the cheap spoons. It scrapes. He winces every time. "Listen to that," he says. "Isn't that horrible?" He looks ten years younger.`,
            Wren: `"The good spoon's back," says Wren. "I knew who had it. I've known since I was twelve." She sweeps for a bit. "You can't just GIVE a person a thing like that," she says. "They have to find it."`
        }
    },
    // pellFeet: you had already talked about his feet. If not, the new shoes come up in that conversation instead (people/pell.js)
    {
        id: 'shoesLeft', when: (g) => g.flag('pellShoes') === 'left' && g.flag('pellFeet'), says: {
            Pell: `Pell puts one foot out from under the table, as if it had got there by itself. The shoe is new. The left one is a little bigger than the right. "Somebody left them on my step," he says. "There was no name on them. It was very careless." He can't stop looking at them.`
        }
    },
    {
        id: 'shoesRight', when: (g) => g.flag('pellShoes') === 'right' && g.flag('pellFeet'), says: {
            Pell: `Pell is wearing new shoes. He is also walking like a man on a boat. "They are very good shoes," he says. "Somebody left them on my step. I don't want to hear a word against them." He sits down, quite carefully. "There is only something the matter with my feet."`
        }
    },
    {
        id: 'shoesBoth', when: (g) => g.flag('pellShoes') === 'both' && g.flag('pellFeet'), says: {
            Pell: `"Something very odd has happened," says Pell. "There were two pairs of shoes on my step. One pair is a little too big, and one pair is a little too small." He looks down. He is wearing one of each. "They are perfect," he says, and he sounds almost afraid of it.`
        }
    },
    {
        id: 'cradle', when: (g) => g.flag('cradle'), says: {
            Isolde: `"Somebody has taken my drawer back from upstairs, and put it in my basket," says Isolde. "It has been washed. There is nobody in it any more." She looks down at Garrick over the rail, for quite some time. "I had not known that he could make a small thing," she says.`,
            Garrick: `"It ROCKS," says Garrick. He is saying it to everybody who comes past. "I knew that it rocked. I had only never seen it done with somebody in it."`,
            Nan: `"There is a cradle upstairs," says Nan. "It is the best piece of work that I have ever seen, and there is no ring on his beard for it. I asked him why. He told me that the soup was salty, and he went outside."`
        }
    },
    {
        id: 'slept', when: (g) => g.flag('hestaSlept'), says: {
            Corbet: `"Did you hear?" says Corbet. "Hesta slept. A whole night! People came in on their toes to look at it."`,
            Osk: `"She slept," says Osk. He has drawn a moon on the small slate, next to the bucket. "I kept the clock quiet," he says. There isn't a clock.`,
            Hesta: `"I hear that I snore," says Hesta. "Everybody has told me. They seem to be proud of it."`
        }
    },
    {
        id: 'supper', when: (g) => g.flag('emmerichOrder') === 'supper', says: {
            Nan: `"He ate the potato," says Nan. She has got hold of your sleeve. "Two years he has been coming in here, and he always leaves one. And he ATE it. What did you do to him?"`
        }
    },
    // ---------- what you have done in town
    {
        id: 'tobin', when: (g) => g.flag('tobin') === 'saved', says: {
            Nan: `"Ragnor's boy is home. I hear that he is standing by the fire with one hand up," says Nan. "I have put a pie aside for him. It is only a small one. He will be hungry, when he gets to the end of whatever he was saying."`,
            Osk: `Osk puts a mug in front of you. He doesn't make a mark for it. "For the boy with the scarf," he says. He goes to the slate, and he looks along the top row, and he wipes one of the small gray drawings out with his thumb. He is very careful not to touch the ones next to it.`,
            Maud: `"I heard that you brought one back," says Maud. "A warm one." She looks at her hands. "That's nice," she says. "I never get those."`,
            Dunstan: `"You carried him HOME!" shouts Dunstan. "All the WAY! In your ARMS! We are going to sing about it. I have got the first line already, and it doesn't rhyme with anything!"`,
            Emmerich: `Sir Emmerich gets up, and he salutes you. He does it properly, and he holds it. "For the boy," he says. "One does not see it often. They mostly get left."`
        }
    },
    {
        id: 'bazaar', when: (g) => g.flag('bazaarSeen'), says: {
            Isolde: `"You have been in there," says Isolde. She is trimming a wick, and she doesn't look up from it. "Are they cold?"\n\n<<"No. They're warm. All of them.">>\n\n"Good," says Isolde. She trims it again. It is much too short now.`,
            Pell: `"You have been inside," says Pell. He looks at you as if you might have brought some of it with you. "The clock. What did it say? On its face?"\n\n<<"It was in the middle of striking.">>\n\n"In the middle of WHICH?" says Pell.`,
            Corbet: `"There are more than twenty names on that slate that are stuck in the bazaar," says Corbet. "The rule is, it is never wiped while a person is away. So they [[have]] to come back, you see. They owe for beer." He looks at you, sideways. "You have been in there. Did you see a man with a red nose?" He thinks better of it. "No. They have all got one," he says.`
        }
    },
    {
        id: 'rightTen', when: (g) => ['ten', 'together'].includes(g.flag('rightTime')), says: {
            Isolde: `"They have borrowed one of my candles," says Isolde. "Both of them. They came to the shop together, and they wiped their feet." She holds one up to the light, and she looks along the lines. "I have had to paint nine more of them since," she says. "I don't know what has got into people."`,
            Nan: `"I had supper on the table when they came in for it," says Nan. "At the SAME TIME. All of them. I had forgotten that it is a thing that can happen."`,
            Corbet: `"I am down to two and a half," says Corbet. He is looking into his mug with great suspicion. "Now that everybody knows what time it is, she knows it as well."`,
            Pell: (g) => (g.flag('rightTime') === 'together'
                ? `"There were forty people in the lane this morning, and all of them were going the same way," says Pell. "I stood there and watched it." He lines up his pencil with his paper. "He asked me if I had a cold," he says. "Because I keep holding up my hands. I said, yes. I have got a very long cold."`
                : `"Ten," says Pell. "I still can't get over it. I was only ONE out." He lowers his voice. "So was he. But he was out in the wrong direction."`),
            Dunstan: (g) => (g.flag('rightTime') === 'together'
                ? `"Pell has got a COLD," says Dunstan. "He has to hold up his hands, to keep them warm. All ten of them, sometimes!" He thinks about it, and then he winks at you. It is such a big wink that three people behind you wink back. "I am not going to say anything," says Dunstan.`
                : `"It was TEN!" says Dunstan. "I was nearly right! I said eleven, and it was only just before eleven!"`)
        }
    },
    {
        id: 'rightNine', when: (g) => g.flag('rightTime') === 'nine', says: {
            Pell: `"I called it by myself last night," says Pell. "Nine o'clock. All the way down Rope Street, and all the way up again." He straightens his paper. "Nobody threw anything," he says. "I waited for a bit. In case."`,
            Osk: `There is a big bell on the shelf behind the bar, between the bottles. It has been polished. "He hasn't come for it," says Osk.`,
            Wren: `"His boots aren't on the wall," says Wren. "Dunstan's. I keep the nail free." She sweeps around you. "I heard him in his house. He was singing. He stopped when I knocked."`
        }
    },
    {
        id: 'rightEleven', when: (g) => g.flag('rightTime') === 'eleven', says: {
            Dunstan: `"ELEVEN o'clock!" says Dunstan. "I called it four times, last night, because it went so WELL!" He looks at the stool next to him. He has put his hat on it, so that nobody else can have it. "Pell is having an early night," says Dunstan. "He has had a lot of them."`,
            Nan: `"There's a plate gone cold," says Nan. "He always sat with his face to the wall, and he never left a crumb. I went around with a bowl. He talked to me through the door. He said that he was very well, thank you, and what time was it."`,
            Wren: `"I found a list in the bucket," says Wren. She takes it out of her sleeve. It has been dried, and folded again. "It's only nines," she says. "All the way down. He did them so NEATLY."`
        }
    },
    {
        id: 'trollDoor', when: (g) => g.flag('hole') === 'back' || g.flag('troll') === 'gave', says: {
            Pell: `"I have got a DOOR," says Pell. "I shut it last night. And then I opened it, and I shut it again." He folds his hands. "Dunstan stood outside, and he knocked, and I said, who is it? We did that for about an hour."`,
            Nan: `"That's my pot," says Nan. She shows it to you, on its hook. It is so big that the kitchen boy could sleep in it, and he has. "It has been LICKED," she says. "I have never seen it so clean. I've shown it to all of them. I said, that is how it's done."`,
            Hesta: `"I've got my ladder," says Hesta. "It smells of troll. People come down off it a lot quicker."`
        }
    },
    {
        id: 'trollSold', when: (g) => g.flag('hole') === 'sold', says: {
            Pell: `"I had to buy a door," says Pell. "From Ragnor. It was a great deal of money. But I have been very lucky." He holds his hands apart, to show you. "It [[fits]]," says Pell. "Exactly. Even the hole for the key."`,
            Nan: `"There is a pot in Ragnor's window," says Nan. "I looked at it for some time. I said, that is a good pot. And he went red, and he said that I could have it for half." She puts down your bowl. She puts it down quite hard. "HALF," says Nan.`
        }
    },
    {
        id: 'trollDug', when: (g) => ['gave', 'digging'].includes(g.flag('troll')), says: {
            Wren: `"You DUG with it?" says Wren. She has got hold of your sleeve. "How does it do the rows? Is it big to small, or is it by color? What does it do with things that are only HALF of something?" She wants to hear all of it, and she wants to hear it in order.`,
            Garrick: `"They tell me that you went down there with a SHOVEL," says Garrick. "To HELP it." He looks along his barrels. "I had one picked out," he says. "Full of tar. I was going to be magnificent."`,
            Corbet: `"What did it ask you?" says Corbet. "To let you in? Did it want a penny?" He is only half joking. He has begun to think of it as a colleague.`,
            Hesta: (g) => (g.flag('troll') === 'gave' ? null : `"It's still there," says Hesta. "I hear that somebody goes past at night, and throws things down to it. Boots, and things. Something to look at." She drinks. "It's me," says Hesta.`)
        }
    },
    {
        id: 'bishopTruth', when: (g) => g.flag('bishop') === 'truth', says: {
            Corbet: `"My father always said that he was in such a HURRY," says Corbet. "That was the funny part. He used to do it for us, at supper, with his hand on his hat." He isn't doing it. "He let him off the penny," says Corbet. "I'm glad about that."`,
            Garrick: `"I went down there on Sunday," says Garrick. "To have a look at my barrel. I took out the stones, and I put them back in again, properly." He clears his throat. "You can't do it badly," he says. "Not when there is a name on it."`,
            Nan: `"I said that it was the fish," says Nan. "Forty-five years I have been saying that. That he had just had his dinner." She wipes the same place on the table twice. "I take her a bowl now," she says. "She sends it back washed."`,
            Osk: `Osk has cleaned the oar. He has done all of it except for one place, quite low down on the blade. He has gone around that.`,
            Pell: `"I don't walk on the outside any more, on the way home," says Pell. "Not when we go by the river." He moves his mug. "I walk on the other side then," he says.`
        }
    },
    {
        id: 'troll', when: (g) => g.flag('trollSlain') && g.flag('troll') !== 'struck', says: {
            Hesta: `"You got it out of the square. I went and looked," says Hesta. "Nobody has fallen into that hole yet. I give it until Thursday."`,
            Wren: `"I went and looked in the hole," says Wren. "You can still see where it all was. It was in ROWS. I've never seen anybody do it that well." She sounds jealous.`,
            Garrick: `"Was it BIG?" says Garrick. "The troll? Was it bigger than me?" He waits. "You can say," he says bravely.`
        }
    },
    {
        id: 'hounds', when: (g) => g.flag('houndsSlain'), says: {
            Maud: `"They used to come down and drink," says Maud. "The dogs. At night, on the other side. We never bothered each other." She shrugs, and some water comes out. "I'll have more room now," she says.`,
            Corbet: `"I hear that the dogs are gone from Butcher's Row," says Corbet. He puts his hand over the black dog on his chest, so that it won't hear.`,
            Pell: `"There used to be howling, at about ten," says Pell. "I had started to set my supper by it. I don't mean that I want it back."`
        }
    },
    {
        id: 'slime', when: (g) => g.flag('slimeSlain'), says: {
            Maud: `"The water's clear under the market," says Maud. "I don't know what you took out of there, and I've got my own idea. I put my hand in, this morning, and it didn't sting." She hits you on the arm.`,
            Tam: `"It smells better by the drains," says Tam. "I don't know what you did down there. Thank you." He gives it some thought. "Don't tell me what you did."`
        }
    },
    {
        id: 'alley', when: (g) => g.flag('beastSlain'), says: {
            Dunstan: `"You came through the ALLEY!" shouts Dunstan. "I went through it myself once, and something walked behind me the whole way, and I SANG to it! It left before the second verse!"`,
            Garrick: `"They say that you go through that alley as if it were a street," says Garrick. "I said, of course. I know that arm."`
        }
    },
    // ---------- people talk about how you treat other people
    {
        id: 'rudeEliza', when: (g) => g.annoyed.Eliza >= 2, says: {
            Nan: `"I have heard how you spoke to that girl," says Nan. The soup is not as hot as it usually is.`
        }
    },
    {
        id: 'rudeRagnor', when: (g) => g.annoyed.Ragnor >= 2, says: {
            Garrick: `"Ragnor says that you are not to be trusted with an axe," says Garrick. "What did you DO? Tell me slowly."`
        }
    },
    {
        id: 'dying', when: (g) => g.tally.defeats >= 5, says: {
            Erasmus: { show: 'ErasmusSkeptical', content: `"You look dreadful," says Erasmus. "I am asking, not telling."` }
        }
    }
];
