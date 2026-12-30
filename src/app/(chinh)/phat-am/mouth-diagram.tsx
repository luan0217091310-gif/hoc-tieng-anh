import type { MouthHeight, MouthPos, MouthShape } from "@content/phat-am.ts";

const POS_X: Record<MouthPos, number> = { truoc: 118, giua: 158, sau: 196 };
const HEIGHT_Y: Record<MouthHeight, number> = { cao: 86, vua: 112, thap: 138 };

const LIP_LABEL: Record<MouthShape["lips"], string> = {
  cang: "Kéo nhẹ sang ngang",
  "tu-nhien": "Mở tự nhiên",
  tron: "Chụm tròn",
  "cham-moi": "Khép môi / chạm răng",
};

const JAW_LABEL: Record<MouthShape["jaw"], string> = {
  khep: "Hàm khép gần",
  vua: "Hàm mở vừa",
  ha: "Hàm hạ rộng",
};

const AIR_LABEL: Record<MouthShape["air"], string> = {
  mieng: "Thoát qua miệng",
  mui: "Thoát qua mũi",
  "bat-hoi": "Chặn rồi bật hơi",
  xat: "Xì qua khe hẹp",
};

export function MouthDiagram({ mouth, symbol }: { mouth: MouthShape; symbol: string }) {
  const jawGap = mouth.jaw === "khep" ? 0 : mouth.jaw === "vua" ? 11 : 22;
  const lipX = mouth.lips === "tron" ? 40 : mouth.lips === "cang" ? 57 : 50;
  const isLabiodental = mouth.lips === "cham-moi" && mouth.air === "xat";
  const isBilabial = mouth.lips === "cham-moi" && mouth.air !== "xat";

  const bx = mouth.tip === "ngac-mem" ? 196 : POS_X[mouth.tonguePos];
  const by = mouth.tip === "ngac-mem" ? 78 : HEIGHT_Y[mouth.tongueHeight] + (mouth.tongueHeight === "thap" ? jawGap * 0.25 : 0);

  let tx = 86;
  let ty = by + 18;
  let contact: [number, number] | null = null;

  if (mouth.tip === "giua-rang") {
    tx = 57;
    ty = 112;
    contact = [64, 110];
  } else if (mouth.tip === "loi-rang") {
    tx = 88;
    ty = 86;
    contact = [88, 84];
  } else if (mouth.tip === "ngac-cung") {
    tx = 110;
    ty = 80;
    contact = [115, 77];
  } else if (mouth.tip === "ngac-mem") {
    tx = 92;
    ty = 132 + jawGap * 0.3;
    contact = [196, 75];
  } else if (mouth.tip === "uon-luoi") {
    tx = 114;
    ty = 96;
  }

  if (isBilabial) contact = [54, 108];
  if (isLabiodental) contact = [68, 108];

  const lowerLipY = isBilabial ? 112 : isLabiodental ? 110 : 128 + jawGap;
  const lowerLipX = isLabiodental ? 65 : lipX;
  const lowerToothY = 122 + jawGap;
  const floorY = 166 + jawGap * 0.4;

  const glide = mouth.glideTo
    ? {
        x: POS_X[mouth.glideTo[0]],
        y: HEIGHT_Y[mouth.glideTo[1]],
      }
    : null;

  const velumPath =
    mouth.air === "mui"
      ? "M 176 70 Q 204 82 218 108"
      : "M 176 70 Q 208 72 238 82";

  const summary = `Hình mặt cắt khẩu miệng cho âm ${symbol}: ${JAW_LABEL[mouth.jaw]}, môi ${LIP_LABEL[mouth.lips].toLowerCase()}, hơi ${AIR_LABEL[mouth.air].toLowerCase()}, ${mouth.voiced ? "thanh quản rung" : "không rung"}.`;

  return (
    <figure className="mt-4">
      <svg
        viewBox="0 0 320 215"
        role="img"
        aria-label={summary}
        className="w-full max-w-md rounded-o border border-ke bg-nen"
      >
        <defs>
          <marker id="mui-ten-hoi" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 2 L 8 5 L 1 8 z" fill="var(--color-bang)" />
          </marker>
          <marker id="mui-ten-luot" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 1 2 L 8 5 L 1 8 z" fill="var(--color-sai)" />
          </marker>
        </defs>

        {/* Khoang mũi (mở khi phát âm mũi m, n, ng) */}
        <path
          d="M 68 42 Q 140 24 236 48 Q 254 58 254 195"
          fill="none"
          stroke="var(--color-vien)"
          strokeWidth="2"
        />
        <path
          d="M 78 62 Q 130 56 176 70"
          fill="none"
          stroke="var(--color-vien)"
          strokeWidth="2"
        />

        {/* Đường mũi và môi trên */}
        <path
          d={`M 68 42 L 48 80 Q 44 88 ${lipX} 92 Q 56 100 66 96`}
          fill="var(--color-mat)"
          stroke="var(--color-chu)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Lợi và vòm miệng cứng */}
        <path
          d="M 74 90 Q 86 78 104 75 Q 140 66 176 70"
          fill="none"
          stroke="var(--color-chu)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Ngạc mềm (nâng đóng khi thoát hơi qua miệng, hạ mở khi qua mũi) */}
        <path d={velumPath} fill="none" stroke="var(--color-chu)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Răng cửa trên */}
        <path
          d="M 65 92 L 74 90 L 74 108 Q 69 111 65 107 Z"
          fill="var(--color-mat)"
          stroke="var(--color-chu)"
          strokeWidth="1.8"
        />

        {/* Hàm dưới, môi dưới và răng dưới */}
        <path
          d={`M 66 ${lowerLipY + 6} Q ${lowerLipX} ${lowerLipY} ${lowerLipX + 12} ${lowerLipY - 2} L 68 ${lowerToothY + 18} Q 90 ${floorY + 12} 145 ${floorY + 18} L 185 ${floorY + 26}`}
          fill="none"
          stroke="var(--color-chu)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d={`M 68 ${lowerToothY} L 76 ${lowerToothY} L 76 ${lowerToothY + 14} L 68 ${lowerToothY + 14} Z`}
          fill="var(--color-mat)"
          stroke="var(--color-chu)"
          strokeWidth="1.8"
        />

        {/* Lưỡi (vẽ động theo vị trí đầu lưỡi và độ cao thân lưỡi) */}
        <path
          d={`M 82 ${floorY} Q ${tx - 6} ${ty + 18} ${tx} ${ty} Q ${(tx + bx) / 2} ${Math.min(ty, by) - 6} ${bx} ${by} Q 226 ${by + 16} 230 192 L 188 192 Q 130 ${floorY + 4} 82 ${floorY} Z`}
          fill="var(--color-bang-nhat)"
          stroke="var(--color-bang)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Điểm chạm hoặc khe hẹp */}
        {contact && (
          <circle cx={contact[0]} cy={contact[1]} r="4.5" fill="var(--color-sai)" />
        )}

        {/* Mũi tên lướt lưỡi cho nguyên âm đôi */}
        {glide && (
          <path
            d={`M ${bx} ${by - 4} Q ${(bx + glide.x) / 2} ${Math.min(by, glide.y) - 16} ${glide.x} ${glide.y - 4}`}
            fill="none"
            stroke="var(--color-sai)"
            strokeWidth="2.2"
            strokeDasharray="4 3"
            markerEnd="url(#mui-ten-luot)"
          />
        )}

        {/* Luồng hơi */}
        {mouth.air === "mui" ? (
          <path
            d="M 234 150 Q 232 95 210 66 Q 150 42 52 58"
            fill="none"
            stroke="var(--color-bang)"
            strokeWidth="2"
            strokeDasharray="5 3"
            markerEnd="url(#mui-ten-hoi)"
          />
        ) : mouth.air === "bat-hoi" ? (
          <path
            d="M 46 108 L 16 108"
            fill="none"
            stroke="var(--color-bang)"
            strokeWidth="2.4"
            markerEnd="url(#mui-ten-hoi)"
          />
        ) : mouth.air === "xat" ? (
          <path
            d="M 110 102 Q 72 104 20 110"
            fill="none"
            stroke="var(--color-bang)"
            strokeWidth="2"
            strokeDasharray="4 3"
            markerEnd="url(#mui-ten-hoi)"
          />
        ) : (
          <path
            d="M 190 124 Q 120 104 24 110"
            fill="none"
            stroke="var(--color-bang)"
            strokeWidth="2"
            markerEnd="url(#mui-ten-hoi)"
          />
        )}

        {/* Thanh quản (rung hay không) */}
        <g transform="translate(226, 174)">
          {mouth.voiced ? (
            <>
              <path d="M -8 4 Q -3 -2 2 4 T 12 4" fill="none" stroke="var(--color-bang)" strokeWidth="2.4" />
              <path d="M -8 11 Q -3 5 2 11 T 12 11" fill="none" stroke="var(--color-bang)" strokeWidth="2.4" />
              <text x="16" y="11" fontSize="13" fontWeight="600" fill="var(--color-bang)">Rung</text>
            </>
          ) : (
            <>
              <line x1="-6" y1="8" x2="10" y2="8" stroke="var(--color-chu-phu)" strokeWidth="2.2" />
              <text x="15" y="12" fontSize="13" fill="var(--color-chu-phu)">Không rung</text>
            </>
          )}
        </g>

        {/* Chú thích giải phẫu gọn gàng */}
        <text x="122" y="59" fontSize="13" fill="var(--color-chu-phu)">Vòm miệng</text>
        <text x="8" y="84" fontSize="13" fill="var(--color-chu-phu)">Môi</text>
        <text x="76" y="73" fontSize="13" fill="var(--color-chu-phu)">Lợi</text>
        <text x="146" y="160" fontSize="13" fontWeight="600" fill="var(--color-bang)">Lưỡi</text>
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-chu-phu">
        <span><strong className="font-semibold text-chu">Môi:</strong> {LIP_LABEL[mouth.lips]}</span>
        <span><strong className="font-semibold text-chu">Hàm:</strong> {JAW_LABEL[mouth.jaw]}</span>
        <span><strong className="font-semibold text-chu">Hơi:</strong> {AIR_LABEL[mouth.air]}</span>
      </figcaption>
    </figure>
  );
}
