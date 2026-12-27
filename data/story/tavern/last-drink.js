/**
 * last-drink.js - one last drink, after the Warden and before the East Gate. The bazaar is awake, and everybody is here.
 * You can walk through the whole house once more. Everybody that you have got to know says goodbye in his own way,
 * and what they say depends on what the two of you have been through. It ends when you go up to the bar.
 *
 * Isolde is not here. Nobody says why.
 */
import { tonight } from '../../../systems/House.js';
import { know } from '../../../systems/Talking.js';
import { PEOPLE } from './people/index.js';

const step = (g, id) => g.folk[id]?.step || 0;
const met = (g, id) => Boolean(g.folk[id]?.met);
/** How many of them you really know. */
const friends = (g) => Object.keys(PEOPLE).filter((id) => step(g, id) >= 1).length;

const bye = (id, room, spot, act) => ({ id: `bye${id}`, who: PEOPLE[id] ? [id] : [], room, spot, parts: ['goodbye'], leave: 'Let go', doing: 'Waiting for you', ...act, nights: act.nights.map((n) => ({ ...n, choices: n.choices.map((c) => ({ free: true, cheer: 0, ...c })) })) });

export const GOODBYES = [
    bye('Wren', 'door', 'wall', {
        when: (g) => met(g, 'Wren'), doing: 'Holding your boots', cast: ['wren-boots'],
        nights: [{
            look: (g) => [
                `Wren has got your boots in her hands. They are both yours. She has found the other one. "It was on a goat," she says. She has polished them.`,
                ...(g.flag('wrenButton') === 'shelf' ? [`She looks at your feet, and she looks at your coat, at the place where there is only a thread. Then she takes your hand, and she puts the button into it. "You didn't ask for it," says Wren. She sounds cross. "I waited, and I waited."`] : []),
                ...(g.flag('shoe') === 'shelf' ? [`There is an empty place at the front of her shelf, a very small one, with a line of chalk around it. "Somebody ASKED me for something," says Wren. "She had her coat done up all wrong. She didn't even say what it was for." She looks at the place as if it were a prize.`] : [])
            ],
            choices: [
                { text: 'Keep my number for me', tell: `"Seventeen," says Wren. She has already drawn a line of chalk around the nail. "They can put their boots on the FLOOR," she says.` },
                { text: 'What is the last letter?', when: (g) => step(g, 'Wren') >= 2, tell: `"There's still some to go," says Wren. "Don't tell me. I want to see if it's good."` }
            ],
            again: `Wren is putting a bit of straw into your boots. She is telling them something.`
        }]
    }),
    bye('Dunstan', 'big', 'floor', {
        when: (g) => met(g, 'Dunstan'), doing: 'Not shouting', cast: ['dunstan-straight'], seen: ['dunstan-bell'],
        nights: [{
            look: (g) => [
                `Dunstan doesn't shout. He comes over, and he picks you up, right off the floor, and he holds on to you for a moment. Then he puts you down again, slowly, the way that you put down something that belongs to you. "Not new any more," says Dunstan.`,
                ...(g.flag('rightTime') === 'nine' ? [`He has got his bell with him. "HE came and got me," says Dunstan. "He stood outside my window, and he called TWELVE. In the middle of the morning! I had to go out and TELL him."`] : [])
            ],
            choices: [
                { text: 'One more dance', cast: ['dunstan-dance'], tell: `"With HER," says Dunstan. He gets the chair, and he puts one of her arms on your shoulder. You go around twice, very carefully. Somebody moves the lamp. When you bring her back he says that she will be impossible for days.` },
                { text: '(Tap him on the arm, and wave)', when: (g) => g.flag('noticedDunstan'), tell: `You don't say it out loud. You make sure that he is looking, and you wave, quite small. Dunstan looks at your hand. He puts up his own, and he waves back in exactly the same way. It is the quietest thing that has ever happened in this room.` }
            ],
            again: `Dunstan is dancing with the whole table.`
        }]
    }),
    bye('Pell', 'big', 'table', {
        when: (g) => met(g, 'Pell'), doing: 'He has written something down', cast: ['pell-paper'],
        nights: [{
            look: (g) => [
                ...(g.flag('rightTime') === 'eleven' ? [`Pell is sitting next to an open door, with his face to the wall. Dunstan has carried him the last bit of the way, so that he couldn't turn around. "I was not going to stay," says Pell. He has put his mug exactly in the middle.`] : []),
                `Pell has got a very small piece of paper for you, and he has folded it twice. "It is the time," he says. "A right one. I went and stood under it, and I waited until it struck, and then I wrote it down." He gives it to you with both hands. "It will be wrong by now, of course. But it was right."`,
                ...(g.flag('pellFirst') ? [`"You said that I would be the first to know," says Pell. He has gone a little pink. "I was. We both were. We were standing next to each other, and neither of us has said which of us was nearer." He looks across at Dunstan. "I don't believe that I will bring it up," he says.`] : [])
            ],
            choices: [
                { text: 'Who was nearer?', when: (g) => !g.flag('pellFirst'), tell: `Pell looks over his shoulder. Dunstan is a long way away. "It was exactly the same distance," whispers Pell. "It is the worst thing that could have happened."` },
                { text: 'Those are good shoes', when: (g) => g.flag('pellShoes'), tell: `He looks down at them. "They have got a bit of road in them already," says Pell. "I would lend them to you. But one of them wouldn't fit." He thinks about it. "Neither would the other one."` },
                { text: '(Put it in your inside pocket)', tell: `You put it away, on the left, and you do up the button. Pell nods. He moves your collar a little to the left, and then he moves it back.` }
            ],
            again: `Pell is telling the man next to him what time it is. The man had not asked. He says thank you.`
        }]
    }),
    bye('Corbet', 'big', 'kitchendoor', {
        when: (g) => met(g, 'Corbet'), doing: 'In his good mail', cast: ['corbet-straight'], seen: ['corbet-broom'],
        nights: [{
            look: (g) => [
                `There is no broom across the kitchen door. Corbet has got his mail on, and he has polished it, and the black dog on his chest has been brushed. "I am going back tomorrow," he says. "To the bridge. They will all be wanting to go home. Somebody has to stand there and not stop them."`,
                ...(g.flag('spoonBack') ? [`There is a bowl on the step beside him. It is the big one. The spoon in it is a cheap one, and it has scraped a line all the way around the bottom. He sees you looking. "I can hear myself eat," says Corbet. "It's WONDERFUL."`] : [])
            ],
            choices: [
                { text: 'What do I owe the bridge?', tell: `Corbet looks at you for a while. He is not grinning, and then he is. "It isn't a toll road, that way," he says. "Not on the way OUT." He lifts a broom that isn't there, and he holds it up until you have gone past.` },
                { text: '(Pay him a penny)', when: (g) => g.stats.gold > 0, do: { gold: -1 }, tell: { sound: 'coins', content: `He takes it, and he bites it, and he puts it away behind the dog. "That's for coming BACK," says Corbet. "You've paid now. You have to."` } }
            ],
            again: `Corbet is showing people how he is going to stand.`
        }]
    }),
    bye('Garrick', 'big', 'front', {
        when: (g) => met(g, 'Garrick'), doing: 'With his elbow on the bar', cast: ['garrick-arm'],
        nights: [{
            look: `Garrick has put his elbow on the bar, and he has opened his hand. He doesn't say anything. For Garrick that is a speech.`,
            choices: [
                { text: '(Put your hand in his)', tell: [`You put your hand in his. You wait for the ceiling. It doesn't come. It goes on for a very long time, and all the faces are there again, in a ring, and nobody is being kind about it. And then the back of his hand is on the wood.`, { cast: ['garrick-laughing'], content: `"HA!" shouts Garrick. "Did you SEE that? He BEAT me! This one! With THAT arm!" He is telling the whole room. He is telling people in the street. He has never been so proud of anything. ((He let me.))`, do: { achievement: { id: 'garrick', name: 'With that arm', text: 'Beat Garrick at arm wrestling. More or less.' } } }] },
                { text: 'How is the cradle?', when: (g) => g.flag('cradle'), tell: `"It is WET," whispers Garrick. He looks as if he might burst. "She has been SICK in it. Twice." He puts his hand up to his beard. There is a new ring, a fourth one. It is a bit crooked, and he has left it like that.` }
            ],
            again: `"BEST of three?" says Garrick.`
        }]
    }),
    bye('Tam', 'big', 'corner', {
        when: (g) => met(g, 'Tam'), doing: 'At the open window', cast: ['tam-straight'], seen: ['tam-shelf'],
        nights: [{
            look: (g) => [
                { ambience: ['fire', 'voices', 'clock'], content: `Tam isn't mending anything. He is standing at the window. His coat is gone from it, and it is wide open, and his head is on one side. Far away over the roofs something breathes in, and then it strikes. Tam shuts his eyes.` },
                ...(step(g, 'Tam') >= 4 ? [`He opens his hand. The little iron wheel is in it, on its string. "It's going," says Tam. "And I have still got this." He looks at the tower, and he looks at the wheel, and he is quite a slow man, and it takes a while. "So it wasn't me," says Tam.`] : [])
            ],
            choices: [
                { text: '(Listen with him)', tell: `You count them. He is counting them, too. When it is over it goes on for a bit in the air, and in the wood of the window, and in your teeth. "That was a good bell," says Tam. "It still is, I mean."` },
                { text: 'What will you do with the wheel?', when: (g) => step(g, 'Tam') >= 4, tell: `"I'll put it back," says Tam. "It must do SOMETHING." He puts it around his neck again. "On Sunday," he says. "There's no hurry." He stands up quite straight, and he hits his head on the lamp, and he says good evening to it.` }
            ],
            again: `Tam is still at the window. People have stopped putting things on him.`
        }]
    }),
    bye('Hesta', 'big', 'fire', {
        when: (g) => met(g, 'Hesta'), doing: 'On her way out', cast: ['hesta-kind'], seen: ['hesta-lantern'],
        nights: [{
            look: `Hesta has got a mug in each hand, and she gives one of them to you. "I am no good at this," she says. She drinks hers, all of it, and she wipes her mouth with her wrist. "I've got to go and look at the gate. Somebody has to see if it's still down." She takes her bucket.`,
            choices: [
                { text: 'Will you sit down now?', tell: `"I'm going to," says Hesta. "I've written it down for tomorrow." She shows you the list. It says: sit down. It is right at the top. Somebody else has written it there, in very neat letters, and drawn a line under it with a ruler.` },
                { text: '(Carry the bucket as far as the door)', tell: `You take one side of it, and she takes the other side. There is nothing in it. It is a very good bucket. "What makes them good," says Hesta, "is somebody on the other end." At the door she lets go of it first.` }
            ],
            again: `Hesta has got as far as the door. She has come back to check the fire.`
        }]
    }),
    bye('Nan', 'kitchen', 'table', {
        when: (g) => met(g, 'Nan'), doing: 'Packing something', cast: ['nan-potato'],
        nights: [{
            look: (g) => [
                `Nan has packed something for you. It is about as big as a child, and it is tied up with string. "That is for today," says Nan. There is another one behind it. "And that's for if you're still hungry." She pulls the knot tight. "No onions," she says.`,
                ...(g.flag('nanPlate') ? [{ art: 'laid-plate', cast: [], content: `There are two plates at the end of the long table tonight, next to each other, with a cloth over each of them. Nan sees that you have seen it. "It is only plates," she says.` }] : [])
            ],
            choices: [
                { text: 'Thank you, Nan', do: { heal: 'full', items: [['minor_health', 2]] }, tell: `"EAT it," says Nan. "Don't thank it." She puts two small bottles in the top, between the pies. "That girl brought those," she says. Then she does up your collar, and she does it up too tight, and she goes to see to something in the oven that isn't there.` },
                { text: '(Finish the potato on the table)', tell: `It is half peeled, and the knife is still in it. You do the other half. You go around it the right way. Nan watches the peel come off, all in one piece, right down to the floor. She doesn't say anything. She puts it in the pot by itself.` }
            ],
            again: `Nan is feeding four people who came out of the market this morning. They have not eaten for a month, and they say that they had lunch.`
        }]
    }),
    bye('Maud', 'kitchen', 'riverdoor', {
        when: (g) => met(g, 'Maud'), doing: 'At the river door', cast: ['maud-eel'],
        nights: [{
            look: `Maud is standing at the low door with an eel over her arm. It is a big one, and it isn't green. It is silver, all the way down, like something that has been poured. "He's going tonight," says Maud. "I thought that you might want to open the door for him."`,
            choices: [
                { text: '(Open the door)', cast: [], art: 'river-door', tell: { ambience: ['rain', 'drip'], content: `She puts him down on the top step. He doesn't hurry. He goes down one step, and then the next one, as if he were counting them, and at the last one there isn't any splash. You both stand there. "He never looks back," says Maud. "I always wait, though."` } },
                { text: 'Do you want your weight back?', when: (g) => g.flag('maudWeight'), tell: `"Did you beat me with it?" says Maud. She looks at your face. "Then no." She hits you on the arm. "Bring it back when it's come up empty," says Maud. "That's when you come home."` }
            ],
            again: `The door is open. Maud has put her lantern out, and she is listening.`
        }]
    }),
    bye('Emmerich', 'yard', 'wall', {
        when: (g) => met(g, 'Emmerich'), doing: 'On parade', cast: ['emmerich-straight', 'hens'], seen: ['emmerich-rain', 'hens'],
        nights: [{
            look: `It has stopped raining. The hens are standing in the yard, in two rows, and there is a way between them that is exactly as wide as you are. The brown one is at the front. "Company," says Sir Emmerich. Nine hens look straight ahead.`,
            choices: [
                { text: '(Walk through between them)', tell: `You walk through. You find that you are doing it with your back very straight. At the end of it Sir Emmerich salutes, and he holds it. It takes you a moment to understand that it isn't for the hens.` },
                { text: 'Any orders, Sir Emmerich?', when: (g) => g.flag('emmerichOrder'), tell: `He thinks about it. He does up his top button. "Come inside, sir," says Sir Emmerich, "when it is cold. Your soup will be on the table. And it is only weather." He has had it ready for a long time. He says it very well.` }
            ],
            again: `The brown one has turned around, to see if you are still there.`
        }]
    }),
    bye('Erasmus', 'gallery', 'table', {
        when: (g) => met(g, 'Erasmus') || g.flag('erasmus'), doing: 'At his table', cast: ['erasmus-book'],
        nights: [{
            look: (g) => (step(g, 'Erasmus') >= 4
                ? [`The book that he never opens is lying in front of Erasmus, and it is open. "I have read a page," he says. "Only the one. Three hundred and thirteen." He puts a strip of paper in it, and he shuts it again, very gently. "It's raining in it," says Erasmus.`]
                : [`Erasmus holds up one finger until he has got to the end of the page. Then he does something that you have not seen before. He takes the book that he was reading, and he holds it out to you. "It isn't very good," he says. "It is about somebody who goes on a long journey. I should like to have it back."`]),
            choices: [
                { text: 'Eighteen to go', when: (g) => step(g, 'Erasmus') >= 4, tell: { show: 'ErasmusSmile', content: `"One a year, I had thought," says Erasmus. "That should see me out." He looks at the other chair. There are no books on it. "I did the voices," he says. "I am a much better butler than she was."` } },
                { text: "I'll bring it back", when: (g) => step(g, 'Erasmus') < 4, tell: { show: 'ErasmusSkeptical', content: `"You will fold the corners," says Erasmus. He looks at the book, and he looks at you. "Fold them, then," he says. It is the kindest thing that he has ever said to anybody.` } },
                { text: 'You said that he was a liar', when: (g) => g.flag('erasmus'), tell: { show: 'ErasmusWarning', content: `"I said that he can't swim," says Erasmus. He turns the candle, so that it burns evenly. "You have got a journal. Go and look at things. And if I am wrong, then come back, and tell me so to my face. I would like that very much."` } }
            ],
            again: `Erasmus has got his place again. He turns the page with one hand, and he lifts the other one, without looking up.`
        }]
    }),
    // ---------------------------------------------------------------- those who are not in the list of regulars
    bye('IsoldesBasket', 'stairs', 'wall', {
        when: (g) => met(g, 'Isolde'), name: "Isolde's basket", doing: 'On the step', cast: [], leave: 'Leave it there',
        nights: [{
            look: `Isolde isn't here. Her basket is on the step, where she must have put it down in the middle of the stairs. There are thirty candles in it, and they are lying all over the place. "She has gone home," says somebody on the step above you. "She RAN. I didn't know that she could."`,
            choices: [{ text: '(Put the candles straight)', tell: `You put them in order, from the longest to the shortest. It takes a while. Through the little window on the landing you can see down to the wall, and there is the window with the candle in it. It is out. There is a lamp on instead, and there are people moving about.` }],
            again: `The basket is where it was. Nobody has leaned on anything.`
        }]
    }),
    bye('Baker', 'big', 'stairfoot', {
        name: 'The baker', doing: 'He is standing up straight', cast: ['baker-stair'], leave: 'Leave them to it',
        nights: [{
            look: `The baker is sober. It takes you a moment to know him. He has got flour on his hands, and he is standing very straight, and next to him there is a small woman with a bag of salt on her arm. "I only went out for SALT," she is telling everybody. "I was gone for five MINUTES."`,
            choices: [
                { text: '(Say good evening to them)', tell: `"Good evening," says the baker. He says it to you, and not to the rail. He has got hold of the end of her sleeve, with two fingers, where he believes that she can't feel it. "He's being very odd," says his wife. "He keeps ASKING me things."` },
                { text: 'Nice hat', tell: `He takes it off, and he looks at it. "I've been looking for this," says the baker.` }
            ],
            again: `She has put down the bag of salt, so that she can hold his hand properly. He is telling her about his day. All of them.`
        }]
    }),
    bye('Family', 'back', 'bench', {
        when: (g) => g.flag('tobin') === 'saved' && !g.flag('tobinDead'), name: 'Ragnor, Eliza and Tobin', doing: 'All three of them', cast: ['ragnor-prices', 'eliza-laughing'], seen: ['ragnor-prices', 'eliza-door'], leave: 'Leave them to it',
        nights: [{
            look: `There are three of them tonight. Nobody had to stay at home. Tobin is telling the story, with one hand up, and he has got to the part where he looks up. The whole back room is holding its breath, although he is sitting right there. "And THEN," says Tobin.`,
            choices: [
                { text: '(Sit down with them)', cast: ['eliza-laughing'], tell: `Eliza moves over, and she puts her head on your shoulder for about as long as it takes to notice, and then she takes it away again. "He tells it differently every time," she says. "You get taller."` },
                { text: 'What do I owe you, Ragnor?', cast: ['ragnor-bottle'], tell: `Ragnor takes out the ledger. He has brought it with him. He finds the page, and he looks at it, and he tears it out, and he eats it. "Nothing," says Ragnor with his mouth full. He looks as if it had been very expensive.` }
            ],
            again: `Tobin is telling it again. It has turned into two bakeries.`
        }]
    }),
    bye('Corin', 'stairs', 'landing', {
        when: (g) => ['asleep', 'awake'].includes(g.flag('corin')), name: 'Corin', doing: 'With his cloak on', cast: ['corin-clean'], seen: ['corin-door'], leave: 'Good luck',
        nights: [{
            look: `Corin has got his cloak on. It has been mended in two places, by two different people, and each of them was sure that his way was better. There is a pack on the step beside him, and a coil of rope, and nine buckets. "They are coming with me," says Corin. There are six people behind him, doing up their coats. He seems to be having some trouble with it. "I didn't even ASK them," he says.`,
            choices: [
                { text: 'Tell them what we did here', tell: `"I will tell them who got up first," says Corin. He holds out his hand. It is warm, and there is a lot of strength in it now. "If you ever come through," he says. "It's only a town. But you would be let in."` },
                { text: 'Turn left at the tree', when: (g) => know(g, 'Corin').met, tell: `He laughs. You had not heard it before. "And the chimney's crooked," says Corin.` }
            ],
            again: `Corin is counting them. He gets six each time, and he does it again.`
        }]
    }),
    bye('Hobb', 'back', 'round', {
        name: 'A man in a new hat', doing: 'Looking for somebody', cast: ['crowd-standing'], leave: 'Leave him to it',
        nights: [{
            look: (g) => (g.flag('hobbPie')
                ? `A man with a red nose and a very new hat comes up to you. He has got half a pie in his hand. "Are you the one with the boots?" he says. He looks at your feet, to be sure. "Osk says that somebody paid for this. While I was standing there." He turns the pie around in his fingers. "I'm Hobb," says Hobb.`
                : `The back room is full of people whom you have never seen, and you know all of them. That one had his arm up. That one had just dropped an egg. A man with a red nose and a very new hat is looking at you as if there were a word on the tip of his tongue. "Did you walk past me?" he says. "This morning?"`),
            choices: [
                { text: 'You were standing very still', tell: `"Was I?" says the man. He thinks about it. "I was trying to remember if I had left the door open," he says. He takes off the new hat, and he scratches his head. "I HAD," he says.` },
                { text: 'What was it like in there?', tell: `"In where?" says the man in the new hat. "I was only buying a hat."` }
            ],
            again: `Somebody is telling him what month it is. He is laughing. Then he looks around at all of the faces, and he stops.`
        }]
    })
];

export const LAST_DRINK = {
    /** Between Imdall and the East Gate (part1/ending.js). Somebody who has never been here goes straight to the gate. */
    LastDrink: {
        at: 'DROWNED_LANTERN', music: false, ambience: ['voices', 'fire'], art: 'outside', place: { name: 'The Drowned Lantern' },
        do: (g) => {
            const t = tonight(g);
            const list = GOODBYES.filter((a) => !a.when || a.when(g)).map((a) => ({ act: a.id, who: a.who, room: a.room, spot: a.spot }));
            g.setFlags({ tavern: { ...t, n: t.n + 1, level: 'goodbye', who: Object.keys(PEOPLE), room: 'big', burnt: 0, merry: 82, cap: undefined, seen: {}, did: {}, told: 'goodbye', plan: { part: 'goodbye', n: t.n + 1, list } } });
        },
        texts: (g) => [
            `The road to the East Gate goes past the Drowned Lantern. All of the windows are open. The rain has stopped, and there is a line of people out of the door, as far as the corner, and a good many of them have still got their shopping with them.`,
            friends(g)
                ? { art: 'front-door', content: `You had only meant to walk past. Somebody sees you. Nobody shouts. The line opens up in front of you, all the way to the door, and you go in along it, and people put a hand on your back as you go by.` }
                : { art: 'front-door', content: `You had only meant to walk past. But there is still one candle in the gallery, and it smells of soup, and it is a long way to the forest. ((One drink.)) Nobody knows you here, or not very well. They make room for you anyway.` },
            ...(g.flag('tobinDead') ? [{ art: 'big-room', content: `By the door there is an empty chair with a red scarf over the back of it. People go around it. Somebody has put a small beer down in front of it, and nobody has touched it.` }] : [])
        ],
        next: 'TavernHub'
    },
    LastToast: {
        music: false, ambience: ['fire', 'voices'], art: 'bar', cast: ['osk-slate'], place: { name: 'Osk' },
        texts: (g) => [
            { cast: ['osk-straight'], content: `Osk sees you coming, and he puts down his cloth. He pours, and he puts it in front of you. It is the mug with the chip in it. You feel for a coin, and he shakes his head.` },
            { art: 'slate', cast: [], sound: 'pen', content: `Then he turns around to the slate. Your two boots are on it, the ones that don't match. He looks at them for a while. He takes the wet cloth, and he wipes them out. There is only a dark place where they were. It has got very quiet at the bar.` },
            { art: 'slate', cast: [], sound: 'pen', content: `Osk waits until it is dry. Then he takes the chalk, and he draws them again, in the same place, and he takes his time over it. This time they match. He puts one single stroke behind them. "What's that for?" says somebody.\n\n"That one," says Osk. He means the mug in your hand. "Now he owes me. Now he has to come back."` },
            friends(g) >= 3
                ? { art: 'last-drink', ambience: ['fire', 'crowd'], content: `When you turn around they are all standing. Every one of them has got something in his hand: mugs, and bowls, and a boot, and a ladle. Nobody makes a speech. Somebody at the back begins it, very low, and then it is everybody. It is the one about the goose. They have put you in it. You have got a whole verse.` }
                : { art: 'big-room', ambience: ['fire', 'voices'], content: `You drink it standing up. At the other end of the bar somebody lifts his mug to you, because you are there, and because it is that kind of a night. You lift yours. It is a good beer. You had not expected to mind.` },
            { art: 'front-door', ambience: ['fire', 'wind'], content: (tonight(g).n > 1 ? `You put on your boots. They are warm. ` : '') + `Nobody says goodbye. Nan says, "Shut the door," and Garrick says, "WHICH way is he going?" and Pell says what time it is, and he is right.${g.flag('rightTime') === 'together' ? ` And from somewhere up on the roof an enormous voice says it after him, so that everybody can hear.` : ''} You shut the door. You can still hear them from the bottom of the lane.` }
        ],
        next: 'EndSequence'
    }
};
export const goodbyeStart = (g) => (g.flag('tavernSeen') ? 'LastDrink' : 'EndSequence');

