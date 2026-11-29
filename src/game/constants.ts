/** Antal frågor per runda om man inte ändrat i inställningarna. */
export const DEFAULT_ROUND_LENGTH = 10

/** Valen i inställningarna för antal frågor per runda. */
export const ROUND_LENGTH_OPTIONS = [3, 5, 10, 15, 20]

/** Antal stjärnor för en runda. */
export type Stars = 1 | 2 | 3

/** Stjärnor räknas på andel rätt vid första försöket: 90 % ⇒ 3, 60 % ⇒ 2, annars 1. */
export function starsFor(firstTryCorrect: number, total: number): Stars {
  const share = total > 0 ? firstTryCorrect / total : 0
  if (share >= 0.9) return 3
  if (share >= 0.6) return 2
  return 1
}

/**
 * Andel rätt på första försöket som krävs för att vinna ett kort (klistermärke, bonuskort,
 * startpaket). 0.7 = 7 av 10. Avrundas uppåt: 3 frågor ⇒ 3, 5 ⇒ 4, 15 ⇒ 11, 20 ⇒ 14.
 */
export const CARD_SHARE = 0.7

/** Hur många rätt på första försöket som krävs för ett nytt kort i en runda med `total` frågor. */
export function cardTarget(total: number): number {
  // Lite marginal så att t.ex. 0.7 × 10 = 7.000000000000001 inte avrundas upp till 8.
  return Math.ceil(total * CARD_SHARE - 1e-9)
}

/** Vann rundan ett kort? */
export const earnsCard = (firstTryCorrect: number, total: number) => total > 0 && firstTryCorrect >= cardTarget(total)
