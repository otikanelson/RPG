/**
 * Switches.js - things that can be turned on or off. This file imports nothing, so everybody can use it.
 */
const address = new URLSearchParams(globalThis.location?.search || '');

/** True in tavern-test.html. A test has its own save, and starts in core/TestStart.js. */
export const TESTING = address.has('tavern');

/**
 * The new tavern: people with moods, who talk about other things first, and who talk to each other.
 * false = only in tavern-test.html. The real game keeps the old small talk.
 * When you have checked the conversations, change it to true.
 */
export const TAVERN_CHECKED = false;

export const NEW_TAVERN = TAVERN_CHECKED || TESTING;
