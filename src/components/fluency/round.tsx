"use client";
import { useEffect, useMemo, useState } from "react";
import type { TopicCard } from "@content/noi-ba-lan.ts";
import { FLUENCY } from "@/lib/labels.ts";
import { REPEAT_TIMES, fresh, readRound, roundKey, type Feedback, type Reply, type Round } from "@/lib/fluency.ts";
import { chime } from "@/lib/tieng.ts";
import Link from "../di.tsx";
import { Board } from "../bang.tsx";
import { Door, StudyBar, StudyTop } from "../khung-hoc.tsx";
import { Celebrate, justFinished } from "../player/celebrate.tsx";
import { post } from "../practice/frame.tsx";
import { Art, Paper } from "../tranh.tsx";
import { Answer } from "./answer.tsx";
import { Comparison, YourReply } from "./replay.tsx";

type Props = { owner: string; set: string; topic?: TopicCard; audio: Record<string, string>; limit: number };

export function SpeakingRound({ owner, set, topic, audio, limit }: Props) {
  const line = roundKey(owner, set);
  const archive = useMemo(() => ({ line, recent: new Map<number, Blob>() }), [line]);
  const ids = useMemo(() => topic ? [topic.id] : Object.keys(audio), [topic, audio]);
  const [round, setRound] = useState<Round>();
  const [problem, setProblem] = useState("");
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  function save(r: Round) {
    setRound(r);
    try { localStorage.setItem(line, JSON.stringify({ ...r, updated: Date.now() })); }
    catch { setProblem("Máy đang chặn lưu. Nếu bạn rời trang, chỗ đang luyện có thể bị mất."); }
  }

  useEffect(() => {
    const r = readRound(owner, set);
    if (r && r.order.every((id) => ids.includes(id))) {
      // Giữ thiết lập đã chỉnh trong bài khi tải lại, nhận lựa chọn mới từ trang chọn bài.
      const picked = new URLSearchParams(window.location.search).get("giay");
      save(picked === null ? r : { ...r, limit });
    } else save(fresh(ids, limit));
  }, [owner, set, ids, limit]);

  const at = round?.at ?? 0;
  const id = round?.order[at];
  const reply = round?.replies[at];
  useEffect(() => {
    if (topic || !round || !reply || reply.feedback) return;
    let live = true;
    const body = reply.recorded ? { id, seconds: reply.seconds } : { id, letters: reply.text.length };
    void post<Feedback>("/api/noi-troi-chay", body).then((result) => {
      if (!live) return;
      if ("error" in result) { setError(result.error); return; }
      save({ ...round, replies: [...round.replies.slice(0, at), { ...reply, feedback: result.data }] });
    });
    return () => { live = false; };
  }, [round, reply, id, at, topic, retry]);

  if (!round) return <main className="khung py-10" role="status">Đang mở lượt luyện…</main>;
  const total = round.order.length;
  const title = topic ? FLUENCY.repeat : FLUENCY.quick;
  const last = at + 1 === total;
  const update = (changes: Partial<Round>) => {
    if (changes.limit !== undefined) window.history.replaceState(null, "", `?giay=${changes.limit}`);
    save({ ...round, ...changes });
  };
  function finish(answer: Reply) {
    update({ replies: [...round!.replies, answer], draft: "" });
    chime("lat");
    window.scrollTo(0, 0);
  }
  function next() {
    if (last) justFinished(line);
    update({ at: at + 1 });
    window.scrollTo(0, 0);
  }

  if (at === total) return (
    <main className="pb-12">
      <Celebrate id={line} />
      <Board title={topic ? "Cùng một chuyện, ba lần kể" : "Bạn đã đáp đủ tám câu"} art="c-mung"
        actions={<a href="#xem-lai" className="nut nut-vien">{topic ? "So lần đầu và lần cuối" : "Xem lại tám câu"}</a>}>
        {topic ? topic.name : `Phản xạ ${set}. Thử chọn một cách đáp bạn muốn dùng lần sau.`}
      </Board>
      <div id="xem-lai" className="khung mt-10 max-w-3xl! scroll-mt-10 space-y-7">
        {problem && <p role="alert">{problem}</p>}
        {topic ? <Comparison archive={archive} replies={round.replies} /> :
          <Paper title="Xem lại tám câu" art="o-nghe">
            <div className="danh-sach mt-4">
              {round.replies.map(({ feedback: f }, i) => f && <details key={i} className="py-2">
                <summary className="min-h-11 content-center"><span lang="en">{f.question}</span></summary>
                <Models feedback={f} />
              </details>)}
            </div>
          </Paper>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/noi-troi-chay" className="noi inline-flex min-h-11 items-center">Chọn bài khác</Link>
          <button className="nut nut-chinh" onClick={() => {
            archive.recent.clear();
            save(fresh(ids, round.limit));
            window.scrollTo(0, 0);
          }}>{topic ? "Nói lại đề này" : "Luyện lượt mới"}</button>
        </div>
      </div>
    </main>
  );

  return (
    <main className="flex min-h-dvh flex-col">
      <Door sound={false} />
      <StudyTop back="/noi-troi-chay" stopLong=", để sau làm tiếp" ambient={false}
        title={title} note={topic ? undefined : set} done={at + Number(!!reply)} total={total} place={`${topic ? "Lần" : "Câu"} ${at + 1}/${total}`} />
      <div className="khung max-w-3xl! space-y-6 pb-5 pt-7 sm:pt-10">
        {problem && <p role="alert">{problem}</p>}
        {topic ? <div>
          <h2 className="text-lg text-chu-phu">{topic.name}</h2>
          <p lang="en" className="mt-2 text-2xl leading-snug sm:text-3xl">{topic.prompt}</p>
          {!reply && <ol className="mt-4 list-decimal space-y-1 pl-6">{topic.outline.map((part) => <li key={part}>{part}</li>)}</ol>}
        </div> : <div className="flex items-center gap-5">
          <Art name="o-nghe" className="w-20 sm:w-28" />
          {reply?.feedback ? <p lang="en" className="text-xl leading-snug sm:text-2xl">{reply.feedback.question}</p>
            : <h2 className="text-2xl">{reply ? "Đã nhận câu trả lời" : "Nghe và đáp bằng tiếng Anh"}</h2>}
        </div>}
      </div>
      {!reply ? <Answer key={at} archive={archive} round={round} audio={audio[round.order[at]]} duration={REPEAT_TIMES[at]}
        update={update} finish={finish} storageError={() => setProblem("Máy chưa lưu được bản thu. Bạn vẫn nghe lại được trước khi rời trang.")} />
        : <>
          <div className="khung mb-auto max-w-3xl! space-y-8 pb-10">
            <div className="giay to-giay"><YourReply archive={archive} reply={reply} /></div>
            {topic ? <p>{["Lần tới, giữ ý chính và lược bớt một chi tiết.", "Lần cuối, thử gom mỗi ý vào một câu ngắn.", "Nghe lại xem chi tiết nào bạn vẫn giữ được khi nói gọn hơn."][at]}</p>
              : reply.feedback ? <Paper title="Hai cách đáp" art="o-giao-tiep"><Models feedback={reply.feedback} /></Paper>
              : error ? <p role="alert">{error}</p> : <p role="status">Đang mở câu mẫu…</p>}
          </div>
          <StudyBar>
            {error ? <button className="nut nut-chinh ml-auto" onClick={() => { setError(""); setRetry(retry + 1); }}>Thử lại</button>
              : <button className="nut nut-chinh ml-auto" disabled={!topic && !reply.feedback} onClick={next}>
                {last ? topic ? "So hai lần nói" : "Xem kết quả" : topic ? `Sang lần ${at + 2}` : "Câu tiếp theo"}
              </button>}
          </StudyBar>
        </>}
    </main>
  );
}

function Models({ feedback }: { feedback: Feedback }) {
  return (
    <div className="mt-3 space-y-3">
      {feedback.examples.map((s) => <p className="text-lg" lang="en" key={s}>{s}</p>)}
      <p className="border-t border-ke pt-3"><strong>Thử nói thêm</strong> · {feedback.more}</p>
    </div>
  );
}
