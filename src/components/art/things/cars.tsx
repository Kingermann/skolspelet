import { CarShadow, INK, Wheel } from './parts'

/** Underkanten på en kaross förbi ett hjulhus (ritas från höger till vänster). */
const arch = (x: number, r = 9.4, y = 69.4) => `L${x + r} ${y} A${r} ${r} 0 0 0 ${x - r} ${y}`

const GLASS = '#a9d3ec'
const GLASS_DARK = '#79aed0'

/** Gammaldags hjul med blank navkapsel. `whitewall` = vit rand på däcket. */
function HubWheel({ x, r, hub = '#e6e9ee', whitewall = false }: { x: number; r: number; hub?: string; whitewall?: boolean }) {
  return (
    <g transform={`translate(${x} ${74 - r})`}>
      <circle r={r} fill="#17161d" />
      {whitewall && <circle r={r * 0.8} fill="#fffdf5" />}
      <circle r={r * 0.62} fill={hub} stroke={INK} strokeWidth="0.8" />
      <circle r={r * 0.3} fill="#ffffff" stroke="#8b919d" strokeWidth="0.7" />
    </g>
  )
}

/** Volvo XC90: hög och rak suv med T-formade strålkastare och höga baklyktor. */
export function VolvoXC90() {
  return (
    <>
      <CarShadow />
      <path d="M44 38.6 L82 38.4" stroke="#c7ccd4" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M4 69 Q2.4 68 2.4 65 L2.6 55 Q3 52.4 6 51.8 L25 49.6 L35.6 41.4 Q38 39.8 42 39.6 L80 39.4 Q88 39.6 90.6 42 L95.4 50.4 Q97.4 53 97.4 57 L97.4 66 Q97 69 94 69.4 L87 69.4 A9.6 9.6 0 0 0 67.8 69.4 L30 69.4 A9.6 9.6 0 0 0 10.8 69.4 Z"
        fill="#2f6fa8" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M5 53.4 L25.6 51 L92 51 L95.6 53 L26 53.4 L6 55.6 Z" fill="#6fa9d8" />
      {/* Rutorna */}
      <path d="M27.8 49.8 L37.2 42.6 Q39 41.6 42 41.6 L79 41.4 Q86.6 41.6 88.6 43.4 L92 49.8 Z" fill="#20222e" />
      <path d="M31 49 L38.4 43.4 Q40 42.8 42 42.8 L50 42.8 L50 49 Z" fill="#a9d3ec" />
      <path d="M52 42.8 L68 42.7 L69 49 L52 49 Z" fill="#8fc0df" />
      <path d="M70 42.7 L79 42.7 Q85 42.8 87 44.2 L89.4 49 L71 49 Z" fill="#79aed0" />
      <path d="M36 49 L42 43 L45 43 L39 49 Z" fill="#ffffff" opacity="0.5" />
      {/* Dörrar och handtag */}
      <g fill="none" stroke="#1a4469" strokeWidth="0.9">
        <path d="M31.4 51 L32 66 L50.6 66 L51 50" />
        <path d="M51 66 L66 66 Q68 58 71 56 L70 50" />
      </g>
      <g stroke="#d9e4ee" strokeWidth="1.2" strokeLinecap="round">
        <line x1="45" y1="55.4" x2="48.6" y2="55.4" />
        <line x1="64" y1="55.4" x2="67.6" y2="55.4" />
      </g>
      <path d="M27.4 46.6 L31.4 46.2 L32 49.8 L28 50 Z" fill="#2f6fa8" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      {/* Svart kant nertill */}
      <path d="M30.4 67 L67.4 67 L67.8 70 L30 70 Z" fill="#23242e" />
      {/* Strålkastare med liggande T, grill och baklykta */}
      <path d="M4.6 54.4 L14.4 53.4 L13 57.6 L4.6 58.4 Z" fill="#20222e" />
      <path d="M5.4 56.4 L13 55.6 M9.6 54.2 L9.4 57.8" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M2.8 59.4 L5 59.2 L5 64.4 L2.8 64.6 Z" fill="#20222e" />
      <path d="M90.4 43.4 L92.4 45 L95.4 51 L97 53.4 L97 59 L92.4 58.4 L93.4 53 Z" fill="#e8302a" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <Wheel x={20.4} spokes={6} />
      <Wheel x={77.4} spokes={6} />
    </>
  )
}

/** Ekerhjul med tunna ekrar, som på gamla sportbilar. */
function WireWheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 66)`}>
      <circle r="8" fill="#17161d" />
      <circle r="5.8" fill="#4a4d59" stroke="#e6e9ee" strokeWidth="1" />
      <g stroke="#e6e9ee" strokeWidth="0.45">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} y1="-5.6" y2="0" transform={`rotate(${i * 22.5})`} />
        ))}
      </g>
      <circle r="1.7" fill="#ffffff" stroke="#8b919d" strokeWidth="0.5" />
    </g>
  )
}

/** Tesla Model 3: mjukt välvt tak av glas, slät nos utan grill. */
export function TeslaModel3() {
  return (
    <>
      <CarShadow />
      <path
        d={`M4 69.4 Q2.4 68 2.6 64 Q3 59.6 7 58 Q15 54.4 29 53 Q40 45.2 52 44.8 Q66 44.6 80 51 L94 52.6 Q96.6 53.4 96.6 57 L97 64 Q97 69.4 93 69.4 ${arch(78.5)} ${arch(21.5)} Z`}
        fill="#f4f6fa" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M5 64 Q40 60.6 96 61.6 L96.4 66 Q96 68.8 93 68.8 L88 68.8 Q86 57 78.5 57 Q70 57 69 67 L31 67 Q30 57 21.5 57 Q13 57 11.6 68.8 L5 68.8 Q3.6 67 5 64 Z" fill="#c9d0db" />
      {/* Glastaket går ända bak */}
      <path d="M31 53 Q41 46 52 45.8 Q65 45.8 78 51.4 L75 53.6 Z" fill="#20222e" />
      <path d="M34.4 52.4 Q42.6 47.4 51.4 47 L51.8 52.6 Z" fill={GLASS} />
      <path d="M53.4 47 Q63 47.2 71.6 51 L70 52.8 L53.8 52.6 Z" fill={GLASS_DARK} />
      <path d="M41 52 L46.4 47.8 L48.6 47.4 L44 52 Z" fill="#ffffff" opacity="0.5" />
      <g fill="none" stroke="#8f98a6" strokeWidth="0.9">
        <path d="M34 54 Q32.6 61 35 67 L52 67 L52.6 53" />
        <path d="M52 67 L67 67 Q67.6 59 72 55.4 L71 53" />
      </g>
      <g stroke="#8f98a6" strokeWidth="1.1" strokeLinecap="round">
        <line x1="45.6" y1="57" x2="49.4" y2="57" />
        <line x1="63.6" y1="57" x2="67.4" y2="57" />
      </g>
      <path d="M31.6 67.4 L68.6 67.4 L69 69.8 L31 69.8 Z" fill="#23242e" />
      <path d="M6.4 59.6 Q11 56.6 16 55.8 Q14 58.8 7.6 60.8 Z" fill="#ffffff" stroke={INK} strokeWidth="0.8" />
      <path d="M3.4 65.6 L10 65 L10.6 67.2 L4 67.6 Z" fill="#23242e" />
      <path d="M88 53.4 L95.4 54 L95.8 57 L91.6 56.6 Z" fill="#e8302a" stroke={INK} strokeWidth="0.7" strokeLinejoin="round" />
      <path d="M33.4 51.6 L36.8 51 L37.4 53.6 L34 54 Z" fill="#23242e" stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
      <Wheel x={21.5} spokes={5} rim="#aab0bb" />
      <Wheel x={78.5} spokes={5} rim="#aab0bb" />
    </>
  )
}

/** Jaguar E-Type: jättelång motorhuv, liten kupé långt bak och ekerhjul. */
export function JaguarEType() {
  return (
    <>
      <CarShadow />
      <path
        d={`M2.6 62 Q5 57.4 14 55.2 Q22 53 33 53.2 L47 53.8 L53.6 48 Q58 46.4 64 47 Q80 49.4 92 56.6 Q97 59.4 97 61.4 Q96 64.4 90 66.4 L83 69 ${arch(72.5, 9)} ${arch(21.5, 9)} L10 67.8 Q3.4 65.6 2.6 62 Z`}
        fill="#1f6b45" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M7 59.4 Q15 55.4 24 54.8 Q36 54.4 47 55.4 Q28 55.6 8 60.6 Z" fill="#63b98a" />
      <path d="M66 55.6 Q74 52.6 86 55.4 Q78 54.8 67 57.4 Z" fill="#63b98a" />
      <path d="M31 66.4 L63 66.4" stroke="#0f3d26" strokeWidth="1" />
      {/* Kupén */}
      <path d="M49.6 53.8 L55 49 Q58.6 47.9 62.6 48.2 L63.4 54.2 Z" fill={GLASS} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M65 48.6 Q72 49.4 79 52.6 L74.4 54.2 L65.6 54.4 Z" fill={GLASS_DARK} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M53 53 L57.4 49 L59.4 48.8 L55.6 53 Z" fill="#ffffff" opacity="0.5" />
      <path d="M47.6 55 L49 66 L62.6 66 Q62 60 64.4 54.6" fill="none" stroke="#0f3d26" strokeWidth="0.9" />
      <path d="M58 57.4 L61.4 57.4" stroke="#e6e9ee" strokeWidth="1.2" strokeLinecap="round" />
      {/* Skarven på den stora huven och luftgälarna */}
      <path d="M40.6 54 Q39.6 60 41 66" fill="none" stroke="#0f3d26" strokeWidth="0.9" />
      <g stroke="#0f3d26" strokeWidth="1" strokeLinecap="round">
        <line x1="33.4" y1="58" x2="38" y2="58.2" />
        <line x1="33" y1="60" x2="38" y2="60.2" />
        <line x1="33.4" y1="62" x2="38" y2="62.2" />
      </g>
      {/* Lykta under glas, krom och avgasrör */}
      <path d="M7.6 59.8 Q11 56.8 16 56 Q15 59.4 9 61 Z" fill="#fff7d6" stroke={INK} strokeWidth="0.8" />
      <path d="M2.4 62.6 L9 63.2" stroke="#e6e9ee" strokeWidth="2" strokeLinecap="round" />
      <path d="M90 60.2 L97 61" stroke="#e6e9ee" strokeWidth="2" strokeLinecap="round" />
      <path d="M89.4 57.4 L93.6 59 L89.8 59.2 Z" fill="#e8302a" stroke={INK} strokeWidth="0.6" />
      <path d="M84 69 L92 67.6" stroke="#cfd4dc" strokeWidth="1.8" strokeLinecap="round" />
      <WireWheel x={21.5} />
      <WireWheel x={72.5} />
    </>
  )
}

/** Porsche Taycan: låg elbil med höga skärmar, fyra dörrar och ett tak som sluttar hela vägen bak. */
export function PorscheTaycan() {
  return (
    <>
      <CarShadow />
      <path
        d={`M4 69.4 Q2 67.6 2.4 63 Q3 58.4 9 55.6 Q15 52.6 22 53 Q28 53.4 33 55 Q43 47.6 55 47 Q68 47 80 53 Q88 52.6 94.6 55.4 Q97.6 57 97.4 61 L97 66 Q96 69.4 93 69.4 ${arch(78.5, 9.8)} ${arch(20.8, 9.8)} Z`}
        fill="#d977b4" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8 57.6 Q15 54 22 54.4 Q28 54.6 32.4 56 Q20 55.4 9 59.4 Z" fill="#f6b9dc" />
      <path d="M72 56.6 Q82 53.2 94 56.6 Q82 55.6 73 58.8 Z" fill="#f6b9dc" />
      <path d="M35 55 Q44 48.6 55 48.2 Q66 48.2 77 53 L72.6 55.6 L37 56 Z" fill="#20222e" />
      <path d="M38 54.8 Q45 50 53.4 49.4 L53.6 54.8 Z" fill={GLASS} />
      <path d="M55.4 49.4 Q63 49.4 71.4 52.8 L69.6 54.6 L55.6 54.8 Z" fill={GLASS_DARK} />
      <path d="M43.6 54.4 L49 50 L51 49.8 L46.4 54.4 Z" fill="#ffffff" opacity="0.5" />
      <g fill="none" stroke="#8c3c6e" strokeWidth="0.9">
        <path d="M37 56.6 Q35 62 37.4 67 L54 67 L54.4 55.4" />
        <path d="M54 67 L66.6 67 Q67 60 71 56.4" />
        <path d="M33.4 58.4 L32.6 63.4" />
      </g>
      <g stroke="#8c3c6e" strokeWidth="1.1" strokeLinecap="round">
        <line x1="47.4" y1="58.6" x2="51.4" y2="58.6" />
        <line x1="63" y1="58.6" x2="67" y2="58.6" />
      </g>
      <path d="M31.4 67.4 L68 67.4 L68.6 70 L31 70 Z" fill="#23242e" />
      {/* Lykta med mörk "tår" ner till luftintaget */}
      <path d="M6.6 57.8 Q10.6 55.8 14 55.6 Q13.4 58.4 9 59.8 L6 65 L4 64.6 Q4.6 60 6.6 57.8 Z" fill="#23242e" />
      <g fill="#ffffff">
        <circle cx="8.6" cy="57.9" r="0.75" />
        <circle cx="11.2" cy="56.9" r="0.75" />
        <circle cx="9.6" cy="59" r="0.6" />
      </g>
      <path d="M86.6 56.6 L96.4 57.6" stroke="#ff3b3b" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M90.6 65 L97 64.4 L95.6 68.8 L89.6 68.8 Z" fill="#23242e" />
      <Wheel x={20.8} r={8.3} y={65.7} spokes={10} rim="#d9dde4" caliper="#fff04d" />
      <Wheel x={78.5} r={8.3} y={65.7} spokes={10} rim="#d9dde4" caliper="#fff04d" />
    </>
  )
}

/** BMW M3: breda skärmar, hög mörk grill och fyra avgasrör. */
export function BmwM3() {
  return (
    <>
      <CarShadow />
      <path
        d={`M4 69.4 Q2.4 68 2.6 63 L3 57 Q4 54.2 9 53.2 L31 51.2 L41.6 44.6 Q45 43.4 53 43.4 Q63 43.6 68.6 46 L78 51 L93 51.4 Q96 51.8 96.4 55 L97 63 Q97 69.4 93 69.4 ${arch(78, 9.8)} ${arch(20.8, 9.8)} Z`}
        fill="#35b356" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8 54.8 L32 52.4 L94 53 L95.4 55 L33 54.2 L7 57 Z" fill="#96e6a5" />
      <path d="M42.6 44.8 Q48 43.8 54 44 Q61 44.2 66 45.8 L64 46.6 L44 46.4 Z" fill="#23242e" />
      <path d="M33.4 51.8 L43 45.8 Q46 45 53 45 Q62 45.2 67.4 47.4 L74.6 51.6 L73 52.6 L34 52.8 Z" fill="#20222e" />
      <path d="M36.4 51.6 L43.8 46.8 Q46.6 46.2 51.8 46.2 L52.2 51.6 Z" fill={GLASS} />
      <path d="M54 46.2 Q61 46.4 65.6 48 L68.6 51.4 L54.4 51.6 Z" fill={GLASS_DARK} />
      <path d="M41.4 51.2 L46.6 46.8 L49 46.6 L44.4 51.2 Z" fill="#ffffff" opacity="0.5" />
      <g fill="none" stroke="#17662c" strokeWidth="0.9">
        <path d="M35.4 54.6 Q34 61 36.4 67 L53 67 L53.4 53.4" />
        <path d="M53 67 L66 67 Q66.6 60 71 56.4 L70 53.4" />
        <path d="M34 63 L68 61.6" />
      </g>
      <g stroke="#17662c" strokeWidth="1.2" strokeLinecap="round">
        <line x1="46.6" y1="56.6" x2="50.4" y2="56.6" />
        <line x1="63.4" y1="56.6" x2="67.2" y2="56.6" />
      </g>
      <path d="M31.4 59 L34 58.4 L33.4 63 L31.8 63.4 Z" fill="#23242e" />
      <path d="M31 67.2 L68 67.2 L68.6 70 L30.6 70 Z" fill="#23242e" />
      {/* Hög grill, smala lyktor, läpp fram och bak */}
      <path d="M3.4 55.8 L6.2 54.8 L6.6 63.8 L3 64.6 Z" fill="#15141b" />
      <path d="M7.6 55.4 L17 53.8 L15.6 56.6 L7.8 58 Z" fill="#ffffff" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M2.4 66.6 L11 66.2 L11 69.8 L4 69.8 Z" fill="#23242e" />
      <path d="M84 51.2 Q90 49 95.4 49.6 L95 52 Z" fill="#23242e" />
      <path d="M88 54 L96.2 54.4 L96.4 57 L89.4 56.8 Z" fill="#e8302a" stroke={INK} strokeWidth="0.7" strokeLinejoin="round" />
      <path d="M89.4 65.4 L97 64.8 L95.4 69.4 L88.4 69.4 Z" fill="#23242e" />
      <g fill="#cfd4dc" stroke={INK} strokeWidth="0.6">
        <circle cx="92" cy="68" r="1.3" />
        <circle cx="95" cy="67.7" r="1.3" />
      </g>
      <Wheel x={20.8} r={8.3} y={65.7} spokes={10} rim="#3f4149" caliper="#ffd23f" />
      <Wheel x={78} r={8.3} y={65.7} spokes={10} rim="#3f4149" caliper="#ffd23f" />
    </>
  )
}

/** Audi e-tron GT: låg och bred, skarpa kanter, mörk lufttagsram och röd ljusramp bak. */
export function AudiEtronGT() {
  return (
    <>
      <CarShadow />
      <path
        d={`M4 69.4 Q2.2 68 2.4 64 L3 58.4 Q4 56 9 55 L31 53 Q42 46 54 45.6 Q68 45.6 81 51.8 L94.6 52 L96.4 54 L97.4 62 Q97.4 69.4 93.6 69.4 ${arch(78.5, 9.8)} ${arch(21, 9.8)} Z`}
        fill="#8fa0b3" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* Skarpa skuldror över hjulen */}
      <path d="M8 57 L13 54.8 L31 53.8 L34 56 L30 57.4 Q21 53.6 11 58.6 Z" fill="#d3dde8" />
      <path d="M66 57.4 L73 53.8 L95 53.4 L95.6 55 Q80 53.8 69 59.2 Z" fill="#d3dde8" />
      <path d="M33 53.4 Q43 47 54 46.8 Q66 46.8 77.6 52 L72 54.4 L35 54.8 Z" fill="#20222e" />
      <path d="M36.6 53.6 Q44 48.6 52.4 48 L52.8 53.4 Z" fill={GLASS} />
      <path d="M54.6 48 Q63 48 71.4 51.6 L69.4 53.2 L55 53.4 Z" fill={GLASS_DARK} />
      <path d="M42.4 53 L48 48.8 L50 48.6 L45.4 53 Z" fill="#ffffff" opacity="0.5" />
      <g fill="none" stroke="#4e5d6e" strokeWidth="0.9">
        <path d="M36 55.4 Q34.4 61 36.6 66.6 L53.4 66.6 L54 54" />
        <path d="M53.4 66.6 L66.4 66.6 Q67 60 70 57" />
      </g>
      <g stroke="#4e5d6e" strokeWidth="1.1" strokeLinecap="round">
        <line x1="47" y1="57.6" x2="51" y2="57.6" />
        <line x1="62.6" y1="57.6" x2="66.6" y2="57.6" />
      </g>
      <path d="M33 64.6 L67 63.4 L68.6 70 L31.4 70 Z" fill="#2b2f3a" />
      <path d="M36 67.6 L66 66.8" stroke="#7a8699" strokeWidth="0.9" strokeLinecap="round" />
      {/* Ramen runt nosen, pilformade lyktor */}
      <path d="M3 60 L7.6 59 L10 62 L9 68.4 L4 68.8 L2.8 66 Z" fill="#15141b" />
      <path d="M4.6 61.8 L7 61.4 L8 63.2 L7.2 66.4 L4.6 66.6 Z" fill="#56616f" />
      <path d="M6 57.4 L16.6 55.4 L13 58.4 L6.4 59 Z" fill="#ffffff" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M86 55.6 L96.6 55.8 M90.4 57.4 L96.8 57.4" stroke="#ff3030" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M90 63.6 L97.2 63 L95.6 69 L89 69 Z" fill="#23242e" />
      <Wheel x={21} r={8.3} y={65.7} spokes={5} rim="#e6e9ee" caliper="#e8302a" />
      <Wheel x={78.5} r={8.3} y={65.7} spokes={5} rim="#e6e9ee" caliper="#e8302a" />
    </>
  )
}

/** Ford Mustang: lång huv med luftintag, kort bak och tre streck i baklyktan. */
export function FordMustang() {
  return (
    <>
      <CarShadow />
      <path
        d={`M4.4 69.4 L2.4 64 L3.4 55.4 Q5 53.2 12 52.6 L39 51.6 L50 45 Q54 43.8 60 44.2 Q70 45.4 81 50.6 L93.6 50.8 L96.6 52.4 L95.6 58 L97 63.4 L95 69.4 ${arch(77, 9.8)} ${arch(21, 9.8)} Z`}
        fill="#ffc21a" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M7 54.6 L38 53 L46 53.4 L8 56.6 Z" fill="#ffe889" />
      <path d="M70 53.6 Q80 51.6 94 52.4 L94 54 Q82 53 71 55.8 Z" fill="#ffe889" />
      <path d="M22 52 L30 49.8 L33 51.6 Z" fill="#23242e" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {/* Rutor: en lång dörruta och en liten snedskuren */}
      <path d="M41.4 52.2 L51 46.4 Q55 45.2 60 45.6 Q69 46.8 77 50.6 L71 53 L42 53 Z" fill="#20222e" />
      <path d="M44 51.8 L51.8 47.2 Q55 46.6 59.4 46.8 L61 51.8 Z" fill={GLASS} />
      <path d="M62.6 47.4 L69 49.4 L65.6 51.6 L63.6 51.6 Z" fill={GLASS_DARK} />
      <path d="M49 51.4 L54.4 47.2 L56.6 47 L52 51.4 Z" fill="#ffffff" opacity="0.5" />
      <path d="M42 54 Q40.4 61 42.4 67 L64 67 Q63.4 59 65.6 53.6" fill="none" stroke="#a86f00" strokeWidth="0.9" />
      <path d="M58 56.4 L62 56.2" stroke="#a86f00" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M62.6 60.6 L68 57 L67 61.4 Z" fill="#a86f00" />
      {/* Svarta ränder längst ner */}
      <path d="M31.4 64.6 L66.6 64.6 L66.8 66.2 L31.4 66.2 Z" fill="#23242e" />
      <path d="M31 67.6 L67.2 67.6 L67.4 70 L30.8 70 Z" fill="#23242e" />
      {/* Hajnos: mörk grill och smal lykta */}
      <path d="M3.4 57.2 L8 56.8 L8.6 61.4 L3 62 Z" fill="#15141b" />
      <path d="M8.4 55.4 L16 54.6 L14.4 57.6 L9 58 Z" fill="#ffffff" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M3 64.4 L11 64 L10.6 69.4 L4.6 69.4 Z" fill="#23242e" />
      <path d="M85 50.4 Q91 48 96.6 48.8 L96 51.4 Z" fill="#23242e" />
      <path d="M88.6 53 L96 53.4 L95.2 58.6 L89.4 58.2 Z" fill="#23242e" />
      <g stroke="#ff3b30" strokeWidth="1.3" strokeLinecap="round">
        <line x1="90.6" y1="54.4" x2="90.9" y2="57" />
        <line x1="92.6" y1="54.5" x2="92.7" y2="57.1" />
        <line x1="94.5" y1="54.6" x2="94.3" y2="57.2" />
      </g>
      <path d="M88.6 66.6 L96 66.2" stroke="#cfd4dc" strokeWidth="1.9" strokeLinecap="round" />
      <Wheel x={21} r={8.3} y={65.7} spokes={5} rim="#e6e9ee" caliper="#e8302a" />
      <Wheel x={77} r={8.3} y={65.7} spokes={5} rim="#e6e9ee" caliper="#e8302a" />
    </>
  )
}

/** Volkswagen Bubbla: rund som en skalbagge, med lösa skärmar, fotsteg och runda lyktor. */
export function VwBubbla() {
  return (
    <>
      <ellipse cx="50" cy="74.5" rx="42" ry="2.6" fill="#000000" opacity="0.35" />
      <path
        d="M15 66 Q14.6 54 25 50.4 Q31 48.4 35.6 47.8 L41 40 Q48 36.8 57 37.4 Q71 39 80 50.4 Q87 58.6 88 67 L62 69.4 L36 69.4 Z"
        fill="#35b5b0" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M21 54.4 Q27 50.4 35 49.6 Q28 52 22.6 57 Z" fill="#a5ebe4" />
      <path d="M66 40.8 Q76 45.6 82.6 56 Q75 47 65 42.6 Z" fill="#a5ebe4" />
      {/* Rutor */}
      <path d="M38.4 48 L42.6 41.6 Q47 39.6 54 39.6 L54.6 48.4 Z" fill={GLASS} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M57 39.8 Q65 41 70.6 48.2 L57.6 48.4 Z" fill={GLASS_DARK} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M42.6 47 L47 41 L49.4 40.6 L45.6 47 Z" fill="#ffffff" opacity="0.55" />
      {/* Kromlist, dörr och handtag */}
      <path d="M17 56.4 Q26 51.6 38 51.4 L78 51.4" fill="none" stroke="#e6e9ee" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M38 49.4 L38.6 67 L56 67 L56 49.6" fill="none" stroke="#156c69" strokeWidth="0.9" />
      <path d="M50.6 54.4 L54 54.4" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      {/* Luftgaller över motorn, som sitter bak */}
      <g stroke="#156c69" strokeWidth="1" strokeLinecap="round">
        <line x1="77.4" y1="50" x2="80" y2="48.8" />
        <line x1="78.8" y1="52" x2="81.4" y2="50.8" />
        <line x1="80.2" y1="54" x2="82.8" y2="52.8" />
      </g>
      <path d="M35 68 L65 68 L65 71 L35 71 Z" fill="#23242e" />
      {/* Skärmarna */}
      <path d="M11.4 68 Q10.4 54.4 24 53.6 Q36 54 39 69.6 L34 69.6 A9 9 0 0 0 16.4 68 Z" fill="#2a9a96" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M61 69.6 Q62 54 75.4 53.6 Q88.6 54.6 89.6 68.4 L84 68.4 A9 9 0 0 0 66 69.6 Z" fill="#2a9a96" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M16 60 Q19 56 24.4 55.6 M68 58.6 Q71 55.8 75.4 55.6" fill="none" stroke="#a5ebe4" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="14.6" cy="59" rx="2.7" ry="3.6" fill="#fff7d6" stroke={INK} strokeWidth="1.2" transform="rotate(14 14.6 59)" />
      <ellipse cx="87" cy="60.6" rx="1.5" ry="2.6" fill="#e8302a" stroke={INK} strokeWidth="0.9" transform="rotate(-12 87 60.6)" />
      <path d="M7.4 63.6 L7.4 68 M7.4 66 L14 66.6 M93 63.6 L93 68 M93 66 L87 66.6" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M7.4 63.6 L7.4 68 M7.4 66 L14 66.6 M93 63.6 L93 68 M93 66 L87 66.6" stroke="#e6e9ee" strokeWidth="1.8" strokeLinecap="round" />
      <HubWheel x={25} r={7.6} whitewall />
      <HubWheel x={75} r={7.6} whitewall />
    </>
  )
}

/** Mini Cooper (den klassiska): pytteliten och kantig, vitt tak och hjulen längst ut i hörnen. */
export function MiniCooper() {
  return (
    <>
      <ellipse cx="50" cy="74.5" rx="35" ry="2.4" fill="#000000" opacity="0.35" />
      <path
        d={`M18 70 Q16.4 65 17 58.6 Q17.6 54.4 22 53.2 L34 51.2 L40.4 42.6 L74.6 42 Q78 42.6 79.4 46 L83 55.4 Q83.8 63 82.4 70 ${arch(71.5, 7, 70)} ${arch(29, 7, 70)} Z`}
        fill="#d9262b" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M20.4 55.4 L34 53 L81 52.6 L81.8 54.4 L35 54.8 L20 57.4 Z" fill="#ff7d72" />
      {/* Vitt tak */}
      <path d="M39 44.4 L41 40.6 Q57 38.6 74.4 39.8 Q77.6 40.4 79 44.6 Z" fill="#fffdf5" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M36.6 51.4 L41.4 45 L55 44.8 L55.4 51.6 Z" fill={GLASS} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M57.6 44.8 L75 44.6 L77.8 51.4 L58 51.6 Z" fill={GLASS_DARK} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M41 50.4 L45 45.6 L47.6 45.6 L43.8 50.4 Z" fill="#ffffff" opacity="0.55" />
      <path d="M36.4 53 L37 68 L56.4 68 L56.4 52.4" fill="none" stroke="#861015" strokeWidth="0.9" />
      <path d="M50.4 57 L54 57" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
      {/* Vita ränder på huven */}
      <path d="M22.6 53 L33 51.2 L33.6 52.8 L23 54.8 Z" fill="#fffdf5" />
      {/* Svarta skärmkanter */}
      <path d="M21 70 A8 8 0 0 1 37 70 M63.5 70 A8 8 0 0 1 79.5 70" fill="none" stroke="#23242e" strokeWidth="2.2" />
      <path d="M37 68.4 L63.4 68.4 L63.4 70.8 L37 70.8 Z" fill="#23242e" />
      <circle cx="20.2" cy="58.6" r="3" fill="#fff7d6" stroke={INK} strokeWidth="1.2" />
      <path d="M17 62.6 L18.6 62.6 L18.8 66 L16.8 66 Z" fill="#e6e9ee" stroke={INK} strokeWidth="0.6" />
      <path d="M80 56.6 L83 56.6 L83.4 61.6 L80.6 61.6 Z" fill="#ff9a3c" stroke={INK} strokeWidth="0.8" />
      <path d="M14.8 67.6 L20 68 M85.4 67.6 L80.6 68" stroke="#e6e9ee" strokeWidth="2" strokeLinecap="round" />
      <Wheel x={29} y={68} r={6} spokes={8} rim="#e6e9ee" />
      <Wheel x={71.5} y={68} r={6} spokes={8} rim="#e6e9ee" />
    </>
  )
}

/** Fiat 500 (den klassiska): liten och rund som ett ägg, med tygtak. */
export function Fiat500() {
  return (
    <>
      <ellipse cx="50" cy="74.5" rx="34" ry="2.4" fill="#000000" opacity="0.35" />
      <path
        d={`M18.6 69.6 Q16.4 60 21 55.6 Q26 51.6 35 50.6 L40.6 41.6 Q47 38.8 57 39 Q68 40 73.4 49.6 Q82 53 82.6 61 Q83 66 81.8 69.6 ${arch(70.5, 7, 69.6)} ${arch(30, 7, 69.6)} Z`}
        fill="#f7e3a1" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M20 62.6 L82 62.6 L81.6 69 L77.6 69 Q76 62.4 70.5 62.4 Q65 62.4 63.4 69 L37 69 Q35.6 62.4 30 62.4 Q24.4 62.4 23 69 L19.4 69 Z" fill="#e2c476" />
      <path d="M23 56.2 Q28 53 35 52.4 Q28.6 54.6 24.4 58.6 Z" fill="#fffbe6" />
      {/* Tygtaket går att vika bak */}
      <path d="M43.4 41.4 Q48 38.6 57 38.8 Q63.4 39.4 66.4 42.4 L64 43 Q55 41 43.4 41.4 Z" fill="#8a4b33" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M38.2 50.4 L43 43.2 Q48 42 56 42.4 L57 50.4 Z" fill={GLASS} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M59.4 42.8 Q66 44 69.6 50 L60 50.4 Z" fill={GLASS_DARK} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M42.6 49.4 L46.6 43.8 L49.2 43.6 L45.6 49.4 Z" fill="#ffffff" opacity="0.6" />
      <path d="M37.6 52 L38 68 L58.4 68 L58.4 51.6" fill="none" stroke="#a38439" strokeWidth="0.9" />
      <path d="M40 55.6 L43.6 55.6" stroke="#8b919d" strokeWidth="1.5" strokeLinecap="round" />
      {/* Luftgaller bak: motorn sitter där */}
      <g stroke="#a38439" strokeWidth="1" strokeLinecap="round">
        <line x1="75" y1="53.6" x2="78.4" y2="55.2" />
        <line x1="75" y1="55.8" x2="79.4" y2="57.8" />
        <line x1="75" y1="58" x2="80" y2="60.2" />
      </g>
      <circle cx="22.6" cy="58" r="3" fill="#ffffff" stroke={INK} strokeWidth="1.2" />
      <circle cx="21.6" cy="63.2" r="1.1" fill="#ff9a3c" stroke={INK} strokeWidth="0.6" />
      <path d="M81 59.4 L83 60 L83.2 63.6 L81.2 63.4 Z" fill="#e8302a" stroke={INK} strokeWidth="0.7" />
      <path d="M15.6 66.8 L21 67.2 M85.2 66.8 L80.6 67.2" stroke="#cfd4dc" strokeWidth="2" strokeLinecap="round" />
      <path d="M36.6 48.4 L34.2 48 L34 45.4 L36.4 45.6 Z" fill="#cfd4dc" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <HubWheel x={30} r={6} />
      <HubWheel x={70.5} r={6} />
    </>
  )
}

/** Jeep Wrangler: fyrkantig, stora däck, platta skärmar och reservhjul på bakluckan. */
export function JeepWrangler() {
  return (
    <>
      <ellipse cx="50" cy="74.6" rx="44" ry="2.8" fill="#000000" opacity="0.35" />
      {/* Reservhjulet */}
      <rect x="87.6" y="43" width="6.4" height="19" rx="2.6" fill="#17161d" />
      <path d="M85 52.6 L89 52.6" stroke="#8b919d" strokeWidth="2" />
      {/* Underrede */}
      <path d="M12 63 L88 63 L86 67.6 L14 67.6 Z" fill="#23242e" />
      {/* Kaross: rak huv, rak ruta, rakt tak */}
      <path d="M12.6 64 L12 48.4 Q12.4 46.8 14.4 46.6 L38 45 L86.6 45 L87 64 Z" fill="#f07a1c" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M13.6 48.6 L38.4 46.8 L86 46.8 L86 48.8 L38.4 48.8 L13.6 50.6 Z" fill="#ffc07d" />
      <path d="M38.4 45.4 L43.6 31.6 L84.6 31 Q86.6 31.2 86.8 33 L87 45.4 Z" fill="#23242e" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M43.4 44.4 L47 34.4 L60 34.2 L60.2 44.4 Z" fill={GLASS} />
      <path d="M64 34.2 L83.8 34 L84.2 44.2 L64 44.4 Z" fill={GLASS_DARK} />
      <path d="M48 43.4 L51.6 35.2 L54.6 35.2 L51 43.4 Z" fill="#ffffff" opacity="0.5" />
      {/* Dörren har synliga gångjärn, för den går att lyfta av */}
      <path d="M41.4 46.6 L41.4 60 Q42 62.6 45 62.6 L58 62.6 Q61.6 61 62 56 L62 46.6" fill="none" stroke="#8c3f05" strokeWidth="1" />
      <path d="M39.6 50.4 L43.6 50.4 M39.6 57 L43.6 57" stroke="#23242e" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M56.6 52 L60 52" stroke="#23242e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 47.4 L24 50.4" stroke="#23242e" strokeWidth="1.8" strokeLinecap="round" />
      {/* Grillen, rund lykta och kofångare */}
      <path d="M11.4 48.6 L14 48.4 L14.4 60 L11.6 60 Z" fill="#c95c09" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <ellipse cx="11.6" cy="52.2" rx="1.5" ry="2.8" fill="#fff7d6" stroke={INK} strokeWidth="1" />
      <rect x="6.4" y="60" width="9" height="4.4" rx="1.2" fill="#3b3d47" stroke={INK} strokeWidth="1" />
      <rect x="85" y="61" width="6" height="3.8" rx="1.2" fill="#3b3d47" stroke={INK} strokeWidth="1" />
      <rect x="84" y="50" width="3.4" height="6" rx="0.8" fill="#e8302a" stroke={INK} strokeWidth="0.8" />
      {/* Hjulhus och platta skärmar */}
      <path d="M15.6 64.4 L19 55.4 L36 55.4 L40.4 64.4 Z M61.6 64.4 L65.6 55.4 L82 55.4 L86 64.4 Z" fill="#17161d" />
      <path d="M12.6 57.6 L17.6 53.4 L36.6 53.4 L42.4 63.6" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M12.6 57.6 L17.6 53.4 L36.6 53.4 L42.4 63.6" fill="none" stroke="#4a4c57" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M60 63 L65.4 53.4 L82.6 53.4 L86.6 58" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M60 63 L65.4 53.4 L82.6 53.4 L86.6 58" fill="none" stroke="#4a4c57" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M43 66 L60 66" stroke="#8b919d" strokeWidth="1.8" strokeLinecap="round" />
      {/* Grova däck: streckad kant ger mönstret */}
      {[27, 74].map((x) => (
        <g key={x}>
          <circle cx={x} cy="64.4" r="9.4" fill="none" stroke="#17161d" strokeWidth="2.4" strokeDasharray="2.2 1.5" />
          <Wheel x={x} y={64.4} r={9.2} spokes={5} rim="#d9dde4" />
        </g>
      ))}
    </>
  )
}

/** Saab 900: lång huv, brant välvd vindruta och ett bakparti som sluttar mjukt ner till en liten spoiler. */
export function Saab900() {
  return (
    <>
      <CarShadow />
      <path
        d={`M5 69 L3.6 58 L5.4 54.4 L35.6 51 L42.4 42.2 Q48 40.4 56 40.8 Q67 42 80.6 51 L92 53.4 Q94.6 54.2 95 57 L95.8 68 L94 69.4 ${arch(75)} ${arch(23.5)} Z`}
        fill="#3b3f4c" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M6.6 55.6 L36 52.4 L80 53 L92 55 L36.4 54.6 L6.4 57.8 Z" fill="#8d95a8" />
      <path d="M45 42.6 Q54 40.8 64 44 Q55 42.6 45 43.6 Z" fill="#8d95a8" />
      {/* Rutor: brant framruta, dörruta och lång bakre sidoruta */}
      <path d="M37.8 51 L43.6 43.8 L45.4 43.4 L42.4 51.2 Z" fill="#cfe9f7" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M44 51.2 L47 43.6 Q51 42.8 57.4 43.2 L58.4 51.4 Z" fill={GLASS} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M60 43.6 Q67 45.2 74 50.2 L70.6 51.6 L60.8 51.4 Z" fill={GLASS_DARK} stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M48 50.4 L51 44 L53.4 43.8 L50.6 50.4 Z" fill="#ffffff" opacity="0.5" />
      <path d="M39.4 53 L39.6 66.6 L60.4 66.6 L60 53" fill="none" stroke="#1b1d26" strokeWidth="1" />
      <path d="M55 56 L58.6 56" stroke="#c9ceda" strokeWidth="1.3" strokeLinecap="round" />
      {/* Bred list längs sidan */}
      <path d="M33.6 60.4 L65 60.4 L65 62.6 L33.6 62.6 Z" fill="#1b1d26" />
      <path d="M33.6 61.4 L65 61.4" stroke="#c9ceda" strokeWidth="0.6" />
      <path d="M85.4 57.4 L95 58 L95 60.6 L85.6 60.4 Z" fill="#e8302a" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      {/* Spoilern på bakluckan */}
      <path d="M78.6 50 L90 49 L89.4 53 L82 52.4 Z" fill="#1b1d26" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      {/* Lykta, grill och kraftiga stötfångare */}
      <path d="M4.4 56.8 L9.4 56.2 L9.6 60 L4.6 60.4 Z" fill="#fff7d6" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M9.8 56.2 L13 55.9 L13 59.8 L10 60 Z" fill="#ff9a3c" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M2 61.6 L14 61.4 L14 65.4 L2.6 65.6 Z" fill="#1b1d26" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M84.4 62 L97.6 62 L97 66 L84.6 65.8 Z" fill="#1b1d26" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M3 63 L13.4 62.8 M85.4 63.4 L96.6 63.4" stroke="#8d95a8" strokeWidth="0.8" />
      <path d="M89 70 L94.6 70" stroke="#cfd4dc" strokeWidth="1.8" strokeLinecap="round" />
      <Wheel x={23.5} spokes={8} rim="#c9ceda" />
      <Wheel x={75} spokes={8} rim="#c9ceda" />
    </>
  )
}
