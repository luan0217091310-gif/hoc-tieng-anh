"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Capy } from "./capy.tsx";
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
