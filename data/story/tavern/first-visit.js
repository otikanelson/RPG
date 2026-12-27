/**
 * first-visit.js - the very first time: nobody is home. Everybody is out with the buckets, and all of the doors are open.
 * In each room somebody has left in the middle of something (rooms.js: nobody). Later you find out who it was.
 * Only Erasmus has stayed. He is up in the gallery.
 */
import { mark } from '../../../systems/House.js';

const EMPTY = { n: 0, level: 'nobody', who: ['Erasmus'], moods: {}, burnt: 0, merry: 10, room: 'big', seen: {}, did: {}, drinks: 0, steps: 0, plan: { part: 'early', n: 0, list: [{ act: 'alone', who: ['Erasmus'], room: 'gallery', spot: 'table' }] } };

export const FIRST_VISIT = {
    TavernArrival: {
        music: false, ambience: ['rain', 'creak'], art: 'outside', place: { name: 'The Drowned Lantern' },
        do: (g) => {
            g.setFlags({ tavern: EMPTY });
            return { flags: { tavernSeen: true }, ...(g.flag('beastSlain') ? {} : { objective: 'Go through the Dark Alley to the bazaar' }) };
        },
        texts: [
            `It has begun to rain. It is the first thing to come down all day that is not ash. The Drowned Lantern stands where three lanes meet, four floors of it, each one leaning out a little further than the one below. The sign swings on its chains. All the other houses in the street are dark, and this one has a light in every window that you can see.`,
            `Under the low roof at the side there is a hatch, with a fire behind it, and somebody is handing out mugs of soup to people with black hands and wet hair. They drink it standing up. Then they pick up their buckets, and go back down the hill.`,
            { art: 'front-door', content: `The door sticks, and then it doesn't. You call out. The house listens to it, all the way up to the roof, and nobody answers.` }
        ],
        next: 'TavernHub'
    },
    FirstSoup: {
        music: false, ambience: ['fire', 'creak'], art: 'soup', place: { name: 'The big room' },
        do: (g) => { mark(g, 'soup'); return { heal: 'full' }; },
        texts: [
            `There is a ladle next to the pot, and there is a bowl, as if they had known that somebody would come. You eat standing up, with your back to the fire. It is very hot. You had not noticed that you were cold. You had not noticed that these were your hands.`,
            `You wash the bowl, and you put it back exactly where it was. It seems important.`
        ],
        next: 'TavernHub'
    },
    FirstSaucer: {
        music: false, ambience: ['fire', 'creak'], art: 'coins', place: { name: 'The bar' },
        texts: [`There is a saucer on the bar with nothing in it. The card next to it has got a drawing of a coin, and a drawing of a bed. Whoever drew it was in a hurry, and he has still put a pillow on the bed.`],
        choices: [
            { text: 'Put six gold in it', hint: 'What a bed is worth', when: (g) => g.stats.gold >= 6, do: { gold: -6, light: 1, sound: 'coins', flags: { saucer: 6 } }, next: 'TavernHub' },
            { text: 'Put two gold in it', hint: 'What the soup is worth', when: (g) => g.stats.gold >= 2, do: { gold: -2, sound: 'coins', flags: { saucer: 2 } }, next: 'TavernHub' },
            { text: 'Leave it empty', do: { flags: { saucer: 0 } }, next: 'TavernHub' }
        ]
    }
};

