/**
 * Hemliga bonuskort: barn som familjen känner, i karate-, jujutsu- och gymnastikdräkt.
 * De ligger utanför albumen – de räknas inte när man ser om ett album är fullt och påverkar
 * varken pokaler eller upplåsning. Fliken "🎁 Bonus" i albumet syns först när man har fått ett.
 *
 * Integritet: spelet och koden är publika. Skriv bara förnamn + initial och fakta om sporten –
 * inget som pekar ut barnet (klubb, födelseår, ort).
 */

export type Outfit = 'karate' | 'jujutsu' | 'gymnastik'

export const OUTFITS: Record<Outfit, { icon: string; sport: string }> = {
  karate: { icon: '🥋', sport: 'Kyokushin-karate' },
  jujutsu: { icon: '🥋', sport: 'Jujutsu' },
  gymnastik: { icon: '🤸', sport: 'Gymnastik' },
}

/** Bältet på karate- och jujutsudräkten. */
export interface Belt {
  color: string
  /** Färgad rand längs mitten av bältet (barngraderna i kyokushin). */
  middle?: string
  /** Tejp lindad runt ena änden (en grad-markering). */
  tape?: string
}

export interface BonusSticker {
  kind: 'bonus'
  id: string
  /** Förnamn + initial. */
  name: string
  outfit: Outfit
  belt?: Belt
  /** Gymnastikdräktens färg och glitter. */
  leotard?: { color: string; glitter: string }
  facts: {
    /** Grad, t.ex. "9 mon" – bara om familjen vet den. */
    grade?: string
    /** En rolig sak om sporten (inte om barnet). Högst 120 tecken. */
    funFact: string
  }
}

/** Kyokushin, 9 mon: vitt bälte med orange rand i mitten och en vit tejp runt ena änden. */
const KYOKUSHIN_9_MON: Belt = { color: '#ffffff', middle: '#ff8a1c', tape: '#ffffff' }
const WHITE_BELT: Belt = { color: '#ffffff' }

export const BONUS: BonusSticker[] = (
  [
    {
      id: 'mila-karate', name: 'Mila B', outfit: 'karate', belt: KYOKUSHIN_9_MON,
      facts: { grade: '9 mon', funFact: 'Kyokushin betyder ungefär "den yttersta sanningen" på japanska.' },
    },
    {
      id: 'isolde', name: 'Isolde S', outfit: 'karate', belt: KYOKUSHIN_9_MON,
      facts: { grade: '9 mon', funFact: 'Kyokushin skapades i Japan av karatemästaren Masutatsu Oyama.' },
    },
    {
      id: 'dylan-jujutsu', name: 'Dylan B', outfit: 'jujutsu', belt: WHITE_BELT,
      facts: { funFact: 'Jujutsu betyder ungefär "mjuk teknik" – man använder motståndarens egen kraft!' },
    },
    {
      id: 'darius', name: 'Darius S', outfit: 'jujutsu', belt: WHITE_BELT,
      facts: { funFact: 'Jujutsu kommer från Japan, där samurajer tränade det för länge sedan.' },
    },
    {
      id: 'tachmina', name: 'Tachmina S', outfit: 'gymnastik', leotard: { color: '#1b2a6b', glitter: '#dfe4ee' },
      facts: { funFact: 'Gymnastikdräkten heter leotard på engelska, efter den franske akrobaten Jules Léotard.' },
    },
  ] satisfies Omit<BonusSticker, 'kind'>[]
).map((b) => ({ ...b, kind: 'bonus' as const }))

/** Chansen att en runda ger ett bonuskort (så länge det finns något kvar). 1/6 = ungefär var sjätte runda. */
export const BONUS_CHANCE = 1 / 6
