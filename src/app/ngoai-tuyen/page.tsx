import { Away } from "./away.tsx";

export const metadata = { title: "Ôn khi mất mạng" };
export const dynamic = "force-static";

/** Trang này được tải sẵn về máy người học, nên không chứa dữ liệu của ai. Thẻ đọc từ trình duyệt. */
export default function Page() { return <Away />; }
