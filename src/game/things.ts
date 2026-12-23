/**
 * Sakkort – album 3: superbilar, bilar, drickor, glass och godis, dinosaurier och coola maskiner.
 * Framsidan är en egen teckning (components/art/things/) med märket som vanlig text, baksidan fakta.
 *
 * Märkena är skyddade: rita aldrig av en logotyp och lägg inte in foton – spelet är publikt.
 *
 * Nytt kort: skriv in det i filen för sin sort i mappen things/ och rita en bild med samma id i components/art/things/index.ts.
 * Testerna kollar att bilden finns och att texterna får plats.
 */

import { CARS } from './things/cars'
import { DINOS } from './things/dinos'
import { DRINKS } from './things/drinks'
import { MACHINES } from './things/machines'
import { SUPERCARS } from './things/supercars'
import { SWEETS } from './things/sweets'

/** Vilken sorts kort det är – styr bakgrunden, ramen och vilken sektion i albumet det hamnar i. */
export type ThingGroup = 'supercar' | 'car' | 'drink' | 'sweet' | 'dino' | 'machine'

export const THING_GROUPS: Record<ThingGroup, { name: string; icon: string; newLabel: string }> = {
  supercar: { name: 'Superbil', icon: '🏎️', newLabel: 'WOW, en superbil!' },
  car: { name: 'Bil', icon: '🚗', newLabel: 'Ny bil!' },
  drink: { name: 'Dricka', icon: '🥤', newLabel: 'Ny dricka!' },
  sweet: { name: 'Glass och godis', icon: '🍦', newLabel: 'Nytt gott kort!' },
  dino: { name: 'Urtidsdjur', icon: '🦖', newLabel: 'Nytt dinosauriekort!' },
  machine: { name: 'Cool maskin', icon: '✈️', newLabel: 'Ny cool maskin!' },
}

/** Raderna på baksidan. De som saknas visas inte. */
export type FactLabel =
  | 'Kommer från'
  | 'Första året'
  /** Loka: brunnen är gammal, men året då vattnet började säljas på flaska har vi inte hittat. */
  | 'Brunnen från'
  | 'Toppfart'
  | 'Hästkrafter'
  | '0–100 km/h'
  | 'Smakar'
  | 'Levde för'
  | 'Längd'
  | 'Vikt'
  | 'Åt'
  | 'Namnet betyder'
  | 'Används till'

export interface ThingSticker {
  kind: 'thing'
  id: string
  group: ThingGroup
  /** Namnet längst ner på kortet, t.ex. "XC90". Högst 18 tecken. `\u00AD` = här får ett långt namn delas på små kort. */
  name: string
  /** Märket överst på kortet, t.ex. "Volvo" – bara om det inte redan är namnet. */
  brand?: string
  /** Landets flagga. */
  flag?: string
  /** Egen ikon på baksidan, om sortens ikon inte passar (t.ex. ubåten bland maskinerna). */
  icon?: string
  /** Rubrikfältet på baksidan. Vit text ska synas på färgen. */
  color: string
  /** Fakta, i den ordning de visas. Högst 24 tecken var. */
  facts: Partial<Record<FactLabel, string>>
  /** En eller två roliga saker, skrivna så att ett barn förstår. Högst 110 tecken var. */
  funFacts: string[]
}

export type ThingData = Omit<ThingSticker, 'kind'>

export const THINGS_3: ThingSticker[] = [...SUPERCARS, ...CARS, ...DRINKS, ...SWEETS, ...DINOS, ...MACHINES].map((t) => ({
  ...t,
  kind: 'thing' as const,
}))
