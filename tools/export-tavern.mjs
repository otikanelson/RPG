// Writes "Tavern Conversations.md": everything that people say in the new tavern, for proofreading.
// Run from the project folder:  node tools/export-tavern.mjs           everything
//                               node tools/export-tavern.mjs Pell Dunstan   only these people, what they do, and what they say to each other
import { writeFileSync } from 'node:fs';
globalThis.location = { search: '?tavern=1' };
const { GameLogic } = await import('../core/GameLogic.js');
const { PEOPLE } = await import('../data/story/tavern/people/index.js');
const { TALKS } = await import('../data/story/tavern/talks.js');
const { NEWS } = await import('../data/story/tavern/news.js');
const { LINKS } = await import('../data/story/tavern/notes.js');
const { NOTES } = await import('../data/journal.js');
const { ACTS } = await import('../data/story/tavern/acts/index.js');
const { GOODBYES } = await import('../data/story/tavern/last-drink.js');
const { GROUPS, OVERHEARD } = await import('../data/story/tavern/crowd.js');
const { ROOMS, TURNS } = await import('../data/story/tavern/rooms.js');

const only = process.argv.slice(2);
const wanted = (id) => !only.length || only.includes(id);

// Some lines depend on what has happened. Try a few games, so that every version turns up.
const tavern = (level, who, burnt = 0) => ({ n: 2, level, who, burnt, merry: 50, room: 'big', seen: {}, did: {}, drinks: 0, steps: 0 });
const all = Object.keys(PEOPLE);
const games = [
    [{}, tavern('quiet', ['Osk', 'Nan'])], [{ bazaarSeen: true }, tavern('some', all.slice(0, 7))], [{ spoonBack: true, tobin: 'saved' }, tavern('full', all)],
    [{ pellShoes: 'left', tobinDead: true }, tavern('full', all, 9)], [{ pellShoes: 'right', cradle: true, corin: 'awake' }, tavern('goodbye', all)]
].map(([flags, t]) => { const g = new GameLogic(); g.setFlags({ ...flags, tavern: t }); return g; });
const versions = (v) => [...new Map(games.map((g) => { const x = typeof v === 'function' ? v(g, (id) => g.flag('tavern').who.includes(id)) : v; return [JSON.stringify(x), x]; })).values()].filter((x) => x && [x].flat().length);
const clean = (t) => String(t).replace(/\[\[(.*?)\]\]/gs, '$1').replace(/<<(.*?)>>/gs, '**$1**').replace(/\(\((.*?)\)\)/gs, '*$1*');
const quote = (t) => `${clean(t).split('\n').map((l) => `> ${l}`.trimEnd()).join('\n')}\n`;
const screens = (x) => [x].flat(3).filter(Boolean).map((l) => quote(typeof l === 'string' ? l : typeof l.content === 'function' ? l.content(games[2]) : l.content) + (l.note ? `*(journal: ${NOTES[l.note]?.text})*\n` : '')).join('>\n');
/** All versions of one piece of text. */
const text = (v) => versions(v).map((x, i) => `${i ? '*(or, when something else has happened)*\n' : ''}${screens(x)}`).join('\n');
const said = (v) => versions(v).map((x) => `**${x}**`).join(' / ');
const thinking = (think) => `*What do you think?* ${think.map((t) => `${t.text}${t.suspect ? ` (${t.suspect > 0 ? '+' : ''}${t.suspect})` : ''}`).join(' / ')}\n`;

let out = '# The Drowned Lantern: what people say\n\n**Bold** is what the player says. *Slanted* is what the player thinks. The number behind a thought is how much more (or less) suspicious it makes the player.\n';
for (const [id, p] of Object.entries(PEOPLE)) {
    if (!wanted(id)) continue;
    out += `\n# ${p.name}\n\n`;
    if (p.face) out += `\n**The first time that ${p.they === 'She' ? 'she' : 'he'} sees your face**\n${text(p.face.lines || p.face)}${p.face.think ? thinking(p.face.think) : ''}`;
    p.steps.forEach((s, i) => {
        out += `\n## ${p.name}, step ${i + 1}\n${text(s.start)}\n`;
        if (s.options) out += s.options.map((o) => `**${o.text}**${o.when ? ' (only if the two notes have been put together)' : ''}\n${text(o.tell)}`).join('\n');
        else out += `${said(s.ask)}\n${text(s.tell)}${s.think ? thinking(s.think) : ''}\n${said(s.more.ask)}\n${text(s.more.tell)}${s.more.think ? thinking(s.more.think) : ''}`;
    });
    const many = (title, v) => ([v].flat().some(Boolean) ? `\n**${title}**\n${[v].flat().filter(Boolean).map((x) => text(x)).join('\n')}` : '');
    out += `\n## ${p.name}, everything else\n`;
    out += many(`Say nothing${p.quiet.good ? ' (this is what they like)' : ''}`, p.quiet.lines);
    out += many(`Tease${p.tease.good ? ' (this is what they like)' : p.tease.bad ? ' (this hurts them, until you say sorry)' : ''}`, p.tease.lines);
    if (p.tease.bad) out += many('Afterwards, and when you say sorry', [p.hurt, p.sorry]);
    out += many(p.drinkText || 'Buy a drink', p.drink);
    out += many('Enough for tonight', p.turn) + many('You come back too soon', [p.busy]) + many('After all five steps', p.again);
    out += `\n**A harder question** (only when you suspect ${p.them}): **${p.hard.ask}**\n${text(p.hard.tell)}${thinking(p.hard.think)}`;
    for (const l of LINKS.filter((x) => x.who === id)) out += `\n**When two notes have been put together** (*${l.thought}*): **${l.ask}**\n${text(l.tell)}`;
    out += many(`When you are sure about ${p.them}, and when you say that you were wrong`, [p.noticed, p.wrong]);
    out += Object.entries(p.away || {}).map(([w, l]) => `\n**Where is ${PEOPLE[w].name} tonight?**\n${text(l)}`).join('');
    const news = NEWS.filter((n) => n.says[id]);
    if (news.length) out += `\n**When something has happened**\n${news.map((n) => text(n.says[id])).join('\n')}`;
}
/** What somebody is doing: one part for each time that you find them at it. */
const act = (a) => {
    const who = a.name || a.who.map((w) => PEOPLE[w]?.name || w).join(' and ');
    out += `\n## ${ROOMS[a.room].name}: ${who} (${said(a.doing).replace(/\*/g, '')}; ${a.parts.join(', ')})\n`;
    a.nights.forEach((n, i) => {
        out += `\n*${i ? 'Another evening' : 'The first time'}*\n${text(n.look)}`;
        for (const c of n.choices || []) out += `\n**${said(c.text).replace(/\*/g, '')}**${c.when ? ' *(not always)*' : ''}\n${c.tell ? text(c.tell) : '> *(goes on somewhere else)*\n'}`;
        if (n.again) out += `\n*Afterwards:*\n${text(n.again)}`;
    });
};
out += `\n# What they are doing\n`;
ACTS.filter((a) => !only.length || a.who.some(wanted)).forEach(act);
out += `\n# Two of them talking\n`;
for (const t of TALKS) {
    if (only.length && !t.who.every(wanted)) continue;
    const lines = (l) => l.map(([, x]) => text(x)).join('>\n');
    out += `\n## ${t.who.map((w) => PEOPLE[w].name).join(' and ')}: ${t.about}\n${quote(t.open)}>\n${lines(t.lines)}>\n${quote(t.close)}\n`;
    out += t.sides.map((s) => `**${s.text}**\n${lines(s.lines)}`).join('\n');
    out += `\n**${t.outText || 'Stay out of it'}**\n${lines(t.out)}\n*Another night:* ${clean(t.again)}\n`;
}
if (!only.length) {
    out += `\n# Everybody together\n`;
    for (const x of GROUPS) {
        out += `\n## ${x.id}\n${x.lines.map(([, ...l]) => text(l[0])).join('>\n')}\n`;
        for (const c of x.choices || []) out += `\n**${said(c.text).replace(/\*/g, '')}**\n${c.tell ? text(c.tell) : ''}`;
    }
    out += `\n# Overheard\n${OVERHEARD.map((l) => text(l)).join('\n')}`;
    out += `\n# The rooms\n`;
    for (const room of Object.values(ROOMS)) {
        out += `\n## ${room.name}\n`;
        for (const [when, l] of Object.entries(room.look)) out += `\n*${when}*\n${[l].flat().map((x) => text(x)).join('\n')}`;
        for (const [, l] of Object.entries(room.small || {})) out += `\n*later*\n${[l].flat().map((x) => text(x)).join('\n')}`;
        for (const c of room.things || []) if (c.tell) out += `\n**${said(c.text).replace(/\*/g, '')}**\n${[c.tell].flat().map((x) => text(x)).join('\n')}`;
    }
    out += `\n*When it gets later*\n${Object.values(TURNS).flat().map((x) => text(x)).join('\n')}`;
    out += `\n# The last drink\n`;
    GOODBYES.forEach(act);
    const alone = LINKS.filter((l) => !l.who);
    out += `\n# Two notes put together that nobody can be asked about\n${alone.map((l) => `> ${l.thought}\n`).join('\n')}`;
}
writeFileSync('Tavern Conversations.md', out);
console.log(`Tavern Conversations.md written: ${out.split(/\s+/).length} words`);
