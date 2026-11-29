/**
 * Seriefigurer – album 2. Figurerna är upphovsrättsskyddade, så kortet visar ingen bild på dem:
 * framsidan har figurens färg, en symbol som ledtråd (🦔, 🕷️ …) och namnet, och baksidan fakta.
 *
 * Egen teckning: barnen kan rita en figur själva. Fota teckningen, lägg bilden i
 * public/stickers/ och skriv filnamnet i `image`, t.ex. image: 'sonic.png' – då visas den
 * i stället för symbolen.
 */

/** Varifrån figuren kommer – styr ramen runt kortet och vilken sektion i albumet den hamnar i. */
export type World = 'sonic' | 'disney' | 'marvel' | 'dc' | 'stitch' | 'kdh'

export const WORLDS: Record<World, { name: string; icon: string; frame: string }> = {
  sonic: { name: 'Sonic', icon: '🦔', frame: '#1f6fe0' },
  disney: { name: 'Disney', icon: '🐭', frame: '#f2b705' },
  marvel: { name: 'Marvel', icon: '🕷️', frame: '#d7141a' },
  dc: { name: 'DC', icon: '🦇', frame: '#0b2a6b' },
  stitch: { name: 'Lilo & Stitch', icon: '🌺', frame: '#8a5cf6' },
  kdh: { name: 'KPop Demon Hunters', icon: '🎤', frame: '#ff4fa3' },
}

export interface CharacterFacts {
  /** Spel, film eller serie, t.ex. "Sonic-spelen". Högst 22 tecken. */
  from: string
  /** Året figuren syntes första gången. */
  firstYear: number
  /** Vad figuren kan eller är känd för. Högst 30 tecken. */
  can: string
  /** Bästa vän. Högst 20 tecken. */
  friend?: string
  /** Namnet bakom masken (superhjältar). Högst 20 tecken. */
  secret?: string
  /** En eller två roliga saker, skrivna så att ett barn förstår. Högst 110 tecken var. */
  funFacts: string[]
}

export interface CharacterSticker {
  kind: 'character'
  id: string
  name: string
  world: World
  /** En emoji som ledtråd – inte en bild på figuren. */
  symbol: string
  /** Figurens färg: bakgrunden på framsidan och rubrikfältet på baksidan. */
  color: string
  /** Valfri egen teckning i public/stickers/ som visas i stället för symbolen. */
  image?: string
  facts: CharacterFacts
}

type CharacterData = Omit<CharacterSticker, 'kind'>

/** Seriefigurerna i album 2, i den ordning de visas (varje värld blir en sektion). */
export const CHARACTERS_2: CharacterSticker[] = (
  [
    // ---------- Sonic och kompisarna ----------
    {
      id: 'sonic', name: 'Sonic', world: 'sonic', symbol: '🦔', color: '#1e5bd8',
      facts: {
        from: 'Sonic-spelen', firstYear: 1991, can: 'Springa snabbare än ljudet', friend: 'Tails',
        funFacts: ['Sonic kan inte simma! Han sjunker som en sten i djupt vatten.', 'Sonics röda skor är inspirerade av tomten och Michael Jacksons stövlar!'],
      },
    },
    {
      id: 'tails', name: 'Tails', world: 'sonic', symbol: '🦊', color: '#f5a623',
      facts: {
        from: 'Sonic-spelen', firstYear: 1992, can: 'Flyga med sina två svansar', friend: 'Sonic',
        funFacts: ['Tails riktiga namn är Miles Prower – det låter som "miles per hour", alltså miles i timmen!', 'Tails snurrar sina två svansar som en helikopterpropeller när han flyger!'],
      },
    },
    {
      id: 'knuckles', name: 'Knuckles', world: 'sonic', symbol: '🥊', color: '#d7263d',
      facts: {
        from: 'Sonic-spelen', firstYear: 1994, can: 'Glidflyga och krossa stenar', friend: 'Sonic',
        funFacts: ['Knuckles vaktar Master Emerald, en jättestor ädelsten som får Angel Island att sväva i luften!', 'Första gången Knuckles syntes var han Sonics fiende – Eggman hade lurat honom!'],
      },
    },
    {
      id: 'amy', name: 'Amy Rose', world: 'sonic', symbol: '🌹', color: '#ff7eb6',
      facts: {
        from: 'Sonic-spelen', firstYear: 1993, can: 'Svinga sin Piko Piko-hammare', friend: 'Cream',
        funFacts: ['Amy tycker att hon är Sonics flickvän – men Sonic springer helst åt andra hållet!', 'Amy fanns i en japansk serietidning redan 1992, ett år innan hon kom med i ett spel!'],
      },
    },
    {
      id: 'shadow', name: 'Shadow', world: 'sonic', symbol: '🌑', color: '#4a4a58',
      facts: {
        from: 'Sonic-spelen', firstYear: 2001, can: 'Susa fram på jetdrivna skor', friend: 'Rouge',
        funFacts: ['Shadow kallas "den ultimata livsformen" och är lika snabb som Sonic!', 'Shadows röda ränder kommer från kabuki, en japansk teater där skådespelarna sminkar sig!'],
      },
    },
    {
      id: 'cream', name: 'Cream', world: 'sonic', symbol: '🐰', color: '#f2c89b',
      facts: {
        from: 'Sonic-spelen', firstYear: 2002, can: 'Flyga med sina stora öron', friend: 'Cheese och Amy',
        funFacts: ['Cream har alltid med sig Cheese, en liten blå Chao med röd fluga!', 'Cream är jättesnäll och bugar fint – det har hennes mamma Vanilla lärt henne!'],
      },
    },
    {
      id: 'silver', name: 'Silver', world: 'sonic', symbol: '🔮', color: '#9fb0bc',
      facts: {
        from: 'Sonic-spelen', firstYear: 2006, can: 'Lyfta saker med tankekraft', friend: 'Blaze the Cat',
        funFacts: ['Silver kommer från framtiden och reste bakåt i tiden för att rädda sin värld!', 'Silver kom med i spelet som gjordes till Sonics 15-årsjubileum 2006!'],
      },
    },
    {
      id: 'rouge', name: 'Rouge', world: 'sonic', symbol: '💎', color: '#e75480',
      facts: {
        from: 'Sonic-spelen', firstYear: 2001, can: 'Hitta skatter och juveler', friend: 'Shadow',
        funFacts: ['Rouge kallar sig "världens bästa skattjägare" och älskar glittrande juveler!', 'Rouge är en fladdermus som kan flyga – och hon jobbar ibland som hemlig agent!'],
      },
    },
    {
      id: 'big', name: 'Big the Cat', world: 'sonic', symbol: '🐟', color: '#8e6cc8',
      facts: {
        from: 'Sonic-spelen', firstYear: 1998, can: 'Fiska och vara jättestark', friend: 'Grodan Froggy',
        funFacts: ['Big har en groda som bästis – Froggy! En gång svalde Froggy en Chaos Emerald!', 'Big är snäll, lugn och jättestark – och han älskar att fiska!'],
      },
    },
    {
      id: 'eggman', name: 'Dr. Eggman', world: 'sonic', symbol: '🥚', color: '#d62828',
      facts: {
        from: 'Sonic-spelen', firstYear: 1991, can: 'Bygga jättestora robotar', friend: 'Orbot och Cubot',
        funFacts: ['Eggman sägs ha ett IQ på 300 – men Sonic stoppar honom ändå varje gång!', 'I Japan har han alltid hetat Eggman, men i Europa och USA hette han länge Robotnik!'],
      },
    },
    // ---------- Disney ----------
    {
      id: 'musse', name: 'Musse Pigg', world: 'disney', symbol: '🐭', color: '#d8282b',
      facts: {
        from: 'Disneys tecknat', firstYear: 1928, can: 'Vissla och styra en ångbåt', friend: 'Långben',
        funFacts: ['Walt Disney gjorde själv Musse Piggs röst i nästan 20 år!', 'Musse var den första tecknade figuren som fick en stjärna på Hollywood Walk of Fame, 1978!'],
      },
    },
    {
      id: 'mimmi', name: 'Mimmi Pigg', world: 'disney', symbol: '🎀', color: '#ff5fa2',
      facts: {
        from: 'Disneys tecknat', firstYear: 1928, can: 'Bära världens finaste rosett', friend: 'Kajsa Anka',
        funFacts: ['Mimmi heter egentligen Minerva i förnamn!', 'Mimmi har en svartvit kattunge som heter Figaro!'],
      },
    },
    {
      id: 'kalle', name: 'Kalle Anka', world: 'disney', symbol: '🦆', color: '#1e5eb5',
      facts: {
        from: 'Disneys tecknat', firstYear: 1934, can: 'Kvacka och tappa humöret', friend: 'Musse Pigg',
        funFacts: ['Kalle Anka har en egen julshow på TV varje julafton klockan 15 i Sverige!', 'Kalle Anka har sjömanströja och sjömansmössa – men inga byxor!'],
      },
    },
    {
      id: 'kajsa', name: 'Kajsa Anka', world: 'disney', symbol: '🌸', color: '#c77ddb',
      facts: {
        from: 'Disneys tecknat', firstYear: 1940, can: 'Vara Kalle Ankas flickvän', friend: 'Mimmi Pigg',
        funFacts: ['Kajsa har tre systerdöttrar, Kicki, Pippi och Titti – lika gamla som Knattarna!', 'Kajsa har lika hett humör som Kalle – men hon är bättre på att lugna sig!'],
      },
    },
    {
      id: 'langben', name: 'Långben', world: 'disney', symbol: '⛷️', color: '#f28c28',
      facts: {
        from: 'Disneys tecknat', firstYear: 1932, can: 'Göra sport på sitt tokiga vis', friend: 'Musse Pigg',
        funFacts: ['Långben hette Dippy Dawg när han kom 1932 – namnet Goofy fick han två år senare!', 'Långbens berömda tjut "Jaaa-hoo-hoo-hoo-hoo!" spelades in av en riktig skidåkare!'],
      },
    },
    {
      id: 'pluto', name: 'Pluto', world: 'disney', symbol: '🦴', color: '#f2b134',
      facts: {
        from: 'Disneys tecknat', firstYear: 1930, can: 'Spåra med sin supernos', friend: 'Musse Pigg',
        funFacts: ['Pluto hette Rover först – och då var han Mimmis hund, inte Musses!', 'Pluto pratar inte som Musse och Långben – han skäller och visar vad han känner med ansiktet!'],
      },
    },
    {
      id: 'joakim', name: 'Joakim von Anka', world: 'disney', symbol: '💰', color: '#d4af37',
      facts: {
        from: 'Kalle Anka-serierna', firstYear: 1947, can: 'Simma i sin pengabinge', friend: 'Kalle Anka',
        funFacts: ['Joakim har en jättestor pengabinge i Ankeborg och älskar att simma i sina pengar!', 'Tidningen Forbes har räknat ut att Joakim är världens rikaste påhittade figur!'],
      },
    },
    {
      id: 'knattarna', name: 'Knattarna', world: 'disney', symbol: '🧢', color: '#2e9e4f',
      facts: {
        from: 'Kalle Anka-serierna', firstYear: 1937, can: 'Slå upp allt i sin handbok', friend: 'Kalle Anka',
        funFacts: ['Knattarna är Gröngölingar, ungefär som scouter, och har en handbok som vet nästan allt!', 'Vem har vilken färg på kepsen? Den som ritade Knattarna bestämde det aldrig!'],
      },
    },
    // ---------- Lilo & Stitch ----------
    {
      id: 'stitch', name: 'Stitch', world: 'stitch', symbol: '👽', color: '#3b7dd8',
      facts: {
        from: 'Lilo & Stitch', firstYear: 2002, can: 'Klättra på väggar, lyfta tungt', friend: 'Lilo',
        funFacts: ['Stitch är experiment 626 – därför firar fans Stitch-dagen den 26 juni (6/26)!', 'Stitch har fyra armar men kan gömma två av dem när han vill se ut som en hund!'],
      },
    },
    {
      id: 'lilo', name: 'Lilo', world: 'stitch', symbol: '🌺', color: '#d7263d',
      facts: {
        from: 'Lilo & Stitch', firstYear: 2002, can: 'Dansa hula och fota turister', friend: 'Stitch',
        funFacts: ['Varje torsdag ger Lilo en smörgås med jordnötssmör till fisken Pudge!', 'Lilo lärde Stitch ordet "ohana" – det betyder familj på hawaiiska!'],
      },
    },
    // ---------- KPop Demon Hunters ----------
    {
      id: 'rumi', name: 'Rumi', world: 'kdh', symbol: '🎤', color: '#8e44ad',
      facts: {
        from: 'KPop Demon Hunters', firstYear: 2025, can: 'Sjunga och svinga sitt svärd', friend: 'Mira och Zoey',
        funFacts: ['Rumi byter kläder 23 gånger i filmen!', 'Rumis sångröst, EJAE, var med och skrev hitlåten Golden – som vann en Oscar!'],
      },
    },
    {
      id: 'mira', name: 'Mira', world: 'kdh', symbol: '💃', color: '#ff6f61',
      facts: {
        from: 'KPop Demon Hunters', firstYear: 2025, can: 'Dansa och slåss med en gokdo', friend: 'Rumi och Zoey',
        funFacts: ['Animatörerna kunde inte enas om namnet på Miras hårfärg, så de kallade den "Mi-red"!', 'Miras vapen är en gokdo – ett böjt blad på en lång stång!'],
      },
    },
    {
      id: 'zoey', name: 'Zoey', world: 'kdh', symbol: '📝', color: '#3ba3e0',
      facts: {
        from: 'KPop Demon Hunters', firstYear: 2025, can: 'Rappa och skriva låttexter', friend: 'Rumi och Mira',
        funFacts: ['Zoey är yngst i Huntrix och skriver gruppens låttexter!', 'Zoey växte upp i Burbank i Kalifornien, USA, och kastar knivar som kallas shinkal!'],
      },
    },
    {
      id: 'jinu', name: 'Jinu', world: 'kdh', symbol: '🐯', color: '#4b3f72',
      facts: {
        from: 'KPop Demon Hunters', firstYear: 2025, can: 'Sjunga och charma alla fans', friend: 'Tigern Derpy',
        funFacts: ['Jinu har två djurkompisar: Derpy, en blå tiger, och Sussie, en skata med sex ögon!', 'Jinu är över 400 år gammal – han levde i Korea för länge, länge sedan!'],
      },
    },
    // ---------- Marvel ----------
    {
      id: 'spindelmannen', name: 'Spindelmannen', world: 'marvel', symbol: '🕷️', color: '#d6202a',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1962, can: 'Klättra på väggar, skjuta nät', friend: 'Ned', secret: 'Peter Parker',
        funFacts: ['Peter Parker byggde sina nätskjutare själv – han är ett riktigt geni på naturvetenskap!', 'Tidningen där han dök upp först skulle läggas ner – men han blev en av Marvels största stjärnor!'],
      },
    },
    {
      id: 'ironman', name: 'Iron Man', world: 'marvel', symbol: '🦾', color: '#b8232f',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1963, can: 'Flyga i superrustning', friend: 'Rhodey', secret: 'Tony Stark',
        funFacts: ['Iron Mans allra första rustning var grå – redan i nästa tidning blev den guldfärgad!', 'Tony Stark byggde sin allra första rustning av skrot i en grotta!'],
      },
    },
    {
      id: 'captainamerica', name: 'Captain America', world: 'marvel', symbol: '🛡️', color: '#1f4e9c',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1941, can: 'En sköld som studsar tillbaka', friend: 'Bucky Barnes', secret: 'Steve Rogers',
        funFacts: ['Hans första sköld var spetsig – den runda skölden kom redan i tidning nummer två!', 'Innan superserumet var Steve Rogers liten och tunn – men han hade ett jättestort hjärta!'],
      },
    },
    {
      id: 'hulken', name: 'Hulken', world: 'marvel', symbol: '💚', color: '#3f9b3a',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1962, can: 'Blir starkare ju argare han är', friend: 'Rick Jones', secret: 'Bruce Banner',
        funFacts: ['Hulken var grå i sin första tidning – men färgen blev fel i tryckeriet, så han blev grön!', 'Bruce Banner blev Hulken när han räddade tonåringen Rick Jones vid ett test i öknen.'],
      },
    },
    {
      id: 'thor', name: 'Thor', world: 'marvel', symbol: '🔨', color: '#4a6fa5',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1962, can: 'Styra blixtar och åska', friend: 'Krigarna tre',
        funFacts: ['Torsdag har fått sitt namn efter Tor – åskguden i de gamla nordiska sagorna!', 'Bara den som är värdig kan lyfta hammaren Mjölner – den finns i de nordiska myterna också!'],
      },
    },
    {
      id: 'deadpool', name: 'Deadpool', world: 'marvel', symbol: '🌯', color: '#9e1b22',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1991, can: 'Skämta och läka blixtsnabbt', friend: 'Spindelmannen', secret: 'Wade Wilson',
        funFacts: ['Deadpool vet att han är en seriefigur – och pratar direkt med dig som läser!', 'Deadpool tycker att ordet "chimichanga" är jättekul att säga – det är en friterad burrito!'],
      },
    },
    {
      id: 'blackwidow', name: 'Black Widow', world: 'marvel', symbol: '⏳', color: '#c41e3a',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1964, can: 'Supertränad hemlig agent', friend: 'Hawkeye', secret: 'Natasha Romanoff',
        funFacts: ['Först var Black Widow Iron Mans fiende – sedan bytte hon sida och blev en hjälte!', 'Hennes röda timglas kommer från spindeln svarta änkan, som har ett rött timglas på magen.'],
      },
    },
    {
      id: 'groot', name: 'Groot', world: 'marvel', symbol: '🌳', color: '#7a5230',
      facts: {
        from: 'Marvels serietidningar', firstYear: 1960, can: 'Växa och sträcka ut grenar', friend: 'Rocket',
        funFacts: ['Groot säger bara "Jag är Groot" – men hans vänner förstår vad han menar!', 'Den allra första Groot från 1960 var ett trädmonster från Planet X – och han pratade massor!'],
      },
    },
    // ---------- DC ----------
    {
      id: 'superman', name: 'Superman', world: 'dc', symbol: '🚀', color: '#1f4fb4',
      facts: {
        from: 'DC:s serietidningar', firstYear: 1938, can: 'Flyga och se genom väggar', friend: 'Jimmy Olsen', secret: 'Clark Kent',
        funFacts: ['I början kunde Superman inte flyga – han hoppade så högt att han kom över höga hus!', 'Ett exemplar av hans allra första serietidning såldes för 6 miljoner dollar år 2024!'],
      },
    },
    {
      id: 'batman', name: 'Batman', world: 'dc', symbol: '🦇', color: '#2f3640',
      facts: {
        from: 'DC:s serietidningar', firstYear: 1939, can: 'Smarta prylar och detektivjobb', friend: 'Robin', secret: 'Bruce Wayne',
        funFacts: ['Batman har inga superkrafter – han använder sin hjärna, träning och smarta prylar!', 'Batman dök upp i tidningen Detective Comics – det är därifrån namnet DC kommer!'],
      },
    },
    {
      id: 'wonderwoman', name: 'Wonder Woman', world: 'dc', symbol: '🪢', color: '#d4a017',
      facts: {
        from: 'DC:s serietidningar', firstYear: 1941, can: 'Sanningens lasso och styrka', friend: 'Etta Candy', secret: 'Diana Prince',
        funFacts: ['Wonder Woman har ett osynligt flygplan!', 'Mannen som hittade på henne forskade om lögndetektorer – hennes lasso får alla att säga sanningen!'],
      },
    },
    {
      id: 'flash', name: 'The Flash', world: 'dc', symbol: '⚡', color: '#d71920',
      facts: {
        from: 'DC:s serietidningar', firstYear: 1956, can: 'Springa fortast i världen', friend: 'Kid Flash', secret: 'Barry Allen',
        funFacts: ['Barry Allen fick sina krafter när en blixt slog ner i ett skåp med kemikalier!', 'Flash springer så fort att han kan springa på vatten!'],
      },
    },
    {
      id: 'aquaman', name: 'Aquaman', world: 'dc', symbol: '🔱', color: '#f28c28',
      facts: {
        from: 'DC:s serietidningar', firstYear: 1941, can: 'Prata med fiskar och havsdjur', friend: 'Aqualad', secret: 'Arthur Curry',
        funFacts: ['Aquaman har en bläckfisk som heter Topo – den kan spela flera instrument!', 'Aquaman är kung över Atlantis, ett rike på havets botten.'],
      },
    },
    {
      id: 'supergirl', name: 'Supergirl', world: 'dc', symbol: '💫', color: '#2f6fde',
      facts: {
        from: 'DC:s serietidningar', firstYear: 1959, can: 'Flyga och superstyrka', friend: 'Hunden Krypto', secret: 'Kara Zor-El',
        funFacts: ['Supergirl är Supermans kusin – hon kommer också från planeten Krypton!', 'Supergirl hade en katt, Streaky, som ibland fick superkrafter – och kunde flyga!'],
      },
    },
  ] satisfies CharacterData[]
).map((c) => ({ ...c, kind: 'character' as const }))
