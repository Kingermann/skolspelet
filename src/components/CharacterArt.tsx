import { CHARACTER_ART } from './art'

/**
 * Egna tecknade bilder till seriefigurerna. Figurerna själva är upphovsrättsskyddade, så
 * bilderna visar något figuren är känd för (Hulkens knytnäve, Thors hammare …) – aldrig
 * figuren, och aldrig dess logga. Figurer utan bild här visar sin symbol-emoji.
 * Alla bilder ritas i viewBox 0 0 100 100.
 */

export function CharacterArt({ id }: { id: string }) {
  const Art = CHARACTER_ART[id]
  return (
    <svg className="character-art" viewBox="0 0 100 100" aria-hidden>
      <Art />
    </svg>
  )
}
