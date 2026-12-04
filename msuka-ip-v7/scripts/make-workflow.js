// Draws Figure 2.4.3 (Proposed Workflow) as docs/fig-2.4.3-workflow.svg.
// The steps follow the text under 2.4.3 and the real flow in server.js
// (approval before login, 5 failed logins per 15 min, encrypt then save).
// Run: node scripts/make-workflow.js   (then render the PNG with Playwright)
const fs = require('fs');
const path = require('path');
const { makeIcons, COLORS } = require('./figure-icons');

const { BLUE, GREEN, ORANGE, RED, INK } = COLORS;
const out = [];
const add = s => out.push(s);
const { users, admin, accessPoint, globeLock, database, phone } = makeIcons(add);

const W = 1060, H = 1270, MX = 430, SX = 830;
const lines = (x, y, label, size = 13, fill = INK, bold = false) => label.split('|').forEach((l, i, a) =>
  add(`<text x="${x}" y="${y + 4.5 + (i - (a.length - 1) / 2) * 17}" text-anchor="middle" font-size="${size}" fill="${fill}"${bold ? ' font-weight="700"' : ''}>${l}</text>`));
const step = (x, y, label, color = BLUE, w = 300) => {
  add(`<rect x="${x - w / 2}" y="${y - 27}" width="${w}" height="54" rx="8" fill="#fff" stroke="${color}" stroke-width="1.8"/>`);
  lines(x, y, label);
};
const pill = (x, y, label, color) => {
  add(`<rect x="${x - 170}" y="${y - 25}" width="340" height="50" rx="25" fill="${color}"/>`);
  lines(x, y, label, 13.5, '#fff', true);
};
const decision = (x, y, label) => {
  add(`<path d="M${x},${y - 45} L${x + 120},${y} L${x},${y + 45} L${x - 120},${y} Z" fill="#FFF8EC" stroke="${ORANGE}" stroke-width="1.8"/>`);
  lines(x, y, label, 13, INK, true);
};
const arrow = (pts, label, lx, ly) => {
  add(`<polyline points="${pts}" fill="none" stroke="#333" stroke-width="1.8" marker-end="url(#arr)"/>`);
  if (label) add(`<text x="${lx}" y="${ly}" font-size="12.5" font-weight="700" fill="${label === 'No' ? RED : GREEN}">${label}</text>`);
};

add(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">`);
add(`<rect width="${W}" height="${H}" fill="#fff"/>`);
add('<defs><marker id="arr" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>');
add(`<rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="12" fill="none" stroke="#999" stroke-dasharray="8 5"/>`);
add(`<text x="30" y="40" font-size="14" font-weight="700" fill="#666">Everything below runs on the CICS LAN — no internet service provider in the path</text>`);

// Start and connection
pill(MX, 85, 'Student / Faculty joins the CICS Wi-Fi', BLUE); users(150, 82); accessPoint(712, 80);
arrow(`${MX},110 ${MX},168`);
step(MX, 195, 'Opens https://msukaip.local:3443|in a browser'); globeLock(212, 195);
arrow(`${MX},222 ${MX},268`);

// Account and approval
decision(MX, 315, 'Approved|account?');
arrow(`${MX + 120},315 ${SX - 150},315`, 'No', MX + 132, 305);
step(SX, 315, 'Registers with an|institutional email', ORANGE, 290);
arrow(`${SX},342 ${SX},398`);
step(SX, 425, 'Administrator reviews and|approves the account', ORANGE, 290); admin(SX + 175, 425);
arrow(`${SX},452 ${SX},530 ${MX + 150},530`);
arrow(`${MX},360 ${MX},503`, 'Yes', MX + 10, 400);

// Sign in
step(MX, 530, 'Signs in with institutional email|and password');
arrow(`${MX},557 ${MX},608`);
decision(MX, 655, 'Password|correct?');
arrow(`${MX + 120},655 ${SX - 150},655`, 'No', MX + 132, 645);
step(SX, 655, 'Error message; locked after|5 failed tries in 15 minutes', RED, 290);
arrow(`${SX - 40},628 ${SX - 40},545 ${MX + 150},545`);
arrow(`${MX},700 ${MX},748`, 'Yes', MX + 10, 728);

// Chat
step(MX, 775, 'Chat loads; a secure Socket.IO|connection opens (session token)');
arrow(`${MX},802 ${MX},848`);
decision(MX, 895, 'Message|or call?');

// Branches
const LX = 230, RX = 640;
arrow(`${MX - 120},895 ${LX},895 ${LX},978`, 'Message', LX + 8, 885);
arrow(`${MX + 120},895 ${RX},895 ${RX},978`, '', 0, 0);
add(`<text x="${RX + 8}" y="885" font-size="12.5" font-weight="700" fill="${RED}">Voice call</text>`);
step(LX, 1005, 'Server checks it, encrypts it|(AES-256-GCM), saves it in SQLite', BLUE, 320); database(LX + 205, 1005);
arrow(`${LX},1032 ${LX},1088`);
step(LX, 1115, 'Socket.IO pushes it to the|recipient instantly', BLUE, 320);
step(RX, 1005, 'Server relays only the call setup|(offer, answer, ICE)', RED, 320);
arrow(`${RX},1032 ${RX},1088`);
step(RX, 1115, 'Audio flows device to device|(WebRTC); call record saved', RED, 320); phone(RX + 190, 1115); phone(RX + 225, 1115);

// End
arrow(`${LX},1142 ${LX},1200 ${MX - 170},1200`); arrow(`${RX},1142 ${RX},1200 ${MX + 170},1200`);
pill(MX, 1200, 'Delivered over the LAN — no internet used', GREEN);
add('</svg>');

const dest = path.join(__dirname, '..', '..', 'docs', 'fig-2.4.3-workflow.svg');
fs.writeFileSync(dest, out.join('\n'));
console.log('wrote', dest);
