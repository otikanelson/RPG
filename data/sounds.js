/**
 * sounds.js - every sound in the game.
 *
 * Sounds that the project has no recording for (hits, blocks, a page, a bell...) are written here as recipes,
 * and the browser makes them. To use a real recording, add its path to SFX_FILES (or AMBIENCE_FILES for
 * background sounds) under the same name. Nothing else has to change.
 */
export const MUSIC = {
    explore: 'Assets/Audio/creppy-bg.mp3',                  // the story and the roads
    dread:   'Assets/Audio/intense-creepy-bg.mp3',          // takes the place of explore wherever a scene has 'drone'
    battle:  'Assets/Audio/low-intense-battle.mp3',         // every ordinary fight
    boss:    'Assets/Audio/high-intense-battle.mp3',        // the Shard Warden
    chapel:  'Assets/Audio/chapel-battle.mp3'               // the Blood Beast, in the Old Chapel
    // title:   'Assets/Audio/title-theme.mp3',       the start page
    // tavern:  'Assets/Audio/tavern-theme.mp3',      the Drowned Lantern, except on the first visit, when nobody is there
    // credits: 'Assets/Audio/credits-theme.mp3'      the credits
};
/** What is played while one of those has no file yet. Not in this list: nothing at all. */
export const MUSIC_INSTEAD = { boss: 'battle', chapel: 'battle', dread: 'explore', credits: 'explore' };
export const SFX_FILES = {
    click: 'Assets/Audio/button-click.mp3',
    dice: 'Assets/Audio/dice-roll.mp3'
};
/** Background sounds with a real recording: name -> file. Anything not listed is made in the browser. */
export const AMBIENCE_FILES = {
    fire:  'Assets/Audio/fire-crackling.mp3',               // fireplaces
    blaze: 'Assets/Audio/fire.mp3',                         // the town on fire: used when a scene has both 'fire' and 'wind'
    rain:  'Assets/Audio/soundreality-rain-sound-550289.mp3'
};

// [wave, start Hz, end Hz, seconds, delay, loudness, seconds to swell up (optional)]
export const SFX_SYNTH = {
    match: [['noise', 2600, 6400, 0.16, 0, 0.5, 0.05], ['noise', 5200, 1500, 0.5, 0.15, 0.6], ['noise', 900, 300, 1.6, 0.3, 0.16]],
    timber: [['sawtooth', 62, 47, 0.7, 0, 0.35, 0.3], ['sawtooth', 71, 90, 0.5, 0.75, 0.25, 0.3], ['noise', 700, 200, 0.3, 1.3, 0.3], ['noise', 2400, 900, 0.5, 1.5, 0.12]],
    steel: [['triangle', 1240, 1220, 0.9, 0, 0.3], ['sine', 2310, 2290, 1.2, 0.01, 0.16], ['noise', 4200, 1200, 0.1, 0, 0.3]],
    // What each creature sounds like as it comes.
    footsteps: [0, 0.62, 1.2, 1.86, 2.4, 3.1, 3.42].flatMap((t, i) => [['noise', 620 + (i % 3) * 130, 110, 0.16, t, 0.5 - i * 0.03], ['sine', 82 - (i % 2) * 9, 40, 0.18, t, 0.6 - i * 0.04]]),
    wail: [['sine', 310, 540, 1.7, 0, 0.2, 1.1], ['sine', 316, 556, 1.7, 0.03, 0.17, 1.2], ['sine', 540, 205, 2.6, 1.5, 0.22, 0.4], ['triangle', 552, 201, 2.6, 1.52, 0.1, 0.5], ['noise', 1500, 380, 3.4, 0.5, 0.12, 1.5]],
    dragging: [0, 1.25, 2.6].flatMap((t, i) => [['noise', 380 + i * 60, 1050, 0.95, t, 0.5, 0.5], ['noise', 170, 90, 0.8, t + 0.1, 0.6, 0.35], ['sine', 58, 44, 0.3, t + 0.92, 0.6]]),
    scythe: [0, 1.15, 2.3].flatMap((t, i) => [['noise', 900, 6200, 0.5, t, 0.24 + i * 0.09, 0.36], ['sine', 2350, 2310, 0.7, t + 0.4, 0.04 + i * 0.02]]),
    blades: [0, 0.21, 0.33, 0.74, 0.86, 1.3].flatMap((t, i) => [['triangle', 1900 + (i * 370) % 900, 1840 + (i * 370) % 900, 0.5, t, 0.16], ['sine', 3150 + (i * 290) % 800, 3120 + (i * 290) % 800, 0.8, t, 0.09], ['noise', 5200, 2200, 0.07, t, 0.2]]),
    shadow: [['sine', 46, 74, 2.6, 0, 0.9, 2], ['sawtooth', 49, 77, 2.4, 0.1, 0.1, 1.9], ['noise', 240, 900, 2.4, 0.2, 0.3, 2]],
    pole: [0, 1.1, 2.2].flatMap((t) => [['triangle', 410, 210, 0.09, t, 0.6], ['sine', 120, 60, 0.16, t, 0.6], ['sine', 2790, 2770, 0.9, t + 0.13, 0.07], ['sine', 3480, 3460, 0.6, t + 0.17, 0.04]]),
    pen: [0, 0.13, 0.22, 0.4, 0.47, 0.62, 0.86, 0.95, 1.1, 1.34, 1.4].map((t, i) => ['noise', 5200 - (i % 3) * 900, 2600, 0.07 + (i % 4) * 0.02, t, 0.16]),
    page: [['noise', 900, 5000, 0.22, 0, 0.3], ['noise', 4200, 500, 0.3, 0.16, 0.25]],
    coins: [0, 0.16, 0.3, 0.52].flatMap((t, i) => [['triangle', 2600 + i * 170, 2500 + i * 170, 0.12, t, 0.22], ['sine', 4100 - i * 210, 4000 - i * 210, 0.2, t + 0.01, 0.12]]),
    glass: [['sine', 2093, 2080, 0.5, 0, 0.2], ['sine', 3322, 3310, 0.35, 0.02, 0.12], ['sine', 1760, 1750, 0.6, 0.19, 0.16]],
    thud: [['sine', 90, 34, 0.5, 0, 1], ['noise', 260, 60, 0.3, 0, 0.5]],
    bell: [['sine', 196, 194, 4, 0, 0.5], ['sine', 466, 462, 2.6, 0, 0.22], ['sine', 742, 738, 1.6, 0, 0.12]],
    hit: [['noise', 900, 180, 0.16, 0, 0.9], ['square', 170, 55, 0.14, 0, 0.45]],
    hurt: [['noise', 420, 90, 0.24, 0, 0.9], ['sawtooth', 130, 45, 0.26, 0, 0.5]],
    block: [['triangle', 620, 420, 0.18, 0, 0.7], ['square', 1240, 900, 0.07, 0, 0.18]],
    perfect: [['triangle', 880, 880, 0.12, 0, 0.6], ['triangle', 1320, 1320, 0.22, 0.09, 0.6]],
    miss: [['noise', 2400, 500, 0.18, 0, 0.35]],
    magic: [['sine', 240, 920, 0.45, 0, 0.5], ['sine', 362, 1380, 0.45, 0.05, 0.3]],
    rift: [['sawtooth', 70, 640, 0.4, 0, 0.5], ['noise', 300, 4200, 0.45, 0.05, 0.6], ['square', 110, 36, 0.5, 0.4, 0.5]],
    heal: [['sine', 520, 520, 0.14, 0, 0.5], ['sine', 660, 660, 0.14, 0.1, 0.5], ['sine', 780, 780, 0.24, 0.2, 0.5]],
    victory: [['square', 392, 392, 0.15, 0, 0.3], ['square', 523, 523, 0.15, 0.15, 0.3], ['square', 659, 659, 0.15, 0.3, 0.3], ['square', 784, 784, 0.5, 0.45, 0.3]],
    defeat: [['triangle', 330, 311, 0.35, 0, 0.6], ['triangle', 262, 247, 0.35, 0.35, 0.6], ['triangle', 196, 98, 0.9, 0.7, 0.6]]
};
