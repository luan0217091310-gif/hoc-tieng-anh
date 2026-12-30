const ink = "#183b36";
const cream = "#fff1ce";
const amber = "#f0ae4c";

function Crow() {
  return <>
    <path d="M0 158q47-25 110 0t210-5v27H0" fill="#b25c41" />
    <path d="M204 100c-48-32-46 37-5 29" stroke="#904931" strokeWidth="12" fill="none"/>
    <path d="M186 73h62l-9 21c36 36 10 59-3 64h-40q-30-27-1-64Z" fill="#d97849" />
    <ellipse cx="217" cy="74" rx="33" ry="7" fill="#844437"/>
    <path d="M188 115q28 16 59 0m-60 15 12-6 14 10 12-10 12 7 13-7" stroke={cream} strokeWidth="4" fill="none"/>
    <path d="M96 127v25l14 2m10-29 6 23h11" stroke={ink} strokeWidth="5" fill="none"/>
    <path d="M38 136 105 74q4-46 45-28 21 10 8 44-15 65-76 36l-29 18Z" fill="#182f3e"/>
    <path d="M145 85q-13 39-76 34 30-44 76-34" fill="#32546a"/>
    <path d="m158 57 32 10-32 5" fill={amber}/>
    <circle cx="143" cy="60" r="5" fill="white"/><circle cx="145" cy="60" r="2.6" fill={ink}/>
    <g fill="#63564c"><ellipse cx="164" cy="156" rx="10" ry="5"/><ellipse cx="282" cy="148" rx="13" ry="7"/><circle cx="188" cy="64" r="6"/></g>
  </>;
}

function Starfruit() {
  return <>
    <path d="M0 0h211Q114 10 65 70L18 180H0Z" fill="#664638" />
    <path d="M0 39Q4 3 74 5q31-23 67 15-22 32-54 26Q67 81 0 77Z" fill={ink}/>
    <path d="M78 32v55m33-56v26" stroke="#885737" strokeWidth="4"/>
    {[ [77,98], [111,63], [46,65] ].map(([x,y]) =>
      <g key={x} transform={`translate(${x} ${y})`}><path d="M0-20 6-6 21-5 10 5 13 21 0 13-14 21-10 5-21-5-6-6Z" fill={amber}/><circle r="5" fill={cream}/></g>)}
    <path d="M294 35q-16 50-57 50l-17-6q-6-33-53-8l-17 13 36 1q21 50 88 29l40 5-36-22q24-15 16-62" fill="#9a442e"/>
    <path d="M255 95q-12-48-84-69l29 39-21-7q41 44 76 37" fill="#ce6134"/>
    <path d="M233 100q39 3 55-37-2 53-55 37" fill={amber}/>
    <circle cx="184" cy="71" r="3" fill={cream}/>
    <path d="M0 164q45-31 96-15t105-3 119 9v25H0Z" fill="#255f59"/>
  </>;
}

function Lion() {
  return <>
    <path d="M14 106 29 85 16 59 47 55 48 29 78 33 99 9 121 27 155 20 161 47 188 52 176 81 193 107 167 122 164 152 131 147 104 171 81 150 49 160 46 135Z" fill="#a14a2c"/>
    <g fill={amber}>
      <circle cx="65" cy="61" r="17"/><circle cx="144" cy="61" r="17"/>
      <ellipse cx="104" cy="89" rx="53" ry="51"/>
    </g>
    <g fill={ink}><circle cx="81" cy="84" r="5"/><circle cx="127" cy="84" r="5"/></g>
    <g fill={cream}><circle cx="91" cy="110" r="17"/><circle cx="117" cy="110" r="17"/></g>
    <path d="M90 95h28l-14 14Z" fill={ink}/>
    <path d="M256 147q48 23 46-5t-21-6" fill="none" stroke="#6c4343" strokeWidth="4"/>
    <path d="M194 144q65-66 78 8h-63Z" fill="#34455d"/>
    <circle cx="232" cy="119" r="15" fill="#34455d"/><circle cx="232" cy="119" r="9" fill="#e39978"/>
    <circle cx="215" cy="135" r="3" fill="white"/>
    <path d="M199 145v6m6-6v6" stroke={cream} strokeWidth="4"/>
  </>;
}

function Race() {
  return <>
    <path d="M0 139q97-26 203 3l117-11v49H0Z" fill="#d79554"/>
    <g fill={cream}>
      <ellipse cx="90" cy="109" rx="48" ry="26"/><circle cx="122" cy="109" r="22"/>
      <path d="M118 98Q67 46 62 68t56 30Q84 39 104 43t19 54"/>
      <circle cx="45" cy="96" r="12"/>
    </g>
    <path d="M121 106q4 7 12 1" stroke={ink} strokeWidth="3" fill="none"/>
    <path d="M185 134v21m45-20 8 20m-2-22 30-19" stroke={ink} strokeWidth="13"/>
    <circle cx="267" cy="114" r="17" fill="#a0bd63"/><circle cx="272" cy="110" r="3" fill={ink}/>
    <path d="M154 139q51-113 103 0Z" fill="#255643"/>
    <path d="m176 126 8-15 10 15m7-22 6-7 10 8-9 12Zm22 21 7-15 9 15" fill="#9bbf62"/>
    <path d="M298 65v86" stroke={cream} strokeWidth="6"/><path d="M297 66h-40l12 11-12 12h40Z" fill="#be432e"/>
  </>;
}

function Porridge() {
  return <>
    <path d="M0 142h320v38H0Z" fill="#814432"/>
    <path d="M160 103 231 42" stroke="#82452b" strokeWidth="11"/><ellipse cx="233" cy="39" rx="26" ry="14" transform="rotate(-42 233 39)" fill="#995437"/>
    <path d="M89 102Q32 86 78 125h167q40-36-13-24" fill="none" stroke={ink} strokeWidth="10"/>
    <path d="M78 81h163l-19 74H99Z" fill="#b34731"/>
    <path d="m106 128 11 9 10-9 12 9 11-9 12 9 11-9 12 9 11-9 11 9" stroke={amber} strokeWidth="5" fill="none"/>
    <path d="M74 82Q72 59 97 64q12-43 51-10 29-25 46 8 26-18 32 5 38-5 18 33-13 18-17-6-6-18-17-3-16 29-23 2-7-13-23 10t-26-7q-4-16-21-4-14 8-14 28 1 33-19 25-10-6-4-23Z" fill={cream}/>
    <g fill="#f2cd84"><circle cx="102" cy="77" r="5"/><circle cx="134" cy="63" r="7"/><circle cx="164" cy="73" r="4"/><circle cx="207" cy="75" r="6"/></g>
  </>;
}

function Crown({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M-40 0-52-46-19-25 0-62 19-25 52-46 40 0Z" fill={amber}/>
    <path d="M-41-10h82" stroke="#b66433" strokeWidth="5"/>
    <path d="M0-42 8-29 0-19-8-29Z" fill="#ab3e3d"/>
    {[-52,0,52].map(cx => <circle key={cx} cx={cx} cy={cx ? -46 : -62} r="5" fill={cream}/>)}
  </g>;
}

function Pea() {
  return <>
    <path d="M57 88v80m203-80v80M57 153h206" stroke="#673b33" strokeWidth="11"/>
    {["#b14a43",cream,"#215555",cream,"#ad4636"].map((fill,i) => (
      <rect key={i} x={60 + 4 * (i % 3)} y={69 + i * 14} width="193" height="14" rx="7" fill={fill}/>
    ))}
    <circle cx="159" cy="144" r="7" fill="#c8de51" stroke={ink} strokeWidth="2"/>
    <Crown x={162} y={69}/>
    <path d="m272 65-56 110m85-110-56 110m20-95h26m-37 20h27m-38 20h28m-38 20h28m-38 20h27" stroke="#945433" strokeWidth="6"/>
  </>;
}

function Band() {
  return <>
    <path d="M0 132 25 57 52 132H0m250 18 37-91 33 91" fill={ink}/>
    <path d="M86 159V57l70-45 71 45v102" fill="#944630"/>
    <path d="m65 67 91-58 90 58" stroke="#402f36" strokeWidth="13" fill="none"/>
    <path d="M106 63h99v86h-99Z" fill="#ffcf6f"/>
    <path d="M170 63v86m-64-48h99" stroke="#a55034" strokeWidth="6"/>
    <path d="M0 151q78-20 178 0t142-8v37H0Z" fill={ink}/>
    <g fill="#1b3033">
      <path d="M57 132q2-22 46-13l12-30-11-27 20 20 1-23 10 24 22 15-6 9-23-5-6 34H64l-10 17 3-21-16-12Z"/>
      <path d="M76 119v-17l-14-12 23 9h14l5-10 13 8-4 5-8 1-5 16Z"/>
      <path d="M77 98q-5-19 9-21l1-15 8 7 8-6v14l-9 4v17Z"/>
      <path d="M75 63 61 46l17 4q11-24 16-5l10 3-10 3-3 12Z"/>
    </g>
    <path d="M70 133v24m40-24v24" stroke="#1b3033" strokeWidth="7"/>
    <path d="M80 41q-3-13 7-5 7-8 8 7" fill="#b03927"/>
    <g fill={ink}>
      <path d="M242 93V56l28-7v37h-5V60l-18 4v29Z"/>
      <ellipse cx="238" cy="93" rx="9" ry="6"/><ellipse cx="261" cy="86" rx="9" ry="6"/>
    </g>
  </>;
}

function Hood() {
  return <>
    {[0,48,103,216,266,312].map((x,i) => <path key={x} d={`M${x} 0l-25 180h45L${x+8} 0`} fill={i % 2 ? "#16453f" : "#376053"}/>)}
    <path d="M0 180V69l25 27 29-1 22-39 4 52 34 23-15 13-40-6-4 42Z" fill="#182f3e"/>
    <path d="m54 111 17 1-5 6Z" fill={amber}/>
    <path d="M127 180q43-60 90-43l80 43" fill="#d7a273"/>
    <path d="M163 121q37-27 55 48h-76Z" fill="#85292b"/>
    <path d="M144 105q24-84 71-29l-4 27 24 47q-52 4-85-19l23-28Z" fill="#d13e31"/>
    <path d="M164 88q4 34 29 15-8-17-29-15" fill={cream}/>
    <path d="m214 115 15 23m-23-19 4 21" stroke={cream} strokeWidth="3"/>
    <path d="M197 137h42l-6 20h-30Z" fill={amber}/>
  </>;
}

function Slipper() {
  return <>
    <circle cx="104" cy="77" r="65" fill="#a35b34"/>
    <circle cx="104" cy="77" r="57" fill={cream}/>
    {Array.from({length: 12}, (_, i) => <path key={i} d="M104 26v8" transform={`rotate(${i * 30} 104 77)`} stroke="#995436" strokeWidth="4"/>)}
    <path d="M104 40v37l-15-29" stroke={ink} strokeWidth="5" fill="none"/>
    <circle cx="104" cy="77" r="6" fill="#b44136"/>
    <path d="M0 163h320v17H0zm0-19h117v19H0zm0-21h85v21H0z" fill="#423e59"/>
    <path d="M126 146q19-15 55-16l55-62q19 17 12 41l-3 48h-9l-8-44-29 41q-28 13-73 2Z" fill="#8ac5cc" stroke={cream} strokeWidth="4"/>
    <path d="m166 115 5 14 16 4-16 5-5 13-5-13-15-5 15-4ZM251 43l4 11 11 4-11 3-4 11-4-11-11-3 11-4Z" fill="white"/>
  </>;
}

function Horse() {
  return <>
    <path d="M108 155 84 114 104 75 80 87l30-55 43-2 20-22 2 28 62 55-28 26-53-24 29 68Z" fill="#263e49"/>
    <path d="M106 140q8-57 45-85l-26 24 12-29 22-8 9-16 1 18 54 48-14 16-62-30q-12 31 15 71Z" fill="#8aaab0"/>
    <path d="M143 81q78 8 74 37m-23-47-23 28" stroke="#9d3f25" fill="none" strokeWidth="7"/>
    <path d="M162 58l16 9-13 2Z" fill={ink}/>
    <path d="M224 100q36 2 69-62l-5 38 30-24q-4 76-94 48" fill="#cf472d"/>
    <path d="M224 100q39 1 69-18-24 31-69 18" fill={amber}/>
    <path d="M25 180 81 6M68 180 20 0" stroke="#457043" strokeWidth="11"/>
    <path d="M61 78Q97 77 110 39 74 50 61 78M42 81Q0 70 4 37 35 47 42 81M57 143q-23-36-57-31 29 32 57 31M0 180v-18q74-30 149-12t171-13v43Z" fill={ink}/>
  </>;
}

function Mirror() {
  return <>
    <path d="M0 0h320v180H0Z" fill="#522f49"/>
    <path d="M0 0h103Q103 77 35 121l42 59H0ZM320 0h-103q0 77 68 121l-42 59h77Z" fill="#a84241"/>
    <path d="M0 91l49 24m271-24-49 24" stroke={amber} strokeWidth="8"/>
    <ellipse cx="160" cy="91" rx="79" ry="85" fill={amber}/>
    <ellipse cx="160" cy="91" rx="71" ry="77" fill="#8ec3c2"/>
    <path d="m95 83 52-59q13-7 26-3l-76 85Zm27 65 95-90 4 16-87 80Z" fill="#c7e4de"/>
    <Crown x={160} y={113}/>
    <path d="M35 178q34-31 125-16t125 16" fill="#7f3439"/>
  </>;
}

function Flood() {
  return <>
    <path d="M320 0H186q9 25 39 22-2 22 33 18 16 28 62 6" fill="#345363"/>
    <path d="m290 35-22 31m-11-14-26 35m-12-53-22 31m114-5-21 29" stroke="#487083" strokeWidth="4"/>
    <path d="M0 129 78 59l61 57 34-41 72 76-52 29H0Z" fill="#2a5c55"/>
    <path d="m0 175 92-84 12 24 9-6 70 71Z" fill="#9ab358"/>
    <path d="M61 72h34v22H61Z" fill={cream}/>
    <path d="M43 76q21-4 35-26 14 22 35 26Z" fill="#943628"/>
    <path d="M72 94V81h9v13Z" fill={ink}/>
    <path d="M0 180q121-4 155-51 46-69 95-13-48-14-34 17 14 19 51-14l53-36v97Z" fill="#226386"/>
    <path d="M47 180q89-15 118-49 25-33 54-27-57 8-26 50 39 29 127-44v70Z" fill="#4eabb0"/>
    <path d="M99 163q44-11 69-44 32-42 81-4m-23 25q22 5 65-36" stroke={cream} strokeWidth="6" fill="none"/>
  </>;
}

const art: Record<string, [string, () => React.ReactNode]> = {
  qua: ["#f6d594", Crow],
  "cay-khe": ["#b5dbcd", Starfruit],
  "su-tu": ["#f9d799", Lion],
  rua: ["#afdbd1", Race],
  chao: ["#e6b67e", Porridge],
  "hat-dau": ["#8bc1c7", Pea],
  bremen: ["#94b5d0", Band],
  "khan-do": ["#9ab794", Hood],
  "lo-lem": ["#7189a6", Slipper],
  giong: ["#f4c693", Horse],
  "hoang-de": ["#522f49", Mirror],
  "son-tinh": ["#9ac0c3", Flood],
};

export function Cover({ slug }: { slug: string }) {
  const [sky, Picture] = art[slug];
  return (
    <svg className="w-full rounded-khoi" viewBox="0 0 320 180" aria-hidden="true">
      <path fill={sky} d="M0 0h320v180H0z"/>
      <circle cx="247" cy="54" r="34" fill={cream}/>
      <path fill="#73a593" d="M0 106 67 40l86 80 35-27 43 32 89-52v107H0Z" />
      <path fill="#44776d" d="M0 122q47-32 105 0t95 4 120-7v61H0Z"/>
      <Picture/>
    </svg>
  );
}
