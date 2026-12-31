"use client";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

const MAIN = ["/hom-nay", "/luyen-tap", "/on-lai", "/toeic", "/tien-bo"];
/** Trang làm bài phủ kín màn, coi như nằm sâu nhất. */
const DEEP = /^\/(hoc|thi|the-tu|choi-tu|on-tu)(\/|$)|\/(chep|noi)$/;
const depth = (path: string) => (path === "/" ? -1 : MAIN.includes(path) ? 0 : DEEP.test(path) ? 9 : path.split("/").length - 1);

/** Đi vào thì trang mới tới từ phải, lùi ra thì từ trái. Cùng cấp thì theo thứ tự trên thanh điều hướng. */
export function wayTo(from: string, to: string) {
  const path = to.split(/[?#]/)[0] || from;
  const a = depth(from), b = depth(path);
  if (path === from) return [];
  if (a === b) return a ? [] : [MAIN.indexOf(path) > MAIN.indexOf(from) ? "di-toi" : "di-lui"];
  return [b > a ? "di-toi" : "di-lui"];
}

/** Báo cho thanh trên biết đang chờ trang mới, để máy chậm vẫn thấy có phản hồi. */
export const LEAVING = "dang-doi-trang";

/** Link của Next, biết thêm hướng đi để chọn cảnh chuyển trang. Dùng thay `next/link` ở mọi nơi trong trang. */
export default function Link({ href, onNavigate, ...rest }: React.ComponentProps<typeof NextLink>) {
  const from = usePathname();
  const to = typeof href === "string" ? href : (href.pathname ?? from);
  return (
    <NextLink href={href} transitionTypes={wayTo(from, to)} {...rest}
      onNavigate={(e) => { onNavigate?.(e); if (to.split(/[?#]/)[0] !== from) window.dispatchEvent(new Event(LEAVING)); }} />
  );
}
