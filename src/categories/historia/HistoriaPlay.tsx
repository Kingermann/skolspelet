import type { RoundSummary } from '../types'
import { QuizRound } from './QuizRound'
import { TimelineRound } from './TimelineRound'
import type { HistorySettings } from './settings'

interface Props {
  settings: HistorySettings
  onFinish: (firstTryCorrect: number, total: number, summary?: RoundSummary) => void
  onQuit: () => void
}

/** Startar rätt spelläge. */
export function HistoriaPlay(props: Props) {
  return props.settings.mode === 'quiz' ? <QuizRound {...props} /> : <TimelineRound {...props} />
}
