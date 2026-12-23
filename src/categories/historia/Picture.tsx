import { HISTORY_ART } from './art'

/** Bilden till en fråga: en egen teckning om `pic` finns i art/index.ts, annars emojin. */
export function Picture({ pic, small = false }: { pic: string; small?: boolean }) {
  const Art = HISTORY_ART[pic]
  const className = `history-pic ${small ? 'history-pic-small' : ''}`
  return Art ? (
    <svg className={className} viewBox="0 0 100 100" aria-hidden>
      <Art />
    </svg>
  ) : (
    <span className={className} aria-hidden>
      {pic}
    </span>
  )
}
