import { useEffect, useRef, useState } from 'react'
import { celebrateAlbum, celebrateCard } from '../game/celebrate'
import { sounds } from '../game/sound'
import type { Sticker } from '../game/stickers'
import { THING_GROUPS } from '../game/things'
import { StickerView } from './StickerView'
import { tap } from './tap'

interface Props {
  name: string
  /** Albumet som blev fullt. */
  completed: number
  /** Albumet som låstes upp. */
  next: number
  /** Startpaketets kort. Tomt = man tittar på firandet igen (inga nya kort). */
  pack: Sticker[]
  onAlbum: () => void
  onClose: () => void
}

type Step = { name: 'trophy' } | { name: 'pack' } | { name: 'card'; index: number } | { name: 'done' }

function newCardTitle(s: Sticker): string {
  if (s.kind === 'player') return 'Nytt fotbollskort!'
  if (s.kind === 'character') return 'Ny seriefigur!'
  if (s.kind === 'thing') return THING_GROUPS[s.group].newLabel
  if (s.kind === 'bonus') return 'Hemligt bonuskort!'
  return s.kind === 'animal' ? 'Nytt djurkort!' : 'Nytt klistermärke!'
}

/**
 * Helskärmsfesten när ett album blir fullt – det största som händer i spelet:
 * 1. albumet stängs, en pokal sveper in med barnets namn, fyrverkeri och en egen fanfar,
 * 2. ett glänsande startpaket som man trycker upp,
 * 3. korten vänds fram ett i taget,
 * 4. en knapp direkt till det nya albumet.
 * Utan startpaket (`pack` tomt) visas bara pokalen – så kan man se firandet igen från albumet.
 */
export function UnlockCelebration({ name, completed, next, pack, onAlbum, onClose }: Props) {
  const [step, setStep] = useState<Step>({ name: 'trophy' })
  const [ready, setReady] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)
  const replay = pack.length === 0

  // Pokalsteget: fanfar och fyrverkeri. Knappen visas först när pokalen har landat.
  useEffect(() => {
    dialog.current?.focus()
    sounds.albumComplete()
    const stop = celebrateAlbum()
    const t = setTimeout(() => setReady(true), 2600)
    return () => {
      clearTimeout(t)
      stop()
    }
  }, [])

  return (
    <div ref={dialog} className="unlock" role="dialog" aria-modal="true" aria-label={`Album ${completed} klart`} tabIndex={-1}>
      <div className="unlock-rays" aria-hidden />
      {step.name === 'trophy' && (
        <div className="unlock-step">
          <div className="unlock-stage" aria-hidden>
            <span className="unlock-book">📒</span>
            <span className="unlock-trophy">🏆</span>
          </div>
          <h2 className="unlock-title">Grattis {name}!</h2>
          <p className="unlock-text">
            Du har samlat <strong>HELA</strong> album {completed}!
          </p>
          {ready &&
            (replay ? (
              <button className="big-btn primary unlock-btn" onClick={tap(onClose)}>
                Stäng
              </button>
            ) : (
              <>
                <p className="unlock-news">🔓 Album {next} är upplåst!</p>
                <button className="big-btn primary unlock-btn" onClick={tap(() => setStep({ name: 'pack' }))}>
                  Öppna startpaketet 🎁
                </button>
              </>
            ))}
        </div>
      )}

      {step.name === 'pack' && (
        <div className="unlock-step">
          <h2 className="unlock-title">Ditt startpaket!</h2>
          <button
            className="starter-pack"
            aria-label="Öppna paketet"
            onClick={() => {
              sounds.packOpen()
              setStep({ name: 'card', index: 0 })
            }}
          >
            <span className="starter-pack-shine" aria-hidden />
            <span className="starter-pack-star" aria-hidden>
              ⭐
            </span>
            <span className="starter-pack-album">Album {next}</span>
            <span className="starter-pack-count">{pack.length} nya kort</span>
          </button>
          <p className="unlock-text">Tryck på paketet för att öppna det!</p>
        </div>
      )}

      {step.name === 'card' && (
        <PackCard
          key={step.index}
          sticker={pack[step.index]}
          number={step.index + 1}
          total={pack.length}
          onNext={() => setStep(step.index + 1 < pack.length ? { name: 'card', index: step.index + 1 } : { name: 'done' })}
        />
      )}

      {step.name === 'done' && (
        <div className="unlock-step">
          <h2 className="unlock-title">Nu börjar album {next}!</h2>
          <div className="unlock-pack-row">
            {pack.map((s) => (
              <div key={s.id} className="unlock-pack-mini">
                <StickerView sticker={s} />
              </div>
            ))}
          </div>
          <p className="unlock-text">Korten sitter redan i albumet.</p>
          <button className="big-btn primary unlock-btn" onClick={tap(onAlbum)}>
            Till album {next} 📒
          </button>
          <button className="big-btn secondary" onClick={tap(onClose)}>
            Stäng
          </button>
        </div>
      )}
    </div>
  )
}

/** Ett kort ur paketet: först baksidan, sedan vänds det fram med en guldsmäll. */
function PackCard({ sticker, number, total, onNext }: { sticker: Sticker; number: number; total: number; onNext: () => void }) {
  const [shown, setShown] = useState(false)

  const isSupercar = sticker.kind === 'thing' && sticker.group === 'supercar'

  useEffect(() => {
    const t = setTimeout(() => {
      setShown(true)
      if (isSupercar) sounds.engine()
      else sounds.cardReveal()
      celebrateCard()
    }, 700)
    return () => clearTimeout(t)
  }, [isSupercar])

  return (
    <div className="unlock-step">
      <p className="unlock-counter">
        Kort {number} av {total}
      </p>
      <div className={`flip-card pack-card ${shown ? 'flipped' : ''}`} aria-hidden={!shown}>
        <div className="flip-inner">
          <div className="flip-face flip-front">
            <div className="pack-card-back">
              <span>⭐</span>
              <span>Skolspelet</span>
            </div>
          </div>
          <div className="flip-face flip-back">
            <StickerView sticker={sticker} />
          </div>
        </div>
      </div>
      <h2 className={`unlock-title unlock-card-title ${shown ? 'visible' : ''}`}>{newCardTitle(sticker)}</h2>
      <button className="big-btn primary unlock-btn" disabled={!shown} onClick={tap(onNext)}>
        {number < total ? 'Nästa kort ▶' : 'Klart! 🎉'}
      </button>
    </div>
  )
}
