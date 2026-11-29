import { describe, expect, it } from 'vitest'
import {
  ALBUMS,
  ALL_STICKERS,
  albumProgress,
  albumStickers,
  currentAlbum,
  pickSticker,
  roundRewards,
  starterPack,
  STARTER_PACK_SIZE,
  freshlyUnlocked,
  type Sticker,
  ALL_PLAYERS,
  shirtLabel,
  STATS_DATE,
  type Album,
  type EmojiSticker,
  ownedBonus,
} from './stickers'
import { BONUS, BONUS_CHANCE, type BonusSticker } from './bonus'

describe('klistermärken', () => {
  it('alla har olika id', () => {
    const ids = ALL_STICKERS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('album', () => {
  it('numreras 1, 2, 3 … i ordning', () => {
    expect(ALBUMS.map((a) => a.number)).toEqual(ALBUMS.map((_, i) => i + 1))
  })

  it.each(ALBUMS)('album $number har bara sektioner med innehåll och olika rubriker', (a) => {
    expect(a.sections.every((s) => s.stickers.length > 0)).toBe(true)
    expect(new Set(a.sections.map((s) => s.title)).size).toBe(a.sections.length)
  })
})

describe('upplåsning och utdelning', () => {
  const emoji = (id: string): EmojiSticker => ({ kind: 'emoji', id, emoji: id })
  // Två små påhittade album, så att testerna inte beror på vad som finns i spelet just nu.
  const albums: Album[] = [
    { number: 1, sections: [{ title: 'a', stickers: [emoji('a1'), emoji('a2')] }, { title: 'b', stickers: [emoji('b1')] }] },
    { number: 2, sections: [{ title: 'c', stickers: [emoji('c1'), emoji('c2')] }] },
  ]
  const unlocked = (collected: string[]) => albumProgress(collected, albums).map((p) => p.unlocked)

  it('album 2 är låst tills album 1 är fullt', () => {
    expect(unlocked([])).toEqual([true, false])
    expect(unlocked(['a1', 'a2'])).toEqual([true, false])
    expect(unlocked(['a1', 'a2', 'b1'])).toEqual([true, true])
  })

  it('ett upplåst album förblir upplåst även om album 1 får en ny lucka', () => {
    // T.ex. om någon lägger till en spelare i album 1 efteråt – c1 finns redan i album 2.
    expect(unlocked(['a1', 'b1', 'c1'])).toEqual([true, true])
  })

  it('räknar varje klistermärke en gång och struntar i borttagna', () => {
    const [first] = albumProgress(['a1', 'a1', 'borttagen'], albums)
    expect(first).toMatchObject({ owned: 1, total: 3, complete: false })
  })

  it('albumet man håller på med är det senaste upplåsta', () => {
    expect(currentAlbum(albumProgress(['a1'], albums)).album.number).toBe(1)
    expect(currentAlbum(albumProgress(['a1', 'a2', 'b1'], albums)).album.number).toBe(2)
  })

  it('delar bara ut nya klistermärken ur upplåsta album', () => {
    for (let i = 0; i < 200; i++) {
      expect(pickSticker(['a1'], albums, [])?.id).toMatch(/^(a2|b1)$/)
      expect(pickSticker(['a1', 'a2', 'b1', 'c1'], albums, [])?.id).toBe('c2')
    }
  })

  it('varje sektion med något kvar är lika trolig', () => {
    // Sektion a har två kvar och b ett – ändå ska b komma ungefär hälften av gångerna.
    let b = 0
    const rounds = 4000
    for (let i = 0; i < rounds; i++) if (pickSticker([], albums, [])?.id === 'b1') b++
    expect(b / rounds).toBeGreaterThan(0.45)
    expect(b / rounds).toBeLessThan(0.55)
  })

  it('ger inget alls när allt är samlat', () => {
    expect(pickSticker(['a1', 'a2', 'b1', 'c1', 'c2'], albums, [])).toBeNull()
    expect(pickSticker(ALL_STICKERS.map((s) => s.id))).toBeNull()
  })

  it('i spelet: varje emoji finns bara i ett album', () => {
    const emojis = ALL_STICKERS.filter((s) => s.kind === 'emoji').map((s) => s.id)
    expect(new Set(emojis).size).toBe(emojis.length)
  })

  it('i spelet: alla album tillsammans är alla klistermärken', () => {
    expect([...ALBUMS.flatMap(albumStickers), ...BONUS]).toEqual(ALL_STICKERS)
  })
})

describe('upplåsningsfest och startpaket', () => {
  const emoji = (id: string): Sticker => ({ kind: 'emoji', id, emoji: id })
  const card = (id: string): Sticker =>
    ({ kind: 'animal', id, name: id, image: '', habitat: 'hav', facts: {} }) as unknown as Sticker
  const albums: Album[] = [
    { number: 1, sections: [{ title: 'a', stickers: [emoji('a1'), emoji('a2')] }] },
    {
      number: 2,
      sections: [
        { title: 'kort1', stickers: [card('k1'), card('k2')] },
        { title: 'kort2', stickers: [card('m1')] },
        { title: 'emojis', stickers: [emoji('e1'), emoji('e2')] },
      ],
    },
  ]
  const ids = (list: Sticker[]) => list.map((s) => s.id)

  it('vanlig runda: bara ett klistermärke', () => {
    expect(roundRewards([], albums, [])).toMatchObject({ unlock: null })
    expect(roundRewards([], albums, []).sticker).not.toBeNull()
  })

  it('sista klistermärket i album 1 ger fest och startpaket ur album 2', () => {
    for (let i = 0; i < 100; i++) {
      const r = roundRewards(['a1'], albums, [])
      expect(r.sticker?.id).toBe('a2')
      expect(r.unlock).toMatchObject({ completed: 1, next: 2 })
      const pack = ids(r.unlock?.pack ?? [])
      expect(pack).toHaveLength(STARTER_PACK_SIZE)
      expect(new Set(pack).size).toBe(pack.length)
      // Ett kort ur varje kortsektion, och bara kort så länge det finns.
      expect(pack).toContain('m1')
      expect(pack.filter((id) => id.startsWith('k'))).toHaveLength(2)
    }
  })

  it('den som redan hade ett fullt album får festen direkt, utan vanligt klistermärke', () => {
    expect(freshlyUnlocked(['a1', 'a2'], albums)?.album.number).toBe(2)
    const r = roundRewards(['a1', 'a2'], albums, [])
    expect(r.sticker).toBeNull()
    expect(r.unlock?.next).toBe(2)
  })

  it('festen kommer bara en gång', () => {
    const r = roundRewards(['a1'], albums, [])
    const after = ['a1', 'a2', ...ids(r.unlock?.pack ?? [])]
    expect(freshlyUnlocked(after, albums)).toBeUndefined()
    expect(roundRewards(after, albums, []).unlock).toBeNull()
  })

  it('startpaketet tar emojis när korten inte räcker och aldrig något man redan har', () => {
    const pack = ids(starterPack(['k1', 'k2'], albums[1], 3))
    expect(pack).toContain('m1')
    expect(pack.filter((id) => id.startsWith('e'))).toHaveLength(2)
    expect(starterPack(['k1', 'k2', 'm1', 'e1', 'e2'], albums[1])).toEqual([])
  })

  it('i spelet: album 1 fullt ger ett startpaket med tre kort ur album 2', () => {
    const album1 = ALBUMS[0].sections.flatMap((s) => s.stickers.map((st) => st.id))
    const r = roundRewards(album1)
    expect(r.unlock?.next).toBe(2)
    expect(r.unlock?.pack.every((s) => s.kind !== 'emoji')).toBe(true)
    expect(r.unlock?.pack).toHaveLength(3)
  })
})

describe('hemliga bonuskort', () => {
  const emoji = (id: string): Sticker => ({ kind: 'emoji', id, emoji: id })
  const bonusCard = (id: string): BonusSticker => ({ kind: 'bonus', id, name: id, outfit: 'karate', facts: { funFact: 'x.' } })
  const albums: Album[] = [
    { number: 1, sections: [{ title: 'a', stickers: [emoji('a1'), emoji('a2')] }] },
    { number: 2, sections: [{ title: 'c', stickers: [emoji('c1')] }] },
  ]
  const bonus = [bonusCard('x1'), bonusCard('x2')]

  it('kommer ungefär så ofta som BONUS_CHANCE säger', () => {
    let hits = 0
    const rounds = 6000
    for (let i = 0; i < rounds; i++) if (pickSticker([], albums, bonus)?.kind === 'bonus') hits++
    expect(hits / rounds).toBeGreaterThan(BONUS_CHANCE - 0.03)
    expect(hits / rounds).toBeLessThan(BONUS_CHANCE + 0.03)
  })

  it('räknas inte in i albumen: pokal och upplåsning bryr sig inte om bonus', () => {
    const p = albumProgress(['a1', 'a2', 'x1'], albums)
    expect(p.map((x) => [x.owned, x.total, x.complete, x.unlocked])).toEqual([
      [2, 2, true, true],
      [0, 1, false, true],
    ])
  })

  it('när albumen är fulla kommer resten av bonuskorten, sedan inget', () => {
    expect(pickSticker(['a1', 'a2', 'c1', 'x1'], albums, bonus)?.id).toBe('x2')
    expect(pickSticker(['a1', 'a2', 'c1', 'x1', 'x2'], albums, bonus)).toBeNull()
  })

  it('ger aldrig ett bonuskort man redan har', () => {
    for (let i = 0; i < 300; i++) expect(pickSticker(['x1'], albums, bonus)?.id).not.toBe('x1')
  })

  it('första bonuskortet märks, så att resultatskärmen kan visa överraskningen', () => {
    for (let i = 0; i < 300; i++) {
      const first = roundRewards(['a1', 'a2', 'c1'], albums, bonus)
      expect(first.firstBonus).toBe(true)
      const second = roundRewards(['a1', 'a2', 'c1', 'x1'], albums, bonus)
      expect(second.firstBonus).toBe(false)
    }
    expect(ownedBonus(['x1', 'x1', 'a1'], bonus)).toBe(1)
  })
})

describe('bonuskort i spelet', () => {
  it.each(BONUS)('$name har bara förnamn och initial, och fakta om sporten som får plats', (b) => {
    expect(b.name).toMatch(/^\p{Lu}\p{Ll}+ \p{Lu}$/u)
    expect(b.facts.funFact.length).toBeLessThanOrEqual(120)
    expect(b.facts.funFact).toMatch(/[.!]$/)
    if (b.outfit === 'gymnastik') expect(b.leotard).toBeDefined()
    else expect(b.belt).toBeDefined()
  })
})

describe('fotbollskort: framsidan', () => {
  it.each(ALL_PLAYERS)('$name har land och text på tröjan som får plats', (p) => {
    expect(p.country.trim()).not.toBe('')
    // Längre text än så blir för hoptryckt mellan ärmarna.
    expect(shirtLabel(p).length).toBeLessThanOrEqual(10)
    expect(shirtLabel(p)).toBe(shirtLabel(p).toLocaleUpperCase('sv'))
  })
})

describe('fotbollskort: baksidan', () => {
  const thisYear = Number(STATS_DATE.slice(-4))

  it('stämpeln har ett år', () => {
    expect(thisYear).toBeGreaterThan(2025)
  })

  it.each(ALL_PLAYERS)('$name har fakta som är rimliga och får plats', (p) => {
    const f = p.facts
    expect(f, 'alla kort ska gå att vända till en baksida med fakta').toBeDefined()
    if (!f) return
    expect(f.club.trim()).not.toBe('')
    expect(f.club.length).toBeLessThanOrEqual(22)
    if (f.born !== undefined) {
      // Legender som Pelé är födda på 1940-talet.
      expect(f.born).toBeGreaterThan(1930)
      expect(f.born).toBeLessThanOrEqual(thisYear - 5)
    }
    if (f.retired !== undefined) expect(f.retired).toBeLessThanOrEqual(thisYear)
    if (f.birthplace !== undefined) expect(f.birthplace.length).toBeLessThanOrEqual(16)
    if (f.caps !== undefined) expect(f.caps).toBeGreaterThanOrEqual(0)
    // Haaland har fler mål än matcher – så det går inte att jämföra med landskamperna.
    if (f.goals !== undefined) {
      expect(f.caps, 'mål utan landskamper går inte').toBeDefined()
      expect(f.goals).toBeGreaterThanOrEqual(0)
    }
    if (f.funFact !== undefined) {
      expect(f.funFact.length).toBeLessThanOrEqual(120)
      expect(f.funFact).toMatch(/[.!]$/)
    }
  })
})
