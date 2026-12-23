import type { ThingData } from '../things'

/** Dinosaurier (och två andra urtidsdjur) i album 3. Reglerna för texterna står i ../things.ts. */
export const DINOS: ThingData[] = [
  {
    id: 'trex', group: 'dino', name: 'Tyranno\u00ADsaurus rex', color: '#8a4b1f',
    facts: { 'Levde för': 'ca 66 miljoner år sedan', Längd: 'ca 12 meter', Åt: 'Kött', 'Namnet betyder': 'Tyrannödlornas kung' },
    funFacts: ['Den längsta tanden man har hittat är nästan 30 cm med roten – lika lång som en linjal!'],
  },
  {
    id: 'triceratops', group: 'dino', name: 'Triceratops', color: '#3f6b2f',
    facts: { 'Levde för': 'ca 67 miljoner år sedan', Längd: 'ca 9 meter', Vikt: 'ca 6–10 ton', Åt: 'Växter', 'Namnet betyder': 'Trehornat ansikte' },
    funFacts: ['Man har hittat ett horn som en T. rex bitit av – och som sedan läkte. Den klarade sig alltså!'],
  },
  {
    id: 'stegosaurus', group: 'dino', name: 'Stegosaurus', color: '#2f6f6a',
    facts: { 'Levde för': 'ca 150 miljoner år sedan', Längd: 'upp till 9 meter', Åt: 'Växter', 'Namnet betyder': 'Taködla' },
    funFacts: ['Stegosaurus hjärna var bara stor som ett plommon!', 'Med taggarna på svansen kunde den försvara sig mot rovdjur.'],
  },
  {
    id: 'velociraptor', group: 'dino', name: 'Velociraptor', color: '#8c3b2a',
    facts: { 'Levde för': 'ca 72 miljoner år sedan', Längd: 'knappt 2 meter', Åt: 'Kött', 'Namnet betyder': 'Snabb tjuv' },
    funFacts: ['Velociraptor hade fjädrar, men den kunde inte flyga!', 'På riktigt var den ungefär lika stor som en kalkon – mycket mindre än på film.'],
  },
  {
    id: 'brachiosaurus', group: 'dino', name: 'Brachiosaurus', color: '#4a6278',
    facts: { 'Levde för': 'ca 150 miljoner år sedan', Längd: 'ca 22 meter', Vikt: 'minst 28 ton', Åt: 'Växter', 'Namnet betyder': 'Armödla' },
    funFacts: ['Frambenen var längre än bakbenen, precis som på en giraff!', 'Den nådde högt upp i träden med sin långa hals.'],
  },
  {
    id: 'ankylosaurus', group: 'dino', name: 'Ankylosaurus', color: '#7a5a1e',
    facts: { 'Levde för': 'ca 67 miljoner år sedan', Längd: 'upp till 8 meter', Vikt: 'ca 5–8 ton', Åt: 'Växter', 'Namnet betyder': 'Hopvuxen ödla' },
    funFacts: ['Ankylosaurus hade pansar av ben på kroppen, som en levande stridsvagn!', 'Svansen slutade i en tung klubba som den kunde svinga åt sidorna.'],
  },
  {
    id: 'spinosaurus', group: 'dino', name: 'Spinosaurus', color: '#23627f',
    facts: { 'Levde för': 'ca 95 miljoner år sedan', Längd: 'ca 14 meter', Vikt: 'ca 7 ton', Åt: 'Mest fisk', 'Namnet betyder': 'Taggödla' },
    funFacts: ['Spinosaurus är den längsta köttätande dinosaurien man känner till – längre än T. rex!', 'Seglet på ryggen var högre än en vuxen människa.'],
  },
  {
    id: 'parasaurolophus', group: 'dino', name: 'Parasauro\u00ADlophus', color: '#a34a1c',
    facts: { 'Levde för': 'ca 75 miljoner år sedan', Längd: 'ca 9 meter', Vikt: 'ca 2,5–5 ton', Åt: 'Växter', 'Namnet betyder': 'Lik en kamödla' },
    funFacts: ['Kammen på huvudet var ihålig. Forskare tror att den kunde tuta som en trumpet!'],
  },
  {
    id: 'diplodocus', group: 'dino', name: 'Diplodocus', color: '#6a4c86',
    facts: { 'Levde för': 'ca 150 miljoner år sedan', Längd: 'upp till 26 meter', Vikt: 'ca 15 ton', Åt: 'Växter', 'Namnet betyder': 'Dubbel bjälke' },
    funFacts: ['Diplodocus var längre än två stadsbussar på rad!', 'Svansen var jättelång och smal som en piska.'],
  },
  {
    id: 'pachycephalosaurus', group: 'dino', name: 'Pachycephalo\u00ADsaurus', color: '#2f7a52',
    facts: { 'Levde för': 'ca 68 miljoner år sedan', Längd: 'ca 3–4,5 meter', Vikt: 'ca 450 kg', Åt: 'Mest växter', 'Namnet betyder': 'Tjockskallig ödla' },
    funFacts: ['Skallbenet kunde vara över 20 cm tjockt – som en inbyggd hjälm!'],
  },
  {
    id: 'pteranodon', group: 'dino', name: 'Pteranodon', color: '#9a4a5e',
    facts: { 'Levde för': 'ca 86 miljoner år sedan', Längd: '6 m mellan vingarna', Åt: 'Fisk', 'Namnet betyder': 'Vinge utan tänder' },
    funFacts: ['Pteranodon var ingen dinosaurie utan en flygödla!', 'Den hade inte en enda tand i munnen.'],
  },
  {
    id: 'mosasaurus', group: 'dino', name: 'Mosasaurus', color: '#1f5a8a',
    facts: { 'Levde för': 'ca 70 miljoner år sedan', Längd: 'minst 11 meter', Åt: 'Fisk och havsdjur', 'Namnet betyder': 'Ödlan från Meuse' },
    funFacts: ['Mosasaurus var ingen dinosaurie utan en havsödla!', 'Meuse är en flod i Europa. Där i närheten hittade man de första fossilen.'],
  },
]
