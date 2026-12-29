/**
 * credits.js - who made this. Shown at the end of Part 1, and from "About" on the start page (ui/Credits.js).
 *
 * Every heading is one lamp. Every row is { who, what }.
 *   need: something is still missing in this row. The game does not show `need`, and it leaves out a row without a `who`.
 *         `node tools/check-story.mjs` lists everything that is still needed. When you have filled it in, delete the `need`.
 */
const met = (g, id) => Boolean(g.folk[id]?.met);

export const TITLE = { name: 'Shadow of the Arcane', part: 'Part 1: The Shattered Bazaar' };

export const CREDITS = [
    {
        lamp: 'Made by',
        rows: [
            { who: 'Otika Nelson', what: 'Story, world and design' },
            { who: 'Claude', what: 'Code and words, together with Otika' }
        ]
    },
    {
        lamp: 'Pictures',
        rows: [
            { who: 'Otika Nelson', what: 'Finding them, and making them' },
            { who: 'Nano Banana', what: 'Painting them' },
            { who: 'Claude', what: 'Repainting them in one style, and drawing the map of Beggerit' },
            { who: 'Imperial War Museums', what: 'The East Gate, after a drawing of Delville Wood', need: 'the name of the artist. It is on the page of the drawing at iwm.org.uk/collections' },
            { who: '', what: 'Pictures by', need: 'the names of the artists whose pictures you found on Pinterest or anywhere else' },
            { who: '', what: 'The dice', need: 'who made the film of the dice (Assets/Images/dice-roll.mp4)' }
        ]
    },
    {
        lamp: 'Music',
        rows: [
            { who: 'Pixabay', what: 'All the music, royalty free', need: 'the name of the person who made each track. It is on the page of the track at pixabay.com' }
        ]
    },
    {
        lamp: 'Sounds',
        rows: [
            { who: 'soundreality, on Pixabay', what: 'The rain' },
            { who: 'Pixabay', what: 'The fires', need: 'the names of the people who recorded them' },
            { who: 'Alan McKinney', what: 'The click of a button' },
            { who: '', what: 'The dice', need: 'where the sound of the dice is from (Assets/Audio/dice-roll.mp3)' },
            { who: 'Your own computer', what: 'All the others. It makes them while you play' }
        ]
    },
    {
        lamp: 'Letters',
        rows: [
            { who: 'Dieter Steffmann', what: 'English Towne' },
            { who: 'kaiserzharkhan, True Fonts', what: 'Seagram' },
            { who: 'Igino Marini', what: 'IM Fell English, on the map' },
            { who: 'Kimberly Geswein', what: "Indie Flower, for Tobin's handwriting" }
        ]
    },
    {
        lamp: 'Thank you',
        rows: [{ who: '', what: 'For playing it first', need: 'the friends who have played it, or anybody else that you want to thank' }]
    }
];

/** The people of Beggerit. Only the ones that you have met. It is not shown on the start page, because there is no game there. */
export const CAST = {
    lamp: 'The people of Beggerit',
    rows: [
        { who: 'Ragnor', what: 'who will tell you what it costs' },
        { who: 'Eliza', what: 'who made the potions' },
        { who: 'Tobin', what: (g) => (g.flag('tobinDead') ? 'who went out for bread' : 'who went out for bread, and came home') },
        { who: 'Sylas', what: 'who would like your boots' },
        { who: "V'ial Imdall", what: 'the Keeper' },
        { who: 'Hesta', what: 'who has got the buckets' },
        { who: 'Pell', what: 'who calls the hours', when: (g) => met(g, 'Pell') },
        { who: 'Dunstan', what: 'who calls them louder', when: (g) => met(g, 'Dunstan') },
        { who: 'Nan', what: 'who thinks that you are too thin', when: (g) => met(g, 'Nan') },
        { who: 'Corbet', what: 'who let everybody through', when: (g) => met(g, 'Corbet') },
        { who: 'Sir Emmerich', what: 'who held the door', when: (g) => met(g, 'Emmerich') },
        { who: 'Tam Voll', what: 'who mends things', when: (g) => met(g, 'Tam') },
        { who: 'Garrick', what: 'who has got three rings', when: (g) => met(g, 'Garrick') },
        { who: 'Erasmus', what: 'who will just finish this page', when: (g) => met(g, 'Erasmus') || g.flag('erasmus') },
        { who: 'Osk', what: 'who counts', when: (g) => met(g, 'Osk') },
        { who: 'Maud', what: 'who catches eels', when: (g) => met(g, 'Maud') },
        { who: 'Wren', what: 'who has got your other boot', when: (g) => met(g, 'Wren') },
        { who: 'Isolde', what: 'who makes candles', when: (g) => met(g, 'Isolde') },
        { who: 'Corin', what: 'who asked for help', when: (g) => g.flag('corin') },
        { who: 'You', what: "in somebody else's coat" }
    ],
    /** How many of them you have never spoken to. */
    rest: (n) => (n === 1 ? 'And one whom you never met.' : `And ${n} whom you never met.`)
};

/** The last thing on the screen. */
export const LAST = {
    next: ['To be continued', 'Part 2: The Forest of Forgotten Whispers'],
    small: { text: 'Nobody has paid for this game. Corbet is not angry. He only has to say it.', when: (g) => met(g, 'Corbet') }
};
