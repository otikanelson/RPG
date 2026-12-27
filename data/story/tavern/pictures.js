/**
 * pictures.js - every picture of the Drowned Lantern, by its file name. The list with a description of each one is in
 * the project: claude/tavern-pictures.md.
 *
 * A picture that has not arrived yet is drawn here as a placeholder with its file name on it, so the tavern can be played
 * without any. When a picture is ready:
 *   1. put it in Assets/Images/Tavern, as name.webp (hesta-bucket.webp)
 *   2. add its name to READY
 * Nothing else has to change. For a sheet with four faces, cut it into four (hesta-straight.webp, hesta-laughing.webp...)
 * and add the four names.
 */
export const READY = new Set([
    // 'big-room', 'hesta-bucket', ...
]);

/** Places: wide, 16:9, nobody in them. */
export const PLACES = [
    'outside', 'front-door', 'big-room', 'bar', 'fire', 'kitchen-doorway', 'kitchen', 'sink', 'back-room', 'stairs', 'gallery',
    'yard', 'river-door', 'bedroom', 'window-view', 'lane', 'under-the-tables',
    // the side quests
    'lane-two-bells', 'troll-hole', 'troll-digging', 'fish-steps', 'grave', 'window-candle'
];

/** The four heads on a sheet of faces, in the order in which they are painted. */
export const FACES = {
    hesta: ['straight', 'laughing', 'trying', 'kind'],
    dunstan: ['straight', 'laughing', 'faraway', 'worried'],
    corbet: ['straight', 'laughing', 'homesick', 'serious'],
    nan: ['straight', 'laughing', 'eyebrow', 'soft'],
    maud: ['straight', 'laughing', 'halfsmile', 'cold'],
    pell: ['straight', 'laughing', 'shocked', 'worried'],
    tam: ['straight', 'laughing', 'shy', 'sad'],
    garrick: ['straight', 'laughing', 'outraged', 'moved'],
    isolde: ['straight', 'laughing', 'eyebrow', 'warm'],
    emmerich: ['straight', 'laughing', 'almost', 'remembering'],
    wren: ['straight', 'laughing', 'caught', 'listening'],
    osk: ['straight', 'laughing', 'watching', 'gentle'],
    corin: ['hurt', 'thankful', 'sleeping', 'clean'],
    housekeeper: ['straight', 'laughing', 'proud', 'soft']
};

/** People and animals, cut out, so that they can stand in any room: [how big they are, standing or sitting]. */
export const FIGURES = {
    'hesta-bucket': ['normal', 'sit'], 'hesta-lantern': ['normal'], 'hesta-asleep': ['normal', 'table'],
    'dunstan-dance': ['big'], 'dunstan-bell': ['big'], 'dunstan-hug': ['big', 'near'],
    'corbet-broom': ['normal'], 'corbet-step': ['normal', 'sit'],
    'nan-potato': ['broad'], 'nan-sitting': ['broad', 'sit'], 'nan-floor': ['broad', 'sit'],
    'maud-eel': ['broad'], 'maud-dart': ['broad'],
    'pell-score': ['normal', 'table'], 'pell-bell': ['normal'], 'pell-paper': ['normal'],
    'tam-shelf': ['huge'], 'tam-jug': ['huge', 'table'],
    'garrick-barrel': ['big'], 'garrick-arm': ['big', 'table'], 'garrick-dart': ['big'], 'garrick-cradle': ['big', 'sit'],
    'isolde-candle': ['thin'], 'isolde-leaving': ['thin'], 'isolde-one-candle': ['thin', 'table'],
    'erasmus-laughing': ['thin', 'near'], 'erasmus-children': ['thin', 'sit'], 'erasmus-book': ['thin', 'table'],
    'emmerich-rain': ['thin'], 'emmerich-dart': ['thin'], 'emmerich-no-cloak': ['thin', 'sit'],
    'wren-boots': ['small'], 'wren-floor': ['small', 'floor'], 'wren-shelf': ['small'],
    'osk-mug': ['thin'], 'osk-slate': ['thin'], 'osk-chairs': ['thin'],
    'board-game': ['thin', 'two'], 'two-bells': ['big', 'two'], 'proposal': ['big', 'two'], 'the-nail': ['huge', 'two'],
    'singing': ['big', 'crowd'], 'two-old-men': ['thin', 'two'],
    'crowd-table': ['normal', 'crowd'], 'crowd-standing': ['normal', 'crowd'], 'crowd-tired': ['normal', 'crowd'],
    'baker-stair': ['broad'], 'baker-coat': ['broad'], 'baker-asleep': ['broad', 'sit'],
    'dish-man': ['thin'], 'kitchen-boy': ['child'], 'cat': ['cat'], 'cat-hat': ['cat'], 'hens': ['hens'],
    'ragnor-prices': ['broad'], 'ragnor-bottle': ['broad', 'table'], 'eliza-door': ['normal', 'table'], 'eliza-laughing': ['normal', 'near'], 'eliza-secret': ['normal', 'near'],
    'housekeeper': ['thin'],
    'corin-door': ['thin'], 'corin-asleep': ['thin', 'table'], 'corin-soup': ['thin', 'table']
};

/** Whole pictures with people in them, and things seen close. */
export const THINGS = [
    'eel-chase', 'long-face-table', 'last-drink', 'children-asleep',
    'old-king', 'dart', 'my-cards', 'five-queens', 'soup', 'mug', 'food', 'drinks', 'tray', 'coins', 'slate', 'boots-fire', 'dirty-dishes',
    'half-potato', 'shelf-floor', 'laid-plate', 'good-spoon', 'iron-wheel', 'cradle', 'last-book', 'board', 'new-shoes', 'mud-marks', 'mended-jug',
    // the side quests
    'window-boot', 'ring-candle', 'small-shoe', 'bare-foot', 'oar', 'oar-marks'
];

const FACE_NAMES = Object.entries(FACES).flatMap(([who, faces]) => faces.map((f, i) => [`${who}-${f}`, `${who}-faces, head ${i + 1}`]));
export const NAMES = [...PLACES, ...Object.keys(FIGURES), ...THINGS, ...FACE_NAMES.map(([name]) => name)];

// ---------------------------------------------------------------- placeholders
const WARM = '#e0a458', DIM = '#7d6350';
const svg = (w, h, inside) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inside}</svg>`)}`;
const label = (x, y, size, name, small) => `<text x="${x}" y="${y}" fill="${WARM}" font-family="monospace" font-size="${size}" text-anchor="middle">${name}</text>${small ? `<text x="${x}" y="${y + size * 1.2}" fill="${DIM}" font-family="monospace" font-size="${size * 0.62}" text-anchor="middle">${small}</text>` : ''}`;
const night = (x, y, r = 0.75) => `<defs><radialGradient id="g" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="#5b3517"/><stop offset=".35" stop-color="#24141a"/><stop offset="1" stop-color="#0a0610"/></radialGradient></defs>`;
const dark = (d, fill = '#120b12') => `<path d="${d}" fill="${fill}" stroke="#4a3324" stroke-width="3"/>`;
const flame = (x, y, s = 1) => `<path d="M${x} ${y}c${-14 * s} ${-18 * s} ${-4 * s} ${-30 * s} 0 ${-46 * s}c${6 * s} ${18 * s} ${16 * s} ${26 * s} 0 ${46 * s}z" fill="#ffb84d"/>`;

/** A few dark shapes for the rooms that you walk through, so that you can see where you are. */
const FLOOR = 'M0 640H1600V900H0Z';
const SHAPES = {
    'big-room': [0.16, 0.62, dark(FLOOR, '#1a1013') + dark('M0 640L90 330H330L400 640Z') + dark('M120 640V450Q210 380 300 450V640Z', '#07040a') + flame(190, 640, 3) + flame(230, 640, 2) + dark('M1210 640V430H1600V640Z', '#1c1214') + dark('M1250 430V170H1560V430Z') + dark('M850 640L880 580H930L950 520H1000L1020 460H1070L1090 400H1160V640Z') + dark('M560 640V380H700V640Z', '#2a1a14') + dark('M0 0H1600V70L900 120L0 60Z')],
    'front-door': [0.75, 0.4, dark(FLOOR, '#1a1013') + dark('M620 760V160H980V760Z', '#050a14') + Array.from({ length: 14 }, (_, i) => dark(`M${60 + (i % 7) * 76} ${240 + Math.floor(i / 7) * 190}h34v90h26v30h-60z`)).join('') + '<path d="M660 200l-30 90M760 260l-40 110M880 190l-40 120M930 420l-40 110M720 520l-40 110" stroke="#31405e" stroke-width="4"/>'],
    kitchen: [0.2, 0.55, dark(FLOOR, '#1d1112') + dark('M60 640V360H360V640Z', '#0b070a') + flame(160, 610, 2) + flame(250, 610, 2) + dark('M480 620H1300V670H480Z', '#2a1a14') + dark('M540 670V860M1240 670V860') + [560, 700, 850, 1000, 1140].map((x) => dark(`M${x} 90v90a46 40 0 1 0 1 0z`)).join('') + dark('M1380 640V330H1560V640Z', '#0b070a')],
    'back-room': [0.5, 0.3, dark(FLOOR, '#1a1013') + dark('M0 0H1600V150L1200 230H400L0 150Z') + dark('M690 250H910V500H690Z', '#2a1a14') + flame(610, 360, 1.4) + flame(990, 360, 1.4) + dark('M180 700a240 60 0 1 0 480 0a240 60 0 1 0 -480 0z', '#24161a')],
    stairs: [0.2, 0.3, dark('M200 900L260 800H420L450 700H620L650 600H820L850 500H1020L1050 400H1220L1250 300H1600V900Z', '#1a1013') + flame(330, 330, 2) + dark('M320 330h24v90h-24z', '#d8c7a6') + dark('M1250 300V60M1420 300V60M1590 300V60')],
    gallery: [0.7, 0.55, dark(FLOOR, '#1a1013') + dark('M980 520V180H1240V520Z', '#0a1326') + dark('M760 600H1420V650H760Z', '#2a1a14') + flame(1090, 590, 1.6) + [790, 860, 1290, 1350].map((x, i) => dark(`M${x} 600v${-60 - i * 26}h54v${60 + i * 26}z`, '#2b1720')).join('') + Array.from({ length: 9 }, (_, i) => dark(`M${40 + i * 72} 860V600h14V860z`)).join('') + dark('M0 580H660V604H0Z')],
    yard: [0.8, 0.35, dark('M0 0H1600V900H0Z', '#080b16') + dark(FLOOR, '#0d1220') + dark('M0 300H1600V340L0 380Z') + dark('M120 640V520a50 20 0 0 1 100 0V640zM240 640V540a50 20 0 0 1 100 0V640z', '#1b1318') + flame(1290, 330, 1.6) + '<path d="M150 80l-60 200M420 40l-60 200M700 90l-60 200M980 30l-60 200M1240 60l-60 200M1500 90l-60 200M560 420l-60 200M880 440l-60 200M1140 400l-60 200" stroke="#2f4163" stroke-width="4"/>'],
    bedroom: [0.25, 0.5, dark('M0 0H1600L1100 40L0 500Z') + dark('M0 700L1600 820V900H0Z', '#1a1013') + dark('M820 560L1500 620V800L820 740Z', '#26181f') + `<circle cx="640" cy="380" r="80" fill="#0a1326" stroke="#4a3324" stroke-width="4"/>` + flame(360, 640, 1.8)],
    outside: [0.5, 0.6, dark('M0 0H1600V900H0Z', '#070a14') + dark('M560 900L520 620H1080L1040 900ZM500 620L460 440H1130L1090 620ZM440 440L400 270H1190L1140 440ZM380 270L780 40L1250 270Z', '#171017') + Array.from({ length: 12 }, (_, i) => `<rect x="${570 + (i % 4) * 125}" y="${315 + Math.floor(i / 4) * 170}" width="46" height="66" fill="#c9822f"/>`).join('')],
    'window-view': [0.6, 0.2, dark('M0 0H1600V900H0Z', '#0a0716') + '<path d="M260 60L620 190L820 130L1240 290" stroke="#b06cff" stroke-width="16" fill="none"/>' + dark('M0 900L0 640L220 540L440 680L640 560L860 690L1020 600V360L1070 280L1120 360V620L1320 560L1600 680V900Z', '#0d0a14')]
};
const placePicture = (name) => {
    const [x, y, shapes] = SHAPES[name] || [0.2, 0.5, ''];
    return svg(1600, 900, `${night(x, y)}<rect width="1600" height="900" fill="url(#g)"/>${shapes}<rect width="1600" height="900" fill="url(#g)" opacity=".25"/>${label(800, SHAPES[name] ? 60 : 450, 34, name, 'picture to come')}`);
};

const SIZES = { small: [0.8, 0.8], child: [0.62, 0.75], thin: [1, 0.72], normal: [0.96, 0.92], broad: [0.92, 1.2], big: [1.04, 1.22], huge: [1.14, 1.42] };
/** One dark person, with the light coming from the left. */
function person(cx, foot, scale, wide, sitting) {
    const h = 420 * scale * (sitting ? 0.72 : 1), w = 74 * wide * scale, r = 38 * scale;
    const top = foot - h, neck = top + r * 1.9;
    return `<path d="M${cx - w * 0.8} ${foot}L${cx - w} ${neck + 70 * scale}Q${cx - w} ${neck} ${cx - r * 0.7} ${neck}H${cx + r * 0.7}Q${cx + w} ${neck} ${cx + w} ${neck + 70 * scale}L${cx + w * 0.8} ${foot}Z" fill="#1d1218" stroke="${DIM}" stroke-width="3"/><circle cx="${cx}" cy="${top + r}" r="${r}" fill="#241720" stroke="${DIM}" stroke-width="3"/><path d="M${cx - w * 0.8} ${foot}L${cx - w} ${neck + 70 * scale}Q${cx - w} ${neck} ${cx - r * 0.7} ${neck}M${cx - r * 0.95} ${top + r * 1.3}A${r} ${r} 0 0 1 ${cx - r * 0.1} ${top}" stroke="${WARM}" stroke-width="5" fill="none"/>`;
}
const figurePicture = (name) => {
    const [size, how] = FIGURES[name];
    if (size === 'cat') return svg(400, 500, `<path d="M130 490Q110 330 180 300L170 230L205 262H235L268 230L262 300Q320 340 300 490Z" fill="#1d1218" stroke="${WARM}" stroke-width="4"/>${label(200, 420, 26, name)}`);
    if (size === 'hens') return svg(900, 500, `${Array.from({ length: 9 }, (_, i) => `<path d="M${40 + i * 95} 480q-20 -90 30 -100q0 -40 26 -40q24 6 14 60q24 40 -10 80z" fill="#1d1218" stroke="${i === 8 ? '#8a5a35' : DIM}" stroke-width="4"/>`).join('')}${label(450, 300, 30, name)}`);
    const [scale, wide] = SIZES[size];
    const people = how === 'two' ? person(130, 495, scale * 0.92, wide, false) + person(280, 495, 0.92, 0.9, false)
        : how === 'crowd' ? [70, 330, 140, 265, 200].map((x) => person(x, 495, 0.82, 0.85, false)).join('')
            : person(200, 495, how === 'floor' ? 0.7 : scale, wide, ['sit', 'table', 'floor'].includes(how));
    const table = how === 'table' ? '<path d="M20 410H380V440H20Z" fill="#2a1a14" stroke="#4a3324" stroke-width="3"/>' : '';
    return svg(400, 500, `${people}${table}${label(200, how === 'floor' ? 400 : 290, name.length > 15 ? 19 : 23, name)}`);
};
const facePicture = (name, sheet) => svg(400, 500, `<path d="M60 500Q70 370 160 350L160 320H240V350Q330 370 340 500Z" fill="#1d1218" stroke="${DIM}" stroke-width="4"/><ellipse cx="200" cy="210" rx="98" ry="124" fill="#241720" stroke="${DIM}" stroke-width="4"/><path d="M118 280A98 124 0 0 1 186 88" stroke="${WARM}" stroke-width="7" fill="none"/>${label(200, 214, name.length > 14 ? 17 : 20, name, sheet)}`);
const thingPicture = (name) => svg(800, 1000, `${night(0.25, 0.4)}<rect width="800" height="1000" fill="url(#g)"/><rect x="60" y="60" width="680" height="880" fill="none" stroke="#4a3324" stroke-width="4" stroke-dasharray="18 14"/>${flame(140, 380, 2)}${label(400, 520, 44, name, 'picture to come')}`);
/** The painting has to be good enough to throw darts at. The places that count are in ui/DartsGame.js. */
const kingPicture = () => svg(800, 1000, `<rect width="800" height="1000" fill="#3a2414"/><rect x="28" y="28" width="744" height="944" fill="none" stroke="#a87838" stroke-width="22"/><rect x="60" y="60" width="680" height="880" fill="#17100f"/><path d="M110 940Q120 760 300 730H500Q680 760 690 940Z" fill="#4a1720"/><ellipse cx="400" cy="450" rx="150" ry="200" fill="#a67a55"/><path d="M262 520Q260 780 400 830Q540 780 538 520Q470 610 400 600Q330 610 262 520Z" fill="#5d4a3a"/><path d="M240 330L210 130L305 220L400 90L495 220L590 130L560 330Z" fill="#d6a63a" stroke="#7a5518" stroke-width="8"/><circle cx="335" cy="420" r="20" fill="#120b0b"/><circle cx="465" cy="420" r="20" fill="#120b0b"/><path d="M400 430L372 520H428Z" fill="#8c6242"/><path d="M345 585Q400 610 455 585" stroke="#33201a" stroke-width="8" fill="none"/>${label(400, 910, 26, 'old-king')}`);

const drawn = new Map();
function draw(name) {
    if (name === 'old-king') return kingPicture();
    if (PLACES.includes(name)) return placePicture(name);
    if (FIGURES[name]) return figurePicture(name);
    const face = FACE_NAMES.find(([n]) => n === name);
    return face ? facePicture(...face) : thingPicture(name);
}

/** The address of a picture: the real one when it is ready, or a placeholder. */
export function tavernPicture(name, real) {
    if (READY.has(name)) return real(name);
    if (!drawn.has(name)) drawn.set(name, draw(name));
    return drawn.get(name);
}
