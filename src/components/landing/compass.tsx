"use client";
import { useEffect, useRef } from "react";

/** La bàn chỉ về phía con trỏ. Điện thoại không có con trỏ thì kim đung đưa theo lúc cuộn. */
export function Compass({ className }: { className: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const needle = useRef<SVGGElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let now = 24, goal = 24, frame = 0;
    const step = () => {
      now += (goal - now) * 0.12;
      needle.current?.setAttribute("transform", `rotate(${now.toFixed(2)} 50 50)`);
      frame = Math.abs(goal - now) > 0.1 ? requestAnimationFrame(step) : 0;
    };
    const turn = (angle: number) => {
      goal = now + ((((angle - now) % 360) + 540) % 360) - 180; // đi đường ngắn nhất, không quay ngược cả vòng
      if (!frame) frame = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse" || !svg.current) return; const b = svg.current.getBoundingClientRect(); if (b.bottom < -200 || b.top > innerHeight + 200) return; turn((Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI + 90); };
    const scroll = () => { if (!matchMedia("(hover: hover)").matches) turn(Math.sin(scrollY / 160) * 40 + 20); };
    addEventListener("pointermove", move, { passive: true }); addEventListener("scroll", scroll, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", move); removeEventListener("scroll", scroll); };
  }, []);
  return (
    <svg ref={svg} viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="55" r="42" fill="#8d5732" /><circle cx="50" cy="50" r="42" fill="#d9a066" /><circle cx="50" cy="50" r="33" fill="#fff8e8" />
      {[0, 90, 180, 270].map((a) => <rect key={a} x="48.5" y="20" width="3" height="7" rx="1.5" fill="#8d5732" transform={`rotate(${a} 50 50)`} />)}
      <g ref={needle} transform="rotate(24 50 50)"><path d="M50 23 57 50H43Z" fill="#dc6b54" /><path d="M50 77 57 50H43Z" fill="#8fc2a2" /></g>
      <circle cx="50" cy="50" r="5" fill="#3a2618" />
    </svg>
  );
}
