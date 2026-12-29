(function () {
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const L = window.Logic;
  const { SKILL_NAMES } = L;
  const SKILL_ORDER = ['doc', 'nghe', 'ngu_phap'];
  const SKILL_ICON = { doc: '📖', nghe: '🎧', ngu_phap: '✍️' };
  const TOEIC_OPTIONS = [450, 550, 650, 750, 850];
  const PURPOSES = [
    'Đi làm, xin việc',
    'Đi học, du học',
    'Giao tiếp hằng ngày',
    'Lên vị trí cao hơn ở công ty',
  ];

  /* ---------- tiện ích ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
  const render = (html) => { app.innerHTML = html; window.scrollTo(0, 0); };
  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
  const user = () => Store.currentUser();
  const getData = () => Store.getData(user());
  const saveData = (d) => Store.setData(user(), d);
  const val = (id) => document.getElementById(id).value;
  const pad = (n) => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
  const questionById = (id) => QUESTIONS.find((q) => q.id === id);
  const placed = (d) => SKILL_ORDER.every((k) => d.placement[k]);

  const levelBadge = (lv) => (lv ? `<span class="badge">${esc(lv)}</span>` : '<span class="badge keep">Chưa kiểm tra</span>');

  const planHtml = (plan, target) => `
    <div class="card">
      <h2>Lộ trình gợi ý cho mục tiêu ${target} điểm</h2>
      <ol class="plan">
        ${plan.map((r) => `
          <li>
            <span class="badge ${r.priority.cls}">${esc(r.priority.label)}</span>
            <strong>${esc(r.name)}</strong> <span class="muted">(đang ở ${esc(r.level)})</span>
            <div class="why">${esc(r.reason)}</div>
          </li>`).join('')}
      </ol>
    </div>`;

  // Đọc to tiếng Anh bằng giọng máy của trình duyệt
  function speak(text, rate) {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt này không đọc được tiếng Anh. Hãy thử Chrome hoặc Edge.');
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    const voice = speechSynthesis.getVoices().find((v) => /^en[-_]/i.test(v.lang));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }

  /* ---------- khung trang ---------- */
  function renderNav() {
    if (!user()) { nav.innerHTML = ''; return; }
    nav.innerHTML = `
      <a href="#/">Trang chính</a>
      <a href="#/tien-bo">Tiến bộ</a>
      <a href="#/on-tap">Ôn câu sai</a>
      <button class="link" id="logout">Đăng xuất</button>`;
    document.getElementById('logout').onclick = () => { Store.logout(); go('#/login'); };
  }

  /* ---------- đăng nhập / đăng ký ---------- */
  function viewLogin(error = '') {
    render(`
      <div class="auth card">
        <h1>Đăng nhập</h1>
        <p class="muted">Tiếp tục đúng chỗ bạn đã dừng lại.</p>
        <form id="f">
          <label for="u">Tên đăng nhập</label>
          <input id="u" autocomplete="username" required>
          <label for="p">Mật khẩu</label>
          <input id="p" type="password" autocomplete="current-password" required>
          <p class="error">${esc(error)}</p>
          <button class="btn primary block" type="submit">Đăng nhập</button>
        </form>
        <button class="btn ghost block" id="demo" type="button">Dùng tài khoản demo (đã có sẵn dữ liệu)</button>
        <p class="center">Chưa có tài khoản? <a href="#/register">Tạo tài khoản mới</a></p>
      </div>`);
    document.getElementById('f').onsubmit = async (e) => {
      e.preventDefault();
      const err = await Store.login(val('u'), val('p'));
      if (err) return viewLogin(err);
      go('#/');
    };
    document.getElementById('demo').onclick = async () => {
      await Store.ensureDemo();
      go('#/');
    };
  }

  function viewRegister(error = '') {
    render(`
      <div class="auth card">
        <h1>Tạo tài khoản</h1>
        <p class="muted">Mỗi người có một tài khoản và lộ trình riêng.</p>
        <form id="f">
          <label for="n">Tên hiển thị</label>
          <input id="n" required>
          <label for="u">Tên đăng nhập</label>
          <input id="u" autocomplete="username" required>
          <label for="p">Mật khẩu (ít nhất 6 ký tự)</label>
          <input id="p" type="password" autocomplete="new-password" required>
          <p class="error">${esc(error)}</p>
          <button class="btn primary block" type="submit">Tạo tài khoản</button>
        </form>
        <p class="center">Đã có tài khoản? <a href="#/login">Đăng nhập</a></p>
      </div>`);
    document.getElementById('f').onsubmit = async (e) => {
      e.preventDefault();
      const err = await Store.register({ name: val('n'), username: val('u'), password: val('p') });
      if (err) return viewRegister(err);
      go('#/');
    };
  }

  /* ---------- thiết lập mục tiêu ---------- */
  function viewSetup(error = '') {
    const d = getData();
    const cur = d.goal || {};
    render(`
      <div class="card">
        <h1>${cur.purpose ? 'Đổi mục tiêu học' : 'Chào bạn! Thiết lập mục tiêu nhé'}</h1>
        <p class="muted">Mất khoảng 1 phút. Sau đó bạn làm bài kiểm tra ngắn để biết trình độ từng kỹ năng.</p>
        <form id="f">
          <label>Bạn học tiếng Anh để làm gì?</label>
          <div class="choices">
            ${PURPOSES.map((p) => `
              <label class="radio"><input type="radio" name="purpose" value="${esc(p)}"
                ${(cur.purpose || PURPOSES[0]) === p ? 'checked' : ''}> ${esc(p)}</label>`).join('')}
          </div>
          <label>Bạn muốn đạt bao nhiêu điểm TOEIC?</label>
          <div class="choices">
            ${TOEIC_OPTIONS.map((t) => `
              <label class="radio"><input type="radio" name="toeic" value="${t}"
                ${(cur.toeicTarget || 650) === t ? 'checked' : ''}> ${t} điểm</label>`).join('')}
          </div>
          <p class="error">${esc(error)}</p>
          <button class="btn primary block" type="submit">${cur.purpose ? 'Lưu mục tiêu' : 'Tiếp: làm bài kiểm tra trình độ →'}</button>
        </form>
      </div>`);
    document.getElementById('f').onsubmit = (e) => {
      e.preventDefault();
      const purpose = document.querySelector('input[name=purpose]:checked').value;
      const toeicTarget = Number(document.querySelector('input[name=toeic]:checked').value);
      const d2 = getData();
      d2.goal = { purpose, toeicTarget, setAt: today() };
      saveData(d2);
      go(placed(d2) ? '#/' : '#/kiem-tra');
    };
  }

  /* ---------- làm bài: dùng chung cho xếp trình độ, luyện và ôn ---------- */
  function beginQuiz(state) {
    const d = getData();
    if (d.inProgress) {
      alert('Bạn đang làm dở một bài. Mình làm tiếp bài đó trước nhé.');
      return go(d.inProgress.route);
    }
    d.inProgress = state;
    saveData(d);
    showQuestion();
  }

  function showQuestion() {
    const d = getData();
    const st = d.inProgress;
    if (!st) return go('#/');
    const qs = st.qids.map(questionById).filter(Boolean);
    if (st.idx >= qs.length) return finishQuiz(st, qs);

    const q = qs[st.idx];
    const picked = st.picks[st.idx];
    const answered = picked !== undefined;
    const ok = answered && picked === q.answer;
    const title = st.mode === 'placement' ? `Kiểm tra: ${SKILL_NAMES[st.skill]}`
      : st.mode === 'review' ? 'Ôn câu sai'
      : `Luyện: ${SKILL_NAMES[st.skill]}`;
    const pct = Math.round((st.idx / qs.length) * 100);

    render(`
      <section class="quiz">
        <div class="quiz-top">
          <button class="link" id="pause">← Dừng lại (sẽ lưu tiến độ)</button>
          <span class="muted">Câu ${st.idx + 1}/${qs.length}</span>
        </div>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <div class="card">
          <div class="tags"><span class="badge">${esc(title)}</span> <span class="badge">${esc(q.level)}</span></div>
          ${q.passage ? `<p class="passage">${esc(q.passage)}</p>` : ''}
          ${q.text ? `
            <div class="listen">
              <button class="btn ghost" id="play">▶ Nghe</button>
              <select id="rate" aria-label="Tốc độ">
                <option value="0.75">Chậm (0.75x)</option>
                <option value="1" selected>Bình thường</option>
              </select>
            </div>` : ''}
          <h2 class="question">${esc(q.q)}</h2>
          <div class="options">
            ${q.options.map((o, i) => {
              let c = '';
              if (answered) {
                if (i === q.answer) c = 'right';
                else if (i === picked) c = 'wrong';
              }
              return `<button class="opt ${c}" data-i="${i}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="feedback ${ok ? 'ok' : 'bad'}">
              <strong>${ok ? 'Chính xác!' : 'Chưa đúng.'}</strong>
              Đáp án đúng: <strong>${esc(q.options[q.answer])}</strong>.
              <p>${esc(q.explain)}</p>
              ${q.text ? `<p><em>Lời thoại:</em> ${esc(q.text)}</p>` : ''}
            </div>` : ''}
        </div>
        ${answered ? `<button class="btn primary block" id="next">${st.idx === qs.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo →'}</button>` : ''}
      </section>`);

    document.getElementById('pause').onclick = () => go('#/');
    document.querySelectorAll('.opt').forEach((b) => {
      b.onclick = () => answer(Number(b.dataset.i));
    });
    const play = document.getElementById('play');
    if (play) play.onclick = () => speak(q.text, Number(document.getElementById('rate').value));
    const next = document.getElementById('next');
    if (next) next.onclick = () => {
      const d2 = getData();
      d2.inProgress.idx++;
      saveData(d2);
      showQuestion();
    };
  }

  function answer(i) {
    const d = getData();
    const st = d.inProgress;
    const q = questionById(st.qids[st.idx]);
    st.picks[st.idx] = i;
    if (i === q.answer) d.wrong = d.wrong.filter((x) => x !== q.id);
    else if (!d.wrong.includes(q.id)) d.wrong.push(q.id);
    saveData(d);
    showQuestion();
  }

  function finishQuiz(st, qs) {
    const d = getData();
    const items = qs.map((q, i) => ({ id: q.id, level: q.level, correct: st.picks[i] === q.answer }));
    const score = items.filter((x) => x.correct).length;
    d.inProgress = null;
    d.history = [...d.history, { date: today(), mode: st.mode, skill: st.skill, score, total: qs.length }].slice(-50);
    if (st.mode === 'placement') {
      const level = L.estimateLevel(items);
      d.levels[st.skill] = level;
      d.placement[st.skill] = { level, score, total: qs.length, date: today() };
    }
    saveData(d);
    if (st.mode === 'placement') return viewPlacementStep(st.skill);
    render(`
      <div class="card">
        <h1>Xong rồi! 🎉</h1>
        <p class="stat">${score}/${qs.length} câu đúng</p>
        <p class="muted">Các câu sai đã được lưu vào mục “Ôn câu sai” để bạn ôn lại sau.</p>
        <div class="row">
          <a class="btn primary" href="#/">Về trang chính</a>
          <a class="btn ghost" href="#/tien-bo">Xem tiến bộ</a>
        </div>
      </div>`);
  }

  function viewPlacementStep(skill) {
    const d = getData();
    const p = d.placement[skill];
    const next = SKILL_ORDER.find((k) => !d.placement[k]);
    render(`
      <div class="card">
        <h2>Xong phần ${esc(SKILL_NAMES[skill])}: ${p.score}/${p.total} câu đúng</h2>
        <p>Trình độ tạm xác định: ${levelBadge(p.level)}</p>
        <p class="muted">${next
          ? 'Còn phần tiếp theo. Bạn có thể nghỉ ở đây, lần sau vào sẽ làm tiếp đúng chỗ.'
          : 'Bạn đã làm hết các phần kiểm tra.'}</p>
        <div class="row">
          <a class="btn primary" href="${next ? '#/kiem-tra' : '#/ket-qua'}">${next ? `Làm tiếp phần ${esc(SKILL_NAMES[next])}` : 'Xem kết quả'}</a>
          <a class="btn ghost" href="#/">Để sau</a>
        </div>
      </div>`);
  }

  function placementRoute() {
    const d = getData();
    if (d.inProgress && d.inProgress.mode === 'placement') return showQuestion();
    const next = SKILL_ORDER.find((k) => !d.placement[k]);
    if (!next) return go('#/ket-qua');
    beginQuiz({
      route: '#/kiem-tra', mode: 'placement', skill: next,
      qids: QUESTIONS.filter((q) => q.skill === next).map((q) => q.id),
      idx: 0, picks: [],
    });
  }

  function viewResults() {
    const d = getData();
    if (!d.goal) return go('#/dat-muc-tieu');
    if (!placed(d)) return go('#/kiem-tra');
    const est = L.toeicEstimate(d.levels);
    const plan = L.buildPlan(d.levels, d.goal.toeicTarget);
    render(`
      <div class="card hero">
        <p class="muted">Kết quả xếp trình độ</p>
        <h1>Ước tính TOEIC hiện tại: khoảng ${est.total}</h1>
        <p class="muted">Ước tính sơ bộ từ bài kiểm tra ngắn (khoảng ${est.range[0]}–${est.range[1]}). Không thay thế kỳ thi TOEIC thật.</p>
      </div>
      <div class="grid">
        ${SKILL_ORDER.map((k) => `
          <div class="card skill">
            <strong>${SKILL_ICON[k]} ${esc(SKILL_NAMES[k])}</strong>
            ${levelBadge(d.levels[k])}
            <span class="muted">${d.placement[k].score}/${d.placement[k].total} câu đúng</span>
          </div>`).join('')}
      </div>
      <div class="notice">Kỹ năng <strong>Nói</strong> và <strong>Viết</strong> chưa được kiểm tra ở bản này. Sẽ có ở các bản sau.</div>
      ${planHtml(plan, d.goal.toeicTarget)}
      <a class="btn primary block" href="#/">Vào trang chính →</a>`);
  }

  /* ---------- luyện riêng và ôn câu sai ---------- */
  function practiceIds(d, skill) {
    const lv = d.levels[skill] && d.levels[skill] !== 'Dưới A2' ? d.levels[skill] : 'A2';
    let pool = QUESTIONS.filter((q) => q.skill === skill && q.level === lv);
    if (pool.length === 0) pool = QUESTIONS.filter((q) => q.skill === skill);
    const wrong = pool.filter((q) => d.wrong.includes(q.id));
    const rest = pool.filter((q) => !d.wrong.includes(q.id));
    return [...wrong, ...rest].map((q) => q.id);
  }

  function practiceRoute(skill) {
    if (!SKILL_ORDER.includes(skill)) return go('#/');
    const d = getData();
    if (d.inProgress && d.inProgress.mode === 'practice' && d.inProgress.skill === skill) return showQuestion();
    beginQuiz({ route: `#/hoc/${skill}`, mode: 'practice', skill, qids: practiceIds(d, skill), idx: 0, picks: [] });
  }

  function reviewRoute() {
    const d = getData();
    if (d.inProgress && d.inProgress.mode === 'review') return showQuestion();
    const ids = d.wrong.filter(questionById);
    if (ids.length === 0) {
      return render(`
        <div class="card">
          <h2>Chưa có câu nào cần ôn</h2>
          <p class="muted">Khi làm sai câu nào, câu đó sẽ tự động vào đây để bạn ôn lại sau.</p>
          <a class="btn primary" href="#/">Về trang chính</a>
        </div>`);
    }
    beginQuiz({ route: '#/on-tap', mode: 'review', skill: 'all', qids: ids, idx: 0, picks: [] });
  }

  /* ---------- trang chính ---------- */
  function describeInProgress(st) {
    if (st.mode === 'placement') return `kiểm tra trình độ phần ${SKILL_NAMES[st.skill]}`;
    if (st.mode === 'review') return 'ôn câu sai';
    return `luyện ${SKILL_NAMES[st.skill]}`;
  }

  function viewHome() {
    const d = getData();
    const gap = d.lastActive ? daysBetween(d.lastActive, today()) : 0;
    d.lastActive = today();
    saveData(d);

    const isPlaced = placed(d);
    const plan = isPlaced ? L.buildPlan(d.levels, d.goal.toeicTarget) : [];
    const weakest = isPlaced ? plan[0].key : 'doc';

    let resume;
    if (d.inProgress) {
      resume = { href: d.inProgress.route, sub: `Bạn đang dở: ${describeInProgress(d.inProgress)}. Làm tiếp đúng chỗ cũ nhé.` };
    } else if (!isPlaced) {
      resume = { href: '#/kiem-tra', sub: 'Làm bài kiểm tra ngắn để biết trình độ của bạn.' };
    } else {
      resume = { href: `#/hoc/${weakest}`, sub: `Gợi ý: luyện ${SKILL_NAMES[weakest]}, mảng bạn cần nhất lúc này.` };
    }

    const back = gap >= 2
      ? '<p>Lâu rồi không gặp! Nghỉ vài ngày không sao cả. Mình học tiếp đúng chỗ cũ nhé.</p>'
      : '';

    render(`
      <section class="card hero">
        <p class="muted">Xin chào, ${esc(Store.displayName(user()))}</p>
        <h1>${d.inProgress ? 'Bạn đang học dở' : 'Hôm nay học gì?'}</h1>
        ${back}
        <a class="btn big" href="${resume.href}">▶ Học tiếp</a>
        <p class="sub">${esc(resume.sub)}</p>
        <p class="muted small">Mục tiêu: ${d.goal.toeicTarget} điểm TOEIC · ${esc(d.goal.purpose)} · <a href="#/dat-muc-tieu">Đổi</a></p>
      </section>

      <h2>Trình độ từng kỹ năng</h2>
      <div class="grid">
        ${SKILL_ORDER.map((k) => `
          <div class="card skill">
            <div class="row-between"><strong>${SKILL_ICON[k]} ${esc(SKILL_NAMES[k])}</strong> ${levelBadge(d.levels[k])}</div>
            <a class="btn ghost block" href="#/hoc/${k}">Luyện riêng</a>
          </div>`).join('')}
        <div class="card skill disabled"><div class="row-between"><strong>🗣️ Nói</strong><span class="badge">Sắp có</span></div></div>
        <div class="card skill disabled"><div class="row-between"><strong>📝 Viết</strong><span class="badge">Sắp có</span></div></div>
      </div>

      ${d.wrong.length ? `<div class="notice">Bạn có <strong>${d.wrong.length}</strong> câu đã làm sai. <a href="#/on-tap">Ôn lại ngay</a></div>` : ''}
      ${isPlaced
        ? planHtml(plan.slice(0, 3), d.goal.toeicTarget)
        : `<div class="card"><p>Bạn chưa làm bài kiểm tra trình độ. Làm xong sẽ có lộ trình riêng cho bạn.</p><a class="btn primary" href="#/kiem-tra">Làm bài kiểm tra</a></div>`}
    `);
  }

  /* ---------- tiến bộ ---------- */
  function viewProgress() {
    const d = getData();
    const est = placed(d) ? L.toeicEstimate(d.levels) : null;
    const hist = d.history.slice(-10).reverse();
    render(`
      <h1>Tiến bộ của bạn</h1>
      ${est ? `
        <div class="card">
          <p class="muted">Điểm TOEIC ước tính (Listening + Reading)</p>
          <p class="stat">~${est.total}</p>
          <p class="muted">Khoảng ${est.range[0]}–${est.range[1]}. Chỉ là ước tính sơ bộ.</p>
        </div>` : '<div class="card"><p>Làm bài kiểm tra trình độ để xem điểm ước tính.</p></div>'}
      <div class="card">
        <h2>Trình độ theo kỹ năng</h2>
        <table class="table">
          <tr><th>Kỹ năng</th><th>Trình độ</th><th>Lần kiểm tra gần nhất</th></tr>
          ${SKILL_ORDER.map((k) => `
            <tr>
              <td>${SKILL_ICON[k]} ${esc(SKILL_NAMES[k])}</td>
              <td>${levelBadge(d.levels[k])}</td>
              <td>${d.placement[k] ? `${d.placement[k].score}/${d.placement[k].total}` : '—'}</td>
            </tr>`).join('')}
        </table>
      </div>
      <div class="card">
        <h2>Lịch sử làm bài</h2>
        ${hist.length ? `<table class="table">
          <tr><th>Ngày</th><th>Bài</th><th>Kết quả</th></tr>
          ${hist.map((h) => `
            <tr>
              <td>${esc(h.date)}</td>
              <td>${h.mode === 'placement' ? 'Kiểm tra' : h.mode === 'review' ? 'Ôn câu sai' : 'Luyện'} ${h.skill !== 'all' ? esc(SKILL_NAMES[h.skill]) : ''}</td>
              <td>${h.score}/${h.total}</td>
            </tr>`).join('')}
        </table>` : '<p class="muted">Chưa có lần làm bài nào.</p>'}
      </div>
      <div class="card">
        <h2>Câu đã làm sai</h2>
        <p>Đang có <strong>${d.wrong.length}</strong> câu cần ôn.</p>
        ${d.wrong.length ? '<a class="btn ghost" href="#/on-tap">Ôn câu sai</a>' : ''}
      </div>
      <div class="card">
        <h2>Làm lại từ đầu</h2>
        <p class="muted">Xóa mục tiêu, kết quả kiểm tra và lịch sử của tài khoản này để test lại từ đầu.</p>
        <button class="btn ghost" id="reset" type="button">Xóa tiến độ</button>
      </div>`);
    document.getElementById('reset').onclick = () => {
      if (!confirm('Xóa toàn bộ mục tiêu, kết quả và lịch sử của tài khoản này?')) return;
      saveData({});
      go('#/');
    };
  }

  /* ---------- định tuyến ---------- */
  function route() {
    renderNav();
    if (!user()) return location.hash === '#/register' ? viewRegister() : viewLogin();
    const d = getData();
    if (!d.goal || location.hash === '#/dat-muc-tieu') return viewSetup();

    const [head, arg] = location.hash.replace(/^#\/?/, '').split('/');
    switch (head) {
      case 'kiem-tra': return placementRoute();
      case 'ket-qua': return viewResults();
      case 'hoc': return practiceRoute(arg);
      case 'on-tap': return reviewRoute();
      case 'tien-bo': return viewProgress();
      default: return viewHome();
    }
  }

  window.addEventListener('hashchange', route);
  // Bấm liên kết trỏ tới đúng trang đang mở thì trình duyệt không tự đổi hash, nên phải tự vẽ lại
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) {
      e.preventDefault();
      route();
    }
  });
  route();
})();
