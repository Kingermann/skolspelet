/** Teckningar till åk 2: Stenåldern. */

const INK = '#1d1a2b'

/** Flintyxa: blad med slagna ytor och vass egg, surrat vid ett träskaft. */
export function Flintyxa() {
  return (
    <>
      <path d="M22 92 L62 18" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d="M22 92 L62 18" stroke="#a9682f" strokeWidth="9" strokeLinecap="round" />
      <path d="M24 93 L64 20" stroke="#74421a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M36 23 L58 17 L82 22 Q95 35 94 58 Q82 55 71 48 L49 42 L34 34 Z" fill="#8c97a8" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M82 22 Q95 35 94 58 Q84 56 76 51 L82 40 L76 31 Z" fill="#dfe5ee" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M36 23 L58 17 L82 22 L76 31 L60 28 Z" fill="#b3bdcb" />
      <path d="M60 28 L76 31 L82 40 L76 51 M76 31 L68 40 L71 48 M68 40 L82 40" stroke="#5c6678" strokeWidth="1.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M46 17 L66 27 M42 24 L62 36 M39 31 L58 43 M61 16 L43 38 M66 24 L48 45" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M46 17 L66 27 M42 24 L62 36 M39 31 L58 43 M61 16 L43 38 M66 24 L48 45" stroke="#e6c07a" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

/** Jägarhydda: stänger som möts i toppen, täckta med hopsydda skinn, och en eld utanför. */
export function Jagarhydda() {
  return (
    <>
      <path d="M0 84 Q50 74 100 84 L100 98 L0 98 Z" fill="#6fae4c" />
      <path d="M36 4 L54 30 M50 2 L49 30 M64 5 L45 30" stroke={INK} strokeWidth="5.4" strokeLinecap="round" />
      <path d="M36 4 L54 30 M50 2 L49 30 M64 5 L45 30" stroke="#a9682f" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M43 18 L57 18 Q74 50 92 86 Q50 94 8 86 Q26 50 43 18 Z" fill="#c98a4b" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M57 18 Q74 50 92 86 Q82 88 73 89 Q66 50 52 18 Z" fill="#a9682f" />
      <path d="M33 38 Q50 45 68 38 M20 62 L32 64 M69 64 L80 61" stroke="#74421a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M38 36 L37 43 M46 38 L46 45 M55 38 L55 45 M63 36 L64 42" stroke="#fff0d0" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M50 46 Q63 66 65 90 Q50 91 35 90 Q37 66 50 46 Z" fill="#3a2010" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M50 46 Q63 66 65 90 L73 89 Q70 66 50 46 Z" fill="#ecc48c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 94 Q9 85 17 76 Q19 72 18 67 Q29 75 28 84 Q28 91 23 94 Z" fill="#ff7a2f" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M18 93 Q15 87 20 80 Q26 87 22 93 Z" fill="#ffd23f" />
      <path d="M9 96 L31 92 M10 92 L31 97" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M9 96 L31 92 M10 92 L31 97" stroke="#8a4f20" strokeWidth="2.4" strokeLinecap="round" />
    </>
  )
}

/** Stengrav (dös): resta stenar med ett tungt takblock på en grön kulle. */
export function Stengrav() {
  return (
    <>
      <path d="M1 92 Q14 70 50 69 Q86 70 99 92 Q50 100 1 92 Z" fill="#6fae4c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M30 42 L72 42 L70 82 L32 82 Z" fill="#2c2836" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M43 46 L56 45 L58 77 L44 78 Z" fill="#6d707e" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 44 L35 41 L38 83 Q26 88 13 84 Z" fill="#a7a9b4" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M30 43 L35 41 L38 83 L31 85 Z" fill="#878a97" />
      <path d="M65 41 L83 43 L88 83 Q75 88 63 83 Z" fill="#a7a9b4" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M77 43 L83 43 L88 83 L80 85 Z" fill="#878a97" />
      <path d="M5 36 Q8 20 27 15 L58 10 Q86 11 95 28 Q97 40 87 45 Q50 51 13 47 Q5 44 5 36 Z" fill="#c1c4cf" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M7 38 Q48 43 95 32 Q95 41 87 44 Q50 50 13 46 Q8 44 7 38 Z" fill="#8f929f" />
      <path d="M31 21 L48 18 M66 19 L73 27 L70 32 M20 29 L28 31" stroke="#6d707e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 15 Q58 12 64 15 Q61 20 54 19 Z M78 24 Q84 22 86 27 Q82 30 78 28 Z" fill="#8fc36b" />
      <path d="M8 91 L6 84 M12 92 L13 85 M88 92 L87 85 M93 91 L95 84 M50 92 L48 86 M54 92 L56 86" stroke="#3f7d2c" strokeWidth="2.2" strokeLinecap="round" />
    </>
  )
}
