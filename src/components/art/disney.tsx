
/**
 * Disney: Musse, Mimmi, Kalle, Kajsa, Långben, Pluto, Joakim, Knattarna, Stitch och Lilo.
 * Bilderna visar saker figurerna är kända för – aldrig figurerna själva. Se CharacterArt.tsx för reglerna.
 */

/** Musse Pigg: en gammaldags ångbåtsratt i trä, med visselnoter som svävar upp. */
export function SteamboatWheel() {
  return (
    <>
      {/* Visselnoter som svävar upp */}
      <g fill="#1d1d2b" stroke="#1d1d2b" strokeLinecap="round">
        <ellipse cx="66" cy="26" rx="4.6" ry="3.4" transform="rotate(-20 66 26)" />
        <line x1="70" y1="25" x2="70" y2="8" strokeWidth="2.2" />
        <path d="M70 8 Q76 11 77 17 Q74 13 70 13 Z" strokeWidth="1" />
        <ellipse cx="80" cy="44" rx="4" ry="3" transform="rotate(-20 80 44)" />
        <ellipse cx="92" cy="40" rx="4" ry="3" transform="rotate(-20 92 40)" />
        <line x1="83.5" y1="43" x2="83.5" y2="28" strokeWidth="2" />
        <line x1="95.5" y1="39" x2="95.5" y2="24" strokeWidth="2" />
        <path d="M83.5 28 L95.5 24 L95.5 28 L83.5 32 Z" strokeWidth="1" strokeLinejoin="round" />
      </g>
      <g fill="#ffffff" opacity="0.7">
        <ellipse cx="65" cy="25" rx="1.6" ry="1" />
        <ellipse cx="79" cy="43" rx="1.3" ry="0.8" />
        <ellipse cx="91" cy="39" rx="1.3" ry="0.8" />
      </g>
      {/* Handtagen utanför ringen */}
      <g transform="rotate(15 40 58)" fill="#b8743a" stroke="#3b2410" strokeWidth="2.2">
        <rect x="36.2" y="20" width="7.6" height="13" rx="3.8" />
        <rect x="36.2" y="83" width="7.6" height="13" rx="3.8" />
      </g>
      <g transform="rotate(60 40 58)" fill="#b8743a" stroke="#3b2410" strokeWidth="2.2">
        <rect x="36.2" y="20" width="7.6" height="13" rx="3.8" />
        <rect x="36.2" y="83" width="7.6" height="13" rx="3.8" />
      </g>
      <g transform="rotate(105 40 58)" fill="#b8743a" stroke="#3b2410" strokeWidth="2.2">
        <rect x="36.2" y="20" width="7.6" height="13" rx="3.8" />
        <rect x="36.2" y="83" width="7.6" height="13" rx="3.8" />
      </g>
      <g transform="rotate(150 40 58)" fill="#b8743a" stroke="#3b2410" strokeWidth="2.2">
        <rect x="36.2" y="20" width="7.6" height="13" rx="3.8" />
        <rect x="36.2" y="83" width="7.6" height="13" rx="3.8" />
      </g>
      {/* Ekrarna */}
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(15 40 58)" stroke="#3b2410" strokeWidth="7.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(60 40 58)" stroke="#3b2410" strokeWidth="7.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(105 40 58)" stroke="#3b2410" strokeWidth="7.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(150 40 58)" stroke="#3b2410" strokeWidth="7.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(15 40 58)" stroke="#b8743a" strokeWidth="3.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(60 40 58)" stroke="#b8743a" strokeWidth="3.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(105 40 58)" stroke="#b8743a" strokeWidth="3.5" />
      <line x1="40" y1="31" x2="40" y2="85" transform="rotate(150 40 58)" stroke="#b8743a" strokeWidth="3.5" />
      {/* Ringen */}
      <circle cx="40" cy="58" r="23" fill="none" stroke="#3b2410" strokeWidth="11" />
      <circle cx="40" cy="58" r="23" fill="none" stroke="#b8743a" strokeWidth="6.5" />
      <path d="M19 52 A22 22 0 0 1 34 37" fill="none" stroke="#e0a46a" strokeWidth="2" strokeLinecap="round" />
      {/* Mässingsnav i mitten */}
      <circle cx="40" cy="58" r="8" fill="#f2c14e" stroke="#3b2410" strokeWidth="2.5" />
      <circle cx="40" cy="58" r="3" fill="#3b2410" />
      <path d="M35 55 Q36 52 39 52" fill="none" stroke="#fff3c4" strokeWidth="1.6" strokeLinecap="round" />
    </>
  )
}

/** Mimmi Pigg: en stor röd rosett med vita prickar och glitter runt om. */
export function PolkaDotBow() {
  return (
    <>
      {/* Glitter runt rosetten */}
      <g fill="#fff6a8" stroke="#e0a800" strokeWidth="1" strokeLinejoin="round">
        <path d="M14 14 L16 20 L22 22 L16 24 L14 30 L12 24 L6 22 L12 20 Z" />
        <path d="M86 12 L87.5 17 L92 18.5 L87.5 20 L86 25 L84.5 20 L80 18.5 L84.5 17 Z" />
        <path d="M88 80 L89.5 85 L94 86.5 L89.5 88 L88 93 L86.5 88 L82 86.5 L86.5 85 Z" />
        <path d="M10 74 L11 77.5 L14.5 78.5 L11 79.5 L10 83 L9 79.5 L5.5 78.5 L9 77.5 Z" />
      </g>
      {/* Banden som hänger ner */}
      <path d="M46 52 L30 88 L38 84 L42 92 L52 56 Z" fill="#e8202a" stroke="#5a0c14" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M54 52 L70 88 L62 84 L58 92 L48 56 Z" fill="#e8202a" stroke="#5a0c14" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Öglorna */}
      <path d="M48 46 C38 30 12 22 9 36 C6 50 10 68 22 66 C32 64 42 56 48 52 Z" fill="#e8202a" stroke="#5a0c14" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M52 46 C62 30 88 22 91 36 C94 50 90 68 78 66 C68 64 58 56 52 52 Z" fill="#e8202a" stroke="#5a0c14" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Veck i öglorna */}
      <g fill="none" stroke="#a5121b" strokeWidth="1.8" strokeLinecap="round">
        <path d="M44 48 C34 42 24 40 18 44" />
        <path d="M44 51 C36 54 28 58 22 58" />
        <path d="M56 48 C66 42 76 40 82 44" />
        <path d="M56 51 C64 54 72 58 78 58" />
      </g>
      {/* Vita prickar */}
      <g fill="#ffffff" stroke="#5a0c14" strokeWidth="0.8">
        <circle cx="20" cy="34" r="3.6" />
        <circle cx="14" cy="50" r="3" />
        <circle cx="30" cy="48" r="3.2" />
        <circle cx="24" cy="61" r="2.6" />
        <circle cx="36" cy="38" r="2.6" />
        <circle cx="80" cy="34" r="3.6" />
        <circle cx="86" cy="50" r="3" />
        <circle cx="70" cy="48" r="3.2" />
        <circle cx="76" cy="61" r="2.6" />
        <circle cx="64" cy="38" r="2.6" />
        <circle cx="38" cy="78" r="2.6" />
        <circle cx="62" cy="78" r="2.6" />
        <circle cx="44" cy="66" r="2.2" />
        <circle cx="56" cy="66" r="2.2" />
      </g>
      {/* Knuten i mitten */}
      <rect x="41" y="40" width="18" height="20" rx="6" fill="#ff3b44" stroke="#5a0c14" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="3" fill="#ffffff" stroke="#5a0c14" strokeWidth="0.8" />
      {/* Glans */}
      <path d="M14 32 Q16 26 22 26" fill="none" stroke="#ff9aa0" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M44 44 Q46 42 49 42" fill="none" stroke="#ff9aa0" strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

/** Kalle Anka: en blå-vit sjömansmössa med fladdrande svarta band och ett argt klottermoln ovanför. */
export function SailorHat() {
  return (
    <>
      {/* Arga klotter-molnet */}
      <path d="M22 30 Q15 30 15 24 Q15 17 23 17 Q25 9 34 10 Q40 3 49 6 Q56 2 63 7 Q72 5 75 13 Q84 13 85 21 Q86 30 77 30 Z" fill="#5b5f6e" stroke="#22242c" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M26 24 C30 10 40 14 34 22 C30 28 42 28 44 16 C46 8 54 14 48 22 C44 28 56 28 58 16 C60 8 68 14 62 22 C58 28 70 27 74 19" fill="none" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Röd ilsken-symbol */}
      <g fill="none" stroke="#ff3b30" strokeWidth="2.4" strokeLinecap="round">
        <path d="M83 10 Q87 10 87 6" />
        <path d="M95 10 Q91 10 91 6" />
        <path d="M83 14 Q87 14 87 18" />
        <path d="M95 14 Q91 14 91 18" />
      </g>
      <path d="M86 30 L80 40 L85 40 L79 50 L91 37 L86 37 L90 30 Z" fill="#ffd23f" stroke="#c77700" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M14 32 L10 39 L13 39 L9 46 L17 37 L14 37 L17 32 Z" fill="#ffd23f" stroke="#c77700" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Banden som fladdrar bakåt */}
      <path d="M66 72 C76 66 84 74 97 64 L97 73 L92 70 C84 80 76 76 68 80 Z" fill="#1a1a1a" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M66 77 C76 80 80 90 95 88 L91 93 L96 97 C80 100 72 90 64 84 Z" fill="#1a1a1a" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" />
      <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85">
        <line x1="80" y1="58" x2="94" y2="55" />
        <line x1="84" y1="62" x2="97" y2="60" />
      </g>
      {/* Mössan: blå kulle */}
      <path d="M10 76 C6 56 22 42 42 42 C62 42 78 56 74 76 Z" fill="#3f8fff" stroke="#0d1b3a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M20 58 Q28 49 40 48" fill="none" stroke="#a9d1ff" strokeWidth="2.4" strokeLinecap="round" />
      {/* Svart band */}
      <path d="M9 70 Q42 64 75 70 L75 79 Q42 73 9 79 Z" fill="#1a1a1a" stroke="#0d1b3a" strokeWidth="2" strokeLinejoin="round" />
      {/* Vit kant nertill */}
      <path d="M7 78 Q42 72 77 78 Q78 85 74 86 Q42 80 10 86 Q6 85 7 78 Z" fill="#ffffff" stroke="#0d1b3a" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Knapp på toppen */}
      <ellipse cx="42" cy="42" rx="6" ry="2.6" fill="#ffffff" stroke="#0d1b3a" strokeWidth="2" />
    </>
  )
}

/** Kajsa Anka: en rosa handväska med hjärtlås, blommor och en liten handspegel. */
export function Handbag() {
  return (
    <>
      {/* Handspegel till höger */}
      <path d="M80 62 L88 90" stroke="#6b3d00" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M80 62 L88 90" stroke="#f2c14e" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="77" cy="46" rx="14" ry="17" transform="rotate(-15 77 46)" fill="#f2c14e" stroke="#6b3d00" strokeWidth="2.4" />
      <ellipse cx="77" cy="46" rx="10" ry="13" transform="rotate(-15 77 46)" fill="#bfe8ff" stroke="#6b3d00" strokeWidth="1.5" />
      <path d="M71 42 L77 36 M72 49 L82 39" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      {/* Väskans handtag */}
      <path d="M24 50 C24 22 56 22 56 50" fill="none" stroke="#4a1a3a" strokeWidth="7" strokeLinecap="round" />
      <path d="M24 50 C24 22 56 22 56 50" fill="none" stroke="#ff9cc8" strokeWidth="3.5" strokeLinecap="round" />
      {/* Väskan */}
      <path d="M14 50 L66 50 L72 88 Q72 92 68 92 L12 92 Q8 92 8 88 Z" fill="#ff6fae" stroke="#4a1a3a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 50 L68 50 L66 62 Q40 70 14 62 Z" fill="#ff8fc0" stroke="#4a1a3a" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M16 54 L30 54" stroke="#ffd0e6" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 72 L13 86" stroke="#ffb3d6" strokeWidth="2" strokeLinecap="round" />
      {/* Hjärtlåset */}
      <path d="M40 74 C32 68 30 62 35 60 C38 59 40 61 40 63 C40 61 42 59 45 60 C50 62 48 68 40 74 Z" fill="#e8202a" stroke="#6b3d00" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M35.5 62.5 Q36 61 37.5 61" fill="none" stroke="#ffb3b8" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="40" cy="63" r="1.4" fill="#f2c14e" stroke="#6b3d00" strokeWidth="0.8" />
      {/* Blommor */}
      <g stroke="#2a6b1e" strokeWidth="2.2" strokeLinecap="round">
        <line x1="86" y1="96" x2="84" y2="82" />
      </g>
      <g fill="#ffffff" stroke="#4a1a3a" strokeWidth="1.4">
        <circle cx="14" cy="22" r="4" />
        <circle cx="22" cy="18" r="4" />
        <circle cx="24" cy="27" r="4" />
        <circle cx="17" cy="31" r="4" />
        <circle cx="11" cy="28" r="3.6" />
      </g>
      <circle cx="18" cy="25" r="3.6" fill="#ffd23f" stroke="#a36a00" strokeWidth="1.4" />
      <g fill="#ffe14d" stroke="#4a1a3a" strokeWidth="1.4">
        <circle cx="56" cy="12" r="3.4" />
        <circle cx="63" cy="10" r="3.4" />
        <circle cx="65" cy="17" r="3.4" />
        <circle cx="59" cy="21" r="3.4" />
        <circle cx="53" cy="18" r="3.2" />
      </g>
      <circle cx="59" cy="15.5" r="2.8" fill="#ff6f3c" stroke="#a33a00" strokeWidth="1.2" />
      <g fill="#ffffff" stroke="#4a1a3a" strokeWidth="1.2">
        <circle cx="82" cy="80" r="3" />
        <circle cx="88" cy="79" r="3" />
        <circle cx="89" cy="85" r="3" />
        <circle cx="83" cy="87" r="3" />
      </g>
      <circle cx="85.5" cy="83" r="2.3" fill="#ff6fae" stroke="#4a1a3a" strokeWidth="1" />
    </>
  )
}

/** Långben: skidor och stavar i kors som flyger över en snöig backe. */
export function FlyingSkis() {
  return (
    <>
      {/* Snöig backe */}
      <path d="M0 82 Q30 70 60 78 Q80 84 100 76 L100 100 L0 100 Z" fill="#ffffff" stroke="#7aa6c9" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 90 Q30 84 50 88 M62 92 Q78 90 92 86" fill="none" stroke="#c4dcf0" strokeWidth="2" strokeLinecap="round" />
      {/* Fartstreck */}
      <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <line x1="4" y1="40" x2="18" y2="46" />
        <line x1="2" y1="52" x2="14" y2="57" />
        <line x1="8" y1="28" x2="20" y2="34" />
      </g>
      {/* Snöpuffar */}
      <g fill="#ffffff" stroke="#7aa6c9" strokeWidth="1.2">
        <circle cx="14" cy="70" r="5" />
        <circle cx="21" cy="67" r="4" />
        <circle cx="8" cy="66" r="3.5" />
        <circle cx="88" cy="64" r="4" />
        <circle cx="94" cy="60" r="3" />
        <circle cx="80" cy="12" r="2.5" />
        <circle cx="26" cy="12" r="2" />
      </g>
      {/* Stavarna i kors */}
      <g strokeLinecap="round">
        <line x1="30" y1="14" x2="72" y2="66" stroke="#20304a" strokeWidth="4.5" />
        <line x1="30" y1="14" x2="72" y2="66" stroke="#c8d2dc" strokeWidth="2" />
        <line x1="72" y1="16" x2="28" y2="64" stroke="#20304a" strokeWidth="4.5" />
        <line x1="72" y1="16" x2="28" y2="64" stroke="#c8d2dc" strokeWidth="2" />
      </g>
      <g fill="#1a1a1a">
        <rect x="27" y="10" width="5" height="9" rx="2" transform="rotate(-39 29.5 14.5)" />
        <rect x="70" y="11" width="5" height="9" rx="2" transform="rotate(42 72.5 15.5)" />
      </g>
      <g fill="#ffd23f" stroke="#20304a" strokeWidth="1.6">
        <ellipse cx="67" cy="60" rx="5" ry="2" transform="rotate(-50 67 60)" />
        <ellipse cx="33" cy="58" rx="5" ry="2" transform="rotate(48 33 58)" />
      </g>
      {/* Skidorna i kors */}
      <path d="M10 30 Q6 24 12 24 L86 70 Q90 74 86 76 Z" fill="#e8202a" stroke="#3a0a0a" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M90 28 Q94 22 88 22 L14 72 Q10 76 14 78 Z" fill="#1e8ae0" stroke="#0d2340" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M18 29 L40 43" stroke="#ff9aa0" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M82 27 L60 42" stroke="#9fd2ff" strokeWidth="1.6" strokeLinecap="round" />
      {/* Bindningar */}
      <rect x="44" y="44" width="10" height="6" rx="1.5" fill="#333" stroke="#111" strokeWidth="1.2" transform="rotate(32 49 47)" />
      <rect x="46" y="50" width="10" height="6" rx="1.5" fill="#333" stroke="#111" strokeWidth="1.2" transform="rotate(-34 51 53)" />
    </>
  )
}

/** Pluto: ett stort hundben och ett rött halsband med guldbricka, och tassavtryck. */
export function BoneAndCollar() {
  return (
    <>
      {/* Tassavtryck */}
      <g fill="#7a4a1c" opacity="0.85">
        <ellipse cx="14" cy="20" rx="5" ry="4.2" />
        <circle cx="8" cy="13" r="2.2" />
        <circle cx="12.5" cy="10" r="2.2" />
        <circle cx="17.5" cy="10.5" r="2.2" />
        <circle cx="21" cy="14" r="2.2" />
        <ellipse cx="88" cy="93" rx="4" ry="3.3" />
        <circle cx="83.5" cy="87.5" r="1.8" />
        <circle cx="87" cy="85.5" r="1.8" />
        <circle cx="91" cy="86" r="1.8" />
        <circle cx="93.5" cy="89" r="1.8" />
        <ellipse cx="12" cy="93" rx="4" ry="3.3" />
        <circle cx="7.5" cy="87.5" r="1.8" />
        <circle cx="11" cy="85.5" r="1.8" />
        <circle cx="15" cy="86" r="1.8" />
        <circle cx="17.5" cy="89" r="1.8" />
        <ellipse cx="88" cy="12" rx="3.6" ry="3" />
        <circle cx="84" cy="7" r="1.6" />
        <circle cx="87.5" cy="5" r="1.6" />
        <circle cx="91" cy="6" r="1.6" />
        <circle cx="93" cy="9.5" r="1.6" />
      </g>
      {/* Halsbandet */}
      <ellipse cx="50" cy="72" rx="32" ry="13" fill="none" stroke="#5a0c14" strokeWidth="10" />
      <ellipse cx="50" cy="72" rx="32" ry="13" fill="none" stroke="#e8202a" strokeWidth="6" />
      <g fill="#f2f2f2" stroke="#5a0c14" strokeWidth="0.8">
        <circle cx="22" cy="78" r="1.6" />
        <circle cx="34" cy="83.5" r="1.6" />
        <circle cx="66" cy="83.5" r="1.6" />
        <circle cx="78" cy="78" r="1.6" />
        <circle cx="20" cy="66" r="1.6" />
        <circle cx="80" cy="66" r="1.6" />
      </g>
      {/* Benet */}
      <path d="M26 34 L74 34 C76 26 88 24 90 32 C92 36 88 39 86 40 C88 41 92 44 90 48 C88 56 76 54 74 46 L26 46 C24 54 12 56 10 48 C8 44 12 41 14 40 C12 39 8 36 10 32 C12 24 24 26 26 34 Z" fill="#fff8e6" stroke="#5a3a1a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M28 37 L70 37" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14 31 Q17 28 21 30" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 44 L72 44" stroke="#e6d6b4" strokeWidth="1.8" strokeLinecap="round" />
      {/* Brickan */}
      <path d="M50 84 L50 87" stroke="#5a3a1a" strokeWidth="2" />
      <circle cx="50" cy="92" r="6.5" fill="#ffd23f" stroke="#7a4a00" strokeWidth="2.2" />
      <path d="M50 89.5 C48 88 46 89 46.6 91 C47.2 93 50 94.5 50 94.5 C50 94.5 52.8 93 53.4 91 C54 89 52 88 50 89.5 Z" fill="#e8202a" />
      <circle cx="50" cy="85" r="2" fill="#c0c0c0" stroke="#5a3a1a" strokeWidth="1.2" />
    </>
  )
}

/** Joakim von Anka: ett berg av guldmynt med hög hatt på toppen, en käpp och ett glänsande mynt med en etta. */
export function MoneyPile() {
  return (
    <>
      {/* Myntberget */}
      <path d="M6 96 C10 80 20 66 34 58 C42 52 58 52 66 58 C80 66 88 80 92 96 Z" fill="#ffcf3a" stroke="#5a3a00" strokeWidth="2.5" strokeLinejoin="round" />
      <g fill="#ffe27a" stroke="#5a3a00" strokeWidth="1.6">
        <ellipse cx="20" cy="86" rx="7" ry="3" />
        <ellipse cx="36" cy="90" rx="7" ry="3" />
        <ellipse cx="66" cy="88" rx="7" ry="3" />
        <ellipse cx="80" cy="84" rx="6" ry="2.6" />
        <ellipse cx="28" cy="74" rx="6.5" ry="2.8" />
        <ellipse cx="48" cy="78" rx="7" ry="3" />
        <ellipse cx="70" cy="72" rx="6" ry="2.6" />
        <ellipse cx="40" cy="64" rx="6" ry="2.6" />
        <ellipse cx="60" cy="63" rx="6" ry="2.6" />
        <ellipse cx="14" cy="94" rx="5" ry="2" />
        <ellipse cx="54" cy="94" rx="6" ry="2.2" />
      </g>
      {/* Käppen som lutar mot högen (framför) */}
      <path d="M84 96 L76 30" stroke="#2a1608" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M84 96 L76 30" stroke="#6b3d1a" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M76 30 C75 20 86 18 88 26" fill="none" stroke="#2a1608" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M76 30 C75 20 86 18 88 26" fill="none" stroke="#6b3d1a" strokeWidth="3.2" strokeLinecap="round" />
      {/* Höga hatten */}
      <path d="M30 54 Q50 49 70 54 Q72 58 66 58 Q50 55 34 58 Q28 58 30 54 Z" fill="#2a2a33" stroke="#0c0c10" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M37 54 L39 22 Q50 19 61 22 L63 54 Q50 51 37 54 Z" fill="#2a2a33" stroke="#0c0c10" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M38 46 Q50 43 62 46 L62.5 51 Q50 48 37.6 51 Z" fill="#c0392b" stroke="#0c0c10" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M43 26 L42 42" stroke="#5c5c6e" strokeWidth="2.2" strokeLinecap="round" />
      {/* Glänsande myntet med en etta */}
      <circle cx="34" cy="82" r="11" fill="#ffd84a" stroke="#5a3a00" strokeWidth="2.4" />
      <circle cx="34" cy="82" r="7.6" fill="none" stroke="#c99400" strokeWidth="1.4" />
      <text x="34" y="86.6" textAnchor="middle" fontSize="13" fontWeight="bold" fontFamily="sans-serif" fill="#8a5a00">1</text>
      <path d="M27 77 Q29 74 32 73.5" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 64 L22 70 L28 72 L22 74 L20 80 L18 74 L12 72 L18 70 Z" fill="#ffffff" stroke="#c99400" strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M50 70 L51 73 L54 74 L51 75 L50 78 L49 75 L46 74 L49 73 Z" fill="#ffffff" />
    </>
  )
}

/** Knattarna: tre kepsar i rad – röd, blå och grön – på en tjock handbok. */
export function ThreeCaps() {
  return (
    <>
      {/* Handboken: framkant med sidor och pärm ovanpå */}
      <path d="M14 54 L90 54 L96 64 L4 64 Z" fill="#c4572b" stroke="#3a2a10" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M18 57 L86 57" stroke="#e0855a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 64 L94 64 L94 88 L6 88 Z" fill="#fffbe8" stroke="#3a2a10" strokeWidth="2.4" strokeLinejoin="round" />
      <g stroke="#d9cfa8" strokeWidth="1.2">
        <line x1="10" y1="69" x2="90" y2="69" />
        <line x1="10" y1="74" x2="90" y2="74" />
        <line x1="10" y1="79" x2="90" y2="79" />
        <line x1="10" y1="84" x2="90" y2="84" />
      </g>
      <path d="M4 88 L96 88 L96 95 L4 95 Z" fill="#c4572b" stroke="#3a2a10" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M76 88 L76 99 L80 96 L84 99 L84 88 Z" fill="#ffd23f" stroke="#3a2a10" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Tre kepsar framifrån: röd, blå, grön */}
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M5 56 C5 30 35 30 35 56 Z" fill="#e8202a" stroke="#2a0606" strokeWidth="2.4" />
        <path d="M20 34 L20 55 M12 40 Q14 48 13 55 M28 40 Q26 48 27 55" fill="none" stroke="#a5121b" strokeWidth="1.4" />
        <circle cx="20" cy="33" r="2.4" fill="#a5121b" stroke="#2a0606" strokeWidth="1.4" />
        <path d="M3 56 Q20 52 37 56 Q37 60 33 62 Q20 58 7 62 Q3 60 3 56 Z" fill="#b01818" stroke="#2a0606" strokeWidth="2.2" />
        <path d="M9 48 Q10 41 15 38" fill="none" stroke="#ff9aa0" strokeWidth="2" />
        <path d="M35 52 C35 26 65 26 65 52 Z" fill="#2f7bff" stroke="#08184a" strokeWidth="2.4" />
        <path d="M50 30 L50 51 M42 36 Q44 44 43 51 M58 36 Q56 44 57 51" fill="none" stroke="#1a4fb8" strokeWidth="1.4" />
        <circle cx="50" cy="29" r="2.4" fill="#1a4fb8" stroke="#08184a" strokeWidth="1.4" />
        <path d="M33 52 Q50 48 67 52 Q67 56 63 58 Q50 54 37 58 Q33 56 33 52 Z" fill="#1a4fb8" stroke="#08184a" strokeWidth="2.2" />
        <path d="M39 44 Q40 37 45 34" fill="none" stroke="#a9d1ff" strokeWidth="2" />
        <path d="M65 56 C65 30 95 30 95 56 Z" fill="#7ddc4a" stroke="#123a0a" strokeWidth="2.4" />
        <path d="M80 34 L80 55 M72 40 Q74 48 73 55 M88 40 Q86 48 87 55" fill="none" stroke="#4fae2a" strokeWidth="1.4" />
        <circle cx="80" cy="33" r="2.4" fill="#4fae2a" stroke="#123a0a" strokeWidth="1.4" />
        <path d="M63 56 Q80 52 97 56 Q97 60 93 62 Q80 58 67 62 Q63 60 63 56 Z" fill="#4fae2a" stroke="#123a0a" strokeWidth="2.2" />
        <path d="M69 48 Q70 41 75 38" fill="none" stroke="#d4ffb0" strokeWidth="2" />
      </g>
    </>
  )
}

/** Stitch: ett litet runt rymdskepp med 626 på sidan som flyger över en ö med en palm. */
export function Spaceship626() {
  return (
    <>
      {/* Vågor och ön */}
      <path d="M0 84 Q8 80 16 84 T32 84 T48 84 T64 84 T80 84 T100 84 L100 100 L0 100 Z" fill="#1fb5d6" stroke="#0a3d5c" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 92 Q10 89 16 92 M54 94 Q60 91 66 94 M80 91 Q86 88 92 91" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M30 84 Q52 68 76 84 Z" fill="#ffd98a" stroke="#7a5a1a" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Ljusstråle ner mot ön */}
      <path d="M44 44 L36 64 L64 64 L56 44 Z" fill="#fff6a8" opacity="0.45" />
      {/* Palmen */}
      <path d="M58 80 Q60 66 54 54" fill="none" stroke="#5a3a1a" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M58 80 Q60 66 54 54" fill="none" stroke="#a8733a" strokeWidth="3" strokeLinecap="round" />
      <g fill="#3fbf4a" stroke="#14501a" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M54 54 Q44 46 34 54 Q44 50 54 56 Z" />
        <path d="M54 54 Q64 44 74 52 Q64 50 54 56 Z" />
        <path d="M54 54 Q48 42 40 42 Q50 46 54 55 Z" />
        <path d="M54 54 Q60 42 68 42 Q58 46 54 55 Z" />
      </g>
      <circle cx="53" cy="56" r="2" fill="#6b3d1a" />
      <circle cx="56" cy="56.5" r="2" fill="#6b3d1a" />
      {/* Fartstreck bakom skeppet */}
      <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <line x1="2" y1="28" x2="14" y2="30" />
        <line x1="4" y1="38" x2="16" y2="37" />
      </g>
      {/* Rymdskeppet */}
      <ellipse cx="50" cy="22" rx="14" ry="11" fill="#c8f4ff" stroke="#0d1b3a" strokeWidth="2.4" />
      <path d="M42 16 Q45 12 50 12" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="50" cy="32" rx="34" ry="11" fill="#7cc4ff" stroke="#0d1b3a" strokeWidth="2.5" />
      <path d="M18 33 Q50 42 82 33 L80 37 Q50 46 20 37 Z" fill="#2a4fa0" stroke="#0d1b3a" strokeWidth="1.6" strokeLinejoin="round" />
      <text x="50" y="35.5" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#ffd23f" stroke="#0d1b3a" strokeWidth="0.6">626</text>
      <path d="M24 28 Q34 24 44 24" fill="none" stroke="#d6eeff" strokeWidth="2" strokeLinecap="round" />
      <g fill="#ffd23f" stroke="#0d1b3a" strokeWidth="1">
        <circle cx="22" cy="40" r="2" />
        <circle cx="78" cy="40" r="2" />
      </g>
    </>
  )
}

/** Lilo: en ukulele med en hibiskusblomma och en gammal kamera som hänger bredvid. */
export function UkuleleAndCamera() {
  return (
    <>
      {/* Kamerans rem från ovan */}
      <path d="M84 -2 L70 52 M96 -2 L94 52" fill="none" stroke="#3a2a10" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M84 -2 L70 52 M96 -2 L94 52" fill="none" stroke="#8a5a2a" strokeWidth="2" strokeLinecap="round" />
      {/* Ukulelen, snett */}
      <g transform="rotate(30 34 62)">
        <rect x="30" y="6" width="8" height="40" fill="#8a5a2a" stroke="#3a2010" strokeWidth="2.2" />
        <path d="M28 -4 L40 -4 L39 8 L29 8 Z" fill="#6b3d1a" stroke="#3a2010" strokeWidth="2.2" strokeLinejoin="round" />
        <g fill="#f2f2f2" stroke="#3a2010" strokeWidth="0.8">
          <circle cx="27" cy="-1" r="1.5" />
          <circle cx="27" cy="4" r="1.5" />
          <circle cx="41" cy="-1" r="1.5" />
          <circle cx="41" cy="4" r="1.5" />
        </g>
        <g stroke="#c8a060" strokeWidth="0.8">
          <line x1="31" y1="16" x2="37" y2="16" />
          <line x1="31" y1="24" x2="37" y2="24" />
          <line x1="31" y1="32" x2="37" y2="32" />
        </g>
        <path d="M34 42 C22 42 20 52 24 58 C16 62 16 84 34 84 C52 84 52 62 44 58 C48 52 46 42 34 42 Z" fill="#f0b45c" stroke="#3a2010" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="34" cy="58" r="5.2" fill="#3a2010" />
        <rect x="28" y="72" width="12" height="3.5" rx="1" fill="#6b3d1a" stroke="#3a2010" strokeWidth="1.2" />
        <g stroke="#ffffff" strokeWidth="0.7">
          <line x1="32" y1="0" x2="32" y2="74" />
          <line x1="33.4" y1="0" x2="33.4" y2="74" />
          <line x1="34.8" y1="0" x2="34.8" y2="74" />
          <line x1="36.2" y1="0" x2="36.2" y2="74" />
        </g>
        <path d="M24 64 Q24 54 28 50" fill="none" stroke="#ffd79a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Gamla kameran */}
      <rect x="62" y="52" width="34" height="25" rx="3.5" fill="#3a3a44" stroke="#111" strokeWidth="2.4" />
      <rect x="62" y="59" width="34" height="11" fill="#6b4a2a" stroke="#111" strokeWidth="1.4" />
      <rect x="66" y="46" width="10" height="7" rx="1.5" fill="#9aa0aa" stroke="#111" strokeWidth="1.8" />
      <circle cx="90" cy="55.5" r="2" fill="#e8202a" stroke="#111" strokeWidth="1" />
      <circle cx="79" cy="65" r="9" fill="#9aa0aa" stroke="#111" strokeWidth="2.2" />
      <circle cx="79" cy="65" r="5.6" fill="#1c2a44" stroke="#111" strokeWidth="1.4" />
      <path d="M75.5 62.5 Q76.5 60.5 79 60.5" fill="none" stroke="#bfe8ff" strokeWidth="1.6" strokeLinecap="round" />
      {/* Hibiskusblomman */}
      <g stroke="#7a1040" strokeWidth="1.8" strokeLinejoin="round" fill="#ff9ad1">
        <path d="M22 84 C14 78 12 70 20 70 C22 66 28 70 26 78 Z" />
        <path d="M26 80 C26 70 34 66 36 72 C40 72 40 80 30 82 Z" />
        <path d="M28 84 C36 82 42 88 38 92 C36 96 30 92 28 86 Z" />
        <path d="M24 86 C24 94 16 98 14 92 C10 90 14 84 22 84 Z" />
        <path d="M20 82 C12 84 6 80 8 76 C10 72 16 76 22 80 Z" />
      </g>
      <circle cx="24" cy="82" r="3" fill="#e8202a" stroke="#7a1040" strokeWidth="1.2" />
      <path d="M24 82 L32 72" stroke="#ffd23f" strokeWidth="1.8" strokeLinecap="round" />
      <g fill="#ffd23f" stroke="#a36a00" strokeWidth="0.6">
        <circle cx="32" cy="72" r="1.4" />
        <circle cx="30" cy="71" r="1.2" />
        <circle cx="33" cy="74" r="1.2" />
      </g>
    </>
  )
}
