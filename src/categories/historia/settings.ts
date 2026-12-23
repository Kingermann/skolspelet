import type { Grade } from '../../game/grades'
import type { Level } from '../../game/levels'

/** Spellägen i Historia. */
export type HistoryMode = 'quiz' | 'tidslinje'

export const HISTORY_MODES: Record<HistoryMode, { icon: string; label: string; text: string; color: string }> = {
  quiz: { icon: '❓', label: 'Quiz', text: 'Välj rätt svar bland fyra', color: '#3da5ff' },
  tidslinje: { icon: '⏳', label: 'Tidslinjen', text: 'Vad hände först?', color: '#ff9f1c' },
}

export interface HistorySettings {
  mode: HistoryMode
  grade: Grade
  level: Level
}
