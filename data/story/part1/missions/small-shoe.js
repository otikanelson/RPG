/**
 * Secret: The Small Shoe. It has no name in the game, and nobody ever says what it is about. The player has to see it.
 *
 * There is one small shoe in the lane by Ragnor's shop (you step over it on the first day). It belongs to the child who is
 * counting in the bazaar (bazaar.js: one of her feet is bare), and she is Isolde's. That is why Isolde goes home early, and
 * why she has had a candle in her window for a month. NEVER explain any of this in a text.
 *
 * flag shoe: undefined | 'bag' | 'shelf' (Wren has it) | 'foot' (you have put it on her)
 */
import { tonight, isHere, mark, part, leaves } from '../../../../systems/House.js';
import { know } from '../../../../systems/Talking.js';

const shoe = (g) => g.flag('shoe');
const carrying = (g) => shoe(g) === 'bag' && g.has('small_shoe');
const LANE = { at: 'MERCHANTS_SHOP', music: false, ambience: ['wind'], art: 'small-shoe', place: { name: 'The lane' } };
const AT_WRENS = { at: 'DROWNED_LANTERN', music: false, ambience: ['voices', 'creak'], art: 'big-room', cast: ['wren-straight'], place: { name: 'Wren' } };
const CHILD = { at: 'BAZAAR_STREETS', music: false, ambience: ['hush'], art: 'bare-foot' };

export const SMALL_SHOE = {
    scenes: {
        LaneShoe: {
            ...LANE,
            texts: [
                { art: 'STREET_RUINS', content: `Nobody has moved anything. There is the cartwheel, and the birdcage, and the shoe, and each of them has got a little ash on its windward side.` },
                `You crouch down. It is a left one, and it is hardly longer than your hand. The buckle is done up. There is a drop of candle wax on the toe, white and hard, and somebody has tried to scratch it off with a fingernail.\n\n((A child's. Left. Somebody is going to ring about that one.))`
            ],
            choices: [
                { text: '(Put it in your pocket)', next: 'LaneShoeTaken', do: { items: [['small_shoe', 1]], flags: { shoe: 'bag' } } },
                { text: '(Leave it where somebody will find it)', next: 'LeavingShop' }
            ]
        },
        LaneShoeTaken: {
            ...LANE,
            texts: [`It weighs nothing at all. You feel in your other pocket for a label, and it is not your coat.`],
            next: 'LeavingShop'
        },

        // ---------------------------------------------------------------- the child who counts
        ChildShoe: {
            ...CHILD,
            texts: [
                { art: 'BAZAAR_CHILD', content: `She is standing where you left her, in the middle of the street, with her back to you. She has stopped at ten. She has got one foot on top of the other one.` },
                `You crouch down behind her. The stones are as cold as water. There is a gray line around her ankle, where a shoe has been.`
            ],
            choices: [
                { text: '(Put the shoe on her foot)', next: 'ChildShoeOn', do: { take: ['small_shoe'], flags: { shoe: 'foot' }, light: 2, xp: 25 } },
                { text: '(Leave her alone)', next: 'BazaarWalk' }
            ]
        },
        ChildShoeOn: {
            ...CHILD,
            texts: [
                `You have never put a shoe on anybody else. It takes you a while to find out how. You have to lift her foot with one hand, and hold the heel with the other one, and there is nobody to push from the other end. Her foot is warm.`,
                { sound: 'miss', content: `The buckle closes in the third hole. The leather has got a mark there.` },
                { art: 'BAZAAR_CHILD', content: `You stand up, and you wait for a moment. ((All right. Then I'll go.)) Nobody has moved, and nobody has seen it. You go away on your toes, as if she could turn around.` }
            ],
            next: 'BazaarWalk'
        }
    },

    inside: {
        // ---------------------------------------------------------------- Wren wants it for her shelf
        ShoeWren: {
            ...AT_WRENS,
            texts: [
                `Wren takes it out of your hand before you have finished showing it to her. She looks at it from the bottom. "That's not from in here," she says. "That's from outside. It's walked on ash."`,
                { cast: ['wren-shelf'], content: `She holds it against her shelf, next to one shoe after another. There are eleven of them, and they are all alone, and it doesn't go with any of them. "Can I have it?" says Wren. "I'd put it at the front."` }
            ],
            choices: [
                { text: 'You can have it', next: 'ShoeShelf', do: { take: ['small_shoe'], flags: { shoe: 'shelf' } } },
                { text: "I think I'll hold on to it", next: 'ShoeKept', do: { flags: { shoeAsked: true } } }
            ]
        },
        ShoeShelf: {
            ...AT_WRENS, cast: ['wren-shelf'],
            texts: [`Wren draws a line of chalk around it. It is a very small line. "Twelve," she says. She looks at it for a while, with her head on one side. "Somebody hopped home," says Wren.`],
            next: 'TavernHub'
        },
        ShoeKept: {
            ...AT_WRENS,
            texts: [`"Suit yourself," says Wren. She gives it back to you, but she does it slowly. "You'd better know whose it is, then," she says. "I would."`],
            next: 'TavernHub'
        },
        ShoeBack: {
            ...AT_WRENS, cast: ['wren-shelf'],
            do: { items: [['small_shoe', 1]], flags: { shoe: 'bag', shoeAsked: true } },
            texts: [`Wren has got it in her hand already. "I said that you only have to ask," she says. "Nobody ever ASKS." She doesn't rub out the line. There is a small empty place at the front of the shelf now, in the shape of a shoe.`],
            next: 'TavernHub'
        },

        // ---------------------------------------------------------------- somebody sees it
        ShoeIsolde: {
            music: false, ambience: ['voices', 'fire'], art: 'small-shoe', place: { name: 'The Drowned Lantern' },
            do: (g) => { mark(g, 'isoldeHome'); leaves(g, 'Isolde'); return { flags: { shoeSeen: true } }; },
            texts: [
                `You are looking for a coin, and you have to put half of your pocket down on the rail to find it: a bit of string, a crust, two buttons, the small shoe.`,
                { art: 'gallery', cast: ['isolde-straight'], content: `Somebody next to you stops in the middle of a word. It is Isolde. She was telling a man how to cut a wick. She is still holding the scissors.` },
                { art: 'gallery', cast: ['isolde-leaving'], content: `"I have left something burning," says Isolde. She says it to the man, and she puts on her coat. She does it up from the top to the bottom, very quickly, and she is one button out, the whole way down.` },
                { art: 'front-door', sound: 'thud', content: `You hear the front door. It is early. They have not even begun to sing.` }
            ],
            next: 'TavernHub'
        }
    },

    extras: [
        { who: 'Wren', when: (g) => carrying(g) && !g.flag('shoeAsked'), text: '(Show her the small shoe)', next: 'ShoeWren' },
        { who: 'Wren', when: (g) => shoe(g) === 'shelf', text: 'Can I have the small shoe back?', next: 'ShoeBack' }
    ],
    comes: (g) => [...(carrying(g) && !g.flag('shoeAsked') ? ['Wren'] : []), ...(carrying(g) && !g.flag('shoeSeen') ? ['Isolde'] : [])],
    happens: (g) => (carrying(g) && !g.flag('shoeSeen') && ['early', 'supper'].includes(part(g)) && tonight(g).burnt >= 2 && isHere(g, 'Isolde') && know(g, 'Isolde').met ? 'ShoeIsolde' : null)
};

/** In the bazaar: you have got the shoe, and you have seen her foot (bazaar.js). */
export const childNeedsShoe = (g) => Boolean(g.flag('childSeen')) && carrying(g);
/** On the way back through the town, when the bell has rung (shard and shop: ending.js). */
export const twoShoes = (g) => (shoe(g) !== 'foot' ? [] : [
    { art: 'window-candle', sound: 'footsteps', content: `Somebody small runs into you from behind, and says sorry, and is gone. She has got two plaits, and a shawl that is too big for her, and two shoes. She runs down the lane along the wall, as fast as she can. At the end of it there is a window with a candle in it, although it is the middle of the day.` }
]);
