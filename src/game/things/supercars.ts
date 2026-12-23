import type { ThingData } from '../things'

/** Superbilar i album 3. Reglerna för texterna står i ../things.ts. */
export const SUPERCARS: ThingData[] = [
  {
    id: 'laferrari', group: 'supercar', brand: 'Ferrari', name: 'LaFerrari', flag: '🇮🇹', color: '#c4161c',
    facts: { 'Kommer från': 'Italien', 'Första året': '2013', Toppfart: 'över 350 km/h', Hästkrafter: '963', '0–100 km/h': 'under 3 sekunder' },
    funFacts: ['LaFerrari har både en bensinmotor och en elmotor!', 'Namnet betyder helt enkelt "Ferrarin" på italienska.'],
  },
  {
    id: 'aventador', group: 'supercar', brand: 'Lamborghini', name: 'Aventador', flag: '🇮🇹', color: '#8f6a00',
    facts: { 'Kommer från': 'Italien', 'Första året': '2011', Toppfart: '350 km/h', Hästkrafter: '700', '0–100 km/h': '2,9 sekunder' },
    funFacts: ['Aventador är uppkallad efter en modig tjur!', 'Bilen har saxdörrar, precis som flera andra bilar från Lamborghini.'],
  },
  {
    id: 'chiron', group: 'supercar', brand: 'Bugatti', name: 'Chiron', flag: '🇫🇷', color: '#1c3f8f',
    facts: { 'Kommer från': 'Frankrike', 'Första året': '2016', Toppfart: '420 km/h', Hästkrafter: '1 500', '0–100 km/h': '2,4 sekunder' },
    funFacts: ['För att köra i 420 km/h måste föraren använda en extra nyckel!', 'Chiron är uppkallad efter racerföraren Louis Chiron.'],
  },
  {
    id: 'jesko', group: 'supercar', brand: 'Koenigsegg', name: 'Jesko', flag: '🇸🇪', color: '#3b4252',
    facts: { 'Kommer från': 'Sverige', 'Första året': '2019', Toppfart: 'över 400 km/h', Hästkrafter: 'upp till 1 600', '0–100 km/h': 'ca 2,5 sekunder' },
    funFacts: ['Jesko är uppkallad efter grundarens pappa!', 'Motorn blir starkast när man tankar med E85, ett bränsle med mycket etanol.'],
  },
  {
    id: 'p1', group: 'supercar', brand: 'McLaren', name: 'P1', flag: '🇬🇧', color: '#c24e00',
    facts: { 'Kommer från': 'Storbritannien', 'Första året': '2013', Toppfart: '350 km/h', Hästkrafter: '916', '0–100 km/h': '2,8 sekunder' },
    funFacts: ['Det byggdes bara 375 stycken P1 som kunderna kunde köpa!', 'P1 har både en bensinmotor och en elmotor.'],
  },
  {
    id: 'gt3', group: 'supercar', brand: 'Porsche', name: '911 GT3', flag: '🇩🇪', color: '#3f7d1e',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '1999', Toppfart: '318 km/h', Hästkrafter: '510', '0–100 km/h': '3,4 sekunder' },
    funFacts: ['Motorn sitter längst bak i bilen!', 'Den första 911:an hette egentligen 901, men då protesterade Peugeot – så nollan byttes mot en etta!'],
  },
  {
    id: 'huayra', group: 'supercar', brand: 'Pagani', name: 'Huayra', flag: '🇮🇹', color: '#7a4a26',
    facts: { 'Kommer från': 'Italien', 'Första året': '2011', Toppfart: 'ca 380 km/h', Hästkrafter: '730', '0–100 km/h': 'ca 3 sekunder' },
    funFacts: ['Huayra är uppkallad efter en vindgud från Anderna i Sydamerika!', 'Dörrarna öppnas uppåt, som vingarna på en fågel.'],
  },
  {
    id: 'valkyrie', group: 'supercar', brand: 'Aston Martin', name: 'Valkyrie', flag: '🇬🇧', color: '#0d5c4a',
    facts: { 'Kommer från': 'Storbritannien', 'Första året': '2021', Toppfart: 'över 320 km/h', Hästkrafter: 'över 1 100', '0–100 km/h': 'under 3 sekunder' },
    funFacts: ['Motorn kan snurra 11 100 varv – på en enda minut!'],
  },
  {
    id: 'fordgt', group: 'supercar', brand: 'Ford', name: 'GT', flag: '🇺🇸', color: '#1a4fb0',
    facts: { 'Kommer från': 'USA', 'Första året': '2004', Toppfart: '347 km/h', Hästkrafter: '656', '0–100 km/h': 'ca 3 sekunder' },
    funFacts: ['Bakvingen fälls upp och hjälper till när bilen bromsar hårt!', 'Förebilden Ford GT40 tog plats 1, 2 och 3 i tävlingen Le Mans 1966.'],
  },
  {
    id: 'amgone', group: 'supercar', brand: 'Mercedes-AMG', name: 'One', flag: '🇩🇪', color: '#3d4a57',
    facts: { 'Kommer från': 'Tyskland', 'Första året': '2022', Toppfart: '352 km/h', Hästkrafter: '1 063', '0–100 km/h': '2,9 sekunder' },
    funFacts: ['Bensinmotorn kommer från en Formel 1-bil!', 'One har en bensinmotor och fyra elmotorer – alltså fem motorer!'],
  },
]
