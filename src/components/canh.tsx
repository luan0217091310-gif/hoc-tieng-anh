import { ViewTransition } from "react";

const WAY = { "di-toi": "di-toi", "di-lui": "di-lui", default: "di-thang" };

/** Bọc nội dung một trang để khi đổi trang nó trượt đi và trang mới trượt vào, còn thanh điều hướng đứng yên. */
export const Scene = ({ children }: { children: React.ReactNode }) => <ViewTransition enter={WAY} exit={WAY} default="none">{children}</ViewTransition>;

/** Ảnh bay từ ô ở trang danh sách tới đầu trang của nó. Hai trang đặt cùng `name`. */
export const Flying = ({ name, children }: { name: string; children: React.ReactNode }) => <ViewTransition name={name} share="anh-bay" default="none">{children}</ViewTransition>;
