import { cardTarget } from '../game/constants'
import type { Mark } from '../game/useRoundFlow'

/**
 * Prickarna överst i en runda (grön = rätt direkt, gul = rätt på andra, orange = missad), och
 * hur nära man är ett nytt kort: "🃏 5/7" blir grönt när man har tillräckligt många rätt.
 */
export function Progress({ marks, index }: { marks: Mark[]; index: number }) {
  const right = marks.filter((m) => m === 'first').length
  const target = cardTarget(marks.length)
  const reached = right >= target
  return (
    <div className={`progress ${marks.length > 12 ? 'progress-many' : ''}`}>
      {marks.map((m, i) => (
        <span key={i} className={`dot dot-${m} ${i === index ? 'dot-current' : ''}`} />
      ))}
      <span
        className={`card-goal ${reached ? 'card-goal-reached' : ''}`}
        aria-label={reached ? 'Du har vunnit ett nytt kort!' : `${right} av ${target} rätt för ett nytt kort`}
      >
        🃏 {Math.min(right, target)}/{target}
      </span>
    </div>
  )
}
