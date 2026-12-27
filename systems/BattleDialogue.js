/**
 * BattleDialogue.js - finds the right line of battle text.
 *
 * Order of preference: this monster + this weapon -> this monster + any weapon
 * -> a general line. So a new monster only has to describe its own moves.
 */
import { SHADOW_BEAST_DATA, SHADOW_BEAST_BURNT_DATA, SHADOW_BEAST_SMOKE_DATA, LAMPLIGHTER_DATA } from '../data/monsters/shadowBeast.js';
import { SLIME_BEAST_DATA, DISSOLVED_GIANT_DATA, DISSOLVED_HEAP_DATA } from '../data/monsters/slimeBeast.js';
import { SHARD_WARDEN_DATA } from '../data/monsters/shardWarden.js';
import { BLOOD_BEAST_DATA } from '../data/monsters/bloodBeast.js';
import { HELL_HOUNDS_DATA, HELL_HOUNDS_PALE_DATA } from '../data/monsters/hellHounds.js';
import { RIFT_TROLL_DATA } from '../data/monsters/riftTroll.js';

import { CELLAR_RAT_DATA } from '../data/monsters/cellarRat.js';
import * as ROAD_MONSTERS from '../data/monsters/roadMonsters.js';

/** Every monster in the game. Add new ones here. The key is the name, unless the monster has its own key. */
export const MONSTERS = Object.fromEntries([
    CELLAR_RAT_DATA, SHADOW_BEAST_DATA, SLIME_BEAST_DATA, HELL_HOUNDS_DATA,
    BLOOD_BEAST_DATA, RIFT_TROLL_DATA, SHARD_WARDEN_DATA,
    HELL_HOUNDS_PALE_DATA, DISSOLVED_GIANT_DATA, DISSOLVED_HEAP_DATA,
    SHADOW_BEAST_BURNT_DATA, SHADOW_BEAST_SMOKE_DATA, LAMPLIGHTER_DATA, ...Object.values(ROAD_MONSTERS)
].map((data) => [data.key || data.name, data]));

const GENERAL = {
    playerAttacks: {
        sword: ["You find the seam and put the point through it.", "Your blade goes exactly where the guard is not.", "It moves one way, and your sword is already on the other side."],
        axe: ["You put your whole back into it, and the guard simply stops being there.", "The axe bites, sticks, and comes out the hard way.", "You swing it from a long way back, and nothing in between is in time to matter."],
        dagger: ["You are inside its reach before the guard has finished closing.", "One short, mean cut in the one place it forgot to cover.", "It is looking at your other hand. That was the idea."]
    },
    playerDefends: {
        sword: ["You catch it high on the blade and turn it past your shoulder.", "Steel meets it early. The force goes into the ground instead of into you.", "It slides down the blade, and off the end of it, and you are still here."],
        axe: ["You take it on the haft with both hands and slide back half a step. Only half.", "The flat of the axe rings like a bell. You are still standing behind it.", "It hits the axe, and the axe hits your shoulder, and that is where it ends."],
        dagger: ["You knock it off line with the knife and let it go by.", "A small blade, a small touch, and the blow lands where you were.", "You do not stop it. You only show it where else it could go."]
    },
    playerDodges: {
        sword: ["You are already moving. It hits the place you used to be.", "You step to the side, sword and all, and it goes past like a cart."],
        axe: ["You throw yourself flat, axe and all, and it passes over you.", "The weight of the axe pulls you out of the way. You let it."],
        dagger: ["You slip under it so close that you feel the air close behind you.", "You lean back, and it goes past the end of your nose."]
    },
    playerCounters: {
        sword: ["You let it come, turn your wrist, and send it back with interest.", "It has put everything into that. There is nothing left in front of it, and you go in."],
        axe: ["You step into it instead of away. It was not expecting the axe to arrive first.", "It comes in low. The axe comes down. One of them was going to be first."],
        dagger: ["You ride the blow in and leave the knife where the arm used to be safe.", "It reaches for you, and you let it, and the knife is waiting there."]
    }
};

const pick = (list) => (list?.length ? list[Math.floor(Math.random() * list.length)] : '');
/** Like pick, but never the same line twice in a row. A move can have one line, or a list of them. */
const lastSaid = new Map();
const fresh = (line) => {
    if (!Array.isArray(line)) return line;
    const said = pick(line.length > 1 ? line.filter((l) => l !== lastSaid.get(line)) : line);
    lastSaid.set(line, said);
    return said;
};
const cap = (word) => word[0].toUpperCase() + word.slice(1);

/** Text for the monster declaring a move. kind: 'attack' | 'defend' | 'magic' */
export function monsterLine(monster, weaponType, kind, move) {
    if (kind === 'magic') return fresh(monster.magics[move]);
    const table = kind === 'attack' ? monster.attacks : monster.defends;
    return fresh((table[weaponType] || table.any)?.[move] || table.any?.[move]) || `The ${monster.name} readies itself.`;
}

/** Text for the player beating a move. table: playerAttacks | playerDefends | playerDodges | playerCounters */
export function playerLine(monster, weaponType, table, move) {
    return monster[table]?.[weaponType]?.[`vs${cap(move)}`] || pick(GENERAL[table][weaponType]);
}

/** What somebody fighting beside you does. first = the first time, then any of the others. bond = when the boss cracks. */
const ALLY_LINES = {
    Sylas: {
        first: 'Something red goes past your shoulder. It is his eyes. You had not seen them before. Sylas cuts once, and he is gone, and you can hear him laughing from the other side of the room.',
        strikes: [
            'Sylas drops out of the dark, cuts once, and is gone again. "That one is on your bill," he says.',
            'You see two red eyes behind it, and then one long cut. "Did you see that?" says Sylas. "You were not [[looking]]. I am not doing it again." He is going to do it again.',
            '"Excuse me," says Sylas, and he leans on your shoulder to reach it. His own knife goes in to the handle.',
            'Sylas comes in low, with his scarf over his mouth, and he does not say anything at all. It is the only time that he is quiet. You find that you like him less like this.'
        ],
        bond: '"There! That is the bit I told you about!" Sylas puts his own knife into the crack in the bell, and turns it. "[[I]] told you about it. Remember who told you."'
    }
};
export const allyLine = (name, moment) => {
    const lines = ALLY_LINES[name];
    if (!lines) return `${name} drops out of the dark, cuts once, and is gone again.`;
    return moment === 'strike' ? pick(lines.strikes) : lines[moment];
};

/** What it looks like when it is doing nothing to stop you. The Warden also says something. */
export const openLine = (monster) => [fresh(monster.opens || monster.taunts), monster.talks && fresh(monster.taunts)].filter(Boolean).join('\n');
export const flavorLine = (monster, mood) => pick(monster.flavorText?.[mood]);
export const defeatLine = (monster) => pick(monster.defeatDialogue);
export const victoryLine = (monster) => pick(monster.victoryDialogue);
