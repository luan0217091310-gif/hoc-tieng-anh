/** Cuốn sách và mặt trời mọc trên bảng, cùng chủ đề thói quen mỗi ngày. */
export function Morning() {
  return (
    <svg viewBox="0 0 300 160" fill="none" stroke="currentColor" strokeWidth="2.6"
      strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <g stroke="var(--color-phan)">
        <path d="M104 84a46 46 0 0 1 92 0M150 21V7m-24 20-5-12m-14 25L96 29m-2 31-14-6m94-27 5-12m14 25 11-11m2 31 14-6" />
        <path d="M75 134c31-5 54 2 75 11 22-9 47-17 80-11M32 144h75m84 0h74" />
      </g>
      <path d="M150 136c-24-15-72-20-110-11l14-54q49-8 96 20 45-28 96-20l14 54c-38-9-86-4-110 11Z" fill="var(--color-bang)" />
      <path d="m54 81-13 2-16 51q63-18 125 4 62-22 125-4l-16-51-13-2" />
      <path d="M150 136c-16-18-55-27-93-24l19-57q42 1 74 36 32-35 74-36l19 57c-38-3-77 6-93 24Z" fill="var(--color-bang)" />
      <path d="M150 91v45M84 72q29 5 49 22M80 84q29 4 49 19m-53-7q15 2 23 5m117-29q-29 5-49 22m53-10q-29 4-49 19m53-7q-15 2-23 5" strokeWidth="2" />
      <path d="m102 116-6 25 11-6 7 10 6-25Z" fill="var(--color-phan)" stroke="var(--color-phan)" />
    </svg>
  );
}

export function LessonIcon({ kind }: { kind: "clock" | "write" | "review" }) {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "clock" && <>
        <circle cx="24" cy="26" r="16" /><path d="M24 16v10l7 4M9 9l4-4m22 0 4 4M14 39l-3 4m23-4 3 4" />
      </>}
      {kind === "write" && <>
        <path d="M22 8H7v34h28V26M13 17h5m-5 7h3m-3 11h15M21 29l2-8L38 6l6 6-15 15-8 2Zm3-9 6 6M34 10l6 6" />
      </>}
      {kind === "review" && <>
        <path d="M8 20a16 16 0 1 1 2 14M6 9l2 11 11-2m-2 8 5 5 10-12" />
      </>}
    </svg>
  );
}
