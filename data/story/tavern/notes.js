/**
 * notes.js - what the tavern adds to the journal, and which two notes belong together.
 * The ordinary notes, and how they work, are in data/journal.js.
 */
export const TAVERN_NOTES = {
    // ---------- this place
    eleven: { in: 'world', text: 'Sir Emmerich stood behind the Duke for nineteen years. The Duke went out on his balcony and told a storm to go away. It took the balcony. That was eleven years ago.' },
    twelve: { in: 'world', text: 'Nan had a pie in the oven on the night that the old Duke died. That was twelve years ago.' },
    weatherNames: { in: 'world', text: "Most people say that it is easier to blame a thing that has a name. Erasmus says that there are people who believe that the weathers were somebody's children. He didn't say whose." },
    dukeFather: { in: 'world', text: "The old Duke's father was the king, until they threw him out. They gave the son this town, so that he wouldn't make a fuss. Osk has got a coin with the father on it." },
    spite: { in: 'world', text: 'The Duke put a tax on salt, so that the king would not get any. The king was two hundred miles away, and he had his own. Beggerit ate without salt for six years.' },
    towns: { in: 'world', text: 'Corin went to four other towns. In one of them they were very kind. They gave him a coat, and they called him by a name that was not his, and they told him that he had always lived there.' },
    howOld: { in: 'world', text: "When they told the Duke that the king's children were dead, he asked how old they were. Sir Emmerich doesn't know if that means that he did it, or that he didn't." },
    // ---------- people
    bishop: { in: 'people', text: 'A Bishop came to Beggerit once, and he went into the river by the fish steps. He would not take the oar. Everybody in the tavern knows the story, and they all stop in the same place.' },
    barrel: { in: 'people', text: 'They buried the Bishop in one of Garrick\'s barrels. They buried the barrel. They never found the Bishop.' },
    wheel: { in: 'people', text: "Tam Voll says that there is nothing wrong with the clock. It is only holding its breath. There used to be four hundred and seven parts in it, and now there are four hundred and six." },
    nanBoy: { in: 'people', text: "Nan's youngest was sixteen. He took his father's helmet and went to fight for the Duke. It came down over his ears. She still lays a plate for him." },
    bridgeBoy: { in: 'people', text: 'Corbet let a boy over the bridge at night. He had a helmet that came down over his ears, and a mustache made of soot. He paid with a spoon.' },
    warning: { in: 'people', text: 'The man whose body this is went to Eliza before he went to the Keeper. He was crying. He asked her to tell the next ones not to go to him. She has never told anybody.' },
    carried: { in: 'people', text: 'Hesta has carried three of them. The Keeper finds them, and he always knows the name. Before her there was an old man who did it, and his back went.' },
    oar: { in: 'people', text: 'There is an old oar over the fireplace in the tavern. Low down on the blade there are scratches, four of them, and then four more. My fingers are much too wide for them.' },
    hatOff: { in: 'people', text: 'The Bishop took his hat off for two things: to sleep, and to swim. His housekeeper told me. She still brings him flowers.' },
    // ---------- me
    thursday: { in: 'me', text: 'He used to come to the tavern every Thursday. No onions. He paid for two suppers, and he only ever ate one.' }
};

/**
 * Two notes that belong together. The player finds them in the journal: put a finger on one, and then on another.
 *   notes     the two of them. A list means: any one of these
 *   thought   what the player writes down then
 *   who, ask, tell    somebody in the tavern who can be asked about it now. Leave them out if nobody can.
 */
export const LINKS = [
    {
        id: 'boy', notes: ['nanBoy', 'bridgeBoy'],
        thought: 'A helmet that came down over his ears. I have heard that twice now. Corbet eats his supper ten steps away from her kitchen, every night.',
        who: 'Corbet', ask: 'Does Nan know?',
        tell: `"Know WHAT?" says Corbet. He says it much too fast. Then he looks at your face, and he stops grinning, a bit at a time. "She gives me the big bowl," he says quietly. "Every night. I have never been able to work out if that means that she doesn't know. Or that she does."`
    },
    {
        id: 'chair', notes: [['duke', 'dukeFather', 'spite'], 'children'],
        thought: "If the Duke had them killed, then somebody in that house heard about it. Somebody who stood very close to him, and who was never asked.",
        who: 'Emmerich', ask: 'What did you hear, behind that chair?',
        tell: [
            `"People forget that there is anybody behind a chair," says Sir Emmerich. "So one hears everything, and one can't ask about any of it."`,
            { note: 'howOld', content: `"He was at supper when they brought him the news about the king's wife, and the children. He put down his glass," he says. "And he asked how old they were." He turns his own glass around, once. "So either he had not known, or he wanted us to hear him ask. I go over it every night. I have never got any further than the glass."` }
        ]
    },
    {
        id: 'swim', notes: ['liar', 'bishop'],
        thought: "Two people in this town have been for a long, cold swim. One of them says that he can't swim. The other one went in hat first. Dunstan's gran was there.",
        who: 'Dunstan', ask: 'Could the Bishop swim?',
        tell: (g) => (g.flag('bishop') === 'truth' ? `"Yes," says Dunstan. It is quite a small yes. "He COULD, you know."` : `"Could he SWIM?" says Dunstan. He is watching your mouth, to see if there is any more of it. "My gran said, like an otter. My grandfather said, like a stone. They were married for fifty years, and they never agreed about it." He looks into his mug. "All that came up was the hat," he says. "You would expect a man to come back for his hat."`)
    },
    {
        id: 'ninth', notes: ['swordGirl', 'ninth'],
        thought: "She sang, and she won at darts, and somebody wrote her down as a number. I don't believe that Erasmus knows.",
        who: 'Erasmus', ask: 'About the tall girl who sang',
        tell: [
            { show: 'ErasmusAgitated', content: `You put the page down in front of him. Erasmus does not say anything. He reaches into his waistcoat, and he puts four coins on the table, one after another, in a row.` },
            `"I said that she never came back for her change," he says. "I have been telling it like a story about somebody who forgets things." He looks at the coins. "The ninth. So there were eight more, before her, who came in here and ate something, and went out of that door. And I never noticed a single one of them. I was reading."`
        ]
    },
    {
        id: 'carried', notes: ['others', ['list', 'ninth']],
        thought: 'He has brought other people here. Somebody has been counting them. Hesta said that she helped to carry this one. Only this one?',
        who: 'Hesta', ask: 'How many did you carry?',
        tell: [
            `Hesta puts down whatever she was doing. She looks to see who is near. "Three," she says. "I don't know about before that. There was an old man who used to do it, and his back went."`,
            { note: 'carried', content: `"The Keeper finds them. He is out in all weathers, looking," says Hesta. "He takes the head, and I take the feet. He shuts their eyes, and he always knows the name." She pulls at a thread on her glove. "They were cold already, every one of them. If that is what you are asking." She looks at the thread. "I hope that is what you were asking," she says.` }
        ]
    },
    {   // asked in the shop: data/story/part1/shop.js
        id: 'thumb', notes: ['body', 'dead'],
        thought: "It was lent to me, Imdall says. He was dead, Hesta says. Neither of them has said who he was. But somebody in this town tied up that thumb, and did it well.",
        who: 'Eliza', ask: 'Did you tie up this thumb?'
    },
    {   // asked in front of the great hall: data/story/part1/shard-chamber.js
        id: 'bakery', notes: ['clock', 'falling'],
        thought: 'It has been a month, and it is still falling. Sylas said "for some of them". He has got a very exact way of being vague.',
        who: 'Sylas', ask: "You go to the bakery, don't you?"
    },
    {   // what the player can do with it: data/story/part1/missions/bishop.js
        id: 'hat', notes: ['oar', 'hatOff'],
        thought: "The hat went in first because he took it off. And when she pulled the oar back, it was heavy."
    },
    {
        id: 'warned', notes: ['liar', 'warning'],
        thought: "Two people have warned me about him now. One of them can't prove it. The other one is dead, and I am wearing his coat."
    },
    {
        id: 'candles', notes: ['weatherNames', 'children'],
        thought: "Somebody's children, Erasmus said. And Isolde once made four very small candles. I don't like it that I have put those two next to each other."
    },
    {
        id: 'years', notes: ['eleven', 'twelve'],
        thought: "It was the same night. One of them says eleven years, and the other one says twelve. The clock has stopped, so perhaps nobody here can count any more. That must be it."
    }
];
