import type { ReactNode } from 'react'

/** Marvel: Hulken. Se CharacterArt.tsx för reglerna. */

const OUTLINE = '#1f3d1f'

/** Hulken: en jättestor grön knytnäve som slår sönder marken. */
function HulkFist() {
  return (
    <>
      {/* Fartstreck ovanför */}
      <g stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
        <line x1="24" y1="6" x2="24" y2="26" />
        <line x1="18" y1="16" x2="18" y2="34" />
        <line x1="76" y1="6" x2="76" y2="26" />
        <line x1="82" y1="16" x2="82" y2="34" />
      </g>
      {/* Smällen där näven träffar */}
      <path
        d="M50 54 L56 66 L70 60 L64 72 L80 74 L66 80 L76 92 L60 86 L50 98 L42 86 L24 92 L34 80 L20 74 L36 72 L30 60 L44 66 Z"
        fill="#ffd23f"
        stroke="#ff9f1c"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Marken som spricker */}
      <path d="M0 84 L14 82 L22 85 L34 81 L44 84 L56 82 L66 85 L80 81 L90 84 L100 82 L100 100 L0 100 Z" fill="#8d7b68" />
      <g stroke="#4a3d30" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="50,84 40,90 34,100" />
        <polyline points="50,84 60,91 64,100" />
        <polyline points="50,84 30,88 14,96" />
        <polyline points="50,84 70,88 88,96" />
      </g>
      {/* Stenbitar som flyger */}
      <g fill="#a99886" stroke="#4a3d30" strokeWidth="1">
        <path d="M14 68 l5 -3 4 4 -3 4 -5 -1 Z" />
        <path d="M82 62 l4 -2 3 3 -2 4 -4 -1 Z" />
        <path d="M24 56 l3 -2 3 2 -1 3 -4 0 Z" />
        <path d="M74 52 l3 -1 2 3 -2 2 -3 -1 Z" />
      </g>
      {/* Underarmen kommer uppifrån */}
      <path d="M38 0 L62 0 L65 36 L35 36 Z" fill="#4fae4a" stroke={OUTLINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M45 6 Q48 18 44 30" stroke="#3a8a37" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Knytnäven: knogarna nedåt, fingrarna böjda och tummen över */}
      <rect x="29" y="32" width="42" height="40" rx="9" fill="#5cbf56" stroke={OUTLINE} strokeWidth="2.5" />
      <g stroke={OUTLINE} strokeWidth="2" strokeLinecap="round">
        <line x1="39.5" y1="52" x2="39.5" y2="71" />
        <line x1="50" y1="52" x2="50" y2="71" />
        <line x1="60.5" y1="52" x2="60.5" y2="71" />
      </g>
      <g fill="#4fae4a">
        <ellipse cx="34.5" cy="69" rx="4" ry="2" />
        <ellipse cx="45" cy="69" rx="4" ry="2" />
        <ellipse cx="55.5" cy="69" rx="4" ry="2" />
        <ellipse cx="65.5" cy="69" rx="4" ry="2" />
      </g>
      <path
        d="M29 44 Q31 38 40 39 L58 43 Q63 45 61 50 Q59 54 52 53 L33 51 Q29 49 29 44 Z"
        fill="#6ccf65"
        stroke={OUTLINE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Glans */}
      <path d="M33 36 Q40 34 46 35" stroke="#b6f0a8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </>
  )
}

export const ART_HULK: Record<string, () => ReactNode> = { hulken: HulkFist }
