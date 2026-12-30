import { existsSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { practiceSets } from "@content/nghe-noi/index.ts";
import { LEVELS, TOPICS } from "@content/types.ts";
import { audioId } from "@/lib/audio-id.ts";
import { diffWords, type DiffPart } from "@/lib/compare.ts";
import { checkDictation, dictationLines, findSet, getPlace, restart, saveLine, shadowLines } from "@/lib/practice.ts";
import { judge, readLogits, SOUNDS, type WordSounds } from "@/lib/pronounce.ts";
import { soundIpa, soundProblem, soundTip } from "@/lib/sound-names.ts";
import { soundsOf } from "@/lib/sounds.ts";
import { newUser, useTempDb } from "./may-thu.ts";

beforeAll(useTempDb);

const show = (parts: DiffPart[]) => parts.map((p) => (p.kind === "ok" ? p.text : p.kind === "wrong" ? `[${p.said}>${p.text}]` : p.kind === "missing" ? `(${p.text})` : `{${p.said}}`)).join(" ");

describe("bộ câu nghe nói", () => {
  it("mỗi trình độ có đủ sáu chủ đề, mã không trùng, câu nào cũng có tiếng ghi sẵn", () => {
    expect(new Set(practiceSets.map((s) => s.id)).size).toBe(practiceSets.length);
    for (const level of LEVELS) expect(practiceSets.filter((s) => s.level === level).map((s) => s.topic).sort(), level).toEqual([...TOPICS].sort());
    const seen = new Set<string>();
    for (const s of practiceSets) for (const [en, vi, note] of s.lines) {
      expect(en && vi && note, en).toBeTruthy();
      expect(seen.has(en), en).toBe(false);
      seen.add(en);
      expect(existsSync(`public/audio/${audioId([[s.voice, en]])}.mp3`), en).toBe(true);
    }
  });

  it("từ nào cũng có âm để chấm, và âm nào cũng có ký hiệu với mẹo đọc", () => {
    for (const s of practiceSets) for (const [en] of s.lines) for (const w of soundsOf(en)) for (const way of w.ways) for (const sound of way) expect(SOUNDS[sound], `${en}: ${sound}`).toBeDefined();
    for (const sound of Object.keys(SOUNDS)) {
      expect(soundIpa(sound), sound).toBeTruthy();
      expect(soundTip(sound), sound).toBeTruthy();
    }
    expect(soundProblem({ sound: "S", p: 0, heard: "" }, true)).toBe("Âm cuối /s/ máy không nghe thấy.");
    expect(soundProblem({ sound: "TH", p: 0, heard: "T" }, false)).toBe("Âm /θ/ máy nghe giống /t/ hơn.");
  });
});

describe("so câu chép", () => {
  it("chỉ đúng chỗ sai, thiếu, thừa", () => {
    expect(show(diffWords("The meeting has been moved to three o'clock on Thursday.", "the meetings been move to 3 o'clock Thursday").parts))
      .toBe("The [meetings>meeting] (has) been [move>moved] to three o'clock (on) Thursday.");
    expect(show(diffWords("Can I pay by card?", "can i pay by the card please").parts)).toBe("Can I pay by {the} card? {please}");
  });
  it("viết gọn, viết hoa, dấu câu và số không bị tính sai", () => {
    for (const [right, given] of [["I'll take it.", "i will take it"], ["It's thirty dollars.", "It is 30 dollars"], ["We can't go.", "we cannot go"]])
      expect(diffWords(right, given).score, given).toBe(1);
    expect(show(diffWords("I'll take it.", "I take it").parts)).toBe("[I>I'll] take it.");
  });
  it("để trống hoặc viết lạc hẳn thì không có điểm", () => {
    expect(diffWords("Is this seat taken?", "").score).toBe(0);
    expect(diffWords("Is this seat taken?", "banana apple").score).toBe(0);
    expect(diffWords("Is this seat taken?", "...").score).toBe(0);
  });
});

/** Giả một đoạn tiếng mà mô hình nghe ra đúng dãy âm đã cho: mỗi âm ba khung, xen một khung lặng. */
function hear(sounds: string[]) {
  const vocab = ["<pad>", ...new Set(Object.values(SOUNDS).flat())];
  const frames = sounds.flatMap((s) => { const at = vocab.indexOf(SOUNDS[s][0]); return [at, at, at, 0]; });
  const logits = new Float32Array(frames.length * vocab.length);
  frames.forEach((at, t) => { logits[t * vocab.length + at] = 12; });
  return readLogits(logits, vocab);
}
const words = (...list: [string, string][]): WordSounds[] => list.map(([text, s]) => ({ text, ways: [s.split(" ")] }));

describe("chấm phát âm", () => {
  const likes = words(["She", "SH IY"], ["likes", "L AY K S"], ["music", "M Y UW Z AX K"]);
  it("đọc đúng thì rõ hết và điểm cao", () => {
    const r = judge(hear("SH IY L AY K S M Y UW Z AX K".split(" ")), likes);
    expect(r).toMatchObject({ matched: true, score: 100 });
    expect(r.words.every((w) => w.clear)).toBe(true);
  });
  it("bỏ âm cuối thì chỉ đúng từ và đúng âm đó", () => {
    const r = judge(hear("SH IY L AY K M Y UW Z AX K".split(" ")), likes);
    expect(r.words.map((w) => w.clear)).toEqual([true, false, true]);
    expect(r.words[1].sounds.at(-1)).toMatchObject({ sound: "S", heard: "" });
    expect(r.score).toBeLessThan(100);
  });
  it("đọc thành âm khác thì nói nghe ra âm gì", () => {
    const r = judge(hear("T IH NG K".split(" ")), words(["think", "TH IH NG K"]));
    expect(r.words[0]).toMatchObject({ clear: false, sounds: [{ sound: "TH", heard: "T" }, {}, {}, {}] });
  });
  it("đọc câu khác thì không chấm điểm", () => {
    expect(judge(hear("W EH R IH Z DH AX B AE NG K".split(" ")), likes)).toMatchObject({ matched: false, score: 0 });
  });
  it("từ có nhiều cách đọc đúng thì cách nào cũng được", () => {
    for (const way of ["T AX", "T UW"]) expect(judge(hear(`G OW ${way} W ER K`.split(" ")), [{ text: "go", ways: [["G", "OW"]] }, { text: "to", ways: [["T", "UW"], ["T", "AX"]] }, { text: "work", ways: [["W", "ER", "K"]] }]).score, way).toBe(100);
  });
  it("hai âm giống nhau liền nhau và cặp âm ghi gộp vẫn chấm được", () => {
    expect(judge(hear("K AX M M AO R".split(" ")), words(["come", "K AX M"], ["more", "M AO R"])).score).toBe(100);
    for (const heard of ["K AA R", "K AA|R"]) expect(judge(hear(heard.split(" ").map((s) => s.replace("|", " "))), words(["car", "K AA R"])).score, heard).toBe(100);
  });
});

describe("lưu chỗ đang luyện", () => {
  const set = findSet("a2-doi-song")!;
  it("đề chép không lộ chữ nào của câu", () => {
    const sent = JSON.stringify(dictationLines(set));
    for (const [en, vi, note] of set.lines) for (const text of [en, vi, note]) expect(sent).not.toContain(text);
    expect(shadowLines(set)[0].en).toBe(set.lines[0][0]);
  });
  it("thoát ra vào lại đúng câu đang dở, làm lại câu cũ không bị kéo lùi, hai cách luyện ghi riêng", async () => {
    const user = await newUser();
    await checkDictation(user, set, 0, set.lines[0][0]);
    const second = await checkDictation(user, set, 1, "First I make cup of tea");
    expect(second).toMatchObject({ right: 6, total: 7, vi: set.lines[1][1] });
    await checkDictation(user, set, 0, "I wake");
    const place = await getPlace(user, set.id, "chep");
    expect(place.position).toBe(2);
    expect(place.lines[0]!.score).toBeLessThan(1);
    expect((await getPlace(user, set.id, "noi")).position).toBe(0);
    await saveLine(user, set, "noi", 0, { score: null });
    expect((await getPlace(user, set.id, "noi")).lines[0]).toEqual({ score: null });
    await restart(user, set.id, "chep");
    expect(await getPlace(user, set.id, "chep")).toEqual({ position: 0, lines: [] });
  });
});
