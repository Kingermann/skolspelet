import type { Level } from '../../game/levels'

/** En quizfråga. Skriv kort – texten ska få plats på en telefon och gå att läsa upp. */
export interface QuizQuestion {
  level: Level
  /** Emoji, eller id på en egen bild i art/index.ts. */
  pic: string
  /** Högst 90 tecken. */
  q: string
  /** Rätt svar. Högst 42 tecken, som de felaktiga. */
  answer: string
  /** Tre svar som säkert är fel – aldrig sådant som också kan stämma. */
  wrong: [string, string, string]
  /** "Visste du?" – förklarar svaret. Högst 140 tecken. */
  fact: string
}

/** En händelse eller sak till Tidslinjen. */
export interface TimelineEvent {
  /** Lätt = de mest kända. På Medel och Svår kommer även de från nivåerna under med. */
  level: Level
  pic: string
  /** Högst 42 tecken. Skriv inte ut årtalet – det visas först när man har svarat. */
  text: string
  /** Året som avgör ordningen (före vår tideräkning = minus). */
  year: number
  /** Så skrivs tiden ut, om det inte bara är årtalet, t.ex. "omkring 1000". */
  when?: string
}

export interface GradeContent {
  /** Visas under årskursen, t.ex. "Vikingar och medeltid". */
  title: string
  quiz: QuizQuestion[]
  timeline: TimelineEvent[]
  /** Minsta antal år mellan två saker i samma uppgift, så att ordningen aldrig är oklar. */
  minGap: Record<Level, number>
}
