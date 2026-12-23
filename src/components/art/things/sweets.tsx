import { INK } from './parts'

/** Piggelin: smal grön isglass med vridna räfflor. */
export function Piggelin() {
  const body = 'M38 66 L36 24 Q36 6 50 6 Q64 6 64 24 L62 66 Q50 70 38 66 Z'
  return (
    <g transform="rotate(10 50 50)">
      <path d="M46 64 L54 64 L54 92 Q50 97 46 92 Z" fill="#f0cf96" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M51.6 69 L51.6 90" stroke="#cfa462" strokeWidth="1.4" strokeLinecap="round" />
      <clipPath id="piggelin-body">
        <path d={body} />
      </clipPath>
      <path d={body} fill="#4cc552" />
      <g clipPath="url(#piggelin-body)">
        {[-2, 10, 22, 34, 46, 58, 70].map((y) => (
          <g key={y}>
            <path d={`M30 ${y + 12} Q52 ${y + 10} 70 ${y - 4}`} stroke="#2a9438" strokeWidth="3" fill="none" />
            <path d={`M30 ${y + 15.4} Q52 ${y + 13.4} 70 ${y - 0.6}`} stroke="#93ea8c" strokeWidth="1.8" fill="none" />
          </g>
        ))}
        <path d="M57 0 L70 0 L70 72 L56 72 Q61 40 57 0 Z" fill="#1f7a30" opacity="0.28" />
      </g>
      <path d="M41.6 24 Q41.6 13 48 11" stroke="#eaffea" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d={body} fill="none" stroke={INK} strokeWidth="2.2" />
      {/* Droppar */}
      <path d="M41 70 q-2.6 4 0 5.6 q2.6 -1.6 0 -5.6 Z M60 71 q-2.2 3.6 0 5 q2.2 -1.4 0 -5 Z" fill="#4cc552" stroke={INK} strokeWidth="1" />
      <g fill="#ffffff" opacity="0.95">
        <path d="M22 26 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" />
        <path d="M78 44 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3 Z" />
      </g>
    </g>
  )
}

/** Några vita gnistor runt godiset. Varje punkt är [x, y, storlek]. */
function Sparkles({ at }: { at: [number, number, number][] }) {
  return (
    <g fill="#ffffff" opacity="0.95">
      {at.map(([x, y, r]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`} />
      ))}
    </g>
  )
}

const Shadow = ({ rx = 38, y = 92 }: { rx?: number; y?: number }) => <ellipse cx="50" cy={y} rx={rx} ry="3.4" fill="#7a2f55" opacity="0.22" />

const Stick = () => (
  <>
    <path d="M45.5 64 L54.5 64 L54.5 92 Q50 97 45.5 92 Z" fill="#f0cf96" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M52 70 L52 90" stroke="#cfa462" strokeWidth="1.4" strokeLinecap="round" />
  </>
)

/** Pinnglass med en tugga tagen uppe till höger. `layers` = färgerna innanför överdraget, inifrån tuggan och utåt. */
function BittenBar({ id, coat, layers, children }: { id: string; coat: string; layers: [string, number][]; children: React.ReactNode }) {
  const bite = 'M46 6 Q45 16 53 17.6 Q53 26.6 62 26.4 Q63 35 76 35'
  const body = 'M27 60 L27 28 Q27 7 46 6.4 Q45 16 53 17.6 Q53 26.6 62 26.4 Q63 34.6 73 35 L73 60 Q73 69 64 69 L36 69 Q27 69 27 60 Z'
  return (
    <g transform="rotate(8 50 50)">
      <Stick />
      <clipPath id={id}>
        <path d={body} />
      </clipPath>
      <path d={body} fill={coat} />
      <g clipPath={`url(#${id})`}>
        {children}
        {layers.map(([color, width]) => (
          <path key={width} d={bite} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" />
        ))}
      </g>
      <path d={body} fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  )
}

/** 88:an: vanilj och ischoklad under ett knaprigt täcke av nötkrokant. */
export function AttioAttan() {
  const crumbs: [number, number, number][] = [
    [32, 22, 20], [38, 14, 70], [36, 31, 45], [32, 41, 10], [41, 40, 80], [48, 34, 30], [34, 52, 60], [43, 50, 15], [51, 46, 50],
    [59, 44, 5], [67, 46, 75], [39, 62, 35], [48, 59, 85], [57, 55, 25], [65, 58, 55], [31, 62, 0], [55, 65, 65], [68, 66, 20], [41, 24, 5],
  ]
  return (
    <>
      <BittenBar id="attioattan-body" coat="#d9953f" layers={[['#a5642a', 22], ['#6e3d20', 18.5], ['#fff3d2', 12]]}>
        <path d="M62 0 L80 0 L80 80 L60 80 Q67 40 62 0 Z" fill="#9c5c1a" opacity="0.3" />
        {crumbs.map(([x, y, a], i) => (
          <rect key={`${x}-${y}`} x={x - 2.2} y={y - 1.6} width="4.4" height="3.2" rx="1" transform={`rotate(${a} ${x} ${y})`} fill={i % 3 === 0 ? '#ffe0a0' : i % 3 === 1 ? '#a8661c' : '#f4bd66'} />
        ))}
      </BittenBar>
      <Sparkles at={[[14, 34, 5.5], [86, 56, 4.5]]} />
    </>
  )
}

/** Magnum: tjock blank choklad som har spruckit runt tuggan, med vaniljglass inuti. */
export function Magnum() {
  return (
    <>
      <BittenBar id="magnum-body" coat="#5b2e18" layers={[['#8a4b28', 21], ['#fff3d2', 17], ['#fffaf0', 7]]}>
        <path d="M62 0 L80 0 L80 80 L60 80 Q67 40 62 0 Z" fill="#2e1409" opacity="0.4" />
        <path d="M33 56 L33 29 Q33.4 17 41 13.4" stroke="#c98a5e" strokeWidth="3" fill="none" strokeLinecap="round" />
        <g fill="none" stroke="#2e1409" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M44 27 L41 33 L43.4 38 L40 44" />
          <path d="M53 36 L51 43 L55 48" />
          <path d="M65 44 L62.6 50 L66 55" />
        </g>
      </BittenBar>
      {/* Chokladflisor som lossnat */}
      <g fill="#5b2e18" stroke={INK} strokeWidth="1.2" strokeLinejoin="round">
        <path d="M76 14 l7 -2 1 6 -5 2 Z" />
        <path d="M84 28 l4 1 -1 5 -5 -2 Z" />
        <path d="M66 6 l4 -2 2 4 -4 2 Z" />
      </g>
      <Sparkles at={[[14, 40, 5.5], [88, 62, 4]]} />
    </>
  )
}

/** Cornetto: rånstrut med vaniljglass, chokladsås och hackade nötter. */
export function Cornetto() {
  return (
    <g transform="rotate(12 50 50)">
      <clipPath id="cornetto-cone">
        <path d="M27 42 L73 42 L52.4 95 Q50 98 47.6 95 Z" />
      </clipPath>
      <path d="M27 42 L73 42 L52.4 95 Q50 98 47.6 95 Z" fill="#e3a654" />
      <g clipPath="url(#cornetto-cone)">
        <g stroke="#b06f25" strokeWidth="1.5">
          {[-40, -28, -16, -4, 8, 20, 32, 44, 56, 68].map((d) => (
            <g key={d}>
              <line x1={d + 10} y1="40" x2={d + 50} y2="100" />
              <line x1={90 - d} y1="40" x2={50 - d} y2="100" />
            </g>
          ))}
        </g>
        <path d="M62 40 L76 40 L50 100 Z" fill="#8a4f12" opacity="0.28" />
      </g>
      <path d="M27 42 L73 42 L52.4 95 Q50 98 47.6 95 Z" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Glassen i tre varv */}
      <g fill="#fff6dc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M25 44 Q20 32 32 30 L68 30 Q80 32 75 44 Q71 49 66 46 Q61 51 55 47 Q49 51 44 47 Q38 51 33 46 Q28 48 25 44 Z" />
        <path d="M31 32 Q27 21 38 20 L62 20 Q73 21 69 32 Q50 38 31 32 Z" />
        <path d="M38 21.6 Q37 12 47 11 Q50 5 55 3.4 Q54 8 58 11 Q64 13 62 21.6 Q50 25.6 38 21.6 Z" />
      </g>
      <path d="M31 39 Q50 43.6 69 38" stroke="#ecd7a4" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Chokladsås */}
      <path d="M41 13.6 Q47 11.4 50 7.4 Q51.6 11.4 58 13 Q63 15 66 23 Q70 26 69.4 33 Q67 37.6 64.6 32 Q62.6 28.4 60.6 31 L60 37 Q57.6 41 55.4 37 L55 29 Q52 26 49.6 29 L49 33.4 Q46.6 37 44.4 33 L44 27.6 Q41 25.6 39.4 29 L38.6 34 Q35.6 37 33.6 32 Q33 25 37 21 Q38 16 41 13.6 Z" fill="#5b2e18" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M43 16.6 Q40 19 39.6 22.6" stroke="#c98a5e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <g fill="#f2c069" stroke="#8a4f12" strokeWidth="0.7">
        <rect x="48" y="14" width="4.4" height="3" rx="1" transform="rotate(20 50 15)" />
        <rect x="55" y="19" width="4.4" height="3" rx="1" transform="rotate(-30 57 20)" />
        <rect x="45" y="21" width="4.4" height="3" rx="1" transform="rotate(60 47 22)" />
        <rect x="61" y="25" width="4.4" height="3" rx="1" transform="rotate(10 63 26)" />
        <rect x="37" y="25" width="4" height="2.8" rx="1" transform="rotate(-15 39 26)" />
      </g>
    </g>
  )
}

/** Twister: limeis och ananasglass i en spiral, med röd jordgubbsis som sticker upp i mitten. */
export function Twister() {
  const body = 'M36 66 L35 25 Q36 17 43 16 L57 16 Q64 17 65 25 L64 66 Q50 71 36 66 Z'
  return (
    <>
      <g transform="rotate(10 50 50)">
        <Stick />
        {/* Jordgubbskärnan */}
        <path d="M42 22 L42 13 Q43 5 50 5 Q57 5 58 13 L58 22 Z" fill="#f0436a" stroke={INK} strokeWidth="2.2" />
        <path d="M46 16 L46 12.6 Q46.4 9.6 49 9" stroke="#ffb3c4" strokeWidth="2" fill="none" strokeLinecap="round" />
        <clipPath id="twister-body">
          <path d={body} />
        </clipPath>
        <path d={body} fill="#fff4c4" />
        <g clipPath="url(#twister-body)">
          {[-6, 10, 26, 42, 58, 74].map((y) => (
            <g key={y}>
              <path d={`M28 ${y + 14} Q52 ${y + 13} 72 ${y - 4} L72 ${y + 4} Q52 ${y + 21} 28 ${y + 22} Z`} fill="#9bd832" />
              <path d={`M28 ${y + 22} Q52 ${y + 21} 72 ${y + 4}`} stroke="#5e9c12" strokeWidth="1.6" fill="none" />
              <path d={`M28 ${y + 15.6} Q52 ${y + 14.6} 72 ${y - 2.4}`} stroke="#d4f58a" strokeWidth="1.4" fill="none" />
            </g>
          ))}
          <path d="M57 0 L70 0 L70 74 L56 74 Q61 40 57 0 Z" fill="#6a7a10" opacity="0.22" />
        </g>
        <path d="M40.6 32 L40.8 25 Q41.4 21.6 45 21.4" stroke="#ffffff" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d={body} fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <Sparkles at={[[18, 30, 5.5], [82, 50, 4.5]]} />
    </>
  )
}

/** En skumbil: mjuk, rund och i en enda färg. */
function FoamCar({ x, y, fill, dark, light, tilt = 0 }: { x: number; y: number; fill: string; dark: string; light: string; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} 25 15)`}>
      <path d="M4 25 Q0 24 1 18 Q2 13 9 12.4 L13 11.6 Q15 2 23 1.6 L33 1.6 Q41 2 43 11.6 Q50 13 50 19 Q50 25 46 25.4 Q44 30.4 38.6 30.4 Q33 30.4 31.4 26 L20 26 Q18 30.4 12.8 30.4 Q7 30.4 4 25 Z" fill={fill} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 11 Q18 5.4 23.6 5 L26 5 L26 11.4 Z M29 5 L33 5 Q37.6 5.4 39 11.2 L29 11.4 Z" fill={dark} />
      <circle cx="12.8" cy="24.6" r="3.6" fill={dark} />
      <circle cx="38.6" cy="24.6" r="3.6" fill={dark} />
      <path d="M5 17.4 Q7 15.4 12 15" stroke={light} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M20 17 L43 17" stroke={light} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  )
}

/** Ahlgrens bilar: tre skumbilar i rosa, vitt och grönt. */
export function AhlgrensBilar() {
  return (
    <>
      <Shadow y={90} rx={42} />
      <FoamCar x={24} y={10} fill="#a9dd9a" dark="#74b566" light="#dcf7d2" tilt={-8} />
      <FoamCar x={2} y={36} fill="#fffaf2" dark="#e3d3c4" light="#ffffff" tilt={5} />
      <FoamCar x={46} y={59} fill="#ff9dbf" dark="#e0668f" light="#ffd6e4" />
      <g fill="#ffffff" stroke="#e79ab8" strokeWidth="1">
        <circle cx="14" cy="82" r="3" />
        <circle cx="24" cy="86" r="2" />
        <circle cx="34" cy="83" r="2.4" />
      </g>
      <Sparkles at={[[12, 20, 5], [88, 44, 4.5]]} />
    </>
  )
}

/** Daim: en avbruten bit med hård gyllene mandelknäck under chokladen. */
export function Daim() {
  return (
    <>
      <Shadow />
      {/* Hela biten i sitt röda papper */}
      <g transform="rotate(-24 50 40)">
        <path d="M34 22 L90 22 L94 26 L90 30 L94 34 L90 38 L94 42 L90 46 L34 46 Z" fill="#d9181f" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M34 40 L90 40 L92.6 43 L90 46 L34 46 Z" fill="#8f0a12" opacity="0.5" />
        <path d="M40 26.4 L82 26.4" stroke="#ff8a86" strokeWidth="2" strokeLinecap="round" />
        <text x="65" y="38.6" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff" fontFamily="Fredoka, ui-rounded, system-ui">Daim</text>
        <path d="M4 24 L36 24 L34 28.6 L38 32 L34 36 L38 40 L35 44 L4 44 Z" fill="#8a4b28" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M8 27.6 L32 27.6" stroke="#c98a5e" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M34 20.6 L38 25 L34 29 L38 33.4 L34 38 L38 42.4 L34 47.4 L43 47 L43 21 Z" fill="#f2d4d4" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      {/* Avbruten bit med knäcken synlig */}
      <g transform="rotate(8 48 76)">
        <path d="M22 64 L66 64 L72 70 L72 88 L22 88 Z" fill="#8a4b28" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M26 67.6 L62 67.6" stroke="#c98a5e" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M64 64 L68 68 L65 73 L69 78 L65 83 L68 88 L78 86 L80 79 L77 74 L79 67 Z" fill="#8a4b28" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M67.6 68 L76 69 L74 74 L77 79 L75.4 84 L69 85 L68 83 L72 78 L68 73 Z" fill="#ffb938" />
        <g fill="#fff0c0">
          <circle cx="72.4" cy="71" r="1.1" />
          <circle cx="74" cy="78" r="1.2" />
          <circle cx="71.4" cy="83" r="1" />
        </g>
      </g>
      {/* Knäckflisor */}
      <g fill="#ffb938" stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
        <path d="M84 66 l6 -2 2 6 -6 2 Z" />
        <path d="M88 82 l5 1 -2 5 -5 -2 Z" />
        <path d="M10 78 l5 -3 3 4 -4 4 Z" />
      </g>
    </>
  )
}

/** Kexchoklad: lager av frasigt kex och kräm under choklad. */
export function Kexchoklad() {
  return (
    <>
      <Shadow />
      {/* Bit i rött papper bakom */}
      <g transform="rotate(-12 50 30)">
        <path d="M10 16 L14 13 L18 16 L82 16 L86 13 L90 16 L90 46 L86 49 L82 46 L18 46 L14 49 L10 46 Z" fill="#cf2027" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 38 L82 38 L82 46 L18 46 Z" fill="#8f0a12" opacity="0.45" />
        <path d="M18 16 L18 46 M82 16 L82 46" stroke="#8f0a12" strokeWidth="1.4" />
        <path d="M23 20.4 L70 20.4" stroke="#ff8a86" strokeWidth="2.2" strokeLinecap="round" />
        <text x="50" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff6dc" fontFamily="Fredoka, ui-rounded, system-ui">Kexchoklad</text>
      </g>
      {/* Uppskuren bit framför */}
      <path d="M8 62 L18 52 L84 52 L74 62 Z" fill="#a4613a" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M20 56.4 L74 56.4" stroke="#d79b70" strokeWidth="2" strokeLinecap="round" />
      <path d="M41 62 L51 52" stroke="#5b2e18" strokeWidth="2.4" />
      <path d="M74 62 L84 52 L84 78 L74 90 Z" fill="#5b2e18" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M8 62 L74 62 L74 90 L8 90 Z" fill="#7b4022" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="12" y="66" width="58" height="20" fill="#f3cf8e" />
      {[69.4, 76, 82.6].map((y) => (
        <rect key={y} x="12" y={y - 1.2} width="58" height="2.6" fill="#8a4b28" />
      ))}
      <g stroke="#d9a552" strokeWidth="1">
        {[17, 23, 29, 35, 41, 47, 53, 59, 65].map((x) => (
          <path key={x} d={`M${x} 66 l0 2 M${x + 2} 71 l0 3.6 M${x} 77.6 l0 3.6 M${x + 2} 84.2 l0 1.8`} />
        ))}
      </g>
      <g fill="#f3cf8e" stroke={INK} strokeWidth="1">
        <path d="M88 86 l4 -2 2 4 -5 1 Z" />
        <path d="M80 91 l3 -1 1 3 -4 0 Z" />
      </g>
    </>
  )
}

/** Dumle: klubban från förr med en tugga tagen, och en mjuk chokladkola som är delad. */
export function Dumle() {
  return (
    <>
      <Shadow />
      <g transform="rotate(14 40 40)">
        <path d="M37.4 52 L42.6 52 L42.6 92 Q40 94.6 37.4 92 Z" fill="#fff6e6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <clipPath id="dumle-lolly">
          <path d="M20 20 Q20 6 34 6 L43 6 Q42 14 49 15.4 Q50 23.4 60 23 L60 44 Q60 58 46 58 L34 58 Q20 58 20 44 Z" />
        </clipPath>
        <path d="M20 20 Q20 6 34 6 L43 6 Q42 14 49 15.4 Q50 23.4 60 23 L60 44 Q60 58 46 58 L34 58 Q20 58 20 44 Z" fill="#6e371b" />
        <g clipPath="url(#dumle-lolly)">
          <path d="M43 4 Q42 14 49 15.4 Q50 23.4 62 23" fill="none" stroke="#8a4b28" strokeWidth="15" />
          <path d="M43 4 Q42 14 49 15.4 Q50 23.4 62 23" fill="none" stroke="#e59a3c" strokeWidth="11" />
          <path d="M54 26 L62 26 L62 60 L48 60 Q55 46 54 26 Z" fill="#2e1409" opacity="0.35" />
        </g>
        <path d="M25.4 42 L25.4 21 Q26 12 33 11.4" stroke="#c98a5e" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M20 20 Q20 6 34 6 L43 6 Q42 14 49 15.4 Q50 23.4 60 23 L60 44 Q60 58 46 58 L34 58 Q20 58 20 44 Z" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      {/* Chokladkolan: två halvor med seg kola emellan */}
      <path d="M58 72 Q66 80 78 73 L78 83 Q67 79 58 85 Z" fill="#e59a3c" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M61 75.6 Q67 79 75 76" stroke="#ffd08a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M44 70 Q44 65 49 65 L57 66 Q61 77 57 89 L48 90 Q44 90 44 85 Z" fill="#7b4022" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M55.4 69 Q59 77 55.6 86.4 Q53 78 55.4 69 Z" fill="#e59a3c" />
      <path d="M48 81 L48 71.6" stroke="#c98a5e" strokeWidth="2" strokeLinecap="round" />
      <path d="M94 70 Q94 65 89 65 L79 66 Q75 77 79 89 L90 90 Q94 90 94 85 Z" fill="#7b4022" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M80.6 69 Q77 77 80.4 86.4 Q83 78 80.6 69 Z" fill="#e59a3c" />
      <path d="M86 69 L89 69" stroke="#c98a5e" strokeWidth="2" strokeLinecap="round" />
      <Sparkles at={[[84, 34, 5.5], [90, 52, 3.5]]} />
    </>
  )
}

/** En liten lakritsapa. Pulvret ligger som vita prickar ovanpå. */
function LiquoriceMonkey({ x, y, tilt = 0, size = 1 }: { x: number; y: number; tilt?: number; size?: number }) {
  const salt: [number, number][] = [[-3, -19.6], [3, -20], [-10, 2], [-4, 5], [4, 2], [9, 7], [-7, 12], [2, 11], [-16, 0], [16, 0], [-8, 20], [8, 20], [0, 16], [13, -4], [-13, -10]]
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${size})`}>
      <path d="M10 14 Q24 18 22 6 Q20 0 25 -2" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M10 14 Q24 18 22 6 Q20 0 25 -2" fill="none" stroke="#3d3a4c" strokeWidth="3.4" strokeLinecap="round" />
      <g fill="#3d3a4c" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <circle cx="-12.4" cy="-12" r="4.6" />
        <circle cx="12.4" cy="-12" r="4.6" />
        <path d="M-9 -4 Q-18 -4 -18 5 Q-15 10 -10 6 L-10 12 Q-14 23 -6 24 Q-1 24 0 18 Q1 24 6 24 Q14 23 10 12 L10 6 Q15 10 18 5 Q18 -4 9 -4 Z" />
        <circle cx="0" cy="-11" r="11.4" />
      </g>
      <ellipse cx="0" cy="-7" rx="7" ry="5" fill="#5a566d" />
      <circle cx="-4" cy="-13.6" r="1.7" fill="#ffffff" />
      <circle cx="4" cy="-13.6" r="1.7" fill="#ffffff" />
      <path d="M-3.6 -6.6 Q0 -3.6 3.6 -6.6" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <g fill="#ffffff" opacity="0.92">
        {salt.map(([sx, sy], i) => (
          <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r={i % 3 === 0 ? 1.1 : 0.75} />
        ))}
      </g>
    </g>
  )
}

/** Djungelvrål: tre lakritsapor täckta av salt pulver. */
export function Djungelvral() {
  return (
    <>
      <Shadow y={91} rx={42} />
      {/* Saltet på bordet */}
      <path d="M14 90 Q24 83 34 88 Q48 82 60 88 Q74 83 86 90 Q50 96 14 90 Z" fill="#ffffff" stroke="#d9c4d0" strokeWidth="1" />
      <LiquoriceMonkey x={50} y={27} tilt={-6} size={0.98} />
      <LiquoriceMonkey x={26} y={65} tilt={-14} size={0.98} />
      <LiquoriceMonkey x={72} y={66} tilt={10} size={0.98} />
      <Sparkles at={[[14, 24, 5], [87, 28, 4.5]]} />
    </>
  )
}

/** Toblerone: en rad chokladtoppar med bitar av nougat, och en ask i guld bakom. */
export function Toblerone() {
  const peak = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <path d="M0 86 L10 56 Q12 53 14 56 L24 86 Z" fill="#8a4b28" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 56 L14 56 L24 86 L17 86 Z" fill="#5b2e18" opacity="0.7" />
      <path d="M5.4 79 L10.4 62" stroke="#c98a5e" strokeWidth="2" strokeLinecap="round" />
      <g fill="#ffe3a6">
        <rect x="9" y="72" width="2.6" height="2" rx="0.6" transform="rotate(20 10 73)" />
        <rect x="12" y="80" width="2.6" height="2" rx="0.6" transform="rotate(-30 13 81)" />
        <rect x="7" y="81.6" width="2.2" height="1.8" rx="0.6" />
      </g>
    </g>
  )
  return (
    <>
      <Shadow y={92} rx={44} />
      {/* Trekantig ask */}
      <g transform="rotate(-10 50 30)">
        <path d="M16 12 L84 12 L94 44 L26 44 Z" fill="#f4dfa6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M16 12 L26 44 L6 44 Z" fill="#cda24a" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M22 16 L80 16" stroke="#fff8e0" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M25 39.4 L92.6 39.4 L94 44 L26 44 Z" fill="#cda24a" />
        <text x="56" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b3261e" fontFamily="Fredoka, ui-rounded, system-ui">Toblerone</text>
      </g>
      <path d="M6 84 L66 84 L66 90 L6 90 Z" fill="#6e371b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {[4, 23, 42].map(peak)}
      {/* En avbruten bit */}
      <g transform="translate(72 4) rotate(14 12 86)">
        {peak(0)}
      </g>
    </>
  )
}

/** Gott & Blandat: en öppen påse där sött, salt och surt väller ut. */
export function GottOchBlandat() {
  const gummy = { stroke: INK, strokeWidth: 1.7, strokeLinejoin: 'round' as const }
  return (
    <>
      <Shadow rx={44} />
      {/* Godis som sticker upp ur påsen */}
      <circle cx="36" cy="20" r="8" fill="#ffcf33" {...gummy} />
      <path d="M50 10 Q54 4 59 8 Q64 4 68 10 Q70 17 59 25 Q48 17 50 10 Z" fill="#f0436a" {...gummy} />
      <rect x="42" y="12" width="11" height="15" rx="4" fill="#4cc552" transform="rotate(-18 47 20)" {...gummy} />
      <path d="M64 20 l12 -5 5 9 -12 6 Z" fill="#33303f" {...gummy} />
      {/* Påsen */}
      <path d="M23 24 L28 21 L33 25 L39 21.4 L45 25 L51 21.4 L57 25 L63 21.4 L69 25 L75 21 L79 24 L83 82 Q82 89 75 89 L27 89 Q20 89 19 82 Z" fill="#3fa845" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M68 25 L75 21 L79 24 L83 82 Q82 89 75 89 L66 89 Q72 58 68 25 Z" fill="#1c6b26" opacity="0.45" />
      <path d="M27.6 31 L24.8 66" stroke="#b6f0a8" strokeWidth="3" strokeLinecap="round" />
      <rect x="27" y="36" width="46" height="28" rx="8" fill="#fff6dc" stroke={INK} strokeWidth="1.8" />
      <g fontFamily="Fredoka, ui-rounded, system-ui" fontWeight="700" textAnchor="middle" fill="#c4161c">
        <text x="50" y="48" fontSize="12">Gott &amp;</text>
        <text x="50" y="59.6" fontSize="11">Blandat</text>
      </g>
      {/* Godis framför påsen */}
      <path d="M5 86 Q5 72 16 72 Q27 72 27 86 Q27 90 23 90 L9 90 Q5 90 5 86 Z" fill="#ff8a1c" {...gummy} />
      <path d="M10 83 Q11 77 16 76.6" stroke="#ffd2a0" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="38" cy="83" r="8" fill="#f0436a" {...gummy} />
      <circle cx="38" cy="83" r="3" fill="#3fa845" {...gummy} />
      <path d="M32.6 80.6 Q34 77.6 37 77.4" stroke="#ffb3c4" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M50 80 L62 76 L66 86 L54 91 Z" fill="#33303f" {...gummy} />
      <path d="M53.4 81.4 L60.6 79" stroke="#8b86a3" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M70 82 Q74 75 79.6 79 Q85 75 90 82 Q91 89 80 93.4 Q69 89 70 82 Z" fill="#ffcf33" {...gummy} />
      <path d="M74 82.6 Q75 80.4 77 80.4" stroke="#fff6c4" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </>
  )
}
