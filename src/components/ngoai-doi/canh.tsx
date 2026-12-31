import type { Place } from "@content/ngoai-doi.ts";

const INK = "#173c37", PAPER = "#fff4d3", RED = "#c65738", WOOD = "#c98d56", LEAF = "#46746c";

/** Bức vẽ nơi đang nghe. Vòng sóng nâu là tiếng ồn: mức nào thì hiện bấy nhiêu vòng, mức 0 không có vòng nào. */
export function Scenery({ place, level = 0, className = "" }: { place: Place; level?: number; className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={`block w-full rounded-khoi ${className}`} aria-hidden="true">
      {DRAW[place]}
      <g fill="none" stroke={RED} strokeWidth="6" strokeLinecap="round" transform={AT[place]}>
        {[0, 1, 2, 3].map((n) => <path key={n} d={`M${14 + n * 13} ${-12 - n * 9}q${8 + n * 4} ${12 + n * 9} 0 ${24 + n * 18}`} className="transition-opacity duration-200" opacity={n < level ? 1 : 0} />)}
      </g>
    </svg>
  );
}

/** Chỗ phát ra tiếng ồn trong từng bức vẽ. */
const AT: Record<Place, string> = { "san-bay": "translate(62 44)", "quan-ca-phe": "translate(112 96)", "dien-thoai": "translate(196 92)", "cuoc-hop": "translate(236 92)" };

const person = (x: number, y: number, shirt: string, hair: string) => (
  <g transform={`translate(${x} ${y})`}><path d="M-24 46q0-30 24-30t24 30z" fill={shirt} /><circle r="15" fill="#f0b98d" /><path d="M-15-2q1-15 15-15t15 15q-8-7-15-7t-15 7z" fill={hair} /></g>
);

const DRAW: Record<Place, React.ReactNode> = {
  "san-bay": (
    <>
      <path d="M0 0h320v200H0z" fill="#a9d3e4" /><path d="M0 150h320v50H0z" fill="#e6cfa4" />
      <path d="M96 96q56-26 122-26 16 0 22 11l-5 6q-22 9-52 12l-30 32h-13l12-30-40 1-9 11h-9l5-15z" fill={PAPER} /><path d="M206 78h9m7 0h6" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M80 0v150M250 0v150M0 150h320" stroke={INK} strokeWidth="6" />
      <rect x="262" y="24" width="50" height="58" rx="7" fill={INK} /><path d="M270 38h22m-22 14h16m-16 14h24" stroke="#f5cf4d" strokeWidth="5" strokeLinecap="round" /><path d="M299 38h5m-5 14h5m-5 14h5" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      <path d="M12 34h16l24-15v50L28 54H12z" fill={PAPER} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {person(178, 138, RED, "#5b3216")}<rect x="212" y="146" width="28" height="38" rx="6" fill={LEAF} /><path d="M219 146v-16h14v16" fill="none" stroke={INK} strokeWidth="4" />
      <path d="M0 184h320v16H0z" fill="#d3b27c" />
    </>
  ),
  "quan-ca-phe": (
    <>
      <path d="M0 0h320v200H0z" fill="#ffd586" /><path d="M0 0h320v26H0z" fill={RED} />{[0, 80, 160, 240].map((x) => <path key={x} d={`M${x} 0h40v26a20 12 0 0 1-40 0z`} fill={PAPER} />)}
      <path d="M212 62h94v10h-94zm0 40h94v8h-94z" fill={WOOD} /><path d="M222 46h12v16h-12zm20 4h16v12h-16zm28-6h10v18h-10zM224 86h16v16h-16zm30 4h14v12h-14zm26-6h12v18h-12z" fill={LEAF} />
      <rect x="28" y="74" width="86" height="70" rx="10" fill={INK} /><rect x="38" y="84" width="66" height="18" rx="5" fill={PAPER} /><path d="M58 108h26v8H58z" fill="#9aa9a3" /><path d="M62 122h20v16H66z" fill={PAPER} /><circle cx="48" cy="93" r="4" fill={RED} /><circle cx="62" cy="93" r="4" fill={LEAF} />
      {person(178, 98, LEAF, "#3a2417")}<path d="M163 126h30v30h-30z" fill={PAPER} />
      <path d="M0 144h320v56H0z" fill={WOOD} /><path d="M0 144h320v9H0z" fill="#8d5732" />
      <path d="M236 116h30l-3 28h-24z" fill={PAPER} /><path d="M266 121q13 2 9 11-3 6-11 5" fill="none" stroke={PAPER} strokeWidth="5" /><path d="M245 108q-5-7 0-13m12 13q-5-7 0-13" fill="none" stroke={PAPER} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  "dien-thoai": (
    <>
      <path d="M0 0h320v200H0z" fill="#a8d6c4" /><path d="M0 168q70-34 150-18t170-22v72H0z" fill="#7fb79d" />
      <path d="M268 150l14-92 14 92M273 118h18m-15-24h12" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" /><circle cx="282" cy="52" r="7" fill={RED} />
      <rect x="112" y="18" width="84" height="164" rx="16" fill={INK} /><rect x="120" y="34" width="68" height="126" rx="6" fill={PAPER} />
      {[0, 1, 2, 3].map((n) => <rect key={n} x={126 + n * 9} y={54 - n * 4} width="6" height={6 + n * 4} rx="2" fill={n < 2 ? LEAF : "#d9cba6"} />)}
      <circle cx="154" cy="86" r="17" fill="#f0b98d" /><path d="M137 84q2-18 17-18t17 18q-9-8-17-8t-17 8z" fill="#5b3216" /><path d="M128 126q3-22 26-22t26 22z" fill={RED} />
      <circle cx="140" cy="143" r="10" fill={LEAF} /><circle cx="168" cy="143" r="10" fill={RED} /><path d="M163 143h10m-38 0h10m-5-5v10" stroke={PAPER} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M24 46h58q10 0 10 10v22q0 10-10 10H60l-14 14V88H24q-10 0-10-10V56q0-10 10-10z" fill={PAPER} /><path d="M28 67h9l5-10 7 20 6-14 4 4h16" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "cuoc-hop": (
    <>
      <path d="M0 0h320v200H0z" fill="#efc9a5" /><rect x="92" y="18" width="136" height="66" rx="8" fill={INK} /><path d="M108 66l24-18 22 10 26-26 30 12" fill="none" stroke="#f5cf4d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M108 32h34" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      {person(60, 104, LEAF, "#3a2417")}{person(132, 112, "#ce8b43", "#5b3216")}{person(192, 112, RED, "#8d5732")}
      <rect x="244" y="98" width="46" height="34" rx="5" fill={INK} /><path d="M250 104h34v22h-34z" fill="#a9d3e4" />
      <path d="M22 140q138-20 276 0l14 34H8z" fill={WOOD} /><path d="M8 174h304v10H8z" fill="#8d5732" />
      <path d="M92 148h30l3 13H88zm84 0h30l5 13h-34z" fill={PAPER} /><path d="M236 132h62l6 8h-74z" fill="#9aa9a3" />
    </>
  ),
};
