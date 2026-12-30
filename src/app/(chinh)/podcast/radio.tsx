import { showIndex, type Level } from "@content/podcast/types.ts";

export function Radio({ level }: { level: Level }) {
  const n = showIndex(level);
  const ink = "#173c37";
  const paper = "#fff4d3";
  return <svg viewBox="0 0 240 160" className="w-full rounded-khoi" aria-hidden="true">
    <path d="M0 0h240v160H0Z" fill={["#ffd586","#a8d6c4","#334f63"][n]}/>
    <circle cx="180" cy="42" r="26" fill={paper}/>
    {n === 0 ? <g>
      <path d="M0 66 40 35l47 36v82H0Z" fill="#b85d3b"/>
      <path d="M0 62 40 31l51 39" fill="none" stroke={ink} strokeWidth="7"/>
      <path fill={paper} d="M10 81h12v18H10zm21 0h12v18H31z"/>
      <path d="M137 149q11-61 52-58 22-33 51-22v90Z" fill="#558260"/>
    </g> : n === 1 ? <g>
      <path d="M0 139V48h50v29h41V35h50v84h46V59h53v92Z" fill="#46746c"/>
      {[8,29,100,121,199,220].map(x => <path key={x} d={`M${x} 68v12m0 9v12m0 9v12`} stroke={paper} strokeWidth="7"/>)}
    </g> : <g>
      <path d="M185 12a29 29 0 0 0 13 56h12V14Z" fill="#334f63"/>
      {[[32,38],[97,22],[158,27],[200,91],[214,64],[20,92]].map(([x,y]) =>
        <path key={x} transform={`translate(${x} ${y})`} d="M0-9 2-2 8 0 2 2 0 9-2 2-8 0-2-2Z" fill={paper}/>)}
    </g>}
    <path d="M0 136h240v24H0Z" fill={ink}/>
    <path d="m154 58-52-45M73 65v-9q0-9 9-9h40q10 0 10 9v10" fill="none" stroke={ink} strokeWidth="6"/>
    <rect x="48" y="58" width="144" height="80" rx="12" fill={["#357468","#c65738","#ce8b43"][n]} stroke={ink} strokeWidth="4"/>
    <circle cx="88" cy="98" r="29" fill={ink}/><circle cx="88" cy="98" r="19" fill="none" stroke={paper} strokeWidth="2"/>
    <circle cx="88" cy="98" r="7" fill={paper}/>
    <path d="M126 80h52" stroke={paper} strokeWidth="12"/><path d="M159 74v12" stroke={ink} strokeWidth="4"/>
    <circle cx="139" cy="110" r="11" fill={paper}/><circle cx="168" cy="110" r="11" fill={ink}/>
  </svg>;
}

export const clock = (time: number) => Math.floor(time / 60) + ":" + String(Math.floor(time % 60)).padStart(2,"0");
