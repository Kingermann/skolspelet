
/** Marvel: tecknade föremål för seriefigurerna (Hulken ligger i hulk.tsx). Se CharacterArt.tsx för reglerna. */

/** Spindelmannen: ett stort vitt spindelnät spänt från hörnen, en nättråd som skjuts snett upp och en liten söt spindel som dinglar i en tråd. */
export function SpiderWeb() {
  return (
    <>
      {/* Nätet: skugga först, sedan vita trådar */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#7a0f15" strokeWidth="3.4" opacity="0.55">
          <path d="M40 36 L0 0 M40 36 L42 0 M40 36 L90 0 M40 36 L100 34 M40 36 L98 80 M40 36 L62 100 M40 36 L14 100 M40 36 L0 56" />
          <path d="M32.8 29.5 Q37.2 30.7 40.4 29.5 Q43.8 30.7 49 29.5 Q48.1 33.2 50.8 35.6 Q48.7 39.1 50.4 43.9 Q45.9 44 44 47.5 Q39.7 45.4 35.3 47.5 Q35.1 42.2 32.8 39.6 Q34.1 34.8 32.8 29.5 Z" />
          <path d="M25.6 23 Q34.4 25.4 40.7 23 Q47.7 25.4 58 23 Q56.2 30.4 61.6 35.3 Q57.4 42.2 60.9 51.8 Q51.8 51.9 47.9 59 Q39.4 54.9 30.6 59 Q30.3 48.4 25.6 43.2 Q28.2 33.6 25.6 23 Z" />
          <path d="M18 16.2 Q31.4 19.8 41.1 16.2 Q51.7 19.8 67.5 16.2 Q64.8 27.4 73 34.9 Q66.6 45.5 71.9 60.2 Q58 60.4 52.1 71.2 Q39.1 64.9 25.7 71.2 Q25.1 54.9 18 47 Q22 32.4 18 16.2 Z" />
          <path d="M10 9 Q28.3 13.9 41.5 9 Q56 13.9 77.5 9 Q73.8 24.3 85 34.5 Q76.3 48.9 83.5 69 Q64.6 69.2 56.5 84 Q38.8 75.4 20.5 84 Q19.7 61.8 10 51 Q15.4 31.1 10 9 Z" />
        </g>
        <g stroke="#ffffff" strokeWidth="2">
          <path d="M40 36 L0 0 M40 36 L42 0 M40 36 L90 0 M40 36 L100 34 M40 36 L98 80 M40 36 L62 100 M40 36 L14 100 M40 36 L0 56" />
          <path d="M32.8 29.5 Q37.2 30.7 40.4 29.5 Q43.8 30.7 49 29.5 Q48.1 33.2 50.8 35.6 Q48.7 39.1 50.4 43.9 Q45.9 44 44 47.5 Q39.7 45.4 35.3 47.5 Q35.1 42.2 32.8 39.6 Q34.1 34.8 32.8 29.5 Z" />
          <path d="M25.6 23 Q34.4 25.4 40.7 23 Q47.7 25.4 58 23 Q56.2 30.4 61.6 35.3 Q57.4 42.2 60.9 51.8 Q51.8 51.9 47.9 59 Q39.4 54.9 30.6 59 Q30.3 48.4 25.6 43.2 Q28.2 33.6 25.6 23 Z" />
          <path d="M18 16.2 Q31.4 19.8 41.1 16.2 Q51.7 19.8 67.5 16.2 Q64.8 27.4 73 34.9 Q66.6 45.5 71.9 60.2 Q58 60.4 52.1 71.2 Q39.1 64.9 25.7 71.2 Q25.1 54.9 18 47 Q22 32.4 18 16.2 Z" />
          <path d="M10 9 Q28.3 13.9 41.5 9 Q56 13.9 77.5 9 Q73.8 24.3 85 34.5 Q76.3 48.9 83.5 69 Q64.6 69.2 56.5 84 Q38.8 75.4 20.5 84 Q19.7 61.8 10 51 Q15.4 31.1 10 9 Z" />
        </g>
      </g>
      {/* Nättråd som skjuts snett upp, med en klick i änden */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#ffffff" strokeWidth="1.8" opacity="0.85">
          <line x1="2" y1="86" x2="12" y2="76" />
          <line x1="14" y1="98" x2="24" y2="88" />
        </g>
        <line x1="-2" y1="102" x2="30" y2="70" stroke="#7a0f15" strokeWidth="5.5" opacity="0.5" />
        <line x1="-2" y1="102" x2="30" y2="70" stroke="#ffffff" strokeWidth="3.6" />
        <g stroke="#ffffff" strokeWidth="1.6">
          <line x1="30" y1="70" x2="31" y2="61" />
          <line x1="30" y1="70" x2="38" y2="64" />
          <line x1="30" y1="70" x2="39" y2="72" />
          <line x1="30" y1="70" x2="22" y2="66" />
          <line x1="30" y1="70" x2="33" y2="79" />
        </g>
        <path
          d="M25 69 Q25 64 30 64.5 Q35 63 35.5 68 Q37 72 32.5 74.5 Q28 76.5 26 73.5 Q23.5 72 25 69 Z"
          fill="#ffffff"
        />
      </g>
      {/* Spindeln dinglar i en tråd */}
      <line x1="78" y1="20" x2="78" y2="62" stroke="#ffffff" strokeWidth="1.6" />
      <g stroke="#1d1d2b" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="71,66 63,61 60,66" />
        <polyline points="71,70 62,70 59,76" />
        <polyline points="72,74 65,79 64,85" />
        <polyline points="85,66 93,61 96,66" />
        <polyline points="85,70 94,70 97,76" />
        <polyline points="84,74 91,79 92,85" />
      </g>
      <ellipse cx="78" cy="71" rx="9" ry="10" fill="#2b2b3d" stroke="#1d1d2b" strokeWidth="2" />
      <circle cx="74.5" cy="70" r="3.2" fill="#ffffff" />
      <circle cx="81.5" cy="70" r="3.2" fill="#ffffff" />
      <circle cx="75" cy="70.6" r="1.6" fill="#1d1d2b" />
      <circle cx="82" cy="70.6" r="1.6" fill="#1d1d2b" />
      <path d="M75.5 75 Q78 77 80.5 75" stroke="#ffffff" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M73 64.5 Q76 62.5 79 63" stroke="#6b6b85" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Iron Man: en blank röd och guldig metallhandske med handflatan framåt och en ljusblå lysande cirkel som skickar ut strålar. */
export function IronGauntlet() {
  return (
    <>
      {/* Ljusstrålar bakom handen */}
      <g stroke="#bff4ff" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        <line x1="12" y1="62" x2="2" y2="62" />
        <line x1="88" y1="62" x2="98" y2="62" />
        <line x1="16" y1="36" x2="7" y2="30" />
        <line x1="84" y1="36" x2="93" y2="30" />
        <line x1="18" y1="86" x2="9" y2="92" />
        <line x1="82" y1="86" x2="91" y2="92" />
        <line x1="28" y1="12" x2="24" y2="4" />
        <line x1="72" y1="12" x2="76" y2="4" />
      </g>
      {/* Manschetten */}
      <path
        d="M33 80 L67 80 L69 100 L31 100 Z"
        fill="#ffc93c"
        stroke="#3a0a10"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="32" y1="90" x2="68" y2="90" stroke="#3a0a10" strokeWidth="2" />
      {/* Tummen */}
      <path
        d="M32 70 L20 56 Q16 51 20 47 Q24 44 28 48 L37 58 Z"
        fill="#d7263d"
        stroke="#3a0a10"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="21" y1="52" x2="27" y2="47" stroke="#3a0a10" strokeWidth="1.8" strokeLinecap="round" />
      {/* Fingrarna */}
      <g fill="#d7263d" stroke="#3a0a10" strokeWidth="2.5" strokeLinejoin="round">
        <rect x="30" y="22" width="10" height="30" rx="5" />
        <rect x="40.5" y="14" width="10" height="36" rx="5" />
        <rect x="51" y="16" width="10" height="34" rx="5" />
        <rect x="61.5" y="24" width="9.5" height="28" rx="4.75" />
      </g>
      <g stroke="#ffc93c" strokeWidth="2.2" strokeLinecap="round">
        <line x1="32" y1="33" x2="38" y2="33" />
        <line x1="42.5" y1="26" x2="48.5" y2="26" />
        <line x1="53" y1="28" x2="59" y2="28" />
        <line x1="63.5" y1="34" x2="69" y2="34" />
        <line x1="32" y1="42" x2="38" y2="42" />
        <line x1="42.5" y1="37" x2="48.5" y2="37" />
        <line x1="53" y1="38" x2="59" y2="38" />
        <line x1="63.5" y1="43" x2="69" y2="43" />
      </g>
      {/* Handflatan */}
      <path
        d="M29 48 L71 48 L69 82 L31 82 Z"
        fill="#d7263d"
        stroke="#3a0a10"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M35 52 L65 52 L63 76 L37 76 Z" fill="#ffc93c" stroke="#3a0a10" strokeWidth="2" strokeLinejoin="round" />
      {/* Den lysande cirkeln */}
      <circle cx="50" cy="64" r="11" fill="#7fe3ff" opacity="0.55" />
      <circle cx="50" cy="64" r="7.5" fill="#7fe3ff" stroke="#1d6f8c" strokeWidth="2" />
      <circle cx="50" cy="64" r="4" fill="#ffffff" />
      {/* Glans */}
      <path d="M43 18 L43 28" stroke="#ff8a96" strokeWidth="2" strokeLinecap="round" />
      <path d="M33 26 L33 30" stroke="#ff8a96" strokeWidth="2" strokeLinecap="round" />
      <path d="M53.5 20 L53.5 24" stroke="#ff8a96" strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

/** Captain America: en slät, rund silversköld (ingen stjärna, inga ringar) som just studsat mot en tegelvägg och flyger vidare i en båge. */
export function FlyingShield() {
  return (
    <>
      {/* Tegelväggen till vänster */}
      <path d="M0 0 L14 0 L14 100 L0 100 Z" fill="#c8674a" stroke="#4a2418" strokeWidth="2.2" />
      <g stroke="#4a2418" strokeWidth="1.6">
        <line x1="0" y1="12" x2="14" y2="12" />
        <line x1="0" y1="24" x2="14" y2="24" />
        <line x1="0" y1="36" x2="14" y2="36" />
        <line x1="0" y1="48" x2="14" y2="48" />
        <line x1="0" y1="60" x2="14" y2="60" />
        <line x1="0" y1="72" x2="14" y2="72" />
        <line x1="0" y1="84" x2="14" y2="84" />
        <line x1="7" y1="0" x2="7" y2="12" />
        <line x1="4" y1="12" x2="4" y2="24" />
        <line x1="9" y1="24" x2="9" y2="36" />
        <line x1="4" y1="36" x2="4" y2="48" />
        <line x1="9" y1="48" x2="9" y2="60" />
        <line x1="4" y1="60" x2="4" y2="72" />
        <line x1="9" y1="72" x2="9" y2="84" />
        <line x1="4" y1="84" x2="4" y2="100" />
      </g>
      {/* Studsen mot väggen */}
      <g stroke="#ffd23f" strokeWidth="2.4" strokeLinecap="round">
        <line x1="18" y1="22" x2="26" y2="16" />
        <line x1="19" y1="30" x2="29" y2="30" />
        <line x1="18" y1="38" x2="26" y2="44" />
      </g>
      <path
        d="M14 24 L18 27 L14 30 L18 33 L14 36"
        fill="none"
        stroke="#4a2418"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Banan skölden flög efter studsen */}
      <path
        d="M17 30 Q34 22 44 42"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeDasharray="3 4"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Fartbågar bakom skölden */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.85">
        <path d="M32 52 Q34 44 40 40" />
        <path d="M30 66 Q31 58 36 53" />
        <path d="M36 80 Q34 73 37 67" />
      </g>
      {/* Skölden, lutad som en snurrande diskus: kanten syns nertill */}
      <g transform="rotate(-28 64 62)">
        <ellipse cx="64" cy="66" rx="27" ry="20" fill="#5d6878" stroke="#1d2533" strokeWidth="2.5" />
        <ellipse cx="64" cy="61" rx="27" ry="20" fill="#b9c3cf" stroke="#1d2533" strokeWidth="2.5" />
        <ellipse cx="60" cy="57" rx="18" ry="11" fill="#dfe5ec" />
        <path d="M48 56 Q54 47 66 46" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="72" cy="47.5" r="1.6" fill="#ffffff" />
      </g>
      {/* Glimt */}
      <path d="M86 30 L88 35 L93 37 L88 39 L86 44 L84 39 L79 37 L84 35 Z" fill="#ffffff" />
    </>
  )
}

/** Thor: en kort fyrkantig vikingahammare med läderlindat skaft och ögla, under ett mörkt åskmoln med gula blixtar. */
export function StormHammer() {
  return (
    <>
      {/* Blixtar från molnet */}
      <g fill="#ffd23f" stroke="#e08a00" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M16 20 L25 20 L20 32 L27 32 L19 46 L25 46 L8 70 L13 50 L7 50 L12 36 L6 36 Z" />
        <path d="M78 20 L87 20 L84 30 L92 30 L86 42 L93 42 L78 66 L81 48 L75 48 L78 36 L72 36 Z" />
        <path d="M47 20 L55 20 L52 27 L57 27 L47 38 L49 30 L44 30 Z" />
      </g>
      {/* Stormmolnet */}
      <path
        d="M8 20 Q4 10 14 8 Q18 0 30 3 Q38 -3 48 3 Q58 -2 66 4 Q78 0 84 8 Q96 8 92 20 Q88 26 78 23 Q70 28 60 23 Q50 28 40 23 Q30 28 22 23 Q12 27 8 20 Z"
        fill="#4b5263"
        stroke="#1c2230"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 12 Q22 8 28 10 M44 7 Q50 4 56 7 M72 9 Q78 7 82 11"
        fill="none"
        stroke="#7a8296"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Hammaren, lite på sned */}
      <g transform="rotate(-22 50 62)">
        {/* Skaftet med lindat läder */}
        <rect x="45" y="64" width="10" height="28" rx="2" fill="#8a5a33" stroke="#1c2230" strokeWidth="2.2" />
        <g stroke="#5a3820" strokeWidth="1.6" strokeLinecap="round">
          <line x1="45.5" y1="70" x2="54.5" y2="66" />
          <line x1="45.5" y1="75" x2="54.5" y2="71" />
          <line x1="45.5" y1="80" x2="54.5" y2="76" />
          <line x1="45.5" y1="85" x2="54.5" y2="81" />
          <line x1="45.5" y1="90" x2="54.5" y2="86" />
        </g>
        {/* Öglan i änden */}
        <path
          d="M47 92 Q40 102 50 102 Q60 102 53 92"
          fill="none"
          stroke="#1c2230"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M47 92 Q40 102 50 102 Q60 102 53 92"
          fill="none"
          stroke="#8a5a33"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Huvudet */}
        <rect x="27" y="40" width="46" height="26" rx="3" fill="#a9b3c1" stroke="#1c2230" strokeWidth="2.5" />
        <rect x="27" y="40" width="8" height="26" rx="2" fill="#7f8a99" stroke="#1c2230" strokeWidth="2.2" />
        <rect x="65" y="40" width="8" height="26" rx="2" fill="#7f8a99" stroke="#1c2230" strokeWidth="2.2" />
        <path d="M38 45 L60 45" stroke="#e6ebf2" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Gnistor */}
      <g stroke="#ffd23f" strokeWidth="2.2" strokeLinecap="round">
        <line x1="22" y1="72" x2="15" y2="76" />
        <line x1="24" y1="80" x2="18" y2="86" />
        <line x1="82" y1="64" x2="90" y2="62" />
        <line x1="80" y1="72" x2="88" y2="76" />
      </g>
    </>
  )
}

/** Deadpool: en gyllene friterad burrito (chimichanga) och en pratbubbla som säger "Hej!" och river sig ut genom serierutans papper – som om den bryter den fjärde väggen. */
export function Chimichanga() {
  return (
    <>
      {/* Serierutan av papper */}
      <rect x="6" y="38" width="88" height="58" rx="2" fill="#fff4d6" stroke="#2a0d10" strokeWidth="2.5" />
      {/* Revan i kanten där pratbubblan tränger ut */}
      <path
        d="M50 38 L53 45 L58 43 L60 51 L67 48 L72 54 L77 48 L84 51 L85 44 L91 43 L91 38 Z"
        fill="#3b0a0e"
        stroke="#2a0d10"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Avrivna pappersflikar som viks utåt */}
      <g fill="#ecc978" stroke="#2a0d10" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M50 38.5 L38 31 L44 29 L40 21 L49 26 L50 20 L58 36 Z" />
        <path d="M91 38.5 L99 29 L94 28 L98 20 L90 26 L87 22 L85 36 Z" />
      </g>
      {/* Pratbubblan */}
      <ellipse cx="70" cy="28" rx="23" ry="16" fill="#ffffff" stroke="#2a0d10" strokeWidth="2.5" />
      <text x="70" y="34" textAnchor="middle" fontSize="17" fontWeight="bold" fill="#c41e3a">
        Hej!
      </text>
      {/* Fartstreck: bubblan for ut */}
      <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <line x1="44" y1="14" x2="38" y2="10" />
        <line x1="70" y1="6" x2="70" y2="1" />
        <line x1="94" y1="12" x2="99" y2="8" />
      </g>
      {/* Chimichangan: friterad, gyllene burrito, ena änden visar fyllningen */}
      <g transform="rotate(-16 42 72)">
        <path
          d="M64 58 L24 58 Q8 58 8 73 Q8 88 24 88 L64 88 Z"
          fill="#e9a53b"
          stroke="#5a2e0c"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M20 59 Q30 73 22 87 M36 58 Q46 73 38 88 M52 58 Q60 73 54 88"
          fill="none"
          stroke="#b8721f"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g fill="#b8721f">
          <circle cx="28" cy="66" r="1.3" />
          <circle cx="46" cy="80" r="1.3" />
          <circle cx="45" cy="65" r="1.2" />
          <circle cx="16" cy="76" r="1.3" />
          <circle cx="30" cy="81" r="1.1" />
        </g>
        <path d="M16 63 Q26 60.5 40 61" fill="none" stroke="#ffd98a" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="64" cy="73" rx="8" ry="15" fill="#f7d48a" stroke="#5a2e0c" strokeWidth="2.5" />
        <ellipse cx="64" cy="73" rx="5" ry="11" fill="#8b4a2b" />
        <g>
          <circle cx="63" cy="66" r="1.8" fill="#5cbf56" />
          <circle cx="66" cy="71" r="1.7" fill="#e63946" />
          <circle cx="62" cy="75" r="1.7" fill="#ffd23f" />
          <circle cx="65.5" cy="79" r="1.6" fill="#5cbf56" />
          <circle cx="62.5" cy="81" r="1.4" fill="#e63946" />
        </g>
      </g>
      {/* Ånga: nyfriterad */}
      <g fill="none" stroke="#e0a86a" strokeWidth="2" strokeLinecap="round">
        <path d="M16 58 Q12 54 16 50 Q20 46 16 42" />
        <path d="M27 55 Q23 51 27 47 Q31 43 27 42" />
      </g>
    </>
  )
}

/** Black Widow: en söt svart spindel med ett rött timglas på ryggen som hänger i en silvertråd. */
export function WidowSpider() {
  return (
    <>
      {/* Silvertråden */}
      <line x1="50" y1="0" x2="50" y2="32" stroke="#4a4f5c" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="50" y1="0" x2="50" y2="32" stroke="#e4e9f0" strokeWidth="2" strokeLinecap="round" />
      {/* Glitter på tråden */}
      <g fill="#ffffff">
        <path d="M58 8 L59.5 11.5 L63 13 L59.5 14.5 L58 18 L56.5 14.5 L53 13 L56.5 11.5 Z" />
        <path d="M40 18 L41 20.5 L43.5 21.5 L41 22.5 L40 25 L39 22.5 L36.5 21.5 L39 20.5 Z" />
      </g>
      {/* Benen, fyra på varje sida */}
      <g fill="none" stroke="#14141c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="42,64 26,50 18,58" />
        <polyline points="42,68 22,64 12,74" />
        <polyline points="42,72 24,78 18,90" />
        <polyline points="44,76 32,88 30,98" />
        <polyline points="58,64 74,50 82,58" />
        <polyline points="58,68 78,64 88,74" />
        <polyline points="58,72 76,78 82,90" />
        <polyline points="56,76 68,88 70,98" />
      </g>
      {/* Bakkroppen med det röda timglaset */}
      <ellipse cx="50" cy="50" rx="18" ry="20" fill="#26262f" stroke="#0c0c12" strokeWidth="2.2" />
      <path
        d="M43 38 L57 38 L50 50 L57 62 L43 62 L50 50 Z"
        fill="#ff1f3d"
        stroke="#8a0016"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M38 40 Q40 34 46 32" fill="none" stroke="#5e5e70" strokeWidth="2.2" strokeLinecap="round" />
      {/* Huvudet med söta ögon */}
      <circle cx="50" cy="77" r="12" fill="#26262f" stroke="#0c0c12" strokeWidth="2.2" />
      <circle cx="45.5" cy="76" r="4" fill="#ffffff" />
      <circle cx="54.5" cy="76" r="4" fill="#ffffff" />
      <circle cx="46" cy="77" r="2" fill="#14141c" />
      <circle cx="55" cy="77" r="2" fill="#14141c" />
      <circle cx="45" cy="75.8" r="0.8" fill="#ffffff" />
      <circle cx="54" cy="75.8" r="0.8" fill="#ffffff" />
      <path d="M46.5 82.5 Q50 85 53.5 82.5" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
      <g fill="#ff8fa3" opacity="0.8">
        <ellipse cx="41" cy="81" rx="2" ry="1.2" />
        <ellipse cx="59" cy="81" rx="2" ry="1.2" />
      </g>
    </>
  )
}

/** Groot: en liten planta i en blomkruka och en pratbubbla som säger "Jag är Groot!" (inget ansikte på plantan). */
export function PottedSapling() {
  return (
    <>
      {/* Pratbubblan */}
      <path d="M64 34 L62 47 L74 35 Z" fill="#ffffff" stroke="#3b2414" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="62" cy="22" rx="33" ry="19" fill="#ffffff" stroke="#3b2414" strokeWidth="2.5" />
      <path d="M63.5 36.5 L73 36 L66 33" fill="#ffffff" />
      <text x="62" y="19" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3b2414">
        Jag är
      </text>
      <text x="62" y="32" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill="#2f8a2b">
        Groot!
      </text>
      <g transform="translate(6 0)">
        {/* Stjälken */}
        <path d="M36 72 Q33 60 38 52 Q42 46 40 40" fill="none" stroke="#3b2414" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M36 72 Q33 60 38 52 Q42 46 40 40"
          fill="none"
          stroke="#8a5a33"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M37 56 Q44 54 48 50" fill="none" stroke="#3b2414" strokeWidth="4" strokeLinecap="round" />
        <path d="M37 56 Q44 54 48 50" fill="none" stroke="#8a5a33" strokeWidth="2" strokeLinecap="round" />
        {/* Bladen */}
        <g fill="#7ed957" stroke="#1f5e1c" strokeWidth="2" strokeLinejoin="round">
          <path d="M40 40 Q30 30 22 36 Q30 46 40 40 Z" />
          <path d="M40 40 Q44 28 54 30 Q52 42 40 40 Z" />
          <path d="M48 50 Q58 42 64 50 Q56 58 48 50 Z" />
          <path d="M35 62 Q24 56 18 64 Q26 70 35 62 Z" />
        </g>
        <g fill="none" stroke="#1f5e1c" strokeWidth="1.2" strokeLinecap="round">
          <path d="M38 39 Q31 36 26 36.5" />
          <path d="M42 38.5 Q47 34 51 32" />
          <path d="M50 50 Q56 49 61 50" />
          <path d="M33 62 Q27 62 21 64" />
        </g>
        {/* Krukan */}
        <path
          d="M20 74 L56 74 L52 98 L24 98 Z"
          fill="#e07a3f"
          stroke="#3b2414"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="17" y="68" width="42" height="9" rx="2" fill="#f0915a" stroke="#3b2414" strokeWidth="2.5" />
        <ellipse cx="38" cy="70" rx="17" ry="1.5" fill="#5a3820" />
        <path d="M25 81 L27 94" stroke="#f7b285" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </>
  )
}
