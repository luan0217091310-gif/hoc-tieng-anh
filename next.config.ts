import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Bản dùng để kiểm thử nằm riêng, để không đè lên bản đang chạy.
  distDir: process.env.BAN_THU ? ".next-thu" : ".next",
  async headers() {
    return [
      { source: "/audio/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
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
