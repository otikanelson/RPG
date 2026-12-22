/**
 * BattleDialogue.js - finds the right line of battle text.
 *
 * Order of preference: this monster + this weapon -> this monster + any weapon
 * -> a general line. So a new monster only has to describe its own moves.
 */
import { SHADOW_BEAST_DATA } from '../data/shadowBeast.js';
import { SLIME_BEAST_DATA } from '../data/slimeBeast.js';
import { SHARD_WARDEN_DATA } from '../data/shardWarden.js';
import { BLOOD_BEAST_DATA } from '../data/bloodBeast.js';
import { HELL_HOUNDS_DATA } from '../data/hellHounds.js';
import { RIFT_TROLL_DATA } from '../data/riftTroll.js';

/** Every monster in the game. Add new ones here. */
export const MONSTERS = Object.fromEntries([
    SHADOW_BEAST_DATA, SLIME_BEAST_DATA, HELL_HOUNDS_DATA,
    BLOOD_BEAST_DATA, RIFT_TROLL_DATA, SHARD_WARDEN_DATA
].map((data) => [data.name, data]));

const GENERAL = {
    playerAttacks: {
        sword: ["You find the seam and put the point through it.", "Your blade goes exactly where the guard is not."],
        axe: ["You put your whole back into it, and the guard simply stops being there.", "The axe bites, sticks, and comes out the hard way."],
        dagger: ["You are inside its reach before the guard has finished closing.", "One short, mean cut in the one place it forgot to cover."]
    },
    playerDefends: {
        sword: ["You catch it high on the blade and turn it past your shoulder.", "Steel meets it early. The force goes into the ground instead of into you."],
        axe: ["You take it on the haft with both hands and slide back half a step. Only half.", "The flat of the axe rings like a bell. You are still standing behind it."],
        dagger: ["You knock it off line with the knife and let it go by.", "A small blade, a small touch, and the blow lands where you were."]
    },
    playerDodges: {
        sword: ["You are already moving. It hits the place you used to be."],
        axe: ["You throw yourself flat, axe and all, and it passes over you."],
        dagger: ["You slip under it so close that you feel the air close behind you."]
    },
    playerCounters: {
        sword: ["You let it come, turn your wrist, and send it back with interest."],
        axe: ["You step into it instead of away. It was not expecting the axe to arrive first."],
        dagger: ["You ride the blow in and leave the knife where the arm used to be safe."]
    }
};

const pick = (list) => (list?.length ? list[Math.floor(Math.random() * list.length)] : '');
const cap = (word) => word[0].toUpperCase() + word.slice(1);

/** Text for the monster declaring a move. kind: 'attack' | 'defend' | 'magic' */
export function monsterLine(monster, weaponType, kind, move) {
    if (kind === 'magic') return monster.magics[move];
    const table = kind === 'attack' ? monster.attacks : monster.defends;
    return (table[weaponType] || table.any)?.[move] || table.any?.[move] || `The ${monster.name} readies itself.`;
}

/** Text for the player beating a move. table: playerAttacks | playerDefends | playerDodges | playerCounters */
export function playerLine(monster, weaponType, table, move) {
    return monster[table]?.[weaponType]?.[`vs${cap(move)}`] || pick(GENERAL[table][weaponType]);
}

export const tauntLine = (monster) => pick(monster.taunts);
export const flavorLine = (monster, mood) => pick(monster.flavorText?.[mood]);
export const defeatLine = (monster) => pick(monster.defeatDialogue);
export const victoryLine = (monster) => pick(monster.victoryDialogue);
