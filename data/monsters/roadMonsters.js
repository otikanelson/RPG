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
        bite: 'The jaw comes unhooked, and the whole face shoots forward, all teeth, at one small part of you.',
        scream: 'It screams. The sound comes at you like water coming down a street, as wide as the houses.',
        drop: 'It drifts straight up, almost out of sight, and then it remembers how much it used to weigh.'
    } },
    defends: { any: {
        fold: 'It folds its hands over its face, and everything under them goes as still and as hard as a carved lid.',
        thin: 'You can see the road through it. Then you can see mostly road.',
        nails: 'It holds its long nails up in front of it, slanted, like the bars of a gate.'
    } },
    magics: {
        selfBuff: 'It rocks itself, and hums. The torn parts of it drift back and settle.',
        attackBuff: 'A light comes on at the back of its throat.',
        playerDebuff: 'It says something very quietly, in a kind voice. Your arms get heavy, and you want to sit down.'
    },
    flavorText: {
        lowHealth: ['The crying has started to have words in it. You do your best not to listen to them.'],
        playerLowHealth: ['It has stopped crying. It looks almost sorry for you.']
    },
    taunts: ['It turns its head to one side, and then further to that side.', 'Somewhere behind the teeth, something is still sobbing.', 'It strokes its own hair with two fingers, over and over.'],
    defeatDialogue: ['The mouth closes. It takes some time. Then there is only cold air, and then it is not even cold.'],
    victoryDialogue: ['The last thing you hear is somebody crying, and you understand, with some surprise, that this time it is about you.'],
    leaves: ['It is quiet now. You wait for the crying to start again on the other side of the wall. After a while you realize that you are standing there waiting for it, and you go on.']
});

export const HOOKED_DROWNER_DATA = monster({
    id: 'hookeddrowner', name: 'Hooked Drowner', poses: M.HOOKED_DROWNER,
    stats: { level: 2, health: 80, power: 20, guard: 0.26, magic: 0.12, gold: 15, xp: 38 },
    attackTypes: { hook: 'precise', haul: 'heavy', coils: 'sweeping' },
    defendTypes: { crosshook: 'angled', knot: 'hardened', sink: 'shifting' },
    sound: 'dragging',
    arrives: [
        'The road is wet. It has not rained. The wet goes on ahead of you in one long, winding line, as if something had been dragged, or had dragged itself.',
        'You smell the river. There is no river here.'
    ],
    introText: 'It comes up over the edge of the road the way a boat comes up a beach. There is a hook in one hand. The rest of it takes a while to arrive.',
    attacks: { any: {
        hook: 'The hook comes out of nowhere, small and quick, reaching for a place just under your ribs.',
        haul: 'It swings the hook all the way back over its shoulder, with a rope\'s weight behind it, and brings it down.',
        coils: 'The coils let go of each other and come around in a wide, wet ring, at the height of your knees.'
    } },
    defends: { any: {
        crosshook: 'It holds the shaft of the hook across itself, tilted, ready to turn whatever comes.',
        knot: 'It draws all of itself in, coil over coil, into one tight, heavy knot.',
        sink: 'It lets itself go slack and slides down into its own shadow, like something going under.'
    } },
    magics: {
        selfBuff: 'Water runs out of it, and then runs back in. It takes the wounds along.',
        attackBuff: 'It opens its hand. There is a light in the palm, deep down, like a lamp on the bed of a lake.',
        playerDebuff: 'Your lungs are full of cold water. Then they are not. But for a moment they were.'
    },
    flavorText: {
        lowHealth: ['It has started to leak. It keeps looking down at the puddle.'],
        playerLowHealth: ['It has let the hook hang down. It is making a loop in the rope instead.']
    },
    taunts: ['It drags the hook along the stones beside it, not to frighten you. It is only heavy.', 'It opens and closes its free hand, like somebody feeling for a rail in the dark.', 'A little water runs out of its mouth, and it waits until that has finished.'],
    defeatDialogue: ['The coils loosen, one by one. It goes out flat over the road like a wave, and like a wave it goes back.'],
    victoryDialogue: ['The hook goes in under your collar, quite neatly, and the road begins to slide away underneath you.'],
    leaves: ['There is only a wet place on the road. While you watch, it dries from the edges to the middle, and the last part to go is the shape of a hand.']
});

export const TIDE_REAPER_DATA = monster({
    id: 'tidereaper', name: 'Tide Reaper', poses: M.TIDE_REAPER,
    stats: { level: 2, health: 76, power: 21, guard: 0.2, magic: 0.14, gold: 16, xp: 40 },
    attackTypes: { reap: 'sweeping', gather: 'precise', fell: 'heavy' },
    defendTypes: { handle: 'angled', rootdown: 'hardened', ripple: 'shifting' },
    sound: 'scythe',
    arrives: [
        'There is a sound ahead of you like somebody cutting grass. It is slow, and even, and it has been getting closer. There is no grass.',
        'A lantern is moving about in the mist beside the road, close to the ground, stopping and starting. Then it lifts its head, and it is an eye.'
    ],
    introText: 'It works its way towards you, bent over, one patient stroke after another. It has the look of something with a very large field to finish, and you are standing in it.',
    attacks: { any: {
        reap: 'The blade goes out as far as it will go, and comes back in one long, flat curve at the height of your waist.',
        gather: 'It turns the blade over, and picks at you with the very tip of it, quick as a bird.',
        fell: 'It lifts the blade straight up, holds it there as if it were counting, and lets it fall.'
    } },
    defends: { any: {
        handle: 'It brings the handle around in front of its body, on the slant, and waits.',
        rootdown: 'Every one of its limbs goes down into the road at once, and it stands there like a stump.',
        ripple: 'It stirs, all along its length, and the outline of it runs and wavers like something seen through water.'
    } },
    magics: {
        selfBuff: 'It bends down, and picks something up off the road, and puts it in its mouth. It looks better at once.',
        attackBuff: 'It runs a thumb along the blade. The eye gets brighter.',
        playerDebuff: 'The eye turns on you, and stays there. You feel yourself being measured.'
    },
    flavorText: {
        lowHealth: ['The strokes are getting shorter. It does not stop, but it has begun to miss.'],
        playerLowHealth: ['It takes a step back, and looks you up and down, to see where to make the last cut.']
    },
    taunts: ['It wipes the blade on itself, first one side and then the other.', 'It looks past you at the rest of the road, to see how much there is still to do.', 'It makes a small, dry sound, twice, like a stone on a blade.'],
    defeatDialogue: ['It lays the blade down on the ground, carefully, with the edge turned away from you. Then it lies down next to it.'],
    victoryDialogue: ['One long, flat stroke. You did not feel it at all. You only notice that you are looking at the sky.'],
    leaves: ['Along the side of the road, for as far as you can see, there is a row of small, neat bundles, tied up with string. You do not go over to look at them.']
});

export const MANY_ARMED_DEAD_DATA = monster({
    id: 'manyarmeddead', name: 'Many-Armed Dead', poses: M.MANY_ARMED_DEAD,
    stats: { level: 3, health: 94, power: 20, guard: 0.34, magic: 0.07, gold: 20, xp: 47 },
    attackTypes: { cleave: 'heavy', spears: 'precise', wheel: 'sweeping' },
    defendTypes: { cross: 'angled', wall: 'hardened', changehands: 'shifting' },
    sound: 'blades',
    arrives: [
        'Two people are arguing in the road ahead, in low voices, or perhaps it is five. When you come around the corner there is only one of them.',
        'You find a sword lying in the road. You are bending down to look at it when a hand comes past your shoulder and picks it up.'
    ],
    introText: 'It has more arms than it needs, and there is something sharp in every one. It takes them a moment to agree that they have all seen you.',
    attacks: { any: {
        cleave: 'The arm with the big blade goes up, and two of the others go up to help it. It comes down like a gate.',
        spears: 'The arms at the back stab over its shoulders, long and thin and straight, one after the other.',
        wheel: 'It begins to turn on the spot, with all of its arms held out, faster and faster.'
    } },
    defends: { any: {
        cross: 'Two blades come up and cross in front of its heads, edge to edge, on the slant.',
        wall: 'Every arm closes in at once. There is nothing left in front of you but flat steel.',
        changehands: 'It passes the blades from hand to hand to hand, so quickly that you can\'t tell which arm is empty.'
    } },
    magics: {
        selfBuff: 'One of the hands puts down its knife, and begins to sew.',
        attackBuff: 'All of the mouths say the same word. The blades start to glow at the edges.',
        playerDebuff: 'One of the heads looks at you, and says your name. It should not know your name.'
    },
    flavorText: {
        lowHealth: ['Some of the arms have started to pull in different directions.'],
        playerLowHealth: ['The smallest arm waves at you. It may only be a twitch.']
    },
    taunts: ['The heads look at each other, and then at you.', 'One of its hands is holding one of its other hands.', 'It taps two of the blades together, twice, as if it were calling a room to order.'],
    defeatDialogue: ['The arms let go, one at a time. You count the blades as they hit the road. It takes much longer than you would like.'],
    victoryDialogue: ['There is some discussion about you. You do not hear how it ends.'],
    leaves: ['One hand is still holding on to the edge of the road. You step over it. When you have gone a little way you hear it let go.']
});
