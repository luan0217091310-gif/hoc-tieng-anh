import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Học tiếng Anh", template: "%s | Học tiếng Anh" },
  description: "Đo trình độ từng kỹ năng, rồi học tiếp đúng chỗ còn yếu. Từ A2 đến C1, có luyện thi TOEIC.",
};
export const viewport: Viewport = { themeColor: "#17483a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
