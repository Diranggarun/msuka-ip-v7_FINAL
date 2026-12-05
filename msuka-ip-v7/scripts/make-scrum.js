// Draws Figure 3.1 (Scrum Agile Method) as docs/fig-3.1-scrum.svg.
// Four stages in a loop, with what each stage meant for MSUkaIP
// (the text under Chapter 3: backlog of Mandatory functions, sprints that
// build messaging and VoIP separately, reviews with respondents).
// Run: node scripts/make-scrum.js   (then render the PNG with Playwright)
const fs = require('fs');
const path = require('path');
const { COLORS } = require('./figure-icons');

const { BLUE, GREEN, ORANGE, RED, INK } = COLORS;
const out = [];
const add = s => out.push(s);
const W = 1000, H = 800, CX = 500, CY = 440, R = 250;

const text = (x, y, label, size, fill, bold) => label.split('|').forEach((l, i, a) =>
  add(`<text x="${x}" y="${y + (i - (a.length - 1) / 2) * (size + 5)}" text-anchor="middle" font-size="${size}" fill="${fill}"${bold ? ' font-weight="700"' : ''}>${l}</text>`));

// One stage: numbered badge, title bar and a short note on what it meant here.
const stage = (x, y, n, title, note, color) => {
  add(`<rect x="${x - 150}" y="${y - 62}" width="300" height="124" rx="12" fill="#fff" stroke="${color}" stroke-width="2.2"/>`);
  add(`<rect x="${x - 150}" y="${y - 62}" width="300" height="38" rx="12" fill="${color}"/>`);
  add(`<rect x="${x - 150}" y="${y - 36}" width="300" height="12" fill="${color}"/>`);
  add(`<circle cx="${x - 150}" cy="${y - 62}" r="19" fill="#fff" stroke="${color}" stroke-width="2.2"/>`);
  text(x - 150, y - 56, String(n), 18, color, true);
  text(x, y - 37, title, 16, '#fff', true);
  text(x, y + 20, note, 13, INK, false);
};

// Clockwise arc between two angles (degrees, 0 = right, 90 = down).
const arc = (a0, a1, color) => {
  const p = a => [CX + R * Math.cos(a * Math.PI / 180), CY + R * Math.sin(a * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  add(`<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${color}" stroke-width="5" marker-end="url(#arr-${color.slice(1)})"/>`);
};

add(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">`);
add(`<rect width="${W}" height="${H}" fill="#fff"/>`);
add('<defs>' + [BLUE, GREEN, ORANGE, RED].map(c =>
  `<marker id="arr-${c.slice(1)}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('') + '</defs>');
text(CX, 42, 'Scrum Agile Method used to develop MSUkaIP', 22, INK, true);

// The loop: arrows run clockwise from each stage to the next.
arc(-46, -16, GREEN);
arc(16, 46, ORANGE);
arc(134, 164, RED);
arc(196, 226, BLUE);

// Centre label
add(`<circle cx="${CX}" cy="${CY}" r="118" fill="#F7F7F7" stroke="#ccc" stroke-width="1.5"/>`);
text(CX, CY - 22, 'SCRUM', 34, '#721922', true);
text(CX, CY + 16, 'METHODOLOGY', 17, '#555', true);
text(CX, CY + 48, 'repeat each sprint', 13, '#777', false);

stage(CX, CY - R, 1, 'Product Backlog',
  'All MSUkaIP features, ranked|Mandatory first: login, messaging,|voice calls, file sharing, admin', GREEN);
stage(CX + R + 40, CY, 2, 'Sprint Backlog',
  'Features picked for this sprint|and split into tasks, e.g. the|VoIP module on its own', ORANGE);
stage(CX, CY + R, 3, 'Sprint',
  'Build and test the chosen|features; short stand-ups|to track progress and blockers', RED);
stage(CX - R - 40, CY, 4, 'Sprint Review &amp; Release',
  'Show the working increment|to respondents; feedback goes|back into the Product Backlog', BLUE);

add('</svg>');
const file = path.join(__dirname, '..', '..', 'docs', 'fig-3.1-scrum.svg');
fs.writeFileSync(file, out.join('\n'));
console.log('wrote', file);
