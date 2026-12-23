import type { ThingData } from '../things'

/** Drickor i album 3. Reglerna för texterna står i ../things.ts. Ingen alkohol och ingen energidryck. */
export const DRINKS: ThingData[] = [
  {
    id: 'cocacola', group: 'drink', name: 'Coca-Cola', flag: '🇺🇸', color: '#d0121b',
    facts: { 'Kommer från': 'Atlanta, USA', 'Första året': '1886', Smakar: 'Cola' },
    funFacts: ['Coca-Cola såldes först på ett apotek!', 'Första året såldes bara ungefär nio glas om dagen.'],
  },
  {
    id: 'pepsi', group: 'drink', name: 'Pepsi', flag: '🇺🇸', color: '#1450a8',
    facts: { 'Kommer från': 'New Bern, USA', 'Första året': '1893', Smakar: 'Cola' },
    funFacts: ['Pepsi hittades på av apotekaren Caleb Bradham.', 'De första åren hette den "Brad\'s Drink" – Brads dricka! Namnet Pepsi-Cola kom 1898.'],
  },
  {
    id: 'fanta', group: 'drink', name: 'Fanta', flag: '🇩🇪', color: '#c75300',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '1940', Smakar: 'Apelsin' },
    funFacts: ['Namnet kommer från det tyska ordet för fantasi!', 'Fanta med apelsin gjordes först i Neapel i Italien 1955.'],
  },
  {
    id: 'sprite', group: 'drink', name: 'Sprite', flag: '🇺🇸', color: '#0b7d3b',
    facts: { 'Kommer från': 'USA', 'Första året': '1961', Smakar: 'Citron och lime' },
    funFacts: ['Innan den hette Sprite såldes den i Tyskland som "Fanta Klare Zitrone" – Fanta klar citron!'],
  },
  {
    id: 'sevenup', group: 'drink', name: '7UP', flag: '🇺🇸', color: '#13703a',
    facts: { 'Kommer från': 'St. Louis, USA', 'Första året': '1929', Smakar: 'Citron och lime' },
    funFacts: ['Först hette den "Bib-Label Lithiated Lemon-Lime Soda". Tur att de bytte till något kortare!'],
  },
  {
    id: 'zingo', group: 'drink', name: 'Zingo', flag: '🇸🇪', color: '#b85a00',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1962', Smakar: 'Apelsin' },
    funFacts: ['På 1970-talet fanns Zingo med smak av banan, choklad och päron!'],
  },
  {
    id: 'trocadero', group: 'drink', name: 'Trocadero', flag: '🇸🇪', color: '#8a3b12',
    facts: { 'Kommer från': 'Malmö, Sverige', 'Första året': '1953', Smakar: 'Äpple och apelsin' },
    funFacts: ['Trocadero kommer från Malmö i söder – men är så populär i norr att den kallas Norrlands nationaldryck!'],
  },
  {
    id: 'champis', group: 'drink', name: 'Champis', flag: '🇸🇪', color: '#8a6a10',
    facts: { 'Kommer från': 'Örebro, Sverige', 'Första året': '1918', Smakar: 'Sött och bubbligt' },
    funFacts: ['Receptet är hemligt!', 'Champis är en av Sveriges äldsta läsksorter och fyllde 100 år 2018.'],
  },
  {
    id: 'julmust', group: 'drink', name: 'Julmust', flag: '🇸🇪', color: '#7a1420',
    facts: { 'Kommer från': 'Örebro, Sverige', 'Första året': '1910', Smakar: 'Malt, humle och kryddor' },
    funFacts: ['Receptet är superhemligt – det sägs att bara tre personer kan det!', 'På våren säljs must igen, men då heter den påskmust.'],
  },
  {
    id: 'festis', group: 'drink', name: 'Festis', flag: '🇸🇪', color: '#c2410c',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1961', Smakar: 'Frukt, utan bubblor' },
    funFacts: ['De första förpackningarna såg ut som små pyramider!', 'När Festis var ny kostade den 33 öre.'],
  },
  {
    id: 'mer', group: 'drink', name: 'MER', flag: '🇸🇪', color: '#4d7a12',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1962', Smakar: 'Frukt, utan bubblor' },
    funFacts: ['MER finns i många smaker, till exempel päron, apelsin, jordgubb och lingon!'],
  },
  {
    id: 'pucko', group: 'drink', name: 'Pucko', flag: '🇸🇪', color: '#6b3a1c',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1954', Smakar: 'Chokladmjölk' },
    funFacts: ['Pucko har fått sitt namn från en glass som hette Choklad-puck!', 'Numera tillverkas Pucko i Danmark.'],
  },
  {
    id: 'oboy', group: 'drink', name: "O'boy", flag: '🇸🇪', color: '#1c4f9c',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1960', Smakar: 'Choklad' },
    funFacts: ["O'boy är ett pulver som man rör ut i mjölk – gott både varmt och kallt!"],
  },
  {
    id: 'loka', group: 'drink', name: 'Loka', flag: '🇸🇪', color: '#1f6f9e',
    facts: { 'Kommer från': 'Bergslagen, Sverige', 'Brunnen från': '1720', Smakar: 'Bubbligt vatten' },
    funFacts: ['Vattnet kommer från Loka brunn. Dit har folk rest för att må bra sedan 1720!', 'Loka med citron kom 1987 – den första med smak.'],
  },
]
