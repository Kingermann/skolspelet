import { describe, expect, it } from 'vitest'
import { THING_ART } from '../components/art/things'
import { STATS_DATE } from './stickers'
import { THING_GROUPS, THINGS_3, type FactLabel, type ThingGroup } from './things'

/** Fakta som alla kort av en sort måste ha. */
const REQUIRED: Record<ThingGroup, FactLabel[]> = {
  supercar: ['Kommer från', 'Första året', 'Toppfart', 'Hästkrafter', '0–100 km/h'],
  car: ['Kommer från', 'Första året', 'Toppfart', 'Hästkrafter'],
  drink: ['Kommer från', 'Första året', 'Smakar'],
  sweet: ['Kommer från', 'Första året', 'Smakar'],
  dino: ['Levde för', 'Längd', 'Åt', 'Namnet betyder'],
  machine: ['Första året', 'Används till'],
}

describe('sakkort (album 3)', () => {
  it('är 72 stycken', () => {
    expect(THINGS_3).toHaveLength(72)
  })

  it('varje sort har kort, och varje kort finns bara en gång', () => {
    for (const g of Object.keys(THING_GROUPS)) expect(THINGS_3.some((t) => t.group === g), g).toBe(true)
    const names = THINGS_3.map((t) => `${t.brand} ${t.name}`)
    expect(new Set(names).size).toBe(names.length)
  })

  it('varje kort har en teckning, och varje teckning hör till ett kort', () => {
    expect(Object.keys(THING_ART).sort()).toEqual(THINGS_3.map((t) => t.id).sort())
  })

  it.each(THINGS_3)('$name har fakta som är rimliga och får plats', (t) => {
    expect(t.name.replaceAll('\u00AD', '').length).toBeLessThanOrEqual(18)
    // Längre ord än så är bredare än ett litet kort på iPhone SE och måste gå att dela.
    for (const part of t.name.split(/[ \u00AD]/)) expect(part.length, part).toBeLessThanOrEqual(13)
    expect(t.color).toMatch(/^#[0-9a-f]{6}$/)
    // Loka har brunnens årtal i stället för drickans.
    const required = REQUIRED[t.group].filter((l) => !(l === 'Första året' && t.facts['Brunnen från']))
    for (const label of required) expect(t.facts, label).toHaveProperty([label])
    for (const value of Object.values(t.facts)) expect(value.length, value).toBeLessThanOrEqual(24)
    const year = t.facts['Första året']
    if (year) {
      expect(year).toMatch(/^\d{4}$/)
      expect(Number(year)).toBeLessThanOrEqual(Number(STATS_DATE.slice(-4)))
    }
    expect(t.funFacts.length).toBeGreaterThanOrEqual(1)
    expect(t.funFacts.length).toBeLessThanOrEqual(2)
    for (const fact of t.funFacts) {
      expect(fact.length, fact).toBeLessThanOrEqual(110)
      expect(fact).toMatch(/[.!]$/)
    }
  })
})
