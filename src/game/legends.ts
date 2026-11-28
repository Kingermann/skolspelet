import type { PlayerSticker } from './stickers'

/**
 * Legender – fotbollskort i album 2. De har guldkant och en LEGEND-etikett på framsidan.
 * De flesta har slutat spela, så siffrorna blir inte gamla (men kolla gärna om någon gör comeback).
 * Samma format som spelarna i stickers.ts – se `PlayerSticker` och `PlayerFacts`.
 */

type LegendData = Omit<PlayerSticker, 'kind' | 'legend'>

const SWEDEN = { flag: '🇸🇪', country: 'Sverige', shirt: '#fecc02', numberColor: '#006aa7' }
const BRAZIL = { flag: '🇧🇷', country: 'Brasilien', shirt: '#fedf00', numberColor: '#009c3b' }
const FRANCE = { flag: '🇫🇷', country: 'Frankrike', shirt: '#1b2a5c', numberColor: '#ffffff' }
const ITALY = { flag: '🇮🇹', country: 'Italien', shirt: '#1f5fbf', numberColor: '#ffffff' }
const GERMANY = { flag: '🇩🇪', country: 'Tyskland', shirt: '#ffffff', numberColor: '#111111' }
const USA = { flag: '🇺🇸', country: 'USA', shirt: '#ffffff', numberColor: '#0b1f4b' }

export const LEGENDS: PlayerSticker[] = (
  [
    // ---------- Herrar ----------
    {
      id: 'pele', name: 'Pelé', number: 10, ...BRAZIL,
      facts: {
        position: 'Anfallare', club: 'New York Cosmos', retired: 1977, born: 1940, birthplace: 'Três Corações', caps: 92, goals: 77,
        funFact: 'Pelé vann VM tre gånger – fler än någon annan spelare i historien.',
      },
    },
    {
      id: 'maradona', name: 'Diego Maradona', number: 10, flag: '🇦🇷', country: 'Argentina', shirt: '#75aadb', numberColor: '#0b2a5b',
      facts: {
        position: 'Anfallare', club: 'Boca Juniors', retired: 1997, born: 1960, birthplace: 'Lanús', caps: 91, goals: 34,
        funFact: 'I VM 1986 dribblade Maradona förbi fyra engelska spelare och målvakten – "århundradets mål".',
      },
    },
    {
      id: 'r9', name: 'Ronaldo Nazário', number: 9, ...BRAZIL,
      facts: {
        position: 'Anfallare', club: 'Corinthians', retired: 2011, born: 1976, birthplace: 'Rio de Janeiro', caps: 98, goals: 62,
        funFact: 'Han kallades "Fenomenet" och gjorde båda målen när Brasilien vann VM-finalen 2002.',
      },
    },
    {
      id: 'ronaldinho', name: 'Ronaldinho', number: 10, ...BRAZIL,
      facts: {
        position: 'Mittfältare', club: 'Fluminense', retired: 2015, born: 1980, birthplace: 'Porto Alegre', caps: 97, goals: 33,
        funFact: 'Ronaldinho log nästan alltid när han spelade och var känd för sina trolleritrick med bollen.',
      },
    },
    {
      id: 'zidane', name: 'Zinedine Zidane', number: 10, ...FRANCE,
      facts: {
        position: 'Mittfältare', club: 'Real Madrid', retired: 2006, born: 1972, birthplace: 'Marseille', caps: 108, goals: 31,
        funFact: 'Zidane nickade in två mål i VM-finalen 1998. Senare blev han tränare för Real Madrid.',
      },
    },
    {
      id: 'henry', name: 'Thierry Henry', number: 12, ...FRANCE,
      facts: {
        position: 'Anfallare', club: 'New York Red Bulls', retired: 2014, born: 1977, birthplace: 'Les Ulis', caps: 123, goals: 51,
        funFact: 'Henry är Arsenals bästa målskytt genom tiderna med 228 mål.',
      },
    },
    {
      id: 'cruyff', name: 'Johan Cruyff', number: 14, flag: '🇳🇱', country: 'Nederländerna', shirtText: 'Holland', shirt: '#f36c21', numberColor: '#ffffff',
      facts: {
        position: 'Anfallare', club: 'Feyenoord', retired: 1984, born: 1947, birthplace: 'Amsterdam', caps: 48, goals: 33,
        funFact: 'En fint är uppkallad efter honom: "Cruyff-vändningen". Testa den på nästa träning!',
      },
    },
    {
      id: 'beckenbauer', name: 'Franz Beckenbauer', number: 5, ...GERMANY,
      facts: {
        position: 'Back', club: 'New York Cosmos', retired: 1983, born: 1945, birthplace: 'München', caps: 103, goals: 14,
        funFact: 'Han kallades "Kejsaren" och vann VM både som spelare (1974) och som tränare (1990).',
      },
    },
    {
      id: 'maldini', name: 'Paolo Maldini', number: 3, ...ITALY,
      facts: {
        position: 'Back', club: 'AC Milan', retired: 2009, born: 1968, birthplace: 'Milano', caps: 126, goals: 7,
        funFact: 'Maldini spelade i AC Milan i hela sin karriär – i 25 år!',
      },
    },
    {
      id: 'buffon', name: 'Gianluigi Buffon', number: 1, ...ITALY,
      facts: {
        position: 'Målvakt', club: 'Parma', retired: 2023, born: 1978, birthplace: 'Carrara', caps: 176,
        funFact: 'Buffon vann VM 2006 och fortsatte stå i mål tills han var 45 år.',
      },
    },
    {
      id: 'iniesta', name: 'Andrés Iniesta', number: 6, flag: '🇪🇸', country: 'Spanien', shirt: '#c60b1e', numberColor: '#ffc400',
      facts: {
        position: 'Mittfältare', club: 'Emirates Club', retired: 2024, born: 1984, birthplace: 'Fuentealbilla', caps: 131, goals: 13,
        funFact: 'Iniesta gjorde det avgörande målet i VM-finalen 2010 när Spanien blev världsmästare.',
      },
    },
    {
      id: 'beckham', name: 'David Beckham', number: 7, flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', country: 'England', shirt: '#ffffff', numberColor: '#0b1f4b',
      facts: {
        position: 'Mittfältare', club: 'Paris Saint-Germain', retired: 2013, born: 1975, birthplace: 'London', caps: 115, goals: 17,
        funFact: 'Beckham var känd för frisparkar som svängde i luften. Nu är han delägare i Inter Miami, där Messi spelar.',
      },
    },
    {
      id: 'drogba', name: 'Didier Drogba', number: 11, flag: '🇨🇮', country: 'Elfenbenskusten', shirtText: 'Drogba', shirt: '#f77f00', numberColor: '#ffffff',
      facts: {
        position: 'Anfallare', club: 'Phoenix Rising', retired: 2018, born: 1978, birthplace: 'Abidjan', caps: 105, goals: 65,
        funFact: 'Drogba gjorde målet som tog Chelsea till straffar i Champions League-finalen 2012 – och satte sedan den sista straffen.',
      },
    },
    {
      id: 'larsson', name: 'Henrik Larsson', number: 11, ...SWEDEN,
      facts: {
        position: 'Anfallare', club: 'Helsingborgs IF', retired: 2009, born: 1971, birthplace: 'Helsingborg', caps: 106, goals: 37,
        funFact: 'Henrik var en legend i skotska Celtic och vann Champions League med Barcelona 2006.',
      },
    },
    {
      id: 'ljungberg', name: 'Freddie Ljungberg', number: 9, ...SWEDEN,
      facts: {
        position: 'Mittfältare', club: 'Mumbai City', retired: 2014, born: 1977, birthplace: 'Vittsjö', caps: 75, goals: 14,
        funFact: 'Freddie färgade håret rött och vann engelska ligan två gånger med Arsenal.',
      },
    },
    {
      id: 'ravelli', name: 'Thomas Ravelli', number: 1, ...SWEDEN,
      facts: {
        position: 'Målvakt', club: 'Östers IF', retired: 1999, born: 1959, birthplace: 'Vimmerby', caps: 143,
        funFact: 'Ravelli räddade två straffar mot Rumänien i VM 1994 och tog Sverige till semifinal!',
      },
    },
    // ---------- Damer ----------
    {
      id: 'marta', name: 'Marta', number: 10, ...BRAZIL,
      facts: {
        position: 'Anfallare', club: 'Orlando Pride', born: 1986, birthplace: 'Dois Riachos', caps: 214, goals: 122,
        funFact: 'Marta har spelat i Umeå och har gjort flest VM-mål av alla: 17 stycken!',
      },
    },
    {
      id: 'hamm', name: 'Mia Hamm', number: 9, ...USA,
      facts: {
        position: 'Anfallare', club: 'Washington Freedom', retired: 2004, born: 1972, birthplace: 'Selma', caps: 276, goals: 158,
        funFact: 'Mia Hamm vann två VM-guld och två OS-guld med USA.',
      },
    },
    {
      id: 'wambach', name: 'Abby Wambach', number: 20, ...USA,
      facts: {
        position: 'Anfallare', club: 'Western New York Flash', retired: 2015, born: 1980, birthplace: 'Rochester', caps: 255, goals: 184,
        funFact: 'Wambach var superbra på att nicka – många av hennes 184 landslagsmål gjorde hon med huvudet.',
      },
    },
    {
      id: 'rapinoe', name: 'Megan Rapinoe', number: 15, ...USA,
      facts: {
        position: 'Anfallare', club: 'OL Reign', retired: 2023, born: 1985, birthplace: 'Redding', caps: 203, goals: 63,
        funFact: 'Rapinoe blev både bästa spelare och bästa målskytt när USA vann VM 2019.',
      },
    },
    {
      id: 'prinz', name: 'Birgit Prinz', number: 9, ...GERMANY,
      facts: {
        position: 'Anfallare', club: '1. FFC Frankfurt', retired: 2011, born: 1977, birthplace: 'Frankfurt', caps: 214, goals: 128,
        funFact: 'Prinz vann två VM-guld med Tyskland och utsågs tre gånger till världens bästa spelare.',
      },
    },
    {
      id: 'hljungberg', name: 'Hanna Ljungberg', number: 10, ...SWEDEN,
      facts: {
        position: 'Anfallare', club: 'Umeå IK', retired: 2009, born: 1979, birthplace: 'Umeå', caps: 130, goals: 72,
        funFact: 'Hanna gjorde Sveriges mål i VM-finalen 2003 mot Tyskland.',
      },
    },
    {
      id: 'schelin', name: 'Lotta Schelin', number: 8, ...SWEDEN,
      facts: {
        position: 'Anfallare', club: 'FC Rosengård', retired: 2018, born: 1984, birthplace: 'Stockholm', caps: 185, goals: 88,
        funFact: 'Lotta Schelin har gjort flest landslagsmål av alla svenskar: 88 stycken!',
      },
    },
    {
      id: 'lindahl', name: 'Hedvig Lindahl', number: 1, ...SWEDEN,
      facts: {
        position: 'Målvakt', club: 'Eskilstuna United', retired: 2024, born: 1983, birthplace: 'Katrineholm', caps: 189,
        funFact: 'Hedvig Lindahl tog OS-silver med Sverige två gånger, 2016 och 2021.',
      },
    },
  ] satisfies LegendData[]
).map((p) => ({ ...p, kind: 'player' as const, legend: true }))
