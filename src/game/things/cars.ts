import type { ThingData } from '../things'

/** Bilar i album 3. Reglerna för texterna står i ../things.ts. */
export const CARS: ThingData[] = [
  {
    id: 'model3', group: 'car', brand: 'Tesla', name: 'Model 3', flag: '🇺🇸', color: '#4a5568',
    facts: { 'Kommer från': 'USA', 'Första året': '2017', Toppfart: 'upp till 262 km/h', Hästkrafter: 'upp till 460', '0–100 km/h': 'från 3,1 sekunder' },
    funFacts: ['Model 3 går bara på el – det finns inget avgasrör!', 'De första 30 bilarna gick till folk som jobbade på Tesla.'],
  },
  {
    id: 'xc90', group: 'car', brand: 'Volvo', name: 'XC90', flag: '🇸🇪', color: '#1f4e79',
    facts: { 'Kommer från': 'Sverige', 'Första året': '2002', Toppfart: '180 km/h', Hästkrafter: 'upp till 455', '0–100 km/h': '5,4 sekunder' },
    funFacts: ['XC90 har plats för upp till sju personer!', 'Volvo betyder "jag rullar" på latin.'],
  },
  {
    id: 'etype', group: 'car', brand: 'Jaguar', name: 'E-Type', flag: '🇬🇧', color: '#1f5c3d',
    facts: { 'Kommer från': 'England', 'Första året': '1961', Toppfart: 'ca 240 km/h', Hästkrafter: '265', '0–100 km/h': 'ca 7 sekunder' },
    funFacts: ['E-Type har röstats fram som världens vackraste bil!', 'Motorhuven är så lång att den är nästan halva bilen.'],
  },
  {
    id: 'taycan', group: 'car', brand: 'Porsche', name: 'Taycan', flag: '🇩🇪', color: '#a8437f',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '2019', Toppfart: '260 km/h', Hästkrafter: 'upp till 761', '0–100 km/h': 'från 2,8 sekunder' },
    funFacts: ['Taycan betyder ungefär "livlig ung häst"!', 'Taycan är Porsches första elsportbil.'],
  },
  {
    id: 'm3', group: 'car', brand: 'BMW', name: 'M3', flag: '🇩🇪', color: '#1f7a3a',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '1986', Toppfart: '250 km/h', Hästkrafter: 'upp till 510', '0–100 km/h': '3,9 sekunder' },
    funFacts: ['Första M3:an byggdes för att BMW skulle få tävla med den på racerbanan!'],
  },
  {
    id: 'etrongt', group: 'car', brand: 'Audi', name: 'e-tron GT', flag: '🇩🇪', color: '#4e5d6e',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '2021', Toppfart: 'upp till 250 km/h', Hästkrafter: 'upp till 646', '0–100 km/h': 'från 3,3 sekunder' },
    funFacts: ['Elbilar är tysta, så Audi hittade på ett eget ljud – med hjälp av ett tre meter långt plaströr!'],
  },
  {
    id: 'mustang', group: 'car', brand: 'Ford', name: 'Mustang', flag: '🇺🇸', color: '#9a6200',
    facts: { 'Kommer från': 'USA', 'Första året': '1964', Toppfart: 'upp till 250 km/h', Hästkrafter: 'upp till 450' },
    funFacts: ['Första dagen den såldes köpte ungefär 22 000 personer en Mustang!', 'En mustang är en vild häst i Amerika.'],
  },
  {
    id: 'bubbla', group: 'car', brand: 'Volkswagen', name: 'Bubbla', flag: '🇩🇪', color: '#1d7f7b',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '1938', Toppfart: 'ca 100 km/h', Hästkrafter: 'ca 25' },
    funFacts: ['Bubblan har motorn bak och bagageutrymmet fram!', 'Det byggdes över 21 miljoner Bubblor – den sista 2003.'],
  },
  {
    id: 'mini', group: 'car', name: 'Mini Cooper', flag: '🇬🇧', color: '#b01c21',
    facts: { 'Kommer från': 'England', 'Första året': '1961', Toppfart: 'ca 135 km/h', Hästkrafter: '55', Längd: 'ca 3 meter' },
    funFacts: ['Lilla Mini vann det stora Monte Carlo-rallyt 1964!'],
  },
  {
    id: 'fiat500', group: 'car', brand: 'Fiat', name: '500', flag: '🇮🇹', color: '#8f6a1c',
    facts: { 'Kommer från': 'Italien', 'Första året': '1957', Toppfart: 'ca 85 km/h', Hästkrafter: '13', Längd: 'knappt 3 meter' },
    funFacts: ['På italienska heter den Cinquecento – det betyder 500!', 'En LaFerrari har lika många hästkrafter som 74 små Fiat 500.'],
  },
  {
    id: 'wrangler', group: 'car', brand: 'Jeep', name: 'Wrangler', flag: '🇺🇸', color: '#a84c08',
    facts: { 'Kommer från': 'USA', 'Första året': '1986', Toppfart: 'ca 160 km/h', Hästkrafter: 'upp till 272', '0–100 km/h': 'ca 7,5 sekunder' },
    funFacts: ['Man kan ta av både taket och dörrarna!', 'Wrangler är byggd för att köra i lera, sand och över stenar.'],
  },
  {
    id: 'saab900', group: 'car', brand: 'Saab', name: '900', flag: '🇸🇪', color: '#3b3f4c',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1978', Toppfart: 'upp till 205 km/h', Hästkrafter: 'upp till 175', '0–100 km/h': 'från 8,7 sekunder' },
    funFacts: ['Bilnyckeln sätter man i mellan framstolarna!', 'Företaget Saab byggde flygplan innan de började med bilar.'],
  },
]
