/**
 * Delar som flera teckningar i album 3 delar: hjul, burk, glas. Allt ritas i viewBox 0 0 100 100.
 * Bilarna står på y = 74 och har nosen åt vänster.
 */

export const INK = '#1d1a2b'

interface WheelProps {
  x: number
  y?: number
  r?: number
  rim?: string
  spokes?: number
  /** Färg på bromsoket – syns mellan ekrarna på snabba bilar. */
  caliper?: string
}

export function Wheel({ x, y = 66, r = 8, rim = '#d9dde4', spokes = 5, caliper }: WheelProps) {
  const inner = r * 0.7
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#17161d" />
      <circle r={inner} fill="#3b3d47" />
      {caliper && <path d={`M${-inner * 0.9} ${-inner * 0.3} A${inner} ${inner} 0 0 1 ${-inner * 0.2} ${-inner * 0.92} L0 ${-inner * 0.4} L${-inner * 0.4} 0 Z`} fill={caliper} />}
      <g stroke={rim} strokeWidth={r * 0.17} strokeLinecap="round">
        {Array.from({ length: spokes }, (_, i) => {
          const a = (i / spokes) * Math.PI * 2 - Math.PI / 2
          return <line key={i} x2={Math.cos(a) * inner * 0.92} y2={Math.sin(a) * inner * 0.92} />
        })}
      </g>
      <circle r={inner} fill="none" stroke={rim} strokeWidth={r * 0.11} />
      <circle r={r * 0.16} fill={rim} />
    </g>
  )
}

/** Bilens skugga på vägen. */
export const CarShadow = () => <ellipse cx="50" cy="74.5" rx="48" ry="2.6" fill="#000000" opacity="0.35" />

/** Fartstreck bakom en snabb bil. */
export const SpeedLines = () => (
  <g stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" opacity="0.55">
    <line x1="70" y1="36" x2="96" y2="36" />
    <line x1="80" y1="41" x2="99" y2="41" />
    <line x1="60" y1="31" x2="78" y2="31" />
  </g>
)

/** En läskburk. `label` skrivs på högkant i vanligt typsnitt – aldrig som märkets logotyp. */
export function Can({ x, y, color, dark, label, ink = '#ffffff', children }: { x: number; y: number; color: string; dark: string; label: string; ink?: string; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M5 0 L35 0 L40 8 L40 66 L35 73 L5 73 L0 66 L0 8 Z" fill={color} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {children}
      <path d="M31 8 L39 8 L39 66 L31 66 Z" fill={dark} opacity="0.55" />
      <path d="M5 10 L9 10 L9 64 L5 64 Z" fill="#ffffff" opacity="0.4" />
      <path d="M5 0 L35 0 L40 8 L0 8 Z" fill="#cfd4dc" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 66 L40 66 L35 73 L5 73 Z" fill="#b4bac5" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="20" cy="0" rx="15" ry="3" fill="#eef1f5" stroke={INK} strokeWidth="1.6" />
      <ellipse cx="17" cy="-0.3" rx="4.5" ry="1.1" fill="#9aa1ad" />
      <text
        transform="translate(20 37) rotate(-90)"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="11"
        fontWeight="700"
        fill={ink}
        fontFamily="Fredoka, ui-rounded, system-ui"
        {...(label.length > 8 ? { textLength: 50, lengthAdjust: 'spacingAndGlyphs' as const } : {})}
      >
        {label}
      </text>
    </g>
  )
}

/** Ett högt glas med is, bubblor och sugrör. */
export function Glass({ x, y, drink, light, straw }: { x: number; y: number; drink: string; light: string; straw: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M21 14 L28 -14 L38 -17" fill="none" stroke={INK} strokeWidth="5.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M21 14 L28 -14 L38 -17" fill="none" stroke={straw} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M0 0 L36 0 L31 50 L5 50 Z" fill="#ffffff" opacity="0.35" />
      <path d="M1 9 L35 9 L31 49 L5 49 Z" fill={drink} />
      <path d="M1 9 L35 9 L34.5 14 L1.6 14 Z" fill={light} />
      <g fill="#ffffff" stroke="#ffffff" strokeWidth="0.8" strokeLinejoin="round" fillOpacity="0.45">
        <rect x="6" y="6" width="10" height="10" rx="2" transform="rotate(-14 11 11)" />
        <rect x="19" y="8" width="10" height="10" rx="2" transform="rotate(18 24 13)" />
        <rect x="11" y="19" width="9" height="9" rx="2" transform="rotate(30 15 23)" />
      </g>
      <g fill="#ffffff" opacity="0.75">
        <circle cx="9" cy="33" r="1.2" />
        <circle cx="25" cy="29" r="1.5" />
        <circle cx="21" cy="40" r="1.1" />
        <circle cx="13" cy="43" r="1.4" />
        <circle cx="28" cy="42" r="1" />
      </g>
      <path d="M0 0 L36 0 L31 50 L5 50 Z" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M5 13 L8 43" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </g>
  )
}
