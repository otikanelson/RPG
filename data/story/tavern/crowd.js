/**
 * crowd.js - everybody else: what you hear when you walk through the room, and what happens when you stand by the fire.
 * The six big moments with the whole room (GROUPS) come once each, on an evening when enough of these people are there.
 *   { id, when: only sometimes, needs: at least one of each of these, least: how many of the speakers must be here, lines: [who or null, words, more], choices }
 */
export const OVERHEARD = [
    `"He isn't dead," a woman is saying. "He is in the bazaar. It is completely different. I still do his washing."`,
    `"It was a very nice funeral," says a man on the stairs. "We had it early, while everybody could still come."`,
    `Two men are arguing about whose roof is in whose garden. They have drawn it on the table, in beer.`,
    `A child is asleep in a basket that has ONIONS written on it. Somebody has crossed it out, and written the child's name.`,
    `Somebody is teaching his neighbor to whistle. The neighbor is about eighty. "It is for the next time," she says. "I couldn't call the dog."`,
    `"You get a better view without the wall," a man is saying. He is quite serious about it. His wife is nodding.`,
    `"I had a door," a woman is telling somebody. "Now I have got two. They're only not on anything."`,
    `A tray goes past over your head, all by itself. There is a very small girl under it.`,
    `Somebody has started a song, and somebody else has started a different one, and neither of them is going to give in.`,
    `"Is that your foot?" says a voice from under the bench. It isn't. "Then whose is it?" says the voice.`,
    `One of the three buckets is full. Four people look at it, and then they look at each other. Then a hand comes out of the crowd, and it is Hesta's sort of hand, and the bucket has gone.`,
    `A man is showing people a stone. "That was in my soup," he says. "I'm not complaining. It was hot."`,
    `"You're new," says a boy to you. He looks you up and down. "What did you break?"`,
    `Two people at the end of the bar have been trying to say good night to each other for the last quarter of an hour.`,
    `The rain comes down harder, and everybody talks a little louder. Nobody has decided to do it.`,
    `Somebody puts another log on the fire, and everybody moves back a little, all at the same time.`
];

export const FIRESIDE = [
    { art: 'fire', cast: ['crowd-tired'], content: `There are three people by the fire with ash on their clothes and their boots off. They have been out with the buckets since the morning. They are looking at their toes with great interest. One of them moves up for you, without looking around to see who you are.` },
    { art: 'fire', content: `The bench is still warm from somebody. You hold out your hands. After a while the steam that you had been looking at turns out to be coming from you.` },
    { art: 'fire', cast: ['cat'], content: `The cat has got the best place. It looks at you for as long as it takes to work out how heavy you are. Then it gets up, and it turns around, and it lies down again on both of your feet.` },
    { art: 'fire', content: `"Give it a turn," says an old man. He means the wood. You give it a turn. "Not like that," he says. You turn it back. "THAT'S it," he says.` },
    { art: 'fire', cast: ['two-old-men'], content: `Two old men are fighting a battle again. They have got a wet finger each, and the table is the river. "And that's where you ran away," says one of them.\n\n"That's where I went to get HELP," says the other one. "It was you that I got."` },
    { art: 'fire', content: `Somebody's socks are hanging over the fire, and they are beginning to smell like supper. Nobody wants to be the first one to mention it.` },
    { art: 'fire', cast: ['crowd-standing'], content: `They are telling a story, and you have come in at the end of it. "And it was still IN there!" says a woman. Everybody falls about. You laugh as well. It seems to be the kind of story that works without the beginning.` },
    { art: 'fire', content: `For a while there is nothing to do, and nobody who needs anything. ((When did I last do nothing?)) You try to remember. It was a Sunday. There was toast.` },
    { art: 'fire', cast: ['kitchen-boy'], content: `The kitchen boy comes through with his ladle over his shoulder. He stops in front of you, and he salutes, and he goes on to the next one. He is inspecting the whole bench.` },
    { art: 'fire', content: `A log falls over, and a hundred sparks go up the chimney. "There goes the rent," says somebody. It must be a very old joke. Everybody says "Ah."` }
];

export const GROUPS = [
    {
        id: 'Bishop', needs: ['Dunstan'], least: 3, when: (g) => !g.flag('bishop'),       // after that: part1/missions/bishop.js
        lines: [
            [null, `The benches by the fire are full, and there is a lot of talking. Then somebody says the word "hat". That is all that it takes. People put down their mugs, and a man goes to shut the door, so that the story can't get out.`],
            [null, `They all know this story. It is about the night that the Bishop came to the bridge. They tell it together, each one with his own piece, and they squeeze up so that you can hear.`],
            ['Corbet', `Corbet gets to his feet first, and holds his broom across the room, like the bar of a toll. "So he comes to my father's bridge," says Corbet, "and he is in a HURRY. And my father says, that's a penny."`, 'laugh'],
            ['Garrick', `"And he says, do you know who I AM?" says Garrick. He does the voice. The windows shake.`, 'laugh'],
            ['Pell', `"It was a quarter past four," says Pell. "People leave that out."`],
            ['Nan', `"He had just had his dinner. It was fish," says Nan. "I am only saying."`],
            ['Dunstan', `"HAT FIRST!" shouts Dunstan. He can't wait any longer. "By the FISH steps! And my GRAN holds out an oar to him!"`, 'laugh', 'bishop'],
            [null, `Every mouth in the room opens. Even the child under the table is ready. "MADAM," says the whole room, all together, "DO YOU KNOW WHO I AM?"`],
            ['Dunstan', `Then it goes completely quiet, and everybody looks at Dunstan. He takes his time. He is so happy that it is almost hard to look at. "And she THOUGHT about it," says Dunstan. "And she took the oar BACK."`, 'laugh']
        ],
        choices: [
            { text: '(Say the last line with them)', cheer: 10, tell: `You have only heard it once before, and you get it right. Somebody hits you on the back. You belong to it now. It is a bit like being given a key.` },
            { text: 'And then what happened?', cheer: 2, tell: `They look at you as if you had walked on after the end of the pier. "That IS what happened," says somebody. "That's the end. That's the bit where everybody laughs." And everybody does.` }
        ]
    },
    {
        id: 'Pig', needs: ['Garrick'], least: 3,
        lines: [
            [null, `You hear it from across the room: a fist on wood, and then another. The people by the fire have split into two sides, and they are leaning at each other. It is an argument about pigs.`],
            ['Garrick', `It has got very serious by the fire. Garrick is standing on a bench. "I will ask it ONCE more," he says. "Can a pig have an UNCLE?"`],
            ['Corbet', `"I have met one," says Corbet. "He was retired."`],
            ['Pell', `"Every pig has got a mother," says Pell, "and a mother can have a brother. It is only arithmetic."`],
            ['Maud', `"Eels don't have them," says Maud. "They've got more sense."`],
            ['Emmerich', `"The Duke's uncle was a pig," says Sir Emmerich. It takes them all a moment. Nobody had known that he could do that.`, 'laugh'],
            ['Nan', `"He would have to be TOLD," says Nan from the kitchen door. "You're not an uncle until somebody has told you."`],
            [null, `In the end they vote on it. Everybody puts up a hand, and some people put up two. Somebody counts, and somebody else counts it again. It is exactly equal. They all turn around, and they look at you.`]
        ],
        choices: [
            { text: 'Yes. He can', cheer: 12, tell: `The roof nearly comes off. They carry you once around the room, and somebody goes out to the sty behind the house, in the rain, to tell him.` },
            { text: "No. He can't", cheer: 8, tell: `There is a terrible groan. "Then who," says Garrick, "is THAT?" He points at the door. You look. Everybody who looks has to buy him a drink. It seems to be a rule. You are the only one who looked.` }
        ]
    },
    {
        id: 'First', needs: [], least: 4,
        lines: [
            [null, `It is quiet by the fire for once. People sit close together with their boots off, looking into the flames. They are talking about the ones in the market, who are standing still until the clock goes again.`],
            [null, `Nobody knows who began it. "When they wake up," somebody is saying to the fire. "In there. When it all starts again. What are you going to do first?"`],
            ['Pell', `"Tell them what day it is," says Pell. He has got it written down. There is a question mark behind it.`],
            ['Nan', `"Soup," says Nan. "Four hundred bowls, and then the ones who want more. I have counted the spoons. We will have to take turns."`, 'soft'],
            ['Dunstan', `"SING!" says Dunstan. "Right outside! So that it's the first thing that they HEAR!"`, 'laugh'],
            ['Tam', `Tam says something into his mug. "What?" says everybody.\n\n"Listen," says Tam. "I would only listen."`, 'soft'],
            ['Osk', `"They owe me nine gold," says Osk. "I would tell them to forget it." There is a silence. He looks around, to see who said that.`],
            ['Corbet', `"I would stand on the bridge," says Corbet. "They will all want to go home. And I would let them over for nothing."\n\n"You ALWAYS let them over for nothing," says somebody.\n\n"This time I'd mean it," says Corbet.`],
            ['Isolde', `Isolde gets up, and she looks for her glove. She has got both of them on.`, 'soft'],
            ['Hesta', `"I would sleep," says Hesta.`, 'soft'],
            [null, `The fire settles. "And you?" somebody says to you.`]
        ],
        choices: [
            { text: 'I would go home', cheer: 0, tell: `Nobody says anything to that. Somebody puts a hand on your back, and leaves it there for a moment. "Well," says a voice at the end of the bench. "You'd want to eat something first."` },
            { text: 'I would come and look at your faces', cheer: 8, do: { light: 1 }, tell: `They like that. They show you what their faces will look like. Some of them have to be asked to stop.` },
            { text: 'I would ask them what they dreamed about', cheer: 3, tell: `They think about that for quite some time. "Do you suppose that they do?" says somebody. You don't know. You all look at the fire, and you hope that it is something nice.` }
        ]
    },
    {
        id: 'Weather', needs: [], least: 4,
        lines: [
            [null, `The wind has got up outside. It bangs the shutters and pushes smoke back down the chimney. A man by the fire snorts.`],
            [null, `"You call THAT a wind?" he is saying. It has turned into a competition: who has had the worst time of it. They take turns, and each story has to beat the one before. Somebody pulls you down into the last place on the bench, which means that you get a turn too.`],
            ['Garrick', `"It took my ROOF," says Garrick. "It took it three streets away, and it put it on another house. And it FITTED."`],
            ['Maud', `"I had the river in bed with me," says Maud. "The whole river. It was warmer than my sister."`],
            ['Corbet', `"I was holding on to the bridge with both arms," says Corbet, "and a cow went past. About as high as my face. She LOOKED at me."`, 'laugh'],
            ['Dunstan', `"It blew my trousers off!" says Dunstan. "And that was a CALM one!"`, 'laugh'],
            ['Nan', `"I lost a whole wall," says Nan. "I went on cooking. People could see in. I sold twice as much."`],
            ['Hesta', `"Forty buckets in a quarter of an hour," says Hesta. People nod. That is a good one.`],
            [null, `Then it is the turn of a woman at the end of the bench. You don't know her. "I went back for the lamp," she says. It isn't that kind of story, and nobody laughs. She looks around at all of them. "It was a good lamp," she says.`],
            [null, `The whole bench is quiet. Then they see her face. "It was," says somebody. They all move up, and she gets the place next to the fire. It is quiet for a while. "It DID fit, though," says a voice. "The roof." They are all very grateful to him.`],
            [null, `And then every head on the bench turns to you. It is the last turn. They want your worst one.`]
        ],
        choices: [
            { text: 'I once waited two hours for a bus in the rain', cheer: 9, tell: `"What is a bus?" says somebody.\n\n<<"It's a sort of cart. It takes you home. It didn't come.">>\n\nThey turn it over in their heads. "TWO hours?" says a man. "And it never came at ALL?" Somebody gives you his drink. They all agree that it is the worst one that they have heard tonight.` },
            { text: '(Say nothing)', cheer: 2, tell: `You drink. Somebody fills it up for you. Nobody asks. It is one of the best things about them.` }
        ]
    },
    {
        id: 'Work', needs: [], least: 4,
        lines: [
            [null, `The people round the fire have nothing left to do tonight, and they have been playing at guessing. They have got tired of guessing how heavy the cat is. Now it is you. "Stand up," says somebody. "Turn around. Show us your hands. What do you DO, at home?"`],
            ['Garrick', `"He carries things," says Garrick. "Not very BIG ones."`],
            ['Nan', `"He sits," says Nan. "Look at that back. Somebody has kept him indoors."`],
            ['Maud', `"He's a perch," says Maud.\n\n"That isn't WORK," says somebody.\n\n"Have you ever tried it?" says Maud.`],
            ['Emmerich', `"He has stood behind something," says Sir Emmerich. "A counter, possibly. He looks at a door before it opens."`],
            ['Hesta', `"He says sorry before he has done anything," says Hesta. "I would say that people shout at him."`],
            ['Pell', `"He writes labels," says Pell. Everybody looks at him. "He picks things up, and he turns them over, to look for the name," says Pell. "I noticed it the first night."\n\n((How did he do THAT?))`],
            ['Osk', (g, here) => (here('Pell') ? null : `"He waits for people who don't come," says Osk. He goes on wiping.\n\n((How did he do THAT?))`)],
            [null, `They have all had a guess. The bench waits, to hear who was right.`]
        ],
        choices: [
            { text: "I look after things that people have lost", cheer: 6, tell: `They like it very much. "And do they come and get them?" says somebody.\n\n<<"Hardly ever.">>\n\nThere is a small silence, and then five people feel in their pockets at the same time, to see if everything is still there.` },
            { text: 'You are all wrong. I am a king', cheer: 9, tell: `"The TRUE king?" says somebody, and they all go down on one knee, and somebody puts a colander on your head. You wear it for the rest of the evening. It keeps the rain off.` }
        ]
    },
    {
        id: 'Slate', needs: ['Osk'], least: 1,
        lines: [
            [null, `Osk rings a small bell that is hanging over the bar. You had not known that it worked. Everybody gets up, also the ones who can't. "It's the end of the month," somebody tells you. "He reads out the top row."`],
            ['Osk', `Osk turns around to the slate, and he puts his finger under the first of the small gray drawings. "Hobb," he says. "Two small ones, and a pie."`],
            [null, `"He'll pay," says the whole room.`],
            ['Osk', `"The one with the ladder," says Osk. "One dark. And a window."\n\n"He'll pay," says the whole room.`],
            [null, `These are the people who were in the market when the ground shook. They drank here, and they still owe for it. The room promises for them, one by one.`],
            [null, `It goes on like that, all the way along. Osk doesn't hurry, and he doesn't leave anybody out. There are more than twenty of them. After each one he waits until they have said it.`],
            ['Osk', `At the end he stands there for a moment with the cloth in his hand. "Good," says Osk. He rings the bell again, and everybody sits down, and for a while they all talk a bit too loudly.`, 'soft']
        ],
        choices: [
            { text: '(Raise your mug to the top row)', cheer: 5, tell: `You lift it up. All along the benches other people do it, too. Nobody drinks. They only hold them up there for a moment, as if somebody might want to see.` },
            { text: 'Put a pie on there for me. For Hobb', hint: '5 gold', when: (g) => g.stats.gold >= 5, cheer: 8, do: { gold: -5, light: 2, flags: { hobbPie: true } }, tell: { sound: 'coins', content: `You put the money on the bar. Osk looks at it, and he looks at you. Then he wipes out one small stroke behind the first drawing, and he does it very slowly, so that everybody can see. "He'll want to know who it was," says Osk.` } }
        ]
    }
];
