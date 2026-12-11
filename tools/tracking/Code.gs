/**
 * Age of AP: class tracking backend (Google Apps Script, bound to a Google Sheet).
 * Setup: see SETUP.md in this folder.
 *
 * The game POSTs batches of events here. The teacher dashboard (teacher.html) GETs a summary,
 * protected by the TEACHER_KEY script property. Students can only ever write, never read.
 */

const HEAD = ['Time', 'Class', 'Name', 'Device', 'Type', 'City #', 'City', 'Level', 'Quiz / game', 'Q #', 'Question', 'Correct', 'Picked', 'Tag', 'Stars', 'Score', 'Out of', 'Where'];
const MAX_BATCH = 200;

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (head) { sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold'); } }
  return sh;
}

const clean_ = (v, n) => String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, n || 120);

function doPost(e) {
  let evs;
  try { evs = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false }); }
  if (!Array.isArray(evs)) evs = [evs];
  evs = evs.slice(0, MAX_BATCH).filter(v => v && v.cls && v.name && v.type);
  if (!evs.length) return out_({ ok: true, n: 0 });
  const rows = evs.map(v => [
    isNaN(new Date(v.t)) ? new Date() : new Date(v.t), clean_(String(v.cls).toUpperCase(), 24), clean_(v.name, 24), clean_(v.dev, 20), clean_(v.type, 20),
    Number(v.ci) || '', clean_(v.cityName || v.city, 40), Number(v.level) || '', clean_(v.quiz || v.game, 80),
    Number(v.qn) || '', clean_(v.q, 200), v.ok === true ? 1 : v.ok === false ? 0 : '', clean_(v.picked, 10), clean_(v.tag, 20),
    Number(v.stars) || '', v.correct != null ? Number(v.correct) : '', Number(v.total) || '', clean_(v.where, 10)
  ]);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_('Events', HEAD);
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
  } finally { lock.releaseLock(); }
  return out_({ ok: true, n: rows.length });
}

function doGet(e) {
  if (e && e.parameter && e.parameter.board) return out_(board_(String(e.parameter.board).toUpperCase()));
  const key = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  if (!key || !e || !e.parameter || e.parameter.key !== key) return out_({ ok: false, error: 'Wrong or missing teacher key.' });
  return out_(summary_((e.parameter.cls || '').toUpperCase()));
}

/**
 * Public class leaderboard: first names and totals for ONE class, for anyone who knows its class code.
 * Stars count the best result for each quiz or puzzle, so replaying cannot farm points.
 * Turn it off from the Age of AP menu.
 */
function board_(cls) {
  if (PropertiesService.getScriptProperties().getProperty('LEADERBOARD') === 'off') return { ok: false, error: 'The leaderboard is turned off.' };
  if (!cls) return { ok: false, error: 'No class code.' };
  const sh = sheet_('Events', HEAD);
  const n = sh.getLastRow() - 1;
  const data = n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
  const S = {};
  data.forEach(r => {
    const [t, c, name, , type, , city, , quiz, , , ok, , , stars] = r;
    if (c !== cls || !name) return;
    const id = String(name).trim().toLowerCase();
    const s = S[id] || (S[id] = { name: String(name).trim(), best: {}, cities: {}, answered: 0, correct: 0, last: '' });
    const ts = t instanceof Date ? t.toISOString() : String(t);
    if (ts > s.last) s.last = ts;
    if (type === 'city_done') s.cities[city] = 1;
    if (type === 'answer') { s.answered++; if (ok === 1) s.correct++; }
    if (stars && (type === 'quiz_done' || type === 'puzzle_done' || type === 'context')) {
      const k = type + '|' + city + '|' + quiz;
      s.best[k] = Math.max(s.best[k] || 0, Number(stars) || 0);
    }
  });
  const rows = Object.values(S).map(s => ({
    name: s.name, stars: Object.values(s.best).reduce((a, b) => a + b, 0), cities: Object.keys(s.cities).length,
    correct: s.correct, accuracy: s.answered ? Math.round(100 * s.correct / s.answered) : null, last: s.last
  })).sort((a, b) => b.stars - a.stars || b.cities - a.cities || b.correct - a.correct || a.name.localeCompare(b.name));
  return { ok: true, cls, generated: new Date().toISOString(), rows };
}

function toggleBoard_() {
  const P = PropertiesService.getScriptProperties();
  const off = P.getProperty('LEADERBOARD') === 'off';
  P.setProperty('LEADERBOARD', off ? 'on' : 'off');
  SpreadsheetApp.getUi().alert(off ? 'The class leaderboard is now ON.' : 'The class leaderboard is now OFF.');
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function summary_(onlyCls) {
  const sh = sheet_('Events', HEAD);
  const n = sh.getLastRow() - 1;
  const data = n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
  const S = {}, Q = {}, classes = {};
  data.forEach(r => {
    const [t, cls, name, dev, type, ci, city, level, quiz, qn, q, ok, , tag, stars, score, total] = r;
    if (!cls || !name) return;
    classes[cls] = (classes[cls] || 0) + 1;
    if (onlyCls && cls !== onlyCls) return;
    const ts = t instanceof Date ? t.toISOString() : String(t);
    const id = cls + '|' + String(name).trim().toLowerCase();
    const s = S[id] || (S[id] = { cls, name: String(name).trim(), first: ts, last: ts, days: {}, sessions: 0, furthest: 0, furthestCity: '', citiesDone: {}, answered: 0, correct: 0, quizzes: 0, puzzles: 0, stars: 0, context: 0, devices: {} });
    if (ts < s.first) s.first = ts; if (ts > s.last) s.last = ts;
    s.days[ts.slice(0, 10)] = 1; s.devices[dev] = 1;
    if (type === 'session') s.sessions++;
    if (ci && ci > s.furthest) { s.furthest = ci; s.furthestCity = city + ' (L' + level + ')'; }
    if (type === 'city_done') s.citiesDone[city] = 1;
    if (type === 'answer') {
      s.answered++; if (ok === 1) s.correct++;
      const qk = city + '|' + q;
      const qs = Q[qk] || (Q[qk] = { city, quiz, q, tag, n: 0, right: 0 });
      qs.n++; if (ok === 1) qs.right++;
    }
    if (type === 'quiz_done') s.quizzes++;
    if (type === 'puzzle_done') s.puzzles++;
    if (type === 'context') s.context++;
    if (stars && (type === 'quiz_done' || type === 'puzzle_done' || type === 'context')) s.stars += Number(stars);
  });
  const students = Object.values(S).map(s => ({
    cls: s.cls, name: s.name, first: s.first, last: s.last, daysPlayed: Object.keys(s.days).length, sessions: s.sessions,
    furthest: s.furthest, furthestCity: s.furthestCity, citiesDone: Object.keys(s.citiesDone).length,
    answered: s.answered, correct: s.correct, accuracy: s.answered ? Math.round(100 * s.correct / s.answered) : null,
    quizzes: s.quizzes, puzzles: s.puzzles, context: s.context, stars: s.stars, devices: Object.keys(s.devices).length
  })).sort((a, b) => a.cls.localeCompare(b.cls) || a.name.localeCompare(b.name));
  const questions = Object.values(Q).filter(x => x.n >= 3).map(x => ({ ...x, pct: Math.round(100 * x.right / x.n) }))
    .sort((a, b) => a.pct - b.pct).slice(0, 40);
  return { ok: true, generated: new Date().toISOString(), classes: Object.keys(classes).sort(), students, questions };
}

/** Writes a readable "Summary" tab. Run from the Age of AP menu, or on a timer. */
function refreshSummary() {
  const r = summary_('');
  const sh = sheet_('Summary');
  sh.clear();
  const head = ['Class', 'Name', 'Days played', 'Sessions', 'Furthest city', 'Cities done', 'Questions answered', 'Accuracy %', 'Quizzes', 'Puzzles', 'Context builders', 'Stars', 'First seen', 'Last seen'];
  const rows = r.students.map(s => [s.cls, s.name, s.daysPlayed, s.sessions, s.furthestCity, s.citiesDone, s.answered, s.accuracy == null ? '' : s.accuracy, s.quizzes, s.puzzles, s.context, s.stars, s.first, s.last]);
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
  if (rows.length) sh.getRange(2, 1, rows.length, head.length).setValues(rows);
  sh.setFrozenRows(1); sh.autoResizeColumns(1, head.length);
  const qh = sheet_('Hardest questions'); qh.clear();
  const qhead = ['City', 'Quiz', 'Question', 'Tag', 'Attempts', '% correct'];
  qh.getRange(1, 1, 1, qhead.length).setValues([qhead]).setFontWeight('bold');
  if (r.questions.length) qh.getRange(2, 1, r.questions.length, qhead.length).setValues(r.questions.map(q => [q.city, q.quiz, q.q, q.tag, q.n, q.pct]));
  qh.setFrozenRows(1);
}

/** Deletes every event row for one student (use when a family asks for their data to be removed). */
function deleteStudent(cls, name) {
  const sh = sheet_('Events', HEAD);
  const v = sh.getDataRange().getValues();
  for (let i = v.length - 1; i >= 1; i--) if (v[i][1] === cls && String(v[i][2]).trim().toLowerCase() === String(name).trim().toLowerCase()) sh.deleteRow(i + 1);
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Age of AP').addItem('Refresh summary', 'refreshSummary').addItem('Set teacher key…', 'setKey_').addItem('Turn class leaderboard on/off', 'toggleBoard_').addToUi();
}

function setKey_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('Teacher key', 'Choose a password for the teacher dashboard (at least 8 characters).', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  const k = r.getResponseText().trim();
  if (k.length < 8) { ui.alert('Too short. Use at least 8 characters.'); return; }
  PropertiesService.getScriptProperties().setProperty('TEACHER_KEY', k);
  ui.alert('Saved. Use this key on the teacher dashboard.');
}
