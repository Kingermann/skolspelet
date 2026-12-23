import { describe, expect, it } from 'vitest'
import { LEVELS } from '../../game/levels'
import { isSwedishWord } from '../../testing/dictionaries'
import { HISTORY_ART } from './art'
import { contentFor, HISTORY_GRADES } from './content'
import { CHECKED_WORDS } from './checkedWords'
import { makeQuizRound, makeTimelineRound, quizPractice, rightSlots, TIMELINE_SIZE, timelinePool, timelinePractice } from './round'

const grades = HISTORY_GRADES.map((g) => ({ g, ...contentFor(g) }))
const questions = grades.flatMap(({ g, quiz }) => quiz.map((q) => ({ g, ...q })))
const events = grades.flatMap(({ g, timeline }) => timeline.map((e) => ({ g, ...e })))
/** Åk 1–2 har extra korta texter, för den som just lärt sig läsa. */
const limits = (g: number) => (g <= 2 ? { q: 60, option: 26, fact: 90 } : { q: 90, option: 42, fact: 140 })
const isPicture = (pic: string) => pic in HISTORY_ART || /^\p{Extended_Pictographic}/u.test(pic)

describe('quizfrågor', () => {
  it.each(grades)('åk $g har minst 40 frågor och minst 12 per nivå', ({ quiz }) => {
    expect(quiz.length).toBeGreaterThanOrEqual(40)
    for (const l of LEVELS) expect(quiz.filter((q) => q.level === l).length, l).toBeGreaterThanOrEqual(12)
  })

  it('varje fråga finns bara en gång', () => {
    const texts = questions.map((q) => q.q)
    expect(new Set(texts).size).toBe(texts.length)
  })

  it.each(questions)('åk $g: $q', (q) => {
    expect(q.q.length).toBeLessThanOrEqual(limits(q.g).q)
    expect(q.q).toMatch(/\?$/)
    const options = [q.answer, ...q.wrong]
    expect(new Set(options.map((o) => o.toLocaleLowerCase('sv'))).size, 'fyra olika svar').toBe(4)
    for (const o of options) expect(o.length, o).toBeLessThanOrEqual(limits(q.g).option)
    expect(q.fact.length, q.fact).toBeLessThanOrEqual(limits(q.g).fact)
    expect(q.fact).toMatch(/[.!]$/)
    expect(isPicture(q.pic), q.pic).toBe(true)
    // Svaret får inte stå i frågan.
    expect(q.q.toLocaleLowerCase('sv')).not.toContain(q.answer.toLocaleLowerCase('sv'))
  })

  it.each(grades)('åk $g: rätt svar är inte nästan alltid det längsta (då går det att gissa)', ({ quiz }) => {
    const longest = quiz.filter((q) => q.wrong.every((w) => w.length < q.answer.length)).length
    expect(longest / quiz.length).toBeLessThan(0.5)
  })
})

describe('tidslinjen', () => {
  it.each(events)('åk $g: $text', (e) => {
    expect(e.text.length).toBeLessThanOrEqual(42)
    expect(isPicture(e.pic), e.pic).toBe(true)
    if (e.year < 1000) expect(e.when, 'gamla tider skrivs ut med when').toBeTruthy()
    expect(e.text, 'årtalet får inte avslöjas').not.toMatch(/\d{3}/)
  })

  it.each(grades)('åk $g har minst 15 saker, alla olika', ({ timeline }) => {
    expect(timeline.length).toBeGreaterThanOrEqual(15)
    expect(new Set(timeline.map((e) => e.text)).size).toBe(timeline.length)
  })

  it.each(grades)('åk $g: alla uppgifter har en tydlig ordning och är aldrig färdiga från början', ({ g, minGap }) => {
    for (const level of LEVELS) {
      for (let i = 0; i < 30; i++) {
        const round = makeTimelineRound(g, level, 20)
        expect(round, level).toHaveLength(20)
        for (const { events: right, shuffled } of round) {
          expect(right).toHaveLength(TIMELINE_SIZE[level])
          for (let k = 1; k < right.length; k++) expect(right[k].year - right[k - 1].year).toBeGreaterThanOrEqual(minGap[level])
          expect(shuffled).not.toEqual(right)
          expect(right.every((e) => timelinePool(g, level).includes(e))).toBe(true)
        }
      }
    }
  })

  it.each(grades)('åk $g: en vanlig runda har olika uppgifter', ({ g }) => {
    for (const level of LEVELS) {
      const keys = makeTimelineRound(g, level, 10).map((i) => i.events.map((e) => e.text).join())
      expect(new Set(keys).size, level).toBe(10)
    }
  })
})

describe('rundan', () => {
  it.each(grades)('åk $g: har rätt längd, inga dubbletter och bara nivåns egna frågor när de räcker', ({ g }) => {
    for (const level of LEVELS) {
      for (const length of [3, 10, 20]) {
        const round = makeQuizRound(g, level, length)
        expect(round).toHaveLength(length)
        expect(new Set(round.map((i) => i.question.q)).size).toBe(length)
        if (length <= 10) expect(round.every((i) => i.question.level === level)).toBe(true)
        for (const { question, options } of round) expect(options.filter((o) => o === question.answer)).toHaveLength(1)
      }
    }
  })
})

describe('svar och "Öva mer på"', () => {
  it('rightSlots pekar ut precis de platser som är rätt', () => {
    const { events: right } = makeTimelineRound(4, 'latt', 1)[0]
    expect(rightSlots(right, right)).toEqual([true, true, true])
    expect(rightSlots([right[1], right[0], right[2]], right)).toEqual([false, false, true])
    expect(rightSlots([null, null, right[2]], right)).toEqual([false, false, true])
  })

  it('visar högst tre rader, och bara det som inte blev rätt direkt', () => {
    const quiz = makeQuizRound(4, 'latt', 5)
    expect(quizPractice(quiz, ['first', 'later', 'first', 'missed', 'first'])).toEqual(
      [quiz[1], quiz[3]].map(({ question }) => `${question.q} ${question.answer}`),
    )
    expect(quizPractice(quiz, quiz.map(() => 'missed'))).toHaveLength(3)

    const timeline = makeTimelineRound(4, 'medel', 3)
    expect(timelinePractice(timeline, ['first', 'first', 'first'])).toEqual([])
    expect(timelinePractice(timeline, ['first', 'missed', 'missed'])).toHaveLength(3)
  })
})

describe('stavning', () => {
  it.each(grades)('åk $g: alla ord finns i ordlistan eller i listan över kontrollerade ord', ({ g, title, quiz, timeline }) => {
    const texts = [title, ...quiz.flatMap((q) => [q.q, q.answer, ...q.wrong, q.fact]), ...timeline.flatMap((e) => [e.text, e.when ?? ''])]
    const words = new Set(texts.flatMap((t) => t.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) ?? []))
    const ok = (w: string) => isSwedishWord(w) || isSwedishWord(w.toLocaleLowerCase('sv')) || CHECKED_WORDS.has(w)
    const unknown = [...words].filter((w) => !ok(w)).sort((a, b) => a.localeCompare(b, 'sv'))
    expect(unknown, `Kolla stavningen och lägg till i content/grade${g}.words.ts: ${unknown.join(' ')}`).toEqual([])
  })
})
