import type { ThingData } from '../things'

/** Coola maskiner i album 3. Reglerna för texterna står i ../things.ts. */
export const MACHINES: ThingData[] = [
  {
    id: 'gripen', group: 'machine', brand: 'Saab', name: 'JAS 39 Gripen', flag: '🇸🇪', color: '#46607a',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1988', Toppfart: 'över 2 000 km/h', 'Används till': 'Flygvapnet' },
    funFacts: ['JAS betyder jakt, attack och spaning – planet klarar alla tre!', 'Gripen kan starta och landa på en vanlig väg!'],
  },
  {
    id: 'blackbird', group: 'machine', brand: 'Lockheed', name: 'SR-71 Blackbird', flag: '🇺🇸', color: '#2f3346',
    facts: { 'Kommer från': 'USA', 'Första året': '1964', Toppfart: '3 529 km/h', 'Används till': 'Spana högt uppifrån' },
    funFacts: ['Rekordet från 1976 är mer än tre gånger så snabbt som ljudet!', 'Planet blev så varmt av farten att det växte flera centimeter i luften!'],
  },
  {
    id: 'concorde', group: 'machine', name: 'Concorde', flag: '🇫🇷', color: '#24569e',
    facts: { 'Kommer från': 'Frankrike och England', 'Första året': '1969', Toppfart: 'ca 2 180 km/h', 'Används till': 'Flög passagerare' },
    funFacts: ['Concorde flög från New York till London på under 3 timmar!', 'I luften blev planet så varmt att det blev upp till 25 cm längre!'],
  },
  {
    id: 'a380', group: 'machine', brand: 'Airbus', name: 'A380', flag: '🇪🇺', color: '#b8501a',
    facts: { 'Kommer från': 'Europa', 'Första året': '2005', Längd: '72,7 meter', 'Används till': 'Flyga passagerare' },
    funFacts: ['A380 är världens största passagerarplan och har två våningar!', 'Det får ta upp till 853 personer – som en hel skola!'],
  },
  {
    id: 'saturnv', icon: '🚀', group: 'machine', brand: 'NASA', name: 'Saturn V', flag: '🇺🇸', color: '#b03228',
    facts: { 'Kommer från': 'USA', 'Första året': '1967', Längd: '111 meter', Toppfart: 'ca 39 000 km/h', 'Används till': 'Åka till månen' },
    funFacts: ['Saturn V tog de första människorna till månen, år 1969!', 'Full med bränsle vägde raketen lika mycket som 400 elefanter!'],
  },
  {
    id: 'monstertruck', icon: '🛻', group: 'machine', name: 'Monstertruck', flag: '🇺🇸', color: '#6a2bd0',
    facts: { 'Kommer från': 'USA', 'Första året': '1975', Toppfart: 'rekord: ca 164 km/h', 'Används till': 'Hoppa och krossa bilar' },
    funFacts: ['En av de första monstertruckarna hette Bigfoot, som betyder "Storfot"!', 'En Bigfoot har haft hjul som var 3 meter höga – som en basketkorg!'],
  },
  {
    id: 'formel1', icon: '🏎️', group: 'machine', name: 'Formel 1-bil', flag: '🏁', color: '#0f7f78',
    facts: { 'Första året': '1950', Toppfart: 'rekord: ca 372 km/h', 'Används till': 'Tävla på racerbana' },
    funFacts: ['Det snabbaste däckbytet någonsin tog 1,80 sekunder – för alla fyra hjulen!', 'Första VM-loppet kördes på Silverstone i England.'],
  },
  {
    id: 'gruvtruck', icon: '🚚', group: 'machine', brand: 'BelAZ', name: 'Gruvtruck 75710', flag: '🇧🇾', color: '#a06a00',
    facts: { 'Kommer från': 'Belarus', 'Första året': '2013', Längd: '20,6 meter', Toppfart: 'ca 60 km/h', 'Används till': 'Köra sten i gruvor' },
    funFacts: ['Den kan lasta 450 ton – mer än vad den själv väger!', 'Trucken är över 8 meter hög, ungefär som ett hus med tre våningar!'],
  },
  {
    id: 'bagger', icon: '🏗️', group: 'machine', name: 'Bagger 288', flag: '🇩🇪', color: '#b83524',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '1978', Längd: '220 meter', Toppfart: '0,6 km/h', 'Används till': 'Gräva fram kol' },
    funFacts: ['Bagger 288 är längre än två fotbollsplaner!', 'År 2001 körde den 22 km till en ny gruva. Det tog tre veckor!'],
  },
  {
    id: 'shinkansen', icon: '🚄', group: 'machine', name: 'Shinkansen', flag: '🇯🇵', color: '#1f5fc4',
    facts: { 'Kommer från': 'Japan', 'Första året': '1964', Toppfart: '320 km/h', 'Används till': 'Resa snabbt med tåg' },
    funFacts: ['En av tågmodellerna fick sin spetsiga nos efter kungsfiskarens näbb!', 'År 2016 var tågen i snitt bara 24 sekunder sena!'],
  },
  {
    id: 'ubat', icon: '🌊', group: 'machine', name: 'Ubåt', flag: '🇬🇧', color: '#b5301f',
    facts: { 'Kommer från': 'England', 'Första året': '1620', 'Används till': 'Åka under vattnet' },
    funFacts: ['Den första ubåten testades i London och drevs av folk som rodde!', 'En ubåt släpper in vatten i tankar för att sjunka och blåser ut det för att komma upp.'],
  },
  {
    id: 'oden', icon: '🚢', group: 'machine', name: 'Isbrytaren Oden', flag: '🇸🇪', color: '#1d4f91',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1988', Längd: '108 meter', Toppfart: '16 knop (30 km/h)', 'Används till': 'Bryta is och forska' },
    funFacts: ['Oden kan bryta is som är nästan två meter tjock!', 'År 1991 tog sig Oden ända till Nordpolen!'],
  },
]
