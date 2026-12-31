import type { Metadata, Viewport } from "next";
import { THEME_SCRIPT } from "@/lib/nen.ts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CapyUp", template: "%s | CapyUp" },
  description: "Đo trình độ từng kỹ năng, rồi học tiếp đúng chỗ còn yếu. Từ A1 đến C1, có luyện thi TOEIC, VSTEP và IELTS.",
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf0d5" },
    { media: "(prefers-color-scheme: dark)", color: "#23274a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
      <body>{children}</body>
    </html>
  );
}
