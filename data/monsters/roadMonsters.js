/**
 * roadMonsters.js - the things that can find you on the road (see data/encounters.js).
 *
 * roams: true     they grow with the player, so they stay dangerous all through the part
 * poses           one picture for each kind of move: idle, attack, defend, magic
 * sound           heard when it comes (systems/GameAudio.js)
 * arrives         how it finds you        leaves   what is there after you win
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

const M = VISUAL_ASSETS.MONSTERS;
const monster = (data) => ({ roams: true, image: data.poses.idle, ...data });

export const HOLLOW_ONES_DATA = monster({
    id: 'hollowones', name: 'Hollow Ones', poses: M.HOLLOW_ONES,
    stats: { level: 1, health: 88, power: 16, guard: 0.18, magic: 0.16, gold: 12, xp: 32 },
    attackTypes: { grasp: 'precise', topple: 'heavy', embrace: 'sweeping' },
    defendTypes: { huddle: 'hardened', sway: 'shifting', elbows: 'angled' },
    sound: 'footsteps',
    arrives: [
        'There are some people standing in the road ahead of you, close together, with their backs to you. You are quite near them before you see that those are not their backs.',
        'You have been hearing footsteps behind you for some time. When you stop, they take a few more steps before they stop as well. There are a lot of them.'
    ],
    introText: 'They have no faces, and they do not seem to miss them. The one in front lifts its head, the way you would lift your head to smell something cooking, and all the others lift theirs.',
    // Every line shows three things: what the body does, where it goes, and one plain thing to think about.
    // It never names the answer. Two lines for each move, so that a long fight does not repeat itself.
    attacks: { any: {
        grasp: [
            'One long arm comes out from between the others, fingers first, straight at your throat. The rest of them do not move at all. It is only the one hand.',
            'The one in front points at you. The finger keeps on coming, and there is a thin, straight arm behind it, and it has chosen the soft place under your jaw.'
        ],
        topple: [
            'The one in front goes up on its toes and leans out over you, and all the others push from behind. It is not fast. But there is a great deal of it, and all of it is coming down.',
            'They climb up on each other\'s shoulders until the top one is far above your head. Then the whole pile tips towards you, like a wall. You can feel it in the ground already.'
        ],
        embrace: [
            'They all open their arms at once. The circle closes from both sides.',
            'They spread out across the road, hand in hand, and walk at you. There is no gap in the line, on the left or on the right. There is still some road behind you.'
        ]
    } },
    defends: { any: {
        huddle: [
            'They press together until there are no gaps, and the skin goes tight and hard over all of them, like a drum. A light cut is not going to bother them.',
            'They turn their backs and close up. Your weapon touches the nearest one, and it knocks, like a door. It sounds like a thick door.'
        ],
        sway: [
            'They begin to sway, each one a little out of time with the next. Wherever you aim, there is nobody by the time that you get there. They do come back. They don\'t stay long.',
            'They keep changing places, in and out, in front of and behind each other. Anything slow would only hit the spot where one of them used to be.'
        ],
        elbows: [
            'It crosses its long arms in front of itself, on a slant. Anything that comes from the side will slide off the bone. In the middle, where the wrists meet, there is a small gap.',
            'They lift their elbows and lean them together, like the poles of a tent. The sides are steep and smooth. Between two of them there is a space, about as wide as a hand.'
        ]
    } },
    magics: {
        selfBuff: [
            'The one in front bends over and holds its belly with both hands. Something lights up in there, and the nearest cut begins to close. It has not looked at you since it started.',
            'They lay their hands on the one that you have hurt the most. A light goes from belly to belly, towards it. It is slow work, and it needs all of their hands.'
        ],
        attackBuff: [
            'Nobody is coming at you. They have all put their hands on the one in the middle, and with every breath the light in its belly gets brighter. Whatever it is for, it is not finished yet.',
            'They have stopped to feed the light inside the one in front. It is getting taller. The others hold it up, and nobody is holding anything between you and it.'
        ],
        playerDebuff: [
            'They all breathe in together, and the breath comes out of your chest. Your arms are getting heavy. They are still breathing in.',
            'The one in front opens its hands towards you, as if you were a fire. It is getting warmer. You are getting colder. It has to stand quite still to do it.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'Their arms are hanging down. One of them has turned its head to follow a sound that you did not hear, and all the others are looking at that one.',
        'They shuffle a little closer, out of step, and two of them get in each other\'s way. Not one of them has its hands up.',
        'The one in front puts a hand flat on its own stomach, and looks down at it. For a moment, nobody is watching you.'
    ],
    flavorText: {
        lowHealth: ['There are fewer of them than there were. The ones that are left keep looking around for the others, and nobody is standing in front of anybody.'],
        playerLowHealth: ['You are bleeding, and they can smell it. They have stopped, with their arms hanging down, to wait for you to fall over by yourself.']
    },
    taunts: ['They shuffle a little closer. None of them seems to be in charge of it.'],
    defeatDialogue: ['The one in front sits down in the road. Then the others do, one after another, as if somebody had said that they might.'],
    victoryDialogue: ['They stand around you and look down, as far as anything without eyes can look. One of them bends to see if you would fit.'],
    leaves: ['When you look back from the next corner there is nobody in the road at all. There are only a great many footprints, all of them bare, and all of them facing you.']
});

export const WAILING_SHADE_DATA = monster({
    id: 'wailingshade', name: 'Wailing Shade', poses: M.WAILING_SHADE,
    stats: { level: 1, health: 62, power: 20, guard: 0.18, magic: 0.32, gold: 13, xp: 32 },
    attackTypes: { bite: 'precise', scream: 'sweeping', drop: 'heavy' },
    defendTypes: { fold: 'hardened', thin: 'shifting', nails: 'angled' },
    sound: 'wail',
    arrives: [
        'Somebody is crying, on the other side of a wall. You have walked past the wall before you notice that the crying has come with you.',
        'It gets cold, quite suddenly, the way it does when somebody opens a door behind you.'
    ],
    introText: 'It has its arms crossed over its chest, very neatly, like something that was laid out by people who cared. Then the mouth opens. It goes on opening for longer than it should.',
    attacks: { any: {
        bite: [
            'The jaw comes off its hook, and the neck stretches out after it, thin and straight. All of the teeth are coming for one place, just above your collar.',
            'It puts its head on one side and looks at your wrist. Then the face shoots out at it, like a fish at a fly. The body hasn\'t moved.'
        ],
        scream: [
            'It takes a breath, and the mouth opens as wide as a door. The scream fills the street from one wall to the other. You can see it coming, by the dust.',
            'It turns its head slowly from left to right while it screams, and everything in front of it falls over, one thing after another. You are next in the row.'
        ],
        drop: [
            'It drifts straight up, nearly out of sight. Then it remembers how much it used to weigh. It gets bigger very quickly.',
            'It hangs in the air above you with its arms crossed. It has stopped floating. It is like looking up at a gravestone that somebody has let go of.'
        ]
    } },
    defends: { any: {
        fold: [
            'It folds its hands over its chest, and all of it turns to stone, like a figure on a tomb. You can hear it set. You would need to break it.',
            'It closes its mouth and lies back against the air, as grey and stiff as a coffin lid. A small cut will only leave a scratch on that.'
        ],
        thin: [
            'You can see the road through it. It is in three places, and none of them is quite there, and they keep changing which one is the real one.',
            'It flickers, like a candle when a door opens. It is solid only for a moment at a time, and never twice in the same spot.'
        ],
        nails: [
            'It holds its long nails up in front of its face, slanted, like the bars of a gate. Your weapon would slide off them. There is some space between two of the bars.',
            'It crosses its arms, and the bones stick out like a roof, steep on both sides. Under the wrists there is a narrow black opening, and you can hear it breathing in there.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has begun to rock itself, and to hum. The torn parts drift back, one by one, and they lie down in their places. There are still some to come.',
            'It is stroking the place where you cut it, and singing to it, very quietly. It has closed its eyes to remember the words.'
        ],
        attackBuff: [
            'A light has come on at the back of its throat. It holds its mouth open, so that the light can get bigger. It isn\'t screaming yet.',
            'It breathes in, and in, and in. Leaves and dust are going into its mouth. It has to finish breathing in before it can do anything else.'
        ],
        playerDebuff: [
            'It is talking to you, in a kind voice, and you want to sit down. It is a long sentence. It has not come to the end of it.',
            'It sings, and your arms get heavy. It is the sort of song that has a lot of verses. It is only in the first one.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It strokes its own hair with two fingers, over and over. It seems to have forgotten that you are there.',
        'It has its face in its hands, and its shoulders are shaking. There is nothing between you and its back.',
        'It turns its head to one side, and then further to that side, to look at something behind it.'
    ],
    flavorText: {
        lowHealth: [
            'The crying has words in it now, and it is trying to hear what they are. It is not listening to you.'
        ],
        playerLowHealth: [
            'It has stopped crying. It lets its arms hang down, and it looks at you almost as if it were sorry.'
        ]
    },
    taunts: ['It turns its head to one side, and then further to that side.', 'Somewhere behind the teeth, something is still sobbing.', 'It strokes its own hair with two fingers, over and over.'],
    defeatDialogue: ['The mouth closes. It takes some time. Then there is only cold air, and then it is not even cold.'],
    victoryDialogue: ['The last thing you hear is somebody crying, and you understand, with some surprise, that this time it is about you.'],
    leaves: ['It is quiet now. You wait for the crying to start again on the other side of the wall. After a while you realize that you are standing there waiting for it, and you go on.']
});

export const HOOKED_DROWNER_DATA = monster({
    id: 'hookeddrowner', name: 'Hooked Drowner', poses: M.HOOKED_DROWNER,
    stats: { level: 2, health: 80, power: 20, guard: 0.26, magic: 0.12, gold: 15, xp: 38 },
    // Once in a fight, sometimes: ten seconds with rings (ui/ActionFight.js). chance: 1 = always.
    action: { burst: 'It lets go of the rope. It is coming at you with everything at once, and there is no time left to think.', guard: 'It curls up behind its hook', chance: 0.4 },
    attackTypes: { hook: 'precise', haul: 'heavy', coils: 'sweeping' },
    defendTypes: { crosshook: 'angled', knot: 'hardened', sink: 'shifting' },
    sound: 'dragging',
    arrives: [
        'The road is wet. It has not rained. The wet goes on ahead of you in one long, winding line, as if something had been dragged, or had dragged itself.',
        'You smell the river. There is no river here.'
    ],
    introText: 'It comes up over the edge of the road the way a boat comes up a beach. There is a hook in one hand. The rest of it takes a while to arrive.',
    attacks: { any: {
        hook: [
            'The hook comes out of nowhere, small and quick, on the end of a long, straight arm. It wants one place, just under your ribs.',
            'It has picked out a button on your coat, and it is looking at it. The point of the hook comes along the same line as the look.'
        ],
        haul: [
            'It swings the hook all the way back over its shoulder, with the whole wet weight of the rope behind it. It is at the top now. It is starting to come over.',
            'It lifts the front half of itself off the road, with the hook held high in both hands, like a man with a pickaxe. Water is pouring down on you already.'
        ],
        coils: [
            'The coils let go of each other and come around in a wide, wet ring, at the height of your knees. They are coming from the left, and they are also coming from the right.',
            'Its tail goes past you on one side, and a moment later you hear it on the other. The loop is around you, and it is getting smaller.'
        ]
    } },
    defends: { any: {
        crosshook: [
            'It holds the shaft of the hook across its body, tilted, so that whatever comes will run down it like rain. It can\'t cover its throat like that. There is a hand\'s width of it above the shaft.',
            'It has turned its shoulder, and its back is all wet scales, one over the other, and they all slope away from you. Between two of them, something is missing.'
        ],
        knot: [
            'It draws all of itself in, coil over coil, into one tight, heavy knot. It looks like something that you would tie a ship to.',
            'It pulls the knots tight, one after another, and each of them creaks. You can\'t see anything soft any more. It would take a proper blow to move that.'
        ],
        sink: [
            'It goes slack and slides down into the puddle, and it comes up again further along. Then it goes under again. It is up for a moment each time.',
            'It is slipping in and out of its own coils like soap in a bath. By the time that you have aimed at the head, the head is somewhere else.'
        ]
    } },
    magics: {
        selfBuff: [
            'Water is running back into it from all over the road, and the wounds are filling up. It has opened its mouth for it, and it is waiting for the rest.',
            'It has put its face down in the puddle, and it is drinking. The cuts on its back are closing, from the top down. It hasn\'t got to the last one.'
        ],
        attackBuff: [
            'It opens its hand. There is a light in the palm, deep down, like a lamp on the bed of a lake, and it is coming up slowly.',
            'It is winding the rope around its arm, one turn at a time, and with each turn the arm gets thicker. It is counting the turns.'
        ],
        playerDebuff: [
            'Your lungs are filling up with cold water. It is moving its lips, very slowly, and the water rises with every word. It is up to your ribs so far.',
            'It holds out its open hand to you, and your clothes get wet, and then heavy. It has laid the hook down so that it can do it.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'A little water runs out of its mouth, and it waits until that has finished.',
        'The hook has caught in the stones. It is pulling at the rope with both hands, and it has turned half away from you.',
        'It opens and closes its free hand, like somebody feeling for a rail in the dark. It is not near you at all.'
    ],
    flavorText: {
        lowHealth: [
            'It has started to leak. It has put the hook down, and it is looking at the puddle.'
        ],
        playerLowHealth: [
            'It lets the hook hang down. It is making a loop in the rope instead, and it is taking care with it.'
        ]
    },
    taunts: ['It drags the hook along the stones beside it, not to frighten you. It is only heavy.', 'It opens and closes its free hand, like somebody feeling for a rail in the dark.', 'A little water runs out of its mouth, and it waits until that has finished.'],
    defeatDialogue: ['The coils loosen, one by one. It goes out flat over the road like a wave, and like a wave it goes back.'],
    victoryDialogue: ['The hook goes in under your collar, quite neatly, and the road begins to slide away underneath you.'],
    leaves: ['There is only a wet place on the road. While you watch, it dries from the edges to the middle, and the last part to go is the shape of a hand.']
});

export const TIDE_REAPER_DATA = monster({
    id: 'tidereaper', name: 'Tide Reaper', poses: M.TIDE_REAPER,
    stats: { level: 2, health: 76, power: 21, guard: 0.2, magic: 0.14, gold: 16, xp: 40 },
    // Once in a fight, sometimes: ten seconds with rings (ui/ActionFight.js). chance: 1 = always.
    action: { burst: 'It has lost its patience with you. The strokes come faster, and faster, and there is no time left to think.', guard: 'It stands behind the blade', chance: 0.4 },
    attackTypes: { reap: 'sweeping', gather: 'precise', fell: 'heavy' },
    defendTypes: { handle: 'angled', rootdown: 'hardened', ripple: 'shifting' },
    sound: 'scythe',
    arrives: [
        'There is a sound ahead of you like somebody cutting grass. It is slow, and even, and it has been getting closer. There is no grass.',
        'A lantern is moving about in the mist beside the road, close to the ground, stopping and starting. Then it lifts its head, and it is an eye.'
    ],
    introText: 'It works its way towards you, bent over, one patient stroke after another. It has the look of something with a very large field to finish, and you are standing in it.',
    attacks: { any: {
        reap: [
            'The blade goes out as far as it will go, and comes back in one long, flat curve, at the height of your waist. It is how you cut a whole row at once.',
            'It turns on the spot, with the blade held out to one side. The curve goes all the way around, and it starts at the wall and ends at the other wall.'
        ],
        gather: [
            'It turns the blade over, and picks at you with only the tip of it, quick as a bird. It has seen a loose thread, just over your heart.',
            'It leans in close and closes one eye. The very end of the blade comes forward, straight and careful, like a needle that is looking for the hole.'
        ],
        fell: [
            'It lifts the blade straight up, and holds it there, as if it were counting. You are standing where the tree would be standing.',
            'All of its limbs push down at the ground, and it rises up high above you, with the blade over its head. Now it only has to let itself fall.'
        ]
    } },
    defends: { any: {
        handle: [
            'It brings the handle around in front of its body, on the slant. You could hit that all day, and slide off it. Next to its hand there is a small space where the handle doesn\'t reach.',
            'It leans the flat of the blade against its shoulder, like a steep roof, and stands behind it. The hole for the handle goes right through. You can see its eye in it.'
        ],
        rootdown: [
            'Every one of its limbs goes down into the road at once, and the stones crack around them. It stands there like the stump of an old tree.',
            'It pulls its limbs around itself and lets them grow together. It is bark now, all the way around. You know what people use for that.'
        ],
        ripple: [
            'The outline of it runs and wavers, like something at the bottom of a river. What you see is a hand\'s width away from where it is, and it keeps changing sides.',
            'It rocks from limb to limb, one after another, and there are a lot of them. It is never standing on the one that you are looking at.'
        ]
    } },
    magics: {
        selfBuff: [
            'It bends down, and picks things up off the road, and puts them in its mouth. It looks a bit better with each of them. It is still looking for more.',
            'It has knelt down to tie its own wounds up with string, in neat little bows. It has done two of them.'
        ],
        attackBuff: [
            'It has taken out a stone, and it is sharpening the blade with it. Long, slow strokes. It is only halfway along.',
            'It runs a thumb along the edge, and where the thumb has been, the blade begins to glow. It has a long way to go to the tip.'
        ],
        playerDebuff: [
            'The eye turns on you, and stays there. You are getting tired. It is measuring you, from the feet up, and it has got as far as your belt.',
            'It is counting under its breath, and with every number your arms get a little heavier. It is a high number that it wants.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It wipes the blade on itself, first one side and then the other. It is holding it by the wrong end.',
        'It looks past you at the rest of the road, to see how much there is still to do.',
        'It has stopped to straighten its back, with one hand behind it. It looks like something that has been bent over for years.'
    ],
    flavorText: {
        lowHealth: [
            'It has missed its own stroke, and the blade is stuck in the ground. It is leaning on it.'
        ],
        playerLowHealth: [
            'It takes a step back and looks you up and down, to see where to make the last cut. The blade is resting on the road.'
        ]
    },
    taunts: ['It wipes the blade on itself, first one side and then the other.', 'It looks past you at the rest of the road, to see how much there is still to do.', 'It makes a small, dry sound, twice, like a stone on a blade.'],
    defeatDialogue: ['It lays the blade down on the ground, carefully, with the edge turned away from you. Then it lies down next to it.'],
    victoryDialogue: ['One long, flat stroke. You did not feel it at all. You only notice that you are looking at the sky.'],
    leaves: ['Along the side of the road, for as far as you can see, there is a row of small, neat bundles, tied up with string. You do not go over to look at them.']
});

export const MANY_ARMED_DEAD_DATA = monster({
    id: 'manyarmeddead', name: 'Many-Armed Dead', poses: M.MANY_ARMED_DEAD,
    stats: { level: 3, health: 94, power: 20, guard: 0.34, magic: 0.07, gold: 20, xp: 47 },
    // Once in a fight, sometimes: ten seconds with rings (ui/ActionFight.js). chance: 1 = always.
    action: { burst: 'All of the arms have stopped arguing. They are coming at the same time, and there is no time left to think.', guard: 'The blades close in front of it', chance: 0.4 },
    attackTypes: { cleave: 'heavy', spears: 'precise', wheel: 'sweeping' },
    defendTypes: { cross: 'angled', wall: 'hardened', changehands: 'shifting' },
    sound: 'blades',
    arrives: [
        'Two people are arguing in the road ahead, in low voices, or perhaps it is five. When you come around the corner there is only one of them.',
        'You find a sword lying in the road. You are bending down to look at it when a hand comes past your shoulder and picks it up.'
    ],
    introText: 'It has more arms than it needs, and there is something sharp in every one. It takes them a moment to agree that they have all seen you.',
    attacks: { any: {
        cleave: [
            'The arm with the big blade goes up, and two of the others go up to help it. They need all three. It is going to come down like a gate.',
            'Four hands take hold of the same sword, and they lift it up behind its heads. All the other arms have let go of everything, to keep the balance.'
        ],
        spears: [
            'One arm comes over its shoulder, with something long and thin in the hand. It is aiming at your eye. All the other arms are holding still, so as not to spoil it.',
            'One of the heads says a word, and one of the arms answers. A thin blade comes straight out of the middle of it, in a line with your throat.'
        ],
        wheel: [
            'It begins to turn on the spot, with all of its arms held out. There is a blade at your left, and then there is a blade at your right, and then there are no gaps.',
            'The arms on both sides open, as far as they will go. There is steel at the end of every one, and they are all beginning to swing inwards.'
        ]
    } },
    defends: { any: {
        cross: [
            'Two blades come up and cross in front of its heads, on the slant. Anything that you swing at it will run down one of them. Under the place where they cross, there is a gap as wide as your hand.',
            'It holds its swords like the poles of a tent, and it stands inside. The sides are steep. The door of the tent doesn\'t quite close.'
        ],
        wall: [
            'Every arm closes in at once, with the blades flat, edge against edge. There isn\'t a gap anywhere. It is a door now, and it is locked.',
            'It locks all of its elbows, and the steel stops shaking. You could hang a bell on it. You will have to go through that, and not around it.'
        ],
        changehands: [
            'It passes the blades from hand to hand to hand. For a moment, there is always one empty hand. It is never the same one.',
            'The arms are changing places so fast that you hear it more than you see it. Something slow would arrive when the hole had already moved.'
        ]
    } },
    magics: {
        selfBuff: [
            'One of the hands has put down its knife, and begun to sew. Two others are holding the cut together. Everybody is watching the needle.',
            'It has found an arm on the road, and it is trying it on. It doesn\'t fit there. It tries another place.'
        ],
        attackBuff: [
            'All of the mouths are saying the same word, over and over, and the blades have started to glow at the edges. They are not together yet. They are getting closer.',
            'The hands are all rubbing their blades on each other, faster and faster. Sparks are flying. Not one of them is pointing at you.'
        ],
        playerDebuff: [
            'The heads are taking turns at saying your name, and each time it feels a bit less like yours. There are more heads that haven\'t had a turn.',
            'One of the hands is writing something in the air, and your fingers are getting stiff. It writes slowly, like a child. It is on the second line.'
        ]
    },
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'The heads are arguing about something, in low voices. All of the arms are waiting to hear who wins.',
        'One of its hands is holding one of its other hands. The blades have come down.',
        'It has dropped a knife, and four arms have reached down for it at the same time.'
    ],
    flavorText: {
        lowHealth: [
            'Some of the arms are pulling to the left, and the others are pulling to the right. Nobody is guarding the middle.'
        ],
        playerLowHealth: [
            'The arms have come down, one after another. It is having a discussion about you.'
        ]
    },
    taunts: ['The heads look at each other, and then at you.', 'One of its hands is holding one of its other hands.', 'It taps two of the blades together, twice, as if it were calling a room to order.'],
    defeatDialogue: ['The arms let go, one at a time. You count the blades as they hit the road. It takes much longer than you would like.'],
    victoryDialogue: ['There is some discussion about you. You do not hear how it ends.'],
    leaves: ['One hand is still holding on to the edge of the road. You step over it. When you have gone a little way you hear it let go.']
});
