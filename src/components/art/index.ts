import type { ComponentType } from 'react'
import { AquamanTrident, BatmanBelt, FlashBolts, JinuGat, MiraSneakers, RumiMicrophone, SupergirlCat, SupermanCape, WonderWomanLasso, ZoeyNotebook } from './dc-kpop'
import { BoneAndCollar, FlyingSkis, Handbag, MoneyPile, PolkaDotBow, SailorHat, Spaceship626, SteamboatWheel, ThreeCaps, UkuleleAndCamera } from './disney'
import { HulkFist } from './hulk'
import { Chimichanga, FlyingShield, IronGauntlet, PottedSapling, SpiderWeb, StormHammer, WidowSpider } from './marvel'
import { AmyHammer, BigFishing, CreamEars, EggmanRobot, KnucklesEmerald, RougeTreasure, ShadowRocketShoes, SilverTelekinesis, SonicSneakers, TailsPropeller } from './sonic'

/**
 * Vilken tecknad bild som hör till vilken seriefigur (id i characters.ts).
 * Reglerna för bilderna står i ../CharacterArt.tsx. Figurer som saknas här visar sin symbol.
 */
export const CHARACTER_ART: Record<string, ComponentType> = {
  superman: SupermanCape,
  batman: BatmanBelt,
  wonderwoman: WonderWomanLasso,
  flash: FlashBolts,
  aquaman: AquamanTrident,
  supergirl: SupergirlCat,
  rumi: RumiMicrophone,
  mira: MiraSneakers,
  zoey: ZoeyNotebook,
  jinu: JinuGat,
  musse: SteamboatWheel,
  mimmi: PolkaDotBow,
  kalle: SailorHat,
  kajsa: Handbag,
  langben: FlyingSkis,
  pluto: BoneAndCollar,
  joakim: MoneyPile,
  knattarna: ThreeCaps,
  stitch: Spaceship626,
  lilo: UkuleleAndCamera,
  hulken: HulkFist,
  spindelmannen: SpiderWeb,
  ironman: IronGauntlet,
  captainamerica: FlyingShield,
  thor: StormHammer,
  deadpool: Chimichanga,
  blackwidow: WidowSpider,
  groot: PottedSapling,
  sonic: SonicSneakers,
  tails: TailsPropeller,
  knuckles: KnucklesEmerald,
  amy: AmyHammer,
  shadow: ShadowRocketShoes,
  cream: CreamEars,
  silver: SilverTelekinesis,
  rouge: RougeTreasure,
  big: BigFishing,
  eggman: EggmanRobot,
}

/** Finns det en tecknad bild för figuren? */
export const hasCharacterArt = (id: string) => id in CHARACTER_ART
