
/**
 * DC och KPop Demon Hunters. Se CharacterArt.tsx för reglerna: bara saker figuren är känd
 * för – aldrig figuren själv eller någon logga.
 */

/** Liten gnistra (fyruddig stjärna) – centrum i (x, y), storlek r. */
function Sparkle({ x, y, r = 4, fill = '#ffffff' }: { x: number; y: number; r?: number; fill?: string }) {
  const s = r * 0.2
  return (
    <path
      d={`M${x} ${y - r} Q${x + s} ${y - s} ${x + r} ${y} Q${x + s} ${y + s} ${x} ${y + r} Q${x - s} ${y + s} ${x - r} ${y} Q${x - s} ${y - s} ${x} ${y - r} Z`}
      fill={fill}
    />
  )
}

/** Åttondelsnot med notfoten i (x, y). Ändra `size` för större eller mindre not. */
function Note({ x, y, size = 1, fill, stroke }: { x: number; y: number; size?: number; fill: string; stroke: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 -1 L3 -13 Q9 -11 9 -5" fill="none" stroke={stroke} strokeWidth="3.6" />
      <ellipse cx="0" cy="0" rx="3.8" ry="2.8" transform="rotate(-20)" fill={stroke} />
      <path d="M3 -1 L3 -13 Q9 -11 9 -5" fill="none" stroke={fill} strokeWidth="1.6" />
      <ellipse cx="0" cy="0" rx="2.8" ry="1.9" transform="rotate(-20)" fill={fill} />
    </g>
  )
}

/** Körsbärsblomma med fem kronblad, centrum i (x, y). */
function Blossom({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-4"
          rx="2.8"
          ry="4"
          transform={`rotate(${angle})`}
          fill="#ffc4da"
          stroke="#d9668f"
          strokeWidth="1"
        />
      ))}
      <circle cx="0" cy="0" r="1.6" fill="#ffd23f" />
    </g>
  )
}

/** Stålmannen: en röd mantel som fladdrar i vinden över en stad, och en liten raket. */
export function SupermanCape() {
  const outline = '#4a0d12'
  return (
    <>
      {/* Staden längst ner */}
      <g fill="#1b2a63" stroke="#0e1638" strokeWidth="1.8" strokeLinejoin="round">
        <rect x="0" y="74" width="14" height="28" />
        <rect x="13" y="64" width="13" height="38" />
        <rect x="26" y="78" width="12" height="24" />
        <rect x="38" y="58" width="12" height="44" />
        <rect x="50" y="70" width="16" height="32" />
        <rect x="66" y="64" width="12" height="38" />
        <rect x="78" y="76" width="10" height="26" />
        <rect x="88" y="68" width="14" height="34" />
      </g>
      <line x1="44" y1="58" x2="44" y2="50" stroke="#0e1638" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="44" cy="49" r="1.6" fill="#ff4d4d" />
      <g fill="#ffd23f">
        <rect x="4" y="79" width="3" height="3" />
        <rect x="16" y="69" width="3" height="3" />
        <rect x="21" y="76" width="3" height="3" />
        <rect x="16" y="84" width="3" height="3" />
        <rect x="41" y="63" width="3" height="3" />
        <rect x="41" y="72" width="3" height="3" />
        <rect x="45" y="80" width="3" height="3" />
        <rect x="54" y="75" width="3" height="3" />
        <rect x="60" y="84" width="3" height="3" />
        <rect x="69" y="69" width="3" height="3" />
        <rect x="70" y="78" width="3" height="3" />
        <rect x="92" y="73" width="3" height="3" />
        <rect x="92" y="82" width="3" height="3" />
      </g>
      {/* Liten raket som susar förbi */}
      <g stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.85">
        <line x1="4" y1="62" x2="16" y2="57" />
        <line x1="8" y1="67" x2="18" y2="63" />
      </g>
      <g transform="translate(28 55) rotate(-22)" strokeLinejoin="round">
        <path d="M-9 -2 L-13 -5 L-13 5 L-9 2 Z" fill="#ff9f1c" />
        <path d="M-8 -4 L-12 -8 L-8 -6 Z M-8 4 L-12 8 L-8 6 Z" fill="#e3262e" stroke={outline} strokeWidth="1.2" />
        <path d="M-9 -4 L4 -4 Q10 -3 11 0 Q10 3 4 4 L-9 4 Z" fill="#ffffff" stroke={outline} strokeWidth="1.4" />
        <path d="M4 -4 Q10 -3 11 0 Q10 3 4 4 Z" fill="#e3262e" stroke={outline} strokeWidth="1.2" />
        <circle cx="-1" cy="0" r="1.8" fill="#7ec8ff" stroke={outline} strokeWidth="0.9" />
      </g>
      {/* Vindstreck */}
      <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <line x1="0" y1="14" x2="12" y2="14" />
        <line x1="2" y1="40" x2="10" y2="40" />
      </g>
      {/* Manteln: smal krage till vänster, vid och vågig ut åt höger */}
      <path
        d="M12 30 L20 22 Q40 12 58 10 Q76 6 92 10 L86 20 L97 28 L86 36 L95 46 Q80 52 66 46 Q50 42 36 44 Q20 44 12 30 Z"
        fill="#e3262e"
        stroke={outline}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Veck som strålar ut från kragen */}
      <g stroke="#b01820" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M24 27 Q50 20 80 22" />
        <path d="M24 32 Q52 32 80 38" />
      </g>
      <path d="M28 19 Q42 13 56 13" stroke="#ff7b7b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Guldknappar i kragen */}
      <circle cx="12" cy="30" r="3" fill="#ffd23f" stroke={outline} strokeWidth="1.5" />
      <circle cx="20" cy="22" r="3" fill="#ffd23f" stroke={outline} strokeWidth="1.5" />
    </>
  )
}

/** Läderlappen: ett gult verktygsbälte med fickor, ett förstoringsglas och ett änterhake-rep. */
export function BatmanBelt() {
  const outline = '#14161a'
  return (
    <>
      {/* Änterhake högst upp till vänster */}
      <g stroke={outline} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12 L22 30" />
        <path d="M22 14 Q12 14 11 24" />
        <path d="M22 14 Q32 14 33 24" />
      </g>
      <g stroke="#c9d1db" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12 L22 30" />
        <path d="M22 14 Q12 14 11 24" />
        <path d="M22 14 Q32 14 33 24" />
      </g>
      <path d="M22 6 L25 13 L19 13 Z" fill="#c9d1db" stroke={outline} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="22" cy="33" r="3.2" fill="none" stroke={outline} strokeWidth="4" />
      <circle cx="22" cy="33" r="3.2" fill="none" stroke="#c9d1db" strokeWidth="2" />
      {/* Repet ner till bältet */}
      <path d="M22 36 Q34 44 22 50 Q10 56 18 64" stroke={outline} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M22 36 Q34 44 22 50 Q10 56 18 64" stroke="#e2c28a" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <path
        d="M22 36 Q34 44 22 50 Q10 56 18 64"
        stroke="#a7834a"
        strokeWidth="3.6"
        fill="none"
        strokeDasharray="1.5 2.5"
      />
      {/* Förstoringsglas */}
      <line x1="75" y1="42" x2="90" y2="57" stroke={outline} strokeWidth="10" strokeLinecap="round" />
      <line x1="75" y1="42" x2="90" y2="57" stroke="#8b5a2b" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="78" y1="44" x2="87" y2="53" stroke="#b07a45" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="63" cy="30" r="16" fill="#cdeeff" fillOpacity="0.85" stroke={outline} strokeWidth="8" />
      <circle cx="63" cy="30" r="16" fill="none" stroke="#c9d1db" strokeWidth="4.5" />
      <path d="M53 26 Q55 19 62 18" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Bältet */}
      <path
        d="M2 60 Q50 70 98 60 L98 76 Q50 86 2 76 Z"
        fill="#f5c518"
        stroke={outline}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M4 63 Q50 72 96 63" stroke="#ffe57a" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Fickor */}
      <g stroke={outline} strokeWidth="2.2" strokeLinejoin="round">
        <rect x="8" y="63" width="14" height="19" rx="3" fill="#e0a800" />
        <rect x="25" y="66" width="14" height="19" rx="3" fill="#e0a800" />
        <rect x="61" y="66" width="14" height="19" rx="3" fill="#e0a800" />
        <rect x="78" y="63" width="14" height="19" rx="3" fill="#e0a800" />
        <path d="M8 69 L22 69 L22 66 Q22 63 19 63 L11 63 Q8 63 8 66 Z" fill="#c48f00" />
        <path d="M25 72 L39 72 L39 69 Q39 66 36 66 L28 66 Q25 66 25 69 Z" fill="#c48f00" />
        <path d="M61 72 L75 72 L75 69 Q75 66 72 66 L64 66 Q61 66 61 69 Z" fill="#c48f00" />
        <path d="M78 69 L92 69 L92 66 Q92 63 89 63 L81 63 Q78 63 78 66 Z" fill="#c48f00" />
      </g>
      <g fill="#ffe57a">
        <circle cx="15" cy="69" r="1.3" />
        <circle cx="32" cy="72" r="1.3" />
        <circle cx="68" cy="72" r="1.3" />
        <circle cx="85" cy="69" r="1.3" />
      </g>
      {/* Spännet – helt slätt */}
      <rect x="41" y="63" width="18" height="17" rx="3" fill="#ffe066" stroke={outline} strokeWidth="2.5" />
      <rect x="45" y="67" width="10" height="9" rx="1.5" fill="#f5c518" stroke={outline} strokeWidth="1.6" />
      <path d="M44 66 L52 66" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
    </>
  )
}

/** Ett rep i fyra lager: glöd, mörk kant, guld och ljusa vridningar. Används av lassot. */
function GoldenRope({ d }: { d: string }) {
  return (
    <>
      <path d={d} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d={d} stroke="#7a4300" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={d} stroke="#ffcf1f" strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <path d={d} stroke="#fff3a8" strokeWidth="2" fill="none" strokeDasharray="2.5 3.5" />
    </>
  )
}

/** Silverarmband: en bred blank ring sedd snett ovanifrån, centrum i (x, y), lutad `tilt` grader. */
function Bracelet({ x, y, tilt }: { x: number; y: number; tilt: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`} fill="none" strokeLinecap="round">
      <ellipse cx="0" cy="0" rx="12" ry="6.5" stroke="#3c424c" strokeWidth="9" />
      <ellipse cx="0" cy="0" rx="12" ry="6.5" stroke="#d8dde3" strokeWidth="6" />
      <path d="M-12 0 A12 6.5 0 0 0 12 0" stroke="#aab3be" strokeWidth="2.4" />
      <path d="M-9 -4.2 A12 6.5 0 0 1 4 -6.4" stroke="#ffffff" strokeWidth="2" />
    </g>
  )
}

/** Wonder Woman: ett lysande guldlasso i öglor med gnistor, och två silverarmband. */
export function WonderWomanLasso() {
  return (
    <>
      {/* Lassots ögla (snaran) som hänger ut till höger */}
      <GoldenRope d="M74 46 Q86 54 82 64" />
      <GoldenRope d="M82 64 Q92 70 88 80 Q82 90 72 84 Q64 78 72 70 Q76 66 82 64" />
      {/* Hoprullade öglor */}
      <GoldenRope d="M50 32 Q76 32 76 42 Q76 52 50 52 Q24 52 24 42 Q24 32 50 32" />
      <GoldenRope d="M50 38 Q74 38 74 47 Q74 58 50 58 Q26 58 26 47 Q26 38 50 38" />
      <GoldenRope d="M50 26 Q74 26 74 35 Q74 45 50 45 Q26 45 26 35 Q26 26 50 26" />
      {/* Gnistor */}
      <Sparkle x={14} y={18} r={5} />
      <Sparkle x={86} y={16} r={6} />
      <Sparkle x={50} y={14} r={3.5} fill="#fff6c2" />
      <Sparkle x={12} y={56} r={3.5} fill="#fff6c2" />
      <Sparkle x={92} y={40} r={3.5} />
      {/* Armbanden */}
      <Bracelet x={22} y={80} tilt={-15} />
      <Bracelet x={44} y={86} tilt={12} />
    </>
  )
}

/** En blixt med fartsvans bakåt (åt vänster). Spetsen pekar nedåt. */
function SpeedBolt({ x, y, size, tail }: { x: number; y: number; size: number; tail: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinecap="round" strokeLinejoin="round">
      <line x1="-2" y1="-3" x2={-tail} y2="-3" stroke="#ff9f1c" strokeWidth="5" opacity="0.85" />
      <line x1="-2" y1="3" x2={-tail * 0.75} y2="3" stroke="#ffe600" strokeWidth="4" opacity="0.9" />
      <line x1="-4" y1="8" x2={-tail * 0.5} y2="8" stroke="#ff9f1c" strokeWidth="3" opacity="0.8" />
      <path d="M2 -12 L12 -12 L6 -2 L13 -2 L-3 16 L1 4 L-6 4 Z" fill="#ffe600" stroke="#6e1200" strokeWidth="2" />
      <path d="M4 -10 L9 -10" stroke="#fffbd0" strokeWidth="1.5" />
    </g>
  )
}

/** Blixten: gula sicksackblixtar med långa fartsvansar och en liten virvel av damm. */
export function FlashBolts() {
  return (
    <>
      {/* Dammvirvel nere till vänster */}
      <g fill="#f0dfbd" stroke="#8a6d45" strokeWidth="1.4">
        <circle cx="10" cy="92" r="5" />
        <circle cx="34" cy="94" r="4" />
        <circle cx="20" cy="96" r="5" />
      </g>
      <g stroke="#f0dfbd" strokeWidth="2.6" fill="none" strokeLinecap="round">
        <path d="M10 88 Q22 84 34 88" />
        <path d="M12 80 Q22 74 32 80 Q22 84 16 80" />
        <path d="M16 72 Q22 68 28 72" />
      </g>
      {/* Blixtarna */}
      <SpeedBolt x={80} y={20} size={1.1} tail={64} />
      <SpeedBolt x={58} y={50} size={2} tail={30} />
      <SpeedBolt x={84} y={74} size={1.1} tail={42} />
      {/* Små gnistor */}
      <Sparkle x={36} y={22} r={3.5} fill="#fff6c2" />
      <Sparkle x={92} y={46} r={3} fill="#fff6c2" />
      <Sparkle x={56} y={88} r={3} fill="#fff6c2" />
    </>
  )
}

/** Aquaman: en gyllene treudd som står i blå vågor, med en liten fisk och bubblor. */
export function AquamanTrident() {
  const outline = '#5a3a00'
  return (
    <>
      {/* Treudden */}
      <g stroke={outline} strokeWidth="2.3" strokeLinejoin="round">
        <rect x="46.5" y="34" width="7" height="58" rx="2" fill="#ffcc33" />
        <path d="M30 18 L30 30 Q30 42 50 42 Q70 42 70 30 L70 18 L64 18 L64 30 Q64 36 50 36 Q36 36 36 30 L36 18 Z" fill="#ffcc33" />
        <rect x="46.5" y="10" width="7" height="28" fill="#ffcc33" />
        <path d="M50 2 L57 12 L43 12 Z" fill="#ffe680" />
        <path d="M33 8 L39 18 L27 18 Z" fill="#ffe680" />
        <path d="M67 8 L73 18 L61 18 Z" fill="#ffe680" />
        <rect x="44" y="44" width="12" height="5" rx="1.5" fill="#e0a000" />
      </g>
      <g stroke="#fff3b0" strokeWidth="1.6" strokeLinecap="round">
        <line x1="49" y1="52" x2="49" y2="66" />
        <line x1="49" y1="14" x2="49" y2="30" />
        <line x1="32.5" y1="20" x2="32.5" y2="28" />
      </g>
      {/* Bubblor */}
      <g fill="#e6f7ff" fillOpacity="0.6" stroke="#ffffff" strokeWidth="1.4">
        <circle cx="20" cy="54" r="3.5" />
        <circle cx="14" cy="44" r="2.5" />
        <circle cx="80" cy="56" r="3" />
        <circle cx="86" cy="46" r="2" />
      </g>
      {/* Vågorna */}
      <path
        d="M0 72 Q8 64 16 72 Q24 80 32 72 Q40 64 48 72 Q56 80 64 72 Q72 64 80 72 Q88 80 96 72 L100 70 L100 100 L0 100 Z"
        fill="#2a7fd4"
        stroke="#0d3a6b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M0 82 Q10 74 20 82 Q30 90 40 82 Q50 74 60 82 Q70 90 80 82 Q90 74 100 82 L100 100 L0 100 Z"
        fill="#48a9f0"
        stroke="#0d3a6b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M4 69 Q8 66 12 68" />
        <path d="M36 69 Q40 66 44 68" />
        <path d="M68 69 Q72 66 76 68" />
        <path d="M14 79 Q18 77 22 79" />
        <path d="M54 79 Q58 77 62 79" />
      </g>
      {/* Liten fisk */}
      <g strokeLinejoin="round" stroke="#5a1a30" strokeWidth="1.6">
        <path d="M66 92 L60 87 L60 97 Z" fill="#ff6fae" />
        <ellipse cx="74" cy="92" rx="9" ry="5.5" fill="#ff8cc0" />
      </g>
      <circle cx="78" cy="90.5" r="1.3" fill="#2a0a14" />
      <path d="M71 89 Q72 92 71 95" stroke="#d94d8a" strokeWidth="1.2" fill="none" />
    </>
  )
}

/** Supergirl: en söt orange katt med liten röd mantel som flyger, med fartstreck och stjärnor. */
export function SupergirlCat() {
  const outline = '#4a2500'
  return (
    <>
      {/* Stjärnor */}
      <Sparkle x={16} y={14} r={5} fill="#ffe14d" />
      <Sparkle x={86} y={14} r={4} fill="#ffe14d" />
      <Sparkle x={88} y={84} r={5} fill="#ffe14d" />
      <Sparkle x={36} y={86} r={3.5} fill="#ffe14d" />
      {/* Fartstreck */}
      <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <line x1="2" y1="56" x2="14" y2="56" />
        <line x1="4" y1="64" x2="20" y2="64" />
        <line x1="8" y1="72" x2="22" y2="72" />
      </g>
      {/* Svansen */}
      <path d="M28 58 Q14 58 12 46 Q11 40 16 40" stroke={outline} strokeWidth="7.5" fill="none" strokeLinecap="round" />
      <path d="M28 58 Q14 58 12 46 Q11 40 16 40" stroke="#ff9f2e" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      {/* Bakbenen */}
      <g fill="#ff9f2e" stroke={outline} strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="30" cy="66" rx="8" ry="4" />
        <ellipse cx="38" cy="69" rx="7" ry="3.5" />
      </g>
      {/* Kroppen */}
      <ellipse cx="48" cy="58" rx="22" ry="11" fill="#ff9f2e" stroke={outline} strokeWidth="2.5" />
      <g stroke="#e07b10" strokeWidth="2.2" strokeLinecap="round">
        <line x1="36" y1="49" x2="38" y2="56" />
        <line x1="44" y1="48" x2="45" y2="55" />
        <line x1="52" y1="48" x2="52" y2="54" />
      </g>
      <ellipse cx="50" cy="64" rx="13" ry="4" fill="#ffd9a8" />
      {/* Framtassarna sträckta framåt */}
      <ellipse cx="80" cy="64" rx="10" ry="4.2" fill="#ff9f2e" stroke={outline} strokeWidth="2" />
      <ellipse cx="86" cy="58" rx="9" ry="4" fill="#ff9f2e" stroke={outline} strokeWidth="2" />
      {/* Manteln fladdrar bakåt */}
      <path
        d="M62 44 Q48 38 36 40 Q24 42 10 32 L14 42 L6 46 Q20 54 34 50 Q48 48 64 54 Z"
        fill="#e3262e"
        stroke="#4a0d12"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M54 45 Q42 43 30 46" stroke="#b01820" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M50 42 Q40 40 30 42" stroke="#ff7b7b" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Huvudet */}
      <path d="M62 36 L60 20 L72 30 Z" fill="#ff9f2e" stroke={outline} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M78 30 L88 20 L88 36 Z" fill="#ff9f2e" stroke={outline} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M63 32 L62 25 L68 30 Z M82 30 L86 25 L86 32 Z" fill="#ffb3c6" />
      <circle cx="74" cy="44" r="14" fill="#ff9f2e" stroke={outline} strokeWidth="2.5" />
      <path d="M70 32 L71 36 M74 31 L74 35 M78 32 L77 36" stroke="#e07b10" strokeWidth="1.8" strokeLinecap="round" />
      {/* Ansiktet */}
      <ellipse cx="69" cy="42" rx="2.4" ry="3.2" fill="#2a1400" />
      <ellipse cx="81" cy="42" rx="2.4" ry="3.2" fill="#2a1400" />
      <circle cx="69.8" cy="40.8" r="0.9" fill="#ffffff" />
      <circle cx="81.8" cy="40.8" r="0.9" fill="#ffffff" />
      <path d="M73.5 47 L76.5 47 L75 49 Z" fill="#ff6f91" stroke="#ff6f91" strokeWidth="1" strokeLinejoin="round" />
      <path d="M72 50 Q73.5 52 75 50 Q76.5 52 78 50" stroke={outline} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="66" cy="48" rx="2.6" ry="1.6" fill="#ff7f6a" opacity="0.6" />
      <ellipse cx="84" cy="48" rx="2.6" ry="1.6" fill="#ff7f6a" opacity="0.6" />
      <g stroke={outline} strokeWidth="1" strokeLinecap="round">
        <line x1="64" y1="48" x2="56" y2="46" />
        <line x1="64" y1="50" x2="56" y2="51" />
        <line x1="86" y1="48" x2="94" y2="46" />
        <line x1="86" y1="50" x2="94" y2="51" />
      </g>
    </>
  )
}

type Point = [number, number]

/** Kvadratiska kurvor (start, kontrollpunkt, slut) som flätan följer – ändra för annan form. */
const BRAID_CURVE: [Point, Point, Point][] = [
  [[2, 16], [28, 2], [44, 20]],
  [[44, 20], [56, 36], [40, 52]],
  [[40, 52], [26, 66], [46, 76]],
  [[46, 76], [66, 86], [88, 75]],
]

/**
 * Flätat band: små blad längs kurvan som lutar åt varannat håll, så att det ser ut som en
 * fläta. Räknas ut här i stället för att skrivas för hand.
 */
function Braid({ fill, shade, outline }: { fill: string; shade: string; outline: string }) {
  const leaves: { x: number; y: number; angle: number; odd: boolean }[] = []
  for (const [[x0, y0], [cx, cy], [x1, y1]] of BRAID_CURVE) {
    const steps = Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.7)
    for (let i = 0; i < steps; i++) {
      const t = i / steps
      const u = 1 - t
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1
      const y = u * u * y0 + 2 * u * t * cy + t * t * y1
      const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx)
      const dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy)
      const odd = leaves.length % 2 === 1
      leaves.push({ x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI + (odd ? 40 : -40), odd })
    }
  }
  const spine = BRAID_CURVE.map(([[x0, y0], [cx, cy], [x1, y1]], i) =>
    `${i === 0 ? `M${x0} ${y0} ` : ''}Q${cx} ${cy} ${x1} ${y1}`,
  ).join(' ')
  return (
    <g strokeLinejoin="round">
      <path d={spine} stroke={outline} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d={spine} stroke={shade} strokeWidth="6.5" fill="none" strokeLinecap="round" />
      {leaves.map(({ x, y, angle, odd }, i) => (
        <ellipse
          key={i}
          cx={x.toFixed(1)}
          cy={y.toFixed(1)}
          rx="5.6"
          ry="3.4"
          transform={`rotate(${angle.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`}
          fill={odd ? shade : fill}
          stroke={outline}
          strokeWidth="1.3"
        />
      ))}
    </g>
  )
}

/** Rumi: en glittrande lila scenmikrofon med noter och ett långt flätat lila band runt. */
export function RumiMicrophone() {
  const outline = '#2e0f40'
  return (
    <>
      {/* Flätan bakom mikrofonen, med en tofs i slutet */}
      <Braid fill="#e7a4ff" shade="#c27be6" outline={outline} />
      <path d="M88 75 L98 66 L96 74 L99 83 Z" fill="#e7a4ff" stroke={outline} strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="85" y="71" width="5" height="8" rx="1.5" transform="rotate(-25 87.5 75)" fill="#ffd23f" stroke={outline} strokeWidth="1.6" />
      {/* Handtaget */}
      <path
        d="M54 46 L64 54 L34 90 Q30 94 26 90 Q24 87 27 84 Z"
        fill="#b157d6"
        stroke={outline}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M56 50 L32 82" stroke="#e7a4ff" strokeWidth="2" strokeLinecap="round" />
      <g fill="#ffffff">
        <circle cx="46" cy="64" r="1.3" />
        <circle cx="40" cy="74" r="1.1" />
        <circle cx="50" cy="68" r="1" />
        <circle cx="34" cy="84" r="1" />
        <circle cx="44" cy="78" r="0.9" />
      </g>
      <Sparkle x={52} y={60} r={2.6} fill="#fff6c2" />
      <Sparkle x={38} y={80} r={2.2} fill="#ffffff" />
      {/* Ringen mellan handtag och huvud */}
      <path d="M50 44 L60 52 L66 46 L56 38 Z" fill="#f2b8ff" stroke={outline} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Mikrofonhuvudet */}
      <circle cx="66" cy="32" r="16" fill="#dcd6e8" stroke={outline} strokeWidth="2.5" />
      <g stroke="#9c8fb3" strokeWidth="1.3" fill="none">
        <path d="M52 26 Q66 22 80 26" />
        <path d="M50 33 Q66 29 82 33" />
        <path d="M52 40 Q66 37 80 40" />
        <path d="M58 18 Q54 32 60 46" />
        <path d="M66 16 Q64 32 66 48" />
        <path d="M74 18 Q78 32 72 46" />
      </g>
      <path d="M57 22 Q62 18 68 18" stroke="#ffffff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* Noter och gnistor */}
      <Note x={84} y={60} fill="#ffffff" stroke={outline} size={1.1} />
      <Note x={20} y={46} fill="#ffe14d" stroke={outline} />
      <Note x={88} y={20} fill="#ffe14d" stroke={outline} size={0.9} />
      <Sparkle x={36} y={34} r={4} />
      <Sparkle x={88} y={40} r={3} />
      <Sparkle x={14} y={70} r={3.5} fill="#fff6c2" />
    </>
  )
}

/** En sneaker från sidan med tån åt höger. 48 × 26 gånger `size`, övre vänstra hörnet i (x, y). */
function Sneaker({ x, y, size }: { x: number; y: number; size: number }) {
  const outline = '#4a1410'
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinejoin="round" strokeLinecap="round">
      {/* Ovandelen */}
      <path
        d="M2 18 L2 6 Q2 0 8 0 L18 0 Q22 7 30 9 L40 12 Q48 14 48 20 Z"
        fill="#ff8a7a"
        stroke={outline}
        strokeWidth="2.3"
      />
      {/* Tåhätta och hälkappa */}
      <path d="M38 12 Q48 14 48 20 L36 20 Q36 15 38 12 Z" fill="#ffffff" stroke={outline} strokeWidth="1.8" />
      <path d="M2 10 Q8 10 9 20 L2 20 Z" fill="#e0533f" stroke={outline} strokeWidth="1.6" />
      {/* Snörning */}
      <g stroke="#ffffff" strokeWidth="1.8">
        <line x1="20" y1="4" x2="24" y2="10" />
        <line x1="24" y1="5" x2="21" y2="10" />
        <line x1="26" y1="7" x2="30" y2="12" />
        <line x1="30" y1="8" x2="27" y2="12" />
      </g>
      {/* Stjärna på sidan och glans */}
      <path
        d="M17 11 L18.2 13.6 L21 13.8 L18.8 15.6 L19.6 18.4 L17 16.8 L14.4 18.4 L15.2 15.6 L13 13.8 L15.8 13.6 Z"
        fill="#ffe14d"
        stroke={outline}
        strokeWidth="0.8"
      />
      <path d="M6 4 Q10 2 14 3" stroke="#ffd1c9" strokeWidth="1.8" fill="none" />
      {/* Sulan */}
      <path d="M0 18 L49 18 Q50 26 44 26 L3 26 Q0 26 0 22 Z" fill="#ffffff" stroke={outline} strokeWidth="2.3" />
      <line x1="4" y1="22" x2="44" y2="22" stroke="#ff8a7a" strokeWidth="1.6" />
    </g>
  )
}

/** Mira: ett par blanka korallfärgade danssneakers med noter och strålkastare. */
export function MiraSneakers() {
  return (
    <>
      {/* Strålkastarljus */}
      <polygon points="12,8 22,4 72,92 26,96" fill="#fff6c2" opacity="0.55" />
      <polygon points="88,8 78,4 28,92 74,96" fill="#fff6c2" opacity="0.55" />
      <g strokeLinejoin="round">
        <rect x="6" y="2" width="16" height="10" rx="2" transform="rotate(-25 14 7)" fill="#3a2a4a" stroke="#1a0f24" strokeWidth="2" />
        <rect x="78" y="2" width="16" height="10" rx="2" transform="rotate(25 86 7)" fill="#3a2a4a" stroke="#1a0f24" strokeWidth="2" />
      </g>
      <circle cx="18" cy="11" r="3" fill="#ffe14d" />
      <circle cx="82" cy="11" r="3" fill="#ffe14d" />
      {/* Skorna */}
      <Sneaker x={3} y={42} size={1.15} />
      <Sneaker x={40} y={64} size={1.15} />
      {/* Noter och glitter */}
      <Note x={44} y={34} fill="#ffffff" stroke="#4a1d5c" size={1.1} />
      <Note x={74} y={44} fill="#ffe14d" stroke="#4a1d5c" />
      <Note x={14} y={88} fill="#ffffff" stroke="#4a1d5c" size={0.9} />
      <Sparkle x={58} y={28} r={3.5} />
      <Sparkle x={30} y={76} r={3} />
      <Sparkle x={92} y={58} r={3} />
    </>
  )
}

/** Zoey: ett uppslaget anteckningsblock med klottrad sångtext, en penna och en liten mikrofon. */
export function ZoeyNotebook() {
  const outline = '#1d2b4a'
  const ink = '#3a4a8a'
  return (
    <>
      <g transform="rotate(-6 42 50)">
        {/* Pärmen bakom */}
        <path d="M4 24 L80 24 L80 82 L4 82 Z" fill="#7b5cd6" stroke={outline} strokeWidth="2.5" strokeLinejoin="round" />
        {/* Sidorna */}
        <path d="M7 26 Q24 22 41 27 L41 80 Q24 75 7 79 Z" fill="#fffdf5" stroke={outline} strokeWidth="2" strokeLinejoin="round" />
        <path d="M43 27 Q60 22 77 26 L77 79 Q60 75 43 80 Z" fill="#fffdf5" stroke={outline} strokeWidth="2" strokeLinejoin="round" />
        {/* Spiralen i mitten */}
        <g fill="none" stroke="#8a93a6" strokeWidth="1.6">
          <ellipse cx="42" cy="32" rx="3" ry="1.6" />
          <ellipse cx="42" cy="42" rx="3" ry="1.6" />
          <ellipse cx="42" cy="52" rx="3" ry="1.6" />
          <ellipse cx="42" cy="62" rx="3" ry="1.6" />
          <ellipse cx="42" cy="72" rx="3" ry="1.6" />
        </g>
        {/* Klottrad text */}
        <g stroke={ink} strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M11 34 q2 -2 4 0 t4 0 t4 0 t4 0 t4 0 t4 0" />
          <path d="M11 42 q2 -2 4 0 t4 0 t4 0 t4 0 t4 0" />
          <path d="M11 50 q2 -2 4 0 t4 0 t4 0 t4 0 t4 0 t4 0" />
          <path d="M11 58 q2 -2 4 0 t4 0 t4 0" />
          <path d="M11 66 q2 -2 4 0 t4 0 t4 0 t4 0 t4 0" />
          <path d="M48 34 q2 -2 4 0 t4 0 t4 0 t4 0 t4 0" />
          <path d="M48 42 q2 -2 4 0 t4 0 t4 0 t4 0 t4 0 t4 0" />
          <path d="M48 50 q2 -2 4 0 t4 0 t4 0" />
        </g>
        {/* Hjärtan */}
        <g fill="#ff5f8f" stroke="#a3204d" strokeWidth="0.8">
          <path d="M31 59 c-1 -3 -5 -2 -4 1 c0.5 2 4 4 4 4 c0 0 3.5 -2 4 -4 c1 -3 -3 -4 -4 -1 Z" />
          <path d="M60 57 c-1.3 -3.5 -6.5 -2.5 -5 1.3 c0.6 2.4 5 5 5 5 c0 0 4.4 -2.6 5 -5 c1.5 -3.8 -3.7 -4.8 -5 -1.3 Z" />
          <path d="M20 72 c-0.8 -2.4 -4 -1.6 -3.2 0.8 c0.4 1.6 3.2 3.2 3.2 3.2 c0 0 2.8 -1.6 3.2 -3.2 c0.8 -2.4 -2.4 -3.2 -3.2 -0.8 Z" />
        </g>
      </g>
      {/* Pennan på högra sidan */}
      <g transform="rotate(40 64 50)" strokeLinejoin="round">
        <rect x="60" y="26" width="8" height="34" rx="2" fill="#ffd23f" stroke={outline} strokeWidth="2" />
        <rect x="60" y="26" width="8" height="6" rx="2" fill="#ff5f8f" stroke={outline} strokeWidth="2" />
        <path d="M60 60 L68 60 L64 70 Z" fill="#ffe2b8" stroke={outline} strokeWidth="2" />
        <path d="M62.8 67 L65.2 67 L64 70 Z" fill={outline} />
        <line x1="62.5" y1="34" x2="62.5" y2="57" stroke="#fff3b0" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Liten handmikrofon */}
      <g strokeLinejoin="round">
        <path d="M82 70 L92 70 L89 96 Q87 98 85 96 Z" fill="#ff5f8f" stroke={outline} strokeWidth="2.2" />
        <rect x="80.5" y="66" width="13" height="5" rx="1.5" fill="#c9d1db" stroke={outline} strokeWidth="2" />
        <circle cx="87" cy="58" r="9" fill="#dfe5ee" stroke={outline} strokeWidth="2.3" />
        <path d="M79 56 Q87 53 95 56 M79 61 Q87 58 95 61 M83 50 Q81 58 84 66 M91 50 Q93 58 90 66" stroke="#8a93a6" strokeWidth="1" fill="none" />
        <path d="M81.5 54 Q84 50 88 50" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
      <Note x={88} y={20} fill="#ffffff" stroke={outline} />
      <Sparkle x={74} y={10} r={3} />
    </>
  )
}

/** Jinu: en svart bredbrättad koreansk hatt (gat) som svävar över en mikrofon, med noter och körsbärsblad. */
export function JinuGat() {
  const rim = '#c9bff0'
  return (
    <>
      {/* Mikrofonen */}
      <g strokeLinejoin="round">
        <path d="M44 72 L56 72 L53 98 L47 98 Z" fill="#1f1b2e" stroke={rim} strokeWidth="1.8" />
        <line x1="47" y1="76" x2="48.5" y2="95" stroke="#4a4466" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="42" y="68" width="16" height="6" rx="2" fill="#e0a040" stroke="#3a2306" strokeWidth="1.8" />
        <circle cx="50" cy="58" r="12" fill="#dcdcea" stroke="#2a2440" strokeWidth="2.3" />
        <path d="M39 54 Q50 50 61 54 M38.5 60 Q50 56 61.5 60 M45 47 Q42 58 46 68 M55 47 Q58 58 54 68" stroke="#8d88a8" strokeWidth="1.1" fill="none" />
        <path d="M42 52 Q45 47 51 47" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Hattbandet med pärlor som hänger under brättet */}
      <path d="M22 36 Q24 58 50 46 Q76 58 78 36" stroke="#7a4a12" strokeWidth="1.4" fill="none" />
      <g fill="#f0b048" stroke="#7a4a12" strokeWidth="0.9">
        <circle cx="23" cy="42" r="1.8" />
        <circle cx="26" cy="48" r="1.8" />
        <circle cx="31" cy="51" r="1.8" />
        <circle cx="37" cy="51" r="1.8" />
        <circle cx="77" cy="42" r="1.8" />
        <circle cx="74" cy="48" r="1.8" />
        <circle cx="69" cy="51" r="1.8" />
        <circle cx="63" cy="51" r="1.8" />
      </g>
      {/* Brättet */}
      <ellipse cx="50" cy="34" rx="44" ry="7" fill="#1b1a24" stroke={rim} strokeWidth="1.8" />
      <ellipse cx="50" cy="34" rx="36" ry="5" fill="none" stroke="#4a4466" strokeWidth="1.2" />
      {/* Kullen – genomskinlig som tagel */}
      <path d="M40 8 Q50 5 60 8 L61 33 Q50 36 39 33 Z" fill="#1b1a24" fillOpacity="0.88" stroke={rim} strokeWidth="1.8" strokeLinejoin="round" />
      <g stroke="#5c5680" strokeWidth="1">
        <line x1="45" y1="7" x2="44.5" y2="34" />
        <line x1="50" y1="6" x2="50" y2="35" />
        <line x1="55" y1="7" x2="55.5" y2="34" />
      </g>
      <path d="M39 29 Q50 32 61 29" stroke="#4a4466" strokeWidth="2.5" fill="none" />
      <path d="M42 11 L42.5 27" stroke="#9d93c8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14 36 Q28 40 44 41" stroke="#8d84b8" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Noter och körsbärsblommor */}
      <Note x={18} y={66} fill="#ffffff" stroke="#1f1b2e" size={1.1} />
      <Note x={80} y={72} fill="#ffc4da" stroke="#1f1b2e" />
      <Blossom x={84} y={56} size={1.1} />
      <Blossom x={12} y={86} />
      <Blossom x={30} y={78} size={0.8} />
      <g fill="#ffc4da" stroke="#d9668f" strokeWidth="0.8">
        <ellipse cx="88" cy="14" rx="2.5" ry="1.5" transform="rotate(30 88 14)" />
        <ellipse cx="10" cy="20" rx="2.5" ry="1.5" transform="rotate(-20 10 20)" />
        <ellipse cx="72" cy="88" rx="2.5" ry="1.5" transform="rotate(50 72 88)" />
        <ellipse cx="66" cy="72" rx="2" ry="1.2" transform="rotate(-40 66 72)" />
      </g>
    </>
  )
}
