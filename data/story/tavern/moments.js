/** moments.js - arriving, standing by the fire, the last candle, and going out again. */
import { tonight, change, cheer, burn, mark, did, isHere, part, turnOf } from '../../../systems/House.js';
import { know } from '../../../systems/Talking.js';
import { GROUPS, FIRESIDE } from './crowd.js';
import { PEOPLE } from './people/index.js';
import { roll, home } from './evening.js';
import { visitorWaits, corinTonight } from './visitors.js';
import { greeting } from './extras.js';
import { canSeeTheOar } from '../part1/missions/bishop.js';

const times = (g, what) => { const m = (g.folk[`count:${what}`] ||= { n: 0 }); m.n += 1; return m.n - 1; };
const lines = (v) => [v].flat().map((l) => (typeof l === 'string' ? { content: l } : l));

// ---------------------------------------------------------------- the big moments with everybody (crowd.js)
const speakers = (group) => group.lines.map(([who]) => who).filter(Boolean);
const ready = (g, group) => !g.folk[`group${group.id}`] && (!group.when || group.when(g)) && ['supper', 'late'].includes(part(g)) && group.needs.every((w) => isHere(g, w)) && speakers(group).filter((w) => isHere(g, w)).length >= group.least;
/** Standing by the fire: one of the big moments, or only the fire. */
export const fireside = (g) => { const all = GROUPS.filter((x) => ready(g, x)); return all.length ? `Group${turnOf(all, tonight(g).n).id}` : 'TavernFire'; };

const OUTSIDE = [
    { art: 'outside', ambience: ['rain', 'voices'], content: `You can hear it from the bottom of the lane. The rain is coming down, and every window is lit, and the whole crooked house seems to be leaning over to have a look at you.` },
    { art: 'outside', ambience: ['rain', 'wind'], content: `The Drowned Lantern stands where three lanes meet, and tonight it has got a river in front of it. Somebody has put a plank across. Somebody else has written BRIDGE on it.` },
    { art: 'outside', ambience: ['rain', 'voices'], content: `There is a light in every window. In one of them somebody is dancing, and in the one above it somebody is asleep, and neither of them knows about the other.` },
    { art: 'outside', ambience: ['rain', 'creak'], content: `The sign swings, and the water runs off it in a string. All the other houses in the street are dark. You have started to walk faster without having decided to.` },
    { art: 'outside', ambience: ['rain', 'voices'], content: `A man comes out as you go in. He holds the door for you with his foot. "Don't sit next to the one with the beard," he says. He thinks about it. "Or DO," he says.` }
];
const BOOTS = [
    `You take off your boots, and you put them with the others. There is a place for them on the wall now.`,
    `"Boots," says the wall of boots. There is somebody behind it.`,
    `Your boots go on the nail. They have been back and forth so often that they could do it without you.`,
    `Somebody takes your boots, and somebody else takes your coat, and you are inside before you have had time to be cold.`
];

/** Pell and Dunstan at the end of the evening, before and after The Right Time (part1/missions/right-time.js). */
const HOURS = {
    quiet: ` Pell and Dunstan go home together, and neither of them rings anything.`,
    guessing: ` Pell and Dunstan take their bells, and they go out into the rain, and you can hear them arguing until they are around the corner.`,
    open: ` Pell and Dunstan have not gone anywhere. They are still standing at the front door with their coats on.`,
    ten: ` Pell and Dunstan take their bells, and they go out into the rain. They call the same hour, one after the other, and then you can hear them arguing about who was first.`,
    together: ` Pell and Dunstan take the big bell, one on each side of it, and they go out into the rain. You can hear one of them counting, very quietly, and then the other one.`
};

export const MOMENTS = {
    /** Coming in from the street. The first time that everybody is home you begin at the front door, with Wren. */
    TavernEnter: {
        music: false,
        do: (g) => { roll(g, tonight(g).n === 0 ? 'door' : 'big'); corinTonight(g); },
        texts: (g) => [turnOf(OUTSIDE, tonight(g).n - 1), ...(tonight(g).n > 1 && !visitorWaits(g) ? [{ art: 'front-door', ambience: ['rain', 'voices'], content: turnOf(BOOTS, tonight(g).n) }] : [])],
        next: (g) => (visitorWaits(g) ? 'VisitorAsks' : greeting(g) || 'TavernHub')
    },
    TavernStay: {
        music: false, ambience: ['rain', 'creak'],
        do: (g) => { roll(g); corinTonight(g); },
        texts: (g) => [turnOf([
            { art: 'lane', content: `You carry water until it gets dark. Nobody asked you if you wanted to. Somebody only gave you a bucket, and walked off, and you walked after him, to give it back.` },
            { art: 'big-room', content: `You hold a ladder for somebody, all day. He never tells you what he is doing up there. When he comes down he looks at it from below. "Hm," he says. "No." He'll start again tomorrow.` },
            { art: 'kitchen', content: `You peel, and you sweep, and you carry something heavy up the stairs, and later on you carry it down again. When you look up it is dark, and people are coming in.` },
            { art: 'yard', content: `You sleep for a bit, and you mend a fence for a bit, and you are shown how to do it properly. Then it begins to rain, and everybody is suddenly very busy, and then it is evening.` }
        ], times(g, 'stay'))],
        next: 'TavernHub'
    },
    TavernFire: {
        music: false, ambience: ['fire', 'voices'], art: 'fire',
        do: (g) => { cheer(g, 1); },
        texts: (g) => [turnOf(FIRESIDE, times(g, 'fire'))],
        choices: (g) => (canSeeTheOar(g) ? [{ text: '(Look up at the oar)', next: 'BishopOar' }, { text: '(Get up again)', next: home }] : []),
        next: home
    },
    // ---------------------------------------------------------------- the end of an evening
    TavernLastCandle: {
        music: false, ambience: ['rain', 'creak'], art: 'big-room', place: { name: 'The last candle' },
        do: (g) => { mark(g, 'lastCandle'); change(g, { room: 'big' }); },
        texts: (g) => [
            {
                content: `People go home the way that a fire goes out, a few at a time, and somebody always comes back to check.${isHere(g, 'Hesta') ? ` It is Hesta. She has got her cloak on again.` : ''}${isHere(g, 'Pell') && isHere(g, 'Dunstan') ? HOURS[did(g, 'bishopNight') ? 'quiet' : g.flag('rightTime')] || HOURS.guessing : ''}`,
                ...(isHere(g, 'Pell') && isHere(g, 'Dunstan') && g.flag('rightTime') !== 'open' ? { art: 'lane', cast: ['two-bells'] } : {})
            },
            { art: 'boots-fire', content: turnOf([`Osk puts the chairs up on the tables. He leaves yours until last. "Seventeen," he says, and he puts your boots down in front of the fire.`, `Osk has put your boots by the fire without asking for the number. One of them is steaming. He turns it around, so that the other side can have a go.`], tonight(g).n - 1) }
        ],
        next: 'TavernHub'
    },
    TavernLeave: {
        hub: true, music: false, ambience: ['rain', 'wind'], art: 'front-door', place: { name: 'The front door' },
        texts: (g) => [turnOf([
            `You get your boots back. One of them is yours.`,
            `There is some straw in your boots, and it is warm. The laces have been tied in a very complicated way. You decide to leave it like that.`,
            `Your boots are clean. They were not clean when you came. In the left one there is a button, and it isn't yours either.`,
            `You put on your boots, and you open the door, and the rain looks up.`
        ], times(g, 'leave'))],
        choices: [
            { text: 'Open the map', action: 'map' },
            { text: 'Leave for the alley', next: (g) => (g.flag('beastSlain') ? 'AlleyRevisit' : 'MonsterBattle') },
            { text: 'Shut the door again', next: home }
        ]
    },
    OskTurns: {
        music: false, ambience: ['fire', 'voices'], art: 'slate', place: { name: 'Osk' },
        do: { flags: { slateTurned: true }, sound: 'pen' },
        texts: (g) => [
            `Osk puts down his cloth. He takes the slate off the wall, and he turns it around, so that you can read it. He has drawn you. It is quite good. It is only two boots that don't match, but it is quite good. Behind them there are strokes, in bundles of five, and they go all the way to the edge.`,
            { art: 'bar', cast: ['osk-gentle'], content: `"I like you," says Osk. "So I would like you to stop." He hangs it up again. After that he only takes coins from you, until the edge is clean.` }
        ],
        next: 'TavernHub'
    },
    // ---------------------------------------------------------------- Tam's nail: acts/stairs.js
    TheNail: {
        music: false, ambience: ['fire', 'voices'], art: 'big-room', cast: ['garrick-outraged'], place: { name: 'Garrick' },
        do: (g) => { cheer(g, 8); burn(g); return { flags: { nail: 'found' }, light: 1, xp: 5 }; },
        texts: [
            { cast: ['garrick-straight'], content: `He has got the nail behind his ear.\n\n"What shelf?" says Garrick. Then his whole face changes.` },
            { art: 'stairs', cast: ['the-nail'], content: `He takes the stairs three at a time. You can hear him all the way up. "I was COMING! I was just coming! I was looking for a GOOD one!"` },
            { art: 'stairs', cast: ['tam-shy'], content: `There is some hammering, and somebody says "Ow," and somebody else says "Sorry." When it is quiet you go up to look. The shelf is on the wall. Tam is standing under it with his arms still above his head. "I can't get them down," he says.` }
        ],
        next: home
    }
};

for (const group of GROUPS) {
    const key = `Group${group.id}`, base = { music: false, ambience: ['fire', 'crowd'] };
    const face = (id, how = 'normal') => (id ? { art: 'fire', cast: [`${id.toLowerCase()}-${PEOPLE[id].faces[how]}`], place: { name: PEOPLE[id].name } } : { art: 'fire', cast: ['crowd-standing'], place: { name: 'By the fire' } });
    MOMENTS[key] = {
        ...base,
        do: (g) => { g.folk[key.replace('Group', 'group')] = tonight(g).n; burn(g); speakers(group).filter((w) => isHere(g, w)).forEach((w) => { know(g, w).met = true; }); return { xp: 5 }; },
        texts: (g) => group.lines.filter(([who]) => !who || isHere(g, who)).map(([who, words, how, note]) => ({ ...face(who, how), ...(note ? { note } : {}), content: typeof words === 'function' ? words(g, (id) => isHere(g, id)) : words })).filter((l) => l.content),
        choices: group.choices.map((c, i) => ({ text: c.text, hint: c.hint, when: c.when, do: (g) => { cheer(g, c.cheer); return c.do; }, next: `${key}${i}` }))
    };
    group.choices.forEach((c, i) => { MOMENTS[`${key}${i}`] = { ...base, texts: () => lines(c.tell).map((l) => ({ ...face(null), ...l })), next: home }; });
}
