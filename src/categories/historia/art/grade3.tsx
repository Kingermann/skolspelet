/** Teckningar till åk 3: Brons, järn och gudar. */

const INK = '#1d1a2b'

/** Hällristning: röda figurer på en grå häll – skepp med besättning, solhjul och en människa. */
export function Hallristning() {
  return (
    <>
      <path d="M5 34 Q8 14 30 9 Q58 3 80 11 Q96 20 96 48 Q97 76 84 88 Q56 97 24 92 Q5 84 4 62 Z" fill="#b3b1b8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M94.6 48 Q95.4 75 83 87 Q56 95.6 24 90.6 Q12 87 8 78 Q30 88 58 87 Q86 83 91 58 Q93 36 88 20 Q95 30 94.6 48 Z" fill="#8f8d98" />
      <g stroke="#c0281f" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="28" cy="30" r="12" strokeWidth="4.4" />
        <path d="M28 18 L28 42 M16 30 L40 30" strokeWidth="3.6" />
        <path d="M66 28 L66 41 M66 41 L59 52 M66 41 L73 52 M54 23 L60 31 L72 31 L79 21" strokeWidth="4.4" />
        <path d="M13 58 Q14 68 23 70 L74 70 Q84 68 85 56 M10 77 Q18 81 26 80 L74 80 Q84 80 90 74 M24 70 L26 80 M74 70 L73 80" strokeWidth="4.4" />
        <path d="M32 69 L32 60 M42 69 L42 60 M52 69 L52 60 M62 69 L62 60" strokeWidth="3.6" />
      </g>
      <circle cx="66" cy="21" r="4.8" fill="#c0281f" />
      <circle cx="46" cy="47" r="2.4" fill="#c0281f" />
      <circle cx="86" cy="38" r="2.4" fill="#c0281f" />
    </>
  )
}

/** Bronslur: långt böjt rör som blir vidare mot den runda, prydda skivan. */
export function Bronslur() {
  return (
    <>
      <path d="M15 80 Q32 100 56 90 Q82 76 76 40 L56 40 Q61 64 48 76 Q34 84 23 73 Z" fill="#d99a2b" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M27 81 Q38 88 51 81 Q65 71 64 56" stroke="#ffe08a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M10 64 L22 80" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path d="M10 64 L22 80" stroke="#b87a1c" strokeWidth="6" strokeLinecap="round" />
      <path d="M5 67 L15 60" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M5 67 L15 60" stroke="#ffd766" strokeWidth="3" strokeLinecap="round" />
      <circle cx="66" cy="29" r="25" fill="#e5a935" stroke={INK} strokeWidth="2.8" />
      <circle cx="66" cy="29" r="9.6" fill="#5a3510" stroke={INK} strokeWidth="2.4" />
      <g fill="#fff0b8" stroke={INK} strokeWidth="1.4">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx="66" cy="12.6" r="4" transform={`rotate(${a} 66 29)`} />
        ))}
      </g>
    </>
  )
}

/** Blästerugn: skorsten av lera med eld i toppen, glödande öppning och en bälg som blåser in luft. */
export function Jarnugn() {
  return (
    <>
      <path d="M2 86 Q50 77 98 86 L98 97 L2 97 Z" fill="#6fae4c" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M25 28 Q17 14 28 4 Q29 11 34 12 Q35 4 43 1 Q42 9 49 13 Q53 11 53 6 Q62 17 53 29 Z" fill="#f2682a" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M32 28 Q29 19 35 16 Q38 19 41 12 Q48 20 46 28 Z" fill="#ffd23f" />
      <path d="M23 27 L55 27 Q58 58 68 89 L10 89 Q20 58 23 27 Z" fill="#c07a4a" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M46 28.4 L53.8 28.4 Q57 60 66 87.6 L55 87.6 Q48 58 46 28.4 Z" fill="#96562e" />
      <path d="M20 25 Q39 20 58 25 L58 33 Q39 37 20 33 Z" fill="#d99a6a" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M27 43 L32 50 L29 56 M43 41 L40 47" stroke="#6d3b1c" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 89 L24 74 Q37 57 50 74 L50 89 Z" fill="#5a1d10" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M27 88 Q26 78 32 74 Q33 78 36 70 Q42 75 42 79 L45 76 Q49 82 47 88 Z" fill="#f2682a" />
      <path d="M32 88 Q32 82 37 78 Q43 83 42 88 Z" fill="#ffd23f" />
      <path d="M62 77 L74 73" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M62 77 L74 73" stroke="#8c97a8" strokeWidth="3" strokeLinecap="round" />
      <path d="M72 72 L91 51 L95 80 L74 77 Z" fill="#8a4f20" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M80 65 L83 77 M86 58 L89 78" stroke="#5a3010" strokeWidth="2" strokeLinecap="round" />
      <path d="M71 71 L95 45 M73 78 L97 82" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M71 71 L95 45 M73 78 L97 82" stroke="#d9ab4e" strokeWidth="2.6" strokeLinecap="round" />
    </>
  )
}
