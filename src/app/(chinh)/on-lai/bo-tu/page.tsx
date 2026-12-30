import { redirect } from "next/navigation";

/** Trang cũ, giữ lại để đường dẫn đã lưu vẫn vào đúng chỗ. */
export default function OldDecks() {
  redirect("/tu-vung?nhom=bai-hoc");
}
