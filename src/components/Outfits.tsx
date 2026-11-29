import type { Belt, BonusSticker } from '../game/bonus'

/**
 * Dräkterna på bonuskorten, ritade som SVG i samma stil som fotbollströjan: karate- och
 * jujutsudräkt framifrån med knutet bälte, och en gymnastikdräkt med glitter.
 * Ändra färger på bälten och dräkter i src/game/bonus.ts.
 */

const LINE = 'rgba(0,0,0,0.18)'
const FONT = 'Fredoka, ui-rounded, system-ui'

/** Bältet med knut och två hängande ändar. Randen i mitten och tejpen ritas bara om de finns. */
function BeltView({ belt }: { belt: Belt }) {
  return (
    <g stroke={LINE} strokeWidth="1.2" strokeLinejoin="round">
      <rect x="29" y="58" width="42" height="8" fill={belt.color} />
      {belt.middle && <rect x="29" y="60.8" width="42" height="2.4" fill={belt.middle} stroke="none" />}
      {/* Vänster ände */}
      <path d="M47 64 L41 84 L46.5 85.5 L51 65 Z" fill={belt.color} />
      {belt.middle && <path d="M48.3 65 L43.4 84.5 L44.6 84.9 L49.6 65.2 Z" fill={belt.middle} stroke="none" />}
      {/* Höger ände – här sitter tejpen */}
      <path d="M53 64 L59 84 L53.5 85.5 L49 65 Z" fill={belt.color} />
      {belt.middle && <path d="M51.7 65 L56.6 84.5 L55.4 84.9 L50.4 65.2 Z" fill={belt.middle} stroke="none" />}
      {belt.tape && <path d="M56.4 76 L58.3 82.2 L53.3 83.6 L51.9 77.3 Z" fill={belt.tape} stroke="rgba(0,0,0,0.35)" />}
      {/* Knuten */}
      <rect x="45" y="56.5" width="10" height="11" rx="2" fill={belt.color} />
      {belt.middle && <rect x="45" y="60.8" width="10" height="2.4" fill={belt.middle} stroke="none" />}
    </g>
  )
}

/** Karate- eller jujutsudräkt framifrån: vit jacka med korslagda slag och bälte. */
function Gi({ belt, chest }: { belt: Belt; chest: 'kanji' | string }) {
  return (
    <>
      {/* Byxorna syns under jackan */}
      <path d="M33 86 L33 97 L48 97 L50 90 L52 97 L67 97 L67 86 Z" fill="#f4f4f4" stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
      {/* Jackan */}
      <path
        d="M36 9 L50 15 L64 9 L86 24 L79 45 L70 40 L71 88 L29 88 L30 40 L21 45 L14 24 Z"
        fill="#ffffff"
        stroke={LINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Slagen: höger slag under, vänster över – som en riktig karatedräkt */}
      <path d="M64 9 L57 9 L46 46 L51 50 Z" fill="#ececec" stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M36 9 L43 9 L58 56 L52 58 Z" fill="#f2f2f2" stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
      {chest === 'kanji' ? (
        // 極真 ("kyokushin") på vänster bröst – sitter på riktiga kyokushin-dräkter.
        <text x="66" y="30" textAnchor="middle" fontSize="7" fill="#111" writingMode="tb" fontFamily="'Hiragino Sans', 'Noto Sans JP', sans-serif">
          極真
        </text>
      ) : (
        <text x="66" y="33" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="#2b2250" fontFamily={FONT}>
          {chest}
        </text>
      )}
      <BeltView belt={belt} />
    </>
  )
}

/** Glittret på gymnastikdräkten: fasta prickar och stjärnor, så att det ser likadant ut varje gång. */
const GLITTER: [number, number, number][] = [
  [44, 30, 1.4],
  [56, 34, 1.1],
  [48, 42, 1.6],
  [60, 48, 1.2],
  [42, 52, 1.1],
  [53, 58, 1.5],
  [46, 66, 1.2],
  [57, 26, 1],
  [38, 38, 1],
  [62, 40, 0.9],
  [50, 74, 1.1],
  [28, 32, 1],
  [73, 33, 1],
]

function Leotard({ color, glitter }: { color: string; glitter: string }) {
  return (
    <>
      {/* Långärmad gymnastikdräkt */}
      <path
        d="M37 12 Q50 22 63 12 L82 26 L77 38 L65 30 L65 62 Q58 70 50 86 Q42 70 35 62 L35 30 L23 38 L18 26 Z"
        fill={color}
        stroke={LINE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Ett glittrigt band snett över */}
      <path d="M35 44 L65 30 L65 36 L35 50 Z" fill={glitter} opacity="0.85" />
      {GLITTER.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={glitter} />
      ))}
      <path d="M50 20 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" fill={glitter} />
      <path d="M58 64 l1 2.4 2.4 1 -2.4 1 -1 2.4 -1 -2.4 -2.4 -1 2.4 -1 Z" fill={glitter} />
    </>
  )
}

/** Dräkten för ett bonuskort. */
export function OutfitView({ card }: { card: BonusSticker }) {
  return (
    <svg className="outfit" viewBox="0 0 100 100" aria-hidden>
      {card.outfit === 'gymnastik' ? (
        <Leotard color={card.leotard?.color ?? '#1b2a6b'} glitter={card.leotard?.glitter ?? '#dfe4ee'} />
      ) : (
        <Gi belt={card.belt ?? { color: '#ffffff' }} chest={card.outfit === 'karate' ? 'kanji' : 'JUJUTSU'} />
      )}
    </svg>
  )
}
