import { useState } from 'react'
import { Progress } from '../../components/Progress'
import { RoundHeader } from '../../components/RoundHeader'
import { ReadAloud } from '../../components/ReadAloud'
import { useGameSettings } from '../../game/gameSettings'
import { choiceKey, nextKey, useKeyDown } from '../../game/keyboard'
import { LEVEL_STYLE } from '../../game/levels'
import { randomOf } from '../../game/random'
import { useRoundFlow, type RoundFlow } from '../../game/useRoundFlow'
import type { RoundSummary } from '../types'
import { Picture } from './Picture'
import { makeQuizRound, quizPractice, type QuizItem } from './round'
import type { HistorySettings } from './settings'

interface Props {
  settings: HistorySettings
  onFinish: (firstTryCorrect: number, total: number, summary?: RoundSummary) => void
  onQuit: () => void
}

const RETRY = ['Inte riktigt 🤔 Försök igen!', 'Nästan! Ett försök till 💪', 'Nej – tänk efter en gång till! 🍀']

/** Quiz: en fråga med fyra svar. Efteråt visas "Visste du?" och man trycker själv på Nästa. */
export function QuizRound({ settings, onFinish, onQuit }: Props) {
  const { grade, level } = settings
  const { roundLength } = useGameSettings()
  const flow = useRoundFlow<QuizItem>({
    makeItems: () => makeQuizRound(grade, level, roundLength),
    autoAdvance: false,
    onFinish: (first, total, marks, items) => onFinish(first, total, { practiceMore: quizPractice(items, marks) }),
  })

  return (
    <div className="screen round">
      <RoundHeader onQuit={onQuit}>
        <span className="chip">🏰 Åk {grade}</span>
        <span className="chip">{LEVEL_STYLE[level].label}</span>
      </RoundHeader>
      <Progress marks={flow.marks} index={flow.index} />
      <QuizQuestionView key={flow.index} flow={flow} />
    </div>
  )
}

function QuizQuestionView({ flow }: { flow: RoundFlow<QuizItem> }) {
  const { phase, done, message, streak, attempts } = flow
  const { question, options } = flow.item
  const [picked, setPicked] = useState<string[]>([])

  function choose(option: string) {
    if (done || picked.includes(option)) return
    if (option === question.answer) {
      flow.correct()
      return
    }
    setPicked((p) => [...p, option])
    flow.wrong(randomOf(RETRY), 'Så här är det:')
  }

  // Tangentbord på datorn: 1–4 väljer alternativ, Enter = Nästa.
  useKeyDown((e) => {
    if (!nextKey(e, done, flow.advance)) choiceKey(e, options, choose)
  })

  return (
    <>
      <div className={`card history-card phase-${phase}`} key={attempts}>
        <Picture pic={question.pic} />
        <div className="history-question">{question.q}</div>
        {!done && <ReadAloud text={`${question.q} ${options.join('. ')}.`} />}
        {message && <div className="message history-message">{message}</div>}
        {phase === 'correct' && streak >= 2 && <div className="streak">🔥 {streak} rätt i rad!</div>}
      </div>

      {done && (
        <div className="history-fact">
          <div>
            <strong>💡 Visste du?</strong>
            <p>{question.fact}</p>
          </div>
          <ReadAloud text={`${question.answer}. ${question.fact}`} />
        </div>
      )}

      <div className="answer-area">
        <div className="history-options">
          {options
            // När frågan är klar visas bara rätt svar, så att "Visste du?" får plats.
            .filter((o) => !done || o === question.answer)
            .map((o) => {
              const wrong = picked.includes(o)
              return (
                <button
                  key={o}
                  className={`choice history-option ${wrong ? 'choice-gone' : ''} ${done ? 'choice-right' : ''}`}
                  disabled={wrong || done}
                  onClick={() => choose(o)}
                >
                  {o}
                </button>
              )
            })}
        </div>
        {done && (
          <button className="big-btn primary" onClick={flow.advance}>
            Nästa ➜
          </button>
        )}
      </div>
    </>
  )
}
