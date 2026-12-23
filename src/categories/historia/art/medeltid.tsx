/** Teckningar till vikingatiden och medeltiden (åk 4). */

const INK = '#1d1a2b'

const Sea = () => (
  <>
    <path d="M2 80 Q10 74 18 80 T34 80 T50 80 T66 80 T82 80 T98 80 L98 96 Q50 100 2 96 Z" fill="#3b8fd0" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M14 88 Q20 85 26 88 M44 90 Q50 87 56 90 M72 88 Q78 85 84 88" stroke="#bfe3ff" strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
)

/** Vikingaskepp: randigt segel, sköldar längs sidan och drakhuvud i fören. */
export function Vikingaskepp() {
  return (
    <>
      <path d="M50 10 L50 66" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M50 10 L50 66" stroke="#a9743f" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 16 L76 16 Q82 34 75 52 Q50 58 25 52 Q18 34 24 16 Z" fill="#fff4dc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M34.6 16.6 L45 16.6 L45 54.6 Q39 54.4 34.6 53.6 Q31 34 34.6 16.6 Z M55 16.6 L65.4 16.6 Q69 34 65.4 53.6 Q61 54.4 55 54.6 Z" fill="#d7343a" />
      <path d="M22 16 L78 16" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M12 38 Q4 36 4 44 L10 45 Q11 60 20 66 L80 66 Q92 60 92 40 Q98 36 94 30 Q88 32 86 40 Q84 52 78 56 Q50 64 24 57 Q18 52 18 42 Q17 38 12 38 Z" fill="#a9682f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M20 66 L80 66 Q76 82 62 84 L38 84 Q24 82 20 66 Z" fill="#8a4f20" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="11.4" cy="41.6" r="1.4" fill={INK} />
      {[28, 39, 50, 61, 72].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="65" r="5.6" fill={i % 2 ? '#ffd23f' : '#2f7fc4'} stroke={INK} strokeWidth="1.8" />
          <circle cx={x} cy="65" r="1.7" fill="#d9dde4" stroke={INK} strokeWidth="0.9" />
        </g>
      ))}
      <Sea />
    </>
  )
}

/** Runsten med en slingrande orm. Tecknen är dekoration, inte en riktig inskrift. */
export function Runsten() {
  return (
    <>
      <ellipse cx="50" cy="92" rx="40" ry="6" fill="#6fae4c" stroke={INK} strokeWidth="2" />
      <path d="M26 92 Q18 50 28 22 Q38 5 56 8 Q76 14 77 42 Q80 70 74 92 Q50 96 26 92 Z" fill="#a7a9b4" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M69 88 Q76 56 71 34 Q66 16 54 15 L58 20 Q66 26 67 44 Q68 68 64 90 Z" fill="#878a97" />
      <path d="M38 82 Q27 50 36 28 Q44 13 56 19 Q67 30 65 54 Q64 76 54 80 Q46 80 47 70" fill="none" stroke="#8f1f26" strokeWidth="9" strokeLinecap="round" />
      <path d="M38 82 Q27 50 36 28 Q44 13 56 19 Q67 30 65 54 Q64 76 54 80 Q46 80 47 70" fill="none" stroke="#b7b9c3" strokeWidth="6" strokeLinecap="round" />
      <g stroke="#8f1f26" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M31 70 L37 68 M34 66 L36 71 M30 58 L36 57 M32 54 L34 60 M30.4 46 L36.4 46.4 M35 42 L32 49 M33 35 L38 37 M37 32 L34 39 M39 24 L42 29 M43 24 L38.6 28 M50 16 L51 22 M54 17 L48 20 M60 26 L64 23 M61 22 L64 28 M62 38 L68 37 M66 34 L64.6 41 M62 50 L68 50 M64 46 L66 54 M61 64 L67 66 M65 61 L63 69 M54 77 L57 83" />
      </g>
      <circle cx="47" cy="68" r="4.4" fill="#b7b9c3" stroke="#8f1f26" strokeWidth="1.6" />
      <circle cx="47" cy="67" r="1.2" fill="#8f1f26" />
      <path d="M50 38 L50 54 M43 46 L57 46" stroke="#8f1f26" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

/** Vikingahjälm: rund kupa och glasögonformat ansiktsskydd – inga horn! */
export function Hjalm() {
  return (
    <>
      <path d="M16 60 Q14 14 50 12 Q86 14 84 60 Z" fill="#aab4c2" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M64 15 Q86 22 84 60 L70 60 Q74 32 64 15 Z" fill="#7f8a9b" />
      <path d="M44 12.4 L56 12.4 L57 60 L43 60 Z" fill="#c9912f" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 54 L87 54 L87 63 L13 63 Z" fill="#c9912f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M20 63 L80 63 Q80 82 66 82 Q57 82 55 73 L53 88 L47 88 L45 73 Q43 82 34 82 Q20 82 20 63 Z" fill="#8c97a8" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx="33" cy="71" rx="7.4" ry="5.4" fill={INK} />
      <ellipse cx="67" cy="71" rx="7.4" ry="5.4" fill={INK} />
      <g fill="#fff0b8" stroke={INK} strokeWidth="0.9">
        {[20, 32, 50, 68, 80].map((x) => (
          <circle key={x} cx={x} cy="58.5" r="2" />
        ))}
      </g>
      <path d="M25 48 Q26 28 38 21" stroke="#ffffff" strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.7" />
    </>
  )
}

/** Långhus: buktande tak av halm, låg dörr och rök ur taket. */
export function Langhus() {
  return (
    <>
      <path d="M0 82 Q50 72 100 82 L100 98 L0 98 Z" fill="#6fae4c" />
      <path d="M58 20 Q52 14 58 9 Q65 5 61 0" stroke="#c9ccd6" strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <path d="M12 56 L88 56 L86 84 L14 84 Z" fill="#a9682f" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M24 57 L24 83 M34 57 L34 83 M66 57 L66 83 M76 57 L76 83" stroke="#74421a" strokeWidth="1.8" />
      <path d="M4 58 Q12 32 20 27 Q50 17 80 27 Q88 32 96 58 Q50 50 4 58 Z" fill="#d9ab4e" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M22 32 L16 50 M34 28 L30 48 M46 26 L44 47 M58 26 L59 47 M70 29 L74 49 M79 33 L86 51" stroke="#a87c2b" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 28 L12 16 M20 28 L25 15 M80 28 L75 15 M80 28 L88 16" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M20 28 L12 16 M20 28 L25 15 M80 28 L75 15 M80 28 L88 16" stroke="#8a4f20" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M42 84 L42 66 Q50 59 58 66 L58 84 Z" fill="#4c2a10" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="54" cy="75" r="1.4" fill="#ffd23f" />
    </>
  )
}

/** Kogg: Hansans höga och breda lastskepp med ett enda segel. */
export function Kogg() {
  return (
    <>
      <path d="M50 6 L50 60" stroke={INK} strokeWidth="5.4" strokeLinecap="round" />
      <path d="M50 6 L50 60" stroke="#a9743f" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M50 5 L66 9 L50 13 Z" fill="#d7343a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M28 18 L72 18 Q78 34 71 50 Q50 55 29 50 Q22 34 28 18 Z" fill="#fff4dc" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M26 34 Q50 39 74 34" stroke="#d8c59c" strokeWidth="2" fill="none" />
      <path d="M10 46 L28 48 L28 60 L74 60 L74 42 L94 40 L92 56 Q88 78 74 86 L30 86 Q14 76 12 58 Z" fill="#a9682f" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M13 62 L91 62 M17 71 L86 71" stroke="#74421a" strokeWidth="1.8" />
      <path d="M74 42 L74 34 L79 34 L79 38 L84 38 L84 33 L89 33 L89 37 L94 37 L94 41 Z" fill="#c98a4b" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g stroke={INK} strokeWidth="1.6">
        <rect x="33" y="50" width="10" height="10" fill="#d9ab4e" />
        <circle cx="50" cy="55" r="5" fill="#8a4f20" />
        <rect x="58" y="52" width="9" height="8" fill="#c9ccd6" />
      </g>
      <Sea />
    </>
  )
}

/** Pergament med gåspenna och bläck. */
export function Pergament() {
  return (
    <>
      <path d="M18 16 Q18 8 27 8 L74 8 Q66 10 66 18 L66 78 Q66 90 54 90 L14 90 Q22 86 22 78 L22 24 Q18 22 18 16 Z" fill="#f6e3b4" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M66 18 Q66 8 74 8 Q83 9 82 20 L66 20 Z" fill="#dcbf7f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="29" y="22" width="13" height="14" rx="1.5" fill="#d7343a" stroke={INK} strokeWidth="1.6" />
      <path d="M32 33 L35.5 25 L39 33 M33.4 30.4 L37.6 30.4" stroke="#ffd23f" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M46 25 L59 25 M46 31 L57 31 M46 36 L59 36 M29 44 L59 44 M29 51 L56 51 M29 58 L59 58 M29 65 L46 65" stroke="#6b4a2a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M50 66 Q58 46 88 28 Q90 52 66 64 Q58 67 54 68 L48 78 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M50 72 Q64 52 83 36" stroke="#9aa1ad" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M74 78 L90 78 L94 94 L70 94 Z" fill="#3a4a8c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M75 72 L89 72 L89 79 L75 79 Z" fill="#1d1a2b" />
    </>
  )
}
