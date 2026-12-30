import type { SoundScore } from "./pronounce.ts";

/** Ký hiệu và mẹo đọc cho từng âm, để màn hình không bao giờ hiện mã nội bộ như "TH" hay "AX". */
const NAMES: Record<string, [ipa: string, tip: string]> = {
  B: ["b", "Mím môi rồi bật ra, cổ họng rung."], CH: ["tʃ", "Tròn môi rồi bật mạnh, như “ch” nhưng có nhiều hơi hơn."],
  D: ["d", "Đầu lưỡi chạm lợi trên rồi bật ra, cổ họng rung."], DH: ["ð", "Đặt đầu lưỡi giữa hai răng, thổi nhẹ và cho cổ họng rung."],
  F: ["f", "Răng trên chạm môi dưới, thổi hơi, cổ họng không rung."], G: ["ɡ", "Cuống lưỡi chạm vòm miệng rồi bật ra, cổ họng rung."],
  HH: ["h", "Thở ra một hơi nhẹ."], JH: ["dʒ", "Như /tʃ/ nhưng cổ họng rung."], K: ["k", "Cuống lưỡi chạm vòm miệng rồi bật hơi. Ở cuối từ vẫn cần một tiếng bật nhẹ."],
  L: ["l", "Đầu lưỡi chạm lợi trên và giữ ở đó. Ở cuối từ đừng đổi thành “n” hay bỏ mất."], M: ["m", "Khép hai môi, cho hơi ra đằng mũi."],
  N: ["n", "Đầu lưỡi chạm lợi trên, cho hơi ra đằng mũi."], NG: ["ŋ", "Như “ng” trong tiếng Việt."], P: ["p", "Mím môi rồi bật hơi, cổ họng không rung. Ở cuối từ vẫn phải khép môi."],
  R: ["r", "Cong đầu lưỡi lên nhưng không chạm vào đâu, môi hơi tròn."], S: ["s", "Để hơi xì qua kẽ răng. Ở cuối từ cứ kéo dài thêm một chút."],
  SH: ["ʃ", "Tròn môi, xì hơi như bảo ai im lặng."], T: ["t", "Đầu lưỡi chạm lợi trên rồi bật hơi. Ở cuối từ chỉ cần chặn hơi lại, đừng bỏ hẳn."],
  TH: ["θ", "Đặt đầu lưỡi giữa hai răng rồi thổi hơi, khác “th” tiếng Việt."], V: ["v", "Răng trên chạm môi dưới, cổ họng rung."], W: ["w", "Chu môi tròn rồi mở nhanh ra."],
  Y: ["j", "Như chữ “d” giọng miền Nam trong “da”."], Z: ["z", "Như /s/ nhưng cổ họng rung."], ZH: ["ʒ", "Như /ʃ/ nhưng cổ họng rung."],
  AA: ["ɑː", "Mở rộng miệng, đọc “a” dài và sâu."], AE: ["æ", "Mở miệng ngang, nằm giữa “a” và “e”."], AH: ["ʌ", "Như “ă” ngắn, miệng mở vừa."], AO: ["ɔː", "Tròn môi, đọc “o” dài."],
  AW: ["aʊ", "Đọc “a” rồi trượt sang “u”."], AY: ["aɪ", "Đọc “a” rồi trượt sang “i”."], EH: ["e", "Như “e” trong “em”, miệng mở vừa."], ER: ["ɜːr", "Đọc “ơ” và cong lưỡi lại."],
  EY: ["eɪ", "Đọc “ê” rồi trượt sang “i”."], IH: ["ɪ", "“i” ngắn và lỏng, môi không kéo căng."], IY: ["iː", "“i” dài, kéo căng khóe miệng."], OW: ["oʊ", "Đọc “ô” rồi trượt sang “u”."],
  OY: ["ɔɪ", "Đọc “o” rồi trượt sang “i”."], UH: ["ʊ", "“u” ngắn và lỏng."], UW: ["uː", "“u” dài, chu môi."], AX: ["ə", "“ơ” rất ngắn và nhẹ."], IX: ["i", "“i” nhẹ, không nhấn."],
};

export const soundIpa = (sound: string) => sound.split(" ").map((s) => NAMES[s][0]).join("");
export const soundTip = (sound: string) => sound.split(" ").map((s) => NAMES[s][1]).join(" ");

/** Nói cho người học biết âm này bị làm sao. Máy chỉ ước tính nên dùng lời dè dặt. */
export function soundProblem({ sound, heard }: SoundScore, atEnd: boolean): string {
  const name = `Âm ${atEnd ? "cuối " : ""}/${soundIpa(sound)}/`;
  if (heard === "") return `${name} máy không nghe thấy.`;
  return heard ? `${name} máy nghe giống /${soundIpa(heard)}/ hơn.` : `${name} chưa rõ.`;
}
