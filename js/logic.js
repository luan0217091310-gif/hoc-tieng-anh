/*
 * Logic thuần (không đụng DOM): xếp trình độ, lộ trình, ước tính TOEIC.
 * Chạy được cả trên trình duyệt (window.Logic) lẫn Node (để kiểm thử).
 */
(function (root) {
  const LEVELS = ['Dưới A2', 'A2', 'B1', 'B2'];
  const SKILL_NAMES = {
    doc: 'Đọc',
    nghe: 'Nghe',
    ngu_phap: 'Từ vựng & ngữ pháp',
  };
  // Điểm ước tính cho mỗi phần TOEIC (Listening hoặc Reading, tối đa 495)
  const SECTION_SCORE = [120, 250, 360, 440];

  function rank(level) {
    const i = LEVELS.indexOf(level);
    return i < 0 ? 0 : i;
  }

  // items: [{ level: 'A2'|'B1'|'B2', correct: boolean }]
  // Đạt một cấp khi trả lời đúng ít nhất 2/3 câu của cấp đó.
  function estimateLevel(items) {
    let result = 'Dưới A2';
    for (const lv of ['A2', 'B1', 'B2']) {
      const group = items.filter((x) => x.level === lv);
      if (group.length === 0) break;
      const ok = group.filter((x) => x.correct).length;
      if (ok / group.length >= 2 / 3) result = lv;
      else break;
    }
    return result;
  }

  // Mức CEFR cần đạt để đủ điểm TOEIC mục tiêu (ước lượng thô)
  function targetLevel(toeic) {
    if (toeic <= 450) return 'A2';
    if (toeic <= 650) return 'B1';
    return 'B2';
  }

  // levels: { doc: 'B1', nghe: 'A2', ngu_phap: 'A2' }
  function buildPlan(levels, toeicTarget) {
    const need = targetLevel(toeicTarget);
    return Object.keys(SKILL_NAMES)
      .map((key) => {
        const level = levels[key] || 'Dưới A2';
        const gap = rank(need) - rank(level);
        const priority =
          gap >= 2 ? { label: 'Ưu tiên cao', cls: 'high' }
          : gap === 1 ? { label: 'Ưu tiên vừa', cls: 'mid' }
          : { label: 'Duy trì', cls: 'keep' };
        const reason =
          gap > 0
            ? `Bạn đang ở ${level}, còn thấp hơn mức ${need} mà mục tiêu ${toeicTarget} điểm TOEIC cần. Luyện mảng này sẽ kéo điểm lên nhanh nhất.`
            : `Bạn đã đạt mức ${need} ở mảng này. Ôn nhẹ để giữ phong độ.`;
        return { key, name: SKILL_NAMES[key], level, gap, priority, reason };
      })
      .sort((a, b) => b.gap - a.gap || rank(a.level) - rank(b.level));
  }

  // Ước tính điểm TOEIC L&R. Reading lấy trung bình Đọc và Ngữ pháp.
  function toeicEstimate(levels) {
    const listening = SECTION_SCORE[rank(levels.nghe)];
    const reading = SECTION_SCORE[Math.round((rank(levels.doc) + rank(levels.ngu_phap)) / 2)];
    const total = listening + reading;
    return { listening, reading, total, range: [Math.max(10, total - 40), total + 40] };
  }

  const api = { LEVELS, SKILL_NAMES, rank, estimateLevel, targetLevel, buildPlan, toeicEstimate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Logic = api;
})(typeof window !== 'undefined' ? window : globalThis);
