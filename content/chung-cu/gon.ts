import type { Proofs } from "./types.ts";

/** Thêm mã đề vào trước mã nhóm: { "p3-1": […] } của đề 3 thành { "de-3-p3-1": […] }. */
export const theoDe = (set: string, groups: Proofs): Proofs => Object.fromEntries(Object.entries(groups).map(([k, v]) => [`${set}-${k}`, v]));
