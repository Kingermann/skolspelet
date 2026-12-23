import type { ReactNode } from 'react'
import { GRADE_COLORS, GRADES, type Grade } from '../game/grades'
import { Header } from './Header'
import { tap } from './tap'

interface Props {
  chips: ReactNode
  /** Årskurserna som går att välja (alla om inget anges). */
  grades?: Grade[]
  /** Vad årskursen handlar om, i stället för ordet "årskurs". */
  texts?: Partial<Record<Grade, string>>
  onPick: (g: Grade) => void
  onBack: () => void
}

/** "Vilken årskurs?" – samma skärm för alla kategorier som använder årskurs. */
export function GradeScreen({ chips, grades = GRADES, texts, onPick, onBack }: Props) {
  return (
    <div className="screen">
      <Header onBack={onBack}>{chips}</Header>
      <h2 className="question-title">Vilken årskurs?</h2>
      <div className="grid grid-2">
        {grades.map((g) => (
          <button key={g} className="tile" style={{ background: GRADE_COLORS[g] }} onClick={tap(() => onPick(g))}>
            <span className="tile-big">{g}</span>
            <span className="tile-small">{texts?.[g] ?? 'årskurs'}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
