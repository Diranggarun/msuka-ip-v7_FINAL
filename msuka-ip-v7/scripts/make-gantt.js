// Draws Figure 3.1.3 (Gantt Chart) as docs/fig-3.1.3-gantt.svg.
// Dates come from the project record: the git history and the completion log in
// docs/project/PROGRESS.md. Work before 15 May 2026 predates the v7 repository,
// so those bars follow the team's plan. "planned" bars are drawn hatched.
// Run: node scripts/make-gantt.js   (then render the PNG with Playwright)
const fs = require('fs');
const path = require('path');

const PHASES = [
  ['Capstone 1 — Proposal', '#2F5597', [
    ['Requirements gathering, Chapters 1–3', '2025-08-01', '2025-11-30'],
    ['Proposal revisions and title defense', '2025-12-01', '2025-12-31'],
  ]],
  ['Development', '#721922', [
    ['Core build: messaging, files, voice calls', '2026-01-05', '2026-05-14'],
    ['Chat UI, ESLint, Playwright test suites', '2026-05-15', '2026-05-31'],
    ['SQLite migration, RA 10173 hardening', '2026-07-18', '2026-07-22'],
    ['Admin dashboard, notifications, search', '2026-07-30', '2026-08-13'],
    ['Landing page, JWT hardening, survey form', '2026-10-27', '2026-10-31'],
    ['Private chat, call quality, backups, load test', '2026-11-03', '2026-11-06'],
  ]],
  ['Testing and Evaluation', '#D9822B', [
    ['Beta testing and survey collection', '2026-11-03', '2026-11-30'],
    ['Survey-feedback fixes (replies, reactions, Seen)', '2026-11-07', '2026-11-09'],
    ['Alpha testing on the LinkCode network', '2026-11-18', '2026-12-05'],
  ]],
  ['Documentation', '#2E8B57', [
    ['Chapters 4–5 and paper revisions', '2026-11-03', '2026-12-10'],
    ['Final revisions and defense', '2026-12-07', '2026-12-31', 'planned'],
  ]],
];

const FIRST = new Date('2025-08-01'), MONTHS = 17;
const LABEL_W = 400, COL_W = 54, ROW_H = 30, TOP = 80, X0 = 20;
const monthStart = i => new Date(FIRST.getFullYear(), FIRST.getMonth() + i, 1);
const xOf = d => {
  const m = (d.getFullYear() - FIRST.getFullYear()) * 12 + d.getMonth() - FIRST.getMonth();
  const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  return X0 + LABEL_W + (m + (d.getDate() - 1) / days) * COL_W;
};

const rows = PHASES.reduce((n, [, , tasks]) => n + 1 + tasks.length, 0);
const W = X0 * 2 + LABEL_W + MONTHS * COL_W, H = TOP + rows * ROW_H + 70;
const out = [];
const add = s => out.push(s);
add(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">`);
add(`<rect width="${W}" height="${H}" fill="#fff"/>`);
add('<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><line x1="0" y1="0" x2="0" y2="6" stroke="#2E8B57" stroke-width="3"/></pattern></defs>');

// Header: years and months
add(`<text x="${X0}" y="${TOP - 14}" font-size="14" font-weight="700" fill="#222">Activities</text>`);
for (let i = 0; i < MONTHS; i++) {
  const d = monthStart(i), x = X0 + LABEL_W + i * COL_W;
  add(`<rect x="${x}" y="${TOP - 34}" width="${COL_W}" height="34" fill="${d.getFullYear() === 2025 ? '#EEF2F9' : '#F7F0F1'}" stroke="#ccc"/>`);
  add(`<text x="${x + COL_W / 2}" y="${TOP - 19}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#333">${d.toLocaleString('en', { month: 'short' })}</text>`);
  add(`<text x="${x + COL_W / 2}" y="${TOP - 6}" text-anchor="middle" font-size="10" fill="#666">${d.getFullYear()}</text>`);
}

// Rows
let y = TOP;
for (const [phase, color, tasks] of PHASES) {
  add(`<rect x="${X0}" y="${y}" width="${W - 2 * X0}" height="${ROW_H}" fill="${color}" opacity=".12"/>`);
  add(`<text x="${X0 + 8}" y="${y + 20}" font-size="13.5" font-weight="700" fill="${color}">${phase}</text>`);
  y += ROW_H;
  for (const [label, from, to, planned] of tasks) {
    add(`<line x1="${X0}" y1="${y + ROW_H}" x2="${W - X0}" y2="${y + ROW_H}" stroke="#eee"/>`);
    add(`<text x="${X0 + 22}" y="${y + 20}" font-size="12.5" fill="#222">${label}</text>`);
    const x1 = xOf(new Date(from)), x2 = Math.max(xOf(new Date(to)) + COL_W / 31, x1 + 6);
    add(`<rect x="${x1}" y="${y + 7}" width="${x2 - x1}" height="${ROW_H - 14}" rx="4" fill="${planned ? 'url(#hatch)' : color}" stroke="${color}"/>`);
    y += ROW_H;
  }
}
// Month grid lines
for (let i = 0; i <= MONTHS; i++) {
  const x = X0 + LABEL_W + i * COL_W;
  add(`<line x1="${x}" y1="${TOP}" x2="${x}" y2="${y}" stroke="#ddd"/>`);
}
add(`<rect x="${X0}" y="${TOP - 34}" width="${W - 2 * X0}" height="${y - TOP + 34}" fill="none" stroke="#999"/>`);

// Legend
const ly = y + 30;
add(`<rect x="${X0}" y="${ly - 11}" width="26" height="14" rx="3" fill="#721922"/><text x="${X0 + 34}" y="${ly}" font-size="12" fill="#333">Done</text>`);
add(`<rect x="${X0 + 90}" y="${ly - 11}" width="26" height="14" rx="3" fill="url(#hatch)" stroke="#2E8B57"/><text x="${X0 + 124}" y="${ly}" font-size="12" fill="#333">Planned</text>`);
add(`<text x="${X0 + 200}" y="${ly}" font-size="11.5" fill="#666">Dates from the git history and PROGRESS.md; work before 15 May 2026 follows the team's plan.</text>`);
add('</svg>');

const dest = path.join(__dirname, '..', '..', 'docs', 'fig-3.1.3-gantt.svg');
fs.writeFileSync(dest, out.join('\n'));
console.log('wrote', dest, W + 'x' + H);
