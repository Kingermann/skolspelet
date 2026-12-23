import type { ComponentType } from 'react'
import * as medeltid from './medeltid'

/** Egna teckningar till sådant som saknar emoji. Id:t skrivs i `pic` i content/. viewBox 0 0 100 100. */
export const HISTORY_ART: Record<string, ComponentType> = {
  vikingaskepp: medeltid.Vikingaskepp,
  runsten: medeltid.Runsten,
  hjalm: medeltid.Hjalm,
  langhus: medeltid.Langhus,
  kogg: medeltid.Kogg,
  pergament: medeltid.Pergament,
}
