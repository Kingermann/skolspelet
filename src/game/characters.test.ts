import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CHARACTERS_2, WORLDS } from './characters'
import { STATS_DATE } from './stickers'

const thisYear = Number(STATS_DATE.slice(-4))
const CHARACTER_2_IDS = CHARACTERS_2.map((c) => c.id)

describe('seriefigurer', () => {
  it('varje figur finns bara en gång', () => {
    const names = CHARACTERS_2.map((c) => c.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it('varje värld har figurer', () => {
    for (const w of Object.keys(WORLDS)) expect(CHARACTERS_2.some((c) => c.world === w), w).toBe(true)
  })

  it.each(CHARACTERS_2)('$name har fakta som är rimliga och får plats på baksidan', (c) => {
    const f = c.facts
    expect(c.name.length).toBeLessThanOrEqual(16)
    expect(c.color).toMatch(/^#[0-9a-f]{6}$/)
    expect(c.symbol.trim()).not.toBe('')
    expect(f.from.length).toBeLessThanOrEqual(22)
    expect(f.can.length).toBeLessThanOrEqual(30)
    if (f.friend) expect(f.friend.length).toBeLessThanOrEqual(20)
    if (f.secret) expect(f.secret.length).toBeLessThanOrEqual(20)
    expect(f.firstYear).toBeGreaterThanOrEqual(1900)
    expect(f.firstYear).toBeLessThanOrEqual(thisYear)
    expect(f.funFacts.length).toBeGreaterThanOrEqual(1)
    expect(f.funFacts.length).toBeLessThanOrEqual(2)
    for (const fact of f.funFacts) {
      expect(fact.length, fact).toBeLessThanOrEqual(110)
      expect(fact).toMatch(/[.!]$/)
    }
    if (c.image) expect(existsSync(new URL(`../../public/stickers/${c.image}`, import.meta.url))).toBe(true)
  })
})

describe('tecknade bilder', () => {
  it('varje seriefigur har en egen bild, och varje bild hör till en figur', async () => {
    const { CHARACTER_ART } = await import('../components/art')
    expect(Object.keys(CHARACTER_ART).sort()).toEqual(CHARACTER_2_IDS.sort())
  })
})
