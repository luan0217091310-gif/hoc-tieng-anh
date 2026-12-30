import type { Metadata, Viewport } from "next";
import { THEME_SCRIPT } from "@/lib/nen.ts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CapyUp", template: "%s | CapyUp" },
  description: "Đo trình độ từng kỹ năng, rồi học tiếp đúng chỗ còn yếu. Từ A2 đến B2, có luyện thi TOEIC.",
};
export const viewport: Viewport = { themeColor: "#17483a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
      <body>{children}</body>
    </html>
  );
}
