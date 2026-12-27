/**
 * journal.js - what gets written down in the journal that Erasmus gives you.
 *
 * Only things that matter to the story, in the player's own words, exactly as they were told.
 * The journal never guesses, and it never explains.
 *
 * To add a note: write it here, and put note: 'itsName' on the line of the story that says it:
 *     { voice: 'Hesta', note: 'weather', content: '...' }
 * Notes are kept from the first scene on, even before the player has the journal to read them in.
 *
 * What the tavern adds, and which two notes belong together, is in data/story/tavern/notes.js.
 *
 * known: for games saved before the journal existed. If it is true, the player must have heard this already.
 */
import { NEW_TAVERN } from '../core/Switches.js';
import { TAVERN_NOTES, LINKS as TAVERN_LINKS } from './story/tavern/notes.js';

export const SECTIONS = { job: 'What I have to do', world: 'This place', people: 'People', me: 'Me' };

const past = (g) => Boolean(g.flag('hasMap'));

export const NOTES = {
    // ---------- what I have to do ----------
    shards: { in: 'job', known: past, text: 'Three Arcane Shards will close the hole in the sky. The first one is in the bazaar, on the far side of town.' },
    amulet: { in: 'job', known: past, text: 'The green amulet pulls a little when I am close to what I am looking for.' },
    alley: { in: 'job', known: past, text: 'The only way into the bazaar is through the Dark Alley.' },
    clock: { in: 'job', known: past, text: 'A month ago the ground shook, and the market clock began to strike, and it never finished. Everybody in the bazaar is standing still. They are warm. Nobody knows what would wake them up.' },
    falling: { in: 'job', text: 'Sylas says that for some of the people in the bazaar something was already falling when the clock stopped. When it starts again, it will go on falling.' },
    locks: { in: 'job', text: 'Two things open the Shard Chamber: the Crypt Key, which is in the chapel, and a Beast Talisman. Sylas says that he has one.' },
    vision: { in: 'job', known: (g) => g.has('arcane_shard') || Boolean(g.flag('imdall')), text: 'There are two more shards. When I held the first one, I saw a forest that whispers, and a fortress in the sky.' },
    // ---------- this place ----------
    hole: { in: 'world', known: past, text: "The town is called Beggerit. T'Kr came over it and tore a hole in the sky. While the hole is open, things keep coming through." },
    weather: { in: 'world', text: 'This is not the first time. They call it weather. It can be fire, or wind, or the ground shaking, or the rot. The big ones get names.' },
    duke: { in: 'world', text: 'The country is called Orlenmark. In the Drowned Lantern they throw darts at a painting of the old Duke. "The true king of Orlenmark" is something that they say when somebody falls off a stool.' },
    children: { in: 'world', text: "Isolde made the candles when they buried the king's wife and her four children. People say that the old Duke had it done. Nobody has proved it. He paid for the candles." },
    // ---------- people ----------
    imdall: { in: 'people', known: past, text: "V'ial Imdall is the Keeper here. He sent me to get the shards. He has a part of his own to do, and he did not say what it is." },
    others: { in: 'people', text: 'Imdall has brought people here before, from different places. Hesta says that they mostly do the job well enough.' },
    liar: { in: 'people', known: (g) => g.flag('erasmus'), text: "Erasmus says that Imdall is a liar. He can't prove it." },
    tobin: { in: 'people', known: past, text: "Tobin is Eliza's brother. He went to the bazaar for bread. He has a red scarf." },
    sylas: { in: 'people', text: 'Sylas is a thief. He knows a way in under the streets, and he wants half.' },
    swordGirl: { in: 'people', known: (g) => g.flag('askedSword'), text: 'The red sword belonged to a tall girl who sang. She went to see the Keeper, and she never came back for her change.' },
    ninth: { in: 'people', known: (g) => g.flag('ninth'), text: 'There was a ninth Avatar. Somebody wrote: "Chose light. Sings."' },
    list: { in: 'people', known: (g) => g.flag('avatars'), text: 'There is a list of Avatars under the chapel. Nine names, and nine crosses. The tenth line is empty.' },
    // ---------- me ----------
    avatar: { in: 'me', known: past, text: 'They call me an Avatar. It means somebody from outside, who comes when they need help.' },
    body: { in: 'me', text: 'This is not my body. Imdall says that it was lent to me. I asked him who had it before, and he told me about the teeth.' },
    dead: { in: 'me', text: 'Hesta did not mean to say it. The man whose body this is was dead. She helped to carry him.' },
    thread: { in: 'me', known: (g) => g.flag('hoursSolved'), text: 'In the chapel I saw a thread. It goes from the green light in my chest up through the roof. I could not see where it ends.' },
    ...(NEW_TAVERN ? TAVERN_NOTES : {})
};

/** Two notes that belong together. When there are none, the journal can only be read. */
export const LINKS = NEW_TAVERN ? TAVERN_LINKS : [];

/** What the player thinks of somebody, from 0 to 4. The player picks the thought in a conversation (suspect: { Name: 2 }). */
export const TRUST = ['Nothing odd.', 'A little odd.', 'Odd.', "I don't trust them.", 'I am sure.'];

/** Said when two notes have nothing to do with each other. */
export const NOT_YET = [
    "These two don't talk to each other. Not yet.",
    'No. I have only put them next to each other because they were next to each other.',
    'It felt as if they should have. They don\'t.'
];

/** The first page. Erasmus filled it in himself, to show how it is done. */
export const FIRST_PAGE = "The Keeper told me that he can't swim. The Keeper told me about a long swim. - E.";
