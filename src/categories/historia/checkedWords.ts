import { WORDS_1 } from './content/grade1.words'
import { WORDS_2 } from './content/grade2.words'
import { WORDS_3 } from './content/grade3.words'
import { WORDS_4 } from './content/grade4.words'
import { WORDS_5 } from './content/grade5.words'
import { WORDS_6 } from './content/grade6.words'

/** Namn och ovanliga ord som saknas i ordlistan, en fil per årskurs. Bara för testet. */
export const CHECKED_WORDS = new Set<string>([
  ...WORDS_1,
  ...WORDS_2,
  ...WORDS_3,
  ...WORDS_4,
  ...WORDS_5,
  ...WORDS_6,
])
