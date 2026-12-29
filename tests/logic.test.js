const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../js/logic.js');
const { QUESTIONS } = require('../js/content.js');

test('estimateLevel: cần đúng ít nhất 2/3 câu của mỗi cấp', () => {
  const pass = (level, ok, total) =>
    Array.from({ length: total }, (_, i) => ({ level, correct: i < ok }));
  assert.equal(L.estimateLevel([...pass('A2', 3, 3), ...pass('B1', 2, 3), ...pass('B2', 0, 3)]), 'B1');
  assert.equal(L.estimateLevel([...pass('A2', 2, 3), ...pass('B1', 1, 3), ...pass('B2', 3, 3)]), 'A2');
  assert.equal(L.estimateLevel([...pass('A2', 1, 3), ...pass('B1', 3, 3), ...pass('B2', 3, 3)]), 'Dưới A2');
  assert.equal(L.estimateLevel([...pass('A2', 3, 3), ...pass('B1', 3, 3), ...pass('B2', 3, 3)]), 'B2');
});

test('targetLevel: đổi điểm TOEIC mục tiêu sang mức CEFR', () => {
  assert.equal(L.targetLevel(450), 'A2');
  assert.equal(L.targetLevel(550), 'B1');
  assert.equal(L.targetLevel(650), 'B1');
  assert.equal(L.targetLevel(750), 'B2');
  assert.equal(L.targetLevel(850), 'B2');
});

test('buildPlan: kỹ năng yếu nhất được xếp đầu và có lý do', () => {
  const plan = L.buildPlan({ doc: 'B1', nghe: 'A2', ngu_phap: 'A2' }, 750);
  assert.equal(plan[0].gap >= plan[1].gap, true);
  assert.equal(plan[0].key === 'nghe' || plan[0].key === 'ngu_phap', true);
  assert.equal(plan[0].priority.cls, 'high');
  assert.ok(plan[0].reason.length > 0);
  const doc = plan.find((r) => r.key === 'doc');
  assert.equal(doc.priority.cls, 'mid');
});

test('buildPlan: đã đạt mục tiêu thì chỉ duy trì', () => {
  const plan = L.buildPlan({ doc: 'B2', nghe: 'B2', ngu_phap: 'B2' }, 450);
  plan.forEach((r) => assert.equal(r.priority.cls, 'keep'));
});

test('toeicEstimate: điểm tăng theo trình độ và có khoảng ±40', () => {
  const low = L.toeicEstimate({ doc: 'A2', nghe: 'A2', ngu_phap: 'A2' });
  const high = L.toeicEstimate({ doc: 'B2', nghe: 'B2', ngu_phap: 'B2' });
  assert.ok(high.total > low.total);
  assert.equal(high.range[0], high.total - 40);
  assert.equal(high.range[1], high.total + 40);
});

test('ngân hàng câu hỏi: id duy nhất, đủ 4 đáp án, đáp án hợp lệ, có giải thích', () => {
  const ids = new Set(QUESTIONS.map((q) => q.id));
  assert.equal(ids.size, QUESTIONS.length);
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 4, q.id);
    assert.ok(q.answer >= 0 && q.answer < 4, q.id);
    assert.ok(q.explain && q.explain.length > 10, q.id);
    assert.ok(['A2', 'B1', 'B2'].includes(q.level), q.id);
    assert.ok(['doc', 'nghe', 'ngu_phap'].includes(q.skill), q.id);
    if (q.skill === 'nghe') assert.ok(q.text, q.id);
    if (q.skill === 'doc') assert.ok(q.passage, q.id);
  }
});

test('ngân hàng câu hỏi: mỗi kỹ năng có đủ 3 câu cho mỗi cấp để xếp trình độ', () => {
  for (const skill of ['doc', 'nghe', 'ngu_phap']) {
    for (const level of ['A2', 'B1', 'B2']) {
      const n = QUESTIONS.filter((q) => q.skill === skill && q.level === level).length;
      assert.equal(n, 3, `${skill} ${level}`);
    }
  }
});
