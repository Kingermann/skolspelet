import type { ReactNode } from 'react'
import { Can, Glass, INK } from './parts'

const FONT = 'Fredoka, ui-rounded, system-ui'

/** Skuggan på marken. */
const Shadow = ({ x = 50, rx = 44 }: { x?: number; rx?: number }) => <ellipse cx={x} cy="93" rx={rx} ry="4" fill="#000000" opacity="0.18" />

/** Märkets namn i vanligt typsnitt – aldrig som logotyp. `up` = på högkant. */
function Name({ x, y, size, fill = '#ffffff', up, width, children }: { x: number; y: number; size: number; fill?: string; up?: boolean; width?: number; children: string }) {
  return (
    <text
      transform={`translate(${x} ${y})${up ? ' rotate(-90)' : ''}`}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={size}
      fontWeight="700"
      fill={fill}
      fontFamily={FONT}
      {...(width ? { textLength: width, lengthAdjust: 'spacingAndGlyphs' as const } : {})}
    >
      {children}
    </text>
  )
}

/** En skiva citrusfrukt med åtta klyftor. */
function Slice({ x, y, r, peel, flesh }: { x: number; y: number; r: number; peel: string; flesh: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={peel} stroke={INK} strokeWidth="1.7" />
      <circle r={r * 0.82} fill="#fff8df" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${-r * 0.1} L${-r * 0.24} ${-r * 0.62} Q0 ${-r * 0.84} ${r * 0.24} ${-r * 0.62} Z`}
          fill={flesh}
          stroke={flesh}
          strokeWidth={r * 0.06}
          strokeLinejoin="round"
          transform={`rotate(${i * 45})`}
        />
      ))}
    </g>
  )
}

/** En hel frukt: apelsin eller citron, med blad. */
function Orange({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#ff9420" stroke={INK} strokeWidth="1.8" />
      <path d={`M${-r * 0.6} ${-r * 0.2} Q${-r * 0.5} ${-r * 0.65} ${-r * 0.1} ${-r * 0.7}`} fill="none" stroke="#ffd08a" strokeWidth="2.2" strokeLinecap="round" />
      <path d={`M${r * 0.94} ${r * 0.1} A${r * 0.95} ${r * 0.95} 0 0 1 ${-r * 0.2} ${r * 0.92} Q${r * 0.6} ${r * 0.7} ${r * 0.94} ${r * 0.1} Z`} fill="#d96a08" opacity="0.7" />
      <path d={`M0 ${-r * 0.9} Q${r * 0.3} ${-r * 1.6} ${r * 0.95} ${-r * 1.3} Q${r * 0.7} ${-r * 0.8} 0 ${-r * 0.9} Z`} fill="#55a83a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  )
}

/** Tre former på flaskor, alla 30 breda och ungefär 78 höga. */
const SHAPES = {
  /** Plastflaska med midja. */
  pet: 'M11 6 L19 6 L19 11 Q20 17 26 22 Q30 26 30 32 L30 40 Q28 44 30 48 L30 74 Q30 78 26 78 L4 78 Q0 78 0 74 L0 48 Q2 44 0 40 L0 32 Q0 26 4 22 Q10 17 11 11 Z',
  /** Glasflaska med lång hals. */
  long: 'M11 5 L19 5 L19.6 22 Q20 29 25 34 Q29 38 29 44 L29 74 Q29 78 25 78 L5 78 Q1 78 1 74 L1 44 Q1 38 5 34 Q10 29 10.4 22 Z',
  /** Rundare glasflaska med kort hals. */
  round: 'M10 8 L20 8 L20 17 Q20.4 22 26 26 Q31 30 31 37 L31 73 Q31 78 26 78 L4 78 Q-1 78 -1 73 L-1 37 Q-1 30 4 26 Q9.6 22 10 17 Z',
}

interface BottleProps {
  id: string
  x: number
  y: number
  scale?: number
  shape: keyof typeof SHAPES
  drink: string
  /** Den mörkare sidan av drickan. */
  dark: string
  /** Glaset eller plasten ovanför drickan. */
  glass?: string
  /** Var drickan börjar. */
  level?: number
  cap: string
  crown?: boolean
  /** Etiketten: från y till y. */
  label: [number, number]
  labelColor: string
  children?: ReactNode
}

function Bottle({ id, x, y, scale = 1, shape, drink, dark, glass = '#f4fbff', level = 19, cap, crown, label: [from, to], labelColor, children }: BottleProps) {
  const top = shape === 'round' ? 8 : 6
  const clip = `drink-${id}`
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <clipPath id={clip}>
        <path d={SHAPES[shape]} />
      </clipPath>
      <path d={SHAPES[shape]} fill={glass} />
      <g clipPath={`url(#${clip})`}>
        <rect x="-2" y={level} width="36" height="62" fill={drink} />
        <rect x="22.5" y="0" width="12" height="80" fill={dark} opacity="0.55" />
        <g fill="#ffffff" opacity="0.6">
          <circle cx="13" cy={level + 5} r="1" />
          <circle cx="18" cy={level + 9} r="1.3" />
          <circle cx="10" cy={level + 11} r="0.9" />
        </g>
        <rect x="-2" y={from} width="36" height={to - from} fill={labelColor} />
        <path d={`M-2 ${from} L34 ${from} M-2 ${to} L34 ${to}`} stroke={INK} strokeWidth="1.2" />
        <path d="M4.4 32 L4.4 74" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
        {children}
        <rect x="24" y={from} width="10" height={to - from} fill="#000000" opacity="0.16" />
      </g>
      <path d={SHAPES[shape]} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {crown ? (
        <path d={`M9.4 ${top - 5} L20.6 ${top - 5} L22 ${top + 1} L19.4 ${top + 0.2} L17.2 ${top + 1.4} L15 ${top + 0.2} L12.8 ${top + 1.4} L10.6 ${top + 0.2} L8 ${top + 1} Z`} fill={cap} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      ) : (
        <>
          <rect x="9.4" y={top - 6} width="11.2" height="7" rx="1.4" fill={cap} stroke={INK} strokeWidth="1.8" />
          <path d={`M12.6 ${top - 4.4} V${top - 0.6} M15 ${top - 4.4} V${top - 0.6} M17.4 ${top - 4.4} V${top - 0.6}`} stroke={INK} strokeWidth="0.7" opacity="0.5" />
        </>
      )}
    </g>
  )
}

function IceCube({ x, y, s = 13, turn = 0 }: { x: number; y: number; s?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s / 13})`}>
      <rect x="-6.5" y="-6.5" width="13" height="13" rx="3" fill="#d5f0ff" stroke={INK} strokeWidth="1.6" />
      <path d="M-3.6 1 V-3.6 H1" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 -1 V4 H-1" fill="none" stroke="#8ccbec" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

/** Vattendroppar på en kall burk eller flaska. */
const Dew = ({ dots }: { dots: [number, number][] }) => (
  <g fill="#ffffff" opacity="0.75">
    {dots.map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x} ${y} q-2 3 0 4.2 q2 -1.2 0 -4.2 Z`} />
    ))}
  </g>
)

/** Coca-Cola: röd burk och ett glas cola med is. */
export function CocaCola() {
  return (
    <>
      <Shadow />
      <Glass x={56} y={42} drink="#4a1d10" light="#a8663a" straw="#e8202a" />
      <Can x={10} y={18} color="#e01a22" dark="#8f0a12" label="Coca-Cola" />
    </>
  )
}

/** Pepsi: iskall blå burk som står på sned i en hög med is. */
export function Pepsi() {
  return (
    <>
      <Shadow />
      <IceCube x={24} y={68} s={17} turn={-14} />
      <IceCube x={79} y={66} s={18} turn={20} />
      <g transform="rotate(12 50 50) translate(5 -1)">
        <Can x={24} y={9} color="#1763c6" dark="#0a2f73" label="Pepsi">
          <path d="M0 52 Q12 44 22 50 Q32 56 40 48 L40 56 Q31 64 21 58 Q12 52 0 60 Z" fill="#8fd0ff" />
          <Dew dots={[[12, 16], [28, 24], [11, 38], [29, 40]]} />
        </Can>
      </g>
      <IceCube x={15} y={84} s={18} turn={8} />
      <IceCube x={35} y={83} s={19} turn={-18} />
      <IceCube x={56} y={86} s={17} turn={12} />
      <IceCube x={74} y={82} s={18} turn={-10} />
      <IceCube x={90} y={86} s={14} turn={24} />
    </>
  )
}

/** Fanta: orange plastflaska med apelsiner. */
export function Fanta() {
  return (
    <>
      <Shadow />
      <Orange x={75} y={71} r={16} />
      <Bottle id="fanta" x={22} y={6} scale={1.12} shape="pet" drink="#ff8a12" dark="#c95200" cap="#1c58c4" label={[30, 60]} labelColor="#1c58c4">
        <path d="M-2 53 Q8 47 16 52 Q24 57 34 51 L34 62 L-2 62 Z" fill="#7bc142" />
        <Name x={15} y={41} size={9.4} width={22}>Fanta</Name>
      </Bottle>
      <Slice x={58} y={80} r={13} peel="#ff8a12" flesh="#ffb03a" />
    </>
  )
}

/** Sprite: grön glasflaska med lång hals, citron och lime. */
export function Sprite() {
  return (
    <>
      <Shadow />
      <g fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.8">
        <circle cx="24" cy="34" r="3.4" />
        <circle cx="76" cy="40" r="4.4" />
        <circle cx="80" cy="26" r="2.4" />
        <circle cx="19" cy="22" r="2" />
      </g>
      <Slice x={24} y={72} r={16} peel="#ffd92e" flesh="#ffe978" />
      <Bottle id="sprite" x={33} y={3} scale={1.15} shape="long" drink="#2db25c" dark="#08612d" glass="#a5e6b9" level={17} cap="#ffd92e" crown label={[44, 66]} labelColor="#ffffff">
        <path d="M-2 44 H34 V48 H-2 Z M-2 62 H34 V66 H-2 Z" fill="#ffd92e" />
        <Name x={15} y={55.6} size={8.8} fill="#0b7d3b" width={22}>Sprite</Name>
      </Bottle>
      <Slice x={74} y={78} r={13} peel="#54b83a" flesh="#b6e67c" />
    </>
  )
}

/** 7UP: grön burk och ett glas klar läsk med limeskiva på kanten. */
export function SevenUp() {
  return (
    <>
      <Shadow />
      <Can x={50} y={18} color="#17994a" dark="#0a5427" label="7UP">
        <path d="M0 14 L40 22 L40 27 L0 19 Z M0 52 L40 60 L40 65 L0 57 Z" fill="#ffe13a" />
      </Can>
      <Glass x={8} y={42} drink="#d9f5d2" light="#f4fff0" straw="#ffe13a" />
      <Slice x={11} y={42} r={10.5} peel="#54b83a" flesh="#b6e67c" />
    </>
  )
}

/** Zingo: liten returflaska av glas med sugrör och en halv apelsin. */
export function Zingo() {
  return (
    <>
      <Shadow />
      <g fill="#fff3c0" opacity="0.9">
        <path d="M50 50 L4 26 L10 16 Z M50 50 L26 4 L38 0 Z M50 50 L64 0 L76 5 Z M50 50 L92 18 L97 29 Z" />
      </g>
      <path d="M52 30 L58 2 L69 -2" fill="none" stroke={INK} strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 30 L58 2 L69 -2" fill="none" stroke="#ff4f3a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(33.6 8) scale(1.08)">
        <clipPath id="drink-zingo">
          <path d={SHAPES.round} />
        </clipPath>
        <g clipPath="url(#drink-zingo)">
          <rect x="-2" y="0" width="36" height="80" fill="#fff6e2" opacity="0.75" />
          <path d="M15.6 21 L17.6 8" stroke="#ff4f3a" strokeWidth="3" />
          <rect x="-2" y="20" width="36" height="60" fill="#ffa51f" />
          <rect x="23" y="0" width="12" height="80" fill="#d56a00" opacity="0.45" />
          <circle cx="15" cy="52" r="13.4" fill="#fff6d8" stroke={INK} strokeWidth="1.3" />
          <g fill="#ffffff" opacity="0.8">
            <circle cx="8" cy="29" r="1.3" />
            <circle cx="17" cy="26" r="1.6" />
            <circle cx="22" cy="33" r="1.1" />
            <circle cx="9" cy="72" r="1.3" />
            <circle cx="19" cy="73" r="1" />
          </g>
          <path d="M3 34 L3 71" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          <Name x={15.4} y={52.4} size={8.4} fill="#d13c12" width={22}>Zingo</Name>
        </g>
        <path d={SHAPES.round} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <rect x="8.6" y="6" width="12.8" height="4" rx="2" fill="#fffaf0" stroke={INK} strokeWidth="1.5" />
      </g>
      <g transform="translate(23 91)">
        <path d="M-15 -11 A15 12 0 0 0 15 -11 Z" fill="#ff9420" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <ellipse cy="-11" rx="15" ry="5" fill="#ffd277" stroke={INK} strokeWidth="1.8" />
        <path d="M-11 -11 H11 M-7 -13.6 L7 -8.4 M7 -13.6 L-7 -8.4" stroke="#ff9420" strokeWidth="1.2" />
      </g>
      <Slice x={81} y={80} r={12} peel="#ff8a12" flesh="#ffb03a" />
    </>
  )
}

/** Trocadero: stor flaska bärnstensfärgad läsk, ett äpple och en apelsin – smakerna i läsken. */
export function Trocadero() {
  return (
    <>
      <Shadow />
      <Orange x={18} y={76} r={14} />
      <Bottle id="trocadero" x={30} y={0} scale={1.2} shape="pet" drink="#d07a24" dark="#7e3a08" cap="#c8202c" label={[34, 58]} labelColor="#c8202c">
        <path d="M-2 34 H34 V37.4 H-2 Z M-2 54.6 H34 V58 H-2 Z" fill="#ffd98a" />
        <Name x={15} y={46.2} size={7.4} width={24.5}>Trocadero</Name>
      </Bottle>
      {/* Äpplet */}
      <g transform="translate(80 76)">
        <path d="M0 -10 Q-6 -15 -12 -10 Q-17 -4 -13 6 Q-9 16 -3 15 Q0 13.6 3 15 Q9 16 13 6 Q17 -4 12 -10 Q6 -15 0 -10 Z" fill="#7cc142" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M13 -7 Q16 0 11 8 Q8 14 4 14 Q11 4 13 -7 Z" fill="#4b8f22" opacity="0.7" />
        <path d="M-10.4 -4 Q-10 -8.4 -6 -9.4" fill="none" stroke="#e3f7b8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M0 -10 Q0 -16 3 -19" fill="none" stroke="#6b3a1c" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M2 -14 Q7 -21 13 -18 Q10 -12 2 -14 Z" fill="#55a83a" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      </g>
    </>
  )
}

/** Champis: guldgul läsk i flaska med guldfolie, och ett glas med sugrör på kalas. */
export function Champis() {
  return (
    <>
      <Shadow />
      {/* Serpentiner och konfetti */}
      <g fill="none" strokeWidth="2.2" strokeLinecap="round">
        <path d="M60 8 q4 3 1 7 q-3 4 1 7" stroke="#ff5f8a" />
        <path d="M90 12 q-5 2 -3 7 q2 4 -3 7" stroke="#3f9be8" />
        <path d="M8 22 q5 2 2 6 q-3 4 2 7" stroke="#6cbf45" />
      </g>
      <g>
        <rect x="74" y="8" width="4" height="4" fill="#ffb800" transform="rotate(20 76 10)" />
        <rect x="68" y="26" width="3.6" height="3.6" fill="#8a5cf6" transform="rotate(40 70 28)" />
        <rect x="9" y="8" width="4" height="4" fill="#ff5f8a" transform="rotate(35 11 10)" />
      </g>
      <Bottle id="champis" x={15} y={3} scale={1.15} shape="long" drink="#f0c64a" dark="#b98412" glass="#fdf3cf" level={26} cap="#d9a21b" crown label={[46, 68]} labelColor="#fffaf0">
        <path d="M-2 0 H34 V25 L15 29 L-2 25 Z" fill="#e8b62e" />
        <path d="M12.6 8 V25 M17.4 8 V25" stroke="#fff0a8" strokeWidth="1.3" />
        <path d="M-2 25 L15 29 L34 25" fill="none" stroke={INK} strokeWidth="1.2" />
        <path d="M-2 48.8 H34 M-2 65.2 H34" stroke="#d9a21b" strokeWidth="1.6" />
        <Name x={15} y={57.2} size={7.6} fill="#8a5a00" width={22.5}>Champis</Name>
      </Bottle>
      <Glass x={57} y={42} drink="#f3cb55" light="#fff3c2" straw="#ff5f8a" />
    </>
  )
}

/** Julmust: mörk flaska med tomteluva, granris och snö. */
export function Julmust() {
  return (
    <>
      <ellipse cx="50" cy="92" rx="47" ry="6.5" fill="#ffffff" />
      <g fill="#ffffff">
        {[[12, 18], [24, 38], [84, 14], [90, 40], [74, 30], [10, 54], [18, 6], [92, 62]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={x % 4 === 0 ? 2.2 : 1.6} />
        ))}
      </g>
      {/* Granris */}
      <g stroke="#1f6b35" strokeWidth="3" strokeLinecap="round">
        <path d="M6 88 L42 78" stroke="#6b3a1c" />
        <path d="M10 87 l-3 -9 M16 85 l-3 -11 M23 83 l-3 -12 M30 81 l-3 -11 M12 86.6 l6 5 M19 84.6 l7 6 M27 82.6 l7 6" />
      </g>
      <Bottle id="julmust" x={33} y={9} scale={1.06} shape="long" drink="#3a160c" dark="#120503" glass="#7a4a30" level={20} cap="#d9a21b" crown label={[45, 67]} labelColor="#b5121f">
        <path d="M-2 47.6 H34 M-2 64.4 H34" stroke="#ffd98a" strokeWidth="1.6" />
        <Name x={15} y={56.2} size={8.4} fill="#fff3d0" width={22}>Julmust</Name>
      </Bottle>
      {/* Tomteluvan */}
      <path d="M38 17 Q40 -1 55 -3 Q70 -3 74 15 Q68 9 62 9.4 L61 17 Z" fill="#e02330" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M60 10 Q65 2 60 -1 Q71 0 73.6 13.6 Q67 9 62 9.4 Z" fill="#a80f1c" opacity="0.6" />
      <rect x="34" y="13" width="31" height="8" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      <circle cx="74.6" cy="18" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      {/* Julgranskula */}
      <g transform="translate(80 79)">
        <rect x="-3" y="-15" width="6" height="5" rx="1" fill="#d9a21b" stroke={INK} strokeWidth="1.4" />
        <circle r="11.4" fill="#ffc62e" stroke={INK} strokeWidth="1.8" />
        <path d="M-10.6 -1 L-5 3.6 L0 -1 L5 3.6 L10.6 -1" fill="none" stroke="#e02330" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M-6.4 -5.4 Q-4 -8 -1 -8.2" stroke="#fff6cf" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </>
  )
}

/** Festis: pappförpackning med sugrör, och pyramiden som den såldes i från början. */
export function Festis() {
  return (
    <>
      <Shadow />
      {/* Sugröret */}
      <path d="M40 24 L44 4 L57 0" fill="none" stroke={INK} strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 24 L44 4 L57 0" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M43.4 7 L44.8 7.4 M43 9.4 L44.4 9.8" stroke="#ff7a1c" strokeWidth="1.4" />
      {/* Förpackningen: ovansida, framsida och sida */}
      <path d="M12 24 L22 17 L58 17 L49 24 Z" fill="#ffd27a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M49 24 L58 17 L58 84 L49 91 Z" fill="#c9480a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="12" y="24" width="37" height="67" fill="#ff7a1c" stroke={INK} strokeWidth="2" />
      <ellipse cx="40.6" cy="20.4" rx="3.4" ry="1.4" fill={INK} opacity="0.55" />
      <path d="M13 66 Q24 56 34 63 Q42 68 48 62 L48 90 L13 90 Z" fill="#ffc83a" />
      <path d="M16.4 28 V60" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
      <Name x={30.6} y={41} size={11} width={30}>Festis</Name>
      <Slice x={31} y={74} r={11.6} peel="#ff8a12" flesh="#ffa52e" />
      {/* Pyramiden */}
      <g>
        <path d="M76 48 L95 90 L58 91 Z" fill="#ff5c7a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M76 48 L95 90 L82 90.6 Z" fill="#b92a4a" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M58 91 L95 90 L95.6 94 L57.4 95 Z" fill="#ffd0da" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <g fill="#ffe13a">
          <circle cx="75" cy="64" r="2.4" />
          <circle cx="70" cy="75" r="3.2" />
          <circle cx="78" cy="83" r="2.6" />
          <circle cx="66" cy="86" r="2" />
        </g>
      </g>
    </>
  )
}

/** MER: gul flaska utan bubblor, päron och jordgubbe. */
export function Mer() {
  return (
    <>
      <Shadow />
      <g transform="translate(34 7)">
        <rect x="9" y="0" width="16" height="9" rx="2" fill="#ffffff" stroke={INK} strokeWidth="2" />
        <path d="M11 9 H23 Q24 15 30 20 Q35 25 34 34 Q33 42 31.4 48 Q34 60 34 76 Q34 84 27 84 H7 Q0 84 0 76 Q0 60 2.6 48 Q1 42 0 34 Q-1 25 4 20 Q10 15 11 9 Z" fill="#dfe86a" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M25 17 Q32 23 32 34 Q31 42 29 48 Q32 62 31.6 76 Q31 82 26 82.4 Q28 50 25 17 Z" fill="#9fb52a" opacity="0.6" />
        <path d="M2.4 49 Q17 55 31.6 49 Q33.6 58 34 70 Q17 76 0 70 Q0.4 58 2.4 49 Z" fill="#4d9a24" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        <Name x={17} y={62.4} size={12}>MER</Name>
        <path d="M5.4 26 Q3.8 32 5.6 41" stroke="#fdffd6" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
      {/* Päronet */}
      <g transform="translate(20 72)">
        <path d="M0 -22 Q6 -21 6 -13 Q7 -7 12 -2 Q17 6 12 14 Q8 20 0 20 Q-8 20 -12 14 Q-17 6 -12 -2 Q-7 -7 -6 -13 Q-6 -21 0 -22 Z" fill="#b9d23c" stroke={INK} strokeWidth="1.8" />
        <path d="M6 -10 Q8 -6 12 -1 Q16 7 11 13.6 Q8 18 3 18.6 Q11 8 6 -10 Z" fill="#82a01c" opacity="0.65" />
        <path d="M-9.4 6 Q-10 1 -6 -3" stroke="#f0f9b8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M0 -21 Q0 -26 3 -29" stroke="#6b3a1c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M1.6 -25 Q8 -31 13 -27 Q9 -21.6 1.6 -25 Z" fill="#55a83a" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      </g>
      {/* Jordgubben */}
      <g transform="translate(83 80)">
        <path d="M0 13 Q-13 4 -11 -5 Q-6 -10 0 -7 Q6 -10 11 -5 Q13 4 0 13 Z" fill="#ec2b3a" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        <g fill="#ffe07a">
          <circle cx="-5" cy="-1" r="0.9" />
          <circle cx="1" cy="1" r="0.9" />
          <circle cx="6" cy="-1.6" r="0.9" />
          <circle cx="-2" cy="6" r="0.9" />
          <circle cx="4" cy="6" r="0.9" />
        </g>
        <path d="M-8 -8 L-3 -7 L0 -13 L3 -7 L8 -8 L4 -3.6 L0 -5 L-4 -3.6 Z" fill="#55a83a" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      </g>
    </>
  )
}

/** Pucko: brun glasflaska med chokladmjölk och bitar av choklad. */
export function Pucko() {
  return (
    <>
      {/* Pöl av chokladmjölk */}
      <path d="M8 90 Q10 83 24 85 Q40 82 58 84 Q80 81 92 88 Q95 95 76 95 Q44 98 20 95 Q6 95 8 90 Z" fill="#a5683a" stroke={INK} strokeWidth="1.6" />
      <path d="M18 89 Q28 86.6 38 88" stroke="#d9a577" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <Bottle id="pucko" x={31} y={0} scale={1.14} shape="round" drink="#8f5530" dark="#4a2510" glass="#c79a78" level={16} cap="#ffd23f" crown label={[37, 64]} labelColor="#ffd23f">
        <path d="M-2 58 Q3 54 8 58 Q13 62 18 58 Q23 54 28 58 Q31 60 34 58 L34 64 L-2 64 Z" fill="#6b3a1c" />
        <Name x={15} y={47.6} size={9.4} fill="#6b3a1c" width={24}>Pucko</Name>
      </Bottle>
      {/* Chokladrutor */}
      {[[17, 74, -14], [83, 73, 16]].map(([x, y, turn]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <rect x="-11" y="-11" width="22" height="22" rx="2" fill="#6b3a1c" stroke={INK} strokeWidth="1.8" />
          {[[-8.6, -8.6], [1, -8.6], [-8.6, 1], [1, 1]].map(([a, b]) => (
            <g key={`${a}-${b}`}>
              <rect x={a} y={b} width="7.6" height="7.6" rx="1" fill="#8a5028" />
              <path d={`M${a + 1.2} ${b + 5.4} V${b + 1.2} H${b < 0 ? a + 5.4 : a + 4.4}`} stroke="#b97a4a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ))}
      <g fill="#a5683a" stroke={INK} strokeWidth="1.2">
        <path d="M22 42 q-4 6 0 8.4 q4 -2.4 0 -8.4 Z" />
        <path d="M80 34 q-3.4 5 0 7 q3.4 -2 0 -7 Z" />
      </g>
    </>
  )
}

/** O'boy: burk med chokladpulver, och en randig mugg varm choklad med sked. */
export function Oboy() {
  return (
    <>
      <Shadow />
      {/* Burken */}
      <path d="M8 24 H48 V86 Q28 93 8 86 Z" fill="#2563c4" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 42 H47 V68 Q28 74 9 68 Z" fill="#ffd23f" />
      <path d="M39 26 H47 V85 Q43 87 39 87.8 Z" fill="#0e2f6b" opacity="0.4" />
      <path d="M13 28 V82" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.4" />
      <path d="M5.6 15 H50.4 V25 Q28 31 5.6 25 Z" fill="#ffd23f" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="28" cy="15" rx="22.4" ry="4.6" fill="#ffe68a" stroke={INK} strokeWidth="1.8" />
      <Name x={27.6} y={56.6} size={11.4} fill="#6b3a1c">{"O'boy"}</Name>
      {/* Skeden */}
      <path d="M71 56 L83 24" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M71 56 L83 24" stroke="#d3d9e2" strokeWidth="2.6" strokeLinecap="round" />
      {/* Muggen */}
      <path d="M86 61 Q98 60 97 71 Q96 81 84 81" fill="none" stroke={INK} strokeWidth="6.6" strokeLinecap="round" />
      <path d="M86 61 Q98 60 97 71 Q96 81 84 81" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M50 54 H88 L86 88 Q85.6 92 81 92 H57 Q52.4 92 52 88 Z" fill="#ffffff" />
      <path d="M50.8 66 H87.2 L86.6 75 H51.4 Z" fill="#ff5c5c" />
      <path d="M80 54 H88 L86 88 Q85.6 92 81 92 H77 Z" fill="#8a93b5" opacity="0.35" />
      <path d="M50 54 H88 L86 88 Q85.6 92 81 92 H57 Q52.4 92 52 88 Z" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="69" cy="54" rx="19" ry="5" fill="#9b5e34" stroke={INK} strokeWidth="1.8" />
      <path d="M71 55.4 L73 50" stroke="#d3d9e2" strokeWidth="2.6" strokeLinecap="round" />
      <g fill="#c98d5f">
        <circle cx="60" cy="53.4" r="1.6" />
        <circle cx="64" cy="55.6" r="1.1" />
        <circle cx="80" cy="54" r="1.4" />
      </g>
      {/* Ånga */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
        <path d="M60 45 q-4 -5 0 -9 q4 -4 0 -9" />
        <path d="M70 42 q-4 -5 0 -9" />
      </g>
    </>
  )
}

/** Loka: klar vattenflaska som står i en källa i skogen. */
export function Loka() {
  return (
    <>
      {/* Granar bakom källan */}
      <g fill="#3f8a4a" stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
        <path d="M15 36 L23 50 H19 L27 63 H22 L30 78 H0 L8 63 H3 L11 50 H7 Z" />
        <path d="M86 42 L93 54 H90 L97 66 H93 L99 79 H73 L79 66 H75 L82 54 H79 Z" />
      </g>
      {/* Vattnet */}
      <ellipse cx="50" cy="84" rx="48" ry="12" fill="#4fb4e6" stroke={INK} strokeWidth="1.8" />
      <Bottle id="loka" x={33} y={1} scale={1.14} shape="pet" drink="#a6defa" dark="#4a9fd0" glass="#eefaff" level={18} cap="#1f7fc4" label={[34, 56]} labelColor="#ffffff">
        <path d="M-2 34 H34 V37.4 H-2 Z M-2 52.6 H34 V56 H-2 Z" fill="#1f7fc4" />
        <Name x={15} y={45.4} size={10} fill="#14578c" width={21}>Loka</Name>
        <g fill="#ffffff" opacity="0.8">
          <circle cx="12" cy="62" r="1.4" />
          <circle cx="19" cy="66" r="1.8" />
          <circle cx="10" cy="70" r="1.2" />
        </g>
      </Bottle>
      {/* Vågorna framför flaskan */}
      <path d="M22 84 Q30 78 38 83 Q46 88 54 83 Q62 78 70 83 Q76 86 80 83 Q82 94 50 95.4 Q20 94 22 84 Z" fill="#7fd0f5" />
      <path d="M22 84 Q30 78 38 83 Q46 88 54 83 Q62 78 70 83 Q76 86 80 83" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 85 H17 M84 87 H90 M34 91.4 H46 M58 90.4 H66" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      <g fill="#7fd0f5" stroke={INK} strokeWidth="1.2">
        <path d="M27 70 q-3.4 5 0 7 q3.4 -2 0 -7 Z" />
        <path d="M74 67 q-3.4 5 0 7 q3.4 -2 0 -7 Z" />
      </g>
    </>
  )
}
