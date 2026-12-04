// Shared icon shapes for the paper figures (make-architecture.js, make-workflow.js).
// Plain SVG so the figures stay offline and editable. makeIcons(add) returns
// functions that append each icon's SVG through the caller's add().
const BLUE = '#2F5597', GREEN = '#2E8B57', ORANGE = '#D9822B', RED = '#B03030';
const COLORS = { BLUE, GREEN, ORANGE, RED, INK: '#222', GREY: '#888' };

function makeIcons(add) {
  const person = (cx, cy, s, c) => add(`<circle cx="${cx}" cy="${cy - 14 * s}" r="${11 * s}" fill="${c}"/><path d="M${cx - 20 * s},${cy + 22 * s} Q${cx - 20 * s},${cy} ${cx},${cy} Q${cx + 20 * s},${cy} ${cx + 20 * s},${cy + 22 * s} Z" fill="${c}"/>`);
  const users = (cx, cy) => { person(cx - 26, cy + 4, 0.8, '#5A6E8C'); person(cx + 26, cy + 4, 0.8, '#5A6E8C'); person(cx, cy, 1, '#2B3A52'); };
  const admin = (cx, cy) => {
    person(cx, cy, 1, '#2B3A52');
    add(`<path d="M${cx + 22},${cy - 4} l12,5 v8 q0,10 -12,15 q-12,-5 -12,-15 v-8 z" fill="${ORANGE}" stroke="#fff" stroke-width="1.5"/>`);
  };
  const accessPoint = (cx, cy, c = BLUE) => {
    for (const r of [14, 24, 34]) add(`<path d="M${cx - r * 0.8},${cy - 6 - r * 0.6} A${r},${r} 0 0 1 ${cx + r * 0.8},${cy - 6 - r * 0.6}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`);
    add(`<rect x="${cx - 32}" y="${cy}" width="64" height="18" rx="6" fill="${c}"/><circle cx="${cx - 18}" cy="${cy + 9}" r="2.5" fill="#7CFC8A"/><circle cx="${cx - 9}" cy="${cy + 9}" r="2.5" fill="#7CFC8A"/>`);
  };
  const serverRack = (cx, cy, c = '#2B3A52') => {
    for (const dy of [0, 26]) add(`<rect x="${cx - 30}" y="${cy + dy}" width="60" height="22" rx="4" fill="${c}"/><line x1="${cx - 22}" y1="${cy + dy + 8}" x2="${cx + 4}" y2="${cy + dy + 8}" stroke="#8796B0" stroke-width="2.5"/><line x1="${cx - 22}" y1="${cy + dy + 14}" x2="${cx + 4}" y2="${cy + dy + 14}" stroke="#8796B0" stroke-width="2.5"/><circle cx="${cx + 20}" cy="${cy + dy + 11}" r="3.5" fill="#4CD964"/>`);
  };
  const globeLock = (cx, cy) => {
    add(`<circle cx="${cx}" cy="${cy}" r="20" fill="none" stroke="${BLUE}" stroke-width="3"/><ellipse cx="${cx}" cy="${cy}" rx="9" ry="20" fill="none" stroke="${BLUE}" stroke-width="2.5"/><line x1="${cx - 20}" y1="${cy}" x2="${cx + 20}" y2="${cy}" stroke="${BLUE}" stroke-width="2.5"/>`);
    add(`<rect x="${cx + 10}" y="${cy + 4}" width="18" height="15" rx="3" fill="${ORANGE}"/><path d="M${cx + 13},${cy + 4} v-5 a6,6 0 0 1 12,0 v5" fill="none" stroke="${ORANGE}" stroke-width="3"/>`);
  };
  const chat = (cx, cy) => add(`<path d="M${cx - 24},${cy - 18} h30 a6,6 0 0 1 6,6 v14 a6,6 0 0 1 -6,6 h-18 l-8,8 v-8 h-4 a6,6 0 0 1 -6,-6 v-14 a6,6 0 0 1 6,-6 z" fill="${BLUE}"/><path d="M${cx - 2},${cy - 4} h22 a6,6 0 0 1 6,6 v12 a6,6 0 0 1 -6,6 h-2 v8 l-8,-8 h-12 a6,6 0 0 1 -6,-6 v-12 a6,6 0 0 1 6,-6 z" fill="#6E8FCF" stroke="#fff" stroke-width="2"/>`);
  const exchange = (cx, cy) => add(`<path d="M${cx - 22},${cy - 8} h36 m-9,-8 l9,8 l-9,8" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${cx + 22},${cy + 10} h-36 m9,-8 l-9,8 l9,8" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`);
  const shield = (cx, cy) => add(`<path d="M${cx},${cy - 22} l19,7 v12 q0,17 -19,25 q-19,-8 -19,-25 v-12 z" fill="${GREEN}"/><path d="M${cx - 8},${cy} l6,6 l11,-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`);
  const database = (cx, cy, c = BLUE) => {
    add(`<path d="M${cx - 28},${cy - 22} v44 a28,9 0 0 0 56,0 v-44" fill="${c}"/>`);
    for (const dy of [-8, 7]) add(`<path d="M${cx - 28},${cy + dy} a28,9 0 0 0 56,0" fill="none" stroke="#fff" stroke-width="2.5"/>`);
    add(`<ellipse cx="${cx}" cy="${cy - 22}" rx="28" ry="9" fill="#5B7FC4"/>`);
  };
  const folder = (cx, cy) => add(`<path d="M${cx - 30},${cy - 18} h20 l6,7 h34 v33 h-60 z" fill="${ORANGE}"/><rect x="${cx - 30}" y="${cy - 6}" width="60" height="28" rx="3" fill="#F0A85A"/><rect x="${cx - 6}" y="${cy + 2}" width="12" height="10" rx="2" fill="#fff"/><path d="M${cx - 4},${cy + 2} v-3 a4,4 0 0 1 8,0 v3" fill="none" stroke="#fff" stroke-width="2"/>`);
  const phone = (cx, cy) => add(`<rect x="${cx - 14}" y="${cy - 24}" width="28" height="48" rx="5" fill="#2B3A52"/><rect x="${cx - 10}" y="${cy - 18}" width="20" height="32" rx="2" fill="#9DB4E0"/><circle cx="${cx}" cy="${cy + 19}" r="2.5" fill="#9DB4E0"/>`);

  return { person, users, admin, accessPoint, serverRack, globeLock, chat, exchange, shield, database, folder, phone };
}

module.exports = { makeIcons, COLORS };
