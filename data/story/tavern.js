/**
 * tavern.js - The Drowned Lantern: how full it is, who is there tonight, and what they talk about.
 *
 * Every time you come in (or wake up) the room is rolled again in rollRoom(). The first visit is always
 * empty, because everybody is out carrying buckets. After that it depends on what has happened in town:
 * each piece of good news makes a full room more likely, and it is never equally full twice running.
 *
 * To add somebody: add them to PEOPLE, and their pictures to TAVERN_FOLK in systems/VisualAssets.js.
 */
const INSIDE = { at: 'DROWNED_LANTERN', music: false };
const SOUNDS = { empty: ['fire', 'creak'], few: ['fire', 'voices'], full: ['fire', 'crowd'] };

/** How many people sit in the room that you can talk to. */
const SEATS = { empty: 0, few: 2, full: 4 };

/** The chance of each kind of room, out of whatever they add up to. */
function chances(g) {
    if (!g.flag('bazaarSeen')) return { empty: 2, few: 5, full: 1 };
    const news = ['trollSlain', 'houndsSlain', 'slimeSlain', 'hoursSolved'].filter((f) => g.flag(f)).length + (g.flag('tobin') === 'saved' ? 2 : 0);
    return { empty: 2, few: 4, full: 2 + news * 2 };
}

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

/** Decide how full the room is, and who has come. Kept in the flag `room`, so it survives a save. */
export function rollRoom(g) {
    const last = g.flag('room') || { level: 'empty', who: [] };
    const odds = Object.entries(chances(g)).filter(([level]) => level !== last.level);
    let roll = Math.random() * odds.reduce((sum, [, n]) => sum + n, 0);
    const level = (odds.find(([, n]) => (roll -= n) < 0) || odds[0])[0];
    // People who were not here last time come first.
    const ids = shuffle(Object.keys(PEOPLE)).sort((a, b) => last.who.includes(a) - last.who.includes(b));
    return { flags: { room: { level, who: ids.slice(0, SEATS[level]) } } };
}

const room = (g) => g.flag('room') || { level: 'empty', who: [] };

const PEOPLE = {
    Nan: {
        name: 'Nan', about: 'the cook',
        sight: 'The cook has come out of the kitchen to see whether people are finishing. She stands behind them with her hands folded until they do.',
        talks: [
            ['"Sit up," says Nan. "You are eating like somebody who thinks that it will be taken away." She watches you eat three spoonfuls. "Nobody takes it away in here. I did once. He had said that it needed salt."'],
            ['"My mother cooked through the last bad weather, and her mother cooked through the one before," says Nan. "The roof goes, and people stand about in the road, and what they say is, what is there to eat? It is always the same. Nobody has ever once asked me what it meant."',
                '"Onions," she says, when you ask her what is in it. She seems to think that this is a full answer.']
        ],
        again: '"Is that bowl empty?" says Nan. It is not. She waits.'
    },
    Pell: {
        name: 'Pell', about: 'an hour caller',
        sight: 'A man in a yellow hood is explaining something to the person next to him, with one hand held up, as if he were swearing it in court.',
        talks: [
            ['"I call the hours," says Pell. "You walk about at night, and you shout what time it is. It is a good job. You need a bell, and strong shoes, and it helps if you don\'t mind being hated."',
                '"Only, the big clock has stopped. So for a month I have been guessing." He looks over his shoulder. "Dunstan guesses as well. He is always wrong. I have stopped telling him, because it upsets him."'],
            ['"You never sweep your own step," says Pell. "On Sweeping Day, I mean. You do your neighbor\'s, and somebody does yours. I did Dunstan\'s for nineteen years. Then I found out that he had been paying a boy to do mine."']
        ],
        again: '"It is about nine," says Pell. He thinks about it. "It feels like nine."'
    },
    Dunstan: {
        name: 'Dunstan', about: 'an hour caller',
        sight: 'A big bald man is dancing by himself with a mug in each hand. More of it is going on the floor than in his mouth, and he does not seem to have noticed that his shirt is open.',
        talks: [
            ['"It is ELEVEN!" shouts Dunstan, and he kisses you on the forehead. "Did Pell say nine? Poor Pell. He has no ear for it. You have to feel an hour in your [[stomach]]."'],
            ['"Did you ever hear about the Bishop?" says Dunstan. "He came here once. Only once! He went in the river, by the fish steps. Hat first. My gran held out an oar to him, and he said, madam, do you know who I am? And she thought about it. And she took the oar back."',
                'He laughs until he has to hold on to the table. Four people at the next table say the last line along with him. They have heard it before. They would be sorry not to hear it again.']
        ],
        again: '"ELEVEN!" says Dunstan happily.'
    },
    Corbet: {
        name: 'Corbet', about: 'who guarded the bridge',
        sight: 'There is a man by the fire in an old mail hood, with a black dog sewn on his chest. He grins at you as if the two of you had done something terrible together, and got away with it.',
        talks: [
            ['"Bridge guard," says Corbet, and he taps the dog on his chest. "Twenty-two years. One penny for a cart, a halfpenny for a pig. People used to put hats on the pigs, and tell me that it was their uncle." He drinks. "I let them through. If you have gone to the trouble of a hat."'],
            ['"You see that slate? That is what everybody owes," says Corbet. "The rule is, it is never wiped while a person is away. There are nineteen names on there that are stuck in that bazaar. So they [[have]] to come back, you see. They owe for beer."']
        ],
        again: 'Corbet lifts his mug. "To pigs," he says.'
    },
    Emmerich: {
        name: 'Sir Emmerich', about: 'the king\'s man',
        sight: 'In the corner there is an old soldier in a red cloak, with his head on his fist. There is one bottle in front of him, and one glass, and an empty stool on each side.',
        talks: [
            ['"I stood behind the king\'s chair," says Sir Emmerich. He says it to the glass. "Halvard. You will have heard what they call him. Eleven years ago, he went out on his balcony, in front of everybody, and he ordered a storm to go away."',
                '"And it did," he says. "It took the balcony with it." He turns the glass around, once. "They looked for somebody else, for a while. Everyone thought that someone was seeing to it. And then it was spring."'],
            ['"I still go to work," says Sir Emmerich. "I put this on in the morning. There isn\'t a chair any more, so I stand in the yard." He almost smiles. "The hens have got used to me."']
        ],
        again: 'Sir Emmerich nods to you, very correctly, as if you were on parade.'
    },
    Tam: {
        name: 'Tam Voll', about: 'the bell founder',
        sight: 'A very large man is standing at the end of the bar. One side of his face is an old burn. He has a small iron wheel on a string around his neck, and he is mending the handle of a jug, with fingers as thick as candles.',
        talks: [
            ['"It was the bell," says Tam. He has seen you not looking. "I was nineteen. The mold cracked, and I stood in the wrong place. People don\'t like to ask, so I say it first. It saves time."',
                '"It was a good bell, though," he says. "You can hear it from the hills. You could, I mean."'],
            ['"There are four hundred and six parts in that clock," says Tam. "I have had every one of them in my hand. There is nothing wrong with it. I went and stood as close as they let me, and I listened, and it is not broken. It is only [[holding its breath]]."']
        ],
        again: 'Tam holds the jug up to the light, and turns it around, and goes on working.'
    },
    Garrick: {
        name: 'Garrick', about: 'the cooper',
        sight: 'A man with an enormous beard is leaning back against the bar with a mug in the air. There are three iron rings in his beard, and they are all exactly level.',
        talks: [
            ['"Barrels," says Garrick. "Everybody laughs, and then I ask them what they keep things in." He knocks on the one that you are sitting on. "That is mine. That one is mine. The Bishop was buried in one of mine. Well. They buried the barrel. They never did find the Bishop."'],
            ['"Do you want to see something?" Garrick puts his elbow on the bar, and opens his hand. You put yours in it. You are looking at the ceiling before you have understood that it has started. "You lasted longer than the baker," he says kindly, and he helps you up.']
        ],
        again: '"Best of three?" says Garrick, and he moves the mugs out of the way.'
    }
};

/** What the room looks like when you come in. */
const ROOM = {
    empty: [
        { art: 'TAVERN_BAR', content: 'There is nobody here tonight. The chairs are up on the tables, and there is only the fire, and Erasmus by the window with his books, and the sign creaking outside.' },
        { art: 'TAVERN_FIRE', content: 'The fire has been banked up and left. Somebody\'s supper is still on one of the tables, with a plate over it to keep it warm. They must have been called out again.' }
    ],
    few: [
        { art: 'TAVERN_COUNTER', content: 'There are a few people in tonight. They have left a stool empty between each of them, the way that people do when they are tired and don\'t want to be asked about it. Two or three of them nod.' },
        { art: 'TAVERN_FIRE', content: 'There is a handful of people around the fire, with their boots off. Somebody moves up on the bench to make room for you, without looking around to see who you are.' }
    ],
    full: [
        { art: 'TAVERN_OUTSIDE', content: 'You can hear it from the bottom of the lane. The rain is coming down, and every window is lit, and somebody is singing on the stairs, and somebody else is trying to stop him.' },
        { art: 'TAVERN_CROWD', content: 'Tonight every bench is full, right up to the back wall, and there are people sitting on the barrels and on the stairs. It smells of wet wool and onions.' },
        { art: 'TAVERN_CROWD', content: 'You have to push the door against somebody\'s back. It looks as if half the town is sleeping here now. There are blankets hung over the rail upstairs, and children asleep under the tables, and everybody is talking at the same time.' }
    ]
};

/** And when you wake up in it. */
const WOKEN = {
    empty: { art: 'TAVERN_FIRE', content: 'When you open your eyes the room is empty. Somebody has put a blanket over you, and more wood on the fire, and gone out again without waking you.' },
    few: { art: 'TAVERN_FIRE', content: 'When you open your eyes there are other people around the fire. They are keeping their voices down. One of them sees that you are awake, and they all start to talk normally.' },
    full: { art: 'TAVERN_CROWD', content: 'It is the noise that wakes you. The whole room has filled up while you were asleep, and there are six people on your bench, and one of them has been using you as something to lean on.' }
};

const count = (g, id) => g.flag(`talked${id}`) || 0;
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

export const TAVERN_SCENES = {
    /** Coming in from the street. */
    TavernEnter: {
        ...INSIDE, ambience: ['fire'],
        do: rollRoom,
        texts: (g) => {
            const { level, who } = room(g);
            return [{ ...pickOne(ROOM[level]), ambience: SOUNDS[level] },
                ...who.slice(0, level === 'full' ? 2 : 1).map((id) => ({ art: `TAVERN_${id.toUpperCase()}`, content: PEOPLE[id].sight }))];
        },
        next: 'TavernHub'
    },
    TavernWake: {
        ...INSIDE, ambience: ['fire'],
        do: rollRoom,
        texts: (g) => [{ ...WOKEN[room(g).level], ambience: SOUNDS[room(g).level] }],
        next: 'TavernHub'
    },
    TavernPeople: {
        ...INSIDE,
        texts: (g) => [{ art: room(g).level === 'full' ? 'TAVERN_CROWD' : 'TAVERN_COUNTER', ambience: SOUNDS[room(g).level], content: room(g).level === 'full' ? 'You go around the room with your bowl held up in front of you. People move their elbows for you.' : 'You take your bowl over to where the others are.' }],
        choices: (g) => [
            ...room(g).who.map((id) => ({ text: `Sit with ${PEOPLE[id].name}`, hint: PEOPLE[id].about, next: `Tavern${id}` })),
            { text: 'Go back to the fire', next: 'TavernHub' }
        ]
    },
    ...Object.fromEntries(Object.entries(PEOPLE).map(([id, p]) => [`Tavern${id}`, {
        ...INSIDE, art: `TAVERN_${id.toUpperCase()}`,
        do: (g) => ({ flags: { [`talked${id}`]: count(g, id) + 1 }, ...(count(g, id) < p.talks.length ? { xp: 5 } : {}) }),
        // The scene's `do` has already counted this talk.
        texts: (g) => (p.talks[count(g, id) - 1] || [p.again]).map((content) => ({ voice: p.name, content })),
        next: 'TavernPeople'
    }]))
};
export const TAVERN_LEVEL = (g) => room(g).level;
