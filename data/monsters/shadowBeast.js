// Shadow Beast Battle Data
// Stats, move types and all battle text for this monster.

import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';

export const SHADOW_BEAST_DATA = {
    id: "shadowbeast",
    name: "Shadow Beast",
    roams: true,
    image: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST.idle,
    poses: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST,
    stats: { level: 2, health: 72, power: 19, guard: 0.28, magic: 0.12, gold: 14, xp: 36 },

    // What each move really is. This decides which answer beats it (see BattleCalculations.js).
    attackTypes: { lunge: 'precise', slash: 'heavy', engulf: 'sweeping', phase: 'sweeping' },
    defendTypes: { dissipate: 'shifting', absorb: 'shifting', counter: 'angled', reflect: 'hardened' },
    
    // Introduction text when battle begins
    sound: 'shadow',
    arrives: [
        "Your shadow is lying on the road in front of you. It takes you a moment to work out what is wrong with that. The light is in front of you as well.",
        "There is a dark place in the road, like a puddle. You walk around it. When you look again it is still in front of you."
    ],
    introText: "It stands up out of the road, a little at a time, until it is much taller than you are. It has too much arm for one body. It leans on its knuckles, and it turns its head, and it looks at you with its mouth.",
    // What a voice says when it is over. Nobody explains it, and nobody asks.
    lastWords: [
        "It comes apart, and there is a voice, quite an ordinary one, a little out of breath. \"Is somebody minding the shop?\" it says.",
        "It comes apart, and somebody says, \"Tell the children to come in now.\" There is nobody there to have said it.",
        "It comes apart, and a voice says, very politely, \"Sorry. I think that is my seat.\"",
        "It comes apart slowly, from the outside in. \"I only went out for milk,\" says the last of it.",
        "It comes apart. \"Is it Thursday?\" says a voice. It sounds as if a great deal depends on the answer."
    ],
    leaves: [
        "Then there is only the road, and your own shadow, behind you, where it belongs. You check it again a little further on.",
        "There is nothing left on the stones. You stand there for a while with your weapon in your hand, feeling as if you had walked in on something."
    ],
    
    attacks: { any: {
        lunge: [
            'One arm gets longer. It gets thinner as well, until it is hardly more than a line in the air, and the end of the line is moving towards your chest.',
            'It pulls all of itself into one long finger. The rest of it is almost gone. The finger is pointing at your heart, and it is very steady.'
        ],
        slash: [
            'Both of its arms go up, and they grow together into one blade, as long as a door. It holds the blade over its head for a moment. Even a shadow can be heavy.',
            'It stands up as tall as the houses. All the darkness in it runs up into its fists, and the fists are above you now, and they stop going up.'
        ],
        engulf: [
            'It opens out like a cloak. One side of it goes around you on the left, and the other side goes around you on the right, and they are looking for each other.',
            'The dark comes in along the ground, from every side at once. There is still a bit of light where you are standing. It is getting smaller.'
        ],
        phase: [
            'It falls flat on the road, and then the shadow begins to go around you in a circle, quite fast. Arms are coming up out of all of it.',
            'It is gone. There is a ring of darkness on the stones, with you in the middle, and the edge of it has started to swing.'
        ]
    } },
    defends: { any: {
        dissipate: [
            'It falls apart into smoke, and comes back a step further to the left. Then it does it again, to the right. It is never whole for longer than a blink.',
            'It is there, and it isn\'t, and it is there again, somewhere else. If you raise your arm first, it will have moved by the time that it comes down.'
        ],
        absorb: [
            'Holes open in it, and close, and open in other places. You can see the road through them. Wherever you look, that is where the hole is.',
            'It runs like water in a tilted dish, from one side of itself to the other. There is always some of it in front of you. It is never the same part for long.'
        ],
        counter: [
            'It folds one long arm across itself, bent like a roof. A swing will only slide down it. Behind the elbow, in a place about as wide as a coin, you can see something red.',
            'It turns its side to you, all slopes and edges, with nothing flat to hit. There is one thin crack between its arm and its ribs, and the crack stays where it is.'
        ],
        reflect: [
            'The darkness sets, like ice on a bucket. It stands quite still behind it. You tap it with the point of your weapon, and it doesn\'t leave a mark.',
            'It goes hard all over, and it shines, and you can see your own face in it. There is no crack in it anywhere. It would have to be broken like a window.'
        ]
    } },
    magics: {
        selfBuff: [
            'It has turned away from you, towards the darkest corner, and it is drinking. The wounds are closing. It is not a quick drinker.',
            'All the small shadows in the road begin to crawl towards it. It has put its arms down to let them climb up. They are not all there yet.'
        ],
        attackBuff: [
            'It breathes in, and it goes on breathing in. The red in its eyes is getting brighter. It has forgotten about its hands.',
            'It stands with its head back, and it gets a little taller, and a little taller. It isn\'t finished. It isn\'t looking at you.'
        ],
        playerDebuff: [
            'It has put one hand down on YOUR shadow. You feel it in your knees. It has to bend down to do it, and it has to stay bent down.',
            'Something cold is climbing up your legs, slowly. It is coming out of its open hands, and it needs both of them.'
        ]
    },

    // Player attacking dialogues (successful attacks against monster)
    playerAttacks: {
        sword: {
            vsDissipate: "You anticipate the beast's transformation, adjusting your sword's path to strike as it begins to reform.",
            vsAbsorb: "Your blade glows with determined energy, cutting through the shadow's attempt to absorb your attack.",
            vsCounter: "You twist your sword with practiced skill, breaking free of the shadow's grasp before it can take hold.",
            vsReflect: "Reading the creature's defense, you feint and strike from an unexpected angle, bypassing its reflective surface."
        },
        axe: {
            vsDissipate: "The sheer force of your axe disrupts the beast's transformation, catching it between solid and insubstantial forms.",
            vsAbsorb: "Your mighty swing carries too much power for the shadow to absorb, tearing through its defenses.",
            vsCounter: "You plant your feet firmly, using your axe's momentum to resist the shadow's attempt to unbalance you.",
            vsReflect: "Your axe crashes through the crystallized shadow with brute force, shattering its defensive structure."
        },
        dagger: {
            vsDissipate: "With supernatural speed, your dagger finds the exact moment when the beast begins to solidify.",
            vsAbsorb: "Your dagger moves with such precision that it finds the shadow's core, striking where absorption is impossible.",
            vsCounter: "You twist away from the grasping darkness, using your dagger to sever the shadow tendrils.",
            vsReflect: "You throw your dagger with perfect timing, striking before the shadow can form its reflective defense."
        }
    },
    
    // Player defending dialogues (successful defenses against monster attacks)
    playerDefends: {
        sword: {
            vsLunge: "You angle your sword perfectly, splitting the shadow's lunge attack and dissipating its force.",
            vsSlash: "Your blade dances in precise arcs, intercepting each shadow blade before it can reach you.",
            vsEngulf: "You create a barrier of continuous motion with your sword, keeping the encroaching darkness at bay.",
            vsPhase: "With warrior's intuition, you pivot at the last second, your sword meeting the beast as it reforms."
        },
        axe: {
            vsLunge: "You bring your axe down with perfect timing, cleaving through the shadow spear before it reaches you.",
            vsSlash: "The broad sweep of your axe creates a zone of safety, cutting through the shadow tendrils.",
            vsEngulf: "You spin with your axe extended, the weapon's reach and weight creating a perimeter the shadows cannot cross.",
            vsPhase: "As the beast materializes, you're already turning, your axe completing its arc directly into the reforming shadow."
        },
        dagger: {
            vsLunge: "You sidestep with extraordinary precision, your dagger scoring the shadow lance as it passes.",
            vsSlash: "Your dagger becomes a blur, deflecting each shadow blade with minimal movement and maximum efficiency.",
            vsEngulf: "You dance through the encroaching darkness, your dagger disrupting the shadow's pattern at key points.",
            vsPhase: "You sense the beast's reformation before it happens, your dagger already waiting at the point of materialization."
        }
    },
    
    // Player counter dialogues (successful counters)
    playerCounters: {
        sword: {
            vsLunge: "You sidestep the shadow lance and riposte with your sword, catching the beast mid-extension when it's most vulnerable.",
            vsSlash: "You parry the shadow blades and follow through with a devastating counter-slash that tears through the creature's form.",
            vsEngulf: "As the darkness closes in, you leap forward with your sword extended, striking the beast's core before it can complete its engulfing attack.",
            vsPhase: "The moment the shadow reforms, you're already spinning, your sword creating a whirlwind that catches the surprised beast."
        },
        axe: {
            vsLunge: "You let the shadow lance pass by your shoulder, then bring your axe around in a brutal counter that cleaves through the extended darkness.",
            vsSlash: "You duck under the shadow blades and swing upward with tremendous force, disrupting the creature's attack pattern entirely.",
            vsEngulf: "You charge into the expanding darkness, your axe spinning in a defensive pattern that transforms into a devastating offensive strike.",
            vsPhase: "Anticipating the beast's rematerialization, you're already mid-swing, your axe meeting shadow-flesh the instant it reforms."
        },
        dagger: {
            vsLunge: "You twist away from the shadow lance with acrobatic grace, your dagger finding the beast's core in the same fluid motion.",
            vsSlash: "You weave through the shadow blades like a dancer, each movement bringing your dagger closer until you strike with lethal precision.",
            vsEngulf: "You dive through a gap in the encroaching darkness, your dagger piercing the beast's center before it can close the trap.",
            vsPhase: "You throw your dagger at the exact point of the beast's rematerialization, the blade embedding itself before the creature can react."
        }
    },
    
    // Player dodge dialogues (successful evasions)
    playerDodges: {
        sword: {
            vsLunge: "You pivot on your heel, your sword creating a protective arc as the shadow lance passes harmlessly by.",
            vsSlash: "You duck and weave with your sword held defensively, the shadow blades missing you by mere inches.",
            vsEngulf: "You backflip away from the expanding darkness, your sword cutting a path through any tendrils that reach for you.",
            vsPhase: "You sense the attack before it comes, rolling away as the beast materializes where you stood a moment ago."
        },
        axe: {
            vsLunge: "You swing your axe in a wide arc, using its momentum to propel yourself out of the shadow lance's path.",
            vsSlash: "You drop into a crouch, your axe raised above you to deflect any shadows that come too close as the attack passes overhead.",
            vsEngulf: "You leap backward with surprising agility for someone wielding an axe, staying just ahead of the encroaching darkness.",
            vsPhase: "You spin away from the rematerializing beast, your axe extended to keep it at a distance."
        },
        dagger: {
            vsLunge: "You slip to the side with fluid grace, your dagger deflecting the shadow lance at the last possible moment.",
            vsSlash: "You become a blur of motion, your small stature and speed allowing you to weave through the shadow blades untouched.",
            vsEngulf: "You sprint along the edge of the expanding darkness, your dagger cutting any tendrils that reach for you as you escape.",
            vsPhase: "You sense the spatial distortion and roll away, coming up in a defensive stance as the beast reforms."
        }
    },
    
    // Your turn, and it is doing nothing to stop you.
    opens: [
        'It leans on its knuckles and turns its head from side to side, as if it had lost you. Its chest is wide open.',
        'It has caught its own arm in a crack between the stones, and it is trying to pull it out. For the moment, that is all it is doing.',
        'It is looking at your shadow, and not at you. It puts out a hand, slowly, to see if it will do the same.'
    ],
    flavorText: {
        lowHealth: [
            'Bits of it are blowing away down the road. It is reaching after them with both hands.'
        ],
        playerLowHealth: [
            'You are bleeding. It has stopped, with its arms hanging down, to look at how long your shadow has got.'
        ]
    },

    // Taunts and battle cries
    taunts: [
        "The shadow beast releases a chilling shriek that seems to pull at your very soul.",
        "Darkness coalesces around the creature as it prepares its next move, eyes locked on you.",
        "The beast's form ripples with anticipation, hungry for your defeat.",
        "A whisper of malevolent laughter emanates from the creature's shadowy mass.",
        "The shadow beast's eyes narrow, red light intensifying as it studies your fighting style."
    ],
    
    // Victory dialogue (when player defeats the shadow beast)
    defeatDialogue: [
        "The shadow beast lets out a final, pitiful wail as its form begins to dissolve.",
        "Darkness scatters like smoke in the wind as the creature's essence dissipates.",
        "The red eyes dim and fade, the beast's malevolent presence finally vanquished.",
        "With a sound like a sigh of wind through dead trees, the shadow beast collapses into nothingness."
    ],
    
    // Defeat dialogue (when shadow beast defeats player)
    victoryDialogue: [
        "The shadow beast towers over you as darkness closes in around your vision.",
        "The creature's red eyes are the last thing you see as shadows engulf you completely.",
        "A triumphant shriek echoes through the alley as the beast claims its victory."
    ]
};

/** No two of them are alike. These share everything except what they look like. */
export const SHADOW_BEAST_BURNT_DATA = {
    ...SHADOW_BEAST_DATA,
    key: 'Shadow Beast, burnt',
    image: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_BURNT.idle,
    focus: '65% 5%',
    poses: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_BURNT,
    introText: "It is standing with its head bowed, like somebody waiting to be spoken to. It is black all the way through, like a log at the end of the night, and here and there it is still burning. Only the hands are white."
};
export const SHADOW_BEAST_SMOKE_DATA = {
    ...SHADOW_BEAST_DATA,
    key: 'Shadow Beast, smoke',
    image: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_SMOKE.idle,
    poses: VISUAL_ASSETS.MONSTERS.SHADOW_BEAST_SMOKE,
    introText: "The mist in front of you opens two eyes. Then you begin to see the rest of it, and you wish that it had stopped at the eyes. There are hands everywhere. The nearest one is already held out to you."
};

/**
 * One of them is different, and you can only ever meet it once (see data/encounters.js).
 * It goes by the same name, because nobody in the story knows any better.
 */
export const LAMPLIGHTER_DATA = {
    ...SHADOW_BEAST_DATA,
    key: 'Lamplighter',
    image: VISUAL_ASSETS.MONSTERS.LAMPLIGHTER.idle,
    focus: '92% 0%',      // which part of the picture must stay in view: the face and the lantern
    poses: VISUAL_ASSETS.MONSTERS.LAMPLIGHTER,
    stats: { ...SHADOW_BEAST_DATA.stats, health: 84, power: 20, gold: 41, xp: 54 },
    sound: 'pole',
    arrives: ["Something is coming along the road towards you, very slowly. It walks a little way, and it stops, and it reaches up as high as it can. Then it walks a little way further, and it stops again."],
    introText: "It is the same darkness that you have seen before, with the same eyes in it. But this one is carrying a long pole with a hook at the end, and a little lantern hangs from the hook. The lantern is out. It holds the pole very carefully, like something that belongs to its employer.",
    opens: [
        'It lifts the pole up as high as it will go, to a place where there is nothing. It waits there, with its head back.',
        'It is trying to go around you. It has the pole in both hands, and it is only looking at the road.',
        'It says something that could be the name of a street. Then it listens, as if somebody might tell it the way.'
    ],
    taunts: [
        "It lifts the pole up as high as it will go, to a place where there is nothing, and waits, and lowers it again.",
        "It makes a sound that could be the name of a street.",
        "It takes a step to one side. You understand that it is trying to go around you."
    ],
    flavorText: {
        lowHealth: ["It keeps looking back along the road, at all the lamps that it has not lit. It has lowered the pole."],
        fullHealth: ["It does not seem to be angry. It seems to be late."],
        playerLowHealth: ["It bends down to look at you, the way you would look at a wick, to see if there is any more in it."],
        stalemate: ["It moves the pole from one hand to the other."]
    },
    defeatDialogue: ["The pole slips. It reaches up with both hands, and it goes on reaching."],
    victoryDialogue: ["It bends down over you, quite gently, and it breathes in, and it blows."],
    lastWords: null,
    after: 'LampOut'      // his own ending: data/story/road.js
};
