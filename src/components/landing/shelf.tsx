"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import css from "./landing.module.css";

export type Course = { id: string; name: string; level: string; who: string; size: string; steps: { name: string; note: string }[]; foot?: string };

/** Sách phụ cho kệ đầy đặn: [rộng, cao, màu]. Chỉ để nhìn. */
const FILL: [number, number, string][][] = [
  [[30, 250, "var(--xanh)"], [22, 280, "var(--vang)"], [36, 232, "var(--hong)"], [28, 262, "var(--nau)"], [40, 244, "var(--cam)"], [24, 272, "var(--xanh)"]],
  [[26, 268, "var(--nau)"], [34, 240, "var(--cam)"]],
  [[32, 262, "var(--vang)"], [24, 236, "var(--xanh)"]],
  [[38, 244, "var(--hong)"], [24, 276, "var(--xanh)"], [30, 226, "var(--nau)"], [34, 258, "var(--vang)"], [22, 238, "var(--cam)"], [36, 268, "var(--hong)"]],
];

const Fill = ({ list }: { list: [number, number, string][] }) => <li className={css.phu} aria-hidden>{list.map(([w, h, c], i) => <span key={i} style={{ width: w, height: `${h / 3.6}%`, background: c }} />)}</li>;

/** Tủ sách: rê chuột thì sách nhô ra, bấm thì mở thành trang giới thiệu khóa học. */
export function Shelf({ courses }: { courses: Course[] }) {
  const box = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [at, setAt] = useState(0);
  const [opened, setOpened] = useState(0);
  // Đưa tiêu điểm về tên sách, không về nút ở cuối: màn nhỏ sẽ bị cuộn mất phần đầu.
  useEffect(() => { if (opened) { box.current?.showModal(); title.current?.focus(); } }, [opened]);
  const course = courses[at];
  const close = () => box.current?.close();
  return (
    <>
      <div className={css.tu}>
        <ul className={css.hang}>
          <Fill list={FILL[0]} />
          {courses.map((c, i) => [
            <li key={c.id} className={css.cho}>
              <button type="button" className={css.sach} data-mau={i} aria-haspopup="dialog" onClick={() => { setAt(i); setOpened((n) => n + 1); }}>
                <span className={css.khoi}>
                  <span className={css.gay}><span className={css.tenSach}>{c.name}</span><span className={css.muc}>{c.level}</span></span>
                  <span className={css.bia} aria-hidden><span>{c.name}</span></span>
                  <span className={css.ruot} aria-hidden />
                </span>
              </button>
            </li>,
            <Fill key={`${c.id}-phu`} list={FILL[i + 1]} />,
          ])}
        </ul>
        <div className={css.vanKe} aria-hidden />
      </div>

      <dialog ref={box} className={css.hop} aria-labelledby="ten-khoa" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className={css.moSach} data-mau={at} key={at}>
          <div className={css.biaMo} aria-hidden>
            <div className={css.biaTruoc}><span>{course.name}</span><small>{course.level}</small></div>
            <div className={css.biaSau}><Capy /><p>{course.size}</p></div>
          </div>
          <div className={css.trangSach}>
            <p className={css.nhan}>{course.level}</p>
            <h3 id="ten-khoa" ref={title} tabIndex={-1}>{course.name}</h3>
            <p>{course.who}</p>
            <ol className={css.loTrinh}>{course.steps.map((s) => <li key={s.name}><strong>{s.name}</strong><span>{s.note}</span></li>)}</ol>
            {course.foot && <p className={css.nho}>{course.foot}</p>}
            <div className={css.nutSach}><Link href="/dang-ky" className={css.nut3d}>Bắt đầu học ngay</Link><button type="button" className={css.nutPhang} onClick={close}>Đóng sách</button></div>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Capybara vẽ nét, dùng ở logo và trang lót sách. */
export function Capy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M13 21c-3-5 1-9 5-7M46 14c5-2 8 2 5 7" fill="#8a5730" stroke="#8a5730" strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="13" width="44" height="42" rx="18" fill="#c0834a" />
      <rect x="18" y="31" width="28" height="23" rx="11" fill="#8a5730" />
      <circle cx="27" cy="39" r="2.2" fill="#3a2618" /><circle cx="37" cy="39" r="2.2" fill="#3a2618" />
      <path d="M28 47c2 2 6 2 8 0" fill="none" stroke="#3a2618" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 28c1.5-2 5-2 6.5 0M40.5 28c1.5-2 5-2 6.5 0" fill="none" stroke="#3a2618" strokeWidth="3" strokeLinecap="round" />
      <path d="M8 32C6 4 58 4 56 32" fill="none" stroke="#f0914a" strokeWidth="5" strokeLinecap="round" />
      <rect x="3" y="26" width="10" height="17" rx="5" fill="#f0914a" /><rect x="51" y="26" width="10" height="17" rx="5" fill="#f0914a" />
    </svg>
  );
}
