
/** Sonic-världen. Se CharacterArt.tsx för reglerna. */

/** Formen på Creams öra – används både för örat och för de suddiga örona som visar flaxandet. */
const EAR_SHAPE = 'M-6 0 C-13 -14 -14 -34 -8 -44 C-3 -52 8 -52 10 -42 C12 -28 9 -12 6 0 Z'

/** En röd löparsko med vit rem och guldspänne, tån åt höger (ca 56 × 32). */
function Sneaker() {
  return (
    <>
      <ellipse cx="12" cy="6" rx="9" ry="4.5" fill="#ffffff" stroke="#3a1010" strokeWidth="2.5" />
      <path d="M4 8 Q2 18 4 26 L46 26 Q56 26 54 17 Q52 9 38 9 Q28 9 22 6 Z" fill="#e0262e" stroke="#3a1010" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10 13 Q20 12 26 14" stroke="#ff8a8a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M40 13 Q47 12 50 16" stroke="#ff8a8a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M20 7 L28 9 L32 26 L22 26 Z" fill="#ffffff" stroke="#3a1010" strokeWidth="2" strokeLinejoin="round" />
      <rect x="22" y="13" width="7" height="6" rx="1.5" fill="#ffc21a" stroke="#3a1010" strokeWidth="1.6" />
      <rect x="2" y="24" width="54" height="7" rx="3.5" fill="#ffffff" stroke="#3a1010" strokeWidth="2.5" />
    </>
  )
}

/** En fluffig orange svans med vit spets, roten i (0 0) och spetsen uppåt. */
function FoxTail() {
  return (
    <>
      <path d="M-3 0 Q-10 -6 -12 -14 L-16 -16 L-13 -20 Q-15 -30 -9 -40 Q-1 -50 12 -53 Q9 -46 14 -40 Q17 -32 14 -24 L18 -22 L13 -18 Q9 -8 3 0 Z" fill="#ff8a10" stroke="#5a2e00" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-11.5 -37 Q-8 -32 -5 -36 Q-1 -31 3 -35 Q7 -30 10 -34 Q13 -31 15.5 -35 Q15 -38 14 -40 Q9 -46 12 -53 Q-1 -50 -9 -40 Z" fill="#ffffff" stroke="#5a2e00" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-7 -12 Q-10 -20 -8 -28" stroke="#ffbf6b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M-4 -43 Q2 -48 8 -49" stroke="#dde3ea" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </>
  )
}

/** En svart och röd raketsko med jetmunstycke och låga bakåt, tån åt höger. */
function RocketShoe() {
  return (
    <>
      {/* Lågan bakåt */}
        <path d="M0 27 Q-14 18 -28 24 Q-20 29 -34 33 Q-20 37 -28 44 Q-12 42 0 39 Z" fill="#ff6a00" stroke="#7a1d00" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M0 29 Q-10 26 -20 30 Q-14 33 -22 37 Q-10 38 0 37 Z" fill="#ffd23f" />
        <path d="M0 31 Q-6 31 -10 33 Q-6 35 0 35 Z" fill="#ffffff" />
        {/* Skon */}
        <path d="M8 2 L24 2 Q27 12 38 14 Q54 16 56 27 L56 31 L6 31 Q3 16 8 2 Z" fill="#23232b" stroke="#0b0b10" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M40 15 Q54 17 56 27 L56 31 L44 31 Q46 22 40 15 Z" fill="#e01e37" stroke="#0b0b10" strokeWidth="2" strokeLinejoin="round" />
        <path d="M24 12 L30 31 L22 31 L17 10 Z" fill="#e01e37" stroke="#0b0b10" strokeWidth="2" strokeLinejoin="round" />
        <rect x="6" y="-1" width="20" height="7" rx="3" fill="#ffffff" stroke="#0b0b10" strokeWidth="2.2" />
        <path d="M10 12 Q10 20 12 26" stroke="#6b6b7a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M44 18 Q50 19 53 23" stroke="#ff8a99" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* Sulan med jetmunstycke */}
        <rect x="4" y="30" width="54" height="7" rx="3.5" fill="#c9ced8" stroke="#0b0b10" strokeWidth="2.5" />
        <rect x="-2" y="26" width="10" height="14" rx="3" fill="#8a93a3" stroke="#0b0b10" strokeWidth="2.2" />
        <line x1="2" y1="28" x2="2" y2="38" stroke="#0b0b10" strokeWidth="1.6" />
    </>
  )
}

/** Ett långt kaninöra med brun spets, roten i (0 0) och spetsen uppåt. */
function BunnyEar() {
  return (
    <>
      <path d={EAR_SHAPE} fill="#fff3dc" stroke="#5a3214" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-2 -6 C-7 -16 -8 -30 -4 -36 C0 -38 4 -36 4 -30 C5 -20 3 -12 2 -6 Z" fill="#ffc9a3" />
          <path d="M-11.5 -38 C-11 -41 -10 -43 -8 -44 C-3 -52 8 -52 10 -42 L10.5 -38 C4 -35 -4 -35 -11.5 -38 Z" fill="#b8733a" stroke="#5a3214" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-9 -16 Q-10 -24 -9 -30" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Sonic: ett par röda löparskor mitt i steget, med fartstreck och snurrande guldringar. */
export function SonicSneakers() {
  return (
    <>
      {/* Fartstreck bakom skorna */}
      <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <line x1="2" y1="44" x2="20" y2="44" />
        <line x1="4" y1="54" x2="26" y2="54" />
        <line x1="2" y1="72" x2="30" y2="72" />
        <line x1="8" y1="82" x2="28" y2="82" />
      </g>
      {/* Ringar som snurrar */}
      <g fill="none">
        <ellipse cx="78" cy="16" rx="9" ry="9" stroke="#8a5a00" strokeWidth="6.5" />
        <ellipse cx="78" cy="16" rx="9" ry="9" stroke="#ffd23f" strokeWidth="3.5" />
        <path d="M72 12 Q74 9 78 8" stroke="#fff6c2" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="56" cy="10" rx="3.5" ry="7" stroke="#8a5a00" strokeWidth="5.5" />
        <ellipse cx="56" cy="10" rx="3.5" ry="7" stroke="#ffd23f" strokeWidth="2.8" />
        <ellipse cx="90" cy="38" rx="5.5" ry="6.5" stroke="#8a5a00" strokeWidth="5.5" />
        <ellipse cx="90" cy="38" rx="5.5" ry="6.5" stroke="#ffd23f" strokeWidth="2.8" />
      </g>
      {/* Bakre skon, uppsparkad */}
      <g transform="translate(14 22) rotate(18) scale(0.85)">
        <Sneaker />
      </g>
      {/* Främre skon, i steget */}
      <g transform="translate(31 57) rotate(-8)">
        <Sneaker />
      </g>
      {/* Dammoln där skon tar i */}
      <g fill="#ffffff" stroke="#9fb6e8" strokeWidth="1.5">
        <circle cx="34" cy="92" r="4" />
        <circle cx="26" cy="94" r="3" />
        <circle cx="40" cy="95" r="2.5" />
      </g>
    </>
  )
}

/** Tails: två fluffiga rävsvansar som snurrar som en propeller. */
export function TailsPropeller() {
  return (
    <>
      {/* Suddig skiva där svansarna snurrar */}
      <circle cx="50" cy="52" r="45" fill="#ffffff" opacity="0.35" />
      {/* Rörelsebågar som följer svansspetsarna */}
      <g fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
        <path d="M12 34 A42 42 0 0 1 34 13" />
        <path d="M88 70 A42 42 0 0 1 66 91" />
      </g>
      <g fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <path d="M8 50 A42 42 0 0 1 10 40" />
        <path d="M92 54 A42 42 0 0 1 90 64" />
      </g>
      <g transform="translate(50 52)">
        {/* Två fluffiga svansar */}
        <g transform="rotate(38)">
          <FoxTail />
        </g>
        <g transform="rotate(218)">
          <FoxTail />
        </g>
        {/* Navet där svansarna sitter ihop */}
        <circle r="7" fill="#ff8a10" stroke="#5a2e00" strokeWidth="2.5" />
        <circle cx="-2" cy="-2" r="2" fill="#ffbf6b" />
      </g>
    </>
  )
}

/** Knuckles: en stor lysande smaragd på en stenpelare. */
export function KnucklesEmerald() {
  return (
    <>
      {/* Ljusstrålar bakom stenen */}
      <g stroke="#eaffd0" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        <line x1="50" y1="2" x2="50" y2="8" />
        <line x1="18" y1="12" x2="23" y2="17" />
        <line x1="82" y1="12" x2="77" y2="17" />
        <line x1="6" y1="38" x2="14" y2="38" />
        <line x1="94" y1="38" x2="86" y2="38" />
        <line x1="12" y1="58" x2="18" y2="55" />
        <line x1="88" y1="58" x2="82" y2="55" />
      </g>
      {/* Grönt sken */}
      <circle cx="50" cy="37" r="36" fill="#f2fff5" opacity="0.5" />
      <circle cx="50" cy="37" r="30" fill="#c9fbd6" />
      {/* Stenpelaren */}
      <path d="M30 70 L70 70 L74 96 L26 96 Z" fill="#a39a8c" stroke="#3b342c" strokeWidth="2.5" strokeLinejoin="round" />
      <g stroke="#3b342c" strokeWidth="1.6" strokeLinecap="round">
        <line x1="28" y1="83" x2="72" y2="83" />
        <line x1="44" y1="70" x2="44" y2="83" />
        <line x1="58" y1="83" x2="58" y2="96" />
        <line x1="38" y1="83" x2="38" y2="96" />
      </g>
      <rect x="20" y="62" width="60" height="10" rx="2" fill="#c2b8a8" stroke="#3b342c" strokeWidth="2.5" />
      <line x1="24" y1="65" x2="44" y2="65" stroke="#e2dacd" strokeWidth="1.8" strokeLinecap="round" />
      {/* Smaragden, slipad med fasetter */}
      <polygon points="38,12 62,12 74,24 74,50 62,62 38,62 26,50 26,24" fill="#22c55e" stroke="#0e3d1f" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="42,20 58,20 66,28 66,46 58,54 42,54 34,46 34,28" fill="#4ade80" stroke="#0e3d1f" strokeWidth="1.6" strokeLinejoin="round" />
      <g stroke="#0e3d1f" strokeWidth="1.6" strokeLinecap="round">
        <line x1="38" y1="12" x2="42" y2="20" />
        <line x1="62" y1="12" x2="58" y2="20" />
        <line x1="74" y1="24" x2="66" y2="28" />
        <line x1="74" y1="50" x2="66" y2="46" />
        <line x1="62" y1="62" x2="58" y2="54" />
        <line x1="38" y1="62" x2="42" y2="54" />
        <line x1="26" y1="50" x2="34" y2="46" />
        <line x1="26" y1="24" x2="34" y2="28" />
      </g>
      <polygon points="38,12 62,12 58,20 42,20" fill="#86efac" />
      <polygon points="26,24 34,28 34,46 26,50" fill="#16a34a" />
      <polygon points="74,24 66,28 66,46 74,50" fill="#15803d" />
      <polygon points="38,62 42,54 58,54 62,62" fill="#15803d" />
      {/* Glans */}
      <path d="M39 26 L48 26 L39 38 Z" fill="#dcfce7" />
      {/* Gnistor */}
      <g fill="#ffffff" stroke="#ffd23f" strokeWidth="1" strokeLinejoin="round">
        <path d="M80 8 L82 14 L88 16 L82 18 L80 24 L78 18 L72 16 L78 14 Z" />
        <path d="M16 26 L17.5 30 L21.5 31.5 L17.5 33 L16 37 L14.5 33 L10.5 31.5 L14.5 30 Z" />
        <path d="M84 44 L85 47 L88 48 L85 49 L84 52 L83 49 L80 48 L83 47 Z" />
      </g>
    </>
  )
}

/** Amy: en stor leksakshammare med hjärtan som poppar runt den. */
export function AmyHammer() {
  return (
    <>
      {/* Svischstreck efter slaget */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <path d="M10 46 Q12 26 28 12" />
        <path d="M8 62 Q8 44 18 30" />
      </g>
      {/* Hammaren, lite snett */}
      <g transform="translate(54 44) rotate(-28)">
        {/* Skaftet */}
        <rect x="-6" y="8" width="12" height="46" rx="5" fill="#ffd23f" stroke="#4a1028" strokeWidth="2.5" />
        <g stroke="#4a1028" strokeWidth="1.6" strokeLinecap="round">
          <line x1="-6" y1="36" x2="6" y2="40" />
          <line x1="-6" y1="42" x2="6" y2="46" />
        </g>
        <line x1="-2.5" y1="12" x2="-2.5" y2="30" stroke="#fff3b0" strokeWidth="2" strokeLinecap="round" />
        <circle cx="0" cy="56" r="7" fill="#ff4d6d" stroke="#4a1028" strokeWidth="2.5" />
        {/* Huvudet */}
        <rect x="-27" y="-22" width="54" height="32" rx="10" fill="#e8173b" stroke="#4a1028" strokeWidth="2.5" />
        <rect x="-20" y="-22" width="7" height="32" fill="#ffd23f" stroke="#4a1028" strokeWidth="2" />
        <rect x="13" y="-22" width="7" height="32" fill="#ffd23f" stroke="#4a1028" strokeWidth="2" />
        <rect x="-27" y="-22" width="54" height="32" rx="10" fill="none" stroke="#4a1028" strokeWidth="2.5" />
        <path d="M-9 -16 L9 -16" stroke="#ff8fa3" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-24 -12 Q-24 -17 -21 -18" stroke="#ff8fa3" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Hjärtan som poppar */}
      <g stroke="#4a1028" strokeWidth="1.8" strokeLinejoin="round">
        <path transform="translate(86 20) rotate(15) scale(0.95)" d="M0 5 C-10 -2 -8 -10 -3 -10 C-1 -10 0 -8.5 0 -7 C0 -8.5 1 -10 3 -10 C8 -10 10 -2 0 5 Z" fill="#ff2d55" />
        <path transform="translate(20 82) rotate(-15) scale(0.8)" d="M0 5 C-10 -2 -8 -10 -3 -10 C-1 -10 0 -8.5 0 -7 C0 -8.5 1 -10 3 -10 C8 -10 10 -2 0 5 Z" fill="#ffffff" />
        <path transform="translate(88 64) rotate(10) scale(0.7)" d="M0 5 C-10 -2 -8 -10 -3 -10 C-1 -10 0 -8.5 0 -7 C0 -8.5 1 -10 3 -10 C8 -10 10 -2 0 5 Z" fill="#ffffff" />
        <path transform="translate(40 10) rotate(-12) scale(0.65)" d="M0 5 C-10 -2 -8 -10 -3 -10 C-1 -10 0 -8.5 0 -7 C0 -8.5 1 -10 3 -10 C8 -10 10 -2 0 5 Z" fill="#ff2d55" />
        <path transform="translate(30 62) rotate(-20) scale(0.6)" d="M0 5 C-10 -2 -8 -10 -3 -10 C-1 -10 0 -8.5 0 -7 C0 -8.5 1 -10 3 -10 C8 -10 10 -2 0 5 Z" fill="#ff2d55" />
      </g>
    </>
  )
}

/** Shadow: ett par svarta och röda raketskor med lågor bakåt. */
export function ShadowRocketShoes() {
  return (
    <>
      {/* Ljust sken så att de svarta skorna syns */}
      <circle cx="56" cy="50" r="38" fill="#ffffff" opacity="0.18" />
      {/* Fartstreck */}
      <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7">
        <line x1="4" y1="20" x2="22" y2="20" />
        <line x1="4" y1="64" x2="14" y2="64" />
        <line x1="6" y1="94" x2="26" y2="94" />
      </g>
      {/* Bakre skon */}
      <g transform="translate(44 12) rotate(-6) scale(0.8)">
        <RocketShoe />
      </g>
      {/* Främre skon */}
      <g transform="translate(36 52) rotate(-6)">
        <RocketShoe />
      </g>
    </>
  )
}

/** Cream: långa kaninöron som flaxar för att flyga, och en orange fluga under. */
export function CreamEars() {
  return (
    <>
      {/* Rörelsebågar när öronen flaxar */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M10 46 Q8 30 16 16" />
        <path d="M90 46 Q92 30 84 16" />
        <path d="M30 6 Q38 2 44 4" />
        <path d="M70 6 Q62 2 56 4" />
      </g>
      {/* Öronen i nedre läget, suddiga */}
      <g opacity="0.45">
        <g transform="translate(50 60) rotate(-62)"><path d={EAR_SHAPE} fill="#ffffff" /></g>
        <g transform="translate(50 60) scale(-1 1) rotate(-62)"><path d={EAR_SHAPE} fill="#ffffff" /></g>
      </g>
      {/* Vänster öra */}
      <g transform="translate(46 60) rotate(-24)">
        <BunnyEar />
      </g>
      {/* Höger öra */}
      <g transform="translate(54 60) scale(-1 1) rotate(-24)">
        <BunnyEar />
      </g>
      {/* Fluffig tofs där öronen sitter */}
      <circle cx="50" cy="61" r="9" fill="#fff3dc" stroke="#5a3214" strokeWidth="2.5" />
      <path d="M44 57 Q50 53 56 57" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Fluga */}
      <g stroke="#5a3214" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M50 84 L33 75 Q29 84 33 93 Z" fill="#ff7a1a" />
        <path d="M50 84 L67 75 Q71 84 67 93 Z" fill="#ff7a1a" />
        <rect x="44" y="78" width="12" height="12" rx="4" fill="#ffa040" />
      </g>
      <g stroke="#ffc08a" strokeWidth="1.8" strokeLinecap="round">
        <line x1="35" y1="80" x2="37" y2="88" />
        <line x1="65" y1="80" x2="63" y2="88" />
      </g>
    </>
  )
}

/** Silver: stenar och en trälåda som svävar i ett cyan sken (tankekraft). */
export function SilverTelekinesis() {
  return (
    <>
      {/* Cyan sken runt allt som svävar */}
      <g fill="#7af5ff" stroke="#7af5ff" strokeWidth="9" strokeLinejoin="round" opacity="0.55">
        <path transform="translate(52 50) rotate(-12) scale(1.12)" d="M-16 -16 L16 -16 L16 16 L-16 16 Z" />
        <path transform="translate(22 26) rotate(10)" d="M-12 -4 L-6 -12 L6 -11 L13 -2 L9 9 L-5 11 L-13 5 Z" />
        <path transform="translate(80 28) rotate(-20)" d="M-8 -2 L-3 -8 L6 -6 L8 3 L2 8 L-7 6 Z" />
        <path transform="translate(24 78)" d="M-6 -1 L-2 -6 L5 -4 L6 3 L0 6 L-5 4 Z" />
        <path transform="translate(80 76) rotate(30)" d="M-8 -2 L-3 -8 L6 -6 L8 3 L2 8 L-7 6 Z" />
      </g>
      {/* Energibågar runt lådan */}
      <g fill="none" stroke="#18d4f0" strokeWidth="2.4" strokeLinecap="round">
        <path d="M28 40 Q26 50 30 60" />
        <path d="M76 40 Q78 50 74 60" />
        <path d="M40 24 Q50 21 60 24" />
        <path d="M40 78 Q50 81 60 78" />
      </g>
      {/* Lådan */}
      <g transform="translate(52 50) rotate(-12) scale(1.12)">
        <rect x="-16" y="-16" width="32" height="32" rx="2" fill="#d99a52" stroke="#4a2c10" strokeWidth="2.5" />
        <g stroke="#4a2c10" strokeWidth="1.6">
          <line x1="-16" y1="-5" x2="16" y2="-5" />
          <line x1="-16" y1="5" x2="16" y2="5" />
        </g>
        <rect x="-16" y="-16" width="32" height="32" rx="2" fill="none" stroke="#4a2c10" strokeWidth="2.5" />
        <path d="M-13 -13 L13 13" stroke="#a8682c" strokeWidth="4" strokeLinecap="round" />
        <path d="M-13 -13 L13 13" stroke="#4a2c10" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="-12" y1="-12" x2="-4" y2="-12" stroke="#f2c28a" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* Stenar */}
      <g fill="#9a8672" stroke="#3b2f24" strokeWidth="2.2" strokeLinejoin="round">
        <path transform="translate(22 26) rotate(10)" d="M-12 -4 L-6 -12 L6 -11 L13 -2 L9 9 L-5 11 L-13 5 Z" />
        <path transform="translate(80 28) rotate(-20)" d="M-8 -2 L-3 -8 L6 -6 L8 3 L2 8 L-7 6 Z" />
        <path transform="translate(24 78)" d="M-6 -1 L-2 -6 L5 -4 L6 3 L0 6 L-5 4 Z" />
        <path transform="translate(80 76) rotate(30)" d="M-8 -2 L-3 -8 L6 -6 L8 3 L2 8 L-7 6 Z" />
      </g>
      <g stroke="#c9b8a4" strokeWidth="1.6" strokeLinecap="round">
        <line x1="15" y1="22" x2="21" y2="18" />
        <line x1="76" y1="25" x2="80" y2="23" />
      </g>
      {/* Cyan gnistor */}
      <g fill="#e6fdff" stroke="#00b8d9" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M50 6 L51.8 11 L57 12.5 L51.8 14 L50 19 L48.2 14 L43 12.5 L48.2 11 Z" />
        <path d="M90 52 L91.3 55.5 L95 56.5 L91.3 57.5 L90 61 L88.7 57.5 L85 56.5 L88.7 55.5 Z" />
        <path d="M10 52 L11.3 55.5 L15 56.5 L11.3 57.5 L10 61 L8.7 57.5 L5 56.5 L8.7 55.5 Z" />
        <path d="M52 86 L53.5 90 L57.5 91.3 L53.5 92.6 L52 96.5 L50.5 92.6 L46.5 91.3 L50.5 90 Z" />
      </g>
    </>
  )
}

/** Rouge: en öppen skattkista full av juveler och mynt. */
export function RougeTreasure() {
  return (
    <>
      {/* Gnistor */}
      <g fill="#ffffff" stroke="#ffd23f" strokeWidth="1" strokeLinejoin="round">
        <path d="M14 14 L16 20 L22 22 L16 24 L14 30 L12 24 L6 22 L12 20 Z" />
        <path d="M88 8 L89.5 12.5 L94 14 L89.5 15.5 L88 20 L86.5 15.5 L82 14 L86.5 12.5 Z" />
        <path d="M90 46 L91 49 L94 50 L91 51 L90 54 L89 51 L86 50 L89 49 Z" />
      </g>
      {/* Locket, uppfällt bakåt */}
      <path d="M22 50 L26 22 Q50 14 74 22 L78 50 Z" fill="#8a4b20" stroke="#3a1c08" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M27 46 L30 26 Q50 20 70 26 L73 46 Z" fill="#4a2410" />
      <g stroke="#3a1c08" strokeWidth="2" fill="#ffc21a" strokeLinejoin="round">
        <path d="M34 50 L36 19 L42 18 L40 50 Z" />
        <path d="M60 50 L58 18 L64 19 L66 50 Z" />
      </g>
      {/* Högen med mynt */}
      <g fill="#ffc21a" stroke="#8a5a00" strokeWidth="1.8">
        <ellipse cx="30" cy="54" rx="8" ry="5" />
        <ellipse cx="44" cy="48" rx="8" ry="5" />
        <ellipse cx="58" cy="50" rx="8" ry="5" />
        <ellipse cx="70" cy="55" rx="8" ry="5" />
        <ellipse cx="50" cy="56" rx="8" ry="5" />
        <ellipse cx="38" cy="58" rx="8" ry="5" />
        <ellipse cx="63" cy="60" rx="8" ry="5" />
      </g>
      {/* Juveler: diamant, rubin, smaragd */}
      <g stroke="#1f2a44" strokeWidth="2" strokeLinejoin="round">
        <path d="M42 34 L50 30 L58 34 L50 46 Z" fill="#bff3ff" />
        <path d="M42 34 L58 34" fill="none" />
        <path d="M24 44 L30 38 L36 44 L30 52 Z" fill="#ff2d55" />
        <path d="M64 42 L68 37 L76 38 L77 45 L70 49 Z" fill="#2ecc71" />
      </g>
      <path d="M46 34 L50 31 L52 34 Z" fill="#ffffff" />
      {/* Kistan */}
      <rect x="18" y="58" width="64" height="34" rx="3" fill="#a65e2a" stroke="#3a1c08" strokeWidth="2.5" />
      <g stroke="#3a1c08" strokeWidth="1.6">
        <line x1="18" y1="70" x2="82" y2="70" />
        <line x1="18" y1="81" x2="82" y2="81" />
      </g>
      <g fill="#ffc21a" stroke="#3a1c08" strokeWidth="2" strokeLinejoin="round">
        <rect x="16" y="56" width="68" height="7" rx="2" />
        <rect x="32" y="56" width="7" height="36" />
        <rect x="61" y="56" width="7" height="36" />
        <rect x="44" y="64" width="12" height="13" rx="2" />
      </g>
      <circle cx="50" cy="69" r="2" fill="#3a1c08" />
      <rect x="48.8" y="69" width="2.4" height="5" fill="#3a1c08" />
      <line x1="22" y1="60" x2="30" y2="60" stroke="#fff3b0" strokeWidth="1.6" strokeLinecap="round" />
      {/* Mynt och en rubin som ramlat ut */}
      <g fill="#ffc21a" stroke="#8a5a00" strokeWidth="1.8">
        <ellipse cx="10" cy="90" rx="6" ry="4" />
        <ellipse cx="90" cy="88" rx="5" ry="6" />
        <ellipse cx="86" cy="96" rx="6" ry="3.5" />
      </g>
      <path d="M8 72 L12 68 L16 72 L12 78 Z" fill="#bff3ff" stroke="#1f2a44" strokeWidth="1.8" strokeLinejoin="round" />
    </>
  )
}

/** Big: ett böjt fiskespö med en fisk som hoppar upp ur vattnet och en liten groda på spöet. */
export function BigFishing() {
  return (
    <>
      {/* Fiskelinan */}
      <path d="M82 20 Q80 36 75 52" fill="none" stroke="#ffffff" strokeWidth="1.4" />
      {/* Spöet, böjt av fisken */}
      <path d="M6 76 Q34 24 82 20" fill="none" stroke="#2a1a3a" strokeWidth="6" strokeLinecap="round" />
      <path d="M6 76 Q34 24 82 20" fill="none" stroke="#c98a4b" strokeWidth="3" strokeLinecap="round" />
      <path d="M5 78 Q8 70 13 64" fill="none" stroke="#2a1a3a" strokeWidth="8" strokeLinecap="round" />
      <path d="M5 78 Q8 70 13 64" fill="none" stroke="#4a4a58" strokeWidth="5" strokeLinecap="round" />
      {/* Rullen */}
      <circle cx="16" cy="72" r="6" fill="#d0d6e0" stroke="#2a1a3a" strokeWidth="2.2" />
      <circle cx="16" cy="72" r="2" fill="#2a1a3a" />
      {/* Vattnet */}
      <path d="M0 80 Q8 75 16 80 T32 80 T48 80 T64 80 T80 80 T100 80 L100 100 L0 100 Z" fill="#3ba3ff" stroke="#16306b" strokeWidth="2.2" strokeLinejoin="round" />
      <g fill="none" stroke="#bfe6ff" strokeWidth="1.8" strokeLinecap="round">
        <path d="M34 88 q4 -2 8 0" />
        <path d="M78 92 q4 -2 8 0" />
      </g>
      {/* Fisken som hoppar */}
      <g transform="translate(70 64) rotate(-70)">
        <path d="M-10 0 L-20 -8 L-18 0 L-20 8 Z" fill="#ff8c1a" stroke="#4a1f00" strokeWidth="2.2" strokeLinejoin="round" />
        <ellipse cx="0" cy="0" rx="13" ry="7.5" fill="#ffb02e" stroke="#4a1f00" strokeWidth="2.2" />
        <path d="M-2 -7 L2 -11 L5 -6.5" fill="#ff8c1a" stroke="#4a1f00" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M-7 3 Q0 6 8 3" stroke="#ffe08a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <circle cx="6" cy="-2" r="2" fill="#4a1f00" />
        <circle cx="6.6" cy="-2.6" r="0.7" fill="#ffffff" />
      </g>
      {/* Stänk */}
      <g fill="#bfe6ff" stroke="#16306b" strokeWidth="1.4">
        <path d="M56 76 q-3 -6 0 -9 q3 3 0 9 Z" />
        <path d="M86 74 q-3 -5 0 -8 q3 3 0 8 Z" />
        <circle cx="62" cy="70" r="1.8" />
        <circle cx="82" cy="68" r="1.6" />
      </g>
      {/* Grodan som sitter på spöet */}
      <g transform="translate(35 40) rotate(-18) scale(1.25)">
        <ellipse cx="0" cy="-6" rx="9" ry="7" fill="#5cc93f" stroke="#1f4a12" strokeWidth="2.2" />
        <circle cx="-5" cy="-12" r="3.6" fill="#5cc93f" stroke="#1f4a12" strokeWidth="2" />
        <circle cx="5" cy="-12" r="3.6" fill="#5cc93f" stroke="#1f4a12" strokeWidth="2" />
        <circle cx="-5" cy="-12.5" r="1.4" fill="#1f4a12" />
        <circle cx="5" cy="-12.5" r="1.4" fill="#1f4a12" />
        <ellipse cx="0" cy="-3" rx="5" ry="3" fill="#c7f2a4" />
        <path d="M-4 -7 Q0 -4 4 -7" stroke="#1f4a12" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <ellipse cx="-7" cy="0" rx="3.5" ry="2" fill="#5cc93f" stroke="#1f4a12" strokeWidth="1.8" />
        <ellipse cx="7" cy="0" rx="3.5" ry="2" fill="#5cc93f" stroke="#1f4a12" strokeWidth="1.8" />
      </g>
    </>
  )
}

/** Dr. Eggman: en rund, fånig robot med borrarm och ett jätteägg bredvid. */
export function EggmanRobot() {
  return (
    <>
      {/* Marken */}
      <ellipse cx="50" cy="92" rx="48" ry="6" fill="#000000" opacity="0.18" />
      {/* Jätteägget bredvid */}
      <path d="M80 92 C66 92 64 80 66 70 C68 58 74 50 80 50 C86 50 92 58 94 70 C96 80 94 92 80 92 Z" fill="#fffaf0" stroke="#2b2b33" strokeWidth="2.5" />
      <g fill="#ffd9a0">
        <circle cx="74" cy="66" r="3" />
        <circle cx="86" cy="76" r="3.5" />
        <circle cx="78" cy="84" r="2.2" />
      </g>
      <path d="M72 58 Q75 54 79 53" stroke="#ffffff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Benen */}
      <g stroke="#2b2b33" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="26" y="74" width="7" height="12" fill="#8a93a3" />
        <rect x="45" y="74" width="7" height="12" fill="#8a93a3" />
        <path d="M20 92 Q20 84 29 84 Q38 84 38 92 Z" fill="#e63946" />
        <path d="M40 92 Q40 84 49 84 Q58 84 58 92 Z" fill="#e63946" />
      </g>
      {/* Borrarmen uppåt */}
      <g stroke="#2b2b33" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="9" y="34" width="8" height="20" rx="3" fill="#8a93a3" />
        <rect x="6" y="28" width="14" height="8" rx="2" fill="#e63946" />
        <path d="M7 28 L13 6 L19 28 Z" fill="#ffd23f" />
      </g>
      <g stroke="#2b2b33" strokeWidth="1.5" strokeLinecap="round">
        <line x1="8.5" y1="23" x2="17.5" y2="20" />
        <line x1="10" y1="17" x2="16" y2="14.5" />
      </g>
      {/* Snurrstreck runt borren */}
      <g fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round">
        <path d="M4 12 Q2 18 4 22" />
        <path d="M22 12 Q24 18 22 22" />
      </g>
      {/* Kroppen */}
      <circle cx="39" cy="56" r="23" fill="#c9ced8" stroke="#2b2b33" strokeWidth="2.5" />
      <rect x="28" y="56" width="22" height="13" rx="3" fill="#e63946" stroke="#2b2b33" strokeWidth="2" />
      <g stroke="#2b2b33" strokeWidth="1.4">
        <circle cx="33" cy="62.5" r="2.2" fill="#ffd23f" />
        <circle cx="39" cy="62.5" r="2.2" fill="#7af5ff" />
        <circle cx="45" cy="62.5" r="2.2" fill="#ffd23f" />
      </g>
      <g fill="#2b2b33">
        <circle cx="22" cy="58" r="1.2" />
        <circle cx="56" cy="58" r="1.2" />
      </g>
      <path d="M24 46 Q28 38 36 36" stroke="#ffffff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Högerarmen mot ägget */}
      <g stroke="#2b2b33" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M60 58 L66 62" fill="none" strokeWidth="6" strokeLinecap="round" />
        <path d="M60 58 L66 62" fill="none" stroke="#8a93a3" strokeWidth="3" strokeLinecap="round" />
        <circle cx="67" cy="63" r="4.5" fill="#e63946" />
      </g>
      {/* Huvudet: kupol med fåniga ögon och antenn */}
      <line x1="39" y1="22" x2="39" y2="12" stroke="#2b2b33" strokeWidth="2.2" />
      <circle cx="39" cy="10" r="4" fill="#ffd23f" stroke="#2b2b33" strokeWidth="2" />
      <path d="M24 38 Q24 22 39 22 Q54 22 54 38 Z" fill="#e63946" stroke="#2b2b33" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="33" cy="31" r="5.5" fill="#ffffff" stroke="#2b2b33" strokeWidth="2" />
      <circle cx="46" cy="30" r="6.5" fill="#ffffff" stroke="#2b2b33" strokeWidth="2" />
      <circle cx="34.5" cy="32" r="2.2" fill="#2b2b33" />
      <circle cx="44" cy="28" r="2.6" fill="#2b2b33" />
      <path d="M27 36 Q26 30 28 27" stroke="#ff9aa2" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </>
  )
}
