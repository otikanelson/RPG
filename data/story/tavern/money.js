/**
 * money.js - what things cost in the Drowned Lantern, and what happens when you can't pay.
 * Osk writes it on his slate, up to SLATE gold. When there is a lot on it he turns the slate around, so that you can see it
 * (moments.js), and after that he only takes coins until it is paid.
 */
export const SLATE = 20;

export const PRICES = {
    soup: 2, bread: 1, stew: 4, pie: 5,
    small: 1, dark: 2, wine: 3, green: 4,
    bed: 6
};

export const owed = (g) => g.flag('slate') || 0;
const written = (g, price) => g.stats.gold < price;
export const canPay = (g, price) => !written(g, price) || (!g.flag('slateTurned') && owed(g) + price <= SLATE);
/** What paying does: { gold } or one more line on the slate. */
export const pay = (g, price) => (written(g, price) ? { flags: { slate: owed(g) + price }, sound: 'pen' } : { gold: -price, sound: 'coins' });
/** For the small line on a button. */
export const priceOf = (g, price, does = '') => {
    const cost = !written(g, price) ? `${price} gold` : canPay(g, price) ? `${price} gold, on the slate` : `${price} gold. Osk only takes coins from you now`;
    return does ? `${cost}. ${does}` : cost;
};
