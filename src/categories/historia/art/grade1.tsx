/** Teckningar till åk 1: Förr och nu. */

const INK = '#1d1a2b'

/** Griffeltavla: skiffer i träram med hål för snöre, och en griffel. */
export function Griffeltavla() {
  return (
    <>
      <path d="M8 12 Q8 6 14 6 L80 6 Q86 6 86 12 L86 80 Q86 86 80 86 L14 86 Q8 86 8 80 Z" fill="#c98a4b" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M10 8 L20 20 M84 8 L74 20 M10 84 L20 74 M84 84 L74 74" stroke="#8a4f20" strokeWidth="2" strokeLinecap="round" />
      <rect x="19" y="19" width="56" height="54" rx="1.5" fill="#3b4250" stroke={INK} strokeWidth="2.4" />
      <path d="M61 20.4 L73.6 20.4 L73.6 46 Z" fill="#525b6c" />
      <circle cx="47" cy="12.6" r="2.6" fill={INK} />
      <g stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M25 41 L31 26 L37 41 M27.4 36 L34.6 36" />
        <path d="M43 26 L43 41 M43 26 Q51 26 50 30 Q49 33 43 33 Q52 33 52 37 Q52 41 43 41" />
        <path d="M27 53 L27 65 M35 59 L43 59 M39 55 L39 63 M51 53 L51 65" />
      </g>
      <path d="M58 88 L88 50 L95 55.6 L65 93.6 L56 96 Z" fill="#aab4c2" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M75 66.4 L88 50 L95 55.6 L82 72 Z" fill="#d7343a" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </>
  )
}

/** Vedspis: järnspis med eld i den öppna luckan, rökrör och kastrull. */
export function Vedspis() {
  return (
    <>
      <path d="M68 2 L82 2 L82 38 L68 38 Z" fill="#5b6373" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M77 3.4 L80.6 3.4 L80.6 37 L77 37 Z" fill="#3b4250" />
      <path d="M50 24 L62 21" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M20 20 L50 20 L48 38 L22 38 Z" fill="#d98a4a" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M17 20 L53 20" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="35" cy="15.5" r="2.6" fill={INK} />
      <path d="M27 25 L27.6 33" stroke="#ffd9b0" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 88 L12 97 M86 88 L88 97" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <rect x="9" y="44" width="82" height="45" fill="#5b6373" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="4" y="38" width="92" height="8" rx="2" fill="#8c97a8" stroke={INK} strokeWidth="2.4" />
      <rect x="15" y="52" width="32" height="30" rx="2" fill="#2a2636" stroke={INK} strokeWidth="2.4" />
      <path d="M20 80 Q15 69 24 62 Q25 67 28 67 Q27 58 34 54 Q34 62 39 66 Q41 65 41 62 Q47 72 42 80 Z" fill="#ff8a1f" />
      <path d="M26 80 Q24 74 30 68 Q32 73 35 71 Q39 76 36 80 Z" fill="#ffd23f" />
      <rect x="54" y="52" width="31" height="30" rx="2" fill="#8c97a8" stroke={INK} strokeWidth="2.4" />
      <path d="M60 58.5 L79 58.5" stroke="#ffd23f" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M61 73 L78 73 M61 67 L78 67" stroke="#5b6373" strokeWidth="2.2" strokeLinecap="round" />
    </>
  )
}

/** Fotogenlampa: glas med låga, mässingsbrännare med ratt och behållare på fot. */
export function Fotogenlampa() {
  return (
    <>
      <path d="M41 4 L59 4 L59 18 Q73 29 68 41 Q65 47 62 50 L38 50 Q35 47 32 41 Q27 29 41 18 Z" fill="#fff3b8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M50 17 Q61 32 57 41 Q54 47 50 47 Q46 47 43 41 Q39 32 50 17 Z" fill="#ff9a2b" />
      <path d="M50 28 Q56 37 53.6 42 Q52 46 50 46 Q48 46 46.4 42 Q44 37 50 28 Z" fill="#fff3b8" />
      <path d="M36 30 Q37 24 43 20" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M62 55 L75 55" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="77" cy="55" r="4" fill="#ffd23f" stroke={INK} strokeWidth="2" />
      <path d="M35 49 L65 49 L62 60 L38 60 Z" fill="#e0a92f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M38 60 L62 60 Q82 63 78 73 Q74 81 58 82 L42 82 Q26 81 22 73 Q18 63 38 60 Z" fill="#3b8fd0" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M66 62.4 Q80 65 76.4 72.4 Q73 79 60 80.6 Q70 73 66 62.4 Z" fill="#2468a0" />
      <path d="M30 71 Q30 66 38 65" stroke="#bfe3ff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M43 82 L57 82 Q58 88 72 91 L72 97 L28 97 L28 91 Q42 88 43 82 Z" fill="#e0a92f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    </>
  )
}
