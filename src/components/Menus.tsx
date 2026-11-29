import { useState } from 'react'
import type { Category } from '../categories/types'
import type { Profile } from '../game/profiles'
import { BONUS } from '../game/bonus'
import {
  ALBUMS,
  albumProgress,
  albumStickers,
  currentAlbum,
  ownedBonus,
  trophies,
  type AlbumProgress,
  type AlbumSection,
  type CardSticker,
  type Sticker,
} from '../game/stickers'
import { Header } from './Header'
import { CardViewer, MissingCard, StickerView } from './StickerView'
import { tap } from './tap'
import { UnlockCelebration } from './UnlockCelebration'

// ---------- Start ----------

interface StartProps {
  categories: Category<unknown>[]
  profile: Profile
  onPick: (category: Category<unknown>) => void
  onAlbum: () => void
  onSettings: () => void
  /** Byt profil ("Vem spelar?"). */
  onProfiles: () => void
}

export function StartScreen({ categories, profile, onPick, onAlbum, onSettings, onProfiles }: StartProps) {
  return (
    <div className="screen">
      <Header onBack={onSettings} backIcon="⚙️" backLabel="Inställningar">
        <button className="chip profile-chip" aria-label={`${profile.name} spelar. Byt profil`} onClick={tap(onProfiles)}>
          {profile.avatar} {profile.name}
          {trophies(profile.album) && <span className="trophies">{trophies(profile.album)}</span>}
        </button>
      </Header>
      <div className="start">
        <div className="logo" aria-hidden>
          <span>🎒</span>
        </div>
        <h1 className="title">Skolspelet</h1>
        <p className="subtitle">Hej {profile.name}! Vad vill du öva på idag?</p>
        <div className="grid grid-2 categories">
          {categories.map((c) => (
            <button key={c.id} className="tile category-tile" style={{ background: c.color }} onClick={tap(() => onPick(c))}>
              <span className="tile-big">{c.icon}</span>
              <span className="tile-small">{c.name}</span>
            </button>
          ))}
        </div>
        <button className="big-btn secondary" onClick={tap(onAlbum)}>
          📒 Mitt album <span className="badge">{albumBadge(profile.album)}</span>
        </button>
      </div>
    </div>
  )
}

/** "58 / 61" – och vilket album, när det finns fler än ett ("Album 2: 5 / 60"). */
function albumBadge(collected: string[]): string {
  const now = currentAlbum(albumProgress(collected))
  const count = `${now.owned} / ${now.total}`
  return ALBUMS.length > 1 ? `Album ${now.album.number}: ${count}` : count
}

// ---------- Album ----------

/** Bonuskorten visas som en egen sektion under fliken "🎁 Bonus". */
const BONUS_SECTION: AlbumSection = { title: '🎁 Hemliga bonuskort', stickers: BONUS }

/**
 * Albumet: en flik per album (när det finns fler än ett). Ett låst album visas med hänglås och
 * tomma luckor, så att man ser vad man samlar mot. Man börjar på albumet man håller på med.
 * Fliken "🎁 Bonus" finns bara när man har fått minst ett bonuskort – den är en överraskning.
 */
interface AlbumProps {
  album: string[]
  name: string
  onBack: () => void
  /** Bara i dev-läget (`npm run dev`): ändra albumet direkt, för att prova upplåsningen. */
  onDevSetAlbum?: (album: string[]) => void
}

export function AlbumScreen({ album, name, onBack, onDevSetAlbum }: AlbumProps) {
  const progress = albumProgress(album)
  const bonusOwned = ownedBonus(album)
  const [tab, setTab] = useState<number | 'bonus'>(() => currentAlbum(progress).album.number)
  const showBonus = tab === 'bonus' && bonusOwned > 0
  const shown = progress.find((p) => p.album.number === tab) ?? currentAlbum(progress)
  const previous = progress[progress.indexOf(shown) - 1]
  // Kortet som visas förstorat och vänt, om man har tryckt på ett.
  const [open, setOpen] = useState<CardSticker | null>(null)
  const [replay, setReplay] = useState(false)
  return (
    <div className="screen">
      <Header onBack={onBack}>
        <span className="chip">{showBonus ? `${bonusOwned} / ${BONUS.length}` : `${shown.owned} / ${shown.total}`}</span>
      </Header>
      <h2 className="question-title">📒 Mitt album</h2>
      {(progress.length > 1 || bonusOwned > 0) && (
        <div className="album-tabs" role="tablist">
          {progress.map((p) => (
            <button
              key={p.album.number}
              role="tab"
              aria-selected={!showBonus && p === shown}
              className={`album-tab ${!showBonus && p === shown ? 'active' : ''}`}
              onClick={tap(() => setTab(p.album.number))}
            >
              Album {p.album.number} {p.complete ? '🏆' : p.unlocked ? '' : '🔒'}
            </button>
          ))}
          {bonusOwned > 0 && (
            <button
              role="tab"
              aria-selected={showBonus}
              className={`album-tab album-tab-bonus ${showBonus ? 'active' : ''}`}
              onClick={tap(() => setTab('bonus'))}
            >
              🎁 Bonus
            </button>
          )}
        </div>
      )}
      {showBonus ? (
        <AlbumSectionView section={BONUS_SECTION} album={album} onOpen={setOpen} />
      ) : (
        <AlbumPage shown={shown} previous={previous} album={album} onOpen={setOpen} onReplay={() => setReplay(true)} />
      )}
      {open && <CardViewer card={open} onClose={() => setOpen(null)} />}
      {replay && (
        <UnlockCelebration
          name={name}
          completed={shown.album.number}
          next={shown.album.number + 1}
          pack={[]}
          onAlbum={() => setReplay(false)}
          onClose={() => setReplay(false)}
        />
      )}
      {/* import.meta.env.DEV gör att knapparna inte ens följer med i den publicerade versionen. */}
      {import.meta.env.DEV && onDevSetAlbum && (
        <DevAlbumTools
          album={album}
          label={showBonus ? 'bonus' : `album ${shown.album.number}`}
          stickers={showBonus ? BONUS : albumStickers(shown.album)}
          onSet={onDevSetAlbum}
        />
      )}
    </div>
  )
}

/** Ett albums sida: knapp för att se firandet igen, hänglås om det är låst, och sektionerna. */
function AlbumPage({
  shown,
  previous,
  album,
  onOpen,
  onReplay,
}: {
  shown: AlbumProgress
  previous?: AlbumProgress
  album: string[]
  onOpen: (card: CardSticker) => void
  onReplay: () => void
}) {
  return (
    <>
      {shown.complete && (
        <button className="album-replay" onClick={tap(onReplay)}>
          🎉 Se firandet igen
        </button>
      )}
      {album.length === 0 && <p className="hint-text">Spela en runda för att få ditt första klistermärke!</p>}
      {!shown.unlocked && previous && (
        <div className="album-locked-note">
          <span className="album-lock" aria-hidden>
            🔒
          </span>
          <p>
            Samla <strong>{previous.total - previous.owned}</strong> till i Album {previous.album.number} för att låsa upp!
          </p>
        </div>
      )}
      <div className={shown.unlocked ? '' : 'album-locked'}>
        {shown.album.sections.map((section) => (
          <AlbumSectionView key={section.title} section={section} album={album} onOpen={onOpen} />
        ))}
      </div>
    </>
  )
}

/** En sektion i albumet: kort i tre kolumner, emojis i fem. */
function AlbumSectionView({
  section,
  album,
  onOpen,
}: {
  section: AlbumSection
  album: string[]
  onOpen: (card: CardSticker) => void
}) {
  const count = (id: string) => album.filter((a) => a === id).length
  const badge = (id: string) => count(id) > 1 && <span className="sticker-count">×{count(id)}</span>
  const cards = section.stickers.some((s) => s.kind !== 'emoji')
  return (
    <>
      <h3 className="album-section">{section.title}</h3>
      <div className={`album ${cards ? 'album-players' : ''}`}>
        {section.stickers.map((s) => {
          const owned = count(s.id) > 0
          if (s.kind === 'emoji') {
            return (
              <div key={s.id} className={`sticker ${owned ? 'owned' : 'missing'}`}>
                {owned ? s.emoji : '?'}
                {badge(s.id)}
              </div>
            )
          }
          return (
            <div key={s.id} className="album-slot">
              {owned ? (
                <button className="album-card-btn" aria-label={`${s.name} – vänd kortet`} onClick={tap(() => onOpen(s))}>
                  <StickerView sticker={s} />
                </button>
              ) : (
                <MissingCard kind={s.kind} />
              )}
              {badge(s.id)}
            </div>
          )
        })}
      </div>
    </>
  )
}

/** Bara i dev-läget: fyll eller töm albumet för att prova upplåsningsfesten utan att spela 60 rundor. */
function DevAlbumTools({
  album,
  label,
  stickers,
  onSet,
}: {
  album: string[]
  label: string
  stickers: Sticker[]
  onSet: (album: string[]) => void
}) {
  const missing = stickers.map((s) => s.id).filter((id) => !album.includes(id))
  const bonusLeft = BONUS.filter((b) => !album.includes(b.id))
  return (
    <div className="dev-tools">
      <strong>🛠 Dev: {label}</strong>
      <button disabled={missing.length < 2} onClick={() => onSet([...album, ...missing.slice(1)])}>
        Fyll utom ett
      </button>
      <button disabled={missing.length === 0} onClick={() => onSet([...album, ...missing])}>
        Fyll helt
      </button>
      <button disabled={bonusLeft.length === 0} onClick={() => onSet([...album, bonusLeft[0].id])}>
        Ge ett bonuskort
      </button>
      <button onClick={() => onSet([])}>Töm alla album</button>
    </div>
  )
}
