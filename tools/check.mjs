// Run from any directory with Node. No browser, downloads or dependencies.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';

const path = file => new URL('../' + file, import.meta.url);
const read = file => readFileSync(path(file), 'utf8').replace(/\r\n?/g, '\n');
const html = read('index.html');
const sw = read('sw.js');
const shell = JSON.parse(sw.match(/const SHELL = (\[[\s\S]*?\]);/)[1]);
assert.equal(new Set(shell).size, shell.length);
for (const file of shell) assert(statSync(path(file)).size, 'Empty asset ' + file);
for (const [, file] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert(shell.includes(file), 'Missing offline asset ' + file);
}
for (const icon of JSON.parse(read('manifest.webmanifest')).icons) {
  assert(shell.includes(icon.src), 'Missing icon ' + icon.src);
}
for (const file of [...shell.filter(f => f.endsWith('.js')), 'sw.js']) {
  new Script(read(file), { filename: file });
}
const app = read('v75/app.js');
for (const [, file] of app.matchAll(/"(v75\/plates\/[^"]+)"/g)) {
  assert(shell.includes(file), 'Uncached image ' + file);
}

// Exercise the same pure functions as the browser without starting the UI.
function section(start, end) {
  const a = app.indexOf(start), b = app.indexOf(end, a);
  assert(a >= 0 && b > a, 'Update check boundaries for ' + start);
  return app.slice(a, b);
}
const runtime = { esc: String, LESSONS: [] };
const { parseModules, checkModuleLesson, DIAGRAMS } = runInNewContext([
  section('const DG = (() =>', 'const DIAGRAM_PLACES'),
  section('Object.assign(DIAGRAMS, {', '/* ===================== v58'),
  section('function addTeachingFigure(', 'const dgPalette ='),
  section('function parseModules(src)', 'function applyModules(list)'),
  '({ parseModules, checkModuleLesson, DIAGRAMS })'
].join('\n'), runtime);

const file = 'v75/lessons.js';
const mirror = read(file);
const embedded = runInNewContext(mirror + '\nMODULES_EMBEDDED');
const src = read('modules.md');
assert(src.startsWith('<!-- LabDeck-75 -->'), 'Check the release marker in modules.md');
const original = parseModules(embedded).lessons;
assert(original.length > 0);
runtime.LESSONS = original.map(({f}) => ({id: f.id, unit: f.unit}));
const { lessons, problems } = parseModules(src);
const seen = new Set(), steps = new Map();
let questions = 0, figures = 0;
for (const lesson of lessons) {
  checkModuleLesson(lesson, problems, seen);
  for (const st of lesson.steps) {
    const id = st['step-id'];
    assert(id && !steps.has(id), 'Missing or duplicate step ID on line ' + st.line);
    steps.set(id, lesson.f.id);
    if (st.q) {
      assert(st.why, 'Missing explanation on line ' + st.q.line);
      questions++;
    }
    if (st.diagram && DIAGRAMS[st.diagram]) {
      assert.match(DIAGRAMS[st.diagram].svg(), /<svg\b/);
      figures++;
    }
  }
}
assert(!problems.length, JSON.stringify(problems.slice(0, 8), null, 2));
for (const {f, steps: previous} of original) {
  assert(seen.has(f.id), 'Missing lesson ' + f.id);
  for (const st of previous) {
    assert.equal(steps.get(st['step-id']), f.id, 'Lost or moved step ' + st['step-id']);
  }
}
// A shorter recall prompt must keep every original answer, in order.
const { bootParts, splitSent, recallSentences } = runInNewContext([
  section('function bootParts(text)', '\n'),
  section('function splitSent(t)', '\n};') + '\n};',
  section('function recallSentences(sentences)', 'const BEAT_NOTES ='),
  '({ bootParts, splitSent, recallSentences })'
].join('\n'));
const blanks = text => bootParts(text).filter(part => part.b).map(part => part.b);
for (const lesson of lessons) {
  for (const step of lesson.steps) {
    const prompt = recallSentences(splitSent(step.text)).join(' ');
    assert.deepEqual(blanks(prompt), blanks(step.text), 'Lost a blank on line ' + step.line);
  }
}
const example = 'A {{triangle}} has three sides. A triangle also has three angles.';
assert.equal(recallSentences(splitSent(example)).length, 1);
const program = runInNewContext(read('v75/curriculum.js') + '\nPROGRAM');
const units = program.courses.flatMap(c => c.units);
for (const unit of units) {
  assert(unit.lessons.length || unit.obj.length, 'No study material for ' + unit.name);
  for (const id of unit.lessons) assert(seen.has(id), 'Unknown lesson ' + id);
}

const { ReviewQueue, planReview } = runInNewContext(
  section('const CLOZE_RE', '// A single model supplies') + '\n;({ ReviewQueue, planReview })',
  { DAY: 86400000, S: { decks: {}, meta: { exams: [] } }, upcomingExams: () => [],
    endOfToday: () => 0, rotateNew: list => list, newLeftToday: () => 10,
    shuffle: list => list, stOf: () => null, isSus: () => false, isDue: () => false, eligibleNew: f => !f.card.locked }
);
const empty = ReviewQueue.prepare(null, {});
assert.equal(empty.all.length, 0);
assert.equal(empty.queue.length, 0);
const deck = {id: 'example', cards: [{id: 'a', front: '4 + 4', back: '8'},
  {id: 'b', front: '4 + 5', back: '9', locked: true}]};
const { queue } = ReviewQueue.prepare(deck, {});
assert.equal(queue.length, 1);
assert.equal(ReviewQueue.prepare(deck, {cram: true}).queue.length, 1);
for (const g of [1, 2, 3, 4]) {
  const now = new Date(2026, 2, 7, 19).getTime();
  const {s, requeue} = planReview(null, g, {now, random: () => 0.5});
  assert.equal(new Date(s.d).getHours(), 4);
  assert.equal(new Date(s.d).getDate(), g === 4 ? 9 : 8);
  assert.equal(requeue, g <= 2);
  const q = [...queue];
  assert.equal(ReviewQueue.repeat(q, 0, g, false), requeue);
  ReviewQueue.repeat(q, 0, g, false);
  assert.equal(q.length, requeue ? 2 : 1);
}

if (process.argv.includes('--sync') && embedded !== src) {
  const prefix = mirror.slice(0, mirror.indexOf('const MODULES_EMBEDDED'));
  writeFileSync(path(file), prefix + 'const MODULES_EMBEDDED = ' + JSON.stringify(src) + ';\n');
}
assert(runInNewContext(read(file) + '\nMODULES_EMBEDDED') === src,
  'Run node tools/check.mjs --sync to refresh the offline lesson copy.');
console.log('Passed', lessons.length, 'lessons,', steps.size, 'steps,', questions,
  'explained questions,', figures, 'figures,', units.length, 'units,', shell.length,
  'offline files and review queue checks.');
