import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Bản dùng để kiểm thử nằm riêng, để không đè lên bản đang chạy.
  distDir: process.env.BAN_THU ? ".next-thu" : ".next",
  // Từ điển lớn đọc bằng đường dẫn ghép lúc chạy nên phải chỉ rõ để gói theo trang. Video và mô hình thì không: nặng quá mức của máy chủ.
  outputFileTracingIncludes: { "/**": ["./kho/tu-dien.db"] },
  outputFileTracingExcludes: { "/**": ["./kho/video/**", "./kho/giong/**"] },
  async headers() {
    return [
      { source: "/audio/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Màn nói theo được cách ly để trình duyệt cho bộ chấm giọng chạy nhiều luồng; tệp mã nạp trong màn đó cũng phải có dấu cho phép.
      { source: "/nghe-noi/:bo/noi", headers: [{ key: "Cross-Origin-Opener-Policy", value: "same-origin" }, { key: "Cross-Origin-Embedder-Policy", value: "require-corp" }] },
      { source: "/_next/static/:file*", headers: [{ key: "Cross-Origin-Embedder-Policy", value: "require-corp" }] },
      { source: "/cham-giong/:file*", headers: [{ key: "Cross-Origin-Embedder-Policy", value: "require-corp" }, { key: "Cache-Control", value: "public, max-age=604800" }] },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
      { source: "/anh/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
