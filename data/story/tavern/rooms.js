/**
 * rooms.js - the rooms of the Drowned Lantern: what they look like at each time of the evening, where people stand in
 * them, which doors they have, and what you can do there by yourself.
 *
 *   art      the picture (pictures.js)
 *   spots    places for people: [across, down (where the feet are), how tall], in percent of the picture
 *   look     what you see when you come in: early, supper, late, last (the last candle), nobody (the very first visit),
 *            goodbye (the last evening of Part 1). A list: another one each evening
 *   small    what you hear when you have already looked around. any = at every time
 *   things   buttons: { text, hint, tell, do, cheer, takes, when, in }     in: at which times. takes: how much of the candle
 *            or { text, next } for a scene of its own (bar.js, first-visit.js)
 */
import { tonight, isHere, mark, did } from '../../../systems/House.js';
import { OVERHEARD } from './crowd.js';
import { fireside } from './moments.js';

const byLevel = (quiet, some, full) => (g) => ({ quiet, some, full }[tonight(g).level] || some);
const alley = (g) => (g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle');
const EVENING = ['early', 'supper', 'late'];
const ANY = ['nobody', 'early', 'supper', 'late', 'last'];
/** When a level is waiting for you. */
const levelHint = (g) => (g.waiting ? 'You go up a level when you sleep' : undefined);
const third = (g) => Math.ceil(g.stats.maxHealth / 3);

/** The old man at the sink. What he does with the plates is written once in the game, and nobody says anything about it. */
export const PLATES = { art: 'sink', cast: ['dish-man'], content: `At the stone sink a very old man is drying the dishes. He has not turned around once. He puts the plates away on the left, over the kettle. Nan gets up, and she takes them down again, and she puts them on the other side. "Every night," says Nan. "I have told him and told him. He says that that is where they go."` };

export const ROOMS = {
    // ---------------------------------------------------------------- the front door
    door: {
        name: 'The front door', door: 'Front door', art: 'front-door', doors: ['big'],
        spots: { wall: [28, 94, 56], way: [68, 95, 58] },
        look: {
            early: [{ ambience: ['rain', 'voices'], content: `You are standing between the rain and the noise. It is a very good place. You could still go either way.` }],
            supper: [{ ambience: ['rain', 'voices'], content: `Somebody has hung a blanket over the front door, to keep the wind out. It moves, as if there were a person behind it.` }],
            late: [{ ambience: ['rain', 'creak'], content: `There are gaps in the wall of boots now. The rain has got quieter, or you have stopped hearing it.` }],
            last: [{ ambience: ['rain', 'creak'], content: `There are only a few pairs of boots left. They are all pointing at the door.` }],
            goodbye: [{ ambience: ['voices', 'fire'], content: `The wall is full of boots, right up to the ceiling, and they go on along the floor. A good many of them are quite dry, and very clean. They have not been anywhere for a month.` }],
            nobody: [{ ambience: ['rain', 'creak'], content: `The wet footprints begin here, and they all go out. There are nails in the wall for a great many boots. Nothing is hanging on any of them.` }]
        },
        things: [
            { text: 'Open the map', action: 'map', in: ANY },
            { text: 'Leave for the alley', next: alley, in: ANY },
            { text: 'It is time to go', hint: 'Osk is waiting for you at the bar', next: 'LastToast', in: ['goodbye'] },
            {
                text: 'Look out into the lane', in: ANY, art: 'lane',
                tell: [
                    { ambience: ['rain', 'wind'], content: `The rain is coming down in ropes. At the corner there is a lamp, and somebody is standing under it. When you look again it is only the lamp.` },
                    { ambience: ['rain', 'wind'], content: `Three lanes meet here, and a small river comes down each of them. A hat goes past. It seems to know where it is going.` },
                    { ambience: ['rain', 'wind'], content: `The lane on the right doesn't go far. It goes past a few houses, and then there is a gate, or there was one. The two towers are lying across the road. Behind them there are only trees, and they are very black.` },
                    { ambience: ['rain', 'wind'], content: `All the other houses are dark. Over the roofs there is a line across the sky, thin and purple, like light under a door. You shut the one in front of you.` }
                ]
            }
        ]
    },
    // ---------------------------------------------------------------- the big room
    big: {
        name: 'The big room', door: 'Big room', art: 'big-room', doors: ['kitchen', 'back', 'stairs', 'yard', 'door'],
        spots: { fire: [18, 94, 48], table: [34, 97, 48], kitchendoor: [41, 71, 35], floor: [52, 98, 52], stairfoot: [62, 70, 34], front: [67, 98, 52], corner: [75, 73, 39], bar: [82, 95, 50] },
        look: {
            early: [
                byLevel(
                    { ambience: ['fire', 'voices'], content: `There are only a few of them in tonight. They have left a stool empty between each other, the way that people do when they are tired and don't want to be asked about it. The fire is as big as ever. Two or three of them nod.` },
                    { ambience: ['fire', 'voices'], content: `The noise comes up to meet you, and then it goes back to what it was doing. The tables have been pushed against the walls. Three buckets are catching what comes through the ceiling, and each of them has got a different note.` },
                    { ambience: ['fire', 'crowd'], content: `The noise comes up to meet you. Tonight every bench is full, right up to the back wall, and there are people sitting on the barrels, and on the stairs, and on each other. It smells of wet wool and onions.` }
                ),
                byLevel(
                    { ambience: ['fire', 'voices'], content: `It is one of the quiet nights. You can hear the sign outside, and somebody's spoon. Nobody looks up, and nobody minds that you are there.` },
                    { ambience: ['fire', 'voices'], content: `Somebody lifts a mug to you from the other side of the room. You lift your hand. Then you see that he meant the person behind you. He lifts it again anyway.` },
                    { ambience: ['fire', 'crowd'], content: `You have to push the door against somebody's back. It looks as if half of the town is living here now. There are blankets over the rail upstairs, and children asleep under the tables, and everybody is talking at the same time.` }
                )
            ],
            supper: [
                { ambience: ['fire', 'crowd'], content: `They have got to the part of the evening where nobody is sitting at his own table any more. There are bowls everywhere, and all of the elbows are out.` },
                { ambience: ['fire', 'crowd'], content: `It is loud, and warm, and everybody has got something in his mouth. Somebody is trying to tell a story with a potato.` },
                { ambience: ['fire', 'crowd'], content: `The light has gone the color of beer. People have taken off their coats, and then their second coats. The heap of them has begun to look like a person.` }
            ],
            late: [
                { ambience: ['fire', 'voices'], content: `The fire has burned down, and nobody has got up to do anything about it. They have moved closer to each other instead.` },
                { ambience: ['fire', 'voices'], content: `It is late. There are fewer voices now, and they are lower, and they go on for longer.` },
                { ambience: ['fire', 'voices'], content: `Somebody has opened a window, and shut it again. Half of the benches are empty. The other half have begun to sing, but only a little, and only with their feet.` }
            ],
            last: [
                { ambience: ['fire', 'creak'], content: `There is one candle left, on the bar. The big room looks smaller without anybody in it, and older.` },
                { ambience: ['fire', 'creak'], content: `The last candle. Somebody has left a hat behind, and somebody else has left half a song. You can almost still hear it.` }
            ],
            nobody: [{ ambience: ['fire', 'creak'], content: `It is warm inside. There is a big fire, and a pot over it, and a great many wet footprints that go out of the door. None of them come back in. All of the chairs are pushed back, as if the whole room had got up in the middle of supper. Somewhere above you, somebody turns a page.` }],
            goodbye: [{ ambience: ['fire', 'crowd'], content: `They have pushed all of the tables together. Everybody is here.` }]
        },
        small: { goodbye: [`"What DAY is it?" somebody is saying. Four people tell him, and he starts to laugh.`, `A woman is going from one table to the next one, and she touches everybody on the shoulder, and she goes on.`, `"You got OLD," says a small girl to her brother. It has been a month. She is quite cross about it.`, `A man has brought back the bread that he went out for. He is giving it to everybody. It is still warm, and they are all eating it.`], any: OVERHEARD, last: [`A log falls over in the fire. It is the only thing in the room that is still up.`, `The house creaks, from the top to the bottom, like somebody who is getting into bed.`, `The rain has nearly stopped. You had not noticed how loud it was.`] },
        things: [
            { text: 'Eat something', next: 'TavernEat', in: EVENING },
            { text: 'Buy a drink', next: 'TavernDrinks', in: EVENING },
            { text: 'Stand by the fire', next: fireside, in: EVENING },
            {
                text: 'Sing with them', in: ['supper', 'late'], when: (g) => tonight(g).merry >= 60 && !did(g, 'sang'), takes: 1, cheer: 9, art: 'big-room',
                do: (g) => { mark(g, 'sang'); },
                tell: [
                    [{ cast: ['singing'], ambience: ['fire', 'crowd'], content: `It is the one about the goose. You don't know the words, and it turns out that nobody else does, either. They all know the goose.` }, `By the third verse you are the goose. You could not say how it happened.`],
                    [{ cast: ['singing'], ambience: ['fire', 'crowd'], content: `It is the one about the man who loses his boat. Somebody puts an arm around your neck. It is a slow song, and there are eight verses, and he loses something in every one of them.` }, `When it is over a man with a broken nose is blowing it. "It gets me every time," he says. "The OARS."`],
                    [{ cast: ['singing'], ambience: ['fire', 'crowd'], content: `Everybody sings, and nobody sings the same thing. It should be terrible. The three buckets under the ceiling have got the beat.` }]
                ]
            },
            { text: '(Give your bread away)', hint: 'You have some in your pocket', in: EVENING, when: (g) => g.flag('bread') > 0, cheer: 4, do: (g) => ({ light: 1, flags: { bread: g.flag('bread') - 1 } }), tell: [
                { cast: ['crowd-tired'], content: `There is a man with ash in his hair, who is looking at the pot as if it were a long way away. You give him your bread and cheese. He breaks it in two, and he gives you half of it back.` },
                { cast: ['cat'], content: `There is a child under the table who has been counting your pockets. You give her the bread. She eats the bread, and she gives the cheese to the cat, and the cat gives you a look.` },
                { cast: ['baker-asleep'], content: `You put it into the baker's hand. He doesn't open his eyes. He feels it, and he smells it, and he taps on the crust. "Not one of mine," says the baker. "But it's got a good heart."` }
            ] },
            { text: 'Go to sleep', hint: levelHint, next: 'TavernSleep', in: [...EVENING, 'last'] },
            { text: 'Go out into the rain', next: 'TavernLeave', in: ['last'] },
            // The last evening of Part 1: last-drink.js
            { text: 'Go up to the bar', hint: 'Osk is waiting for you. Then you will go', next: 'LastToast', in: ['goodbye'] },
            // The first visit: first-visit.js
            { text: 'Take some of the soup', next: 'FirstSoup', in: ['nobody'], when: (g) => !did(g, 'soup') },
            { text: 'Look at the cards on the table', in: ['nobody'], art: 'five-queens', tell: [`There are four hands of cards on the table by the fire, face down. You turn one of them over. It has got five queens in it. You turn it back, and you put it exactly where it was.`] },
            { text: 'Look at the slate behind the bar', in: ['nobody'], art: 'slate', tell: [`There are no names on it. There is a boot, and a fish, and a bell, and something that could be a hen. Behind each of them there are strokes in chalk, in bundles of five. Next to it there is a saucer, and a card, and the card has got a drawing of a coin on it.`] },
            { text: 'Put something in the saucer', next: 'FirstSaucer', in: ['nobody'], when: (g) => g.flag('saucer') === undefined },
            { text: 'Go to sleep', hint: 'Nobody is here to stop you', next: 'TavernSleep', in: ['nobody'] }
        ]
    },
    // ---------------------------------------------------------------- the kitchen
    kitchen: {
        name: 'The kitchen', door: 'Kitchen', art: 'kitchen', doors: ['big', 'yard'],
        spots: { oven: [19, 92, 52], table: [39, 97, 54], stool: [61, 97, 50], riverdoor: [79, 88, 46] },
        look: {
            early: [{ ambience: ['fire', 'voices'], content: `It is as hot in here as the inside of a loaf. Everything is moving, and everything has got steam coming off it, and there is exactly one place where you are not in the way. Somebody is standing on it.` }],
            supper: [{ ambience: ['fire', 'voices'], content: `Bowls go out at one side, and bowls come in at the other side. The kitchen boy is standing in the middle of it with his ladle, like a man who is directing carts.` }],
            late: [{ ambience: ['fire', 'drip'], content: `The kitchen has stopped shouting. There is a tower of clean bowls on the table, and a row of wet cloths over the stove, and it smells of soap and tomorrow's bread.` }],
            last: [{ ambience: ['fire', 'drip'], content: `The stove is ticking as it cools down. On the end of the long table there is one plate, with a cloth over the bread.` }],
            goodbye: [{ ambience: ['fire', 'voices'], content: `Every pot that they have got is on the stove, and there is a line at the door, and it goes out through the yard. Nobody is getting out of anybody's way. It works all the same.` }],
            nobody: [{ ambience: ['fire', 'drip'], content: `There is a potato on the table, and it is half peeled. The knife is still in it. A chair has fallen over. On the end of the table there is one plate, with a spoon and a knife, and that one is very straight.` }]
        },
        small: { any: [
            `Something hisses. "I SAW that," says somebody, and it stops.`,
            `The kitchen boy is stirring a pot that is bigger than he is. He is standing on a crate to do it. The crate says EELS.`,
            `A lid goes up by itself, and it comes down again.`,
            `"Behind you," says somebody. "Behind you. BEHIND you." It is a very small kitchen.`
        ], last: [`A drop falls from the tap. After a while there is another one.`] },
        things: [
            {
                text: 'Wash up for Nan', hint: 'A bowl of soup, for nothing', in: ['early', 'supper', 'late'], when: (g) => !did(g, 'washed'), takes: 2, cheer: 2, art: 'dirty-dishes',
                do: (g) => { mark(g, 'washed'); const old = g.flag('plates') || g.flag('washedUp'); return { heal: third(g), flags: { washedUp: true, ...(old ? {} : { plates: 'now' }) } }; },
                tell: (g) => {
                    const work = [
                        [`There is a tower of dishes, and it leans. You take the one on the top. When you have washed that one there is still a tower, but you have got to know it. Your hands go soft, and then they go like prunes, and at some point somebody puts a bowl of soup down next to you.`],
                        [`You wash, and the old man dries. He never says anything, and he is always one plate ahead of you. When you look up the tower has gone, and there is a bowl of soup in its place. You have no idea who did which.`],
                        [`"Bottoms as well," says Nan as she goes by. You had been hoping that she would not look at the bottoms. The soup is on the shelf over the sink. She has put it where the steam keeps it warm.`]
                    ];
                    if (g.flag('plates') !== 'now') return work;
                    g.flags.plates = true;
                    return [[work[0][0], ...(isHere(g, 'Nan') ? [PLATES] : [])]];
                }
            },
            {
                text: '(Take a bit of something)', in: ['early', 'supper'], when: (g) => !did(g, 'stole'), cheer: 3,
                do: (g) => { mark(g, 'stole'); return { heal: 8 }; },
                tell: [
                    `There is a dish of crackling on the table. You look at the ceiling, and your hand goes out by itself. Another hand is there already. It belongs to the kitchen boy. You both take one, and you both look at the ceiling.`,
                    `You take one plum. Somebody hits you on the wrist with a spoon. When you turn around there is nobody there, and there is a second plum in your hand.`,
                    `Somebody has put a small plate at the edge of the table. It has got three bits of cheese on it, and a drawing of a hand. It seems that people have given up trying to stop it.`
                ]
            },
            { text: 'Finish the potato', in: ['nobody'], when: (g) => !g.flag('firstPotato'), art: 'half-potato', do: { flags: { firstPotato: true } }, tell: [`You pull out the knife, and you peel the other half. You put it in the pot with the others. It isn't much. But somebody was in the middle of that.`] }
        ]
    },
    // ---------------------------------------------------------------- the back room
    back: {
        name: 'The back room', door: 'Back room', art: 'back-room', doors: ['big'],
        spots: { round: [27, 97, 50], painting: [54, 82, 46], bench: [80, 95, 50] },
        look: {
            early: [{ ambience: ['voices', 'creak'], content: `The back room is long and low, and it is still empty. The darts are standing in a mug. Somebody has swept, and somebody has moved the painting back to where it hangs crooked.` }],
            supper: [{ ambience: ['voices', 'fire'], content: `There is a lamp on each side of the painting, and chalk all over the floor. You have to come in along the wall. Nobody stops throwing because a door has opened.` }],
            late: [{ ambience: ['voices', 'fire'], content: `The back room is thick with smoke and opinions.` }],
            last: [{ ambience: ['creak'], content: `One lamp is still burning. The king looks tired. You can't blame him.` }],
            goodbye: [{ ambience: ['voices', 'fire'], content: `Somebody has taken the darts out of the king's nose, and put a small paper flower behind his ear. "Only for tonight," says a voice.` }],
            nobody: [{ ambience: ['creak', 'wind'], content: `There is a long, low room, and it smells of chalk. At the far end there is a painting of a man in a crown. He has got three darts in his nose.` }]
        },
        small: { any: [`"That was the WIND," somebody is saying. There isn't any wind in here.`, `A dart has gone into the ceiling. Everybody has agreed not to talk about it.`, `Somebody is adding up. It is taking him a while, because he is also cheating.`] },
        things: [
            {
                text: 'Look at the old scores on the wall', in: ANY,
                tell: [
                    { content: `They are scratched into the wood, and they go back for years. Near the top there is one that nobody has come anywhere near. There is no name next to it. There is only a small drawing of a bird, with its beak open.` },
                    { content: `Somebody has cut the shape of a hand into the wall, and written HE WAS LEANING next to it. There is a dart hole in the exact middle.` }
                ]
            },
            { text: '(Take the darts out of his nose)', in: ['nobody'], when: (g) => !g.flag('firstDarts'), do: { flags: { firstDarts: true } }, art: 'old-king', tell: [`They come out quite easily. There are a great many small holes there, and hardly any anywhere else. He has got a heavy, handsome, disappointed sort of face. You put the darts back in the mug. ((You're welcome.))`] }
        ]
    },
    // ---------------------------------------------------------------- the stairs
    stairs: {
        name: 'The stairs', door: 'Stairs', art: 'stairs', doors: ['big', 'gallery', 'bed'],
        spots: { wall: [33, 90, 50], landing: [57, 66, 48], cupboard: [80, 97, 44] },
        look: {
            early: [{ ambience: ['creak', 'voices'], content: `No two of these steps are the same height. You have to pay attention. There are people sitting on most of them, and they lean to one side for you, like grass.` }],
            supper: [{ ambience: ['creak', 'voices'], content: `Somebody is going up with a tray, and somebody is coming down with a baby. They have met in the middle, and they are talking about it.` }],
            late: [{ art: 'children-asleep', ambience: ['creak', 'voices'], content: `There are children asleep on the steps, all the way up, under other people's coats. You go up on your toes. One of them says "Seven," quite clearly, and turns over.` }],
            last: [{ ambience: ['creak'], content: `The house creaks, and then it listens, and then it creaks again. There is one candle on the wall.` }],
            goodbye: [{ ambience: ['creak', 'voices'], content: `Nobody is asleep on the stairs tonight. The blankets are lying in a heap at the bottom, and some of the children have gone home, and the others are showing people how far they can jump.` }],
            nobody: [{ ambience: ['creak', 'wind'], content: `The stairs are crooked, and every step is a different height. On the landing there is a shelf on the floor, and next to it there are four nails in a saucer. There is light coming from the top.` }]
        },
        small: { any: [`The ninth step creaks. It creaks for everybody.`, `"Mind the seventh," says a voice from the dark.`, `Somebody has left one shoe on the step. It is waiting very patiently.`] },
        things: [
            {
                // Now and then you can push people about how strange it all is. The woman with the sock says it differently the second time.
                text: 'Ask the next person if this is normal', in: ['early', 'supper', 'late'], when: (g) => (g.flag('askedNormal') || 0) < 4 && !did(g, 'normal'),
                do: (g) => { mark(g, 'normal'); return { flags: { askedNormal: (g.flag('askedNormal') || 0) + 1 } }; },
                tell: [
                    `"Is WHAT normal?" says the man on the step. You point at the window, and at the purple light behind it. He looks at it for some time, in the way that you look at somebody else's baby. "It's a bit bright," he says.`,
                    `"I used to say that," says a woman. She is mending a sock. "When I first came here."\n\n<<"Where did you come from?">>\n\nThe needle stops. "From Fish Lane," she says, after a while. She pulls the thread through. "I've always lived in Fish Lane."`,
                    `"DON'T," says somebody on the step above you. It is a big man, and he hasn't turned around. "I have got it to where I can sleep." The people on both sides of him move a bit closer to him, without looking up.`,
                    `It is the woman with the sock again. She moves over for you.\n\n<<"You said that you came from Fish Lane.">>\n\n"Rope Street," says the woman. "I was born in Rope Street. You can ask anybody." She bites off the thread. She has sewn up the sock at the top.`
                ]
            },
            { text: '(Sit down on a step for a minute)', in: ['early', 'supper', 'late'], tell: [
                `You sit down. It is a good step. You can hear all of it from here, and you don't have to be in any of it. A dog comes and looks at you, and it agrees.`,
                `The person on the step above you has gone to sleep with his feet on your shoulders. You stay for a bit longer than you had meant to.`,
                `Through the rail you can see the tops of everybody's heads. You had never noticed how trusting they look from above.`
            ] },
            { text: '(Stand the shelf up against the wall)', in: ['nobody'], when: (g) => !g.flag('firstShelf'), art: 'shelf-floor', do: { flags: { firstShelf: true } }, tell: [`You pick it up, and you lean it against the wall, where nobody can fall over it. The four nails are bent. Somebody has tried, and tried, and has then looked at them for a long time, and has gone away to get a better one.`] }
        ]
    },
    // ---------------------------------------------------------------- the gallery
    gallery: {
        name: 'The gallery', door: 'Gallery', art: 'gallery', doors: ['stairs'],
        spots: { coat: [30, 97, 52], table: [66, 95, 54] },
        look: {
            early: [{ ambience: ['voices', 'rain'], content: `It is quieter up here. The noise comes over the rail like something that is happening to somebody else. There is a window with rain on it, and there are a great many books.` }],
            supper: [{ ambience: ['voices', 'rain'], content: `The smell of the pie has got up here before you. All of the books are open, and one of them has got a fork in it.` }],
            late: [{ ambience: ['rain', 'creak'], content: `Up here it has been night for hours. There is one candle, and a circle around it, and everything else has gone out.` }],
            last: [{ ambience: ['rain', 'creak'], content: `There is still a light in the gallery. There is always a light in the gallery.` }],
            goodbye: [{ ambience: ['voices', 'wind'], content: `The window is open, and the rain has stopped. The noise comes up over the rail in one piece, like something that you could sit on.` }],
            nobody: [{ ambience: ['rain', 'fire'], content: `There is a gallery at the top, with a rail, and a window. And there is somebody here, after all.` }]
        },
        small: { any: [`A page turns.`, `The rain is running down the window. Two drops are having a race, and you find that you have picked one.`, `Somebody has fallen asleep with his cheek on a book about soil. It will have come off on him by the morning.`] },
        things: [
            { text: 'Look down over the rail', in: ['early', 'supper', 'late'], tell: [
                { art: 'big-room', cast: ['crowd-standing'], content: `You can see the whole room from here. You can see who is cheating, and who knows that he is, and who is letting him. You can see somebody put out a hand under a table, and somebody else take it.` },
                { art: 'big-room', cast: ['crowd-table'], content: `Somebody down there looks up, and sees you, and waves. Then his whole table does it. You wave back, with a book in your hand, like a king on a balcony. You stop doing that.` }
            ] },
            { text: 'Look at the books', in: ANY, tell: [
                `There is a book about bees, and a book about bridges, and a book with nothing on the back. You open that one. Somebody has pressed a flower in it, and then he has pressed the same flower again, further on. It must have taken years.`,
                `They have all got a strip of paper in them, and all of the strips are at different places. It is like looking into a house at suppertime.`
            ] }
        ]
    },
    // ---------------------------------------------------------------- the yard
    yard: {
        name: 'The yard', door: 'Yard', art: 'yard', doors: ['big', 'kitchen'],
        spots: { wall: [40, 92, 56] },
        look: {
            early: [{ ambience: ['rain', 'drip'], content: `The door shuts behind you, and all of the noise stays inside. There is only the rain, and a lamp, and a cart wheel that nobody has got a cart for.` }],
            supper: [{ ambience: ['rain', 'drip'], content: `It is raining on the barrels, and on the puddles, and on you. Each of them makes a different sound.` }],
            late: [{ ambience: ['rain', 'wind'], content: `The hens have gone in. There is a line in the mud, where they were standing. It is very straight.` }],
            last: [{ ambience: ['rain', 'wind'], content: `There is nobody in the yard. The lamp is still on. Somebody will have to get up and see to that, and somebody will.` }],
            goodbye: [{ ambience: ['wind', 'drip'], content: `The rain has stopped. Everything is still dripping, and each of the drops is taking its time.` }],
            nobody: [{ ambience: ['rain', 'drip'], art: 'yard', cast: ['hens'], content: `It is raining. Nine hens are standing against the wall, in a line, very straight. They look at you, and then they look past you, as if they had been expecting somebody else.` }]
        },
        things: [
            {
                text: 'Look up at the sky', in: ANY, art: 'window-view',
                tell: [
                    { ambience: ['rain', 'drone'], content: `From down here you can only see one piece of it, between the roofs. It is still torn. The edges move a little, very slowly, like something that is breathing in its sleep. The rain comes down out of it as if nothing were the matter.` },
                    { ambience: ['rain', 'drone'], content: `It hasn't got any bigger. ((It hasn't. It was as far as that chimney yesterday.)) You move your head a little to the left, so that it is as far as that chimney.` },
                    { ambience: ['rain', 'drone'], content: `Behind the wall somebody is laughing, and there it is, over the roofs, with its purple light. You look at it. You find that you have looked at it for quite some time, and that your mouth is full of rain.` }
                ]
            },
            { text: '(Stand in the rain for a bit)', in: ['early', 'supper', 'late', 'last'], tell: [
                { ambience: ['rain'], content: `You stand there, and you get wet. It is just water. It is on your face, and on your hands, and for a moment it is exactly the same rain as any other rain.` },
                { ambience: ['rain'], content: `A drop goes down your neck, all the way. ((Okay. That's enough of that.))` }
            ] }
        ]
    },
    // ---------------------------------------------------------------- your room
    bed: {
        name: 'Your room', art: 'bedroom', doors: ['stairs'],
        spots: {},
        look: {
            early: [`Your room is right under the roof, where the house leans out the furthest. The floor slopes, and the bed has slid down against the lower wall, and people have stopped moving it back.`],
            late: [`The noise comes up through the boards, one voice at a time. Somebody has put a brick in your bed. It is warm.`],
            last: [`It is dark up here, and it is a little bit like being in a boat. You can hear the house shutting its doors, one after another.`],
            nobody: [`There is a very small room, right under the roof. The floor slopes, and the bed has slid down against the lower wall. The covers have been turned back. Nobody has slept in it for a while, and somebody has aired it every day.`]
        },
        small: { any: [`The candle leans to one side. It is the only thing in the room that is standing up straight.`, `Something rolls across the floor above you. Then you remember that there is nothing above you.`] },
        things: [
            { text: 'Go to sleep', hint: levelHint, next: 'TavernSleep', in: ANY },
            {
                text: 'Look out of the window', in: ANY, art: 'window-view',
                tell: [
                    { ambience: ['rain', 'drone'], content: `Wet roofs, and smoke, and more roofs. Then there is the clock tower, with nothing moving on its face. And behind it there is the tear in the sky, long and bright, with purple light coming through. All of the chimneys are standing in front of it, like people who are waiting to be let in.` },
                    { ambience: ['rain', 'drone'], content: `There is one window with a candle in it, down by the wall. You had not noticed it before. It is a very steady one.` },
                    { ambience: ['rain', 'drone'], content: `The hand of the clock is on the way to somewhere. It is still on the way. You look at it for as long as you can, to see if you can catch it.` }
                ]
            }
        ]
    }
};

/** Said when one part of the evening turns into the next one, wherever you are standing. */
export const TURNS = {
    supper: [
        `"PIE!" shouts somebody downstairs, and the whole house moves by about a yard in the same direction. People get up, and other people sit down where they were.`,
        `You can feel it more than hear it: a lot of feet, all at once, going towards the kitchen. When it is over nobody is where he was.`,
        `Somebody bangs on a pot. It means supper. It also means that you have been here for longer than you thought.`
    ],
    late: [
        `The candle has got short. A few people have gone home, and the ones who are left have pulled their chairs together.`,
        `Somebody yawns, and it goes all the way around the house, and it comes back to him. It has got late.`,
        `The singing has stopped, and nobody noticed when. People are looking for their hats. Other people are only getting started.`
    ]
};

