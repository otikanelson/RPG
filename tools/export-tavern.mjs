// Writes "Tavern Conversations.md": everything that people say in the new tavern, for proofreading.
// Run from the project folder:  node tools/export-tavern.mjs           everything
//                               node tools/export-tavern.mjs Pell Dunstan   only these people, and what they say to each other
import { writeFileSync } from 'node:fs';
globalThis.location = { search: '?tavern=1' };
const { GameLogic } = await import('../core/GameLogic.js');
const { PEOPLE } = await import('../data/story/tavern/people/index.js');
const { TALKS } = await import('../data/story/tavern/talks.js');
const { NEWS } = await import('../data/story/tavern/news.js');
const { LINKS, TAVERN_NOTES } = await import('../data/story/tavern/notes.js');

const only = process.argv.slice(2);
const wanted = (id) => !only.length || only.includes(id);

// Some lines depend on what has happened. Try a few games, so that every version turns up.
const games = [{}, { bazaarSeen: true }, { spoonBack: true }, { pellShoes: 'left' }, { pellShoes: 'right' }].map((flags) => { const g = new GameLogic(); g.setFlags(flags); return g; });
const versions = (v) => [...new Map(games.map((g) => { const x = typeof v === 'function' ? v(g) : v; return [JSON.stringify(x), x]; })).values()];
const clean = (t) => String(t).replace(/\[\[(.*?)\]\]/gs, '$1').replace(/<<(.*?)>>/gs, '**$1**').replace(/\(\((.*?)\)\)/gs, '*$1*');
const quote = (t) => `${clean(t).split('\n').map((l) => `> ${l}`.trimEnd()).join('\n')}\n`;
const screens = (x) => [x].flat().map((l) => quote(typeof l === 'string' ? l : l.content) + (l.note ? `*(journal: ${TAVERN_NOTES[l.note]?.text})*\n` : '')).join('>\n');
/** All versions of one piece of text. */
const text = (v) => versions(v).map((x, i) => `${i ? '*(or, when something else has happened)*\n' : ''}${screens(x)}`).join('\n');
const said = (v) => versions(v).map((x) => `**${x}**`).join(' / ');
const thinking = (think) => `*What do you think?* ${think.map((t) => `${t.text}${t.suspect ? ` (${t.suspect > 0 ? '+' : ''}${t.suspect})` : ''}`).join(' / ')}\n`;

let out = '# The Drowned Lantern: what people say\n\n**Bold** is what the player says. *Slanted* is what the player thinks. The number behind a thought is how much more (or less) suspicious it makes the player.\n';
for (const [id, p] of Object.entries(PEOPLE)) {
    if (!wanted(id)) continue;
    out += `\n# ${p.name}\n\n`;
    out += p.moods.map((m) => `**${m.hint}**\n${text(m.sight)}${text(m.open)}`).join('\n');
    out += `\n**The first time that ${p.they === 'She' ? 'she' : 'he'} sees your face**\n${text(p.face.lines || p.face)}${p.face.think ? thinking(p.face.think) : ''}`;
    p.steps.forEach((s, i) => {
        out += `\n## ${p.name}, step ${i + 1}\n${text(s.start)}\n`;
        if (s.options) out += s.options.map((o) => `**${o.text}**${o.when ? ' (only if the two notes have been put together)' : ''}\n${text(o.tell)}`).join('\n');
        else out += `${said(s.ask)}\n${text(s.tell)}${s.think ? thinking(s.think) : ''}\n${said(s.more.ask)}\n${text(s.more.tell)}${s.more.think ? thinking(s.more.think) : ''}`;
    });
    const many = (title, v) => `\n**${title}**\n${[v].flat().map((x) => text(x)).join('\n')}`;
    out += `\n## ${p.name}, everything else\n`;
    out += many(`Say nothing${p.quiet.good ? ' (this is what they like)' : ''}`, p.quiet.lines);
    out += many(`Tease${p.tease.good ? ' (this is what they like)' : p.tease.bad ? ' (this hurts them, until you say sorry)' : ''}`, p.tease.lines);
    if (p.tease.bad) out += many('Afterwards, and when you say sorry', [p.hurt, p.sorry]);
    out += many(p.drinkText || 'Buy a drink', p.drink);
    out += many('Enough for tonight', p.turn) + many('You come back too soon', [p.busy]) + many('After all five steps', p.again);
    out += `\n**A harder question** (only when you suspect ${p.them}): **${p.hard.ask}**\n${text(p.hard.tell)}${thinking(p.hard.think)}`;
    for (const l of LINKS.filter((x) => x.who === id)) out += `\n**When two notes have been put together** (*${l.thought}*): **${l.ask}**\n${text(l.tell)}`;
    out += many(`When you are sure about ${p.them}, and when you say that you were wrong`, [p.noticed, p.wrong]);
    out += Object.entries(p.away).map(([w, l]) => `\n**Where is ${PEOPLE[w].name} tonight?**\n${text(l)}`).join('');
    const news = NEWS.filter((n) => n.says[id]);
    if (news.length) out += `\n**When something has happened**\n${news.map((n) => text(n.says[id])).join('\n')}`;
}
out += `\n# Two of them talking\n`;
for (const t of TALKS) {
    if (only.length && !t.who.every(wanted)) continue;
    const lines = (l) => l.map(([, x]) => text(x)).join('>\n');
    out += `\n## ${t.who.map((w) => PEOPLE[w].name).join(' and ')}: ${t.about}\n${lines(t.lines)}\n`;
    out += t.sides.map((s) => `**${s.text}**\n${lines(s.lines)}`).join('\n');
    out += `\n**${t.outText || 'Stay out of it'}**\n${lines(t.out)}\n*Another night:* ${clean(t.again)}\n`;
}
if (!only.length) {
    const alone = LINKS.filter((l) => !l.who);
    out += `\n# Two notes put together that nobody can be asked about\n${alone.map((l) => `> ${l.thought}\n`).join('\n')}`;
}
writeFileSync('Tavern Conversations.md', out);
console.log(`Tavern Conversations.md written: ${out.split(/\s+/).length} words`);
