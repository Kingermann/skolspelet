import { INK } from './parts'

/** Skuggan på marken. */
const Shadow = ({ x = 50, rx = 36 }: { x?: number; rx?: number }) => <ellipse cx={x} cy="93" rx={rx} ry="3.4" fill="#000000" opacity="0.25" />

/** Ett pelarben med tår, från höften (x, y) ner till marken. `w` = bredd upptill. */
function Leg({ x, y, w = 11, fill }: { x: number; y: number; w?: number; fill: string }) {
  const h = w / 2
  return (
    <>
      <path
        d={`M${x - h} ${y + 6} Q${x - h} ${y} ${x} ${y} Q${x + h} ${y} ${x + h} ${y + 6} L${x + h * 0.72} 84 L${x + h * 0.95} 92 L${x - h * 1.05} 92 L${x - h * 0.72} 84 Z`}
        fill={fill} stroke={INK} strokeWidth="1.9" strokeLinejoin="round"
      />
      <g fill="#fffdf0" stroke={INK} strokeWidth="0.7">
        {[-0.72, -0.12, 0.48].map((t) => (
          <ellipse key={t} cx={x + h * t} cy="90.8" rx={h * 0.27} ry="1.7" />
        ))}
      </g>
    </>
  )
}

/** En smal arm eller ett smalt ben: ett tjockt streck med kontur. */
const Limb = ({ d, w, fill }: { d: string; w: number; fill: string }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={w + 3.4} />
    <path d={d} stroke={fill} strokeWidth={w} />
  </g>
)

/** Ett vänligt öga. */
const Eye = ({ x, y, r = 2.4 }: { x: number; y: number; r?: number }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#fff8d8" stroke={INK} strokeWidth="0.9" />
    <circle cx={x - r * 0.25} cy={y} r={r * 0.5} fill={INK} />
  </>
)

/** Tyrannosaurus rex: stort huvud, pyttesmå armar och lång svans. */
export function TRex() {
  const skin = '#c9793a'
  const dark = '#8f4d1f'
  return (
    <>
      <ellipse cx="54" cy="93" rx="32" ry="3.4" fill="#000000" opacity="0.25" />
      {/* Bortre benet och armen */}
      <path d="M62 60 Q72 66 68 74 L66 81 L69 89 L58 90 L57.4 87 L61 85 L59 74 Q55 68 56 60 Z" fill={dark} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Kropp, hals och svans */}
      <path
        d="M34 15 Q43 18 46 28 Q51 36 62 39 Q80 44 98 30 Q95 54 72 63 Q60 71 47 67 Q35 61 33 46 Q32 40 30 36 Z"
        fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round"
      />
      <path d="M33 40 Q36 58 47 65.6 Q55 68.4 62 65.6 Q50 62 44 52 Q40 44 39 37 Z" fill="#f0c48a" />
      {/* Ränder på ryggen */}
      <g fill={dark}>
        <path d="M46.6 29 Q50 35.4 54 36.8 L50 43 Q46.6 37 46.6 29 Z" />
        <path d="M58 38.4 L65 40.4 L60 48 Z" />
        <path d="M70 41.2 L77 41 L72.4 49 Z" />
        <path d="M82 39.6 L88 36.8 L85 44.6 Z" />
      </g>
      {/* Underkäken och munnen */}
      <path d="M9 35 L33 32 L38 42 Q34 47 27 47.6 L13 45.6 Q9.4 43 9 35 Z" fill="#7a1620" />
      <path d="M15 41.4 Q23 38.6 31 42 L30 45 L17 44.6 Z" fill="#f0788a" />
      <path d="M10.4 41.6 Q20 45.4 30 43.4 L37.4 38.4 Q40 43 36 48 Q28 52.4 16 49.6 Q10.6 47.4 10.4 41.6 Z" fill={skin} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <g fill="#fffdf0" stroke={INK} strokeWidth="0.6" strokeLinejoin="round">
        <path d="M12 42.6 l1.6 -4 1.8 5 Z M17 44 l1.6 -3.8 1.8 4.2 Z M22.4 44.5 l1.6 -3.8 1.8 3.6 Z" />
      </g>
      {/* Överkäken och huvudet */}
      <path d="M5 29 Q4.6 20.6 13 18.4 L21 16.6 Q24 11 31 12 Q42 14 42 25 Q42 34 36 38 L30 35.4 L9.4 37 Q5.4 35 5 29 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="#fffdf0" stroke={INK} strokeWidth="0.6" strokeLinejoin="round">
        <path d="M9.6 36.6 l1.9 5 2 -5.1 Z M14.6 36.3 l1.9 5.4 2 -5.6 Z M19.6 35.9 l1.8 4.8 2 -5 Z M24.6 35.5 l1.5 4 1.8 -4.2 Z" />
      </g>
      <circle cx="9.4" cy="24.4" r="1.2" fill={INK} />
      {/* Öga med argt ögonbryn */}
      <circle cx="27" cy="21.4" r="3.5" fill="#ffe14d" stroke={INK} strokeWidth="1" />
      <ellipse cx="26.2" cy="21.6" rx="1" ry="2.4" fill={INK} />
      <path d="M21 17.6 L31.4 17.4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* Liten arm */}
      <path d="M37 50 Q31 50.6 29.4 54.6 L26 54 M29.4 54.6 L27.4 57.8" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37 50 Q31 50.6 29.4 54.6 L26 54 M29.4 54.6 L27.4 57.8" fill="none" stroke={skin} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Främre benet */}
      <path d="M44 56 Q52 47 61 53 Q66 60 60 69 L54 76 L56 87 L57 91.4 L40 91.4 Q39 88.4 43 87.4 L48 86 L45.6 75 Q42 65 44 56 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="#fffdf0" stroke={INK} strokeWidth="0.7">
        <path d="M40 91.6 l1 -3.4 3 3.4 Z M45.4 91.6 l1 -3.4 3 3.4 Z M51 91.6 l1 -3.4 3 3.4 Z" />
      </g>
    </>
  )
}

/** Triceratops: tre horn, näbb och en stor nackkrage. */
export function Triceratops() {
  const skin = '#7fae4e'
  const dark = '#527a2e'
  return (
    <>
      <Shadow x={56} />
      <Leg x={48} y={66} fill={dark} />
      <Leg x={75} y={64} w={12} fill={dark} />
      <path d="M36 46 Q52 36 68 41 Q84 46 89 60 Q93 70 99 76 Q88 78 82 73 Q74 81 60 81 Q42 82 34 72 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M40 74 Q58 82 80 73 Q74 80 60 80.2 Q46 80.6 40 74 Z" fill="#dfe8a8" />
      <g fill={dark}>
        <path d="M54 40 Q58 46 63 40.4 Z M66 41.4 Q70 48 75 44.4 Z M79 48 Q81 55 86.6 54.6 Z" />
        <circle cx="66" cy="55" r="2" /><circle cx="72" cy="60" r="1.5" /><circle cx="61" cy="61" r="1.4" />
      </g>
      <Leg x={83} y={58} w={14} fill={skin} />
      <Leg x={55} y={63} w={12} fill={skin} />
      {/* Kragen med taggar runt kanten */}
      <path d="M30 70 L46 74 L49 67 L54 62 L52 55 L54 48 L49 42 L47 35 L40 34 L34 29 L28 34 Z" fill="#f3e2ad" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M26 66 Q40 76 47 66 Q54 52 46 41 Q38 32 28 36 Z" fill="#e2763b" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <g fill="#ffc15e">
        <ellipse cx="42" cy="46" rx="2.6" ry="3.6" transform="rotate(-30 42 46)" />
        <ellipse cx="45.4" cy="55.4" rx="2.4" ry="3.6" />
        <ellipse cx="42" cy="64.6" rx="2.4" ry="3.2" transform="rotate(30 42 64.6)" />
      </g>
      {/* Bortre hornet */}
      <path d="M25 49 Q21 36 24 25 Q29 36 32 46 Z" fill="#d8cba0" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Ansiktet och näbben */}
      <path d="M34 45 Q41 55 37 66 Q32 74 21 73 L11 74 Q5 74 5 67 Q6 60 13 56 Q20 45 34 45 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M13.4 57 Q6 60 5 67 Q4 74 7.4 77 Q9 73.6 14.4 73.8 Q16 65 13.4 57 Z" fill="#e9d79b" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14.4 69.4 Q22 70.4 27.6 66.6" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 58 Q9 52 10.4 47 Q16 51 18.6 55 Z" fill="#fffdf0" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M22.6 52 Q12 44 9.4 31 Q22 38 31.6 48 Z" fill="#fffdf0" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <Eye x={25.4} y={57} />
    </>
  )
}

/** Stegosaurus: två rader benplattor på ryggen och fyra taggar på svansen. */
export function Stegosaurus() {
  const skin = '#3fa39a'
  const dark = '#246f69'
  // [x, y, storlek, lutning] – plattorna är störst över höften.
  const plates = [[21, 58, 0.5, -38], [28, 51.6, 0.7, -32], [36.4, 45, 0.95, -22], [47, 40.4, 1.2, -8], [59.6, 40.4, 1.3, 8], [71, 45, 1, 20], [80, 49.6, 0.68, 22], [86.6, 52, 0.45, 22]]
  const plate = 'M-5 4 L-7 -7 L0 -18 L7 -7 L5 4 Z'
  return (
    <>
      <Shadow x={52} />
      <g fill="#c95a2b" stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
        {plates.slice(0, -1).map(([x, y, k, a]) => (
          <path key={x} d={plate} transform={`translate(${x + 5.4} ${y - 1}) rotate(${a + 6}) scale(${k * 0.9})`} />
        ))}
      </g>
      <Leg x={36} y={68} w={9} fill={dark} />
      <Leg x={63} y={64} w={11} fill={dark} />
      {/* Bortre taggarna */}
      <path d="M91 53 L90 38 L95 52 Z M95 53 L98 40 L98.6 53 Z" fill="#d8cba0" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M4 71 Q3 66 9 64 Q17 63 24 57 Q38 42 54 42 Q70 44 82 52 Q90 55 99 53 Q92 63 80 66 Q72 80 54 80 Q36 80 27 73 Q18 77 9 75.6 Q5 75 4 71 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M28 72.4 Q38 72 48 75 Q60 76 72 72 Q66 79 54 79 Q38 79 28 72.4 Z" fill="#c9ecd9" />
      <g fill={dark}>
        <circle cx="46" cy="55" r="2" /><circle cx="53" cy="50" r="1.5" /><circle cx="39" cy="60" r="1.6" /><circle cx="57" cy="59" r="1.4" /><circle cx="78" cy="58" r="1.6" />
      </g>
      <Leg x={70} y={56} w={15} fill={skin} />
      <Leg x={42} y={66} w={10} fill={skin} />
      <g fill="#f08a3c" stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
        {plates.map(([x, y, k, a]) => (
          <g key={x} transform={`translate(${x} ${y + 2}) rotate(${a}) scale(${k})`}>
            <path d={plate} />
            <path d="M0 -12 L0 0 M-3 -6 L-2 1 M3 -6 L2 1" stroke="#b9501f" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <path d="M88 57 L84 73 L93 58 Z M93 56.6 L95 72 L97.4 55.4 Z" fill="#fffdf0" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M4.6 72 Q10 72.6 14 70.6" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Eye x={12} y={67.4} r={1.9} />
    </>
  )
}

/** Velociraptor: liten, med fjädrar på armarna och svansen och en krökt klo på foten. */
export function Velociraptor() {
  const skin = '#b5543a'
  const dark = '#7a2f22'
  const cream = '#f4dcb4'
  return (
    <>
      <Shadow x={50} rx={24} />
      {/* Fjädersolfjädern på svansen */}
      <g fill={dark} stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
        <path d="M80 41 Q90 28 98 26 Q97 34 90 40 Z" />
        <path d="M82 43 Q93 45 99 52 Q90 54 81 47 Z" />
        <path d="M80 41 Q92 34 101 38 Q94 45 81 46 Z" fill="#e8a13c" />
      </g>
      {/* Bortre benet */}
      <Limb d="M53 58 L62 68 L56 79 L60 88" w={4} fill={dark} />
      <Limb d="M60 89 L53 90.4" w={2} fill={dark} />
      {/* Kroppen och svansen */}
      <path d="M25 24 Q32 30 33 39 Q42 41 52 42 Q68 45 86 40 L87 44.6 Q70 54 62 58 Q52 66 41 61 Q30 56 27 44 Q25 38 20 36 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 37 Q27 40 29 48 Q34 58 44 61 Q50 62 55 60 Q42 56 36 47 Q32 40 26 36 Z" fill={cream} />
      <g fill={dark}>
        <path d="M46 41.6 L52 42.4 L48 48 Z M57 43.2 L63 43.6 L59 49 Z M68 43.6 L74 43 L70 48 Z" />
      </g>
      {/* Huvudet med fjädertofs */}
      <path d="M28 20 L39 13 L34 21 L42 20 L34 26 L39 29 L29 30 Z" fill="#e8a13c" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M6 32 L23 32 L27 35 Q22 39.6 14 38 L7 36 Z" fill={skin} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M2 28 Q3 24.6 9 24 L16 21.6 Q22 15.4 29 18.6 Q34 23 31 30 Q28 34.4 22 33 L4 32.6 Q1.8 31 2 28 Z" fill={skin} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M6 32.6 l1 2.6 1.2 -2.6 Z M10 32.7 l1 2.8 1.2 -2.8 Z M14 32.8 l1 2.6 1.2 -2.6 Z M18 33 l1 2.4 1.2 -2.4 Z" fill="#fffdf0" stroke={INK} strokeWidth="0.5" />
      <circle cx="5.4" cy="27.4" r="0.9" fill={INK} />
      <circle cx="21.6" cy="24" r="2.8" fill="#ffe14d" stroke={INK} strokeWidth="1" />
      <ellipse cx="21" cy="24.2" rx="0.8" ry="2" fill={INK} />
      <path d="M17.4 20.6 L25 21" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Främre benet, med den stora klon */}
      <Limb d="M44 66 L38 77 L42 87" w={3.6} fill={skin} />
      <path d="M41 50 Q52 47 57 55 Q57 64 48 70 L41 71 Q37 60 41 50 Z" fill={skin} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Limb d="M42 88 L32 90 M42 88 L37 91" w={2.4} fill={skin} />
      <path d="M38.6 86.6 Q33 85.6 33 79.6 Q37.4 81 41 85.4 Z" fill="#fffdf0" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      {/* Armen med vingfjädrar */}
      <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
        <path d="M34 47 Q48 52 60 50 Q52 58 36 53 Z" fill="#e8a13c" />
        <path d="M31 50 Q43 57 55 58 Q44 64 30 55 Z" fill={dark} />
        <path d="M27 53 Q36 62 47 65 Q35 68 25 57 Z" fill="#e8a13c" />
      </g>
      <Limb d="M35 47 L27 54 L20 53" w={2.8} fill={skin} />
      <path d="M20.6 51 L15 50 M20 53 L14.4 54 M20.6 55 L16.6 58" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    </>
  )
}

/** Brachiosaurus: lång hals rakt upp och framben som är längre än bakbenen. */
export function Brachiosaurus() {
  const skin = '#7f9fc0'
  const dark = '#56738f'
  return (
    <>
      <Shadow x={56} />
      <Leg x={47} y={56} w={10} fill={dark} />
      <Leg x={68} y={64} w={11} fill={dark} />
      <path
        d="M4 13 Q3 9 9 8.4 Q11 3.6 16.4 4 Q23 5 23.4 12 Q26 30 36 42 Q46 46 60 50 Q78 54 86 66 Q91 75 99 80 Q88 82 79 73 Q72 80 58 77 Q40 77 33 66 Q25 52 20 36 Q16 24 15 18 Q8 19 5.4 16.6 Z"
        fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round"
      />
      <path d="M17 20 Q19 36 26.6 50 Q33 64 38 69.6 Q48 76 60 76 Q48 70 41 60 Q28 44 22 20 Z" fill="#dbe8f3" />
      <g fill={dark}>
        <path d="M24.6 20 L20.6 24 L26.4 26 Z M27 28 L23.4 32 L30.6 34 Z M31 36 L28 40.6 L37 42 Z" />
        <circle cx="58" cy="57" r="2.2" /><circle cx="66" cy="60" r="1.6" /><circle cx="52" cy="54" r="1.5" /><circle cx="78" cy="65" r="1.8" />
      </g>
      <Leg x={75} y={60} w={13} fill={skin} />
      <Leg x={40} y={52} w={13} fill={skin} />
      <path d="M5 14.4 Q10 16 14 13.8" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="9.6" cy="10" r="0.8" fill={INK} />
      <Eye x={16} y={9.6} r={2} />
      {/* Ett blad i munnen */}
      <path d="M5 15 Q-1 14 -2 20 Q4 21 6 16 Z" fill="#4caf50" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
    </>
  )
}

/** Ankylosaurus: låg och bred, med pansarplattor, taggar och svansklubba. */
export function Ankylosaurus() {
  const skin = '#c39a4a'
  const dark = '#85642a'
  return (
    <>
      <Shadow x={48} rx={38} />
      <Leg x={34} y={74} w={10} fill={dark} />
      <Leg x={62} y={74} w={10} fill={dark} />
      {/* Svansen och klubban */}
      <path d="M66 60 Q80 62 89 54 L92 59 Q82 73 66 74 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M85 54 Q82 46 88 43 Q97 41 100 49 Q102 59 94 62 Q88 62 85 54 Z" fill={dark} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M88 48 Q91 45 95 47" stroke="#d9bb7a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M22 62 Q26 48 46 46 Q66 46 74 60 Q76 74 66 80 Q46 86 28 80 Q21 74 22 62 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Pansaret */}
      <path d="M20 65 Q22 45 46 42 Q70 43 77 63 Q62 69 48 69 Q32 70 20 65 Z" fill="#8c6a33" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="#f0dca0" stroke={INK} strokeWidth="1.2" strokeLinejoin="round">
        <path d="M27 51 L27 42.6 L33 46.6 Z M38 44.6 L40 36 L45 42.6 Z M50 42.6 L54 34.6 L57.6 43.8 Z M62 46 L68 39.6 L69 50 Z" />
        <ellipse cx="33" cy="53" rx="4" ry="3" /><ellipse cx="44.4" cy="50.6" rx="4.2" ry="3" /><ellipse cx="56" cy="51.6" rx="4.2" ry="3" /><ellipse cx="66.4" cy="56.6" rx="3.8" ry="2.8" />
        <ellipse cx="29" cy="61" rx="3.6" ry="2.6" /><ellipse cx="39.4" cy="60" rx="4" ry="2.8" /><ellipse cx="50.4" cy="60" rx="4" ry="2.8" /><ellipse cx="60.4" cy="61.4" rx="3.6" ry="2.6" />
        <path d="M24 65.4 L24 74 L31 67.4 Z M36 68 L38 77 L44 69 Z M49 69 L52.6 77.6 L57 68.4 Z M62 67.4 L68 74.6 L70.4 65 Z" />
      </g>
      <Leg x={70} y={72} w={11} fill={skin} />
      <Leg x={30} y={74} w={11} fill={skin} />
      {/* Huvudet med hjälm och horn bak */}
      <path d="M22 58 L30 50 L28 62 Z M21 73 L30 79 L26 68 Z" fill="#f0dca0" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M4 68 Q5 58 15 56.4 Q25 56 27 65 Q27 75 18 77 Q9 78.6 5 75 Q3 72 4 68 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 62 Q10 56.6 16 56.4 Q24 56 26.4 62.4 Q18 65 7 62 Z" fill="#8c6a33" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M4.6 73 Q11 75 16.4 72.4" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="6.8" cy="67.6" r="0.9" fill={INK} />
      <Eye x={14.6} y={66.6} r={2.1} />
    </>
  )
}

/** Spinosaurus: krokodilnos, stort segel på ryggen – och en fisk på gång. */
export function Spinosaurus() {
  const skin = '#3d8fae'
  const dark = '#1f5f7a'
  return (
    <>
      <Shadow x={56} rx={32} />
      <Limb d="M64 66 L69 76 L64 88" w={6} fill={dark} />
      <Limb d="M64 89.6 L57 90.4" w={3} fill={dark} />
      {/* Seglet */}
      <path d="M36 44 Q38 20 52 12 Q68 10 76 28 Q79 38 78 49 Z" fill="#f08a3c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g stroke="#b9501f" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M42 42 Q43 30 47 21 M49 42 Q49 28 53 16 M56 43 Q56 28 59 15.6 M63 44 Q64 30 66 19 M70 45 Q71 36 72 27" />
      </g>
      {/* Kropp och svans med fena */}
      <path d="M72 46 Q88 38 100 40 Q99 58 78 62 Z" fill="#f08a3c" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M29 28 Q35 32 36 42 Q54 41 70 45 Q86 50 99 46 Q92 60 76 63 Q62 72 47 67 Q33 62 29 48 Q26 42 22 38 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M24 39 Q29 46 32 54 Q40 66 52 67.4 Q60 67.6 65 65 Q50 62 42 54 Q35 46 30 37 Z" fill="#d6eef2" />
      <g fill={dark}>
        <path d="M44 42.4 L51 42.4 L47.6 49 Z M56 43 L63 44 L59 50.4 Z M68 45.4 L75 47 L70.6 53 Z M80 48.4 L86 48.8 L82 54 Z" />
      </g>
      {/* Fisken */}
      <path d="M3 44 Q0 38 4 35 Q12 34 13 42 Q12 48 8 50 L11 56 L4 53.6 L-1 57 L2 49.6 Z" fill="#ffd23f" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      {/* Käkarna: lång och smal nos */}
      <path d="M5 36 L25 37 L30 41 Q24 45.4 15 42.4 L6 40 Z" fill={skin} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M-1 32 Q-1 28 4 28 L16 26.6 Q20 20.6 27 21.6 Q35 24 34 32 Q31 39 24 37.6 L3 36.6 Q-1 35.4 -1 32 Z" fill={skin} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M2 36.4 l1 3.2 1.4 -3 Z M6 36.6 l1 3.6 1.4 -3.4 Z M10.4 36.8 l1 3 1.4 -2.8 Z M14.6 37 l1 3 1.4 -2.8 Z M19 37.2 l1 2.6 1.3 -2.4 Z" fill="#fffdf0" stroke={INK} strokeWidth="0.5" />
      <path d="M17 26.4 Q18.6 20.6 23 21.8 L23 25 Z" fill="#f08a3c" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="24.6" cy="27.6" r="2.6" fill="#ffe14d" stroke={INK} strokeWidth="1" />
      <ellipse cx="24" cy="27.8" rx="0.8" ry="1.9" fill={INK} />
      <circle cx="11" cy="29.6" r="0.9" fill={INK} />
      {/* Arm med stora klor */}
      <Limb d="M38 55 L34 65 L26 67" w={4} fill={skin} />
      <path d="M26 65 L19 65 M25.6 67.4 L19 70 M27 69 L23 74" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Främre benet */}
      <path d="M50 58 Q58 52 65 59 Q67 67 61 73 L55 78 L57 87 L58 91.4 L43 91.4 Q42 88.6 46 87.6 L50 86.4 L47.6 77 Q46 66 50 58 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M43 91.6 l1 -3.2 2.8 3.2 Z M48 91.6 l1 -3.2 2.8 3.2 Z M53 91.6 l1 -3.2 2.8 3.2 Z" fill="#fffdf0" stroke={INK} strokeWidth="0.7" />
    </>
  )
}

/** Parasaurolophus: den långa ihåliga kammen bakåt – och en ton på väg ut. */
export function Parasaurolophus() {
  const skin = '#d98a3d'
  const dark = '#9c4f1f'
  return (
    <>
      <Shadow x={56} />
      <Leg x={60} y={60} w={11} fill={dark} />
      <Limb d="M44 62 L41 76 L42 89" w={4} fill={dark} />
      {/* Kammen */}
      <path d="M20 21 Q34 8 54 10.6 Q59 12.6 55 16.4 Q42 18 32 30 Z" fill="#d8432e" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M28 21 Q38 13.6 51 13.4" fill="none" stroke="#ff9a7a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M31 26 Q38 32 39 42 Q48 41 58 43 Q74 47 98 40 Q94 56 76 63 Q64 74 50 72 Q35 69 31 56 Q28 46 24 38 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M26 39 Q30 46 33 56 Q38 68 52 71 Q60 71 66 68 Q50 64 43 54 Q38 44 32 36 Z" fill="#fbe3b6" />
      <g fill={dark}>
        <path d="M46 42 L52 42.4 L49 50 Z M57 43.4 L63.6 44.6 L59.6 52 Z M69 45.4 L76 45.4 L71 52.4 Z M81 44.6 L87.6 43.4 L83 50 Z" />
      </g>
      {/* Huvudet med anknäbb */}
      <path d="M3 37.6 Q3 33.6 9 32.6 L15 29 Q19 19 28 20 Q37 23 35 32 Q32 40 23 40.6 L12 42 Q4 42.6 3 37.6 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M10.4 32.2 Q3 33 2.6 37.6 Q2.6 43.4 11.6 42.4 Q13.6 37 10.4 32.2 Z" fill="#f1d08c" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11 38.6 Q17 39.4 21 36.4" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Eye x={24} y={28} r={2.6} />
      {/* Toner */}
      <g fill={INK} stroke={INK} strokeLinecap="round">
        <ellipse cx="68" cy="18" rx="2.6" ry="2" transform="rotate(-20 68 18)" />
        <path d="M70.2 17 L70.2 7 Q75 8.6 75 12.6" strokeWidth="1.5" fill="none" />
        <ellipse cx="82" cy="28" rx="2.2" ry="1.7" transform="rotate(-20 82 28)" />
        <path d="M83.8 27 L83.8 18.6 Q88 20 88 23.6" strokeWidth="1.3" fill="none" />
      </g>
      <Limb d="M39 60 L34 74 L36 88" w={4.6} fill={skin} />
      <Limb d="M36 89.6 L32 90.4" w={3} fill={skin} />
      <path d="M56 56 Q66 50 73 58 Q75 67 68 74 L64 79 L65 87 L66 91.6 L51 91.6 Q51 88.4 55 87.4 L58 86 L56 77 Q51 66 56 56 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M54.6 91 L55.4 88.8 M58.6 91 L59.2 88.8" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
    </>
  )
}

/** Diplodocus: jättelång och låg, med en svans som en piska. */
export function Diplodocus() {
  const skin = '#9b7fc0'
  const dark = '#6c5290'
  return (
    <>
      <Shadow x={50} rx={30} />
      <Leg x={42} y={68} w={8.6} fill={dark} />
      <Leg x={58} y={66} w={9.4} fill={dark} />
      <path
        d="M-3 23.4 Q-4 19.4 2 18 Q8 16 11.4 20.4 Q15 27 20 36 Q30 54 42 56.6 Q50 53 60 56 Q72 60 80 54 Q92 44 90 30 Q88 21 80 22 Q90 16 94 29 Q98 48 84 62 Q76 70 68 70 Q60 80 50 78.6 Q38 78 34 70 Q22 60 14.6 44 Q9 32 6.4 26.4 Q-1 27.6 -3 23.4 Z"
        fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round"
      />
      <path d="M9.6 31.6 Q17 48 27 60 Q34 67 38 72 Q46 78 54 77 Q46 71 40 66 Q26 56 11.4 30 Z" fill="#e6daf4" />
      {/* Små taggar längs ryggen */}
      <g fill="#ffb84d" stroke={INK} strokeWidth="1" strokeLinejoin="round">
        <path d="M13.6 24 L18 23.6 L16.2 29 Z M17.8 32 L22.4 31.6 L20.8 37 Z M23.4 41.6 L28 40.6 L27 46 Z M30.4 50 L35 48 L35 53.4 Z M39.6 57.2 L43 52.4 L46 55.6 Z M50 55 L54 50.4 L56.6 55.2 Z M61.6 56.6 L66 52.8 L68 57.8 Z M73 57.6 L76.2 52 L79.4 54.8 Z" />
      </g>
      <g fill={dark}>
        <circle cx="50" cy="63" r="2" /><circle cx="56" cy="61" r="1.5" /><circle cx="45" cy="62" r="1.4" /><circle cx="74" cy="63.4" r="1.6" /><circle cx="83" cy="57" r="1.3" />
      </g>
      <Leg x={64} y={63} w={11.6} fill={skin} />
      <Leg x={37} y={67} w={9.6} fill={skin} />
      <path d="M-2.2 23.4 Q1 24.4 4 23" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <Eye x={5.4} y={20.4} r={1.6} />
      {/* Svansen viner */}
      <g fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.85">
        <path d="M76 17 Q80 12.6 86 13.4 M73 24 Q72 20 73.6 17" />
      </g>
    </>
  )
}

/** Pachycephalosaurus: på två ben, med tjock kupol och knoppar runt huvudet. */
export function Pachycephalosaurus() {
  const skin = '#4faf7c'
  const dark = '#2b7550'
  return (
    <>
      <Shadow x={52} rx={26} />
      <Limb d="M58 62 L67 73 L61 88" w={5.6} fill={dark} />
      <Limb d="M61 89.6 L54 90.4" w={3} fill={dark} />
      <path d="M34 26 Q42 32 42 42 Q52 43 62 47 Q78 51 98 42 Q94 57 76 62 Q64 72 51 69 Q38 65 35 53 Q32 45 27 41 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M29 42 Q34 48 37 55 Q42 66 53 68.6 Q60 69 65 66 Q52 63 46 53 Q42 44 35 38 Z" fill="#e4f3c8" />
      <g fill={dark}>
        <path d="M49 43 L56 44.6 L51.6 51 Z M61 47 L68 48.8 L63 55 Z M73 49 L80 48.4 L75 55 Z M84.6 47.6 L90 45.6 L86 52 Z" />
      </g>
      {/* Huvudet */}
      <path d="M7 35 Q7 31 13 29 L18 26 L38 26 Q42 32 38 38 Q32 44 22 42.4 L11 40.6 Q7 39 7 35 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 28 Q17 14 29 12.4 Q41.6 13 41 27 Q35 23.6 28 26 Q22 26.4 16 28 Z" fill="#f0b254" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M22.6 20.6 Q24.6 17 29 16.4" fill="none" stroke="#ffe3a8" strokeWidth="2.6" strokeLinecap="round" />
      <g fill="#fff0c4" stroke={INK} strokeWidth="1.1">
        <circle cx="40.6" cy="25.4" r="2.6" /><circle cx="41.6" cy="30.6" r="2.4" /><circle cx="39.6" cy="35.4" r="2.2" /><circle cx="35.4" cy="28.6" r="1.8" />
        <path d="M9.6 30.6 L9 26.6 L13 28.8 Z M13.6 28.6 L13.6 24.4 L17.4 26.8 Z" strokeLinejoin="round" />
      </g>
      <path d="M8 37 Q16 38.6 22 36" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="26" cy="32" r="2.7" fill="#ffe14d" stroke={INK} strokeWidth="1" />
      <circle cx="25.4" cy="32.2" r="1.2" fill={INK} />
      <path d="M21.6 28.6 L30 29.4" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <Limb d="M42 54 L35 60 L30 58 M35 60 L32 64" w={2.8} fill={skin} />
      <path d="M50 57 Q58 50 66 58 Q69 66 62 73 L56 78 L58 87 L59 91.4 L43 91.4 Q42.6 88.4 46.6 87.4 L51 86 L48.4 77 Q46 66 50 57 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M43 91.6 l1 -3.2 2.8 3.2 Z M48.4 91.6 l1 -3.2 2.8 3.2 Z M53.8 91.6 l1 -3.2 2.8 3.2 Z" fill="#fffdf0" stroke={INK} strokeWidth="0.7" />
    </>
  )
}

/** Pteranodon: en flygödla som glider fram med utbredda vingar och lång kam. */
export function Pteranodon() {
  const skin = '#c76b7e'
  const dark = '#8c3f52'
  const wing = '#f2a59a'
  return (
    <>
      <g fill="#ffffff" opacity="0.85">
        <path d="M80 22 q2 -5 7 -4 q4 -5 9 -1 q7 -1 6 5 Z" />
        <path d="M2 14 q2 -5 7 -4 q4 -5 9 -1 q7 -1 6 5 Z" />
      </g>
      {/* Bortre vingen */}
      <path d="M42 48 Q32 32 40 18 Q52 6 72 0 Q64 12 64 24 Q60 38 56 50 Z" fill="#d98379" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M43 47 Q35 32 42 19.6 Q54 7 71 0.8" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
      {/* Benen */}
      <Limb d="M68 60 L80 66 L86 65 M67 63 L77 71 L83 71" w={2.2} fill={dark} />
      {/* Kroppen */}
      <path d="M32 44 Q42 42 54 48 Q66 53 75 62 Q62 68 48 63 Q36 59 30 52 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M33 53 Q46 62 64 63 Q56 65.6 47 62 Q38 58 33 53 Z" fill="#fbe0d2" />
      {/* Främre vingen: skinnet är fäst i ett enda jättelångt finger */}
      <path d="M44 50 Q54 58 62 58 Q72 60 82 52 Q88 42 99 32 Q100 58 86 78 Q78 88 70 95 Q70 82 62 72 Q54 62 44 56 Z" fill={wing} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" transform="rotate(8 44 52)" />
      <path d="M44 52 Q58 66 66 78 Q70 86 70 95" fill="none" stroke={dark} strokeWidth="3.2" strokeLinecap="round" transform="rotate(8 44 52)" />
      {/* Huvud: tandlös näbb framåt och kam bakåt */}
      <path d="M22 36 Q34 24 52 22 Q44 34 32 44 Z" fill="#ffb84d" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M-2 58 Q8 44 20 37 Q28 33 33 40 Q36 48 30 51 Q18 51 -2 58 Z" fill={skin} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M-2 58 Q8 44 17 38.8 Q21 44 19 50.6 Q8 53 -2 58 Z" fill="#ffd98a" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M0 56.6 Q10 48.6 22 46.6" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      <Eye x={25.4} y={41.6} r={2.4} />
    </>
  )
}

/** Mosasaurus: en havsödla med paddlar och svansfena, under vattenytan. */
export function Mosasaurus() {
  const skin = '#2f6f9f'
  const dark = '#1b4568'
  return (
    <>
      {/* Havet täcker hela kortet under ytan – även bakom namnet */}
      <path d="M-30 12 Q-20 7 -10 12 T10 12 T30 12 T50 12 T70 12 T90 12 T110 12 T130 12 L130 160 L-30 160 Z" fill="#3fb0d8" />
      <path d="M-30 58 Q10 50 50 58 T130 58 L130 160 L-30 160 Z" fill="#2389b8" />
      <path d="M-30 12 Q-20 7 -10 12 T10 12 T30 12 T50 12 T70 12 T90 12 T110 12 T130 12" fill="none" stroke="#e6f8ff" strokeWidth="2" />
      <g fill="#ffffff" opacity="0.14">
        <path d="M20 14 L32 14 L5 160 L-24 160 Z M56 14 L64 14 L57 160 L36 160 Z" />
      </g>
      {/* Småfiskar som flyr */}
      <g fill="#ffd23f" stroke={INK} strokeWidth="1" strokeLinejoin="round">
        <path d="M4 34 Q8 29.6 13 34 L17 31 L17 37 L13 34 Q8 38.4 4 34 Z" />
        <path d="M18 24 Q21 20.6 25 24 L28.4 21.6 L28.4 26.4 L25 24 Q21 27.4 18 24 Z" />
      </g>
      {/* Bortre paddlarna */}
      <path d="M46 62 Q50 74 60 78 Q60 68 55 60 Z M70 54 Q76 62 84 63 Q82 55 77 50 Z" fill={dark} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Svansfenan */}
      <path d="M84 34 Q86 22 97 16 Q95 28 95 35 Q99 44 102 54 Q90 50 84 42 Z" fill={dark} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      {/* Munnen */}
      <path d="M8 50 L32 54 L30 66 L10 68 Z" fill="#7a1620" />
      <path d="M14 62 Q22 58 30 61 L29 66 L15 66.6 Z" fill="#f0788a" />
      <path d="M5 66 Q16 67.6 32 57 Q40 60 38 67 Q28 75.6 13 73.4 Q6 72 5 66 Z" fill="#cfe6f2" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 67 l1.6 -4 2 4 Z M13 66.8 l1.6 -4 2 3.4 Z M18.4 65.4 l1.4 -3.8 2.2 2.6 Z M23.8 63 l1 -3.4 2.2 1.8 Z" fill="#fffdf0" stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
      {/* Kroppen */}
      <path d="M2 48 Q2 44 9 42 Q22 34 36 38 Q50 38 62 40 Q76 42 89 34 L92 40 Q82 54 66 58 Q52 68 36 67 Q33 62 31 57 L7 52.6 Q2 51.6 2 48 Z" fill={skin} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M33.6 60 Q50 62 64 55 Q76 51 85 44.6 Q78 53 66 57 Q52 66.6 36.6 66 Z" fill="#cfe6f2" />
      <g fill={dark}>
        <path d="M34 38 L42 38.4 L38 45 Z M47 39 L55 39.6 L50.6 46.4 Z M60 40 L68 41 L63.4 47 Z M73 41 L80 39.4 L76 45.4 Z" />
      </g>
      <path d="M7 52.4 l1.4 4.6 2.2 -4 Z M12.4 53.4 l1.4 4.6 2.2 -4 Z M18 54.4 l1.4 4.2 2.2 -3.6 Z M23.6 55.4 l1.2 3.4 2.2 -3 Z" fill="#fffdf0" stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
      <circle cx="8" cy="46" r="1" fill={INK} />
      <circle cx="24" cy="45.6" r="3" fill="#ffe14d" stroke={INK} strokeWidth="1" />
      <ellipse cx="23.4" cy="45.8" rx="0.9" ry="2.1" fill={INK} />
      <path d="M18.8 42 L28.4 41.8" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Främre paddlarna */}
      <path d="M37 58 Q46 56 48 62 Q48 76 38 86 Q32 78 34 66 Z" fill={skin} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M63 53 Q70 50 72 55 Q74 66 68 74 Q61 68 61 59 Z" fill={skin} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <g fill="none" stroke="#ffffff" strokeWidth="1.1" opacity="0.85">
        <circle cx="10" cy="24" r="1.6" /><circle cx="14" cy="17.6" r="1.1" /><circle cx="54" cy="24" r="2" /><circle cx="58" cy="18" r="1.2" /><circle cx="80" cy="76" r="1.8" />
      </g>
    </>
  )
}
