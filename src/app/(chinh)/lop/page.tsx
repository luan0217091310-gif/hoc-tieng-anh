import Link from "@/components/di.tsx";
import { JoinForm, ShareForm } from "@/components/lop/bieu-mau.tsx";
import { Confirm } from "@/components/lop/xac-nhan.tsx";
import { StartLesson } from "@/components/start.tsx";
import { PageHead, Paper } from "@/components/tranh.tsx";
import { Icon } from "@/components/ui.tsx";
import { leaveClassAction } from "@/lib/actions.ts";
import { CLASS_SEES, SHARE_NAME, shortDay, SKILL_NAME } from "@/lib/labels.ts";
import { cleanCode, findClass, myClasses, myHomework, type Homework } from "@/lib/lop.ts";
import { requireLearner } from "@/lib/page.ts";

export const metadata = { title: "Lớp của tôi" };

export default async function MyClasses({ searchParams }: { searchParams: Promise<{ ma?: string | string[] }> }) {
  const { user } = await requireLearner();
  const { ma } = await searchParams;
  const code = typeof ma === "string" ? cleanCode(ma) : "";
  const [classes, homework] = await Promise.all([myClasses(user.id), myHomework(user.id)]);
  const found = code ? await findClass(user.id, code) : null;
  const joined = found && !("error" in found) && classes.some((c) => c.id === found.id);
  const ask = found && !("error" in found) && !joined ? found : null;

  return (
    <div className="khung">
      <PageHead title="Lớp của tôi" art="c-cap" wall="vang" back={{ href: "/luyen-tap", name: "Luyện tập" }}>
        Vào lớp bằng mã để nhận bài giáo viên giao. Không có lớp vẫn học bình thường.
      </PageHead>

      {ask ? (
        <Paper title={`Vào lớp ${ask.name}?`} art="o-giao-tiep" note={`Giáo viên: ${ask.teacher}`} className="mt-10 max-w-3xl">
          <h3 className="mt-5 text-lg">Giáo viên sẽ thấy</h3>
          <ul className="mt-1 space-y-1.5">{CLASS_SEES.map((s) => <li key={s} className="flex gap-3"><span className="mt-0.5 text-bang"><Icon name="check" /></span>{s}</li>)}</ul>
          <p className="mt-3 text-chu-phu">Chỉ tính từ lúc bạn vào lớp. Rời lớp là giáo viên không xem được nữa.</p>
          <JoinForm code={code} />
          <Link href="/lop" className="noi mt-3 inline-flex min-h-11 items-center">Thôi, chưa vào</Link>
        </Paper>
      ) : (
        <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Paper title="Bài giáo viên giao" art="o-viet">
            {homework.length ? (
              <ul className="danh-sach mt-2">{homework.map((h) => <li key={h.id}><HomeworkRow item={h} /></li>)}</ul>
            ) : <p className="mt-2 text-chu-phu">{classes.length ? "Chưa có bài nào. Khi giáo viên giao, bài hiện ở đây và ở trang Hôm nay." : "Vào lớp rồi thì bài được giao hiện ở đây."}</p>}
          </Paper>

          <div className="grid gap-y-12">
            <Paper title={classes.length ? "Vào thêm lớp" : "Vào lớp bằng mã"}>
              <form action="/lop" className="mt-3">
                <label className="block"><span className="mb-1 block font-semibold">Mã lớp giáo viên đưa</span>
                  <input name="ma" required defaultValue={code} maxLength={12} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="Sáu chữ và số" className="font-to text-xl font-bold uppercase tracking-widest placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:normal-case placeholder:tracking-normal" /></label>
                <p role="alert" className="mt-2 font-semibold text-sai empty:hidden">{found && "error" in found ? found.error : ""}</p>
                {joined && <p role="status" className="mt-2 font-semibold text-dung">Bạn đang ở trong lớp này rồi.</p>}
                <button type="submit" className="nut nut-vien mt-4">Xem lớp này</button>
                <p className="mt-2 text-sm text-chu-phu">Bước sau cho bạn xem giáo viên thấy được gì, rồi mới hỏi có vào không.</p>
              </form>
            </Paper>
            {classes.map((c) => (
              <Paper key={c.id} title={c.name} note={`Giáo viên: ${c.teacher}`}>
                <p className="mt-2">{c.share.length ? `Đang cho xem thêm: ${c.share.map((s) => SHARE_NAME[s].name.toLowerCase()).join(", ")}.` : "Giáo viên chỉ thấy bài đã làm, tỉ lệ đúng và loại câu hay sai."}</p>
                <details className="mt-1"><summary className="noi inline-flex min-h-11 items-center">Đổi thứ giáo viên được xem</summary><ShareForm id={c.id} on={c.share} /></details>
                <div className="mt-3 border-t-2 border-ke pt-4">
                  <Confirm action={leaveClassAction} fields={{ class: c.id }} open="Rời lớp" label={`Rời lớp ${c.name}`} waiting="Đang rời…" yes="Rời lớp" ask="Giáo viên sẽ không xem được bài của bạn nữa. Bài bạn đã học vẫn còn nguyên." />
                </div>
              </Paper>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function HomeworkRow({ item: h }: { item: Homework }) {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="font-semibold leading-snug">{h.title}</p>
        <p className="text-sm font-semibold text-bang">{SKILL_NAME[h.skill]} {h.level}. {h.room}</p>
        {h.dueOn && !h.done && <p className="text-chu-phu">Nên xong trước ngày {shortDay(h.dueOn)}, làm muộn vẫn được.</p>}
        {h.note && <p className="text-chu-phu">Lời dặn: {h.note}</p>}
      </div>
      {h.openId ? <Link href={`/hoc/${h.openId}`} className="nut nut-vien shrink-0" aria-label={`Làm tiếp: ${h.title}`}>Làm tiếp</Link>
        : h.done ? <span className="flex shrink-0 items-center gap-1.5 font-semibold text-dung"><Icon name="check" />Đã làm</span>
          : <StartLesson id={h.lessonId} className="nut nut-vien shrink-0" label={`Làm bài: ${h.title}`}>Làm bài</StartLesson>}
    </div>
  );
}
