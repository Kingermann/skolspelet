import type { ReactNode } from 'react'
import { ART_HULK } from './art/hulk'

/**
 * Egna tecknade bilder till seriefigurerna. Figurerna själva är upphovsrättsskyddade, så
 * bilderna visar något figuren är känd för (Hulkens knytnäve, Thors hammare …) – aldrig
 * figuren, och aldrig dess logga. Figurer utan bild här visar sin symbol-emoji.
 * Alla bilder ritas i viewBox 0 0 100 100.
 */

const ART: Record<string, () => ReactNode> = {
  ...ART_HULK,
}
/** Finns det en tecknad bild för figuren? */
export const hasCharacterArt = (id: string) => id in ART

export function CharacterArt({ id }: { id: string }) {
  const Art = ART[id]
  return (
    <svg className="character-art" viewBox="0 0 100 100" aria-hidden>
      <Art />
    </svg>
  )
}
