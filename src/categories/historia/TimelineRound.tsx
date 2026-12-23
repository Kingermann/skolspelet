import { useState } from 'react'
import { Progress } from '../../components/Progress'
import { RoundHeader } from '../../components/RoundHeader'
import { ReadAloud } from '../../components/ReadAloud'
import { useGameSettings } from '../../game/gameSettings'
import { nextKey, useKeyDown } from '../../game/keyboard'
import { LEVEL_STYLE } from '../../game/levels'
import { sounds } from '../../game/sound'
import { useRoundFlow, type RoundFlow } from '../../game/useRoundFlow'
import type { RoundSummary } from '../types'
import { Picture } from './Picture'
import { makeTimelineRound, rightSlots, timelinePractice, whenText, type Slot, type TimelineItem } from './round'
import type { HistorySettings } from './settings'
import type { TimelineEvent } from './types'

interface Props {
  settings: HistorySettings
  onFinish: (firstTryCorrect: number, total: number, summary?: RoundSummary) => void
  onQuit: () => void
}

/** Tidslinjen: tryck på sakerna i ordning, äldst först, så hamnar de på tidslinjen. */
export function TimelineRound({ settings, onFinish, onQuit }: Props) {
  const { grade, level } = settings
  const { roundLength } = useGameSettings()
  const flow = useRoundFlow<TimelineItem>({
    makeItems: () => makeTimelineRound(grade, level, roundLength),
    autoAdvance: false,
    onFinish: (first, total, marks, items) => onFinish(first, total, { practiceMore: timelinePractice(items, marks) }),
  })

  return (
    <div className="screen round">
      <RoundHeader onQuit={onQuit}>
        <span className="chip">⏳ Åk {grade}</span>
        <span className="chip">{LEVEL_STYLE[level].label}</span>
      </RoundHeader>
      <Progress marks={flow.marks} index={flow.index} />
      <TimelineTask key={flow.index} flow={flow} />
    </div>
  )
}

function TimelineTask({ flow }: { flow: RoundFlow<TimelineItem> }) {
  const { phase, done, message, streak } = flow
  const { events, shuffled } = flow.item
  const [slots, setSlots] = useState<Slot[]>(() => events.map(() => null))
  /** Platser som var rätt vid första försöket – de sitter fast. */
  const [locked, setLocked] = useState<boolean[]>(() => events.map(() => false))
  const left = shuffled.filter((e) => !slots.includes(e))
  const shown = done ? events : slots

  function place(e: TimelineEvent) {
    const free = slots.indexOf(null)
    if (done || free < 0) return
    sounds.tap()
    setSlots(slots.map((s, i) => (i === free ? e : s)))
  }

  function remove(index: number) {
    if (done || locked[index] || !slots[index]) return
    sounds.tap()
    setSlots(slots.map((s, i) => (i === index ? null : s)))
  }

  function check() {
    const right = rightSlots(slots, events)
    if (right.every(Boolean)) {
      flow.correct()
      return
    }
    // De som ligger rätt stannar, resten åker tillbaka.
    setLocked(right)
    setSlots(slots.map((s, i) => (right[i] ? s : null)))
    flow.wrong('Inte riktigt 🤔 Flytta de andra!', 'Så här är det:')
  }

  // Tangentbord på datorn: Enter = Nästa.
  useKeyDown((e) => {
    nextKey(e, done, flow.advance)
  })

  return (
    <>
      <div className={`card timeline-card phase-${phase}`}>
        <div className="timeline-title">
          <span>Tryck i rätt ordning, äldst först!</span>
          {!done && <ReadAloud text={`Vad hände först? ${shuffled.map((e) => e.text).join('. ')}.`} />}
        </div>
        <ol className="timeline">
          {shown.map((e, i) => (
            <li key={i}>
              <button
                className={`timeline-slot ${e ? 'timeline-filled' : ''} ${locked[i] || done ? 'timeline-locked' : ''}`}
                disabled={!e || locked[i] || done}
                aria-label={e ? `${e.text}. ${done || locked[i] ? '' : 'Tryck för att ta bort'}` : `Plats ${i + 1}`}
                onClick={() => remove(i)}
              >
                {e ? (
                  <>
                    <Picture pic={e.pic} small />
                    <span className="timeline-text">
                      {e.text}
                      {done && <strong>{whenText(e)}</strong>}
                    </span>
                    {locked[i] && !done && <span aria-hidden>✅</span>}
                  </>
                ) : (
                  <span className="timeline-empty">{i === 0 ? 'Äldst' : i === events.length - 1 ? 'Yngst' : i + 1}</span>
                )}
              </button>
            </li>
          ))}
        </ol>
        {message && <div className="message history-message">{message}</div>}
        {phase === 'correct' && streak >= 2 && <div className="streak">🔥 {streak} rätt i rad!</div>}
      </div>

      <div className="answer-area">
        {!done && left.length > 0 && (
          <div className="timeline-tray">
            {left.map((e) => (
              <button key={e.text} className="choice timeline-option" onClick={() => place(e)}>
                <Picture pic={e.pic} small />
                <span>{e.text}</span>
              </button>
            ))}
          </div>
        )}
        {!done && left.length === 0 && (
          <button className="big-btn primary" onClick={check}>
            Klar! ✓
          </button>
        )}
        {done && (
          <button className="big-btn primary" onClick={flow.advance}>
            Nästa ➜
          </button>
        )}
      </div>
    </>
  )
}
