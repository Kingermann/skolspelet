import type { Grade } from '../../game/grades'
import type { Level } from '../../game/levels'
import { shuffle } from '../../game/random'
import type { Mark } from '../../game/useRoundFlow'
import { contentFor } from './content'
import type { QuizQuestion, TimelineEvent } from './types'

export interface QuizItem {
  question: QuizQuestion
  /** Fyra svar i slumpad ordning. */
  options: string[]
}

/** Räcker inte nivåns frågor till en lång runda fylls den på från nivån närmast. */
const FILL_ORDER: Record<Level, Level[]> = {
  latt: ['latt', 'medel', 'svar'],
  medel: ['medel', 'latt', 'svar'],
  svar: ['svar', 'medel', 'latt'],
}

export function makeQuizRound(grade: Grade, level: Level, length: number): QuizItem[] {
  const { quiz } = contentFor(grade)
  const picked = FILL_ORDER[level].flatMap((l) => shuffle(quiz.filter((q) => q.level === l))).slice(0, length)
  // Blandas en gång till, så att de påfyllda frågorna inte alltid kommer sist.
  return shuffle(picked).map((question) => ({ question, options: shuffle([question.answer, ...question.wrong]) }))
}

/** Hur många saker man ska ordna på tidslinjen. */
export const TIMELINE_SIZE: Record<Level, number> = { latt: 3, medel: 4, svar: 5 }

export interface TimelineItem {
  /** Rätt ordning, äldst först. */
  events: TimelineEvent[]
  /** Samma saker i blandad ordning – aldrig redan rätt ordnade. */
  shuffled: TimelineEvent[]
}

/** Sakerna som får komma på en nivå: nivåns egna och de lättare. */
export function timelinePool(grade: Grade, level: Level): TimelineEvent[] {
  const allowed: Record<Level, Level[]> = { latt: ['latt'], medel: ['latt', 'medel'], svar: ['latt', 'medel', 'svar'] }
  return contentFor(grade).timeline.filter((e) => allowed[level].includes(e.level))
}

/** Slumpar saker som ligger minst `minGap` år ifrån varandra. */
function pickEvents(pool: TimelineEvent[], size: number, minGap: number): TimelineEvent[] | null {
  const picked: TimelineEvent[] = []
  for (const e of shuffle(pool)) {
    if (picked.every((p) => Math.abs(p.year - e.year) >= minGap)) picked.push(e)
    if (picked.length === size) return picked.sort((a, b) => a.year - b.year)
  }
  return null
}

export function makeTimelineRound(grade: Grade, level: Level, length: number): TimelineItem[] {
  const pool = timelinePool(grade, level)
  const minGap = contentFor(grade).minGap[level]
  const items: TimelineItem[] = []
  const used = new Set<string>()
  // Helst olika uppgifter hela rundan. Efter många försök får samma komma igen.
  for (let tries = 0; items.length < length && tries < 5000; tries++) {
    const events = pickEvents(pool, TIMELINE_SIZE[level], minGap)
    if (!events) continue
    const key = events.map((e) => e.text).join('|')
    if (used.has(key) && tries < 1000) continue
    used.add(key)
    let shuffled = shuffle(events)
    while (shuffled.every((e, i) => e === events[i])) shuffled = shuffle(events)
    items.push({ events, shuffled })
  }
  return items
}

export const whenText = (e: TimelineEvent) => e.when ?? String(e.year)

/** En plats på tidslinjen: tom eller med en sak. */
export type Slot = TimelineEvent | null

/** Vilka platser som har rätt sak. */
export const rightSlots = (slots: Slot[], events: TimelineEvent[]): boolean[] => events.map((e, i) => slots[i] === e)

/** Högst så här många rader under "Öva mer på" på resultatskärmen. */
const PRACTICE_MAX = 3

/** Frågorna som inte blev rätt på första försöket, med svar. */
export function quizPractice(items: QuizItem[], marks: Mark[]): string[] {
  return items
    .filter((_, i) => marks[i] !== 'first')
    .slice(0, PRACTICE_MAX)
    .map(({ question }) => `${question.q} ${question.answer}`)
}

/** Saker från tidslinjerna som inte blev rätt på första försöket, äldst först. */
export function timelinePractice(items: TimelineItem[], marks: Mark[]): string[] {
  const missed = items.filter((_, i) => marks[i] !== 'first').flatMap((item) => item.events)
  return [...new Set(missed)]
    .slice(0, PRACTICE_MAX)
    .sort((a, b) => a.year - b.year)
    .map((e) => `${e.text}: ${whenText(e)}`)
}
