import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { isSwedishWord } from '../testing/dictionaries'
import { ANIMALS_2, HABITATS } from './animals'

const ALL_ANIMALS = [...ANIMALS_2]

describe('djurkort', () => {
  it('varje djur finns bara en gång', () => {
    const names = ALL_ANIMALS.map((a) => a.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it.each(ALL_ANIMALS)('$name är stavat rätt och har en bild', (a) => {
    expect(isSwedishWord(a.name), `${a.name} finns inte i ordlistan`).toBe(true)
    expect(existsSync(new URL(`../../public/animals/${a.image}`, import.meta.url)), `public/animals/${a.image} saknas`).toBe(true)
    expect(HABITATS[a.habitat]).toBeDefined()
    // Namnet ska få plats på framsidan även i albumet (tre kort i bredd på iPhone SE).
    expect(a.name.length).toBeLessThanOrEqual(11)
  })

  it.each(ALL_ANIMALS)('$name har fakta som får plats på baksidan', (a) => {
    const f = a.facts
    for (const text of [f.livesIn, f.eats, f.weight, f.lifespan]) {
      expect(text.trim()).not.toBe('')
      expect(text.length, text).toBeLessThanOrEqual(34)
    }
    expect(f.weight).toMatch(/^upp till [\d ]+ kg$/)
    expect(f.lifespan).toMatch(/år$/)
    if (f.speed) {
      expect(f.speed.kmh).toBeGreaterThan(0)
      expect(f.speed.kmh).toBeLessThanOrEqual(400)
    }
    expect(f.funFact.length).toBeLessThanOrEqual(120)
    expect(f.funFact).toMatch(/[.!]$/)
  })
})
