import { useEffect, useRef, useState } from 'react'
import { tap } from './tap'
import { sounds } from '../game/sound'
import { HABITATS, type AnimalSticker } from '../game/animals'
import { OUTFITS, type BonusSticker } from '../game/bonus'
import { WORLDS, type CharacterSticker } from '../game/characters'
import { hasCharacterArt } from './art'
import { CharacterArt } from './CharacterArt'
import { OutfitView } from './Outfits'
import { THING_GROUPS, type ThingSticker } from '../game/things'
import { THING_ART } from './art/things'
import { shirtLabel, STATS_DATE, type CardSticker, type PlayerSticker, type Sticker } from '../game/stickers'

/** En enkel fotbollströja sedd bakifrån: text över axlarna och nummer, som på en riktig rygg. */
function Shirt({ color, numberColor, number, label }: { color: string; numberColor: string; number: number | string; label?: string }) {
  return (
    <svg className="shirt" viewBox="0 0 100 100" aria-hidden>
      <path
        d="M34 8 Q50 18 66 8 L88 22 L80 42 L70 37 L70 94 L30 94 L30 37 L20 42 L12 22 Z"
        fill={color}
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {label && (
        <text
          x="50"
          y="37"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={numberColor}
          fontFamily="Fredoka, ui-rounded, system-ui"
          // Långa namn (ARGENTINA, BRASILIEN) trycks ihop så att de får plats mellan ärmarna.
          {...(label.length > 7 ? { textLength: 54, lengthAdjust: 'spacingAndGlyphs' } : {})}
        >
          {label}
        </text>
      )}
      <text x="50" y="80" textAnchor="middle" fontSize="36" fontWeight="700" fill={numberColor} fontFamily="Fredoka, ui-rounded, system-ui">
        {number}
      </text>
    </svg>
  )
}

function PlayerCard({ player }: { player: PlayerSticker }) {
  return (
    <div className="player-card" style={{ ['--shirt' as string]: player.shirt }}>
      <span className="player-flag">{player.flag}</span>
      {player.image ? (
        <img className="player-image" src={`${import.meta.env.BASE_URL}stickers/${player.image}`} alt="" />
      ) : (
        <Shirt color={player.shirt} numberColor={player.numberColor} number={player.number} label={shirtLabel(player)} />
      )}
      <span className="player-name">{player.name}</span>
    </div>
  )
}

/** Framsidan på ett djurkort: djuret mot en bakgrund som visar var det bor. */
function AnimalCard({ animal }: { animal: AnimalSticker }) {
  return (
    <div className={`animal-card habitat-${animal.habitat}`}>
      <span className="animal-habitat" aria-hidden>
        {HABITATS[animal.habitat].icon}
      </span>
      <img className="animal-image" src={`${import.meta.env.BASE_URL}animals/${animal.image}`} alt="" draggable={false} />
      <span className="player-name">{animal.name}</span>
    </div>
  )
}

interface CardBackProps {
  /** Stort i rubrikfältet: tröjnummer eller djurets miljö. */
  big: string
  name: string
  sub: string
  rows: [string, string][]
  /** En eller flera roliga saker. */
  funFact?: string | string[]
  footLeft?: string
  footRight: string
}

/** Baksidan på ett kort: rubrikfält och fakta som på ett tryckt kort. Färgerna kommer från --shirt / --shirt-ink. */
function CardBack({ big, name, sub, rows, funFact, footLeft, footRight }: CardBackProps) {
  return (
    <>
      <div className="player-back-head">
        <span className="player-back-number">{big}</span>
        <span className="player-back-name">{name}</span>
        <span className="player-back-country">{sub}</span>
      </div>
      <div className="player-back-body">
        {rows.length > 0 ? (
          <dl className="player-back-facts">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="player-back-empty">Inga fakta än</p>
        )}
        {funFact && funFact.length > 0 && (
          <div className="player-back-fun">
            <strong>⭐ Kul att veta</strong>
            {(Array.isArray(funFact) ? funFact : [funFact]).map((f) => (
              <p key={f}>{f}</p>
            ))}
          </div>
        )}
        <div className="player-back-foot">
          <span>{footLeft}</span>
          <span>{footRight}</span>
        </div>
      </div>
    </>
  )
}

/** Baksidan på ett fotbollskort. */
function PlayerCardBack({ player }: { player: PlayerSticker }) {
  const f = player.facts
  const rows: [string, string][] = []
  if (f?.position) rows.push(['Position', f.position])
  if (f) rows.push([f.retired ? 'Sista klubb' : 'Klubb', f.club])
  if (f?.retired) rows.push(['Slutade', String(f.retired)])
  if (f?.born) rows.push(['Född', f.birthplace ? `${f.born} i ${f.birthplace}` : String(f.born)])
  if (f?.caps !== undefined) rows.push(['Landskamper', String(f.caps)])
  if (f?.goals !== undefined) rows.push(['Landslagsmål', String(f.goals)])
  // Stämpeln behövs bara för den som spelar än – en avslutad karriär blir inte gammal.
  const hasStats = !f?.retired && (f?.caps !== undefined || f?.goals !== undefined)
  return (
    <div className="player-back" style={{ ['--shirt' as string]: player.shirt, ['--shirt-ink' as string]: player.numberColor }}>
      <CardBack
        big={String(player.number)}
        name={player.name}
        sub={`${player.flag} ${player.country}`}
        rows={rows}
        funFact={f?.funFact}
        footLeft={hasStats ? `Statistik ${STATS_DATE}` : undefined}
        footRight="⚽ Skolspelet"
      />
    </div>
  )
}

/** "springer" → "Springer" – raden på djurkortets baksida. */
const capitalize = (s: string) => s.charAt(0).toLocaleUpperCase('sv') + s.slice(1)

/** Baksidan på ett djurkort. */
function AnimalCardBack({ animal }: { animal: AnimalSticker }) {
  const f = animal.facts
  const habitat = HABITATS[animal.habitat]
  const rows: [string, string][] = [
    ['Lever i', f.livesIn],
    ['Äter', f.eats],
    ['Väger', f.weight],
    ['Blir', f.lifespan],
  ]
  if (f.speed) rows.push([capitalize(f.speed.how), `${f.speed.kmh} km/h`])
  return (
    <div className={`player-back animal-back habitat-${animal.habitat}`}>
      <CardBack
        big={habitat.icon}
        name={animal.name}
        sub={habitat.name}
        rows={rows}
        funFact={f.funFact}
        footRight="🐾 Skolspelet"
      />
    </div>
  )
}

/** Framsidan på ett bonuskort: dräkten på en tatamimatta. */
function BonusCard({ card }: { card: BonusSticker }) {
  return (
    <div className={`bonus-card outfit-${card.outfit}`}>
      <span className="bonus-icon" aria-hidden>
        {OUTFITS[card.outfit].icon}
      </span>
      <span className="bonus-label">Bonus</span>
      <OutfitView card={card} />
      <span className="player-name">{card.name}</span>
    </div>
  )
}

/** Baksidan på ett bonuskort: bara fakta om sporten, inget som pekar ut barnet. */
function BonusCardBack({ card }: { card: BonusSticker }) {
  const outfit = OUTFITS[card.outfit]
  const rows: [string, string][] = [['Sport', outfit.sport]]
  if (card.facts.grade) rows.push(['Grad', card.facts.grade])
  return (
    <div className={`player-back bonus-back outfit-${card.outfit}`}>
      <CardBack big={outfit.icon} name={card.name} sub={outfit.sport} rows={rows} funFact={card.facts.funFact} footRight="🎁 Bonuskort" />
    </div>
  )
}

/** Framsidan på en seriefigur: figurens färg, ram efter världen, symbolen (eller en egen teckning) och namnet. */
function CharacterCard({ card }: { card: CharacterSticker }) {
  const world = WORLDS[card.world]
  return (
    <div
      className="character-card"
      style={{ ['--char' as string]: card.color, ['--frame' as string]: world.frame }}
    >
      <span className="character-world" aria-hidden>
        {world.icon}
      </span>
      {card.image ? (
        <img className="player-image" src={`${import.meta.env.BASE_URL}stickers/${card.image}`} alt="" draggable={false} />
      ) : hasCharacterArt(card.id) ? (
        <CharacterArt id={card.id} />
      ) : (
        <span className="character-symbol" aria-hidden>
          {card.symbol}
        </span>
      )}
      <span className="player-name">{card.name}</span>
    </div>
  )
}

/** Baksidan på en seriefigur. */
function CharacterCardBack({ card }: { card: CharacterSticker }) {
  const f = card.facts
  const world = WORLDS[card.world]
  const rows: [string, string][] = [
    ['Kommer från', f.from],
    ['Första gången', String(f.firstYear)],
    ['Kan', f.can],
  ]
  if (f.secret) rows.push(['Hemligt namn', f.secret])
  if (f.friend) rows.push(['Bästa vän', f.friend])
  return (
    <div className="player-back character-back" style={{ ['--shirt' as string]: world.frame, ['--shirt-ink' as string]: '#ffffff' }}>
      <CardBack big={card.symbol} name={card.name} sub={world.name} rows={rows} funFact={f.funFacts} footRight={`${world.icon} Skolspelet`} />
    </div>
  )
}

/** Framsidan på ett sakkort (album 3): teckningen mot en bakgrund efter sorten, märket överst och namnet under. */
function ThingCard({ card }: { card: ThingSticker }) {
  const Art = THING_ART[card.id]
  return (
    <div className={`thing-card thing-${card.group}`}>
      <span className="thing-top">
        <span aria-hidden>{card.flag ?? THING_GROUPS[card.group].icon}</span>
        {card.brand && <span className="thing-brand">{card.brand}</span>}
      </span>
      <svg className="thing-art" viewBox="0 0 100 100" aria-hidden>
        <Art />
      </svg>
      <span className="player-name">{card.name}</span>
      {card.group === 'supercar' && <span className="thing-shine" aria-hidden />}
    </div>
  )
}

/** Baksidan på ett sakkort. */
function ThingCardBack({ card }: { card: ThingSticker }) {
  const group = THING_GROUPS[card.group]
  return (
    <div className="player-back thing-back" style={{ ['--shirt' as string]: card.color, ['--shirt-ink' as string]: '#ffffff' }}>
      <CardBack
        big={card.icon ?? group.icon}
        name={card.name}
        sub={[card.flag, card.brand ?? group.name].filter(Boolean).join(' ')}
        rows={Object.entries(card.facts)}
        funFact={card.funFacts}
        footRight={`${group.icon} Skolspelet`}
      />
    </div>
  )
}

/** Visar ett klistermärke: en emoji eller ett kort (fotboll, djur, seriefigur, sak, bonus). */
export function StickerView({ sticker }: { sticker: Sticker }) {
  if (sticker.kind === 'player') return <PlayerCard player={sticker} />
  if (sticker.kind === 'animal') return <AnimalCard animal={sticker} />
  if (sticker.kind === 'bonus') return <BonusCard card={sticker} />
  if (sticker.kind === 'character') return <CharacterCard card={sticker} />
  if (sticker.kind === 'thing') return <ThingCard card={sticker} />
  return <span className="emoji-sticker">{sticker.emoji}</span>
}

/** Ett tomt fotbollskort i albumet för en spelare man inte har fått än. */
export function MissingPlayerCard() {
  return (
    <div className="player-card player-card-missing">
      <Shirt color="rgba(255,255,255,0.5)" numberColor="rgba(43,34,80,0.3)" number="?" />
      <span className="player-name">???</span>
    </div>
  )
}

/** Ett tomt djur- eller bonuskort i albumet. */
export function MissingAnimalCard() {
  return (
    <div className="animal-card animal-card-missing">
      <span className="animal-missing-mark">?</span>
      <span className="player-name">???</span>
    </div>
  )
}

/** Tom lucka för ett kort man inte har fått än. */
export function MissingCard({ kind }: { kind: CardSticker['kind'] }) {
  return kind === 'player' ? <MissingPlayerCard /> : <MissingAnimalCard />
}

/**
 * Ett kort (fotboll eller djur) förstorat mitt på skärmen. Det vänds direkt när det öppnas (som när man
 * vänder på ett riktigt kort), och vänds fram och tillbaka när man trycker på det.
 * ✕, Escape eller ett tryck utanför kortet stänger.
 */
export function CardViewer({ card: shown, onClose }: { card: CardSticker; onClose: () => void }) {
  const [flipped, setFlipped] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  // I en ref, så att effekten nedan bara körs när kortet öppnas (annars kan kortet vända sig självt igen).
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  })

  useEffect(() => {
    card.current?.focus()
    // En liten paus så att man hinner se framsidan innan kortet vänds.
    const timer = setTimeout(() => setFlipped(true), 350)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close.current()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  function flip() {
    sounds.tap()
    setFlipped((f) => !f)
  }

  return (
    <div className="card-viewer" role="dialog" aria-modal="true" aria-label={shown.name} onClick={onClose}>
      <button className="card-viewer-close" aria-label="Stäng" onClick={tap(onClose)}>
        ✕
      </button>
      <div
        ref={card}
        role="button"
        tabIndex={0}
        className={`flip-card ${flipped ? 'flipped' : ''}`}
        aria-label={flipped ? 'Vänd till framsidan' : 'Vänd kortet'}
        onClick={(e) => {
          e.stopPropagation()
          flip()
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            flip()
          }
        }}
      >
        <div className="flip-inner">
          <div className="flip-face flip-front" aria-hidden={flipped}>
            <StickerView sticker={shown} />
          </div>
          <div className="flip-face flip-back" aria-hidden={!flipped}>
            {shown.kind === 'player' && <PlayerCardBack player={shown} />}
            {shown.kind === 'animal' && <AnimalCardBack animal={shown} />}
            {shown.kind === 'bonus' && <BonusCardBack card={shown} />}
            {shown.kind === 'character' && <CharacterCardBack card={shown} />}
            {shown.kind === 'thing' && <ThingCardBack card={shown} />}
          </div>
        </div>
      </div>
      <p className="card-viewer-hint">Tryck på kortet för att vända det</p>
    </div>
  )
}
