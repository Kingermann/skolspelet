import { useEffect, useRef } from 'react'

/** Tangentbord på datorn. Gemensamt för alla rundor, så att samma tangenter gör samma sak överallt. */

/** Lyssnar på tangenter så länge komponenten visas. Funktionen får alltid se det senaste läget. */
export function useKeyDown(onKey: (e: KeyboardEvent) => void) {
  const latest = useRef(onKey)
  useEffect(() => {
    latest.current = onKey
  })
  useEffect(() => {
    const listener = (e: KeyboardEvent) => latest.current(e)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])
}

/** Enter eller mellanslag = "Nästa". Svarar true om tangenten användes till det. */
export function nextKey(e: KeyboardEvent, canAdvance: boolean, advance: () => void): boolean {
  if (!canAdvance || (e.key !== 'Enter' && e.key !== ' ')) return false
  e.preventDefault()
  advance()
  return true
}

/** Siffrorna 1, 2, 3 … väljer motsvarande svarsalternativ. */
export function choiceKey<T>(e: KeyboardEvent, options: T[], choose: (option: T) => void) {
  const n = Number(e.key)
  if (n >= 1 && n <= options.length) choose(options[n - 1])
}
