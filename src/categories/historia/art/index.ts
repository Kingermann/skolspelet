import type { ComponentType } from 'react'
import * as grade1 from './grade1'
import * as grade2 from './grade2'
import * as grade3 from './grade3'
import * as grade4 from './grade4'
import * as grade5 from './grade5'
import * as grade6 from './grade6'

/** Egna teckningar till sådant som saknar emoji, en fil per årskurs. Id:t skrivs i `pic` i content/. viewBox 0 0 100 100. */
export const HISTORY_ART: Record<string, ComponentType> = {
  griffeltavla: grade1.Griffeltavla,
  vedspis: grade1.Vedspis,
  fotogenlampa: grade1.Fotogenlampa,
  flintyxa: grade2.Flintyxa,
  jagarhydda: grade2.Jagarhydda,
  stengrav: grade2.Stengrav,
  hallristning: grade3.Hallristning,
  bronslur: grade3.Bronslur,
  jarnugn: grade3.Jarnugn,
  vikingaskepp: grade4.Vikingaskepp,
  runsten: grade4.Runsten,
  hjalm: grade4.Hjalm,
  langhus: grade4.Langhus,
  kogg: grade4.Kogg,
  pergament: grade4.Pergament,
  regalskepp: grade5.Regalskepp,
  tryckpress: grade5.Tryckpress,
  vaxsigill: grade5.Vaxsigill,
  angmaskin: grade6.Angmaskin,
  spinnmaskin: grade6.Spinnmaskin,
  amerikakoffert: grade6.Amerikakoffert,
}
