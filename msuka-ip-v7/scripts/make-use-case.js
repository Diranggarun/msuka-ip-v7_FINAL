// Draws Figure 3.4 (3.2.3 Use Case Diagram) as docs/fig-3.4-use-case.svg.
// Use cases match the features in server.js; the logo is scripts/logo-src/msukaip-sticker-on-light.svg (the sticker the pages use, light colourway).
// Run: node scripts/make-use-case.js   (then render the PNG with Playwright)
const fs = require('fs');
const path = require('path');

const INK = '#222', LINE = '#444', MAROON = '#721922';
const logo = fs.readFileSync(path.join(__dirname, 'logo-src', 'msukaip-sticker-on-light.svg')).toString('base64');
const out = [];
const add = s => out.push(s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const W = 1200, H = 900, RX = 100, RY = 25;
add(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">`);
add(`<rect width="${W}" height="${H}" fill="#fff"/>`);
add(`<defs><marker id="tri" viewBox="0 0 12 12" refX="12" refY="6" markerWidth="14" markerHeight="14" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill="#fff" stroke="${LINE}"/></marker><marker id="open" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0,0 L10,5 L0,10" fill="none" stroke="${LINE}" stroke-width="1.3"/></marker></defs>`);

// System boundary with logo and title
add(`<rect x="270" y="20" width="660" height="860" rx="10" fill="#FBF8F6" stroke="${MAROON}" stroke-width="1.8"/>`);
add(`<image x="527" y="80" width="146" height="130" href="data:image/svg+xml;base64,${logo}"/>`);
add(`<text x="600" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="${MAROON}">MSUkaIP Web-App Communication System</text>`);

const actor = (x, y, label) => {
  add(`<circle cx="${x}" cy="${y - 38}" r="13" fill="none" stroke="${INK}" stroke-width="2"/><line x1="${x}" y1="${y - 25}" x2="${x}" y2="${y + 12}" stroke="${INK}" stroke-width="2"/><line x1="${x - 20}" y1="${y - 12}" x2="${x + 20}" y2="${y - 12}" stroke="${INK}" stroke-width="2"/><line x1="${x}" y1="${y + 12}" x2="${x - 16}" y2="${y + 40}" stroke="${INK}" stroke-width="2"/><line x1="${x}" y1="${y + 12}" x2="${x + 16}" y2="${y + 40}" stroke="${INK}" stroke-width="2"/>`);
  add(`<text x="${x}" y="${y + 60}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">${esc(label)}</text>`);
};
const useCase = (x, y, label, rx = RX) => {
  add(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${RY}" fill="#fff" stroke="${MAROON}" stroke-width="1.4"/>`);
  const lines = label.split('|');
  lines.forEach((l, i) => add(`<text x="${x}" y="${y + 4.5 + (i - (lines.length - 1) / 2) * 15}" text-anchor="middle" font-size="12.5" fill="${INK}">${esc(l)}</text>`));
};
const line = (x1, y1, x2, y2, extra = '') => add(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${LINE}" stroke-width="1.2"${extra}/>`);

// Use cases ("|" splits a label over two lines)
const USER = ['Register account', 'Edit profile and|password', 'Request password|reset', 'Send and receive|messages', 'Reply to a message',
  'React to a message', 'Create group chat', 'Add group members', 'Share files, images|and voice messages',
  'Make one-to-one|voice call', 'Join group voice call', 'Answer evaluation|survey'];
const ADMIN = ['Approve / reject|registrations', 'Manage user accounts', 'Set new password|on request', 'Deactivate user or|sign out everywhere',
  'Remove group chats', 'Broadcast|announcements', 'View statistics and|audit log', 'View survey results', 'Back up database'];

const UX = 380, AX = 820, user = { x: 130, y: 430 }, adm = { x: 1080, y: 430 };
USER.forEach((l, i) => { const y = 150 + i * 62; line(user.x + 24, user.y - 12, UX - RX, y); useCase(UX, y, l); });
ADMIN.forEach((l, i) => { const y = 170 + i * 78; line(adm.x - 24, adm.y - 12, AX + RX, y); useCase(AX, y, l); });

// Shared login with «include»
const LX = 600, LY = 440;
line(user.x + 24, user.y - 12, LX - 70, LY); line(adm.x - 24, adm.y - 12, LX + 70, LY);
useCase(LX, LY, 'Log in', 70);
add(`<line x1="${LX}" y1="${LY + RY}" x2="${LX}" y2="${LY + 95}" stroke="${LINE}" stroke-width="1.2" stroke-dasharray="6 4" marker-end="url(#open)"/>`);
add(`<text x="${LX + 8}" y="${LY + 66}" font-size="12" fill="#555">«include»</text>`);
useCase(LX, LY + 120, 'Verify credentials', 78);

// Actors and generalization
actor(user.x, user.y, 'Campus User');
actor(70, 700, 'Student'); actor(190, 700, 'Faculty');
add(`<line x1="70" y1="650" x2="${user.x - 12}" y2="${user.y + 72}" stroke="${LINE}" stroke-width="1.2" marker-end="url(#tri)"/><line x1="190" y1="650" x2="${user.x + 12}" y2="${user.y + 72}" stroke="${LINE}" stroke-width="1.2" marker-end="url(#tri)"/>`);
actor(adm.x, adm.y, 'Admin / Dean');
add('</svg>');

const dest = path.join(__dirname, '..', '..', 'docs', 'fig-3.4-use-case.svg');
fs.writeFileSync(dest, out.join('\n'));
console.log('wrote', dest);
