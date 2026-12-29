/*
 * Tài khoản và dữ liệu học, lưu trong localStorage của trình duyệt.
 * Lưu ý: dữ liệu chỉ có trên thiết bị/trình duyệt này. Đây là bản chạy cục bộ;
 * đồng bộ nhiều thiết bị cần máy chủ (sẽ làm ở phần sau).
 */
const Store = (() => {
  const USERS_KEY = 'hta.users';
  const SESSION_KEY = 'hta.session';

  const defaultData = () => ({
    goal: null,        // { purpose, toeicTarget, setAt }
    placement: {},     // { doc: { level, score, total, date }, ... }
    levels: {},        // { doc: 'B1', nghe: 'A2', ngu_phap: 'A2' }
    inProgress: null,  // bài đang làm dở, để học tiếp đúng chỗ
    wrong: [],         // id các câu đã làm sai, để ôn lại
    history: [],       // lịch sử các lần làm bài
    lastActive: null,  // ngày học gần nhất (YYYY-MM-DD)
  });

  const read = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  const canSha = () => !!(window.crypto && window.crypto.subtle);

  function fnv(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16);
  }

  async function digest(algo, text) {
    if (algo === 'sha256') {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    return fnv(text);
  }

  const newSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
  const normalize = (u) => String(u || '').trim().toLowerCase();

  async function register({ username, name, password }) {
    const u = normalize(username);
    if (!/^[a-z0-9_]{3,20}$/.test(u)) {
      return 'Tên đăng nhập dài 3–20 ký tự, chỉ gồm chữ không dấu, số hoặc dấu gạch dưới.';
    }
    if (!name || !name.trim()) return 'Vui lòng nhập tên hiển thị.';
    if (!password || password.length < 6) return 'Mật khẩu cần ít nhất 6 ký tự.';
    const users = read(USERS_KEY, {});
    if (users[u]) return 'Tên đăng nhập này đã có người dùng.';
    const salt = newSalt();
    const algo = canSha() ? 'sha256' : 'fnv';
    users[u] = {
      name: name.trim(),
      salt,
      algo,
      hash: await digest(algo, salt + ':' + password),
      createdAt: new Date().toISOString(),
    };
    write(USERS_KEY, users);
    write(SESSION_KEY, u);
    return null;
  }

  async function login(username, password) {
    const u = normalize(username);
    const rec = read(USERS_KEY, {})[u];
    const wrong = 'Sai tên đăng nhập hoặc mật khẩu.';
    if (!rec) return wrong;
    if (rec.algo === 'sha256' && !canSha()) {
      return 'Hãy mở trang bằng localhost hoặc https để đăng nhập tài khoản này.';
    }
    const h = await digest(rec.algo, rec.salt + ':' + password);
    if (h !== rec.hash) return wrong;
    write(SESSION_KEY, u);
    return null;
  }

  const logout = () => localStorage.removeItem(SESSION_KEY);

  function currentUser() {
    const u = read(SESSION_KEY, null);
    return u && read(USERS_KEY, {})[u] ? u : null;
  }

  const displayName = (u) => {
    const rec = read(USERS_KEY, {})[u];
    return rec ? rec.name : '';
  };

  const getData = (u) => Object.assign(defaultData(), read('hta.data.' + u, {}));
  const setData = (u, d) => write('hta.data.' + u, d);

  // Tài khoản demo: có sẵn mục tiêu và kết quả kiểm tra để test ngay, không cần làm bài
  const DEMO_USER = 'demo';
  const DEMO_PASS = 'demo123';

  function demoData() {
    const day = new Date().toISOString().slice(0, 10);
    const placed = (level, score) => ({ level, score, total: 9, date: day });
    return {
      goal: { purpose: 'Đi làm, xin việc', toeicTarget: 650, setAt: day },
      placement: {
        doc: placed('B1', 6),
        nghe: placed('A2', 5),
        ngu_phap: placed('A2', 4),
      },
      levels: { doc: 'B1', nghe: 'A2', ngu_phap: 'A2' },
      inProgress: null,
      wrong: ['r-a2-2', 'n-a2-1', 'g-a2-1'],
      history: [
        { date: day, mode: 'placement', skill: 'doc', score: 6, total: 9 },
        { date: day, mode: 'placement', skill: 'nghe', score: 5, total: 9 },
        { date: day, mode: 'placement', skill: 'ngu_phap', score: 4, total: 9 },
      ],
      lastActive: day,
    };
  }

  async function ensureDemo() {
    if (!read(USERS_KEY, {})[DEMO_USER]) {
      await register({ username: DEMO_USER, name: 'Học viên demo', password: DEMO_PASS });
    }
    write(SESSION_KEY, DEMO_USER);
    if (!getData(DEMO_USER).goal) setData(DEMO_USER, demoData());
    return DEMO_USER;
  }

  return { register, login, logout, currentUser, displayName, getData, setData, ensureDemo };
})();
