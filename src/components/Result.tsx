import { useEffect } from 'react'
import { starsFor } from '../game/constants'
import { celebrateRound } from '../game/celebrate'
import { sounds } from '../game/sound'
import type { Sticker } from '../game/stickers'
import { Header } from './Header'
import { StickerView } from './StickerView'

const TITLES = { 1: 'Bra kämpat! 💪', 2: 'Bra jobbat! 😊', 3: 'Fantastiskt! 🤩' }

const NEW_LABEL: Record<Sticker['kind'], string> = {
  player: 'Nytt fotbollskort! ⚽',
  animal: 'Nytt djurkort! 🐾',
  emoji: 'Nytt klistermärke!',
}

interface Props {
  firstTryCorrect: number
  total: number
  /** Rundans klistermärke – `null` när man redan har samlat allt som finns. */
  sticker: Sticker | null
  /** Det man missade och bör öva mer på (t.ex. läxglosor). */
  practiceMore?: string[]
  onAgain: () => void
  onHome: () => void
  onAlbum: () => void
}

export function Result({ firstTryCorrect, total, sticker, practiceMore, onAgain, onHome, onAlbum }: Props) {
  const stars = starsFor(firstTryCorrect, total)
  const hasSticker = sticker !== null

  useEffect(() => {
    sounds.fanfare()
    const stopFireworks = celebrateRound(stars)
    const t = hasSticker ? setTimeout(sounds.sticker, 1600) : undefined
    return () => {
      clearTimeout(t)
      stopFireworks()
    }
  }, [stars, hasSticker])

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
          <div className="new-sticker">
            <span className="new-sticker-label">
              {NEW_LABEL[sticker.kind]}
            </span>
            <button className={`new-sticker-btn new-sticker-${sticker.kind}`} onClick={onAlbum} aria-label="Visa albumet">
              <StickerView sticker={sticker} />
            </button>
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
    </div>
  )
}
