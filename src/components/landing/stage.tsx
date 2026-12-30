"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import css from "./landing.module.css";
import type { Stage as Scene } from "./scene.ts";
import { isNight, onTheme } from "./theme.tsx";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Ba thẻ trong lớp: lúc vào, lúc ra (theo phần đã cuộn, 0 tới 1), khớp với chỗ máy quay dừng trong scene.ts. */
const BEATS = [[0.4, 0.55], [0.615, 0.74], [0.81, 0.92]] as const;

/**
 * Đoạn cuộn từ sân trường vào lớp. Không có WebGL, hoặc máy đặt giảm chuyển động, thì giữ bố cục tĩnh: ảnh cảnh trường, chữ và ba thẻ xếp dưới.
 */
export function Stage({ hero, cards }: { hero: React.ReactNode; cards: React.ReactNode[] }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP((_, contextSafe) => {
    const track = root.current!, view = canvas.current!;
    const mm = gsap.matchMedia();
    mm.add({ move: "(prefers-reduced-motion: no-preference)", small: "(max-width: 767px)" }, (context) => {
      const { move, small } = context.conditions as { move: boolean; small: boolean };
      if (!move || !document.createElement("canvas").getContext("webgl2")) return;
      track.dataset.cuon = "co";
      let scene: Scene | undefined, gone = false, seen = true;
      const at = { p: 0 };
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 0.3 } });
      tl.to(at, { p: 1, duration: 1, onUpdate: () => scene?.progress(at.p) }, 0);
      tl.to(`.${css.hero}`, { autoAlpha: 0, y: -70, scale: 1.06, duration: 0.1, ease: "power1.in" }, 0.03);
      tl.to(`.${css.moi}`, { autoAlpha: 0, duration: 0.03 }, 0.01);
      gsap.utils.toArray<HTMLElement>(`.${css.the}`).forEach((card, i) => {
        const side = i % 2 ? 1 : -1, [enter, leave] = BEATS[i];
        tl.fromTo(card, small ? { autoAlpha: 0, y: 140, rotateX: -28, z: -160 } : { autoAlpha: 0, x: side * 190, rotateY: side * -42, z: -320 }, { autoAlpha: 1, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, duration: 0.055, ease: "power2.out" }, enter);
        tl.to(card, { autoAlpha: 0, y: -90, z: 90, rotateX: 14, duration: 0.04, ease: "power1.in" }, leave);
      });
      tl.to(`.${css.man}`, { opacity: 1, duration: 0.035 }, 0.965);

      const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) scene?.play(); else scene?.stop(); });
      const point = (e: PointerEvent) => { if (e.pointerType === "mouse") scene?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); };
      const size = new ResizeObserver(() => scene?.resize());
      const offTheme = onTheme(() => scene?.night(isNight()));
      window.addEventListener("pointermove", point, { passive: true });
      watch.observe(track); size.observe(view.parentElement!);

      const open = contextSafe!((ready: Scene) => {
        if (gone) { ready.dispose(); return; }
        scene = ready; scene.night(isNight()); scene.progress(at.p);
        if (seen) scene.play();
        track.dataset.canh = "xong";
      });
      // Tải cảnh sau khi chữ đã hiện. Tải hỏng thì ảnh tĩnh vẫn còn đó, chỉ mất phần đi vào lớp.
      import("./scene.ts").then((m) => m.openStage(view, isNight())).then(open).catch((e) => { console.error("Không mở được cảnh 3D", e); });

      return () => { gone = true; watch.disconnect(); size.disconnect(); offTheme(); window.removeEventListener("pointermove", point); scene?.dispose(); delete track.dataset.cuon; delete track.dataset.canh; };
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className={css.duong}>
      <span id="cach-hoc" className={css.moc} />
      <div className={css.san}>
        <div className={css.anh} />
        <canvas ref={canvas} className={css.canh} aria-hidden />
        <div className={css.hero}>{hero}</div>
        <p className={css.moi} aria-hidden>Cuộn xuống để vào lớp</p>
        <ul className={css.cacThe}>{cards.map((c, i) => <li key={i} className={css.the}>{c}</li>)}</ul>
        <div className={css.man} />
      </div>
    </section>
  );
}
