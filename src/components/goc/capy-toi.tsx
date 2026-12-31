"use client";
import { Art } from "../tranh.tsx";
import { layerOf, wearing } from "./do-mac.ts";

/** Capybara của người học, mặc đúng đồ họ chọn ở Tài khoản. Các lớp ảnh cùng khung nên chồng khít. */
export function MyCapy({ className = "" }: { className?: string }) {
  const worn = [wearing.co.use(), wearing.kinh.use(), wearing.mu.use()].filter((w) => w !== "khong");
  return (
    <div className={className}>
      <div className="relative">
        <Art name="d-goc" eager className="h-auto w-full" />
        {worn.map((w) => <Art key={w} name={layerOf(w)} eager className="absolute inset-0 h-auto w-full" />)}
      </div>
    </div>
  );
}
