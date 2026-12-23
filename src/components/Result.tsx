import { useEffect, useState } from 'react'
import { cardTarget, earnsCard, starsFor } from '../game/constants'
import { celebrateCard, celebrateRound } from '../game/celebrate'
import { sounds } from '../game/sound'
import type { RoundRewards, Sticker } from '../game/stickers'
import { THING_GROUPS } from '../game/things'
import { Header } from './Header'
import { StickerView } from './StickerView'
import { UnlockCelebration } from './UnlockCelebration'

const TITLES = { 1: 'Bra kämpat! 💪', 2: 'Bra jobbat! 😊', 3: 'Fantastiskt! 🤩' }

const NEW_LABEL: Record<Exclude<Sticker['kind'], 'thing'>, string> = {
  player: 'Nytt fotbollskort! ⚽',
  animal: 'Nytt djurkort! 🐾',
  emoji: 'Nytt klistermärke!',
  bonus: '🎁 Hemligt bonuskort!',
  character: 'Ny seriefigur! 🦸',
}

/** Sakkorten i album 3 har en egen text per sort ("Ny dricka! 🥤"). */
function newLabel(s: Sticker): string {
  if (s.kind !== 'thing') return NEW_LABEL[s.kind]
  const group = THING_GROUPS[s.group]
  return `${group.newLabel} ${group.icon}`
}

interface Props {
  firstTryCorrect: number
  total: number
  /** Rundans klistermärke – `null` när man redan har samlat allt som finns. */
  sticker: Sticker | null
  /** Ett album blev fullt: helskärmsfesten öppnas en stund efter att resultatet har visats. */
  unlock: RoundRewards['unlock']
  /** Det första bonuskortet: då berättar vi att det finns en hemlig bonusflik. */
  firstBonus: boolean
  /** Barnets namn, till festen. */
  name: string
  /** Det man missade och bör öva mer på (t.ex. läxglosor). */
  practiceMore?: string[]
  onAgain: () => void
  onHome: () => void
  onAlbum: () => void
}

export function Result({ firstTryCorrect, total, sticker, unlock, firstBonus, name, practiceMore, onAgain, onHome, onAlbum }: Props) {
  const stars = starsFor(firstTryCorrect, total)
  const hasSticker = sticker !== null
  const isBonus = sticker?.kind === 'bonus'
  const isSupercar = sticker?.kind === 'thing' && sticker.group === 'supercar'
  const [partyOpen, setPartyOpen] = useState(false)

  // Festen kommer när man har hunnit se stjärnorna (och klistermärket, om det blev något).
  useEffect(() => {
    if (!unlock) return
    const t = setTimeout(() => setPartyOpen(true), hasSticker ? 3200 : 1500)
    return () => clearTimeout(t)
  }, [unlock, hasSticker])

  useEffect(() => {
    sounds.fanfare()
    const stopFireworks = celebrateRound(stars)
    // Ett bonuskort är en överraskning: eget ljud och en extra guldsmäll när det dyker upp.
    const reveal = isBonus
      ? () => {
          sounds.bonus()
          celebrateCard()
        }
      : isSupercar
        ? () => {
            sounds.engine()
            celebrateCard()
          }
        : sounds.sticker
    const t = hasSticker ? setTimeout(reveal, 1600) : undefined
    return () => {
      clearTimeout(t)
      stopFireworks()
    }
  }, [stars, hasSticker, isBonus, isSupercar])

  return (
    <div className="screen">
      <Header onBack={onHome} backIcon="🏠" backLabel="Till start" />
      <div className="result">
        <h2 className="result-title">{TITLES[stars]}</h2>
        <div className="stars">
          {[1, 2, 3].map((n) => (
            <span key={n} className={`star ${n <= stars ? 'star-on' : 'star-off'}`} style={{ animationDelay: `${n * 0.3}s` }}>
              ★
            </span>
          ))}
        </div>
        <p className="result-text">
          Du fick <strong>{firstTryCorrect}</strong> av {total} rätt på första försöket!
        </p>
        {practiceMore && practiceMore.length > 0 && (
          <div className="practice-more">
            <h3>📌 Öva mer på</h3>
            <ul>
              {practiceMore.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
        {sticker ? (
          <div className={`new-sticker ${isBonus ? 'new-sticker-surprise' : ''}`}>
            <span className="new-sticker-label">{newLabel(sticker)}</span>
            {firstBonus && <span className="new-sticker-hint">Du har hittat en hemlig bonusflik i albumet!</span>}
            <button className={`new-sticker-btn new-sticker-${sticker.kind}`} onClick={onAlbum} aria-label="Visa albumet">
              <StickerView sticker={sticker} />
            </button>
          </div>
        ) : unlock ? null : !earnsCard(firstTryCorrect, total) ? (
          <div className="new-sticker almost">
            <span className="almost-card" aria-hidden>
              ?
            </span>
            <span className="almost-text">
              <strong>Nästan!</strong> Du behövde {cardTarget(total)} rätt för ett nytt kort – du fick {firstTryCorrect}. Försök
              igen! 💪
            </span>
          </div>
        ) : (
          <button className="new-sticker all-collected" onClick={onAlbum} aria-label="Visa albumet">
            <span className="all-collected-trophy" aria-hidden>
              🏆
            </span>
            <span className="new-sticker-label">Du har samlat alla klistermärken som finns!</span>
          </button>
        )}
        <button className="big-btn primary" onClick={onAgain}>
          Spela igen 🔁
        </button>
        <button className="big-btn secondary" onClick={onHome}>
          Till start 🏠
        </button>
      </div>
      {unlock && partyOpen && (
        <UnlockCelebration
          name={name}
          completed={unlock.completed}
          next={unlock.next}
          pack={unlock.pack}
          onAlbum={onAlbum}
          onClose={() => setPartyOpen(false)}
        />
      )}
    </div>
  )
}
