/** Teckningar till åk 6: 1800-talet. */

const INK = '#1d1a2b'

/** Ångmaskin: panna med eld, cylinder med kolv och ett stort svänghjul. */
export function Angmaskin() {
  return (
    <>
      <path d="M24 12 Q16 8 22 3 M31 12 Q25 7 32 2" stroke="#b9c0cc" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="3" y="86" width="94" height="10" rx="2" fill="#a9682f" stroke={INK} strokeWidth="2.4" />
      <path d="M20 14 L35 14 L33 38 L22 38 Z" fill="#59606f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="17" y="11" width="21" height="7" rx="2" fill="#7f8a9b" stroke={INK} strokeWidth="2.2" />
      <path d="M7 86 L7 52 Q7 34 26 34 Q45 34 45 52 L45 86 Z" fill="#c9552f" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M36 37 Q45 42 45 52 L45 86 L37 86 Z" fill="#9c3d20" />
      <path d="M7 57 L45 57" stroke={INK} strokeWidth="2" />
      <g fill="#ffd98a" stroke={INK} strokeWidth="0.9">
        {[12, 21, 31, 40].map((x) => (
          <circle key={x} cx={x} cy="52" r="1.8" />
        ))}
      </g>
      <path d="M14 82 L14 70 Q26 58 38 70 L38 82 Z" fill="#2c2536" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M17 81 Q16 73 21 69 Q23 74 26 66 Q31 71 31 74 L34 71 Q37 78 34 81 Z" fill="#ff9a2e" />
      <path d="M22 81 Q22 76 26 73 Q30 77 30 81 Z" fill="#ffe066" />
      <path d="M41 42 L53 42 L53 62" stroke={INK} strokeWidth="6.4" fill="none" strokeLinejoin="round" />
      <path d="M41 42 L53 42 L53 62" stroke="#d9a93c" strokeWidth="3" fill="none" strokeLinejoin="round" />
      <circle cx="72" cy="50" r="21.5" fill="none" stroke={INK} strokeWidth="10" />
      <circle cx="72" cy="50" r="21.5" fill="none" stroke="#2f8f5b" strokeWidth="5.6" />
      <path d="M72 31 L72 69 M53 50 L91 50 M58.5 36.5 L85.5 63.5 M58.5 63.5 L85.5 36.5" stroke={INK} strokeWidth="3" />
      <path d="M67 86 L70 54 L74 54 L77 86 Z" fill="#7f8a9b" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M62 70 L82 58" stroke={INK} strokeWidth="6.4" strokeLinecap="round" />
      <path d="M62 70 L82 58" stroke="#e6ebf2" strokeWidth="3" strokeLinecap="round" />
      <circle cx="82" cy="58" r="3" fill="#ffd23f" stroke={INK} strokeWidth="1.6" />
      <circle cx="72" cy="50" r="5.4" fill="#ffd23f" stroke={INK} strokeWidth="2.2" />
      <rect x="47" y="61" width="15" height="25" rx="2" fill="#d9a93c" stroke={INK} strokeWidth="2.4" />
      <path d="M47 67 L62 67 M47 80 L62 80" stroke={INK} strokeWidth="1.8" />
    </>
  )
}

/** Spinnmaskin: trådrullar överst, trådar ner till spolarna och ett drivhjul på sidan. */
export function Spinnmaskin() {
  return (
    <>
      <path d="M10 10 L20 10 L20 95 L6 95 L10 86 Z M80 10 L90 10 L90 86 L94 95 L80 95 Z" fill="#2f8f5b" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="7" y="5" width="86" height="8" rx="2" fill="#a9682f" stroke={INK} strokeWidth="2.4" />
      <rect x="20" y="34" width="60" height="6" fill="#c98a4b" stroke={INK} strokeWidth="2" />
      <rect x="20" y="51" width="60" height="7" rx="3" fill="#aab4c2" stroke={INK} strokeWidth="2" />
      <rect x="14" y="82" width="72" height="9" rx="2" fill="#a9682f" stroke={INK} strokeWidth="2.4" />
      {[29, 43, 57, 71].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 30 L${x} 66`} stroke={INK} strokeWidth="3" />
          <path d={`M${x} 30 L${x} 66`} stroke="#fff4dc" strokeWidth="1.4" />
          <rect x={x - 6} y="17" width="12" height="15" rx="4" fill={i % 2 ? '#ffe9b8' : '#ffffff'} stroke={INK} strokeWidth="2" />
          <path d={`M${x - 5} 22 L${x + 5} 24 M${x - 5} 26 L${x + 5} 28`} stroke="#c9b88f" strokeWidth="1.3" />
          <path d={`M${x - 5} 82 L${x - 2} 64 L${x + 2} 64 L${x + 5} 82 Z`} fill={i % 2 ? '#3b8fd0' : '#d7343a'} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d={`M${x - 3} 71 L${x + 3} 71 M${x - 4} 76 L${x + 4} 76`} stroke="#ffffff" strokeWidth="1.3" />
        </g>
      ))}
      <circle cx="87" cy="66" r="10" fill="#ffd23f" stroke={INK} strokeWidth="2.6" />
      <path d="M87 57 L87 75 M78 66 L96 66" stroke={INK} strokeWidth="2.2" />
      <circle cx="87" cy="66" r="3" fill="#d9dde4" stroke={INK} strokeWidth="1.8" />
    </>
  )
}

/** Amerikakoffert: utvandrarnas kista med välvt lock, järnbeslag, lås och handtag. */
export function Amerikakoffert() {
  return (
    <>
      <ellipse cx="50" cy="91" rx="46" ry="5" fill={INK} opacity="0.18" />
      <path d="M7 46 Q7 16 30 16 L70 16 Q93 16 93 46 Z" fill="#c07a38" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M12 35 L88 35 M19 25 L81 25" stroke="#8a4f20" strokeWidth="1.8" />
      <rect x="7" y="46" width="86" height="43" rx="2" fill="#a9682f" stroke={INK} strokeWidth="2.8" />
      <path d="M8.4 74 L91.6 74 L91.6 87.6 L8.4 87.6 Z" fill="#8a4f20" />
      <path d="M8 60 L92 60 M8 74 L92 74" stroke="#74421a" strokeWidth="1.8" />
      <g fill="#59606f" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <path d="M23 17 L33 16 L32 46 L21 46 Z M67 16 L77 17 L79 46 L68 46 Z" />
        <path d="M21 46 L32 46 L32 89 L21 89 Z M68 46 L79 46 L79 89 L68 89 Z" />
        <path d="M7 77 L17 89 L7 89 Z M93 77 L83 89 L93 89 Z" />
      </g>
      <path d="M7 46 L93 46" stroke={INK} strokeWidth="4" />
      <g fill="#d9dde4">
        {[24, 38, 53, 67, 82].map((y) => (
          <g key={y}>
            <circle cx="27" cy={y} r="1.6" />
            <circle cx="73" cy={y} r="1.6" />
          </g>
        ))}
      </g>
      <path d="M42 40 L58 40 L58 58 Q50 66 42 58 Z" fill="#ffd23f" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="2.8" fill={INK} />
      <path d="M50 50 L50 57" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M39 70 Q39 81 50 81 Q61 81 61 70" fill="none" stroke={INK} strokeWidth="5.6" strokeLinecap="round" />
      <path d="M39 70 Q39 81 50 81 Q61 81 61 70" fill="none" stroke="#aab4c2" strokeWidth="2.4" strokeLinecap="round" />
    </>
  )
}
