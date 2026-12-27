/**
 * road.js - the scenes for things that find you while you travel on the map.
 * They work for every part. The place you were going to is in g.encounter.to.
 */
import { VISUAL_ASSETS } from '../../systems/VisualAssets.js';
import { MONSTERS } from '../../systems/BattleDialogue.js';
import { MAP_LOCATIONS } from '../MapData.js';
import { slipAway } from '../../systems/Encounters.js';

const L = VISUAL_ASSETS.LOCATIONS;
/** The road does not look the same every time. It stays the same for one whole meeting. */
const ROADS = [{ art: L.ROAD_MIST, focus: '45%' }, { art: L.ROAD_ARCH, focus: '30%' }];
/** The empty streets on the way to the great hall: first the near end, then the far end. */
export const HALL_STREETS = [{ art: L.ROAD_ARCH, focus: '30%' }, { art: L.ROAD_MIST, focus: '45%' }];
const toTheHall = (g) => g.flag('hallAt');
const ON_THE_ROAD = { place: (g) => (toTheHall(g)
    ? { name: 'The way to the great hall', about: '', ...HALL_STREETS[toTheHall(g) === 'far' ? 1 : 0] }
    : { name: 'On the road', about: '', ...ROADS[g.roads.met % ROADS.length] }), music: false, ambience: ['wind', 'drone'] };
const foe = (g) => MONSTERS[g.encounter.monster];
const arrive = (g) => MAP_LOCATIONS[g.encounter.to].scene(g);
/** The same line for the same meeting, however often the scene is loaded. */
export const lineFor = (g, list) => list[(g.tally.fights + g.roads.met) % list.length];

const fight = (options = {}) => (g) => ({ monster: g.encounter.monster, win: foe(g).after || 'RoadAfter', flee: 'RoadFled', options });

/** What you can see of a place from the road. */
const IN_SIGHT = {
    ASHEN_ROAD: 'the ashen road', TOWN_SQUARE: 'the smoke over the square', MERCHANTS_SHOP: "the merchant's sign", DROWNED_LANTERN: 'the windows of the Drowned Lantern',
    DARK_ALLEY: 'the top of the alley', BAZAAR_STREETS: 'the roofs of the bazaar', OLD_CHAPEL: 'the green windows of the chapel', BUTCHERS_ROW: "the smoke over Butcher's Row",
    HIDDEN_PASSAGES: 'the way down to the drains', SHARD_CHAMBER: 'the roof of the great hall', EAST_GATE: 'the east gate'
};

export const ROAD_SCENES = {
    RoadEncounter: {
        ...ON_THE_ROAD,
        texts: (g) => [
            { sound: foe(g).sound, content: lineFor(g, foe(g).arrives) },
            { show: g.encounter.monster, ambience: ['wind', 'drone', 'heartbeat'], content: foe(g).introText }
        ],
        choices: [
            { text: 'Fight', battle: fight() },
            { text: 'Try to slip away', hint: 'It may see you', next: (g) => (slipAway(g) ? 'RoadFled' : 'RoadCaught') }
        ]
    },
    RoadCaught: {
        ...ON_THE_ROAD, ambience: ['wind', 'drone', 'heartbeat'],
        texts: (g) => [{ show: g.encounter.monster, content: 'You get perhaps ten steps. You do not hear it behind you. You only notice that the ground in front of you has got darker.' }],
        choices: [{ text: 'Turn around', battle: fight({ lead: 'monster', opening: 'You turn around too late. [[It strikes first]]' }) }]
    },
    RoadFled: {
        ...ON_THE_ROAD, ambience: ['wind'],
        texts: (g) => [`You go over a wall, and through somebody's garden, and you do not look back until you have to stop for breath. Nothing has followed you. You can see ${toTheHall(g) ? 'the roof of the great hall' : IN_SIGHT[g.encounter.to] || MAP_LOCATIONS[g.encounter.to].name} from here.`],
        next: arrive
    },
    RoadAfter: {
        ...ON_THE_ROAD, ambience: ['wind'],
        texts: (g) => (foe(g).lastWords ? [
            { voice: '?', ambience: [], content: lineFor(g, foe(g).lastWords) },
            { ambience: ['wind'], content: lineFor(g, foe(g).leaves) }
        ] : [lineFor(g, foe(g).leaves)]),
        next: arrive
    },

    // ---------------------------------------------------------------- the one with the pole
    // It happens once in a game, or never. Nobody explains it, here or anywhere else.
    LampOut: {
        ...ON_THE_ROAD, ambience: ['wind'],
        texts: [
            'The dark comes off it slowly, like a coat that is too big. What is left does not get up. The pole is lying in the road, and the little lantern has rolled away from it, and gone out.',
            { sound: 'match', art: 'LAMP_MATCH', content: 'You have one match. You do not remember picking it up. You could not say why you light the lantern with it, except that it seems wrong to leave it.' },
            { art: 'LAMP_MAN', ambience: [], content: 'There is a man kneeling in the road. He is not young. He has both hands over his face, the way you do when somebody has come in and put the light on.' },
            { art: 'LAMP_MAN', ambience: [], voice: '?', content: '"Is it morning?" he says.' }
        ],
        choices: [
            { text: 'Yes', next: 'LampYes', do: { light: 1, flags: { lamp: 'yes' } } },
            { text: 'Not yet', next: 'LampNotYet', do: { flags: { lamp: 'notYet' } } },
            { text: 'Blow out the lantern', next: 'LampDark', do: { shadow: 1, flags: { lamp: 'dark' } } }
        ]
    },
    LampYes: {
        ...ON_THE_ROAD, ambience: [],
        do: { xp: 20, achievement: { id: 'lamplighter', name: 'Forty-One', text: 'Told him that it was morning.' } },
        texts: [
            { art: 'LAMP_MAN', content: 'His shoulders come down. He breathes out for a long time. "Then I can stop," he says, into his hands, and you hear that he is smiling.' },
            { ambience: ['wind'], content: 'The lantern burns down and goes out. There is a pole lying in the road, and an old coat, folded. It is the middle of the night. You carry on walking.' }
        ],
        next: arrive
    },
    LampNotYet: {
        ...ON_THE_ROAD, ambience: [],
        do: { xp: 20, achievement: { id: 'lamplighter', name: 'Forty-One', text: 'Told him that it was not morning yet.' } },
        texts: [
            { art: 'LAMP_MAN', content: '"No," he says. "No, I thought not." He does not sound angry. He sounds like a man who has had his tea, and is getting up from the table.' },
            { sound: 'pole', ambience: ['wind'], content: 'When you look back there is a small light a long way down the road. It goes along a little, and it stops, and it goes up. Then it goes along a little further.' }
        ],
        next: arrive
    },
    LampDark: {
        ...ON_THE_ROAD, ambience: [],
        do: { gold: 20 },
        texts: [
            'It is quicker than you would think. In the dark you hear him say "Oh," quite politely, the way you would if somebody had taken your chair.',
            { ambience: ['wind'], content: 'You go through his coat by feel. There are twenty gold coins, and a box with one match missing. You do not hear him any more after that, and you listen, all the way there.' }
        ],
        next: arrive
    }
};
