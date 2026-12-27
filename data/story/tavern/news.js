/**
 * news.js - what people say when something has happened in town, or when you have done something.
 * Each of them says it once, the next time that you sit down with them, and it makes them want to talk longer.
 *   id, when: (g) => true once it has happened, says: { Name: words }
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
            Corbet: `"There are nineteen names on that slate that are stuck in the bazaar," says Corbet. "The rule is, it is never wiped while a person is away. So they [[have]] to come back, you see. They owe for beer." He looks at you, sideways. "You have been in there. Did you see a man with a red nose?" He thinks better of it. "No. They have all got one," he says.`
        }
    },
    {
        id: 'troll', when: (g) => g.flag('trollSlain'), says: {
            Hesta: `"You got it out of the square. I went and looked," says Hesta. "Nobody has fallen into that hole yet. I give it until Thursday."`,
            Wren: `"I went and looked in the hole," says Wren. "It's all in ROWS. I've never seen anybody do it that well." She sounds jealous.`,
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
