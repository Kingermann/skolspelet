/** Teckningar till åk 5: Vasatid och stormaktstid. */

const INK = '#1d1a2b'

/** Regalskepp från 1600-talet: tre master, två rader kanoner och en hög, förgylld akter. Skeppet seglar åt vänster. */
export function Regalskepp() {
  return (
    <>
      <path d="M26 14 L26 58 M49 6 L49 58 M72 16 L72 50 M18 56 L3 40" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
      <path d="M26 14 L26 58 M49 6 L49 58 M72 16 L72 50 M18 56 L3 40" stroke="#a9743f" strokeWidth="2" strokeLinecap="round" />
      <g fill="#ffd23f" stroke={INK} strokeWidth="1.4" strokeLinejoin="round">
        <path d="M26 9 L14 12 L26 16 Z" />
        <path d="M49 2 L35 5 L49 10 Z" />
        <path d="M72 11 L60 14 L72 18 Z" />
      </g>
      <g fill="#fff4dc" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M19 19 L33 19 Q30 26 34 33 L17 33 Q15 26 19 19 Z" />
        <path d="M17 36 L35 36 Q31 45 36 54 L14 54 Q12 45 17 36 Z" />
        <path d="M41 13 L57 13 Q54 21 59 29 L39 29 Q37 21 41 13 Z" />
        <path d="M39 32 L59 32 Q56 43 61 54 L37 54 Q34 43 39 32 Z" />
        <path d="M66 21 L79 21 Q76 29 80 38 L64 38 Q62 29 66 21 Z" />
      </g>
      <path d="M8 58 L20 60 L64 60 L66 48 L78 47 L80 37 L95 33 L91 66 Q88 82 78 86 L24 86 Q13 78 8 58 Z" fill="#a9682f" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M80 37 L95 33 L91 66 L88 74 L77 74 Z" fill="#d7343a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="#ffd23f" stroke={INK} strokeWidth="1.2">
        <circle cx="87" cy="43" r="3.4" />
        <rect x="80.6" y="50" width="4.2" height="6" />
        <rect x="87" y="49.6" width="4.2" height="6" />
        <path d="M79 60 L92 59 L91.6 63 L78.6 64 Z" />
      </g>
      <path d="M10 63 L77 63 M66 53 L78 52" stroke="#ffd23f" strokeWidth="2.6" />
      <g fill={INK} stroke="#d7343a" strokeWidth="1.4">
        {[20, 31, 42, 53, 64].map((x) => (
          <g key={x}>
            <rect x={x} y="66" width="5.4" height="4.8" />
            <rect x={x + 3} y="74" width="5.4" height="4.8" />
          </g>
        ))}
      </g>
      <path d="M2 85 Q10 79 18 85 T34 85 T50 85 T66 85 T82 85 T98 85 L98 97 Q50 100 2 97 Z" fill="#3b8fd0" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 92 Q20 89 26 92 M44 93 Q50 90 56 93 M72 92 Q78 89 84 92" stroke="#bfe3ff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Gammal tryckpress av trä: skruven trycker plattan mot papperet på bordet. */
export function Tryckpress() {
  return (
    <>
      <path d="M8 94 L92 94" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <g fill="#a9682f" stroke={INK} strokeWidth="2.6" strokeLinejoin="round">
        <path d="M17 12 L28 12 L28 92 L17 92 Z" />
        <path d="M72 12 L83 12 L83 92 L72 92 Z" />
        <path d="M11 6 L89 6 L89 18 L11 18 Z" fill="#c98a4b" />
        <path d="M22 28 L78 28 L78 38 L22 38 Z" fill="#c98a4b" />
      </g>
      <path d="M45 18 L55 18 L55 28 L45 28 Z M45 38 L55 38 L55 54 L45 54 Z" fill="#aab4c2" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M45 23 L55 20 M45 27 L55 24 M45 51 L55 48" stroke={INK} strokeWidth="1.6" />
      <path d="M50 44 L93 36" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M50 44 L93 36" stroke="#d9ab4e" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M33 54 L67 54 L67 62 L33 62 Z" fill="#7f8a9b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M10 74 L90 74 L90 84 L10 84 Z" fill="#8a4f20" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M31 66 L69 66 L75 75 L25 75 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M36 69.4 L47 69.4 M53 69.4 L64 69.4 M34 72.4 L47 72.4 M53 72.4 L66 72.4" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    </>
  )
}

/** Vikt brev med rött sigill. Kronan i sigillet är påhittad, inget riktigt vapen. */
export function Vaxsigill() {
  return (
    <>
      <path d="M6 20 L94 20 L94 82 L6 82 Z" fill="#f6e3b4" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M6 82 L40 50 L60 50 L94 82 Z" fill="#ecd193" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M6 20 L94 20 L56 56 Q50 61 44 56 Z" fill="#fff0c9" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M50 34 Q58 29 64 36 Q73 38 71 47 Q77 55 70 61 Q68 71 59 70 Q51 77 44 70 Q33 71 32 62 Q24 55 31 48 Q29 38 38 37 Q43 30 50 34 Z" fill="#c8242c" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="50.6" cy="53" r="13.6" fill="#e2474c" stroke="#8f1f26" strokeWidth="2.2" />
      <path d="M42 60 L40.6 47.6 L46 52 L50.6 44.6 L55.2 52 L60.6 47.6 L59.2 60 Z" fill="#8f1f26" stroke="#8f1f26" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M34.6 46 Q37 41 42 39.6" stroke="#ffffff" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.7" />
    </>
  )
}
