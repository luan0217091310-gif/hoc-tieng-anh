"use client";
import { useEffect, useState } from "react";
import { FLUENCY } from "@/lib/labels.ts";
import { QUICK_COUNT, QUICK_LEVELS, QUICK_TIMES, readRound, type Round } from "@/lib/fluency.ts";
import Link from "../di.tsx";
import { Paper } from "../tranh.tsx";

export function Times({ limit, change }: { limit: number; change: (limit: number) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">Thời gian trả lời mỗi câu</legend>
      <div className="flex flex-wrap gap-2">{QUICK_TIMES.map((t) =>
        <button key={t} className="chip" aria-pressed={limit === t} onClick={() => change(t)}>{t ? `${t} giây` : "Không giới hạn"}</button>)}</div>
    </fieldset>
  );
}

export function ChooseRound({ owner, topics }: { owner: string; topics: { id: string; name: string }[] }) {
  const [repeat, setRepeat] = useState(false);
  const [level, setLevel] = useState<string>("A2");
  const [topic, setTopic] = useState(topics[0].id);
  const [limit, setLimit] = useState(8);
  const [saved, setSaved] = useState<Record<string, Round | null>>({});
  useEffect(() => {
    const ids = [...QUICK_LEVELS, ...topics.map((t) => t.id)];
    const rounds = Object.fromEntries(ids.map((id) => [id, readRound(owner, id)]));
    setSaved(rounds);
    const open = ids.filter((id) => rounds[id] && rounds[id].at < rounds[id].order.length)
      .sort((a, b) => (rounds[b]?.updated ?? 0) - (rounds[a]?.updated ?? 0));
    const q = open.find((id) => QUICK_LEVELS.some((l) => l === id));
    const t = open.find((id) => topics.some((a) => a.id === id));
    if (q) { setLevel(q); setLimit(rounds[q]!.limit); }
    if (t) { setTopic(t); setRepeat(open[0] === t); }
  }, [owner, topics]);

  const id = repeat ? topic : level;
  const place = (key: string) => {
    const r = saved[key];
    if (!r) return "";
    return r.at === r.order.length ? "Đã xong" : `${r.order.length === QUICK_COUNT ? "Câu" : "Lần"} ${r.at + 1}/${r.order.length}`;
  };
  return (
    <div className="mt-2 space-y-8 sm:mt-4">
      <div className="flex flex-wrap gap-3" role="group" aria-label="Cách luyện">
        <button className="chip" aria-pressed={!repeat} onClick={() => setRepeat(false)}>{FLUENCY.quick}</button>
        <button className="chip" aria-pressed={repeat} onClick={() => setRepeat(true)}>{FLUENCY.repeat}</button>
      </div>
      <Paper title={repeat ? "Một đề, ba lần kể" : "8 câu mỗi lượt"} art={repeat ? "o-dong-ho" : "o-nghe"}>
        <div className="mt-3 flex flex-col gap-3 sm:mt-4 sm:gap-5">
          {repeat ? <>
            <p className="max-sm:order-last">Kể trong 2 phút, rồi 1 phút rưỡi, rồi 1 phút. Bạn có thể tắt đồng hồ. Xong thì nghe lại lần đầu và lần cuối.</p>
            <label className="block font-semibold">Chọn đề
              <select className="mt-2 font-normal" value={topic} onChange={(e) => setTopic(e.target.value)}>
                {topics.map((t) => <option key={t.id} value={t.id}>{t.name}{place(t.id) && ` · ${place(t.id)}`}</option>)}
              </select>
            </label>
          </> : <>
            <p className="max-sm:order-last">Nghe câu hỏi đời thường rồi đáp ngay. Sau mỗi câu, bạn sẽ thấy hai cách đáp và một ý để nói thêm.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-2 sm:gap-y-4">
              <fieldset className="min-w-0"><legend className="mb-2 font-semibold max-sm:sr-only">Trình độ</legend>
                <div className="flex flex-wrap gap-2">{QUICK_LEVELS.map((l) => <button key={l} className="chip" aria-pressed={l === level}
                  onClick={() => { setLevel(l); setLimit(saved[l]?.limit ?? limit); }}>{l}{l !== level && place(l) && ` · ${place(l)}`}</button>)}</div>
              </fieldset>
              <Times limit={limit} change={setLimit} />
            </div>
          </>}
          <Link className="nut nut-chinh self-start" href={`/noi-troi-chay/${id}${repeat ? "" : `?giay=${limit}`}`}>
            {saved[id] ? saved[id].at === saved[id].order.length ? "Xem kết quả" : `Học tiếp · ${place(id)}` : "Vào luyện nói"}
          </Link>
        </div>
      </Paper>
      <p className="text-chu-phu">Bản thu và chỗ đang luyện chỉ lưu trên trình duyệt này. Không tiện nói thì bạn có thể gõ.</p>
    </div>
  );
}
