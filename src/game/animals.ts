/**
 * Djurkort – från album 2. Framsidan är en bild på djuret mot en bakgrund som visar var det bor,
 * baksidan har fakta. Bilderna ligger i public/animals/ (Noto Emoji 3D, Apache 2.0 – se KALLA.txt).
 *
 * Nytt djur: lägg en bild i public/animals/ (gärna 384 × 384 px, genomskinlig bakgrund),
 * och skriv in djuret nedan. Testerna kollar att namnet är stavat rätt och att bilden finns.
 * Siffrorna är ungefärliga och skrivna "upp till …" – djur blir olika stora.
 */

/** Var djuret bor – styr bakgrunden på kortet. */
export type Habitat = 'savann' | 'djungel' | 'skog' | 'flod' | 'hav' | 'is'

export const HABITATS: Record<Habitat, { name: string; icon: string }> = {
  savann: { name: 'Savann', icon: '🌾' },
  djungel: { name: 'Djungel', icon: '🌴' },
  skog: { name: 'Skog', icon: '🌲' },
  flod: { name: 'Floder', icon: '🏞️' },
  hav: { name: 'Hav', icon: '🌊' },
  is: { name: 'Is', icon: '🧊' },
}

export interface AnimalFacts {
  /** Världsdel och miljö, t.ex. "Afrika, på savannen". Högst 34 tecken. */
  livesIn: string
  /** Högst 34 tecken. */
  eats: string
  /** T.ex. "upp till 250 kg". */
  weight: string
  /** Hur gammalt djuret kan bli, t.ex. "ca 15 år". */
  lifespan: string
  /** Snabbaste fart, om den är kul att veta. */
  speed?: { how: 'springer' | 'simmar' | 'flyger' | 'dyker'; kmh: number }
  /** En rolig sak, skriven så att ett barn förstår. Högst 120 tecken. */
  funFact: string
}

export interface AnimalSticker {
  kind: 'animal'
  id: string
  name: string
  /** Filnamn i public/animals/. */
  image: string
  habitat: Habitat
  facts: AnimalFacts
}

type AnimalData = Omit<AnimalSticker, 'kind' | 'image'>

const animal = (a: AnimalData): AnimalSticker => ({ kind: 'animal', image: `${a.id}.png`, ...a })

/** Vilda djur i album 2. */
export const ANIMALS_2: AnimalSticker[] = (
  [
    {
      id: 'tiger',
      name: 'Tiger',
      habitat: 'djungel',
      facts: {
        livesIn: 'Asien, i skog och djungel',
        eats: 'Kött – hjortar och vildsvin',
        weight: 'upp till 300 kg',
        lifespan: 'ca 15 år',
        speed: { how: 'springer', kmh: 60 },
        funFact: 'Tigern är världens största kattdjur. Den älskar att bada!',
      },
    },
    {
      id: 'lejon',
      name: 'Lejon',
      habitat: 'savann',
      facts: {
        livesIn: 'Afrika, på savannen',
        eats: 'Kött – zebror och antiloper',
        weight: 'upp till 250 kg',
        lifespan: 'ca 15 år',
        speed: { how: 'springer', kmh: 75 },
        funFact: 'Ett lejons vrål hörs åtta kilometer bort.',
      },
    },
    {
      id: 'panda',
      name: 'Panda',
      habitat: 'skog',
      facts: {
        livesIn: 'Kina, i bergsskogar',
        eats: 'Nästan bara bambu',
        weight: 'upp till 150 kg',
        lifespan: 'ca 20 år',
        funFact: 'En panda äter bambu ungefär tolv timmar om dagen.',
      },
    },
    {
      id: 'krokodil',
      name: 'Krokodil',
      habitat: 'flod',
      facts: {
        livesIn: 'Varma länder, i floder och träsk',
        eats: 'Fisk, fåglar och större djur',
        weight: 'upp till 1 000 kg',
        lifespan: 'ca 70 år',
        speed: { how: 'simmar', kmh: 25 },
        funFact: 'Krokodilen kan hålla andan under vattnet i mer än en timme.',
      },
    },
    {
      id: 'elefant',
      name: 'Elefant',
      habitat: 'savann',
      facts: {
        livesIn: 'Afrika och Asien',
        eats: 'Gräs, löv, bark och frukt',
        weight: 'upp till 6 000 kg',
        lifespan: 'ca 65 år',
        speed: { how: 'springer', kmh: 25 },
        funFact: 'Elefanten är världens största landdjur. Snabeln är både näsa och hand!',
      },
    },
    {
      id: 'noshorning',
      name: 'Noshörning',
      habitat: 'savann',
      facts: {
        livesIn: 'Afrika och Asien',
        eats: 'Gräs och löv',
        weight: 'upp till 3 000 kg',
        lifespan: 'ca 40 år',
        speed: { how: 'springer', kmh: 50 },
        funFact: 'Hornet är gjort av samma ämne som dina naglar och ditt hår.',
      },
    },
    {
      id: 'giraff',
      name: 'Giraff',
      habitat: 'savann',
      facts: {
        livesIn: 'Afrika, på savannen',
        eats: 'Löv från höga träd',
        weight: 'upp till 1 900 kg',
        lifespan: 'ca 25 år',
        speed: { how: 'springer', kmh: 55 },
        funFact: 'Giraffen är världens högsta djur – nästan sex meter. Tungan är nästan en halv meter lång!',
      },
    },
    {
      id: 'zebra',
      name: 'Zebra',
      habitat: 'savann',
      facts: {
        livesIn: 'Afrika, på savannen',
        eats: 'Gräs',
        weight: 'upp till 400 kg',
        lifespan: 'ca 25 år',
        speed: { how: 'springer', kmh: 65 },
        funFact: 'Ränderna förvirrar flugor, så att de har svårt att landa på zebran.',
      },
    },
    {
      id: 'gorilla',
      name: 'Gorilla',
      habitat: 'djungel',
      facts: {
        livesIn: 'Afrika, i regnskogen',
        eats: 'Blad, stjälkar och frukt',
        weight: 'upp till 200 kg',
        lifespan: 'ca 40 år',
        funFact: 'Gorillan är världens största apa. Varje kväll bygger den en ny säng av blad.',
      },
    },
    {
      id: 'flodhast',
      name: 'Flodhäst',
      habitat: 'flod',
      facts: {
        livesIn: 'Afrika, i floder och sjöar',
        eats: 'Gräs, som den äter på natten',
        weight: 'upp till 3 000 kg',
        lifespan: 'ca 40 år',
        speed: { how: 'springer', kmh: 30 },
        funFact: 'Flodhästen kan inte simma – den går på botten och studsar fram under vattnet.',
      },
    },
    {
      id: 'isbjorn',
      name: 'Isbjörn',
      habitat: 'is',
      facts: {
        livesIn: 'Arktis, på havsisen',
        eats: 'Sälar',
        weight: 'upp till 700 kg',
        lifespan: 'ca 25 år',
        speed: { how: 'simmar', kmh: 6 },
        funFact: 'Pälsen ser vit ut, men huden under är svart – den fångar solens värme.',
      },
    },
    {
      id: 'vithaj',
      name: 'Vithaj',
      habitat: 'hav',
      facts: {
        livesIn: 'Haven runt nästan hela jorden',
        eats: 'Fisk och sälar',
        weight: 'upp till 2 000 kg',
        lifespan: 'ca 70 år',
        speed: { how: 'simmar', kmh: 40 },
        funFact: 'Hajen får nya tänder hela livet. När en tand lossnar växer en ny fram.',
      },
    },
    {
      id: 'blaval',
      name: 'Blåval',
      habitat: 'hav',
      facts: {
        livesIn: 'Alla världens hav',
        eats: 'Krill – små räkliknande djur',
        weight: 'upp till 150 000 kg',
        lifespan: 'ca 80 år',
        speed: { how: 'simmar', kmh: 30 },
        funFact: 'Blåvalen är det största djuret som någonsin har funnits – större än alla dinosaurier!',
      },
    },
    {
      id: 'kanguru',
      name: 'Känguru',
      habitat: 'savann',
      facts: {
        livesIn: 'Australien, på gräsmarker',
        eats: 'Gräs',
        weight: 'upp till 90 kg',
        lifespan: 'ca 12 år',
        speed: { how: 'springer', kmh: 55 },
        funFact: 'Kängurun hoppar åtta meter i ett enda skutt. Ungen bor i mammans pung.',
      },
    },
    {
      id: 'gepard',
      name: 'Gepard',
      habitat: 'savann',
      facts: {
        livesIn: 'Afrika, på savannen',
        eats: 'Gaseller och antiloper',
        weight: 'upp till 70 kg',
        lifespan: 'ca 12 år',
        speed: { how: 'springer', kmh: 100 },
        funFact: 'Geparden är världens snabbaste landdjur – nästan lika snabb som en bil på motorvägen!',
      },
    },
    {
      id: 'varg',
      name: 'Varg',
      habitat: 'skog',
      facts: {
        livesIn: 'Europa, Asien och Nordamerika',
        eats: 'Älg, rådjur och hjortar',
        weight: 'upp till 80 kg',
        lifespan: 'ca 8 år',
        speed: { how: 'springer', kmh: 60 },
        funFact: 'Vargar lever i flock och ylar för att hitta varandra. Det finns vargar i Sverige!',
      },
    },
    {
      id: 'havsorn',
      name: 'Havsörn',
      habitat: 'skog',
      facts: {
        livesIn: 'Europa och Asien, vid kust och sjö',
        eats: 'Fisk och sjöfåglar',
        weight: 'upp till 7 kg',
        lifespan: 'ca 25 år',
        funFact: 'Havsörnen är Sveriges största rovfågel. Vingarna är över två meter breda!',
      },
    },
    {
      id: 'blackfisk',
      name: 'Bläckfisk',
      habitat: 'hav',
      facts: {
        livesIn: 'Alla världens hav',
        eats: 'Krabbor, musslor och fisk',
        weight: 'upp till 10 kg',
        lifespan: 'bara 1–2 år',
        funFact: 'Bläckfisken har tre hjärtan, blått blod och kan byta färg på ett ögonblick.',
      },
    },
  ] satisfies AnimalData[]
).map(animal)
