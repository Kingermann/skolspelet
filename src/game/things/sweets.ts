import type { ThingData } from '../things'

/** Glass och godis i album 3. Reglerna för texterna står i ../things.ts. */
export const SWEETS: ThingData[] = [
  {
    id: 'piggelin', group: 'sweet', brand: 'GB Glace', name: 'Piggelin', flag: '🇸🇪', color: '#2c8a3d',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1972', Smakar: 'Tutti-frutti' },
    funFacts: ['När Piggelin var ny kostade den bara 50 öre!', 'Det har funnits röd Piggelin med apelsin och gul med citron.'],
  },
  {
    id: 'attioattan', group: 'sweet', brand: 'GB Glace', name: '88:an', flag: '🇸🇪', color: '#a8661c',
    facts: { 'Kommer från': 'Trollhättan, Sverige', 'Första året': '1964', Smakar: 'Vanilj, choklad och nöt' },
    funFacts: ['88:an kostade en krona när den var ny!', 'En del säger att den heter så för att den var glassfabrikens 88:e sort – men ingen vet säkert.'],
  },
  {
    id: 'magnum', group: 'sweet', name: 'Magnum', flag: '🇩🇰', color: '#5a2d16',
    facts: { 'Kommer från': 'Danmark', 'Första året': '1989', Smakar: 'Vanilj och choklad' },
    funFacts: ['Chokladen är gjord för att säga "knack" när man tar en tugga!', 'Magnum är latin och betyder "stor".'],
  },
  {
    id: 'cornetto', group: 'sweet', name: 'Cornetto', flag: '🇮🇹', color: '#1d5fa8',
    facts: { 'Kommer från': 'Neapel, Italien', 'Första året': '1959', Smakar: 'Vanilj, choklad och nöt' },
    funFacts: ['Cornetto betyder "litet horn" på italienska.', 'Strutens insida är täckt med choklad, så att rånet inte blir mjukt av glassen!'],
  },
  {
    id: 'twister', group: 'sweet', name: 'Twister', flag: '🇬🇧', color: '#4d8a12',
    facts: { 'Kommer från': 'Storbritannien', 'Första året': '1982', Smakar: 'Ananas, lime, jordgubb' },
    funFacts: ['Längst in i den snurrade glassen gömmer sig is med jordgubbssmak!', 'Twist är engelska och betyder att vrida eller snurra.'],
  },
  {
    id: 'ahlgrensbilar', group: 'sweet', name: 'Ahlgrens bilar', flag: '🇸🇪', color: '#d1487f',
    facts: { 'Kommer från': 'Gävle, Sverige', 'Första året': '1953', Smakar: 'Frukt' },
    funFacts: ['Fabriken försökte göra marshmallows – men det blev skumbilar i stället!', 'De brukar kallas "Sveriges mest köpta bil".'],
  },
  {
    id: 'daim', group: 'sweet', name: 'Daim', flag: '🇸🇪', color: '#c4161c',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1953', Smakar: 'Knäck och mjölkchoklad' },
    funFacts: ['Först stavades namnet Dajm. Det byttes till Daim 1990.', 'Namnet kommer från "dime", ett amerikanskt mynt värt tio cent!'],
  },
  {
    id: 'kexchoklad', group: 'sweet', brand: 'Cloetta', name: 'Kexchoklad', flag: '🇸🇪', color: '#b3261e',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1938', Smakar: 'Kex och choklad' },
    funFacts: ['Cloetta gjorde chokladkex redan 1921. Då hette det "Five o\'clock"!', 'Kexchoklad har länge varit populärt som matsäck i skidbacken.'],
  },
  {
    id: 'dumle', group: 'sweet', brand: 'Fazer', name: 'Dumle', flag: '🇸🇪', color: '#7a3d14',
    facts: { 'Kommer från': 'Malmö, Sverige', 'Första året': '1945', Smakar: 'Kola och choklad' },
    funFacts: ['Dumle var en klubba från början. Den mjuka kolan kom först 1987!', 'Klubban fick namnet Dumle 1960 – kanske efter barnprogrammet Humle och Dumle.'],
  },
  {
    id: 'djungelvral', group: 'sweet', brand: 'Malaco', name: 'Djungelvrål', flag: '🇸🇪', color: '#2b2b38',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1982', Smakar: 'Jättesalt lakrits' },
    funFacts: ['Lakritsbitarna ser ut som små apor!', 'Det vita pulvret utanpå heter salmiak. Det är det som gör dem så salta.'],
  },
  {
    id: 'toblerone', group: 'sweet', name: 'Toblerone', flag: '🇨🇭', color: '#a3752a',
    facts: { 'Kommer från': 'Bern, Schweiz', 'Första året': '1908', Smakar: 'Choklad, honung, mandel' },
    funFacts: ['Namnet är en blandning av Tobler, som uppfinnaren hette, och torrone – italiensk nougat!'],
  },
  {
    id: 'gottochblandat', group: 'sweet', brand: 'Malaco', name: 'Gott & Blandat', flag: '🇸🇪', color: '#2f7d32',
    facts: { 'Kommer från': 'Sverige', 'Första året': '1979', Smakar: 'Sött, salt och surt' },
    funFacts: ['Påsen kom när lösgodis blev populärt – som plockgodis som någon redan har blandat!', 'Malaco är en förkortning av Malmö Lakrits Compani.'],
  },
]
