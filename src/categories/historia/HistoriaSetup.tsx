import { useState } from 'react'
import { GradeScreen } from '../../components/GradeScreen'
import { Header } from '../../components/Header'
import { LevelScreen } from '../../components/LevelScreen'
import { tap } from '../../components/tap'
import type { Grade } from '../../game/grades'
import type { Level } from '../../game/levels'
import { CONTENT, HISTORY_GRADES } from './content'
import { HISTORY_MODES, type HistoryMode, type HistorySettings } from './settings'

const LEVEL_TEXTS: Record<HistoryMode, Record<Level, string>> = {
  quiz: { latt: 'Det viktigaste', medel: 'Namn, platser och händelser', svar: 'Varför hände det?' },
  tidslinje: { latt: 'Ordna 3 saker', medel: 'Ordna 4 saker', svar: 'Ordna 5 saker' },
}

const GRADE_TITLES = Object.fromEntries(HISTORY_GRADES.map((g) => [g, CONTENT[g]?.title])) as Partial<Record<Grade, string>>

/** Historia: välj spelläge → årskurs → nivå. */
export function HistoriaSetup({ onStart, onBack }: { onStart: (settings: HistorySettings) => void; onBack: () => void }) {
  const [mode, setMode] = useState<HistoryMode | null>(null)
  const [grade, setGrade] = useState<Grade | null>(null)

  if (mode === null) {
    return (
      <div className="screen">
        <Header onBack={onBack}>
          <span className="chip">🏰 Historia</span>
        </Header>
        <h2 className="question-title">Vad vill du spela?</h2>
        <div className="grid grid-1">
          {(Object.keys(HISTORY_MODES) as HistoryMode[]).map((m) => (
            <button key={m} className="tile tile-row tile-mode" style={{ background: HISTORY_MODES[m].color }} onClick={tap(() => setMode(m))}>
              <span className="tile-big">
                {HISTORY_MODES[m].icon} {HISTORY_MODES[m].label}
              </span>
              <span className="tile-small">{HISTORY_MODES[m].text}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  const modeChip = (
    <span className="chip">
      {HISTORY_MODES[mode].icon} {HISTORY_MODES[mode].label}
    </span>
  )

  if (grade === null) {
    return <GradeScreen chips={modeChip} grades={HISTORY_GRADES} texts={GRADE_TITLES} onPick={setGrade} onBack={() => setMode(null)} />
  }

  return (
    <LevelScreen
      texts={LEVEL_TEXTS[mode]}
      chips={
        <>
          {modeChip}
          <span className="chip">Åk {grade}</span>
        </>
      }
      choices={{ mode, grade }}
      onStart={onStart}
      onBack={() => setGrade(null)}
    />
  )
}
