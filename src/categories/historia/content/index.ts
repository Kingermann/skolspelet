import { GRADES, type Grade } from '../../../game/grades'
import type { GradeContent } from '../types'
import { GRADE_4 } from './grade4'

/**
 * Innehållet i Historia, en fil per årskurs.
 *
 * Lgr22 anger bara vad som ska läras ut i åk 1–3 och 4–6, inte i vilken årskurs. För åk 4–6 finns
 * tre perioder (cirka 800–1500, 1500–1800 och 1800–1900) som vi har lagt en per årskurs. Resten av
 * fördelningen är vårt förslag. Årskurser som saknas här visas inte i spelet.
 */
export const CONTENT: Partial<Record<Grade, GradeContent>> = {
  4: GRADE_4,
}

export const HISTORY_GRADES: Grade[] = GRADES.filter((g) => CONTENT[g])

export function contentFor(grade: Grade): GradeContent {
  const content = CONTENT[grade]
  if (!content) throw new Error(`Historia saknar innehåll för årskurs ${grade}`)
  return content
}
