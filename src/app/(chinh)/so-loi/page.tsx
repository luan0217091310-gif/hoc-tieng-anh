import { Picked } from "@/components/ban-chon.tsx";
import Link from "@/components/di.tsx";
import { StartDrill } from "@/components/start.tsx";
import { Empty, PageHead, Paper } from "@/components/tranh.tsx";
import { Icon, langOf } from "@/components/ui.tsx";
import { drillSize } from "@/lib/chon-cau.ts";
import { MIX } from "@/lib/loai-loi.ts";
import { requireLearner } from "@/lib/page.ts";
import { getMistakeBook, type BookEntry } from "@/lib/so-loi.ts";

export const metadata = { title: "Sổ lỗi" };

export default async function MistakeBookPage() {
  const { user } = await requireLearner();
  const { entries, mix } = await getMistakeBook(user.id);
  const open = entries.filter((e) => !e.fixed), fixed = entries.filter((e) => e.fixed);
  const [first, ...rest] = open;

  return (
    <div className="khung">
      <PageHead title="Sổ lỗi" art="c-loi" wall="hong" back={{ href: "/on-lai", name: "Ôn lại" }}>
        Câu sai của mọi bài trong 60 ngày tự gom về đây theo loại. Gỡ từng loại một, đúng liền năm câu là coi như xong loại đó.
      </PageHead>

      <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        {first ? (
          <Paper title={first.type.name} art="o-kinh-lup" note={`Nên gỡ trước. Sai ${first.wrong} trên ${first.total} câu.`} className="lg:row-span-2">
            <Marks recent={first.recent} big />
            <Advice entry={first} />
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <StartDrill focus={first.type.id} className="nut nut-chinh">Luyện {drillSize(first.type)} câu loại này</StartDrill>
              <GrammarLink entry={first} />
            </div>
            <Slips entry={first} open />
          </Paper>
        ) : (
          <div className="lg:row-span-2">
            <Empty art={fixed.length ? "c-mung" : "c-nghi"} title={fixed.length ? "Không còn loại nào đang vướng" : "Chưa có lỗi nào"} action={<Link href="/hom-nay" className="nut nut-chinh">Học bài tiếp theo</Link>}>
              {fixed.length ? "Các loại từng sai đều đã đúng liền năm câu. Sai lại thì chúng tự quay về đây." : "Làm bài nào sai câu nào, câu đó tự vào đây và được xếp vào đúng loại."}
            </Empty>
          </div>
        )}

        <Paper title="Ôn trộn" art="o-ngu-phap">
          {mix.openId ? (
            <><p className="mt-1">Lượt ôn trộn trước còn dở.</p><Link href={`/hoc/${mix.openId}`} className="nut nut-vien mt-4">Ôn tiếp</Link></>
          ) : mix.types >= mix.need ? (
            <>
              <p className="mt-1">Mỗi câu một kiểu ngữ pháp khác nhau, lấy từ {mix.types} loại bạn đã gặp. Không báo trước đang hỏi về gì, nên bạn tập tự nhận ra lúc nào dùng cái nào.</p>
              <div className="mt-4"><StartDrill focus={MIX} className="nut nut-vien">Ôn trộn 10 câu</StartDrill></div>
            </>
          ) : (
            <p className="mt-1">Cần gặp ít nhất {mix.need} loại ngữ pháp mới trộn được, hiện có {mix.types}. Học thêm vài bài <Link href="/tu-chon?kynang=tu" className="noi">Ngữ pháp và từ vựng</Link> rồi quay lại.</p>
          )}
        </Paper>

        {fixed.length > 0 && (
          <Paper title="Đã gỡ được" art="o-cup">
            <ul className="danh-sach mt-1">
              {fixed.map((e) => (
                <li key={e.type.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                  <span className="font-semibold">{e.type.name}</span><Marks recent={e.recent} />
                </li>
              ))}
            </ul>
          </Paper>
        )}

        {rest.length > 0 && (
          <Paper title="Các loại khác" className="lg:col-span-2">
            <ul className="danh-sach mt-1">
              {rest.map((e) => (
                <li key={e.type.id} id={e.type.id} className="scroll-mt-28">
                  <details className="group">
                    <summary className="flex min-h-14 cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 py-3">
                      <span className="flex min-w-0 flex-1 basis-60 items-center gap-2 text-lg font-semibold">
                        <span className="text-cam-chu transition-transform group-open:rotate-90"><Icon name="next" /></span>{e.type.name}
                      </span>
                      <span className="flex items-center gap-x-4">
                        <Marks recent={e.recent} />
                        <span className="text-chu-phu tabular-nums sm:w-32 sm:text-right">sai {e.wrong} trên {e.total} câu</span>
                      </span>
                    </summary>
                    <div className="pb-6 pl-0 sm:pl-7">
                      <Advice entry={e} />
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <StartDrill focus={e.type.id} className="nut nut-vien" label={`Luyện ${drillSize(e.type)} câu: ${e.type.name}`}>Luyện {drillSize(e.type)} câu loại này</StartDrill>
                        <GrammarLink entry={e} />
                      </div>
                      <Slips entry={e} />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </Paper>
        )}
      </div>
    </div>
  );
}

/** Tám lần làm gần nhất, đánh dấu như cô chấm vở: đúng là dấu tích, sai là dấu gạch chéo. */
function Marks({ recent, big }: { recent: boolean[]; big?: boolean }) {
  const right = recent.filter(Boolean).length;
  return (
    <span role="img" aria-label={`${recent.length} lần gần nhất đúng ${right}`} className={`flex items-center ${big ? "mt-4 gap-2" : "gap-1"}`}>
      {recent.map((ok, i) => (
        <span key={i} className={`grid place-items-center rounded-full ${big ? "size-9" : "size-6"} ${ok ? "bg-dung-nhat text-dung" : "bg-sai-nhat text-sai"}`}>
          <Icon name={ok ? "check" : "cross"} className={big ? "size-5" : "size-3.5"} />
        </span>
      ))}
      {big && <span className="ml-1 text-sm text-chu-phu">mới nhất</span>}
    </span>
  );
}

const Advice = ({ entry: { type } }: { entry: BookEntry }) => (
  <dl className="mt-4 max-w-2xl space-y-3">
    <div><dt className="font-semibold">Vì sao hay sai</dt><dd>{type.why}</dd></div>
    <div><dt className="font-semibold">Tự hỏi trước khi trả lời</dt><dd>{type.check}</dd></div>
  </dl>
);

const GrammarLink = ({ entry: { type } }: { entry: BookEntry }) =>
  type.grammar ? <Link href={`/ngu-phap/${type.grammar}`} className="noi inline-flex min-h-11 items-center">Đọc lại quy tắc</Link> : null;

function Slips({ entry, open }: { entry: BookEntry; open?: boolean }) {
  if (!entry.slips.length) return null;
  return (
    <details className="mt-4" open={open}>
      <summary className="noi inline-flex min-h-11 items-center">Câu còn sai gần đây</summary>
      <ul className="danh-sach">
        {entry.slips.map((s) => (
          <li key={s.key} className="py-3.5">
            <p className="text-chu-phu" lang={langOf(s.prompt)}>{s.prompt}</p>
            <p className="text-lg font-semibold" lang={langOf(s.answer)}>{s.answer}</p>
            <p className="mt-0.5">{s.explain}</p>
            {s.picked && <Picked lead="Bạn đã chọn" {...s.picked} className="mt-0.5" />}
          </li>
        ))}
      </ul>
    </details>
  );
}
