// "Astro's Time Trivia": a game-show MCQ quiz. Returns Promise<{ stars, correct }>.
import { sfx } from './audio.js';
import { track } from './tracking.js';
const plain = s => String(s || '').replace(/\{\{[^|}]*\|([^}]*)\}\}/g, '$1').replace(/\{\{([^}]*)\}\}/g, '$1').replace(/<[^>]+>/g, '').slice(0, 160);

const $ = id => document.getElementById(id);
let H = null;
export function initQuiz(helpers) { H = helpers; }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/**
 * cfg: { title, subtitle, questions: [{ q, source?, options:[{t, ok}], why }], time: seconds per question,
 *        friend: { name, portrait } }
 */
export function quizShow(cfg) {
  return new Promise(resolve => {
    const Q = cfg.questions.map(q => ({ ...q, options: shuffle(q.options) }));
    let i = 0, score = 0, streak = 0, best = 0, correct = 0, timer = null;
    const life = { fifty: true, phone: true };
    const T = cfg.time || 25;

    const intro = () => {
      H.openModal(`<div class="show">
        ${cfg.solemn ? '' : `<div class="show-lights">${'<i></i>'.repeat(14)}</div>`}
        <div class="show-title">${cfg.solemn ? 'ASTRO\'S<br><span>HISTORY LESSON</span>' : 'ASTRO\'S<br><span>TIME TRIVIA</span>'}</div>
        <div class="show-sub">${cfg.subtitle}</div>
        <div class="show-rules"><div><b>${Q.length}</b> questions</div><div><b>${T}s</b> each</div><div>Streaks <b>multiply</b> points</div><div>2 lifelines: <b>50:50</b> and <b>Phone a friend</b></div></div>
        <div class="modal-astro"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${cfg.intro || (cfg.solemn ? 'No game show today. These are questions about real people and what was done to them. Take your time and answer carefully.' : 'Good evening! I am your host, and tonight\'s contestant has already broken one time machine. Let\'s see if they can break a record!')}</div></div>
        <div class="modal-actions" style="justify-content:center"><button class="big secondary" id="qsLater">Maybe later</button><button class="big" id="qsGo">${cfg.solemn ? 'Begin' : 'Let\'s play!'}</button></div></div>`);
      $('modal-card').classList.add('show-card');
      $('qsGo').onclick = () => { sfx.quest(); ask(); };
      $('qsLater').onclick = () => { sfx.click(); $('modal-card').classList.remove('show-card'); H.closeModal(); resolve({ exited: true }); };
    };

    const ask = () => {
      const q = Q[i];
      // Longer answer options get extra reading time (up to 15s), for English learners
      const chars = q.q.length + q.options.reduce((n, o) => n + o.t.length, 0);
      const QT = T + (q.tag ? 15 : 0) + Math.min(15, Math.max(0, Math.round((chars - 180) / 12))); let left = QT, answered = false, removed = new Set();
      H.openModal(`<div class="show">
        <div class="show-top"><button class="gbtn exit-btn" id="qsExit" title="Leave and come back later">✕ Leave</button><span>Question <b>${i + 1}</b> / ${Q.length}</span><span class="streak${streak >= 2 ? ' hot' : ''}">Streak ×${Math.min(3, 1 + Math.floor(streak / 2))}</span><span>Score <b>${score}</b></span></div>
        <div class="show-timer"><i id="qsT"></i></div>
        ${q.tag ? `<div class="q-tag ${q.tag.toLowerCase()}">${q.tag === 'Context' ? '🧭 AP skill: Contextualization' : '🔗 Connections'}</div>` : ''}
        ${q.source ? `<div class="source"><div class="src-h">${q.source.h}</div>${q.source.text}</div>` : ''}
        <div class="show-q">${H.rich(q.q)}</div>
        <div class="show-opts">${q.options.map((o, k) => `<button class="show-opt" data-k="${k}"><span class="lt">${'ABCD'[k]}</span>${H.rich(o.t)}</button>`).join('')}</div>
        <div class="show-life"><button class="gbtn" id="qs50" ${life.fifty ? '' : 'disabled'}>50:50</button><button class="gbtn" id="qsPh" ${life.phone ? '' : 'disabled'}>📞 Phone ${cfg.friend?.name || 'a friend'}</button></div>
        <div id="qsFb"></div></div>`);
      $('modal-card').classList.add('show-card');
      const btns = [...document.querySelectorAll('.show-opt')];
      $('qsExit').onclick = () => { clearInterval(timer); sfx.click(); $('modal-card').classList.remove('show-card'); H.closeModal(); resolve({ exited: true }); };
      const finish = k => {
        if (answered) return; answered = true; clearInterval(timer);
        const ok = k !== null && q.options[k].ok;
        track('answer', { quiz: cfg.title, qn: i + 1, q: plain(q.q), ok, picked: k === null ? 'timeout' : 'ABCD'[k], tag: q.tag || (q.source ? 'Source' : '') });
        btns.forEach((b, j) => { b.disabled = true; if (q.options[j].ok) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
        if (ok) {
          streak++; correct++; best = Math.max(best, streak);
          const mult = Math.min(3, 1 + Math.floor((streak - 1) / 2));
          const pts = (100 + Math.round(left * 4)) * mult; score += pts;
          sfx.right();
          $('qsFb').innerHTML = `<div class="show-fb ok"><b>${cfg.solemn ? 'Correct.' : ['Correct!', 'Nailed it!', 'The crowd goes wild!', 'Confucius approves!', 'Unstoppable!'][Math.min(4, streak - 1)]}</b> +${pts}${mult > 1 ? ` (×${mult} streak)` : ''}<br>${H.rich(q.why)}</div>`;
        } else {
          streak = 0; sfx.wrong();
          $('qsFb').innerHTML = `<div class="show-fb bad"><b>${k === null ? 'Time\'s up!' : 'Ooh, not quite.'}</b> ${H.rich(q.why)}</div>`;
        }
        $('qsFb').innerHTML += `<div class="modal-actions" style="justify-content:center"><button class="big" id="qsNext">${i + 1 < Q.length ? 'Next question ▸' : 'See results'}</button></div>`;
        $('qsNext').onclick = () => { sfx.click(); i++; if (i < Q.length) ask(); else end(); };
      };
      btns.forEach((b, k) => b.onclick = () => { if (!removed.has(k)) finish(k); });
      $('qs50').onclick = () => {
        if (!life.fifty || answered) return; life.fifty = false; $('qs50').disabled = true; sfx.click();
        const wrong = shuffle(q.options.map((o, k) => k).filter(k => !q.options[k].ok)).slice(0, 2);
        wrong.forEach(k => { removed.add(k); btns[k].classList.add('gone'); btns[k].disabled = true; });
      };
      $('qsPh').onclick = () => {
        if (!life.phone || answered) return; life.phone = false; $('qsPh').disabled = true; sfx.talk();
        const ri = q.options.findIndex(o => o.ok);
        const sure = Math.random() < 0.85;
        const pick = sure ? ri : q.options.findIndex((o, k) => !o.ok && !removed.has(k));
        $('qsFb').innerHTML = `<div class="show-fb phone">📞 <b>${cfg.friend?.name || 'Your friend'}:</b> "${sure ? 'I studied this for fifteen years! It is definitely' : 'Umm... I think... maybe'} <b>${'ABCD'[pick]}</b>${sure ? '!' : '?'}"</div>`;
      };
      timer = setInterval(() => {
        if (!$('qsT')) { clearInterval(timer); return; }
        left -= 0.1; $('qsT').style.width = Math.max(0, left / QT * 100) + '%';
        $('qsT').classList.toggle('low', left < 6);
        if (left <= 0) finish(null);
      }, 100);
    };

    const end = () => {
      const pct = correct / Q.length;
      const stars = pct >= 0.9 ? 3 : pct >= 0.65 ? 2 : 1;
      track('quiz_done', { quiz: cfg.title, correct, total: Q.length, stars });
      sfx.quest();
      H.openModal(`<div class="show">${cfg.solemn ? '' : `<div class="show-lights">${'<i></i>'.repeat(14)}</div>`}
        <div class="result"><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <div class="show-title small">${cfg.title}</div>
        <p class="rline"><b>${correct} / ${Q.length}</b> correct · Final score <b>${score}</b> · Best streak ${best}</p>
        <div class="modal-astro"><div class="astro-icon" style="flex:0 0 34px;height:34px"></div><div><b>Astro:</b> ${cfg.solemn ? (stars === 3 ? 'You understood it well. Now remember it, and the people in it.' : 'Read the explanations again, slowly. This history matters too much to guess at.') : stars === 3 ? 'Outstanding! The audience is throwing paper money. Please do not pick it up, it is still legal tender.' : stars === 2 ? 'Solid performance. Not legendary, but solid.' : 'Well... the audience enjoyed it. For different reasons than you hoped.'}</div></div>
        <div class="modal-actions" style="justify-content:center"><button class="big secondary" id="qsRe">${cfg.solemn ? 'Try again' : 'Play again'}</button><button class="big" id="qsOk">Continue</button></div></div></div>`);
      $('qsOk').onclick = () => { $('modal-card').classList.remove('show-card'); H.closeModal(); resolve({ stars, correct }); };
      $('qsRe').onclick = () => { sfx.click(); i = 0; score = 0; streak = 0; best = 0; correct = 0; life.fifty = life.phone = true; Q.forEach(q => q.options = shuffle(q.options)); ask(); };
    };

    intro();
  });
}
