/**
 * Switches.js - things that can be turned on or off. This file imports nothing, so everybody can use it.
 */
const address = new URLSearchParams(globalThis.location?.search || '');

/** True in tavern-test.html. A test has its own save, and starts in core/TestStart.js. */
export const TESTING = address.has('tavern');

/** The new tavern is the only one now (27 Dec 2026). This is only still here because other files ask for it. */
export const NEW_TAVERN = true;
