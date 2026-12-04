// Joins Chapters 1-3 (docs/paper/CH1-3-REVISED.md) and Chapters 4-5
// (docs/paper/CHAPTER-4-5-DRAFT.md) into one clean docs/paper/FULL-PAPER.md:
// revision notes removed, headings marked, figures placed under their captions.
//   node scripts/build-full-paper.js
//   node scripts/md-to-docx.js ../docs/paper/FULL-PAPER.md --out ../docs/paper/word
const fs = require('fs');
const path = require('path');

const PAPER = path.join(__dirname, '..', '..', 'docs', 'paper');
const read = f => fs.readFileSync(path.join(PAPER, f), 'utf8').replace(/\r/g, '');

// Figures: [caption-line pattern, image (relative to docs/paper), caption].
// A pattern that matches a heading inserts the figure after it instead.
const FIGURES = [
  [/^2\.4\.2 Existing Workflow/, '../../Claude outputs/figures/as-is-flowchart.png', 'Existing Workflow'],
  [/^2\.4\.3 Proposed Workflow/, '../fig-2.4.3-workflow.png', 'Proposed Workflow'],
  [/^Figure 3\.2 Empathy Map/, '../fig-3.2-empathy-map.png', 'Figure 3.2 Empathy Map'],
  [/^3\.1\.3 Gantt Chart/, '../fig-3.1.3-gantt.png', 'Gantt Chart'],
  [/^3\.2\.1 Hierarchical Input-Process-Output/, '../fig-3.2-hipo.png', 'Hierarchical Input-Process-Output'],
  [/^Figure 3\.3 IPO Diagram/, '../fig-3.3-ipo.png', 'Figure 3.3 IPO Diagram for Data Transformation'],
  [/^Figure 3\.4 Use Case Diagram/, '../fig-3.4-use-case.png', 'Figure 3.4 Use Case Diagram'],
  [/^Figure 3\.5 Entity-Relationship Diagram/, '../erd.png', 'Figure 3.5 Entity-Relationship Diagram'],
  [/^Figure 3\.6 Architecture Diagram/, '../fig-3.6-architecture.png', 'Figure 3.6 Architecture Diagram'],
  [/^Figure 3\.7 Architecture Diagram/, '../fig-3.2.6-network.png', 'Figure 3.7 Network Architecture Design'],
];

function chapters1to3() {
  let lines = read('CH1-3-REVISED.md').split('\n');
  lines = lines.slice(lines.indexOf('CHAPTER 1: INTRODUCTION'));         // drop the "how to read this" header
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i], t = ln.trim();
    if (/^> \*\*(✅|➕)/.test(t)) {                                       // revision note + its continuation lines
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('>')) i++;
      continue;
    }
    if (t && t === (out[out.length - 1] || '').trim()) continue;         // PDF repeated a line
    const fig = FIGURES.find(([re]) => re.test(t));
    const head = t.match(/^(CHAPTER \d+:.*)$/) || t.match(/^(\d\.\d+(?:\.\d+){0,2})\s+(\S.{0,70})$/);
    if (head) {
      const level = head[2] ? head[1].split('.').length : 1;            // CHAPTER -> #, 1.1 -> ##, 1.1.1 -> ###, 1.1.1.1 -> ####
      out.push('', '#'.repeat(level) + ' ' + t, '');
      if (fig) out.push(`![${fig[2]}](${fig[1]})`, '');
      continue;
    }
    if (fig) { out.push('', `![${fig[2]}](${fig[1]})`, ''); continue; } // image replaces the bare caption line
    out.push(ln);
  }
  return out.join('\n');
}

const ch45 = read('CHAPTER-4-5-DRAFT.md').replace(/^# MSUkaIP — Chapters 4 and 5\n+---\n/, '');
const title = '# MSUkaIP: An Alternative Web-App Communication System in CICS Using Local Area Network\n\n---\n';
const ch13 = chapters1to3();
const full = [title, ch13, '\n---\n', ch45].join('\n').replace(/\n{3,}/g, '\n\n');

const allFigures = [...full.matchAll(/^!\[.*\]\((.+)\)\s*$/gm)].map(m => m[1]);
const missing = allFigures.filter(f => !fs.existsSync(path.join(PAPER, f)));
if (missing.length) throw new Error('Missing figure files: ' + missing.join(', '));
const placed = (ch13.match(/^!\[/gm) || []).length;
if (placed !== FIGURES.length) throw new Error(`Placed ${placed} of ${FIGURES.length} Chapter 1-3 figures — a caption pattern no longer matches`);

fs.writeFileSync(path.join(PAPER, 'FULL-PAPER.md'), full);
console.log(`wrote docs/paper/FULL-PAPER.md (${allFigures.length} figures)`);
