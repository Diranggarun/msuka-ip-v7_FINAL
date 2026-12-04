// Draws Figure 3.6 (3.2.5 Architectural Design) as docs/fig-3.6-architecture.svg.
// Icons are plain SVG shapes so the figure stays offline and editable.
// Run: node scripts/make-architecture.js   (then render the PNG with Playwright)
const fs = require('fs');
const path = require('path');

const { makeIcons, COLORS } = require('./figure-icons');

const { BLUE, GREEN, ORANGE, RED, INK, GREY } = COLORS;
const out = [];
const add = s => out.push(s);
const text = (x, y, s, o = {}) => add(`<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.size || 13}" fill="${o.fill || INK}"${o.bold ? ' font-weight="700"' : ''}${o.italic ? ' font-style="italic"' : ''}>${s}</text>`);
const box = (x, y, w, h, color, label) => {
  add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#fff" stroke="${color}" stroke-width="2" stroke-dasharray="7 5"/>`);
  if (label) text(x + w / 2, y + 26, label, { bold: true, size: 15 });
};
const arrow = (pts, o = {}) => add(`<polyline points="${pts}" fill="none" stroke="${o.color || '#333'}" stroke-width="${o.w || 2}"${o.dash ? ' stroke-dasharray="7 5"' : ''} marker-end="url(#${o.m || 'arr'})"${o.both ? ` marker-start="url(#${o.m || 'arr'})"` : ''}/>`);
const badge = (x, y, label, color) => {
  const w = label.length > 1 ? 30 : 22;
  add(`<rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${color}"/>`);
  text(x, y + 4.5, label, { fill: '#fff', bold: true, size: 12 });
};


const { users, admin, accessPoint, serverRack, globeLock, chat, exchange, shield, database, folder, phone } = makeIcons(add);

// ── Canvas ───────────────────────────────────────────────────────────────
const W = 1200, H = 900;
add(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">`);
add(`<rect width="${W}" height="${H}" fill="#fff"/>`);
add(`<defs><marker id="arr" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker><marker id="red" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${RED}"/></marker></defs>`);
add(`<rect x="14" y="14" width="${W - 28}" height="606" rx="12" fill="#FAFBFD" stroke="${GREY}" stroke-width="1.5" stroke-dasharray="8 5"/>`);
text(30, 40, 'CICS Local Area Network — runs fully offline, no internet connection needed', { a: 'start', fill: '#666', bold: true, size: 14 });

// Users
users(120, 150); text(120, 205, 'Students &amp; Faculty', { bold: true }); text(120, 223, 'browser: index.html', { size: 12, fill: '#555' });
admin(120, 340); text(120, 395, 'Administrator', { bold: true }); text(120, 413, 'browser: admin.html', { size: 12, fill: '#555' });

// Access point
accessPoint(320, 255); text(320, 300, 'Wi-Fi Access Point', { bold: true }); text(320, 318, 'client isolation off', { size: 12, fill: '#555' });
arrow('185,165 270,230', { both: true }); arrow('185,335 270,270', { both: true });
arrow('370,262 452,262', { both: true }); text(411, 248, 'HTTPS +', { size: 11, fill: '#555' }); text(411, 290, 'WebSocket', { size: 11, fill: '#555' });

// Server
box(455, 58, 370, 412, BLUE);
serverRack(500, 70); text(660, 90, 'Local Server', { bold: true, size: 16 }); text(660, 110, 'Node.js (server.js)', { size: 12, fill: '#555' });
const tile = (x, y, icon, title, l1, l2) => {
  add(`<rect x="${x}" y="${y}" width="165" height="150" rx="10" fill="#F4F7FC" stroke="#C9D6EC"/>`);
  icon(x + 82, y + 40); text(x + 82, y + 90, title, { bold: true, size: 13.5, fill: BLUE }); text(x + 82, y + 110, l1, { size: 12 }); text(x + 82, y + 127, l2, { size: 12 });
};
tile(468, 140, globeLock, 'Web server', 'Express, HTTPS 3443', 'pages, login, uploads');
tile(645, 140, chat, 'Real-time messaging', 'Socket.IO: messages,', 'typing, reactions, Seen');
tile(468, 305, exchange, 'Call signaling', 'offer / answer / ICE', 'relayed — no audio');
tile(645, 305, shield, 'Security', 'JWT, bcrypt, rate limit,', 'AES-256-GCM, audit log');

// Storage
box(885, 58, 285, 200, GREEN, 'SQLite Database'); database(1027, 135);
text(1027, 192, 'msukaip.db (WAL mode)', { size: 12 }); text(1027, 210, 'users, groups, messages, calls,', { size: 12 }); text(1027, 227, 'audit logs, survey responses', { size: 12 }); text(1027, 246, 'message text encrypted', { size: 12, bold: true });
box(885, 285, 285, 185, ORANGE, 'Uploads Folder'); folder(1027, 352);
text(1027, 405, 'files, images, voice messages', { size: 12 }); text(1027, 424, 'encrypted at rest (AES-256-GCM)', { size: 12, bold: true }); text(1027, 443, 'opened only by chat members', { size: 12 });
arrow('825,160 883,160', { both: true }); arrow('825,380 883,380', { both: true });

// Voice lane
add(`<rect x="34" y="490" width="1136" height="115" rx="10" fill="#FDF4F4" stroke="${RED}" stroke-width="1.5" stroke-dasharray="7 5"/>`);
text(54, 515, 'Voice call', { a: 'start', bold: true, fill: RED, size: 14 });
phone(130, 560); text(130, 598, 'Caller', { size: 12 });
accessPoint(330, 560, '#7A8CA8'); text(330, 598, 'same access point', { size: 12 });
phone(530, 560); text(530, 598, 'Receiver', { size: 12 });
arrow('150,560 290,560', { color: RED, dash: true, m: 'red', both: true }); arrow('370,560 510,560', { color: RED, dash: true, m: 'red', both: true });
text(600, 552, 'Audio flows device → access point → device (WebRTC, SRTP over UDP).', { a: 'start', size: 13 });
text(600, 572, 'It never passes through the server; the server only relays the call setup.', { a: 'start', size: 13 });

// Step badges
badge(411, 268, '1', BLUE); badge(745, 318, '2', BLUE); badge(854, 160, '3', BLUE); badge(228, 199, '4', BLUE);
badge(510, 318, 'C1', RED); badge(220, 545, 'C2', RED);

// How it works
text(40, 660, 'How a message travels', { a: 'start', bold: true, fill: BLUE, size: 15 });
add(`<line x1="40" y1="668" x2="570" y2="668" stroke="${BLUE}"/>`);
const step = (x, y, b, color, l1, l2) => { badge(x + 12, y - 4, b, color); text(x + 34, y, l1, { a: 'start' }); if (l2) text(x + 34, y + 18, l2, { a: 'start' }); };
step(40, 698, '1', BLUE, 'A device sends the message over its secure WebSocket connection.');
step(40, 736, '2', BLUE, 'The server checks the login token (JWT) and encrypts the text', 'with AES-256-GCM.');
step(40, 792, '3', BLUE, 'The encrypted message is saved in the SQLite database.');
step(40, 830, '4', BLUE, 'The server pushes it instantly to the receiver and to every', 'online member of the group.');
text(630, 660, 'How a voice call connects', { a: 'start', bold: true, fill: RED, size: 15 });
add(`<line x1="630" y1="668" x2="1160" y2="668" stroke="${RED}"/>`);
step(630, 698, 'C1', RED, 'The caller rings the receiver through the server, which relays', 'the call setup (offer, answer, ICE). No STUN/TURN is used.');
step(630, 754, 'C2', RED, 'The voice then flows directly between the two devices', 'through the access point, never through the server.');
text(40, 885, 'Solid arrows: data over TCP through the server  ·  Red dashed arrows: voice over UDP, device to device', { a: 'start', size: 12, fill: '#555' });
add('</svg>');

const dest = path.join(__dirname, '..', '..', 'docs', 'fig-3.6-architecture.svg');
fs.writeFileSync(dest, out.join('\n'));
console.log('wrote', dest);
