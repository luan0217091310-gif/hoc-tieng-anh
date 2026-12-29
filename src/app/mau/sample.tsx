import Link from "next/link";
import { LessonIcon, Morning } from "./drawings.tsx";
import { Exercise } from "./exercise.tsx";
import s from "./sample.module.css";

const steps = [
  {
    icon: "clock", title: "Đang làm hay thường làm?",
    why: "Phân biệt việc đang diễn ra với thói quen hằng ngày.",
    example: <><span lang="en">I walk to school every day.</span> Mỗi ngày tôi đi bộ đến trường.
      <span lang="en">I am walking to school now.</span> Bây giờ tôi đang đi bộ đến trường.</>,
  },
  {
    icon: "write", title: "Tả một ngày của mình",
    why: "Dùng điều vừa học để viết về buổi sáng của bạn.",
    example: <><span lang="en">I usually make tea after breakfast.</span> Tôi thường pha trà sau bữa sáng.</>,
  },
  {
    icon: "review", title: "Ôn lại câu từng sai",
    why: "Gặp lại câu dễ nhầm sau vài ngày để xem bạn còn nhớ không.",
    example: <>Nếu bạn vẫn nhầm, câu đó sẽ quay lại sớm hơn. Khi bạn nhớ rồi, hai lần ôn sẽ cách nhau lâu hơn.</>,
  },
] as const;

function Header() {
  return (
    <header className={s.header}>
      <span className="flex items-center gap-2 font-bold">
        <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeWidth="2.5">
          <rect width="32" height="32" rx="6" fill="var(--color-bang)" />
          <path d="M7 14h5M7 9h12" stroke="white" /><path d="M7 23h18" stroke="var(--color-phan)" />
        </svg>
        Học tiếng Anh
      </span>
      <Link className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href="/dang-nhap">Đăng nhập</Link>
    </header>
  );
}

function Intro() {
  return (
    <div className={s.intro}>
      <h1>Yếu phần nào,<br /> luyện phần đó</h1>
      <p>Đo riêng từng kỹ năng để chọn bài vừa sức. Học từ A2 đến B2 và luyện thi TOEIC.</p>
    </div>
  );
}

function Join() {
  return (
    <div className={s.join}>
      <Link href="/dang-ky" className="nut nut-chinh">Tạo tài khoản để bắt đầu</Link>
      <p>Dừng lúc nào cũng được.<br /> Vào lại là học tiếp đúng câu đang dở.</p>
    </div>
  );
}

function Path() {
  return (
    <ol className={s.steps}>
      {steps.map(step => (
        <li key={step.icon}>
          <LessonIcon kind={step.icon} />
          <div>
            <h3>{step.title}</h3>
            <p>{step.why}</p>
            <details>
              <summary>{step.icon === "review" ? "Khi nào ôn lại?" : "Xem ví dụ"}</summary>
              <p>{step.example}</p>
            </details>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Board({ picture = true }: { picture?: boolean }) {
  return (
    <section aria-label="Học thử" className={`tren-bang ${s.board}`}>
      {picture && <Morning />}
      <Exercise />
    </section>
  );
}

export function Sample({ layout }: { layout: "wide" | "split" | "lesson" }) {
  return (
    <main className={`${s.page} ${s[layout]}`}>
      <Header />
      {layout === "lesson" ? <>
        <div className={`tren-bang ${s.banner}`}><Intro /><Morning /></div>
        <div className={s.lessonBody}>
          <section>
            <h2>Thử một câu</h2>
            <Board picture={false} />
          </section>
          <section><h2>Lộ trình mẫu</h2><Path /></section>
        </div>
        <Join />
      </> : <>
        <div className={s.hero}>
          {layout === "wide" && <Board />}
          <div className={s.pitch}><Intro /><Join /></div>
          {layout === "split" && <Board />}
        </div>
        <section className={s.path}>
          <h2>Lộ trình mẫu về <span className="whitespace-nowrap">thói quen</span> hằng ngày</h2>
          <Path />
        </section>
      </>}
      <footer className={s.footer}><Link href="/mau" className="noi inline-flex min-h-11 items-center">So sánh các mẫu</Link></footer>
    </main>
  );
}
