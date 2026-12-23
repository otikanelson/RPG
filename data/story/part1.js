/**
 * part1.js - the full script of Part 1: The Shattered Bazaar.
 *
 * Only story lives here. How a scene is played is explained at the top of
 * systems/DialogueEngine.js. Run `node tools/check-story.mjs` after editing: it finds
 * dead links, scenes nobody can reach, and estimates how long the part takes to play.
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';
import { DIFFICULTIES } from '../../systems/BattleCalculations.js';

export const FIRST_SCENE = 'Prologue';

const both = (g) => g.has('crypt_key') && g.has('beast_talisman');
const nextGoal = (g) => (both(g) ? 'Return to the Shard Chamber with the key and the talisman'
    : g.has('crypt_key') ? 'Find the Beast Talisman'
    : g.has('beast_talisman') ? 'Find the Crypt Key in the Chapel of Hours'
    : 'Find the Crypt Key and the Beast Talisman');

/** The bookshop is not on the map: it belongs to the world you leave. */
const SHOP = { name: 'The Last Page', art: VISUAL_ASSETS.LOCATIONS.BOOKSHOP, about: '' };

/** Every scene in Ragnor's cellar: no music, only the fire and the one clock that still runs. */
const SHOP_SOUND = { music: false, ambience: ['fire', 'clock'] };

export const STORY = {
    // =====================================================================
    // PROLOGUE - THE AWAKENED RIFT
    // =====================================================================
    // Your last evening at home. What the player should know by the end of it:
    //   who you are    somebody ordinary on the way home, who left the kitchen light on
    //   why you go in  the last bus is gone and it is raining
    //   what is wrong  this shop was never here before, and it has been expecting you
    // Lines marked PICTURE are waiting for their own picture. Until then they borrow one.
    Prologue: {
        place: SHOP, music: false, ambience: ['rain'], art: 'SHOP_INSIDE',
        texts: [
            { art: 'SHOP_STREET', content: 'You have missed the last bus. It is raining, it is twenty minutes on foot, and you left the kitchen light on this morning. You have been thinking about that light all day.' },
            // Planted here for later: the Soulbrand, Eliza's question about her voice.
            { art: 'SHOP_STREET', content: 'It was your mother\'s rule. Never leave a light on in an empty room. She used to say it on Sunday mornings, with her back to you, over the noise of the kettle. You are a grown adult, and you can still hear exactly how she said it.' },
            { art: 'SHOP_DOOR', content: 'You have walked down this street for years. There is a pharmacy, and then there is a laundrette. Tonight there is a door between them.' },
            { sound: 'bell', content: 'You step into the bookstore to get out of the rain. That is all. You will think about it later, how small a reason it was.' },
            { art: 'SHOP_COUNTER', content: 'The store is called The Last Page. There is nobody behind the counter. A lamp is on, and beside it is a cup of tea, still steaming, with a skin on it as though it has been there for days.' },
            { sound: 'page', content: '"Hello?" you say.\n\nNobody answers. Somewhere behind the shelves, somebody turns a page.' }
        ],
        next: 'BookshopLook'
    },
    BookshopLook: {
        place: SHOP, music: false, ambience: ['rain'], art: 'SHOP_INSIDE',
        texts: (g) => [g.flag('sawCounter') || g.flag('sawShelves') || g.flag('sawWindow')
            ? { sound: 'page', content: 'The rain has not let up. Behind the shelves, another page turns.' }
            : 'You only have to wait for the rain.'],
        choices: [
            { text: 'Look behind the counter', next: 'BookshopCounter', when: (g) => !g.flag('sawCounter') },
            { text: 'Take a book from the shelves', next: 'BookshopShelves', when: (g) => !g.flag('sawShelves') },
            { text: 'Look out of the window', next: 'BookshopWindow', when: (g) => !g.flag('sawWindow') },
            { text: 'See who is behind the shelves', next: 'BookshopDesk' }
        ]
    },
    BookshopCounter: {
        place: SHOP, music: false, ambience: ['rain'], art: 'SHOP_COUNTER',
        do: { flags: { sawCounter: true } },
        texts: [
            'Beside the tea there is a saucer full of buttons. Shirt buttons, coat buttons, and small ones shaped like ducks. The one on top still has its thread.',
            'A card leans against the lamp. It says [[Back soon]], in small, patient handwriting. The card has gone yellow.',
            'You look at the tea again. There is less of it.'
        ],
        next: 'BookshopLook'
    },
    BookshopShelves: {
        place: SHOP, music: false, ambience: ['rain'], art: 'SHOP_SHELVES',
        do: { flags: { sawShelves: true } },
        texts: [
            { sound: 'page', content: 'It is an ordinary book, about a man who goes to sea. You turn to the end, the way you always do. The last page has been cut out.' },
            'It was done with care, and something very sharp. You try the next book, and the one after it. They all stop in the middle of a sentence.'
        ],
        next: 'BookshopLook'
    },
    BookshopWindow: {
        place: SHOP, music: false, ambience: ['rain'], art: 'NIGHT_BUS',
        do: { flags: { sawWindow: true } },
        texts: [
            'The last bus goes past. It is the one you missed a quarter of an hour ago. Somebody has changed one letter on the sign.',
            'Every seat is taken. Nobody on it is talking, and [[all of them are looking at the shop]].'
        ],
        next: 'BookshopLook'
    },
    BookshopDesk: {
        place: SHOP, music: false, ambience: ['rain'], art: 'SHOP_DESK',
        texts: [
            'There is nobody behind the shelves. There is a desk, and two candles, and one open book. The candles have only just been lit.',
            'The wall above the desk is covered with drawings of circles, one on top of another, as if somebody had been trying for years to get it right.',
            { art: 'BOOK_OPEN', content: 'A pair of glasses is lying on the page. You touch them. They are still [[warm]].' },
            { art: 'BOOK_OPEN', sound: 'page', content: 'The left page is empty. The right page is full, line after line in a small, patient hand, and you have read half of it before you understand that it is a list of [[names]].' },
            { art: 'BOOK_OPEN', content: 'You know some of them. The woman who used to run the pharmacy. A boy from your school, whose family moved away one summer and never said where.' },
            { art: 'BOOK_OPEN', content: 'The last one is yours. [[The ink is still wet.]]' },
            // PICTURE: the shop window with the raindrops stopped in the air
            { art: 'BOOK_GLOWING', ambience: ['drone'], content: 'The rain has stopped. Not the sound of it. [[The rain.]] It is hanging outside the window, every drop, and on the empty page a circle has begun to draw itself.' },
            { art: 'DESK_GLOWING', ambience: ['drone', 'heartbeat'], content: 'Then, one after another, so do all the circles on the wall.' }
        ],
        choices: [
            { text: 'Touch the page', next: 'PrologueTouch', do: { flags: { opened: 'touched' } } },
            { text: 'Close the book', next: 'PrologueShut', do: { flags: { opened: 'shut' } } }
        ]
    },
    PrologueTouch: {
        place: SHOP, music: false, ambience: ['drone'], art: 'BOOK_GLOWING',
        texts: [
            'The paper is warm, the way a chair is warm when somebody has only just left it. Your finger does not stop at the page.',
            'It does not hurt. You will remember being surprised by that.'
        ],
        next: 'Falling'
    },
    PrologueShut: {
        place: SHOP, music: false, ambience: ['drone', 'heartbeat'], art: 'BOOK_CLOSED',
        texts: [
            'You close it, and hold it closed with both hands. You can feel it breathing.',
            { art: 'DESK_GLOWING', sound: 'page', content: 'It waits until you are tired. Then it opens, gently, like a door opened by someone who knows that you are standing behind it.' }
        ],
        next: 'Falling'
    },
    Falling: {
        place: { name: 'Nowhere', art: VISUAL_ASSETS.LOCATIONS.BOOKSHOP, about: '' }, music: false, ambience: ['drone', 'heartbeat'], art: 'VOID',
        texts: [
            'You fall for a long time. There is no wind. There is only the sense of a great many people standing very close to you in the dark, being quiet so as not to frighten you.',
            'You think about the kitchen light. You should have turned it off. You try to hear your mother say so, and it takes you a moment to find her.',
            { voice: '?', content: 'Somewhere above you, or below, a voice is counting. It is in no hurry. "...five. Six. Seven..."' }
        ],
        next: 'Intro'
    },

    // =====================================================================
    // THE TOWN SQUARE
    // =====================================================================
    Intro: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'heartbeat', 'drone'], art: 'IMDALL_PIPE',
        do: { objective: 'Wake up' },
        texts: [
            { art: 'HANDS', voice: '?', content: 'Something is counting. It takes you a while to understand that it is a man, and that he is counting [[you]].' },
            { content: '"...nine. Ten. Ten fingers. Good." He puts your hand down gently, the way you would put down a cup. Ash is falling. Some of it is still warm.' },
            { art: 'SQUARE_BURNING', ambience: ['wind', 'fire', 'heartbeat', 'drone'], voice: "V'ial Imdall", content: '"You were a long time coming up," he says. "I had begun to worry about the light." He is old, and his sleeves are too short for him, and there is something dark under his nails that he keeps meaning to clean.' },
            { content: 'He lays two fingers against your throat, and waits, and listens to something that you cannot hear.\n\n"[[Does it hurt?]]"' }
        ],
        choices: [
            { text: "I can't feel anything", next: 'HeWrites', do: { flags: { difficulty: 'hard' } } },
            { text: 'Only when I breathe', next: 'HeWrites', do: { flags: { difficulty: 'veryHard' } } },
            { text: 'Everywhere', next: 'HeWrites', do: { flags: { difficulty: 'brutal' } } }
        ]
    },
    HeWrites: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'fire', 'drone'], art: 'BOOK_CROSSED',
        texts: [
            { voice: "V'ial Imdall", sound: 'pen', content: '"Mm," he says. He takes a small book out of his sleeve and turns past a great many pages to find one with room on it. The pen scratches for longer than your answer deserved.' },
            { sound: 'thud', content: (g) => `He has written: [[${DIFFICULTIES[g.flag('difficulty')]?.name || 'Hard'}.]]\n\nIt is in ink. It will stay that way until you begin again.` }
        ],
        next: 'mageIntro'
    },
    mageIntro: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'fire'], art: 'IMDALL_PIPE',
        do: { objective: 'Find out where you are' },
        texts: [
            '"[[V\'ial Imdall]]," he says, and it takes you a moment to understand that it is a name. "Keeper of this city. It is mostly ledgers." He looks around for somewhere to sit, and chooses a door that is lying flat in the ash.',
            { art: 'SQUARE_BURNING', content: 'Behind him the town is on fire. It has been on fire for some time. People walk past it carrying buckets. The buckets are empty, and nobody is hurrying.' },
            { art: 'STREET_BURNING', voice: "V'ial Imdall", content: '"[[Beggerit]]," he says. "It burns every few years. You get used to the smell."' },
            { art: 'STREET_BURNING', voice: '?', content: 'A woman with a bucket stops beside you. She looks at your face for a long moment, the way you might look at a coat you used to own. "Another one," she says to him, not unkindly. "Does this one eat?"' },
            '"We shall see," says Imdall, and he smiles at her, and asks after her knee.'
        ],
        choices: [
            { text: 'What happened here?', next: 'avatarDefined' },
            { text: 'Another what?', next: 'avatarDefined', do: { flags: { askedAnother: true } } }
        ]
    },
    avatarDefined: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'fire'], art: 'IMDALL_PIPE',
        texts: [
            { content: '"Avatar," he says. "It is only a word. It means that you are the one on the inside, and not the one on the outside."', when: (g) => g.flag('askedAnother') },
            { content: '"You came in halfway through, I am afraid. That is usual, for an Avatar." He sees your face. "It is only a word. It means that you are the one on the inside, and not the one on the outside."', when: (g) => !g.flag('askedAnother') },
            { art: 'HANDS', ambience: ['wind', 'heartbeat'], content: 'You look at your hands. They are not your hands. There is a scar across the left thumb that you never got. [[You remember how much it bled.]]' },
            { art: 'SQUARE_BURNING', ambience: ['wind', 'fire', 'drone'], voice: "V'ial Imdall", content: '"Something called [[T\'Kr]] came through," he says. "It is not wicked. There is no more mind in it than there is in weather. My grandmother lost a whole street to one like it. It goes by, and afterwards we count who is left."' },
            { art: 'STREET_SNOW_RIFT', voice: "V'ial Imdall", content: '"But this one tore a hole on its way past, and the hole is not closing." He points with the pipe. Over the rooftops, in one narrow place, the ash is falling [[upwards]].' },
            { voice: "V'ial Imdall", art: 'STREET_SNOW_RIFT', content: '"Three [[Arcane Shards]] would do it. The first is in the bazaar, across the town. Bring it to me, and that is a third of the work done."' },
            { sound: 'pen', content: '"And then I go home," you say.\n\n"Mm," says Imdall, and he writes something down.' }
        ],
        choices: [
            { text: 'Whose body is this?', next: 'avatarExplanation', do: { flags: { askedSoul: true } } },
            { text: 'Why me?', next: 'avatarExplanation' }
        ]
    },
    avatarExplanation: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'fire'], art: 'IMDALL_PIPE',
        texts: [
            { content: '"Someone who had finished with it," he says. He says it kindly. He straightens your collar while he says it, and his fingers go straight to the button that is missing.', when: (g) => g.flag('askedSoul') },
            { content: '"You opened the book," he says. "I am sorry. I do wish that there was more to it than that."', when: (g) => !g.flag('askedSoul') },
            '"You can\'t go in there as you are. It would be over very quickly." He puts the pipe down on the door and holds out both of his hands, closed, like an uncle with a sweet.',
            { ambience: ['wind', 'drone'], content: 'He opens them. In the left is a small flame, and it throws no shadow. In the right is a shadow, and there is nothing there to throw it.' },
            '"The [[Soulbrand]]. One of them mends you. One of them feeds. I am not supposed to say which is better." He thinks about it. "People have been upset."'
        ],
        choices: [
            { text: 'Take the light', hint: 'Rift Strike heals you', next: 'SoulbrandLight', do: { flags: { brand: 'light' }, light: 1, sound: 'rift' } },
            { text: 'Take the shadow', hint: 'Rift Strike hits far harder, at a cost', next: 'SoulbrandShadow', do: { flags: { brand: 'shadow' }, shadow: 1, sound: 'rift' } }
        ]
    },
    SoulbrandLight: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'heartbeat', 'drone'], art: 'HANDS_ASH',
        texts: [
            'The flame goes in under the skin and lies down there. For a moment every burn is gone. You can remember your own kitchen on a Sunday morning, every cup, every plate.',
            'Then it passes, and you cannot remember [[which Sunday it was]].',
            { art: 'IMDALL_PIPE', sound: 'pen', content: '"Light," says Imdall, and he writes it down. "Good. That keeps for longer."' }
        ],
        next: 'ImdallLeaves'
    },
    SoulbrandShadow: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind', 'heartbeat', 'drone'], art: 'HAND_BLACK',
        texts: [
            'It takes the fingers first. They go black to the second joint. It is cold, and then it is very cold, and then it is not anything.',
            'You try to think about your own kitchen, to steady yourself. There is only a place [[the shape of a kitchen]].',
            { voice: "V'ial Imdall", sound: 'pen', content: '"Shadow," says Imdall. He turns your hand over, and back again, and looks closely at each finger. "It takes well on you," he says, and he writes it down.' }
        ],
        next: 'ImdallLeaves'
    },
    ImdallLeaves: {
        at: 'TOWN_SQUARE', music: false, ambience: ['wind'], art: 'STREET_SNOW_ASH',
        do: { objective: 'Find the bazaar on the far side of town' },
        texts: [
            { art: 'IMDALL_REACH', content: 'He helps you up. He is stronger than he looks. "The amulet knows the way," he says, and there it is around your neck. It is green in the middle, and the green part is moving. "Eat something, if you find something."' },
            'By the time you can stand without holding on to anything, he is a long way down the road, stepping over things. He is humming. It is a song for getting children to sleep.',
            { art: 'STREET_RUINS', ambience: ['wind', 'drone'], content: 'You have a rusty knife that you do not remember owning. You have two hands that are not yours. It has started to snow, or else it is still only ash.' }
        ],
        choices: [
            { text: 'Walk forward', next: 'wrongDirection' },
            { text: 'Look at the amulet', next: 'rightDirection' }
        ]
    },

    // =====================================================================
    // FINDING THE WAY
    // =====================================================================
    wrongDirection: {
        at: 'ASHEN_ROAD',
        texts: [
            'You walk forward along what you assume to be the street. You have no actual direction, so it is all instinct. Your instincts, it turns out, are from a city with street names.',
            'An hour passes. Then possibly another. The houses thin out into fields, and the fields are black as far as you can see. Whatever happened here did not stop at the town wall.',
            'You are just admitting to yourself that you are lost when something flickers at the edge of your eye. A shadow, low and quick, slips off the road behind you and back towards the houses. There was nothing there to cast it.',
            'If you did not know any better, you would follow it. It is the first thing you have seen move since you got here. On the other hand, it moved like something that wanted to be followed.'
        ],
        choices: [
            { text: 'Follow the shadow', next: 'MonsterBattle', do: { flags: { brave: true } } },
            { text: 'Keep moving forward', next: 'Dehydration' }
        ]
    },
    Dehydration: {
        at: 'ASHEN_ROAD',
        do: { health: -15 },
        texts: [
            'You give the shadow a hard sideways look and keep walking. It seems like the mature decision for almost an hour.',
            'By then your lips have split and you are cursing Imdall under your breath, wondering what he expected of you with so little to go on. That is when you remember that he did mention the amulet. It finds people. Presumably it also finds places.',
            'You reach a fork in the road. Both sides look like they lead to nowhere, and one of the nowheres is starting to tilt.',
            'There is a figure ahead, dark against the haze. You try to say "help". What comes out is mostly dust. You take three steps towards it, and the ground comes up to save you the trouble of a fourth.'
        ],
        next: 'Rescue'
    },
    Rescue: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        do: { heal: 'full', flags: { metEliza: true, rescued: true } },
        texts: [
            { art: 'RAGNOR_BACKROOM', content: 'The world comes back in pieces. A ceiling hung with dead flowers. Something boiling. Two fingers on the inside of your wrist, and somebody counting under their breath.' },
            '"There you are," she says. She has hair the color of autumn leaves, and she has not slept. "I am [[Eliza]]. You were lying in the road. People were stepping over you."',
            { sound: 'glass', content: 'She gives you a cup of water. You drink it, and she watches the whole way down, as if she were not sure that it would stay in.' },
            { show: 'RagnorSmirk', sound: 'pen', content: '"One blanket," says a man in the doorway. He is writing it down. "One cup. One cup of water." Then he looks up. "[[Ragnor]]. It\'s my floor that you were bleeding on."' },
            '"He will not charge you," says Eliza. "He only likes to count things. It helps."'
        ],
        choices: [
            { text: 'Where am I?', next: 'MoreInfo' },
            { text: 'What do you sell here?', next: 'SalesExplanation' }
        ]
    },
    rightDirection: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, ambience: ['wind'],
        texts: [
            { art: 'AMULET', content: 'You hold the amulet up by its chain. The green part swings, and steadies, and goes on pointing the same way when you turn your hand. [[It is a compass.]] You wonder what it thinks is north.' },
            { art: 'STREET_RUINS', content: 'You follow it out of the square and down a crooked lane, stepping over a cartwheel, a birdcage, one small shoe. Nobody moves behind the shutters. You can hear them not moving.' },
            { art: 'RAGNOR_STEPS', sound: 'bell', content: 'There is a sign, too burned to read, and beside it some steps that go down a long way for a shop. At the bottom is a door with light around the edges. You push it, and a bell rings.' },
            { art: 'RAGNOR_CELLAR', ambience: ['fire', 'clock'], content: 'It is a cellar. There are bottles up to the ceiling, and a fire somewhere, and a clock. It takes you a moment to understand why the clock is a comfort. It is the first one that you have heard since you came here.' },
            '"Shut the door," says somebody. "You\'re letting the outside in." The man at the counter is not tall, but he is wide, and there is an axe within reach of either hand. "Buying, or lost?"'
        ],
        choices: [
            { text: 'Lost', next: 'InventoryExplanation' },
            { text: 'Buying', next: 'SalesExplanation' }
        ]
    },
    InventoryExplanation: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        do: { flags: { knowsBody: true } },
        texts: [
            '"Lost," he says. He looks at your face for too long. Then he looks at the pouch on your belt. "I sold that. Good pouch. Holds more than it should. I sold it to whoever you were [[before]]."',
            { art: 'ARMOURED_MAN', voice: 'The armoured man', content: '"Sit," says another voice. You had taken it for a suit of armour that somebody had propped up by the wall. It is playing cards. "Sit, or stand. But not behind me."' },
            { art: 'ARMOURED_MAN', content: 'It turns over a card. There is a second hand of cards on the table, face down, in front of nobody. It seems to be losing.' },
            { show: 'RagnorSmirk', content: '"He came in to wait until the fires went out," says the man at the counter. "I\'m [[Ragnor]]. I don\'t ask what\'s under the helmet, and he doesn\'t ask what\'s in the stew."' }
        ],
        choices: [
            { text: 'You knew who I was before?', next: 'BodyQuestion' },
            { text: 'So what is under the helmet?', next: 'HelmetQuestion', do: { annoy: { Ragnor: 1 }, flags: { askedHelmet: true } } },
            { text: 'What are you selling?', next: 'SalesExplanation' }
        ]
    },
    HelmetQuestion: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, ambience: ['clock'],
        texts: [
            { art: 'ARMOURED_MAN', content: 'The cards stop.' },
            { art: 'ARMOURED_MAN', content: 'Nobody says anything. In the quiet you listen for the sound of him breathing. You listen for quite a long time.' },
            { ambience: ['fire', 'clock'], content: '"I said that I [[don\'t ask]]," says Ragnor. The cards start again.' }
        ],
        next: 'SalesExplanation'
    },
    BodyQuestion: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            'Ragnor wipes a bottle that is already clean. "Knew the face. Not the name. Paid in full and said thank you, so it stuck."',
            '"Bought that knife as well. I said that it was a bad knife. They said it only had to last the week." He puts the bottle back, and turns it until the label faces the wall.',
            '"You\'re not the first to come back in different," he says. "It\'s the shock. That\'s what people say. So I say it too."'
        ],
        next: 'SalesExplanation'
    },
    SalesExplanation: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            { show: 'RagnorSmirk', content: '"Potions, if you mean to get hurt. Leather, if you mean to get hurt less. And for thirty gold I\'ll sell you something better than that knife, because I\'m the one who has to look at it."' },
            '"You\'ll be asking about the bazaar next," he says. He is not smiling now. "They all ask about the bazaar. The new ones."'
        ],
        choices: [
            { text: 'Show me what you have', action: 'shop', next: 'ShopFirstVisit' },
            { text: 'What about the bazaar?', next: 'Info' },
            { text: 'And if I just took something?', next: 'Threat', do: { annoy: { Ragnor: 2 }, shadow: 1, flags: { threatened: true } } }
        ]
    },
    Threat: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, ambience: ['clock'],
        texts: [
            { art: 'ARMOURED_MAN', content: 'The cards stop.' },
            '"You could," says Ragnor. He does not reach for either of the axes. He only looks tired. "People have. We put them out in the lane afterwards, and in the morning somebody has always been and [[tidied them away]]."',
            { sound: 'thud', content: 'He takes the big axe down from its hook on the wall and puts it under the counter, where you can\'t see it. "Now then," he says. "The bazaar."' }
        ],
        next: 'Info'
    },
    MoreInfo: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: [
            '"This is Beggerit," says Eliza. "What is left. There used to be lanterns across every street. My brother and I used to count them on the way home."',
            { show: 'MerchantRagnor', content: '"Then [[T\'Kr]] came through," says Ragnor. "Went over us the way a cart goes over a frog. I don\'t think it knew. There was one in my grandfather\'s time as well. You sweep up."' },
            '"Most people got out. Not all of them." She folds a cloth in half, and then in half again, until it will not go any smaller. "The Keeper is writing everybody down. He has been very kind about it. He came here himself."'
        ],
        choices: [
            { text: 'Show me what you have', action: 'shop', next: 'ShopFirstVisit' },
            { text: "I'm looking for the bazaar", next: 'Info' }
        ]
    },
    ShopFirstVisit: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            { art: 'COINS', sound: 'pen', content: 'Ragnor writes it in the ledger. There are three kinds of handwriting on the page. One of them is round, and careless, and it stops halfway down.' },
            'He sees you looking, and shuts the book. "The bazaar," he says. "You\'d better hear it from her."'
        ],
        next: 'Info'
    },
    Info: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        do: { flags: { metEliza: true } },
        texts: [
            { art: 'RAGNOR_BACKROOM', content: 'A young woman is standing in the door of the back room with her arms full of herbs. You do not know how long she has been there. "My daughter," says Ragnor, much more quietly. "[[Eliza]]."', when: (g) => !g.flag('rescued') },
            '"The bazaar did not burn," says Eliza. "That is the strange part. When the sky tore, the market clock began to strike, and it never finished. Everybody who was in there is [[still]] in there. Standing up. With their eyes open."',
            { art: 'HERBS', content: '"You can walk in. You can touch their faces. They are warm." She has been grinding something in a bowl while she talks. There is nothing left in it but dust, and she goes on grinding.' },
            '"My brother went out for bread. His name is [[Tobin]]. He has a red scarf, because I made him wear it."',
            { show: 'MerchantRagnor', content: '"She\'d go herself if I didn\'t lock the door," says Ragnor. "So I lock the door. She hasn\'t forgiven me. I\'d think less of her if she had."' },
            'Eliza unrolls a sheet of stained parchment on the counter, and holds the corners down with both hands. "This was his. Every street in Beggerit. It is yours, if you will look for him."'
        ],
        next: 'InfoChoice'
    },
    TobinLike: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        do: { flags: { askedTobin: true } },
        texts: [
            '"He gives things away," says Eliza. "He gave my winter boots to a man who already had boots. I asked him why, and he said that the man had looked at them."',
            { show: 'RagnorSmirk', content: '"He gave away a barrel of my nails," says Ragnor. "One at a time. To children. He told them that they were seeds."' },
            '"He hums when he is frightened," says Eliza. "He doesn\'t know that he does it." She stops. You can see her listening, and you can see her notice that she is doing it. "It is very quiet in there," she says.'
        ],
        next: 'InfoChoice'
    },
    KeeperAsk: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        do: { flags: { askedKeeper: true } },
        texts: [
            '"He was the first to come," says Eliza. "It was the week after it happened. He sat with me for a whole afternoon. He wanted to know everything about Tobin. What he liked, and what he was afraid of. Nobody else had asked."',
            { show: 'MerchantRagnor', content: '"He paid for his tea," says Ragnor. From him, that seems to be the highest praise there is.' }
        ],
        next: 'InfoChoice'
    },
    InfoChoice: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: ['The map lies on the counter between you. She has not let go of the corners.'],
        choices: [
            { text: 'What is he like, your brother?', next: 'TobinLike', when: (g) => !g.flag('askedTobin') },
            { text: 'Does the Keeper know about him?', next: 'KeeperAsk', when: (g) => !g.flag('askedKeeper') },
            { text: "I'll find him. I promise", next: 'TakeMap', do: { flags: { promise: true }, light: 1 } },
            { text: "I'll keep an eye out", next: 'TakeMap' },
            { text: 'What is it worth to you?', next: 'TakeMapPaid', do: { shadow: 1, gold: 20, annoy: { Ragnor: 1, Eliza: 1 }, flags: { greedy: true } } }
        ]
    },
    TakeMapPaid: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            { art: 'COINS', sound: 'coins', content: 'Ragnor counts out twenty gold, one coin at a time. It takes him a long while, because he does not look at the coins. He looks at you.' },
            '"There," he says. "Now we both know."'
        ],
        next: 'TakeMap'
    },
    TakeMap: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        do: {
            discover: ['ASHEN_ROAD', 'TOWN_SQUARE', 'MERCHANTS_SHOP', 'DARK_ALLEY', 'DROWNED_LANTERN', 'BAZAAR_STREETS'],
            objective: 'Go through the Dark Alley to reach the bazaar', items: [['minor_health', 1]], flags: { hasMap: true }
        },
        texts: [
            'The map is covered in round, careless handwriting: which doors stick, which dogs bite, which grandmothers will try to feed you. Somebody has gone over it afterwards, in ink, and crossed out some of the grandmothers.',
            '"The scroll at the top of your sight will open it," says Eliza. "If a place is marked, you can walk to it. The [[Drowned Lantern]] is safe, if you have to sleep. The fire there has not gone out. We don\'t know who is feeding it."',
            { sound: 'glass', content: '"The only way into the bazaar now is through the alley." She gives you a potion, and closes your fingers around it. "Something has moved in there. It doesn\'t like lamps."', when: (g) => !g.flag('beastSlain') },
            { sound: 'glass', content: '"The only way into the bazaar is through the alley. It has been quieter." She looks at the fresh cuts on your hands. She gives you a potion, and she does not ask.', when: (g) => g.flag('beastSlain') }
        ],
        next: 'ElizaTable'
    },
    ElizaTable: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND, art: 'EMPTY_CHAIR',
        texts: [
            'There is a table in the back room, laid for three. There are three candles on it, and somebody has lit two.',
            { voice: 'Eliza', content: '"He will be hungry," says Eliza, when she sees you looking.' }
        ],
        choices: [
            { text: 'Say nothing', next: 'ElizaAsks' },
            { text: 'Sit down in the empty chair', next: 'ChairTaken', do: { annoy: { Eliza: 1 }, flags: { satInChair: true } } }
        ]
    },
    ChairTaken: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND, art: 'EMPTY_CHAIR',
        texts: [
            'It is only a chair. You are tired. You sit down in it, and the seat is [[warm]].',
            { voice: 'Eliza', sound: 'glass', content: 'Eliza takes the plate away from in front of you without a word. She washes it, although there was nothing on it, and she dries it for a very long time.' }
        ],
        next: 'ElizaAsks'
    },
    ElizaAsks: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: [
            '"May I ask you something? It is not for me." She looks at her hands. "The Keeper likes us to ask the new ones. For his records."',
            '"Do you remember your mother\'s voice?"'
        ],
        choices: [
            { text: 'Yes, Every word. Why?', next: 'ElizaAnswered', do: { nudge: 0.04, flags: { voiceAnswer: 'Every word' } } },
            { text: 'What? I hear a sound maybe, but not words', next: 'ElizaAnswered', do: { flags: { voiceAnswer: 'The sound, but not the words' } } },
            { text: 'No? My mother? What do you mean?', next: 'ElizaAnswered', do: { nudge: -0.04, flags: { voiceAnswer: 'No' } } }
        ]
    },
    ElizaAnswered: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: [
            { sound: 'pen', content: '"Thank you," says Eliza. She writes it on a scrap of paper, folds it very small, and puts it in a jar with the others. It is a large jar.' }
        ],
        next: 'Supper'
    },
    // ---------- supper: nobody leaves without it. Who tells you what depends on how you have behaved. ----------
    Supper: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: (g) => [
            g.annoyed.Ragnor >= 2
                ? { sound: 'thud', content: 'Ragnor comes through with a pot, and puts it down hard enough to make the candles jump. "She says you\'re to eat," he says. He gives you the chipped bowl. You can see that there are bowls which are not chipped.' }
                : { show: 'RagnorSmirk', sound: 'thud', content: 'Ragnor comes through with a pot, and puts it down hard enough to make the candles jump. "You\'ll eat," he says. "Nobody goes up that alley hungry. If it has to be a last meal, I won\'t have it said that it was small."' },
            { art: 'ARMOURED_MAN', content: g.flag('askedHelmet')
                ? 'The armoured man is given a bowl as well. He turns his chair to the wall before he starts. You hear the spoon knock against metal, once, as if he had forgotten that it would.'
                : 'The armoured man is given a bowl as well. He says thank you, and he does not touch it. The next time that you look, it is empty.' },
            { art: 'EMPTY_CHAIR', content: g.flag('satInChair')
                ? 'Eliza has set a fourth place for you. It is as far away from the empty chair as the table will allow.'
                : 'Eliza fills a bowl for the empty chair too. It stands there and goes cold, and nobody mentions it.' }
        ],
        choices: [
            { text: 'What was it like here, before?', next: (g) => (g.annoyed.Eliza >= 2 ? 'LanternRefused' : 'LanternStory') },
            { text: 'Has this ever happened before?', next: (g) => (g.annoyed.Ragnor >= 2 ? 'PriceStory' : 'VossStory') },
            { text: 'Eat, and say nothing', next: 'SilentSupper' }
        ]
    },
    SilentSupper: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, art: 'EMPTY_CHAIR',
        texts: [
            'So you eat. It is hot, and it is mostly turnip. Four spoons, one clock. Nobody says anything, and after a while it turns into a sort of contest.',
            { voice: 'Ragnor', content: 'Ragnor loses. "All right," he says, and he puts down his spoon. "All right. If nobody else is going to talk, I will."' }
        ],
        next: (g) => (g.annoyed.Ragnor >= 2 ? 'PriceStory' : 'VossStory')
    },

    // Eliza's story. The lamplighter matters later; nobody here knows that.
    LanternStory: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        do: { flags: { heardLantern: true } },
        texts: [
            '"It was lighter," says Eliza. She thinks about it. "There were forty-one lanterns between the school and this door. Tobin counted them out loud every evening, and if he lost count we had to go back to the first one and start again."',
            '"There was a man who lit them. Everybody called him Wick. I don\'t think that anybody ever asked him what his name was. He had a pole that was taller than the houses, and he said good evening to every lamp. Not to us. To the lamps."'
        ],
        choices: [
            { text: 'Did Tobin really lose count?', next: 'LanternTobin' },
            { text: 'What happened to Wick?', next: 'LanternWick' }
        ]
    },
    LanternTobin: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: [
            '"No," says Eliza. "He could count perfectly well." She smiles at her bowl. "It was the winter that our mother died. He had worked out that for as long as we were still walking home, we had not got there yet. And if we had not got there yet, then it had not happened."',
            '"Wick knew. He used to stand at the last lamp with his pole, and scratch his head, and pretend that he had forgotten how to light it. He would let us go round three times. He must have been so cold."',
            { show: 'MerchantRagnor', content: 'Ragnor gets up to see to the fire. The fire does not need seeing to. He is there for some time.' }
        ],
        next: 'SupperMore'
    },
    LanternWick: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: [
            '"He had done about half of them when the sky tore," says Eliza. "I was at the window. I saw him look up at it. He looked for quite a long time. And then he picked up his ladder, and he went on to the next lamp."',
            '"Father shouted to him to come in. He said that the dark was no excuse." She turns her spoon over, and then back. "We found the ladder."',
            { art: 'RAGNOR_STEPS', ambience: ['wind', 'clock'], content: 'Outside, at the far end of the lane, something makes a small, soft sound, like a breath. The line of light under the door gets a little weaker.' }
        ],
        next: 'SupperMore'
    },
    LanternRefused: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND, ambience: ['clock'],
        do: { flags: { heardLantern: true } },
        texts: [
            '"It was lighter," says Eliza.',
            'You wait for the rest of it. She looks at you, quite politely, until you understand that there is a rest of it, and that you are not going to be told.'
        ],
        next: 'SupperMore'
    },

    // Ragnor's story, if he can stand you.
    VossStory: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        do: { flags: { heardRagnor: true } },
        texts: [
            '"Once," says Ragnor. "In my grandfather\'s time. A smaller one. It only took the one street, and everybody left. Sensible. Everybody but a woman called Marta Voss."',
            '"Her husband had been out at the well when it went over. And she\'d told him that she would keep his supper warm. So she stayed, and she kept it warm. A week. A month."',
            '"Then one night there\'s a knock at the door, and it\'s him. Same coat. Same boots. He sits down, and he eats, and he says that it\'s very good."'
        ],
        choices: [
            { text: 'She must have been happy', next: 'VossHappy' },
            { text: 'Was it really him?', next: 'VossReally' }
        ]
    },
    VossHappy: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            { show: 'RagnorSmirk', content: '"She was. That\'s the thing. My grandfather went by there every evening, and he said that you never saw a happier house."' },
            '"It was only the supper," he says. "It was turnips. Her husband couldn\'t stand turnips, the whole street knew it. And this one ate them every night for a month, and said that they were very good."'
        ],
        next: 'VossEnd'
    },
    VossReally: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            '"Same face. Same voice. Knew where the spoons were." He looks at you, and then he looks at something else. "But he\'d ask her things. What did we eat at the wedding? What did my mother call me? Just in passing. Like a man going through his own pockets."'
        ],
        next: 'VossEnd'
    },
    VossEnd: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            '"So what happened?" you say.\n\n"Nothing happened," says Ragnor. "They lived there for forty years. She buried him, and she cried like anybody."',
            '"My grandfather asked her about it, right at the end. He said, Marta, did you never know? And she said, of course I knew. She said, he was polite, and he came home. The other one never did either."',
            { art: 'EMPTY_CHAIR', ambience: ['clock'], content: 'Nobody looks at the empty chair. You can hear all of them not looking at it.' }
        ],
        next: 'SupperMore'
    },

    // Ragnor's other story, for people he can't stand.
    PriceStory: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        do: { flags: { heardRagnor: true } },
        texts: [
            '"There was a boy who came in here once," says Ragnor. He is not telling it to you. He is telling it to the pot. "Clean boy. Nice manners. He wanted to know what everything cost. Not to buy it. Only to know."',
            '"The lamp. The bread. The door. So I told him, and he wrote it all down. Then he asked me what the dog cost. Then he asked me what I cost."'
        ],
        choices: [
            { text: 'What did you say?', next: 'PriceSaid' },
            { text: 'Is this about me?', next: 'PriceMe' },
            { text: "I'm sorry for how I spoke", next: 'PriceSorry', do: { light: 1, flags: { apologised: true } } }
        ]
    },
    PriceSaid: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: ['"I said, more than you\'ve got. And he thanked me, and bought one candle, and he went. I have never been so glad to see somebody\'s back."'],
        next: 'PriceEnd'
    },
    PriceMe: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: ['"It\'s about a boy," says Ragnor. "I said so at the beginning." He scrapes the bottom of the pot for a while. It is a very unpleasant noise, and he does not hurry.'],
        next: 'PriceEnd'
    },
    PriceSorry: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: ['Ragnor looks at you properly, for the first time in a while. "I know you are," he says. "It\'s easy to be sorry with a spoon in your hand. The axe stays under the counter." But he fills your bowl again, up to the chip.'],
        next: 'PriceEnd'
    },
    PriceEnd: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, ambience: ['clock'],
        texts: [
            { art: 'COINS', sound: 'coins', content: '"In the morning the dog was gone," says Ragnor. "And there was money on the step. I counted it. Then I counted it again."' },
            '"It was exactly right," he says.'
        ],
        next: 'SupperMore'
    },

    SupperMore: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND, art: 'RAGNOR_BACKROOM',
        texts: (g) => [g.flag('heardLantern') && g.flag('heardRagnor')
            ? 'The pot is empty. The candles have burned down, and somebody ought to say something, and nobody does.'
            : 'For a while there are only the spoons. The pot is not quite empty yet, and nobody seems to be in a hurry to go back to the front of the shop.'],
        choices: [
            { text: 'What was it like here, before?', next: (g) => (g.annoyed.Eliza >= 2 ? 'LanternRefused' : 'LanternStory'), when: (g) => !g.flag('heardLantern') },
            { text: 'Has this ever happened before?', next: (g) => (g.annoyed.Ragnor >= 2 ? 'PriceStory' : 'VossStory'), when: (g) => !g.flag('heardRagnor') },
            { text: 'Help to clear the table', next: 'SupperHelp', do: { light: 1 } },
            { text: 'Get up and leave the bowl', next: 'SupperLeave' }
        ]
    },
    SupperHelp: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: (g) => (g.annoyed.Eliza || g.annoyed.Ragnor ? [
            { sound: 'glass', content: 'You carry the bowls to the basin. Eliza lets you. She washes, and you dry, and she does not say anything, but she does move over to make room.' }
        ] : [
            { sound: 'glass', content: 'You carry the bowls to the basin. She washes, and you dry. She stops at the one that nobody ate from, and holds it under the water for longer than it needs.' },
            { do: { items: [['minor_health', 1]] }, content: '"The others never stayed until the end of the meal," she says. "They were always in such a hurry to be brave." She dries her hands, and takes a small bottle off the shelf, and puts it in your pocket herself.' }
        ]),
        next: 'ShopHub'
    },
    SupperLeave: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, art: 'EMPTY_CHAIR',
        texts: ['You get up. Behind you, somebody picks up your bowl, and puts it down inside the one that nobody ate from. They fit together perfectly. They are from the same set.'],
        next: 'ShopHub'
    },

    // ---------- the armoured man's card game (once) ----------
    CardGame: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, art: 'ARMOURED_MAN',
        do: { flags: { playedCards: true } },
        texts: (g) => [
            { voice: 'The armoured man', content: 'You sit down on the other side of his table, in front of the second hand of cards. He does not look up. "Those are not yours," he says. And then, after some time, "But you may hold them."' },
            'They are good cards. Whoever they were dealt to was winning.',
            ...(g.flag('askedHelmet') ? [{ voice: 'The armoured man', content: '"You asked him what is under the helmet," says the armoured man. "Nobody asks. They ask each other. You are the first one who said it where I could hear."' }] : [])
        ],
        choices: [
            { text: 'Play the highest card', next: 'CardsHigh' },
            { text: 'Play the lowest card', next: 'CardsLow', do: { light: 1 } },
            { text: 'Whose cards are these?', next: 'CardsWhose' }
        ]
    },
    CardsHigh: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, art: 'ARMOURED_MAN',
        texts: [
            { voice: 'The armoured man', content: '"Yes," he says. "That is what he would have done. He always spent everything at once." He turns over a card of his own. It is a three.' },
            { sound: 'coins', do: { gold: 8 }, content: 'He counts eight coins out of a gauntlet, and pushes them across the table with one finger. "He would not have thanked me either," he says, before you can.' }
        ],
        next: 'CardsEnd'
    },
    CardsLow: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, art: 'ARMOURED_MAN',
        texts: [
            { voice: 'The armoured man', content: 'He looks at the card for a long time. "He never did that," he says. "Eleven years, and he never once let me win."' },
            'His shoulders have begun to move. There is no sound coming out of the helmet, so you can\'t tell which one it is, laughing or the other thing. You decide not to ask.'
        ],
        next: 'CardsEnd'
    },
    CardsWhose: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, art: 'ARMOURED_MAN',
        texts: [
            { voice: 'The armoured man', content: '"We were on the gate," he says. "The two of us. Eleven years. When it went over, he was standing about as far away from me as you are now."' },
            { voice: 'The armoured man', content: '"There was not very much to bury. So I dealt him in."' }
        ],
        next: 'CardsEnd'
    },
    CardsEnd: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND, ambience: ['clock'], art: 'ARMOURED_MAN',
        texts: [
            { voice: 'The armoured man', content: '"I have not taken it off since then," he says. He touches the side of the helmet, very lightly, the way you would touch a sleeping animal. "I am not hiding anything. I am only afraid that it would come off [[too easily]]."' },
            'He holds out his hand for the cards. When you give them back to him you notice that he does not add them to his own. He squares them up, and lays them face down in front of nobody, and waits for them to take their turn.'
        ],
        next: 'ShopHub'
    },
    ShopHub: {
        at: 'MERCHANTS_SHOP', hub: true, show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: (g) => [
            // How they feel about you comes first; otherwise, what has happened.
            g.annoyed.Ragnor >= 2 ? 'There is an empty hook on the wall where the big axe used to hang. Ragnor sees you looking. "Sold," he says. You both know that nobody else has been in.'
                : g.annoyed.Eliza >= 2 ? { art: 'RAGNOR_BACKROOM', content: 'Somebody has moved the strong potions to the top shelf, behind the lamp oil. Eliza is in the back room with the door half shut. She does not come out.' }
                : g.annoyed.Ragnor === 1 ? '"You again," says Ragnor, without looking up. "The shelves haven\'t moved."'
                : g.flag('bazaarSeen') ? { show: 'RagnorSmirk', content: '"You\'ve been inside," says Ragnor. It isn\'t a question. "You\'re walking like them. Like you\'re waiting to be allowed." He pushes the good chair towards you with his foot.' }
                : g.tally.fights > 2 ? { show: 'RagnorSmirk', content: 'Ragnor looks you up and down and counts your limbs. "Still four," he says. "Good. Dead customers never come back. Mostly."' }
                : { art: 'RAGNOR_CELLAR', content: 'The fire ticks, and the clock ticks, and now and then a card is turned over. Ragnor pretends to read his ledger. Eliza pretends that she is not watching the door.' }
        ],
        choices: [
            { text: 'Browse the shelves', hint: 'Weapons, armor, potions', action: 'shop' },
            { text: 'Talk to Eliza', next: 'ElizaTalk' },
            { text: 'Sit with the armoured man', next: 'CardGame', when: (g) => !g.flag('playedCards') },
            { text: 'Any advice for a fight?', next: 'RagnorAdvice' },
            { text: 'Leave the shop', next: (g) => (g.annoyed.Ragnor >= 3 && !g.flag('sleepAnswer') ? 'RagnorAsks' : 'LeavingShop') }
        ]
    },
    RagnorAdvice: {
        at: 'MERCHANTS_SHOP', show: 'RagnorSmirk', ...SHOP_SOUND,
        texts: [
            '"Advice is free. Good advice is on the second shelf." He relents. "All right. Whatever wants to kill you will show you how, first. A big swing, you [[block]]. A sharp point, you [[parry]]. Anything wide, get out of the way of it."',
            '"Same with their guards. Hard ones want a heavy hand. Slanted ones want a deep thrust. If it goes to smoke on you, be [[quick]]. And change your footing. I\'ve buried three men who only knew the one stance, and I liked two of them."'
        ],
        next: 'ShopHub'
    },
    ElizaTalk: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND,
        texts: (g) => (g.flag('tobin') === 'saved' ? [
            'You tell her. The red scarf, the beam, how you dragged him clear of it. That he is still frozen, but he is safe, and he is warm, and he had the bread.',
            { art: 'ELIZA_STANDING', do: { annoy: { Ragnor: -9, Eliza: -9 } }, content: 'She laughs, with both hands over her mouth, and it takes her a while to stop. "Of course he had the bread," she says. "He is so [[stupid]]." It is the first time that you have seen her face with nothing in front of it.' }
        ] : g.flag('tobin') === 'robbed' ? [
            { content: 'She asks if you have seen him. You say that it is a big bazaar. Tobin\'s coins are very heavy in your pouch, and you have the odd feeling that she can hear them.', do: g.flag('elizaHeard') ? {} : { annoy: { Eliza: 2 }, flags: { elizaHeard: true } } },
            '"Yes," says Eliza, after a moment. "I suppose it is."'
        ] : g.flag('tobin') === 'left' ? [
            'You tell her that you saw him. You tell her that he looked peaceful. You do not tell her about the beam.',
            '"But he was all right?" she says. You say that nothing can happen to him while the clock is stopped. It is perfectly true, and you leave very quickly.'
        ] : [
            { art: 'ELIZA_GRIEF', content: 'You find her at the table with her face in her hands. When she hears you she takes them away, and she is smiling. It is a good smile. You would have believed it.' },
            '"He is nineteen," she says. "He thinks that he is a poet. He is not a poet. He rhymed \'heart\' with \'cart\' four times in one verse, and I told him so. That was the last thing I told him."',
            '"The scarf is red. Please just look for the red."'
        ]),
        choices: (g) => (g.flag('tobin') || g.flag('saidDead') ? undefined : [
            { text: 'I will look for the red', next: 'ShopHub' },
            { text: 'He is probably dead, Eliza', next: 'ElizaCold', do: { annoy: { Eliza: 2 }, shadow: 1, flags: { saidDead: true } } }
        ]),
        next: 'ShopHub'
    },
    ElizaCold: {
        at: 'MERCHANTS_SHOP', show: 'Eliza', ...SHOP_SOUND, ambience: ['clock'],
        texts: [
            'She does not cry. She nods, slowly, as if you had told her the price of something.',
            { art: 'EMPTY_CHAIR', voice: 'Eliza', content: '"I would like you to go and stand in the other room now," she says. On the table behind her, one of the two candles has gone out.' }
        ],
        next: 'ShopHub'
    },
    // Only when he has had enough of you. It sounds like an insult, and it is one of the quiet questions.
    RagnorAsks: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: ['You are halfway to the door when he says it, to the ledger and not to you.\n\n"How do you sleep at night?"'],
        choices: [
            { text: 'Like the dead', next: 'RagnorNods', do: { nudge: 0.04, flags: { sleepAnswer: 'Like the dead' } } },
            { text: "I don't think I do", next: 'RagnorNods', do: { flags: { sleepAnswer: "I don't think I do" } } },
            { text: 'I dream about a kitchen', next: 'RagnorNods', do: { nudge: -0.04, flags: { sleepAnswer: 'I dream about a kitchen' } } }
        ]
    },
    RagnorNods: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [{ sound: 'pen', content: 'He had not expected an answer. He looks at you for a moment, and then he writes it down, in the column where he keeps what people owe. "Mind the third step," he says.' }],
        next: 'LeavingShop'
    },
    LeavingShop: {
        at: 'MERCHANTS_SHOP', hub: true, show: 'place', music: false, ambience: ['wind'], art: 'RAGNOR_STEPS',
        texts: (g) => [
            g.flag('beastSlain') ? 'You climb the steps back up to the street, and you hear him lock the door behind you. The alley is only a doorway now, and beyond it is the bazaar.'
                : 'You climb the steps back up to the street, and you hear him lock the door behind you. The lane bends once and then narrows into the alley. There is a lamp at the entrance. As you watch, something inside reaches out and gently puts it out.'
        ],
        choices: [
            { text: 'Enter the Dark Alley', next: 'MonsterBattle', when: (g) => !g.flag('beastSlain') },
            { text: 'Go through to the bazaar', next: (g) => (g.flag('bazaarSeen') ? 'BazaarHub' : 'BazaarExploration'), when: (g) => g.flag('beastSlain') },
            { text: 'Open the map', hint: 'Travel anywhere you know', action: 'map' },
            { text: 'Go back inside', next: 'ShopHub' }
        ]
    },

    // =====================================================================
    // THE DARK ALLEY - first battle
    // =====================================================================
    MonsterBattle: {
        at: 'DARK_ALLEY', show: 'place',
        texts: [
            { content: 'You follow it all the way back into town, around a corner and into an alley barely wider than your shoulders. It is a dead end. You realize, slightly late, that this was the whole idea.', when: (g) => g.flag('brave') && !g.flag('hasMap') },
            { content: 'You start down the alley. The walls lean in until there is only a strip of grey sky left, and then not even that.', when: (g) => g.flag('hasMap') },
            'A shriek cuts through the sound of your footsteps. It comes from in front of you, and then from behind you, and then from your own shadow.',
            { show: 'Shadow Beast', content: 'The dark at the end of the alley stands up. It has red eyes, too many of them, and they all find you at once.' },
            { show: 'Shadow Beast', content: 'What exactly were you thinking? You pat yourself down for anything that could help. One rusty knife. Two potions. An amulet that has started to hum.' }
        ],
        choices: [{ text: 'Fight', battle: { monster: 'Shadow Beast', win: 'ShadowBeastDefeated' } }]
    },
    ShadowBeastDefeated: {
        at: 'DARK_ALLEY', show: 'place',
        do: { flags: { beastSlain: true }, achievement: { id: 'first_blood', name: 'Afraid of Nothing', text: 'Defeated the Shadow Beast.' } },
        texts: [
            'The beast comes apart into wisps, and the wisps go out one by one like candles. Your hands are shaking. They are not even your hands, and they are shaking.',
            'The alley is brighter now. There are chalk drawings on the wall, a hopscotch grid on the ground. Children used to play here. That bothers you more than the monster did.',
            'At the back, half hidden by crates, you notice something you could swear was not there before: a scrap of paper, pinned to the brick with a needle. It says, in small and very neat handwriting: [[Good. Again.]]'
        ],
        choices: [
            { text: 'Keep the note', next: (g) => (g.flag('hasMap') ? 'AlleyExit' : 'AlleyToShop'), do: { flags: { note: true } } },
            { text: 'Tear it up', next: (g) => (g.flag('hasMap') ? 'AlleyExit' : 'AlleyToShop') }
        ]
    },
    AlleyToShop: {
        at: 'DARK_ALLEY',
        texts: [
            'On the other side of the crates there is a lane, and in the lane there is a lit window with a painted sign above it. The amulet tugs towards it like a dog that has smelled dinner.',
            'You could go straight on. But you are bleeding on a borrowed body, and your entire plan so far has been "walk forward". A door with a light behind it seems like an improvement.'
        ],
        next: 'rightDirectionShort'
    },
    rightDirectionShort: {
        at: 'MERCHANTS_SHOP', show: 'MerchantRagnor', ...SHOP_SOUND,
        texts: [
            { art: 'RAGNOR_STEPS', sound: 'bell', content: 'The steps go down a long way for a shop. You leave a handprint on the wall at every one of them. At the bottom there is a door with light around the edges, and a bell.' },
            'The man at the counter is not tall, but he is wide. He looks at the blood, and the knife, and the state of your sleeves. "You\'ve met the alley," he says. "Shut the door. Buying, or lost?"'
        ],
        choices: [
            { text: 'Lost', next: 'InventoryExplanation' },
            { text: 'Buying', next: 'SalesExplanation' }
        ]
    },
    AlleyExit: {
        at: 'DARK_ALLEY', hub: true,
        texts: ['The way ahead is clear. At the far end of the alley there is an arch, and under the arch the light is wrong. It is evening light, thick and gold, and it is not evening.'],
        choices: [
            { text: 'Step through the arch', next: 'BazaarExploration' },
            { text: 'Search the alley first', next: 'AlleySearch', when: (g) => !g.flag('alleySearched') },
            { text: 'Open the map', hint: 'Go back and prepare', action: 'map' }
        ]
    },
    AlleySearch: {
        at: 'DARK_ALLEY',
        do: { flags: { alleySearched: true }, items: [['minor_health', 1]], gold: 12 },
        texts: ['Behind the crates you find a satchel with a broken strap. Whoever dropped it was running. Inside there is a potion, twelve gold and half a letter that begins, "Dear Mother, please don\'t worry".'],
        next: 'AlleyExit'
    },
    AlleyRevisit: {
        at: 'DARK_ALLEY', hub: true,
        texts: ['The alley is only an alley now. Somebody has added a square to the hopscotch grid. You decide not to think about who.'],
        choices: [
            { text: 'Go through to the bazaar', next: (g) => (g.flag('bazaarSeen') ? 'BazaarHub' : 'BazaarExploration') },
            { text: 'Search behind the crates', next: 'AlleySearch2', when: (g) => !g.flag('alleySearched') },
            { text: 'Open the map', action: 'map' }
        ]
    },
    AlleySearch2: {
        at: 'DARK_ALLEY',
        do: { flags: { alleySearched: true }, items: [['minor_health', 1]], gold: 12 },
        texts: ['A satchel with a broken strap, a potion, twelve gold, and half a letter that begins, "Dear Mother, please don\'t worry". You put the letter back where it was.'],
        next: 'AlleyRevisit'
    },

    // =====================================================================
    // SIDE PLACES
    // =====================================================================
    RoadRevisit: {
        at: 'ASHEN_ROAD', hub: true,
        texts: (g) => [g.flag('roadCache') ? 'The road is still long and still empty. The signpost still points at nothing. You have the feeling that if you walked far enough you would arrive back where you started, and that somebody would be taking notes.'
            : 'The road out of Beggerit runs between black fields to a signpost with its arms burned off. Someone has tied a bundle to it, high up, the way you would leave something for a friend who was late.'],
        choices: [
            { text: 'Take down the bundle', next: 'RoadCache', when: (g) => !g.flag('roadCache') },
            { text: 'Go back to the square', next: 'SquareRevisit' },
            { text: 'Open the map', action: 'map' }
        ]
    },
    RoadCache: {
        at: 'ASHEN_ROAD',
        do: { flags: { roadCache: true }, items: [['elixir_of_force', 1]], gold: 10 },
        texts: ['Inside there is an elixir, ten gold, and a note: "Meet me at the ford. If I\'m not there by dark, go without me." The bundle was never opened. You hope that means they went together.'],
        next: 'RoadRevisit'
    },
    SquareRevisit: {
        at: 'TOWN_SQUARE', hub: true,
        texts: (g) => [
            g.flag('trollSlain') ? 'The square is quiet. Ash has already started to fill in the hole, as if the town would rather not talk about it.'
                : g.flag('bazaarSeen') ? 'There is a sound in the square now. Digging. By the melted fountain, on the exact spot where you woke up, something enormous is throwing up ash with both hands.'
                : 'Your own outline is still there in the ash where you woke up. Beside it are two smaller hollows, where he knelt down to count you.'
        ],
        choices: [
            { text: 'Challenge the troll', hint: 'Optional, and dangerous', battle: { monster: 'Rift Troll', win: 'TrollDefeated' }, when: (g) => g.flag('bazaarSeen') && !g.flag('trollSlain') },
            { text: 'Visit the shop', next: 'ShopHub', when: (g) => g.flag('hasMap') },
            { text: 'Open the map', action: 'map' }
        ]
    },
    TrollDefeated: {
        at: 'TOWN_SQUARE',
        do: { flags: { trollSlain: true }, items: [['void_reaver', 1]], achievement: { id: 'troll', name: 'Finders Keepers', text: 'Dug up what the Rift Troll was looking for.' } },
        texts: [
            'You wait until you are sure it is dead. Then you wait a bit longer. Then you climb down into the hole.',
            'There is a sword at the bottom, wrapped in a grey traveling cloak. The blade is dark red and does not quite reflect the sky. [[Void Reaver]], says a voice that might be the amulet. It sounds as though it is remembering a friend.',
            'The cloak still has somebody\'s name stitched in the collar. You can\'t read the language, but you know what it is. It is what you put in a coat so that it finds its way home.',
            'There is a page in the pocket, torn from a very small book. The handwriting is neat. [[Avatar the ninth. Chose light. Reached the chamber. Asked too many questions.]]',
            'You read it several times. Then you count, carefully, what that makes you.'
        ],
        choices: [
            { text: 'Bury the cloak properly', next: 'SquareRevisit', do: { light: 1, flags: { ninth: true, buried: true } } },
            { text: 'Take the sword and go', next: 'SquareRevisit', do: { flags: { ninth: true } } }
        ]
    },
    TavernArrival: {
        at: 'DROWNED_LANTERN',
        do: { flags: { tavernSeen: true } },
        texts: [
            'The Drowned Lantern is warm. That is the first wrong thing. The fire is burning, there is soup on the hook above it, and every chair is pushed back as though the whole room stood up together to look at something outside.',
            { show: 'Erasmus', content: 'One person did not stand up. He sits by the window with a full glass in front of him, a long gaunt man with eyes like lit windows, and he turns his head when you come in. It takes you a moment to understand why that is so frightening. Nothing else in this part of town turns its head.' },
            { show: 'Erasmus', content: '"Sit, sit. The beds are free and so is the soup. My name is [[Erasmus]]." He considers you. "Oh, he has put you in a [[used]] one. That is getting careless."' }
        ],
        choices: [
            { text: 'What do you mean, used?', next: 'ErasmusTalk' },
            { text: "Who is 'he'?", next: 'ErasmusTalk' },
            { text: 'I only came to rest', next: 'TavernHub' }
        ]
    },
    ErasmusTalk: {
        at: 'DROWNED_LANTERN', show: 'Erasmus',
        do: { flags: { erasmus: true }, xp: 15 },
        texts: [
            '"I keep the rift," says Erasmus. "Somebody has to. A door wants a doorkeeper. I have done it since before there was a town here to complain about the draught."',
            '"Now, that is odd," you say, "because somebody else told me that he was the Keeper."',
            '"Did he?" The lit eyes crinkle. "The Keeper of the city, I expect he said. It is a real title. Night watch, mostly. Gutters. It has nothing whatever to do with rifts." He turns his glass a quarter turn. "I would ask a man like that how he knows so much about them."',
            '"I can\'t take sides, you understand. I am more or less furniture. But I will tell you one true thing for nothing. The Warden you are going to kill is not guarding the shard [[from]] you. Think about who it might be guarding it from. Then have some soup."'
        ],
        next: 'TavernHub'
    },
    TavernHub: {
        at: 'DROWNED_LANTERN', hub: true,
        texts: (g) => [g.flag('slept') ? 'The fire is exactly the same height it was before. The soup is still hot. By the window, Erasmus lifts his glass an inch in greeting, and does not drink.'
            : 'The fire crackles. There are beds upstairs with the covers turned down. It is the only place in Beggerit that does not feel as if it is holding its breath.'],
        choices: [
            { text: 'Sleep by the fire', hint: 'Restores all health', next: 'TavernRest', do: { heal: 'full', flags: { slept: true } } },
            { text: 'Talk to Erasmus', next: 'ErasmusTalk', when: (g) => !g.flag('erasmus') },
            { text: 'Ask Erasmus about the sword', next: 'ErasmusSword', when: (g) => g.flag('ninth') && !g.flag('askedSword') },
            { text: 'Open the map', action: 'map' },
            { text: 'Leave for the alley', next: (g) => (g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle') }
        ]
    },
    TavernRest: {
        at: 'DROWNED_LANTERN',
        texts: (g) => [g.flag('bazaarSeen') ? 'You sleep, and dream of a market where everyone is moving except you. A young man in a red scarf keeps trying to hand you a loaf of bread. You wake up rested, and sad, and very hungry.'
            : 'You mean to close your eyes for a minute. You dream about the bookshop. The rain is still hanging in the window, and behind the counter someone with your face is reading a blank page. You wake up rested.'],
        next: 'TavernHub'
    },
    ErasmusSword: {
        at: 'DROWNED_LANTERN', show: 'Erasmus',
        do: { flags: { askedSword: true } },
        texts: [
            'You lay the red blade on the table. For the first time, Erasmus looks old.',
            '"Yes. She sat where you are sitting," he says. "She took the light as well. She worked it out sooner than you have, and she went to him and [[said so]]." He slides the sword back across the table with one finger. "So work it out by all means. But I should be careful who I told."'
        ],
        next: 'TavernHub'
    },

    // =====================================================================
    // THE SHATTERED BAZAAR
    // =====================================================================
    BazaarExploration: {
        at: 'BAZAAR_STREETS',
        do: { flags: { bazaarSeen: true }, discover: ['OLD_CHAPEL', 'SHARD_CHAMBER'], objective: 'Explore the frozen bazaar and find the shard' },
        texts: [
            { art: 'BAZAAR_MARKET', content: 'You step through the arch, and the silence closes over your head like water.' },
            { art: 'BAZAAR_CROWD', content: 'The bazaar is full. That is what nobody managed to explain. It is [[packed]]. A woman is laughing with her head thrown back. A juggler has five oranges in the air, and they are staying there. A boy is halfway through tripping over a dog, and the dog is halfway through being offended.' },
            { art: 'BAZAAR_LANTERNS', content: 'Not one of them is breathing. You walk between them sideways, saying "sorry" under your breath. You can feel the warmth coming off their faces.' },
            { art: 'BAZAAR_MARKET', content: 'Above the rooftops there is a clock tower. Its hammer has stopped a hand\'s width from the bell. All around it the sky is cracked like a plate, and through the cracks there is a color that you do not have a word for.' },
            { art: 'BAZAAR_CROWD', content: 'Then a whisper goes through your mind, in a voice like glass being dragged over stone. [["Seeker of shards. Another one. How many of you must I break?"]]' }
        ],
        choices: [
            { text: 'Search the crowd', next: 'MonsterEncounter' },
            { text: 'Proceed cautiously', next: 'StealthApproach' }
        ]
    },
    MonsterEncounter: {
        at: 'BAZAAR_STREETS',
        texts: [
            'You move from face to face, looking for red. A red apron. A red kite. A red door. It is astonishing how much red there is in the world once you need one particular piece of it.',
            'And then there it is, outside the bakery. A young man, nineteen or so, with a scarf that somebody clearly made him wear. He has a loaf of bread under one arm. He is looking up, and he has just begun to be afraid.',
            'You look up as well. The front of the bakery is coming down. It has been coming down for weeks. An oak beam as thick as your body hangs in the air above him, a hand\'s width from his head. When time starts again, it will finish falling.',
            '[[Tobin.]] He is too heavy to lift and the ground is all rubble. Moving him will hurt. There is also a purse on his belt, and it is not a small one.'
        ],
        choices: [
            { text: 'Drag him clear', hint: 'Costs 12 health', next: 'TobinSaved', do: { flags: { tobin: 'saved' }, light: 2, health: -12 } },
            { text: 'Take the purse', hint: '+35 gold', next: 'TobinRobbed', do: { flags: { tobin: 'robbed' }, shadow: 2, gold: 35 } },
            { text: 'Leave him. Nothing can happen while time is stopped', next: 'TobinLeft', do: { flags: { tobin: 'left' } } }
        ]
    },
    TobinSaved: {
        at: 'BAZAAR_STREETS',
        do: { xp: 25, achievement: { id: 'tobin', name: 'The Red Scarf', text: 'Pulled Tobin out from under the beam.' } },
        texts: [
            'It takes you a long time. He is stiff as a statue and exactly as cooperative. Something tears in your shoulder. Twice you have to stop, sit down in the rubble next to him, and explain to him what you think of poetry.',
            'But when you are done he is lying in the middle of the road, under open sky, still holding the bread. You straighten the scarf. You are not sure why. It seems like something his sister would check.'
        ],
        next: 'BazaarHub'
    },
    TobinRobbed: {
        at: 'BAZAAR_STREETS',
        texts: [
            'The purse comes off easily. He does not mind. He does not do anything. He just goes on looking up at the beam with that beginning of fear on his face.',
            'Thirty-five gold. As you tie it to your own belt, the mark in your palm goes pleasantly cool, as if something in there approves.'
        ],
        next: 'BazaarHub'
    },
    TobinLeft: {
        at: 'BAZAAR_STREETS',
        texts: ['It is perfectly logical. The beam can\'t fall, he can\'t be hurt, and you have a shard to find. You walk away without looking back. You are quite careful, in fact, about not looking back.'],
        next: 'BazaarHub'
    },
    BazaarHub: {
        at: 'BAZAAR_STREETS', hub: true,
        texts: (g) => [
            both(g) ? 'The crowd stands and waits. Key and talisman knock together in your pouch, and each time they do, a tremor runs along the cracks in the sky.'
                : 'You stand in the middle of the stopped market. The chapel lies to the north, its windows glowing green. To the east is a great domed hall, and the amulet strains towards it like a hound on a leash.'
        ],
        choices: [
            { text: 'Search the crowd for a red scarf', next: 'MonsterEncounter', when: (g) => !g.flag('tobin') },
            { text: 'Go back for Tobin', hint: 'Costs 12 health', next: 'TobinReturn', when: (g) => g.flag('tobin') === 'left', do: { flags: { tobin: 'saved' }, light: 2, health: -12 } },
            { text: 'Call out whoever is watching you', next: 'StealthApproach', when: (g) => !g.flag('sylas') },
            { text: 'Find Sylas and take his offer', next: 'SylasSecondThoughts', when: (g) => g.flag('sylas') === 'refused' && !g.has('beast_talisman') },
            { text: "Head for Butcher's Row", next: 'HoundsApproach', when: (g) => g.map.discovered.includes('BUTCHERS_ROW') && g.flag('sylas') !== 'ally' && !g.flag('houndsSlain') },
            { text: 'Follow Sylas into the passages', next: 'AcceptSylasHelp', when: (g) => g.flag('sylas') === 'ally' && !g.flag('slimeSlain') },
            { text: 'Approach the domed hall', next: 'ShardGate' },
            { text: 'Go to the chapel', next: (g) => (g.flag('hoursSolved') ? 'ChapelCrypt' : g.flag('chapelSeen') ? 'ChapelDoor' : 'ChapelArrival'), when: (g) => !g.has('crypt_key') },
            { text: 'Open the map', action: 'map' }
        ]
    },
    TobinReturn: {
        at: 'BAZAAR_STREETS',
        do: { xp: 25, achievement: { id: 'tobin', name: 'The Red Scarf', text: 'Pulled Tobin out from under the beam.' } },
        texts: [
            'You get about forty steps. Then you say a word that you would not want translated, turn around, and go back.',
            'It hurts exactly as much as you thought it would. When he is finally clear, you sit down in the road beside him until your arms stop shaking. "You owe me a loaf," you tell him. He does not argue.'
        ],
        next: 'BazaarHub'
    },

    // ---------------------------------------------------------------- Sylas
    StealthApproach: {
        at: 'BAZAAR_STREETS', show: 'Sylas',
        do: { flags: { sylas: 'met' } },
        texts: [
            { show: 'place', content: 'You keep to the edges, moving when the light moves, which is never. You have almost convinced yourself that you are good at this when one of the statues leaning against the wall yawns.' },
            '"Careful there, friend. You walk like a man delivering a piano." The hood tips back. His clothes are tattered, but everything about how he stands is neat, balanced and ready to leave. "The Shard Warden doesn\'t take kindly to visitors."',
            '"Name\'s [[Sylas]]. I know these streets better than anyone still breathing. Which is a short list at the moment, I admit. And you, you\'re looking for the shard, aren\'t you?"'
        ],
        choices: [
            { text: 'How do you know about the shard?', next: 'SylasExplanation' },
            { text: 'Can you help me?', next: 'SylasOffer' }
        ]
    },
    SylasExplanation: {
        at: 'BAZAAR_STREETS', show: 'Sylas',
        texts: [
            'Sylas leans back against the wall and keeps his voice low. "Everyone who\'s anyone knows. It sat under that dome for three hundred years, making the crops grow and the wells taste nice. Then the sky split, and it did the only thing it could. It stopped the clock."',
            '"You see? This isn\'t a curse. It\'s a [[tourniquet]]. One second longer and that crack would have gone right through town. And here\'s what most don\'t know. The Warden isn\'t just guarding the shard. It is [[bound]] to it. Break that bond and it\'s only an angry pile of glass."'
        ],
        choices: [
            { text: 'Then what happens to them if I take it?', next: 'WardenInformation' },
            { text: 'I need to get that shard', next: 'SylasOffer' }
        ]
    },
    WardenInformation: {
        at: 'BAZAAR_STREETS', show: 'Sylas',
        texts: [
            'He looks at the crowd for a while. "Time starts again. All at once. For most of them that\'s a fine thing. They finish the joke, they catch the orange, they go home to dinner."',
            '"For some of them, something was already falling." He shrugs, but it is not a very good shrug. "I\'ve moved the ones that I could. I\'m one thief. If you see somebody standing under something heavy, you might bear it in mind."'
        ],
        next: 'SylasOffer'
    },
    SylasOffer: {
        at: 'BAZAAR_STREETS', show: 'Sylas',
        texts: [
            'A sly grin spreads across his face. "So. The hall has two locks. The [[Crypt Key]] is in the chapel, and I can\'t help you there, the chapel and I aren\'t on speaking terms. But the [[Beast Talisman]]... there I might know a man. The man is me."',
            { content: '"There\'s another way in, too. Under the streets. The Warden won\'t see us coming, and I know a trick or two about that bond."', when: (g) => !g.has('beast_talisman') },
            { content: 'His eyes drop to the talisman at your belt. "Ah. You\'ve been to see the dogs already. I\'m impressed, and a little bit insulted. Even so, I know a way in under the streets, and a trick or two about that bond."', when: (g) => g.has('beast_talisman') },
            '"Nothing\'s free in the bazaar, of course. Half of any treasure we find along the way. That\'s my price. Or you could try your luck with the Warden alone. Your choice, friend."'
        ],
        choices: [
            { text: "Accept Sylas's help", hint: 'Easier fights, half the treasure', next: 'AcceptSylasHelp', do: { flags: { sylas: 'ally' }, discover: ['HIDDEN_PASSAGES'] } },
            { text: 'Refuse and go alone', hint: 'Harder fights, all the treasure', next: 'RefuseSylas', do: { flags: { sylas: 'refused' }, discover: ['BUTCHERS_ROW'] } }
        ]
    },
    SylasSecondThoughts: {
        at: 'BAZAAR_STREETS', show: 'Sylas',
        texts: ['You do not find Sylas. You say his name, once, to an empty doorway, and he is leaning in it. "I heard howling," he says pleasantly. "I thought to myself, that sounds like somebody reconsidering. Same price. I don\'t charge extra for being right."'],
        choices: [
            { text: 'Fine. Half', next: 'AcceptSylasHelp', do: { flags: { sylas: 'ally' }, discover: ['HIDDEN_PASSAGES'] } },
            { text: 'I was only passing', next: 'BazaarHub' }
        ]
    },
    RefuseSylas: {
        at: 'BAZAAR_STREETS', show: 'Sylas',
        do: { objective: nextGoal },
        texts: [
            '"Your funeral, friend. But don\'t say I didn\'t offer." He does not seem offended. "Since I\'m in a good mood: the talisman is on a collar, the collar is on a dog, and the dog is on fire. [[Butcher\'s Row]], south end. You\'ll smell it."',
            { show: 'place', content: 'Then there is only a wall where he was leaning. The bazaar feels larger than it did a minute ago, and every one of the frozen faces seems to be turned just slightly away from you.' }
        ],
        next: 'BazaarHub'
    },

    // ---------------------------------------------------------------- solo route: the hounds
    HoundsApproach: {
        at: 'BUTCHERS_ROW',
        texts: [
            'You smell Butcher\'s Row before you see it: hot iron and old smoke. The stalls here are not frozen. They are [[scorched]], and the scorch marks are in the shape of paws.',
            'There is a kennel at the end, with three names painted over the door in a child\'s letters. BISCUIT. DUCHESS. SIR BARKS. The door has been burned open from the inside.',
            { show: 'Hell Hounds', content: 'The things that come out from behind the stall have no skin, no eyes and no hurry. But the one in the middle is wearing a collar, and on the collar there is a talisman, and beside the talisman there is a small brass tag. You wish very much that you had not seen the tag.' }
        ],
        choices: [
            { text: 'Fight the hounds', battle: { monster: 'Hell Hounds', win: 'HoundsDefeated' } },
            { text: 'Back away slowly', next: 'BazaarHub' }
        ]
    },
    HoundsDefeated: {
        at: 'BUTCHERS_ROW',
        do: { flags: { houndsSlain: true }, items: [['beast_talisman', 1]], achievement: { id: 'hounds', name: 'Good Dogs', text: 'Put the Hell Hounds to rest without help.' } },
        texts: [
            'You kneel in the ashes and unbuckle the collar. The talisman growls when you touch it, then settles in your hand, and you would swear that it leans.',
            'The brass tag says SIR BARKS. IF FOUND PLEASE RETURN TO THE BAKERY.',
            'Whatever did this to them was not a wild magic. There are chalk lines under the ash of the kennel floor, a circle with a triangle inside it. Somebody stood here and [[tested]] something, before they tried it on anything larger.'
        ],
        choices: [
            { text: 'Hang the tag on the kennel door', next: 'BazaarHub', do: { light: 1, objective: nextGoal } },
            { text: 'Take the talisman and go', next: 'BazaarHub', do: { objective: nextGoal } }
        ]
    },
    RowRevisit: {
        at: 'BUTCHERS_ROW', hub: true,
        texts: ['There is nothing in Butcher\'s Row now but cold ash and three small names above a door.'],
        choices: [
            { text: 'Back to the market', next: 'BazaarHub' },
            { text: 'Open the map', action: 'map' }
        ]
    },

    // ---------------------------------------------------------------- Sylas's route: the passages
    AcceptSylasHelp: {
        at: 'HIDDEN_PASSAGES', show: 'Sylas',
        texts: [
            '"Partners, then." He spits in his palm, thinks better of it, and just nods. Two streets on, he lifts a paving slab as though it were the lid of a biscuit tin. "After you. Mind the third step. There isn\'t one."',
            { show: 'place', content: 'The passages run under the market like the roots of a tree. Water drips, stops halfway, and hangs there glittering at the height of your eyes. Sylas walks between the drops without touching one. You get wet.' },
            '"The Warden\'s got patterns. Times when it\'s looking one way and not the other. We\'ll use that." He holds up a hand. "Quick, through here. And remember: [[quiet steps win races]]."',
            'He stops in front of an iron door and frowns. "This is my cache. The talisman\'s in there, and some odds and ends for a rainy day. And I did [[not]] leave this door open."',
            { show: 'Slime Beast', content: 'The floor of the cache is green, and it is breathing. Suspended in the middle of it, turning slowly, are a great many coins, a good pair of boots and one talisman. "It\'s eaten my retirement," says Sylas faintly.' }
        ],
        choices: [
            { text: 'Get his retirement back', battle: { monster: 'Slime Beast', win: 'CacheTreasure', options: { ally: 'Sylas' } } },
            { text: 'Go back up and prepare', next: 'BazaarHub' }
        ]
    },
    CacheTreasure: {
        at: 'HIDDEN_PASSAGES', show: 'Sylas',
        do: { flags: { slimeSlain: true }, items: [['beast_talisman', 1], ['major_health', 1]], achievement: { id: 'partners', name: 'Partners', text: 'Recovered the cache with Sylas.' } },
        texts: [
            'The slime gives up all at once and becomes a puddle with opinions. Sylas wades in to the knee, picks out the talisman, wipes it on your cloak and hands it over.',
            '"Well, well. What do we have here? Time to split the spoils, friend." He counts the coins into two piles with great ceremony. The piles are not the same size, and he can see that you have noticed.',
            '"Expenses," he says.'
        ],
        choices: [
            { text: 'Let him keep his expenses', hint: '+20 gold', next: 'CacheTalk', do: { gold: 20, flags: { sylasFriend: true } } },
            { text: 'Half means half', hint: '+35 gold', next: 'CacheTalk', do: { gold: 35 } }
        ]
    },
    CacheTalk: {
        at: 'HIDDEN_PASSAGES', show: 'Sylas',
        do: { objective: nextGoal },
        texts: (g) => [
            g.flag('sylasFriend') ? '"Decent of you," he says, and he sounds surprised. He walks along beside you for a bit without saying anything clever. It seems to take some effort.'
                : '"Can\'t blame a man for trying," he says, and slides fifteen coins across. He looks at you with a little more respect, and a little less warmth.',
            '"I was here, you know. When it happened. I had my hand in a merchant\'s pocket, and I felt his heart stop beating. Just between one beat and the next." He flexes the hand. "I thought I\'d done it. I stood there for an hour, telling him I was sorry."',
            '"I could have gone out through the wall that first night. Don\'t know why I didn\'t." He pulls his hood up. "Come on. You\'ll want the chapel for that key. I\'ll meet you under the dome when you have both."'
        ],
        next: 'BazaarHub'
    },
    PassagesRevisit: {
        at: 'HIDDEN_PASSAGES', hub: true,
        texts: ['The drops still hang in the air. Sylas has scratched arrows into the stone for you at every turning. One of them is labelled, "Not this way. Seriously."'],
        choices: [
            { text: 'Follow the tunnel to the domed hall', next: 'ShardGate' },
            { text: 'Climb back up to the market', next: 'BazaarHub' },
            { text: 'Open the map', action: 'map' }
        ]
    },

    // =====================================================================
    // THE CHAPEL OF HOURS
    // =====================================================================
    ChapelArrival: {
        at: 'OLD_CHAPEL',
        do: { flags: { chapelSeen: true } },
        texts: [
            'The Chapel of Hours stands at the top of the market with its doors open and green light lying across the steps. You came here once a day, if you lived in Beggerit, to be told what time it was. It must have been quite a comfort.',
            'Inside, four stone saints stand in a ring, one for each quarter of the day. Dawn has her eyes open wide. Noon holds a pair of scales. Dusk is sewing something closed. Midnight has a book, and he is still writing.',
            'Behind them is a wall painting, black with candle smoke. It shows the founding of the city, three hundred years ago: a dome, a shining stone and a line of people holding hands around it. At the end of the line stands an old man. Someone has painted him with great care.',
            'You know that nose. You know those hands. [[He has not aged a day.]]',
            'Beneath the painting there is a round door with no handle. Words are cut into it, and the letters fill with light as you come near.'
        ],
        next: 'ChapelDoor'
    },
    ChapelDoor: {
        at: 'OLD_CHAPEL',
        texts: [
            '[["Four keep the hours, and each keeps one thing more. Dawn opens the eye. Noon weighs the heart. Dusk closes the wound. Midnight remembers the name."]]',
            'The door speaks. It has the voice of a very old librarian. "Three came to our steps on the same night. Tell me who should answer them. First came a [[thief]], with bread under his coat and hungry children at home. He asked: was I wrong? Which of us must answer?"'
        ],
        choices: [
            { text: 'Dawn', next: 'HoursWrong1', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Noon', next: 'Hours2' },
            { text: 'Dusk', next: 'HoursWrong1', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Midnight', next: 'HoursWrong1', do: { health: -6, flags: { hoursMissed: true } } }
        ]
    },
    HoursWrong1: {
        at: 'OLD_CHAPEL',
        texts: ['"No," says the door sadly, and something cold goes through your chest like a draught through a keyhole. "He did not ask to be seen, or healed, or remembered. He asked whether he was [[wrong]]. Think of what each one holds."'],
        next: 'ChapelDoor'
    },
    Hours2: {
        at: 'OLD_CHAPEL',
        texts: [
            'The scales in Noon\'s hand tip, very slightly, and come level again. "Yes. Only the one who weighs can say."',
            '"Next came a [[mother]], whose son went into the river and was never found. She did not ask for him back. She asked: when I am gone too, who will know that he was here? Which of us must answer?"'
        ],
        choices: [
            { text: 'Dawn', next: 'HoursWrong2', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Noon', next: 'HoursWrong2', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Dusk', next: 'HoursWrong2', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Midnight', next: 'Hours3' }
        ]
    },
    HoursWrong2: {
        at: 'OLD_CHAPEL',
        texts: ['"No," says the door, and the cold goes through you again. "She knows that wound will not close. She asks only that somebody keeps his [[name]]."'],
        next: 'Hours2'
    },
    Hours3: {
        at: 'OLD_CHAPEL',
        texts: [
            'The pen in Midnight\'s hand scratches once across the stone page. You cannot see what he writes. You think you could guess.',
            '"Last came a [[stranger]], from very far away. The stranger wore a face that belonged to somebody else, and did not know it. They asked us nothing at all. They should have. Which of us must answer the question they did not ask?"',
            'It is very quiet. All four of the saints appear to be looking at you.'
        ],
        choices: [
            { text: 'Dawn', next: 'HoursSolved' },
            { text: 'Noon', next: 'HoursWrong3', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Dusk', next: 'HoursWrong3', do: { health: -6, flags: { hoursMissed: true } } },
            { text: 'Midnight', next: 'HoursWrong3', do: { health: -6, flags: { hoursMissed: true } } }
        ]
    },
    HoursWrong3: {
        at: 'OLD_CHAPEL',
        texts: ['"Not yet," says the door, and it sounds almost kind, although the cold is just the same. "The stranger does not need judging, or mending, or remembering. The stranger needs to [[see]]."'],
        next: 'Hours3'
    },
    HoursSolved: {
        at: 'OLD_CHAPEL',
        do: { flags: { hoursSolved: true }, xp: 30 },
        texts: (g) => [
            'Dawn\'s stone eyes shine, and for the length of one breath you see yourself from the outside. A borrowed face. A green light in the chest, like a hook. And a [[thread]] running from the hook, up through the roof and away, towards something that is holding the other end.',
            'Then it is gone, and the door is rolling aside.',
            ...(g.flag('hoursMissed') ? [] : ['"You did not guess once," says the old voice. "It has been a long time since anybody listened. Take what was left here for the one who would." On the sill lies a dark pendant on a chain. [[It blurs a little when you look at it.]]'])
        ],
        next: (g) => (g.flag('hoursMissed') ? 'ChapelCrypt' : 'HoursReward')
    },
    HoursReward: {
        at: 'OLD_CHAPEL',
        do: { items: [['shadow_pendant', 1]], achievement: { id: 'hours', name: 'A Good Listener', text: 'Answered all three questions without a mistake.' } },
        texts: ['You hang the pendant around your neck. In the polished stone of the doorway your reflection arrives half a second late. Useful, if somebody is trying to hit it. You can put it on from your equipment before the next fight.'],
        next: 'ChapelCrypt'
    },
    ChapelCrypt: {
        at: 'OLD_CHAPEL', hub: true,
        texts: [
            'Beyond the door, steps lead down to the crypt. The Crypt Key hangs above the altar on a silver nail. Between you and the altar, something is lying across the floor. You take it at first for a heap of red cloth.',
            'Then you count the hands. This is the congregation. They ran down here together when the sky broke, and they held on to each other, and whatever came through the crack did not trouble to keep them separate.'
        ],
        choices: [
            { text: 'End it for them', battle: { monster: 'Blood Beast', win: 'BloodBeastDefeated' } },
            { text: 'Not yet. Go back and prepare', next: 'BazaarHub' },
            { text: 'Open the map', action: 'map' }
        ]
    },
    BloodBeastDefeated: {
        at: 'OLD_CHAPEL',
        do: { items: [['crypt_key', 1], ['major_health', 1]], achievement: { id: 'chapel', name: 'Last Rites', text: 'Gave the congregation of the Chapel of Hours some peace.' } },
        texts: [
            'It is quiet in the crypt. The stain on the floor is only a stain. You take the key down from its nail, and it is so cold that it burns.',
            'On the altar there is a register. Weddings, births, deaths, three hundred years of them in a hundred different hands. The last page lists the people who came down here on the final morning. Somebody wrote it quickly, and got to forty-one.',
            'Next to it is a second list, much shorter, in handwriting that you know by now. It is neat and very small. It is headed [[AVATARS]]. There are nine names, and nine crosses. Under them is a tenth line. It is still blank.'
        ],
        choices: [
            { text: 'Read the forty-one names aloud', next: 'ChapelNames', do: { light: 1, flags: { avatars: true } } },
            { text: 'Tear out the list of avatars', next: 'ChapelList', do: { flags: { avatars: true, hasList: true } } }
        ]
    },
    ChapelNames: {
        at: 'OLD_CHAPEL',
        do: { heal: 25 },
        texts: ['It takes a while. You get some of them wrong, probably. When you say the last one, all the candles in the chapel lean towards you, just slightly, as if someone has let out a breath. The ache in your arms is not as bad as it was.'],
        next: 'ChapelLeave'
    },
    ChapelList: {
        at: 'OLD_CHAPEL',
        texts: ['You fold the page small and put it in your boot. One day soon you are going to hold it up in front of a certain old man and watch what his face does. The mark in your palm gives a slow, interested throb.'],
        next: 'ChapelLeave'
    },
    ChapelLeave: {
        at: 'OLD_CHAPEL', hub: true,
        do: { objective: nextGoal },
        texts: ['You come up out of the crypt into the green light. The saints have gone back to their work. On the wall, the old man is smiling at a point just behind you.'],
        choices: [
            { text: 'Return to the market', next: 'BazaarHub' },
            { text: 'Open the map', action: 'map' }
        ]
    },
    ChapelRevisit: {
        at: 'OLD_CHAPEL', hub: true,
        texts: ['The chapel is peaceful. Midnight is still writing. If you stand close, you can hear the pen.'],
        choices: [
            { text: 'Return to the market', next: 'BazaarHub' },
            { text: 'Open the map', action: 'map' }
        ]
    },

    // =====================================================================
    // THE SHARD CHAMBER
    // =====================================================================
    ShardGate: {
        at: 'SHARD_CHAMBER', hub: true, show: 'place',
        do: { flags: { gateSeen: true }, discover: ['BUTCHERS_ROW'] },
        texts: (g) => (both(g) ? [
            'The doors of the domed hall are twice the height of a house. The Crypt Key turns in the left lock with a sound like a sigh. You press the Beast Talisman into the right one, and somewhere inside a very large animal seems to roll over and go back to sleep.',
            'The seam between the doors begins to shine.'
        ] : [
            'The doors of the domed hall are twice the height of a house. There are two locks in them. One is shaped like a key, with four small saints carved around it. The other is a round hollow lined with tooth marks.',
            g.has('crypt_key') || g.has('beast_talisman') ? 'One of them you can open now. The other stays shut, and the doors do not so much as tremble.'
                : 'You push. You kick. You say please. The amulet pulls so hard that the chain bites into your neck, but the doors do not move. The saints must mean the [[chapel]]. As for the teeth, something has been howling at the south end of the market, down on [[Butcher\'s Row]].'
        ]),
        choices: [
            { text: 'Go in', next: (g) => (g.flag('sylas') === 'ally' ? 'ApproachShardChamber' : g.flag('sylas') === 'refused' ? 'WardenConfrontation' : 'SylasLastOffer'), when: both },
            { text: 'Rest first. Back to the market', next: 'BazaarHub', when: both },
            { text: 'Return to the market', next: 'BazaarHub', when: (g) => !both(g), do: { objective: nextGoal } },
            { text: 'Open the map', action: 'map' }
        ]
    },
    SylasLastOffer: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        texts: [
            '"Both locks," says a voice from somewhere above your head. "On your own. I had a bet on with myself, and I\'ve lost." A man in a tattered hood lets himself down from the carving over the door, as easily as other people come down stairs.',
            '"Name\'s [[Sylas]]. I\'ve been watching you since the arch. I\'ve also been trying to kill that thing in there for a month, and I know how it can be done. It takes two. Half of whatever it\'s sitting on, and I\'m yours for the evening."'
        ],
        choices: [
            { text: 'Half, then. Come on', hint: 'Easier fight, half the treasure', next: 'ApproachShardChamber', do: { flags: { sylas: 'ally' } } },
            { text: 'I work alone', hint: 'Harder fight, all the treasure', next: 'WardenConfrontation', do: { flags: { sylas: 'refused' } } }
        ]
    },
    ApproachShardChamber: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        texts: [
            'Sylas waits under the archway. For once he is not smiling. "The shard\'s in there, along with our friend the Warden. Now, I\'ve got a plan. Two plans. You won\'t like either of them."',
            '"One: I make a noise at the back, it goes to look, and you hit it from behind with everything you\'ve got. It starts the fight hurt, but after that you\'re on your own, because I\'ll be running."',
            '"Two: we take it together. I stay in the dark and cut when I can, and when it cracks open I go for the bond. That\'s the longer road." He scratches his jaw. "It\'s also the one where I might die, so do think it over."'
        ],
        choices: [
            { text: "Trust Sylas's plan", hint: 'The Warden starts wounded and exposed', next: 'SylasDistraction' },
            { text: 'Face the Warden together', hint: 'Sylas fights beside you', next: 'WardenConfrontationDuo' }
        ]
    },
    SylasDistraction: {
        at: 'SHARD_CHAMBER',
        texts: [
            'You count to thirty in the dark. At twenty-eight, on the far side of the hall, someone begins to sing. It is a filthy song about a bishop, and Sylas knows all the verses.',
            { show: 'Shard Warden', content: 'A mountain of crystal unfolds from beside the plinth and turns towards the sound. Its back is to you. There is a seam between its shoulders where the light leaks out, and you will never get a better chance than this.' }
        ],
        choices: [{ text: 'Strike from behind', battle: { monster: 'Shard Warden', win: 'DefeatWarden', options: { startHealth: 0.75, exposed: true } } }]
    },
    WardenConfrontationDuo: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        texts: [
            '"Together, then." Sylas looks at you for a moment as if you had handed him something breakable. "Well. That\'s new." He draws two knives and is gone before you have finished nodding.',
            { show: 'Shard Warden', content: 'The hall is lit by one floating stone. In front of it, something vast raises its head, and its voice fills the room like water filling a glass. [["TWO. THIS TIME THERE ARE TWO. HE IS LEARNING."]]' }
        ],
        choices: [{ text: 'Fight', battle: { monster: 'Shard Warden', win: 'DefeatWarden', options: { ally: 'Sylas' } } }]
    },
    WardenConfrontation: {
        at: 'SHARD_CHAMBER',
        texts: [
            'You go in alone. The doors close behind you without a sound.',
            'It is a round hall, and it is beautiful. Runes circle the walls, and in the middle, above a plinth, floats a splinter of light as long as your arm. It hangs there and turns, and with every turn you can feel your own heart slow down to match it.',
            { show: 'Shard Warden', content: 'What you had taken for a pillar kneels down to look at you. [["INTRUDER. THE SHARD MUST BE PROTECTED."]] It tilts its head. The light in its eyes moves over your face, and it stops. [["I HAVE BROKEN THIS FACE BEFORE."]]' }
        ],
        choices: [
            { text: 'Fight', battle: { monster: 'Shard Warden', win: 'DefeatWarden', options: { goldBonus: 1.6 } } },
            { text: 'Protected from whom?', next: 'WardenQuestion' }
        ]
    },
    WardenQuestion: {
        at: 'SHARD_CHAMBER', show: 'Shard Warden',
        do: { flags: { askedWarden: true } },
        texts: [
            'The Warden is still. It has the air of someone who has waited three hundred years to be asked, and has forgotten how the answer starts.',
            '[["FROM THE HAND THAT MADE ME. HE SET ME HERE TO GUARD IT. THEN HE CAME BACK TO TAKE IT, AND I GUARDED IT. THAT IS WHAT I AM FOR."]]',
            '[["SO HE SENDS YOU."]] It stands up, and up, and up. It almost sounds sorry. [["AND I DO NOT KNOW HOW TO STOP."]]'
        ],
        choices: [{ text: 'Fight', battle: { monster: 'Shard Warden', win: 'DefeatWarden', options: { goldBonus: 1.6 } } }]
    },
    DefeatWarden: {
        at: 'SHARD_CHAMBER', show: 'Shard Warden',
        do: { flags: { wardenSlain: true }, achievement: { id: 'warden', name: 'Unbound', text: 'Defeated the Shard Warden.' } },
        texts: [
            'The Warden goes down on one knee, and then on both. Pieces of it slide off and ring on the stone like bells. The light in its chest is going out, and in the sudden quiet its voice is small.',
            '[["You are the tenth,"]] it says. [["The others wanted it for him. Listen. When you hold it, he will hear you through it. Do not think of anything that you love."]]',
            'It puts out one huge, broken hand, and very carefully turns your palm over to look at the mark. [["The Keeper lies,"]] says the Shard Warden. Then there is only glass on the floor.'
        ],
        next: 'TheShard'
    },
    TheShard: {
        at: 'SHARD_CHAMBER', show: 'place',
        do: { objective: 'Take the shard' },
        texts: (g) => [
            'The shard turns slowly above the plinth. It is singing, too low to hear. You feel it in your teeth.',
            g.flag('tobin') === 'saved' ? 'You think of the people outside. The laughing woman, the oranges, the boy and the dog. You think of a red scarf in the middle of the road, out from under everything. When you take this, they all wake up.'
                : g.flag('tobin') ? 'And you think of a red scarf, and of an oak beam a hand\'s width above it. When you take the shard, the clock will finish striking. The beam will finish falling. You did know that. You knew it when you walked away.'
                : 'As you reach for it, it shows you something. A street outside a bakery. A young man in a [[red scarf]], looking up. Above his head an oak beam hangs in the air, waiting for time to start. Somewhere, a girl with autumn hair is watching a door.'
        ],
        choices: (g) => (g.flag('tobin') === 'saved' ? [
            { text: 'Take the shard', next: 'ObtainFirstShard' }
        ] : [
            { text: 'Run back and save him first', hint: 'Costs 20 health. The hall is falling', next: 'TobinLast', do: { flags: { tobin: 'saved', lastMinute: true }, light: 2, health: -20 } },
            { text: 'Take the shard now', hint: '+60 gold from the hoard', next: 'ObtainFirstShard', do: { gold: 60, shadow: 2, flags: { tobinDead: true } } }
        ])
    },
    TobinLast: {
        at: 'BAZAAR_STREETS',
        do: { xp: 25, achievement: { id: 'tobin', name: 'The Red Scarf', text: 'Pulled Tobin out from under the beam.' } },
        texts: [
            'You run. Behind you the dome groans, and a piece of ceiling the size of a cart lands where the Warden\'s treasure was. A second piece clips your back and nearly saves you the rest of the journey.',
            'The bakery. The red scarf. You get both arms around him and you [[pull]], and you are shouting at him, at the beam, at every neat little note in that neat little hand, until the two of you go over backwards into the road.',
            'You lie there for a while next to a statue of a boy with a loaf of bread. Then you get up, and you walk back to finish it.'
        ],
        next: 'ObtainFirstShard'
    },
    ObtainFirstShard: {
        at: 'SHARD_CHAMBER',
        do: { items: [['arcane_shard', 1]], sound: 'rift', xp: 40 },
        texts: (g) => [
            'You close your hand around it. It is warm, and heavier than it should be, and for one instant you are [[everywhere]].',
            'A forest that whispers in the voices of the people you miss. A mage with glowing eyes, holding out her hand to you. A fortress in the sky, with something dead sitting on its throne. And behind it all, very close, someone breathing. Someone listening. You try to think about nothing at all.',
            'Then, high above the market, the hammer falls the last hand\'s width, and the bell of Beggerit [[rings]].',
            g.flag('tobinDead')
                ? 'The noise comes in like the sea. Laughter, barking, oranges bouncing on cobbles, four hundred people breathing in at once. And one long wooden crash. And then, in that part of the street, a different sort of silence.'
                : 'The noise comes in like the sea. Laughter, barking, oranges bouncing on cobbles, four hundred people breathing in at once. A long wooden crash, and a shout of fright, and then a young man\'s voice, very confused, saying, "Has anybody seen my hat?"'
        ],
        next: (g) => (g.flag('sylas') === 'ally' ? 'SylasShare' : 'SylasAlone')
    },
    SylasShare: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        texts: [
            'Someone is clapping slowly. Sylas steps out of the shadows with blood on his sleeve and a grin on his face, listening to the noise outside as if it were music. For a second he does not look like a thief at all.',
            '"Well done, friend. Didn\'t think you had it in you." He clears his throat, and the thief comes back. "Now. About our arrangement."'
        ],
        choices: [
            { text: 'Share the treasure', hint: '-30 gold', next: 'EndSequenceOne', do: { gold: -30, light: 1, flags: { sylasEnd: 'friend' } } },
            { text: 'Refuse to share', next: 'EndSequenceOneBad', do: { shadow: 1, flags: { sylasEnd: 'enemy' } } }
        ]
    },
    EndSequenceOne: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        texts: [
            'You count it out into his hand. He looks at the coins, then at you, then gives you five of them back. "Discount," he mutters. "Don\'t tell anyone."',
            '"You\'re different from the others who\'ve come seeking the shards. So here\'s a tip. Try the forest to the east. There\'s a mage there called [[Aria]], and she can be trusted, which is more than I\'d say for me." His smile fades. "But watch out for the whispers. They\'ll use your own voice."',
            '"If you ever need a door opened that shouldn\'t be, say my name in a dark corner. I\'ll hear about it."'
        ],
        next: 'ReturnToShop'
    },
    EndSequenceOneBad: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        texts: [
            '"Ah," says Sylas. He looks at your hand, which has moved to your weapon. He does not reach for his own. "There it is. I did wonder."',
            '"A month I sat in this place, with four hundred people I couldn\'t wake. I\'d have done it for nothing, you know. You only had to ask me for that." He pulls up his hood. "Keep the gold. It\'s a long way to the forest, and it\'s [[dark]], and I know every inch of it."',
            { show: 'place', content: 'He is gone. A moment later you check your pouch, out of instinct. The gold is all there. The note you find tucked in beside it only says, "I could have."' }
        ],
        next: 'ReturnToShop'
    },
    SylasAlone: {
        at: 'SHARD_CHAMBER', show: 'Sylas',
        do: { flags: { sylasEnd: 'respect' } },
        texts: [
            'Someone is clapping slowly. Sylas is sitting in one of the high windows with his legs dangling, listening to the noise outside as if it were music.',
            '"On your own. I\'d have lost money on that." He does not ask for a share. He looks at the glass on the floor, and then for quite a long time at you. "You know, they were all brave, the ones that came before. None of them stopped to look at it afterwards, the way you just did."',
            '"A tip, then, on the house. The forest to the east. Find [[Aria]]. And don\'t answer the whispers, even when they sound like you."'
        ],
        next: 'ReturnToShop'
    },

    // =====================================================================
    // EPILOGUE
    // =====================================================================
    ReturnToShop: {
        at: 'MERCHANTS_SHOP', show: 'Eliza',
        do: { objective: 'Say goodbye, then leave by the East Gate' },
        texts: (g) => (g.flag('tobinDead') ? [
            { show: 'place', content: 'You walk back through streets full of people hugging each other. The bell is still ringing. At the shop the door is standing open, for the first time since you have known it.' },
            { art: 'ELIZA_GRIEF', content: 'They have already heard. Eliza is sitting at the table with a red scarf in front of her. She does not look up when you come in.' },
            g.flag('tobin') === 'robbed' ? '"They said that his purse was gone," she says. "Somebody took it before. While he was just standing there." She looks up then, and you see her see it, there on your belt, with her own stitching along the seam.'
                : g.flag('promise') ? '"You promised," she says. She does not say it in an angry way. You think that it would be easier if she had.'
                : '"Did you see him in there?" she says. "Before?" You open your mouth. She watches you decide what to say, and that is an answer.',
            { show: 'MerchantRagnor', content: 'Ragnor walks you to the steps. He seems much smaller. "You saved the town," he says. "I know that. They\'ll be putting up a statue." He holds the door. "You don\'t need to come back here."' }
        ] : [
            { show: 'place', content: 'You walk back through streets full of people hugging each other. Someone presses an orange into your hand. The bell is still ringing. At the shop the door is standing open, for the first time since you have known it.' },
            'You can hear them from the lane. "...[[weeks]], Tobin! You were gone for weeks! I thought that you were..." "I got the bread, though." "I will [[kill]] you." A young man in a red scarf is being hugged hard enough to change his shape.',
            { art: 'ELIZA_STANDING', content: 'Eliza sees you over his shoulder. She crosses the room and holds your borrowed face in both her hands, and she looks for you in it, right at the back, until she finds you. "Thank you," she says. "Whoever you are."' },
            { show: 'RagnorSmirk', content: g.flag('greedy') ? 'Ragnor blows his nose like a trumpet. Then he puts twenty gold on the counter, next to the twenty that he gave you before. "I had you wrong," he says gruffly. "I don\'t often. Take it before I recover."'
                : 'Ragnor blows his nose like a trumpet, reaches under the counter, and puts down two of the good potions and a heap of coins. "No charge," he says. It clearly causes him physical pain. "Don\'t [[ever]] tell anyone that I said that."' }
        ]),
        next: (g) => (g.flag('tobinDead') ? 'ImdallReturns' : 'ShopGift')
    },
    ShopGift: {
        at: 'MERCHANTS_SHOP', show: 'Eliza',
        do: { heal: 'full', gold: 30, items: [['major_health', 2]] },
        texts: ['You stay for supper. There is soup, and the famous bread, which is a month old and has to be sawn. Tobin recites something that he has composed for the occasion. He rhymes "shard" with "cart". Nobody has the heart to stop him, and for about an hour you forget to be afraid.'],
        next: 'ImdallReturns'
    },
    ImdallReturns: {
        at: 'TOWN_SQUARE', show: "V'ial Imdall",
        texts: (g) => [
            { show: 'place', content: 'The amulet calls you to the square at dusk. He is waiting by the melted fountain. The ash all around him is perfectly smooth.' },
            '"Oh, [[well done]]," says V\'ial Imdall, and he claps his hands together like a man whose horse has come in. "The first shard! And so quickly. Do you know, I had quite resigned myself to... but here you are. Here you are."',
            'He holds out his hand for it. He does it so naturally, so kindly, that your arm has begun to move before you have told it to.',
            g.flag('ninth') || g.flag('hasList') ? 'You think of a grey cloak at the bottom of a hole, and nine neat crosses in a row. [[Asked too many questions.]]'
                : g.flag('erasmus') ? 'You think of a man with lit eyes turning a glass that he never drinks from. [[I would ask a man like that how he knows so much about them.]]'
                : 'You think of a voice like breaking glass, and the last thing it used that voice to say. [[The Keeper lies.]]'
        ],
        choices: (g) => [
            { text: '"The Warden said that you lie."', next: 'ImdallConfront', do: { flags: { imdall: 'confronted' } } },
            { text: '"I\'d rather carry it myself."', next: 'ImdallDeflect', do: { flags: { imdall: 'careful' } } },
            { text: 'Give him the shard', next: 'ImdallGive', do: { flags: { imdall: 'trusted' } } }
        ]
    },
    ImdallConfront: {
        at: 'TOWN_SQUARE', show: "V'ial Imdall",
        texts: (g) => [
            'The smile stays exactly where it is. Everything behind it moves. "Did it?" he says. "How very sad. It was a beautiful piece of work, once. They do go strange, left alone with a thing like that."',
            g.flag('hasList') ? 'You take the page out of your boot, unfold it, and hold it up. For the first time since you met him, V\'ial Imdall has nothing prepared. It lasts for perhaps a second. "I write down the names," he says softly, "because nobody else would. I hope that you will never have to understand that."'
                : '"I have lost a great many friends to those shards. I will not pretend otherwise. I carry it as well as I can." His eyes are wet. They are really very good.',
            '"Keep it, if that makes you easier. Bring me all three together. I can wait." He leans on his staff, and for a moment there is no old man there at all, only something patient wearing a hat. "I am [[extremely]] good at waiting."'
        ],
        next: 'EndSequence'
    },
    ImdallDeflect: {
        at: 'TOWN_SQUARE', show: "V'ial Imdall",
        texts: [
            '"Of course, of course!" He takes his hand back at once. "Very wise. It has chosen you, after all." He beams at you. You beam at him. It is one of the most frightening conversations of your life.',
            '"East, then," he says. "Through the forest. You will meet a young mage there. Pay her no mind, she is quite [[confused]]." He pats your cheek with two dry fingers. "Do take care of that face. They are so difficult to come by."'
        ],
        next: 'EndSequence'
    },
    ImdallGive: {
        at: 'TOWN_SQUARE', show: "V'ial Imdall",
        texts: [
            'You put it into his hand. For a heartbeat the light of the shard shines up through his fingers, and it shows you the bones. There are too many of them.',
            'Then he yelps and drops it, and it hits the ash and rolls to a stop against your boot. His palm is smoking. "Ah," says Imdall, after a while. He is still smiling. "It seems that it will only be carried by [[you]]. How very vexing. I mean, how very fitting."',
            '"Then you must bring them all to me together, when it is done. East, now. Through the forest. Quickly." He tucks the burned hand up into his sleeve, where he perhaps thinks that you will not see it healing.'
        ],
        next: 'EndSequence'
    },
    EndSequence: {
        at: 'EAST_GATE', show: 'place',
        do: { objective: 'Part 1 complete', achievement: { id: 'part1', name: 'The Shattered Bazaar', text: 'Completed Part 1.' } },
        texts: (g) => [
            'You leave Beggerit by the East Gate as the lamps come on. Behind you there are voices, and hammering, and somebody singing a filthy song about a bishop. In front of you, the road goes in under the trees.',
            'The shard is warm against your ribs. One. Two more to go. And at the other end of a thread that you cannot feel, somebody is reeling in, very slowly, and humming.',
            g.flag('brand') === 'light' ? 'The mark in your palm gives off just enough light to walk by. It isn\'t much. You find that you are glad of it.'
                : 'The mark in your palm is cold, and the dark between the trees seems to make a little room for you. You find that you are not sure how you feel about that.',
            'Then the forest leans down and whispers your name. Not the name that they call you here. [[Your own one.]] It has got the voice exactly right.'
        ],
        next: 'PartOneEnd'
    },
    PartOneEnd: {
        at: 'EAST_GATE', show: 'place',
        texts: (g) => {
            const minutes = Math.max(1, Math.round(g.playSeconds / 60));
            const lean = g.tally.light - g.tally.shadow;
            return [[
                '[[END OF PART 1: THE SHATTERED BAZAAR]]',
                `Time played: ${minutes} minutes.   Level reached: ${g.stats.level}.`,
                `Battles: ${g.tally.fights}.   Perfect answers: ${g.tally.perfect}.   Defeats: ${g.tally.defeats}.`,
                [
                    g.flag('tobinDead') ? 'Tobin did not come home.' : g.flag('lastMinute') ? 'Tobin came home, with a second to spare.' : 'Tobin came home.',
                    { friend: 'Sylas counts you as a friend.', enemy: 'Sylas will be waiting for you in the forest.', respect: 'Sylas is curious about you.' }[g.flag('sylasEnd')] || '',
                    { confronted: 'Imdall knows that you know.', careful: 'Imdall suspects.', trusted: 'Imdall thinks that you trust him.' }[g.flag('imdall')] || ''
                ].filter(Boolean).join(' '),
                lean > 1 ? 'The Soulbrand is leaning towards the [[light]].' : lean < -1 ? 'The Soulbrand is leaning towards the [[shadow]].' : 'The Soulbrand has not made up its mind about you.',
                'To be continued in Part 2: The Forest of Forgotten Whispers.'
            ].filter(Boolean).join('\n\n')];
        },
        choices: [{ text: 'Return to the main menu', action: 'menu' }]
    }
};