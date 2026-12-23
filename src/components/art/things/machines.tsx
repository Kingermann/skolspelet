import { INK, Wheel } from './parts'

/** JAS 39 Gripen: deltavinge, små nosvingar och en stor fena – på väg uppåt med efterbrännkammaren på. */
export function Gripen() {
  return (
    <>
      <g fill="#ffffff" opacity="0.8">
        <path d="M4 84 q2 -7 9 -5 q4 -7 11 -2 q8 -1 7 7 Z" />
        <path d="M66 18 q2 -5 7 -4 q4 -5 9 -1 q7 -1 6 5 Z" />
      </g>
      <g transform="rotate(16 50 50) translate(-2 0)">
        {/* Eld ur motorn */}
        <path d="M88 47 Q100 46 112 50.4 Q100 55 88 54.4 Z" fill="#ff8a1c" />
        <path d="M88 48.6 Q95 48.4 102 50.6 Q95 53 88 53 Z" fill="#fff1a8" />
        {/* Fenan */}
        <path d="M61 45 L78 23 L87 23 L85 45 Z" fill="#8c9cad" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M80 26 L86 26 L85.4 34 L74.6 34 Z" fill="#74869a" />
        {/* Kroppen */}
        <path d="M-2 51.6 Q10 47 24 45.6 Q31 40.6 39 41 Q46 41.6 50 44 L84 44.4 L89 46.4 L89 55 L84 57.4 L34 58 Q12 56.4 -2 51.6 Z" fill="#a9b8c7" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M6 53.4 Q20 56.8 34 57.2 L84 56.6 L88 54.6 L34 54 Z" fill="#8494a5" />
        <path d="M-2 51.6 Q5 48.6 11 47.6 L11 54.2 Q4 53.4 -2 51.6 Z" fill="#5d6c7d" />
        {/* Huven med piloten */}
        <path d="M23.4 45.8 Q31 40.4 38 41 Q44 41.8 46.4 45 Z" fill="#9fdcff" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="34.4" cy="44" r="2" fill="#ffffff" stroke={INK} strokeWidth="0.8" />
        <path d="M32.6 43.8 L35 43.6" stroke={INK} strokeWidth="1.2" />
        {/* Luftintag, nosvinge och deltavinge */}
        <path d="M37 47.6 L41 47 L41 54.6 L38 54.6 Z" fill="#2c3440" />
        <path d="M42 49.4 L55 56.8 L58 56.6 L53 49 Z" fill="#c3cfdb" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M52 51.4 L78 74 L86 74 L86 52 Z" fill="#bccad7" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M80 53 L85 53 L85 73 L80 73 Z" fill="#94a4b5" />
        <path d="M74.6 74.4 L86 74.4" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M84 45.4 L88 47 L88 54.6 L84 56 Z" fill="#4a525d" />
        {/* Blågul rand på fenan */}
        <path d="M72.4 38 L85.6 38 L85.4 41 L70 41 Z" fill="#006aa7" />
        <path d="M76 38 L79 38 L78 41 L75 41 Z" fill="#fecc02" />
      </g>
    </>
  )
}

/** Marken: täcker kortets nederkant även utanför rutan (kortet klipper). */
const Ground = ({ y = 74, fill }: { y?: number; fill: string }) => <rect x="-20" y={y} width="140" height={150 - y} fill={fill} />

/** Moln med vänstra hörnet i (x, y). */
const Cloud = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${size})`} d="M0 0 q1 -7 8 -6 q4 -7 11 -3 q9 -1 8 9 Z" fill="#ffffff" opacity="0.85" />
)

/** Ett grovt däck med mönster runt om, för jättemaskinerna. */
function BigTyre({ x, y, r, rim }: { x: number; y: number; r: number; rim: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#24232c" stroke={INK} strokeWidth="1.6" />
      <circle r={r - 0.6} fill="none" stroke="#4b4a57" strokeWidth="3.2" strokeDasharray="2.6 2.2" />
      <circle r={r * 0.62} fill="#17161d" />
      <circle r={r * 0.5} fill={rim} stroke={INK} strokeWidth="1.2" />
      <circle r={r * 0.3} fill="#ffffff" opacity="0.3" />
      <circle r={r * 0.16} fill={INK} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} r={r * 0.045} cx={r * 0.39} transform={`rotate(${a})`} fill={INK} />
      ))}
    </g>
  )
}

const BLACKBIRD_HALF = 'M0 -49 Q3.4 -42 4.4 -30 Q8.6 -20 9 -4 L25.6 26 L25.6 33 L7 37 L4 46 L0 48 Z'
const BLACKBIRD_ENGINE = 'M11.4 8 L18.6 8 L19.4 24 L18 42 L12 42 L10.6 24 Z'

/** Halva Blackbird sedd uppifrån (nosen uppåt) – ritas två gånger, en spegelvänd. */
const BlackbirdHalf = ({ flip }: { flip?: boolean }) => (
  <g transform={flip ? 'scale(-1 1)' : undefined}>
    <path d="M12.4 41 L17.6 41 L15 64 Z" fill="#ff8a1c" />
    <path d="M13.6 41 L16.4 41 L15 54 Z" fill="#fff1a8" />
    <path d={BLACKBIRD_HALF} fill="#2c2f3d" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M4.4 -28 Q7.4 -18 7.8 -4 L23 24" fill="none" stroke="#6b7188" strokeWidth="1" strokeLinecap="round" />
    <path d="M15 1 L18.2 9 L11.8 9 Z" fill="#8a90a5" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
    <path d={BLACKBIRD_ENGINE} fill="#3d4153" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M13 12 L12.6 36" stroke="#737a92" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M12.4 37 L17.8 37 L17.6 42 L12.6 42 Z" fill="#14141c" />
    <path d="M15.6 22 L17.8 34 L15.6 36 Z" fill="#565c72" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
  </g>
)

/** SR-71 Blackbird: kolsvart spionplan sett uppifrån, högt uppe där himlen är mörk. */
export function Blackbird() {
  return (
    <>
      <path d="M-20 100 Q50 78 120 100 L120 150 L-20 150 Z" fill="#ffffff" opacity="0.55" />
      <Cloud x={2} y={92} size={1.2} />
      <Cloud x={62} y={96} size={1.4} />
      <g transform="translate(51 45) rotate(38) scale(0.96)">
        <BlackbirdHalf />
        <BlackbirdHalf flip />
        <path d="M-2.8 -49 Q0 -56 2.8 -49 Q4.6 -30 3.8 10 L2.4 46 L-2.4 46 L-3.8 10 Q-4.6 -30 -2.8 -49 Z" fill="#363a4b" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M-2 -37 Q0 -42 2 -37 L2.2 -30 L-2.2 -30 Z" fill="#9fdcff" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
        <path d="M-1.4 -24 L-1.4 30" stroke="#737a92" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </>
  )
}

/** Concorde: smal och vit med nedfälld nos och svängd deltavinge. */
export function Concorde() {
  return (
    <>
      <Cloud x={6} y={30} />
      <Cloud x={70} y={22} size={0.8} />
      <Cloud x={2} y={98} size={1.3} />
      <g transform="rotate(14 50 55) translate(4.5 5) scale(0.91)">
        <path d="M84 57 L102 58.4 L84 60 Z" fill="#ff8a1c" />
        {/* Fenan */}
        <path d="M70 51 Q78 46 86 32 L93 32 L93 52 Z" fill="#e9eef4" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M82.6 37.6 L86 32 L93 32 L93 38 Z" fill="#2f6fd0" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
        {/* Kroppen med spetsig stjärt och nedfälld nos */}
        <path d="M-6 58.6 Q2 52.4 12 50.4 Q18 48.6 26 48.8 L84 49.6 Q98 51 106 54 Q96 56 84 56.6 L20 56.8 Q12 56.4 8 55.4 Q1 57.6 -6 58.6 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 55.2 Q14 56 20 56 L84 55.8 Q94 55.4 102 54.2 L84 53.8 L20 54 Z" fill="#c4cfdc" />
        <path d="M9.6 51.4 Q12 50.4 15 49.8 L15.6 52 L10.4 53 Z" fill="#2a3550" stroke={INK} strokeWidth="0.7" />
        <path d="M24 52.2 L80 52.2" stroke="#2a3550" strokeWidth="1.5" strokeDasharray="1.1 1.7" />
        {/* Vingen */}
        <path d="M30 56 Q44 57 54 63 Q66 73 78 76 L88 76 Q87 64 88 56 Z" fill="#dfe6ee" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M80 57 Q79 66 80 74.6 L86.6 74.8 Q85.6 64 86.6 57 Z" fill="#b7c3d1" />
        {/* Motorerna */}
        <path d="M62 60 L83 60 L85.6 61.4 L85.6 65 L83 66.4 L65 66 Z" fill="#8d9aab" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M62 60 L65 60 L67.6 66 L65 66 Z" fill="#2c3440" />
        <path d="M66 63 L85 63.2" stroke={INK} strokeWidth="0.8" />
      </g>
    </>
  )
}

/** Airbus A380: tjockt plan med två våningar fönster. */
export function AirbusA380() {
  return (
    <>
      <Cloud x={64} y={16} size={1.1} />
      <Cloud x={-4} y={24} size={0.9} />
      <Cloud x={-6} y={94} size={1.7} />
      <Cloud x={58} y={100} size={1.6} />
      <g transform="rotate(-7 50 50)">
        {/* Bortre vingen */}
        <path d="M44 43 L32 25 L38 25 L60 43 Z" fill="#9fb0c2" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        {/* Fenan */}
        <path d="M6 42 L-1 17 L9 17 L25 38 Z" fill="#ff8a3c" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M2.4 21 L9.6 21 L13.6 26.4 L4 26.4 Z" fill="#ffd23f" />
        {/* Kroppen */}
        <path d="M-1 46 Q6 38 24 36 L78 35 Q92 36 100 48 Q103 53 99 57 Q93 63 78 63.6 L34 63.6 Q14 61 -1 49 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M6 53.4 Q18 61 34 62.6 L78 62.6 Q92 62 98.6 56 L60 57 L26 56 Z" fill="#c4d0de" />
        <path d="M91.6 44.6 L97.4 48 L98.4 50.4 L91 49.6 Z" fill="#24304a" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
        {/* Två våningar */}
        <path d="M26 42.6 L70 42.6" stroke="#2f5f94" strokeWidth="2.1" strokeDasharray="1.5 2" />
        <path d="M20 50.4 L79 50.4" stroke="#2f5f94" strokeWidth="2.1" strokeDasharray="1.5 2" />
        <g fill="#eef3f8" stroke={INK} strokeWidth="0.9">
          <rect x="80" y="47.4" width="3.8" height="7.6" rx="1.2" />
          <rect x="35" y="47.4" width="3.8" height="7.6" rx="1.2" />
          <rect x="72" y="39" width="3.4" height="6.6" rx="1.2" />
        </g>
        {/* Stabilisatorn */}
        <path d="M3 47 L-7 56 L0 56 L17 48.6 Z" fill="#dbe4ee" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        {/* Hitre vingen och två av de fyra motorerna */}
        <path d="M62 56 L26 86 L18 87 L36 56 Q48 53 62 56 Z" fill="#d3dde8" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M40 58 L24 83.6 L20.4 84.6 L37.4 57.8 Z" fill="#9fb0c2" />
        {[[45, 66], [32, 77]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 1 L14 -1 Q17 3 14 8.4 L0 7 Z" fill="#ff8a3c" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <ellipse cx="14.2" cy="3.7" rx="1.9" ry="4.7" fill="#2c3440" stroke={INK} strokeWidth="1.1" />
          </g>
        ))}
      </g>
    </>
  )
}

/** Saturn V: jättehög vit raket med svarta rutor som just har lyft från startplattan. */
export function SaturnV() {
  return (
    <>
      {/* Starttornet */}
      <g stroke="#c0392f" strokeWidth="1.6" fill="none">
        <path d="M14 104 L14 14 M26 104 L26 14 M14 14 L26 14" />
        <path d="M14 104 L26 92 L14 80 L26 68 L14 56 L26 44 L14 32 L26 20 M26 104 L14 92 L26 80 L14 68 L26 56 L14 44 L26 32 L14 20" strokeWidth="1" />
        <path d="M26 30 L36 30 M26 48 L35 48" strokeWidth="2.4" />
      </g>
      {/* Eld */}
      <path d="M43 82 Q38 98 45 112 L63 112 Q70 98 65 82 Z" fill="#ff8a1c" />
      <path d="M47 82 Q45 94 50 108 L58 108 Q63 94 61 82 Z" fill="#fff1a8" />
      {/* Rök */}
      <g fill="#ffffff">
        <circle cx="6" cy="112" r="15" /><circle cx="28" cy="107" r="13" /><circle cx="80" cy="107" r="14" /><circle cx="102" cy="111" r="16" />
        <circle cx="54" cy="116" r="14" />
      </g>
      <g fill="#d6dee8">
        <circle cx="16" cy="117" r="10" /><circle cx="40" cy="117" r="9" /><circle cx="70" cy="118" r="10" /><circle cx="92" cy="120" r="10" />
      </g>
      <Ground y={118} fill="#c3cdd9" />
      {/* Räddningstorn, kapsel och de tre stegen – smalast överst */}
      <path d="M54 -9 L54 0" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M54 -1 L58 7 L50 7 Z" fill="#dfe6ee" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M50 7 L58 7 L58 14 L61 22 L47 22 L50 14 Z" fill="#ffffff" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M47 22 L61 22 L61 35 L64.6 40 L43.4 40 L47 35 Z" fill="#ffffff" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="43.4" y="40" width="21.2" height="40" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <g fill="#23242e">
        <rect x="47.6" y="23" width="4.4" height="6" /><rect x="56.4" y="23" width="4.2" height="6" />
        <rect x="44" y="41" width="5" height="7" /><rect x="54" y="41" width="5" height="7" />
        <rect x="44" y="58" width="20" height="2.6" />
        <rect x="49" y="61" width="5" height="9" /><rect x="59" y="61" width="5" height="9" />
      </g>
      <path d="M61.4 41 L64 41 L64 79 L61.4 79 Z" fill="#6d7c90" opacity="0.4" />
      <path d="M46 50 L46 56 M46 71 L46 77" stroke="#c9d3df" strokeWidth="1.6" strokeLinecap="round" />
      {/* Fenor och motorer */}
      <path d="M43.4 70 L36 82 L43.4 80 Z M64.6 70 L72 82 L64.6 80 Z" fill="#e8edf3" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="#4a525d" stroke={INK} strokeWidth="1.2" strokeLinejoin="round">
        <path d="M45.4 80 L49 80 L50 86 L44 86 Z M52.2 80 L55.8 80 L57 86 L51 86 Z M59 80 L62.6 80 L64 86 L58 86 Z" />
      </g>
    </>
  )
}

/** Monstertruck: lila pickup på jättehjul som krossar två skrotbilar. */
export function MonsterTruck() {
  return (
    <>
      <Ground y={82} fill="#b98a5a" />
      <Ground y={96} fill="#99703f" />
      {/* Skrotbilarna */}
      <path d="M30 86 L32 76 L42 73 L52 77 L60 73 L70 72 L78 78 L88 80 L90 88 L30 90 Z" fill="#7fae8f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M36 79 L42 76 L49 79 L47 82 L37 82 Z M62 77 L69 75 L74 79 L72 81 L63 81 Z" fill="#dff2ff" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M52 78 L56 84 L53 89 M42 83 L46 86" fill="none" stroke={INK} strokeWidth="1" strokeLinecap="round" />
      <circle cx="40" cy="89" r="4.4" fill="#24232c" /><circle cx="79" cy="89" r="4.4" fill="#24232c" />
      <g transform="rotate(11 50 50)">
        {/* Fjädring och axlar */}
        <g stroke="#ffd23f" strokeWidth="2.6" strokeLinecap="round">
          <path d="M22 62 L34 48 M22 62 L18 47 M76 62 L64 48 M76 62 L82 47" />
        </g>
        <path d="M22 58 L76 58" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {/* Karossen */}
        <path d="M4 47 L5 37 Q6 34.6 10 34 L28 32 L36 20.6 Q37.4 19 40 19 L56 19 Q58.6 19 59.4 21 L62.6 32 L94 32 L95 47 L88 49 L10 50 Z" fill="#8a3ffc" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M10 36 L29 34 L93 34 L93 36.4 L10 38.6 Z" fill="#b98cff" />
        <path d="M33 31.4 L39 22.6 Q39.8 21.8 41 21.8 L46.4 21.8 L46.4 31.6 Z M49 21.8 L55 21.8 Q56.6 21.8 57 23 L59.4 31.6 L49 31.6 Z" fill="#a9d3ec" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
        {/* Lågor längs sidan */}
        <path d="M6 47.6 Q14 38 24 42 Q22 44 26 45 Q36 36 48 41 Q44 43 50 44.6 Q60 38 74 43 Q58 49 40 48.8 Z" fill="#ff8a1c" />
        <path d="M8 48 Q16 42 22 44.4 Q24 47 30 46 Q38 40.6 44 43 Q46 46 54 46 Q42 49.4 8 48 Z" fill="#ffd23f" />
        <path d="M66 32 L70 21 L73 21 L73 32" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M5.4 38.4 L10 37.6 L10 42 L5 42.6 Z" fill="#fff7d6" stroke={INK} strokeWidth="0.9" />
        <path d="M91 36 L94.4 36 L94.8 42 L91 42 Z" fill="#e8302a" stroke={INK} strokeWidth="0.8" />
        <BigTyre x={20} y={63} r={17} rim="#ffd23f" />
        <BigTyre x={78} y={63} r={17} rim="#ffd23f" />
      </g>
      <g fill="#e0bd8f" opacity="0.9">
        <circle cx="96" cy="92" r="5" /><circle cx="103" cy="86" r="4" /><circle cx="88" cy="96" r="4" />
      </g>
    </>
  )
}

/** Formel 1-bil: platt på marken, stora vingar och skyddsbåge över föraren. */
export function Formel1() {
  return (
    <>
      <Ground y={66} fill="#7cc46a" />
      <Ground y={71} fill="#4d4f5a" />
      <path d="M-20 71 L120 71" stroke="#ffffff" strokeWidth="3" />
      <path d="M-20 71 L120 71" stroke="#e02a2a" strokeWidth="3" strokeDasharray="7 7" />
      <path d="M-20 98 L120 98" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="14 10" opacity="0.6" />
      <g stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
        <path d="M74 44 L98 44 M84 38 L104 38 M64 32 L84 32" />
      </g>
      <ellipse cx="50" cy="86" rx="52" ry="3" fill="#000000" opacity="0.35" />
      {/* Bakvingen */}
      <path d="M89 53 L93 53 L93 76 L88 76 Z" fill="#1c6b66" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M84 49.6 L99 48 L99 60 L86 60 Z" fill="#ffd23f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M86 53 L97.6 52" stroke={INK} strokeWidth="1" />
      {/* Kroppen: låg nos till vänster, luftintag bakom föraren */}
      <path d="M-1 80 Q10 73 26 69.6 L38 67 L44 70 L50 69 L53 57.6 Q54 55.6 57 55.6 L61 56.4 Q74 64 91 68 L92 77 L80 81 L18 82 L4 82 Z" fill="#19b5a5" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M4 79.6 Q14 74.4 27 71.6 L38 69.2 L42 71 Q24 74 12 80 Z" fill="#7ce8dc" />
      <path d="M58 58 Q72 66 90 69.6 L90 71 Q70 69 56 62 Z" fill="#7ce8dc" />
      <path d="M53.6 57.4 L57 57.2 L56 62.6 L52.4 62.6 Z" fill="#15141b" />
      {/* Sidolådan med luftintag */}
      <path d="M46 73 Q60 70 78 74 L80 81 L44 82 Z" fill="#0f7f78" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M46 74 L50 73.4 L49 79 L45 79.4 Z" fill="#15141b" />
      <path d="M30 82.4 L80 81.6 L80 84 L30 84.6 Z" fill="#15141b" />
      <text x="66" y="80" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff" fontFamily="Fredoka, ui-rounded, system-ui">7</text>
      {/* Föraren och skyddsbågen */}
      <circle cx="46" cy="65" r="4.4" fill="#ff6a3c" stroke={INK} strokeWidth="1.3" />
      <path d="M41.8 63.8 L46 63.4 L46 66.4 L42.2 66.6 Z" fill="#17161d" />
      <path d="M34 68.4 Q37 60 45 59.4 L54 60" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36.6 61.6 L37.6 67.4" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {/* Framvingen */}
      <path d="M-4 80 L12 80.6 L14 84.6 L-4 84.6 Z" fill="#ffd23f" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M-4 76 L0 76 L1 84.6 L-4 84.6 Z" fill="#19b5a5" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <Wheel x={23} y={76.4} r={9.4} rim="#ffd23f" spokes={9} />
      <Wheel x={83} y={76} r={10} rim="#ffd23f" spokes={9} />
    </>
  )
}

/** Gruvtruck: gul jättelastbil full av sten, med en människa bredvid. */
export function Gruvtruck() {
  return (
    <>
      <path d="M-20 60 L6 46 L24 58 L52 42 L80 58 L120 44 L120 90 L-20 90 Z" fill="#d9a873" />
      <Ground y={82} fill="#b07d49" />
      <Ground y={95} fill="#94652f" />
      <ellipse cx="54" cy="88" rx="46" ry="3.4" fill="#000000" opacity="0.28" />
      {/* Stenlasset */}
      <path d="M34 28 L40 18 L48 21 L54 12 L64 16 L70 10 L80 18 L90 20 L95 30 Z" fill="#8b8f9c" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M40 19 L46 27 L48 21 M54 13 L58 24 L64 16 M70 11 L74 24 L80 18" fill="none" stroke="#5e6270" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Ram */}
      <path d="M22 62 L90 62 L90 72 L20 72 Z" fill="#3a3b46" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Flaket med skydd över hytten */}
      <path d="M13 25 L37 25 L42 28 L99 28 L95 40 L82 60 L46 60 L38 34 L13 31 Z" fill="#ffc21a" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M48 32 L54 58 M59 32 L64 58 M70 32 L73 58 M81 32 L81 58" stroke="#c98a00" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M41 29.8 L97 29.8" stroke="#ffe48a" strokeWidth="1.8" strokeLinecap="round" />
      {/* Hytt och nos */}
      <path d="M20 37 L36 37 L39 52 L18 52 Z" fill="#ffc21a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M22 39.6 L33.6 39.6 L35.2 47.6 L21 47.6 Z" fill="#a9d3ec" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M8 52 L44 52 L44 66 L8 66 Z" fill="#ffc21a" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8 52 L8 43 M14 52 L14 43 M8 44 L18 44" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M8.8 55 L12 55 L12 63 L8.8 63 Z" fill="#3a3b46" />
      <circle cx="16" cy="56" r="1.8" fill="#fff7d6" stroke={INK} strokeWidth="0.8" />
      {/* Stegen upp till hytten */}
      <path d="M10 66 L10 80 M15 66 L15 80 M10 70 L15 70 M10 74 L15 74 M10 78 L15 78" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <BigTyre x={31} y={72} r={15.6} rim="#ffc21a" />
      <BigTyre x={78} y={72} r={15.6} rim="#ffc21a" />
      {/* Människan */}
      <g stroke={INK} strokeWidth="0.9">
        <path d="M0.8 86 L1.2 78 L4.8 78 L5.2 86" fill="#2f5f94" />
        <rect x="0.4" y="72" width="5.2" height="7" rx="1.4" fill="#ff7a1c" />
        <circle cx="3" cy="69.4" r="2.2" fill="#f0c49a" />
        <path d="M0.4 69 Q0.6 65.8 3 65.8 Q5.4 65.8 5.6 69 Z" fill="#ffd23f" />
      </g>
    </>
  )
}

/** Bagger 288: skovelhjul längst fram, hög mast med vajrar och larvfötter. En liten bil visar storleken. */
export function Bagger288() {
  return (
    <>
      <Ground y={80} fill="#a9774a" />
      <Ground y={93} fill="#7d5430" />
      {/* Slänten som den gräver i */}
      <path d="M-20 44 L2 46 L8 58 L6 70 L14 82 L-20 82 Z" fill="#8a5c34" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M-20 52 L4 53 M-20 64 L7 65" stroke="#5b3a1e" strokeWidth="3" />
      {/* Vajrar */}
      <path d="M20 58 L52 10 L94 38 M38 54 L52 10 M52 10 L78 44 M66 6 L94 38 M66 6 L52 10" fill="none" stroke={INK} strokeWidth="1.1" />
      {/* Masterna */}
      <g stroke={INK} strokeWidth="4.4" strokeLinecap="round"><path d="M56 48 L52 10 M64 46 L66 6" /></g>
      <g stroke="#e84f3c" strokeWidth="2.2" strokeLinecap="round"><path d="M56 48 L52 10 M64 46 L66 6" /></g>
      <path d="M53.6 20 L65 18 M54.6 30 L64.6 28 M55.4 39 L64.2 37 M53.6 20 L64.6 28 L55.4 39" stroke="#e84f3c" strokeWidth="1.4" fill="none" />
      {/* Armen fram till skovelhjulet */}
      <path d="M18 60 L20 55 L56 45 L56 54 Z" fill="#f2f5f8" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M24 57 L28 53.4 L32 55.4 L36 51 L40 53.6 L45 48.6 L48 52" fill="none" stroke="#7d8a99" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Bakre armen med motvikt */}
      <path d="M64 44 L92 36 L92 42 L64 53 Z" fill="#f2f5f8" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M68 50 L72 43 L77 47 L81 40.6 L86 43.6" fill="none" stroke="#7d8a99" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="87" y="33" width="13" height="14" rx="1.6" fill="#e84f3c" stroke={INK} strokeWidth="1.6" />
      <path d="M89.6 35.4 L89.6 44" stroke="#ff9a8a" strokeWidth="1.8" strokeLinecap="round" />
      {/* Maskinhuset */}
      <path d="M46 48 L74 46 L76 64 L46 64 Z" fill="#f6b93b" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <g fill="#a9d3ec" stroke={INK} strokeWidth="0.8">
        <rect x="49" y="51" width="4.6" height="4" /><rect x="56" y="50.6" width="4.6" height="4" /><rect x="63" y="50.2" width="4.6" height="4" />
      </g>
      <path d="M46.6 59 L75.4 58.4" stroke="#c98a00" strokeWidth="1.6" />
      <path d="M52 64 L70 64 L74 72 L48 72 Z" fill="#8d9aab" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Larvfötter */}
      {[32, 52, 72].map((x) => (
        <g key={x}>
          <rect x={x} y="71" width="18" height="10" rx="5" fill="#3a3b46" stroke={INK} strokeWidth="1.6" />
          <path d={`M${x + 5} 76 h0.01 M${x + 9} 76 h0.01 M${x + 13} 76 h0.01`} stroke="#aab4c0" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      ))}
      {/* Skovelhjulet */}
      <g transform="translate(16 61)">
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M-2.6 -13 L-3.8 -19.4 L3.4 -18 L2.6 -13 Z" fill="#aab4c0" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        ))}
        <circle r="13.6" fill="#e84f3c" stroke={INK} strokeWidth="1.8" />
        <circle r="8.6" fill="#ffd8d0" stroke={INK} strokeWidth="1.1" />
        <path d="M-8.6 0 L8.6 0 M0 -8.6 L0 8.6 M-6 -6 L6 6 M-6 6 L6 -6" stroke="#e84f3c" strokeWidth="1.8" />
        <circle r="3" fill="#3a3b46" stroke={INK} strokeWidth="1" />
      </g>
      {/* En vanlig bil */}
      <path d="M91 87 L91.4 84.6 L93.4 84.2 L94.6 82.2 L98.4 82.2 L99.6 84.4 L101 85 L101 87 Z" fill="#2f6fd0" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <circle cx="93.6" cy="87.2" r="1.2" fill={INK} /><circle cx="98.6" cy="87.2" r="1.2" fill={INK} />
    </>
  )
}

/** Shinkansen: vitt snabbtåg med lång, spetsig nos framför ett snöklätt berg. */
export function Shinkansen() {
  return (
    <>
      <path d="M-20 72 L24 26 L36 26 L84 72 Z" fill="#6f8fc4" />
      <path d="M12.8 38 L24 26 L36 26 L48.6 38 L42 36.6 L37 41 L31 36.6 L25 41.4 L20 36.8 Z" fill="#ffffff" />
      <g fill="#ffb7d0">
        <circle cx="86" cy="60" r="9" /><circle cx="97" cy="55" r="10" /><circle cx="106" cy="63" r="9" />
      </g>
      <Ground y={66} fill="#7cc46a" />
      {/* Strömledningen */}
      <path d="M-20 30 L120 22" stroke={INK} strokeWidth="0.9" />
      <path d="M78 24.4 L78 40" stroke={INK} strokeWidth="1.4" />
      {/* Banvallen */}
      <Ground y={86} fill="#9aa1ad" />
      <Ground y={96} fill="#7e8592" />
      <path d="M-20 87 L120 87" stroke={INK} strokeWidth="2.2" />
      {/* Strömavtagaren */}
      <path d="M72 41 L76 34 L82 31 M76 25.6 L86 25" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M82 31 L80.6 25.4" stroke={INK} strokeWidth="1.5" />
      {/* Tåget */}
      <path d="M-4 81 Q-5 77 2 73.4 Q22 63.6 36 52 Q46 42.4 60 41 L122 40 L122 84 L4 84 Q-3 84 -4 81 Z" fill="#ffffff" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M34 55.6 Q46 43.8 60 42.8 L122 41.8 L122 46 L62 47 Q48 48 38 57 Z" fill="#dbe4ee" />
      <path d="M-3.6 80 Q12 74 36 71 L122 69 L122 75.6 L36 77 Q14 78.6 -2.6 82.6 Z" fill="#1f5fc4" />
      <path d="M-2 83.2 Q14 80 36 79 L122 78 L122 84 L4 84 Z" fill="#8494a5" />
      <path d="M36 54 Q43 47.6 50.6 45.4 L51.6 51 Q46 53.6 42 57.4 Z" fill="#20222e" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M42 51.4 L47 48.6" stroke="#a9d3ec" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 69 Q20 65.4 25 62.4 L26.4 65 Q21 68.6 16 70.6 Z" fill="#fff1a8" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <rect x="60" y="51" width="8.4" height="25" rx="1.8" fill="#eef3f8" stroke={INK} strokeWidth="1.1" />
      <rect x="62" y="54.4" width="4.4" height="6.6" rx="1.2" fill="#2a3550" />
      <g fill="#2a3550">
        <rect x="73" y="54" width="7" height="7.4" rx="1.6" /><rect x="83" y="54" width="7" height="7.4" rx="1.6" />
        <rect x="93" y="54" width="7" height="7.4" rx="1.6" /><rect x="103" y="54" width="7" height="7.4" rx="1.6" />
      </g>
      <g stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.8">
        <path d="M4 52 L20 52 M-4 58 L10 58 M8 46 L18 46" />
      </g>
    </>
  )
}

/** Ubåt: under ytan, med torn, periskop, propeller och fiskar runt om. */
export function Ubat() {
  return (
    <>
      {/* Havet: ljusare vid ytan */}
      <path d="M-20 18 q8.75 -5 17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 L120 150 L-20 150 Z" fill="#2f9fd6" />
      <Ground y={52} fill="#2288c2" />
      <Ground y={78} fill="#176ca3" />
      <path d="M-20 18 q8.75 -5 17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0 t17.5 0" fill="none" stroke="#ffffff" strokeWidth="2" />
      {/* Havsbotten */}
      <path d="M-20 104 Q10 95 40 102 Q74 108 120 97 L120 150 L-20 150 Z" fill="#e6c98c" />
      <path d="M8 100 q-4 -7 0 -12 q4 -6 0 -12 M14 100 q4 -6 0 -10 M91 101 q4 -7 0 -12 q-4 -6 0 -11" fill="none" stroke="#2f9a5a" strokeWidth="2.8" strokeLinecap="round" />
      {/* Strålkastarljuset */}
      <path d="M10 60 L-24 48 L-24 82 L10 67 Z" fill="#fff6b8" opacity="0.4" />
      {/* Periskopet och tornet */}
      <path d="M53 36 L53 13 L46 13" fill="none" stroke={INK} strokeWidth="4.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M53 36 L53 13 L46 13" fill="none" stroke="#c7d0db" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M61 36 L61 25" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M42 49 L45 35 Q45.6 33 48 33 L64 33 Q66.4 33 66.8 35 L69 49 Z" fill="#f0503c" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M46 47 L48 36" stroke="#ff9a8a" strokeWidth="2" strokeLinecap="round" />
      <path d="M48 41.4 L60 41.4 L61 44.6 L47 44.6 Z" fill="#a92b1c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {/* Roder och propeller */}
      <path d="M82 54 L92 42 L97 42 L95 58 Z M82 72 L92 84 L97 84 L95 68 Z" fill="#a92b1c" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <g fill="#ffd23f" stroke={INK} strokeWidth="1.3">
        <ellipse cx="101" cy="56" rx="2.4" ry="6.6" /><ellipse cx="101" cy="70" rx="2.4" ry="6.6" />
      </g>
      {/* Skrovet */}
      <path d="M4 63 Q5 48 26 47.4 L70 47.4 Q88 49 101 61 L101 65 Q88 77 70 78.6 L26 78.6 Q5 78 4 63 Z" fill="#f0503c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 68 Q9 78 26 78 L70 78 Q86 76.6 98 67.4 Q80 71.6 66 71.6 L26 71.6 Q12 71 6 68 Z" fill="#a92b1c" />
      <path d="M14 55 Q18 50.8 28 50.8 L58 50.8" fill="none" stroke="#ff9a8a" strokeWidth="2.4" strokeLinecap="round" />
      {[28, 43, 58].map((x) => (
        <g key={x}>
          <circle cx={x} cy="62" r="5" fill="#ffd23f" stroke={INK} strokeWidth="1.4" />
          <circle cx={x} cy="62" r="3.1" fill="#a9e2ff" stroke={INK} strokeWidth="0.9" />
          <path d={`M${x - 1.6} 61.4 q0.6 -1.4 2 -1.4`} stroke="#ffffff" strokeWidth="1" strokeLinecap="round" fill="none" />
        </g>
      ))}
      <circle cx="9.6" cy="62" r="3" fill="#fff6b8" stroke={INK} strokeWidth="1.2" />
      {/* Bubblor och fiskar */}
      <g fill="#ffffff" fillOpacity="0.45" stroke="#ffffff" strokeWidth="0.9">
        <circle cx="93" cy="34" r="2.4" /><circle cx="98" cy="26" r="1.7" /><circle cx="88" cy="28" r="1.4" /><circle cx="20" cy="38" r="1.8" />
      </g>
      <path d="M14 31 q6 -5 12 0 l4 -3 l0 7 l-4 -3 q-6 5 -12 -1 Z" fill="#ffd23f" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M62 91 q-6 -5 -12 0 l-4 -3 l0 7 l4 -3 q6 5 12 -1 Z" fill="#ff9f4a" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <circle cx="17.6" cy="30.8" r="0.8" fill={INK} /><circle cx="58.6" cy="90.8" r="0.8" fill={INK} />
    </>
  )
}

/** Isbrytaren Oden: blått skrov med vitt däckshus som knäcker isen, och en isbjörn som tittar på. */
export function IsbrytarenOden() {
  return (
    <>
      <path d="M-20 60 L0 52 L14 58 L30 49 L50 59 L120 56 L120 80 L-20 80 Z" fill="#d6ecfa" />
      <Ground y={72} fill="#2a78ab" />
      {/* Skrovet */}
      <path d="M8 46 L32 48 L98 48 L98 82 L26 82 Q14 68 8 46 Z" fill="#1d4f91" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M10.6 49.4 L31 51 L97 51 L97 54 L30 54 L12 52.8 Z" fill="#ffd23f" />
      <path d="M17.6 70 Q21 77 26 81 L97 81 L97 70 Z" fill="#143560" />
      <path d="M22 59 L22 64 M19.6 63 Q22 67 24.4 63" fill="none" stroke="#c7d0db" strokeWidth="1.5" strokeLinecap="round" />
      {/* Däckshuset */}
      <path d="M40 48 L40 37 L80 37 L80 48 Z" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M42 37 L43 27 L70 27 L70 37 Z" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M38 27 L40 18 L68 18 L70 27 Z" fill="#ffffff" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M41 25 L42.4 20.4 L66 20.4 L66.6 25 Z" fill="#24304a" />
      <path d="M48 20.4 L48 25 M54 20.4 L54 25 M60 20.4 L60 25" stroke="#ffffff" strokeWidth="1.1" />
      <g fill="#5aa7d6">
        <rect x="46" y="30" width="3.6" height="3.6" rx="0.8" /><rect x="53" y="30" width="3.6" height="3.6" rx="0.8" /><rect x="60" y="30" width="3.6" height="3.6" rx="0.8" />
        <rect x="44" y="40.6" width="3.6" height="3.6" rx="0.8" /><rect x="51" y="40.6" width="3.6" height="3.6" rx="0.8" /><rect x="58" y="40.6" width="3.6" height="3.6" rx="0.8" /><rect x="65" y="40.6" width="3.6" height="3.6" rx="0.8" /><rect x="72" y="40.6" width="3.6" height="3.6" rx="0.8" />
      </g>
      {/* Skorsten, mast och kran */}
      <path d="M72 37 L73 24 L81 24 L82 37 Z" fill="#1d4f91" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M72.8 27.6 L81.4 27.6 L81.6 31 L72.6 31 Z" fill="#ffd23f" />
      <path d="M54 18 L54 5 M48 9 L60 9 M50 13 L58 13" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M90 48 L90 38 L100 30" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M90 48 L90 38 L100 30" fill="none" stroke="#ff8a1c" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      {/* Isen framför, med sprickor */}
      <path d="M-20 72 L14 70 L20 76 L16 82 L24 88 L-20 92 Z" fill="#ffffff" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M-20 92 L24 88 L18 97 L-20 101 Z" fill="#a9d6ef" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M20 76 L10 78 L4 75 M16 82 L6 84" fill="none" stroke="#5aa7d6" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M26 74 L38 70 L42 78 L32 83 Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M46 84 L62 79 L78 84 L74 92 L50 92 Z M82 80 L104 77 L112 88 L88 90 Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M50 92 L74 92 L72 96 L52 96 Z M88 90 L112 88 L110 93 L90 94 Z" fill="#a9d6ef" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      {/* Isbjörnen */}
      <g transform="translate(-6 64) scale(0.85)" stroke={INK} strokeWidth="1.1" strokeLinejoin="round">
        <path d="M1 20 L1 13 Q0 7 6 6.4 L10 6 Q10 3 13 2.6 L14 1.4 L15.6 2.8 Q19 4 19 6.4 L17 8.4 L14 9 L13.6 20 L10.4 20 L10 15 L5 15 L4.6 20 Z" fill="#fff8e6" />
        <circle cx="14.6" cy="5" r="0.5" fill={INK} /><circle cx="18.6" cy="6.2" r="0.6" fill={INK} />
      </g>
    </>
  )
}
