"use client";
import { useEffect, useRef, useState } from "react";
import type { Merit } from "@/lib/giay-khen.ts";
import { layerOf, wearing } from "./goc/do-mac.ts";
import { Icon } from "./ui.tsx";

const W = 1600, H = 1130;
const PAPER = {
  kem: { name: "Giấy kem", paper: "#fff6e2", frame: "#c98d56", dark: "#8d5732", ink: "#3a2618", soft: "#6b4d38", title: "#a04a12" },
  bang: { name: "Bảng xanh", paper: "#17483a", frame: "#c98d56", dark: "#8d5732", ink: "#ffffff", soft: "#cfe5dc", title: "#f5cf4d" },
  hong: { name: "Hồng đào", paper: "#fbe0d6", frame: "#d9826a", dark: "#a4533f", ink: "#47201a", soft: "#7a4238", title: "#a63a2a" },
} as const;
type Paper = keyof typeof PAPER;

const picture = (src: string) => new Promise<HTMLImageElement>((done, failed) => { const i = new Image(); i.onload = () => done(i); i.onerror = failed; i.src = src; });

/** Xuống dòng theo bề rộng, không cắt giữa chữ. */
function wrap(pen: CanvasRenderingContext2D, text: string, width: number) {
  const lines = [""];
  for (const word of text.split(" ")) { const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word; if (pen.measureText(next).width > width && lines.at(-1)) lines.push(word); else lines[lines.length - 1] = next; }
  return lines;
}

async function draw(canvas: HTMLCanvasElement, o: { name: string; text: string; today: string; paper: Paper; layers: string[] }, alive: () => boolean) {
  const c = PAPER[o.paper], sample = `Giấy khen ${o.name} ${o.text}`;
  const [...pics] = await Promise.all([...o.layers.map((l) => picture(`/tranh/${l}.webp`)), ...["800 150px 'Baloo 2'", "700 60px 'Baloo 2'", "400 40px 'Be Vietnam Pro'", "600 40px 'Be Vietnam Pro'"].map((f) => document.fonts.load(f, sample))]);
  if (!alive()) return;
  const pen = canvas.getContext("2d")!;
  const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => { pen.fillStyle = fill; pen.beginPath(); pen.roundRect(x, y, w, h, r); pen.fill(); };
  pen.clearRect(0, 0, W, H);
  box(0, 0, W, H, 0, c.dark); box(14, 10, W - 28, H - 34, 40, c.frame); box(48, 44, W - 96, H - 102, 26, c.paper);
  pen.strokeStyle = c.title; pen.lineWidth = 3; pen.globalAlpha = 0.55; pen.beginPath(); pen.roundRect(78, 74, W - 156, H - 162, 16); pen.stroke(); pen.globalAlpha = 1;

  pen.textBaseline = "alphabetic"; pen.textAlign = "left";
  const x = 150, room = 880;
  pen.fillStyle = c.soft; pen.font = "600 34px 'Be Vietnam Pro'"; pen.fillText("CapyUp, góc học tiếng Anh", x, 190);
  pen.fillStyle = c.title; pen.font = "800 150px 'Baloo 2'"; pen.fillText("Giấy khen", x - 6, 340);
  pen.fillStyle = c.soft; pen.font = "400 38px 'Be Vietnam Pro'"; pen.fillText("Khen", x, 432);
  let size = 92;
  do { pen.font = `800 ${size}px 'Baloo 2'`; size -= 4; } while (pen.measureText(o.name).width > room && size > 40);
  pen.fillStyle = c.ink; pen.fillText(o.name, x, 534);
  pen.font = "600 46px 'Be Vietnam Pro'";
  const lines = wrap(pen, o.text, room);
  lines.slice(0, 5).forEach((l, i) => pen.fillText(l, x, 628 + i * 68));
  pen.fillStyle = c.soft; pen.font = "400 32px 'Be Vietnam Pro'"; pen.fillText(`Ngày ${o.today}`, x, H - 190);
  pen.font = "400 26px 'Be Vietnam Pro'"; pen.fillText("Số liệu lấy từ bài làm trên CapyUp. Đây không phải chứng chỉ ngoại ngữ.", x, H - 140);

  const images = pics.slice(0, o.layers.length) as HTMLImageElement[];
  const w = 470, h = (w * images[0].height) / images[0].width;
  images.forEach((i) => pen.drawImage(i, W - w - 104, H - h - 92, w, h));
  pen.save(); pen.translate(W - 340, 250); pen.rotate(-0.16);
  pen.fillStyle = "#c33a2b"; pen.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 98 : 112, a = (i / 48) * Math.PI * 2; pen.lineTo(Math.cos(a) * r, Math.sin(a) * r); } pen.closePath(); pen.fill();
  pen.strokeStyle = "#ffe9b0"; pen.lineWidth = 4; pen.beginPath(); pen.arc(0, 0, 82, 0, Math.PI * 2); pen.stroke();
  pen.fillStyle = "#fff6e2"; pen.textAlign = "center"; pen.font = "800 58px 'Baloo 2'"; pen.fillText("Giỏi", 0, 10); pen.font = "700 30px 'Baloo 2'"; pen.fillText("lắm!", 0, 46);
  pen.restore();
}

export function Certificate({ name: first, merits, today }: { name: string; merits: Merit[]; today: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState(first);
  const [paper, setPaper] = useState<Paper>("kem");
  const [chosen, setChosen] = useState<string[]>(() => merits.slice(0, 3).map((m) => m.id));
  const [problem, setProblem] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const worn = [wearing.co.use(), wearing.kinh.use(), wearing.mu.use()].filter((w) => w !== "khong").join(",");
  const list = merits.filter((m) => chosen.includes(m.id)).map((m) => m.text);
  const text = list.length > 1 ? `đã ${list.slice(0, -1).join(", ")} và ${list.at(-1)}.` : `đã ${list[0] ?? "chăm chỉ học tiếng Anh"}.`;

  useEffect(() => {
    let on = true;
    draw(canvas.current!, { name: name.trim() || first, text, today, paper, layers: ["d-goc", ...worn.split(",").filter(Boolean).map(layerOf)] }, () => on).then(() => setProblem(false), () => { if (on) setProblem(true); });
    return () => { on = false; };
  }, [name, first, text, today, paper, worn]);
  useEffect(() => setCanShare(!!navigator.canShare?.({ files: [new File([""], "a.png", { type: "image/png" })] })), []);

  const file = () => new Promise<File>((done, failed) => canvas.current!.toBlob((b) => (b ? done(new File([b], "giay-khen-capyup.png", { type: "image/png" })) : failed()), "image/png"));
  async function save() {
    const url = URL.createObjectURL(await file());
    Object.assign(document.createElement("a"), { href: url, download: "giay-khen-capyup.png" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  return (
    <div className="mt-10 grid items-start gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
      <div>
        <canvas ref={canvas} width={W} height={H} role="img" aria-label={`Giấy khen ${name}, ${text}`} className="w-full rounded-[18px] shadow-[0_18px_34px_var(--color-bong)]" />
        {problem && <p role="alert" className="mt-3 font-semibold text-sai">Chưa vẽ được giấy khen. Bạn kiểm tra mạng rồi mở lại trang.</p>}
      </div>
      <div className="giay to-giay space-y-6">
        <label className="block"><span className="mb-1 block font-semibold">Tên trên giấy khen</span><input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
        <div role="group" aria-labelledby="ghi-gi"><p id="ghi-gi" className="mb-2 font-semibold">Ghi điều gì</p>
          <div className="flex flex-wrap gap-2">{merits.map((m) => <button key={m.id} type="button" className="chip text-left" aria-pressed={chosen.includes(m.id)} onClick={() => setChosen((c) => (c.includes(m.id) ? c.filter((x) => x !== m.id) : [...c, m.id]))}>{m.text[0].toUpperCase() + m.text.slice(1)}</button>)}</div></div>
        <div role="group" aria-labelledby="mau-giay"><p id="mau-giay" className="mb-2 font-semibold">Mẫu giấy</p>
          <div className="flex flex-wrap gap-2">{(Object.keys(PAPER) as Paper[]).map((p) => <button key={p} type="button" className="chip" aria-pressed={paper === p} onClick={() => setPaper(p)}><span className="size-5 rounded-full shadow-[inset_0_0_0_2px_rgb(0_0_0/0.18)]" style={{ background: PAPER[p].paper }} aria-hidden />{PAPER[p].name}</button>)}</div></div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="nut nut-chinh" disabled={problem} onClick={() => void save()}><Icon name="down" />Tải ảnh về</button>
          {canShare && <button type="button" className="nut nut-vien" onClick={() => void file().then((f) => navigator.share({ files: [f], title: "Giấy khen CapyUp" })).catch(() => {})}>Gửi cho bạn bè</button>}
        </div>
      </div>
    </div>
  );
}
