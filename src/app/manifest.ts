import type { MetadataRoute } from "next";

/** Để thêm trang vào màn hình chính của điện thoại. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CapyUp: học tiếng Anh", short_name: "CapyUp", description: "Học tiếng Anh theo lộ trình riêng, từ A2 đến C1, có luyện thi TOEIC, VSTEP và IELTS.",
    lang: "vi", start_url: "/hom-nay", display: "standalone", background_color: "#f4f7f5", theme_color: "#17483a",
    icons: [{ src: "/bieu-tuong-192.png", sizes: "192x192", type: "image/png" }, { src: "/bieu-tuong-512.png", sizes: "512x512", type: "image/png" }],
  };
}
