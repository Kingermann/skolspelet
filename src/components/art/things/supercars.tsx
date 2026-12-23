import { CarShadow, INK, SpeedLines, Wheel } from './parts'

/** Ferrari LaFerrari: låg, röd, svart tak och stora luftintag bakom dörren. */
export function LaFerrari() {
  return (
    <>
      <SpeedLines />
      <CarShadow />
      <path
        d="M4 69 L2 64.5 Q2.5 61 9 58.8 Q17 55.2 25 55 Q30 55 34 54 Q41 48.6 50 48 Q60 47.6 67 51 Q73 51.2 79 51.4 Q88 52 96 54.6 L98 56 L96.5 60 L97 65 L94 69.5 L87.6 69.5 A9.6 9.6 0 0 0 68.8 69.5 L33.4 70.5 A9.6 9.6 0 0 0 14.6 70 Z"
        fill="#e01b22" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* Ljusare ovansida, så att skärmarna ser runda ut */}
      <path d="M8 60 Q17 56.4 25 56.4 Q30 56.4 34 57.4 Q24 57.4 12 61.5 Z" fill="#ff6a5f" />
      <path d="M68 52.6 Q80 52.4 94 55.4 Q82 55 70 56 Z" fill="#ff6a5f" />
      {/* Svart tak och rutor */}
      <path d="M34 54.4 Q41 48.9 50 48.3 Q60 47.9 67.4 51.5 L60 52.4 L56.5 57 L40 57.4 Q36 56.6 34 54.4 Z" fill="#15141b" />
      <path d="M36.6 54.4 Q42 50.4 48 49.9 L46.6 56 L40.4 56.2 Q38 55.6 36.6 54.4 Z" fill="#8fc4e6" />
      <path d="M49.4 49.9 Q55 49.6 59.4 51.2 L55.6 55.8 L48.2 56 Z" fill="#6ea9d0" />
      {/* Dörren och luftintaget */}
      <path d="M40 57.6 Q41 64 45 67.6 L58 67.2" fill="none" stroke="#8f0d12" strokeWidth="1" strokeLinecap="round" />
      <path d="M46 63.8 Q56 57 68.4 56.4 Q66.6 60 66.6 65 L60 66.4 Q55 62.6 46 63.8 Z" fill="#15141b" />
      <path d="M32.6 69.4 L69 68.4 L69 70.4 L33 71.6 Z" fill="#15141b" />
      {/* Strålkastare, nos och baklykta */}
      <path d="M8.6 60.4 Q13 57.6 17.4 57.2 Q15 60 10.4 61.6 Z" fill="#fff7d6" stroke={INK} strokeWidth="0.7" />
      <path d="M3 65.4 L11 65 L12 68 L4.4 68.4 Z" fill="#15141b" />
      <path d="M92.6 56.2 L97.4 56.4 L96.4 59.4 L92.4 59 Z" fill="#ffb3a8" stroke={INK} strokeWidth="0.7" />
      <path d="M90 66 L96.6 65.4 L94 69.4 L88.4 69.4 Z" fill="#15141b" />
      <Wheel x={24} spokes={10} rim="#c9cdd6" caliper="#ffd23f" />
      <Wheel x={78.2} spokes={10} rim="#c9cdd6" caliper="#ffd23f" />
    </>
  )
}

/** Lamborghini Aventador: en enda kantig kil från nosen till taket, sexkantiga luftintag. */
export function Aventador() {
  return (
    <>
      <SpeedLines />
      <CarShadow />
      <path
        d="M3 69 L1.6 65 L5 61.6 L22 55.4 L31 53.6 L45 47.4 L55 47 L80 51.6 L96 53.4 L98.4 55.4 L96 61 L97 66 L93 69.5 L87 69.5 L84.6 61.4 L78 57.4 L71 60 L68 69.5 L31.6 70.5 L29.6 61.6 L22.6 57.6 L15 61.4 L12.8 69.8 Z"
        fill="#ffc91a" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M6 61.8 L22 56.6 L31 54.8 L33 56.4 L24 57 L14 60.6 Z" fill="#ffec8a" />
      <path d="M58 48.8 L80 52.8 L95 54.4 L78 54.8 Z" fill="#ffec8a" />
      {/* Rutor och motorhuvens svarta galler */}
      <path d="M32.6 54 L45.4 48.4 L55 48.2 L66 52.4 L58 55.6 L38 56.4 Z" fill="#15141b" />
      <path d="M35.4 54 L45.6 49.6 L47 49.5 L45 55 L39 55.2 Z" fill="#8fc4e6" />
      <path d="M48.6 49.4 L54.6 49.3 L61 52.2 L57 54.4 L46.8 55 Z" fill="#6ea9d0" />
      <path d="M66 50.6 L69 53.2 M70 51.4 L73 53.8 M74 52.2 L77 54.4" stroke="#15141b" strokeWidth="1.6" strokeLinecap="round" />
      {/* Dörrens vassa veck och det sexkantiga intaget */}
      <path d="M33.6 57 L37 66.4 L57 66 M32 60.6 L54 59.4" fill="none" stroke="#b27d00" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 58.6 L66 55.8 L69.4 57.6 L67 63.6 L61 65.6 L58.6 63 Z" fill="#15141b" stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
      <path d="M31.6 68.4 L68.4 67.4 L68 70.4 L32 71.4 Z" fill="#15141b" />
      {/* Y-formade ljus och kantiga nosintag */}
      <path d="M8 61.6 L18 57.6 L15.4 60.8 L10 62.8 Z" fill="#15141b" />
      <path d="M10 61.8 L13 60.8 L16.4 58.8 M13 60.8 L15 60.8" stroke="#ffffff" strokeWidth="0.9" fill="none" strokeLinecap="round" />
      <path d="M3 65.6 L8 63.6 L12 65 L11.6 68.4 L4.4 68.4 Z" fill="#15141b" />
      <path d="M92 55 L97.4 55.6 L96 58.4 L91 57.6 Z" fill="#e3262b" stroke={INK} strokeWidth="0.7" />
      <path d="M88.6 63 L95.6 62 L96 66 L92.6 69.4 L88.8 69.4 Z" fill="#15141b" />
      <Wheel x={22.3} spokes={5} rim="#3f424d" caliper="#ffc91a" />
      <Wheel x={77.6} spokes={5} rim="#3f424d" caliper="#ffc91a" />
    </>
  )
}

/** Bugatti Chiron: rund och kraftig i två blå färger, med en jättestor C-formad båge på sidan. */
export function Chiron() {
  return (
    <>
      <SpeedLines />
      <CarShadow />
      <path
        d="M4 69.4 Q2 67 2.4 62 Q3 58.4 8 56.6 Q16 53.6 26 53 L31 52.4 Q40 45.6 52 45.2 Q65 45 74 48.8 Q84 50.4 93 53 Q97.4 54.4 97.6 58 L97 66 Q96.4 69 93 69.4 L87.4 69.4 A9.6 9.6 0 0 0 68.4 69.4 L30.8 70 A9.6 9.6 0 0 0 11.8 69.8 Z"
        fill="#16285e" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* Ljusblå framdel, som slutar vid bågen */}
      <path d="M4.6 68.6 Q2.8 67 3.2 62.2 Q3.8 59.2 8.4 57.4 Q17 54.4 26 53.8 L31.4 53.2 L34 55 L57 54.6 Q50 60 57 69 L30.8 69.3 A9.6 9.6 0 0 0 11.8 69 Z" fill="#4aa8ee" />
      <path d="M8 59 Q17 55.4 27 54.8 L31 55.4 Q20 56 9 60.4 Z" fill="#b0dcfb" />
      <path d="M74 49.8 Q86 51.6 94.6 54.8 Q84 53.4 73 53 Z" fill="#40569c" />
      {/* Rutorna */}
      <path d="M32.6 53.2 Q41 46.7 52 46.3 Q60 46.2 65.6 48.6 L60 54 L38 54.6 Z" fill="#15141b" />
      <path d="M35.4 53 Q42 48 48.6 47.5 L46.6 53.4 L38.6 53.6 Z" fill="#a4d4f0" />
      <path d="M50.4 47.4 Q58 47 62.6 48.8 L58.4 52.8 L48.4 53.2 Z" fill="#7db4d8" />
      {/* Den stora bågen */}
      <path d="M31 53 Q42 45.8 54 45.8 Q68 46.2 67 53.4 Q65.6 57.4 59.6 58.6 Q55 61.6 57.6 68.4" fill="none" stroke="#e9eef5" strokeWidth="2" strokeLinecap="round" />
      <path d="M59.4 60 Q64 58.4 67 56.6 Q66 62 66.4 66.6 L59.4 67.6 Q57 63 59.4 60 Z" fill="#0b0f24" />
      <path d="M36 55.8 Q36.6 62 40 67 " fill="none" stroke="#2470b0" strokeWidth="1" />
      <path d="M31 68.2 L68.6 67.8 L68.4 70.2 L31 70.6 Z" fill="#0b0f24" />
      {/* Fyra små lampor på rad, grill och baklykta */}
      <path d="M7 59.6 L17.4 56.4 L16.8 58.6 L7.6 61.6 Z" fill="#15141b" />
      <g fill="#ffffff">
        <circle cx="9" cy="60" r="0.8" />
        <circle cx="11.4" cy="59.2" r="0.8" />
        <circle cx="13.8" cy="58.4" r="0.8" />
        <circle cx="16" cy="57.7" r="0.7" />
      </g>
      <path d="M2.8 62.6 L6.4 62.4 L8.6 67.4 L4.6 68 Q3 66 2.8 62.6 Z" fill="#15141b" />
      <path d="M92 55 L97 56.4 L97 58 L91.6 56.8 Z" fill="#ff3b36" />
      <Wheel x={21.3} spokes={9} rim="#d5dae3" caliper="#4aa8ee" />
      <Wheel x={77.9} spokes={9} rim="#d5dae3" caliper="#4aa8ee" />
    </>
  )
}

/** Koenigsegg Jesko: svart ruta som ett hjälmvisir och en enorm vinge högt över bakdelen. */
export function Jesko() {
  return (
    <>
      <CarShadow />
      {/* Vingen, upphängd ovanifrån */}
      <path d="M78 52 L83 40 L87 39 L83.6 53 Z" fill="#23222c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M73 39.6 Q86 35.6 98.4 36 L98.6 39.4 Q86 39 74 42 Z" fill="#ff7a1a" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M95 33 L99 33 L99 44 L95.6 43.4 Z" fill="#23222c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path
        d="M3 69.4 L1.6 66 Q3 62.4 9 60 Q16 56 25 55 Q31 54.6 34 53 Q40 47 50 46.4 Q58 46.4 64 50 Q72 52 80 52 Q90 52.4 97 55.6 L97.6 60 L95 66 L93 69.5 L88 69.5 A9.6 9.6 0 0 0 69 69.5 L33 70.4 A9.6 9.6 0 0 0 14 70 Z"
        fill="#f4f5f8" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8 62.4 Q18 57.6 30 57 L60 60 L70 56 Q84 54.4 96 58.6 L96.6 60 Q84 57 71 59 L60 63 L30 60.4 Q18 60 8 64 Z" fill="#cdd2dc" />
      {/* Visiret: fram- och sidoruta i ett svep */}
      <path d="M32 55 Q40 47.6 50 47.2 Q58 47.2 64.6 51 Q60 55.8 52 56.6 Q41 57.4 32 55 Z" fill="#15141b" />
      <path d="M35.4 54.6 Q42 49.2 50 48.6 Q55 48.6 59 50 Q55 53.6 49 54.6 Q42 55.4 35.4 54.6 Z" fill="#5c87a8" />
      <path d="M38 53.6 Q43.6 50 49 49.6" stroke="#d3ecfb" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* Luftintag i taket och på sidan */}
      <path d="M52 45.8 Q58 44.4 64 48.6 L62 49.4 Q57 46.8 52 46.8 Z" fill="#23222c" />
      <path d="M50 62 Q58 57.4 68 57.2 Q66 61 66.4 66.4 L56 67.6 Q55 63.6 50 62 Z" fill="#15141b" />
      <path d="M39 57.4 Q39 63 42.6 67.4" fill="none" stroke="#8f96a5" strokeWidth="1" />
      {/* Orange detaljer */}
      <path d="M1.6 67.6 L13.4 67.6 L13.4 70.4 L2.6 70.6 Z M32.6 69 L69 68 L69 70.8 L32.6 71.6 Z" fill="#ff7a1a" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M8 61.4 Q13 58 19.6 57 Q18 60.4 12 62.4 Z" fill="#15141b" />
      <path d="M10.4 61.2 Q14 59 17.6 58.2" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" />
      <path d="M92 55.4 L97 57.2 L96.8 59.4 L92 57.6 Z" fill="#ff3b36" />
      <path d="M89 63.6 L95.6 62 L93.6 69.4 L88.6 69.4 Z" fill="#23222c" />
      <Wheel x={23.5} spokes={7} rim="#565a68" caliper="#ff7a1a" />
      <Wheel x={78.5} spokes={7} rim="#565a68" caliper="#ff7a1a" />
    </>
  )
}

/** McLaren P1: orange droppe med urgröpt dörr, svart undersida och snorkel på taket. */
export function McLarenP1() {
  return (
    <>
      <SpeedLines />
      <CarShadow />
      <path d="M80 53 L84 47.4 L86 47.4 L84 54 Z" fill="#23222c" />
      <path d="M79 46.4 Q88 44.6 97.6 46.6 L97.4 49 Q88 47.6 79.4 48.8 Z" fill="#23222c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path
        d="M4 69.4 Q1.8 67 2.6 63.6 Q6 58 14 55.4 Q21 53 27 54.4 L31 54.4 Q38 47 48 45.6 Q56 45 62 47.8 Q68 51.4 76 52 Q86 52 93 54.6 Q97 56 97 59 L94 64 L93 69.4 L88 69.4 A9.6 9.6 0 0 0 69 69.4 L32.6 70.2 A9.6 9.6 0 0 0 13.6 69.8 Z"
        fill="#ff8412" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M7 60.6 Q14 56 22 55.2 Q27 55.2 30 56.2 Q20 56.6 9 62 Z" fill="#ffc27a" />
      <path d="M70 52.8 Q84 52.6 94 56.4 Q82 55 70 56.4 Z" fill="#ffc27a" />
      {/* Droppformat glas och svart tak med snorkel */}
      <path d="M31.6 55 Q38.6 47.8 48 46.6 Q55 46.2 60.6 48.6 Q63 51 58 54.6 Q48 57 37 56.6 Z" fill="#15141b" />
      <path d="M52 45 Q59 43.4 66 49.6 L63 49.6 Q58 46.6 52 46.6 Z" fill="#15141b" />
      <path d="M34.6 54.6 Q40.4 48.8 47 48 L45.6 55.2 L38 55.2 Z" fill="#9fcfeb" />
      <path d="M48.8 47.8 Q55 47.4 58.8 49.4 Q60 51 56.4 53.4 Q52 54.8 47.4 55 Z" fill="#76aed3" />
      {/* Dörren är som urgröpt av vinden */}
      <path d="M36 58.6 Q48 57.6 56 60.4 Q62 57 69 56.4 Q66.6 60 67 66.6 L46 68 Q36 66 34.6 61 Z" fill="#c85a00" />
      <path d="M46 68 Q50 61.4 57 61 Q62 58.4 68 57.4 Q66.4 61 66.8 66.8 Z" fill="#15141b" />
      <path d="M32.6 67.8 L69 67.2 L69 70.6 L32.6 71.2 Z" fill="#15141b" />
      {/* Bågformad strålkastare, nosens intag och smal baklykta */}
      <path d="M7.4 60.6 Q12 56.4 19 56 Q15.6 58.6 16 61.4 Q11 60.4 7.4 60.6 Z" fill="#15141b" />
      <path d="M9.4 59.8 Q13 57.4 17 57 Q14.8 58.6 14.8 60.2" stroke="#ffffff" strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 64 L11 64.6 L12 69 L4.6 69 Q2.6 67 3 64 Z" fill="#15141b" />
      <path d="M90 55 Q96 56.2 96 59 L93.4 62.6" stroke="#ff3b36" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M88.8 62 L93.6 61.4 L92.4 69 L88.6 69 Z" fill="#15141b" />
      <Wheel x={23} spokes={10} rim="#8d92a0" caliper="#ffd23f" />
      <Wheel x={78.4} spokes={10} rim="#8d92a0" caliper="#ffd23f" />
    </>
  )
}

/** Porsche 911 GT3: runda lyktor, den klassiska taklinjen och en vinge upphängd i svanhalsar. */
export function Porsche911() {
  return (
    <>
      <CarShadow />
      <path
        d="M4 69.4 Q2.4 67 3 62 Q4 57 10 54.4 Q16 52 22 52.4 L31 52 Q38 44.6 45 42.6 Q53 41 61 43 Q74 46.6 86 52 Q94 54 96 57.4 Q97.6 61 96.6 65.6 Q96 69 93 69.4 L86 69.4 A9.6 9.6 0 0 0 67 69.4 L32.4 69.8 A9.6 9.6 0 0 0 13.4 69.6 Z"
        fill="#6fcf2e" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* Vingen hänger ovanifrån */}
      <path d="M80 49.6 Q82 40 90 40.6 L90 42.6 Q84.6 42.4 84 51.4 Z" fill="#23222c" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M81 42.8 Q90 41.6 98.6 43.4 L98.4 46 Q90 44.6 81.4 45.4 Z" fill="#23222c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      <path d="M12 55 Q20 53 31 53.4 L30 55 Q20 54.8 11.4 56.8 Z" fill="#c3f29a" />
      <path d="M69 47.4 Q80 51 92 54.8 Q82 54.4 70 55 Q74 52 69 47.4 Z" fill="#97e35c" />
      {/* Sidorutorna: den bakre slutar i en spets */}
      <path d="M33 52.4 Q39.4 45.6 46 43.9 Q53 42.6 60 44.2 Q67 46.4 71 51 L66 53 L36 53.6 Z" fill="#15141b" />
      <path d="M35.6 52 Q41 46.4 46.4 45.1 L52.4 44.6 L52.6 52 L38 52.4 Z" fill="#a4d4f0" />
      <path d="M54.2 44.6 Q59 44.8 62 46 Q66 47.8 68.6 50.6 L65 51.7 L54.4 52 Z" fill="#7db4d8" />
      <path d="M41.6 51.8 L47 45.4 L49.4 45.2 L44 51.8 Z" fill="#ffffff" opacity="0.5" />
      <path d="M35 54 Q35 62 38 67 L55.4 66.6 Q58 60 55 53.4" fill="none" stroke="#3c8a10" strokeWidth="1" />
      <path d="M49.6 56.8 L53.6 56.7" stroke="#15141b" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M36 50.4 L40 49.6 Q41.4 51.4 40 53 L36.6 53 Z" fill="#6fcf2e" stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
      {/* Rund lykta, nos, sidokjol och ljusrad bak */}
      <ellipse cx="11.6" cy="57.6" rx="3.2" ry="3.8" transform="rotate(18 11.6 57.6)" fill="#f7fbff" stroke={INK} strokeWidth="1.1" />
      <circle cx="11" cy="57.6" r="1.3" fill="#9db9cc" />
      <path d="M3.2 64 L11 63.6 L12.4 68.6 L4.6 68.8 Q3 67 3.2 64 Z" fill="#15141b" />
      <path d="M1.6 69.2 L13.2 68.8 L13.2 71 L3 71.2 Z M32.4 68 L67.2 67.6 L67.2 70.4 L32.4 70.8 Z" fill="#15141b" />
      <path d="M89 55.4 L96 57.4 L96.6 59.4 L89 57.2 Z" fill="#ff3b36" stroke={INK} strokeWidth="0.6" />
      <path d="M86.8 65.4 L96 63.6 L95 68.8 L87 69 Z" fill="#15141b" />
      <Wheel x={22.9} spokes={10} rim="#e0b84a" caliper="#ffd23f" />
      <Wheel x={76.5} spokes={10} rim="#e0b84a" caliper="#ffd23f" />
    </>
  )
}

/** Pagani Huayra: rund glaskupa, mjuka höfter, spegel på skaft och fyra avgasrör i en ring. */
export function Huayra() {
  return (
    <>
      {/* Vinden, som bilen har fått sitt namn av */}
      <g stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6">
        <path d="M54 38 Q72 32 86 37 Q94 40.6 90 43.4 Q86 45 85.4 41.4" />
        <path d="M66 43 Q74 40.6 80 42.4" />
      </g>
      <CarShadow />
      <path
        d="M4.6 69.4 Q1.4 67.4 2 64.6 Q4 60.4 11 57.6 Q18 53.4 25 54.2 Q30 55 33 54.6 Q38 45.8 48 44.8 Q57 44.8 62 49.6 Q66 53 72 51.6 Q82 48.8 91 52.8 Q97.6 56 97.4 60 Q96.6 63 93.4 64 L92 69.4 L87.8 69.4 A9.6 9.6 0 0 0 68.8 69.4 L33 70 A9.6 9.6 0 0 0 14 69.8 Z"
        fill="#b9783f" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8 60.6 Q17 55 25 55.6 Q29 56 31 57 Q20 57 10 62 Z" fill="#edbd88" />
      <path d="M70 53.4 Q82 50.2 92 55 Q82 53.8 71 56.8 Z" fill="#edbd88" />
      {/* Glaskupan med dörren som går långt upp i taket */}
      <path d="M33.6 55.2 Q39 46.8 48 45.9 Q56 46 60.8 50.6 Q61.4 54 57 56.4 Q44 58.4 33.6 55.2 Z" fill="#15141b" />
      <path d="M36.6 54.8 Q41 48.4 47.4 47.3 L46.6 56 Q41 56 36.6 54.8 Z" fill="#a9d8f2" />
      <path d="M49 47.3 Q55 47.4 59 51.2 Q59 53.6 56 55 Q52 56 48.2 56 Z" fill="#7bb4d8" />
      <path d="M48.2 44.8 Q48.6 58 44.6 67.6 M36.4 57.4 Q36.4 63 39.6 67.6" fill="none" stroke="#6b3f18" strokeWidth="1" />
      {/* Bladformad spegel på skaft */}
      <path d="M33.6 54.6 L32 50" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M27.6 50.6 Q30 46.8 34.6 47.6 Q33 51.2 27.6 50.6 Z" fill="#b9783f" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {/* Mörk kolfiber nertill och intag bakom dörren */}
      <path d="M50 65.6 Q58 58 68.6 57.6 Q66.6 61.4 67 66.8 L52 67.8 Z" fill="#2b2228" />
      <path d="M33 67.2 L69 66.6 L68.8 70.2 L33 70.8 Z M4 65.6 L13 65.4 L13.6 69.6 L5 69.6 Q3 68 4 65.6 Z" fill="#2b2228" />
      <g fill="#ffffff" stroke={INK} strokeWidth="0.7">
        <ellipse cx="12.4" cy="59.6" rx="2" ry="1.5" transform="rotate(-24 12.4 59.6)" />
        <ellipse cx="17" cy="57.6" rx="2" ry="1.4" transform="rotate(-20 17 57.6)" />
      </g>
      {/* Avgasrören */}
      <circle cx="94.4" cy="58.8" r="3.6" fill="#2b2228" stroke={INK} strokeWidth="0.8" />
      <g fill="#dfe3ea">
        <circle cx="93" cy="57.4" r="1.1" />
        <circle cx="95.8" cy="57.4" r="1.1" />
        <circle cx="93" cy="60.2" r="1.1" />
        <circle cx="95.8" cy="60.2" r="1.1" />
      </g>
      <path d="M88 53 L91 54.2" stroke="#ff3b36" strokeWidth="1.8" strokeLinecap="round" />
      <Wheel x={23.4} spokes={14} rim="#e3e6ec" caliper="#d7263d" />
      <Wheel x={78.3} spokes={14} rim="#e3e6ec" caliper="#d7263d" />
    </>
  )
}

/** Aston Martin Valkyrie: droppformad cockpit, luft under hela bilen och en fena bak – nästan en racerbil. */
export function Valkyrie() {
  return (
    <>
      <SpeedLines />
      <CarShadow />
      {/* Golvet, som ligger som en egen platta under karossen */}
      <path d="M1.4 69 L14 68 L14 71 L2.4 71.6 Z M33 68.6 L69 68.6 L69 71.4 L33 71.4 Z M87 66 L99 58 L99 66 L93 71 L87 71 Z" fill="#23222c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {/* Fena och vinge */}
      <path d="M60 50 L80 45.6 L83 53 L66 53.6 Z" fill="#0c4a3d" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M84 49.4 Q92 47.4 99 48.6 L98.8 51.2 Q92 50.4 84.6 52 Z" fill="#23222c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {/* Hytten som en droppe */}
      <path d="M29 57 Q37 48.4 47 47 Q56 46.6 64 50.6 Q74 54.6 84 55 L80 60 L58 66 Q44 68.6 36 65 Z" fill="#128a6c" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M32 56.6 Q39 49.4 47.4 48.2 Q54 48 60 51 Q56 56 46 57.6 Q38 58.6 32 56.6 Z" fill="#15141b" />
      <path d="M35.4 56 Q41 50.8 47 49.7 L45.4 56.4 Q40 57 35.4 56 Z" fill="#a9d8f2" />
      <path d="M48.8 49.5 Q53.6 49.4 57.4 51.2 Q54 54.6 47.2 56 Z" fill="#7bb4d8" />
      {/* Fristående skärmar över hjulen */}
      <path d="M3 67.4 L2 64.4 Q6 60 13 57.4 Q20 53.8 28 55.6 Q34 58 37 64 L33.4 66 Q31 58.4 23.4 58.4 Q15 58.6 13.6 67.6 Z" fill="#17a583" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M66 65 Q66.6 56.6 74 53.4 Q84 50.6 97.6 54.6 L98 57 L88 64.6 Q85.6 57.6 78.4 57.6 Q71 57.8 68.8 66.6 Z" fill="#17a583" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 61.4 Q16 56.4 24 56 Q17 57.6 9 63 Z M73 55 Q82 52.4 93 54.8 Q82 54.4 73 56.6 Z" fill="#8ae6cd" />
      {/* Den öppna tunneln vid sidan */}
      <path d="M38 63 Q50 64 66 58.4 L66 66 L60 68.4 L40 68.4 Q36 66 38 63 Z" fill="#15141b" />
      <path d="M40 65.8 Q52 66.4 64 62" stroke="#c8f04a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M8.4 61.4 L14.6 58.4 L14 60.6 L9 62.8 Z" fill="#ffffff" stroke={INK} strokeWidth="0.7" strokeLinejoin="round" />
      <path d="M93.4 55 L97.6 56 L95 58.4 Z" fill="#ff3b36" />
      <path d="M3 67.8 L13 66.8" stroke="#c8f04a" strokeWidth="1.3" strokeLinecap="round" />
      <Wheel x={23.4} spokes={12} rim="#6b6f7d" caliper="#c8f04a" />
      <Wheel x={78.3} spokes={12} rim="#6b6f7d" caliper="#c8f04a" />
    </>
  )
}

/** Ford GT: blå med vita ränder och ett hål rakt igenom bakom hytten, där luften blåser. */
export function FordGT() {
  return (
    <>
      <SpeedLines />
      <CarShadow />
      {/* Motordelen, smal som en droppe – syns genom hålet */}
      <path d="M56 50 Q68 53 84 57 L74 60 L69 69.6 L56 69.6 Z" fill="#101935" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
      {/* Bakskärmen med bågen upp mot taket */}
      <path d="M57.6 47.4 Q70 48 81 50.8 Q91 51.8 96 54.4 L97.4 58.4 L95.4 65 L93 69.4 L87.4 69.4 A9.6 9.6 0 0 0 68.4 69.4 L60 69.6 Q63.6 61 70 57.4 Q74 55.2 73.6 53.6 Q66 50.6 57 50.4 Z" fill="#2167e0" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Fram och hytt */}
      <path d="M4 69.4 L2 66 Q3 62 9 59.4 Q16 55.6 24 54.8 Q30 54.6 33 53.8 Q40 47.4 49 46.6 Q56 46.4 60 48.6 Q61 52 58 57 Q55 63 56 69.6 L32 70 A9.6 9.6 0 0 0 13 69.8 Z" fill="#2167e0" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M7 61.6 Q16 56.6 24 55.9 Q29 55.7 32 56.4 Q19 57.4 8.4 63 Z" fill="#8fb8ff" />
      <path d="M72 50.4 Q86 51.4 95 55 Q86 54.2 76 54.6 Z" fill="#8fb8ff" />
      {/* Rutorna */}
      <path d="M33.6 54.4 Q40.6 48.4 49 47.7 Q55 47.6 58.4 49.4 Q58.4 52.4 56 55.6 L38 56.4 Z" fill="#15141b" />
      <path d="M36.6 54.2 Q42 49.8 47.8 49.1 L46.2 55 L39.4 55.2 Z" fill="#a9d8f2" />
      <path d="M49.4 49 Q54.4 48.8 57 50.2 Q56.6 52.6 55 54.5 L47.8 54.9 Z" fill="#7bb4d8" />
      {/* Vita ränder: över taket och längs tröskeln */}
      <path d="M44 48 Q50 46.4 56 47.4" stroke="#ffffff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M33 65 L55.6 64.6 L55.6 66.4 L33.4 66.8 Z M33.4 67.6 L55.8 67.2 L55.8 68.2 L33.6 68.6 Z" fill="#ffffff" />
      <path d="M38.4 57.4 Q38.4 61 40 64.4" fill="none" stroke="#123f94" strokeWidth="1" />
      <path d="M32 69.4 L68.4 69.2 L68.2 71 L32 71.2 Z" fill="#15141b" />
      {/* Strålkastare, nosintag och de runda baklyktorna */}
      <path d="M8.6 60.8 Q13 57.8 18.4 57.4 L15 60.4 L10 62.6 Z" fill="#f7fbff" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M3 65.4 L10 64.6 L12 69 L4.4 69 Z" fill="#15141b" />
      <ellipse cx="94.6" cy="58" rx="1.8" ry="2.8" fill="#ff3b36" stroke={INK} strokeWidth="0.9" />
      <ellipse cx="94.8" cy="58" rx="0.7" ry="1.2" fill="#3a0d10" />
      <path d="M88.6 64.6 L94.8 63.6 L92.8 69 L88.2 69 Z" fill="#15141b" />
      <Wheel x={22.5} spokes={5} rim="#e3e6ec" caliper="#ff8412" />
      <Wheel x={77.9} spokes={5} rim="#e3e6ec" caliper="#ff8412" />
    </>
  )
}

/** Mercedes-AMG One: silver med Formel 1-snorkel på taket, lång hajfena och släta fälgar. */
export function AmgOne() {
  return (
    <>
      <CarShadow />
      {/* Hajfenan */}
      <path d="M54 45.4 L82 43.4 Q86 47 88 54 L64 53 Z" fill="#23222c" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M60 47.4 L80.6 45.6" stroke="#1fd6c1" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M3 69.4 L1.8 65.4 Q4 61 11 58.4 Q18 54.6 26 55.4 L33 55 Q39 48 47 46.4 Q54 45.8 59 48.4 Q66 53.4 76 52.6 Q88 51.8 98 55.4 L98.6 58 L95 62 L93 69.4 L88.4 69.4 A9.6 9.6 0 0 0 69.4 69.4 L32.8 70 A9.6 9.6 0 0 0 13.8 69.8 Z"
        fill="#c5ccd6" stroke={INK} strokeWidth="1.5" strokeLinejoin="round"
      />
      <path d="M8 61.4 Q17 56.4 26 56.6 L31 57.2 Q18 58 9 63 Z M70 54.4 Q84 52.8 96 56 Q84 55.4 70 57.4 Z" fill="#ffffff" />
      {/* Snorkeln */}
      <path d="M46 45.8 L47.6 41.6 Q54 40.8 60 44.6 L64 50 L58 49 Q53 46 46 45.8 Z" fill="#23222c" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M46.8 45.2 L48 42.6 L50.4 42.5 L49.6 45.4 Z" fill="#6b7280" />
      <path d="M33.6 55.8 Q39.6 48.8 47 47.5 Q54 47.2 58.6 50 Q57.4 54.4 52 56.6 Q42 58 33.6 55.8 Z" fill="#15141b" />
      <path d="M36.8 55.2 Q41.4 50 46.6 49 L45 56 Q40.6 56.2 36.8 55.2 Z" fill="#a9d8f2" />
      <path d="M48.2 48.9 Q53.4 48.6 56.6 50.6 Q55.2 53.6 51.4 55.2 L46.6 55.9 Z" fill="#7bb4d8" />
      {/* Svart sida med turkos rand */}
      <path d="M40 66.8 Q48 59.4 56 60.6 Q62 57.6 70 57.4 Q67.4 61.6 67.8 66.6 Z" fill="#23222c" />
      <path d="M41.6 65.6 Q48.6 60.8 55.4 61.8 Q61 59.6 67 58.8" stroke="#1fd6c1" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M37 57.8 Q36.6 62.4 39.4 66.8" fill="none" stroke="#7b8493" strokeWidth="1" />
      <path d="M32.6 67.2 L69.6 66.6 L69.4 70.4 L32.8 71 Z M2 66 L12.6 65 L13.6 70 L3 70.4 Z" fill="#23222c" />
      <path d="M9 61.4 Q14 58.4 20 58 Q18 60.8 12 62.4 Z" fill="#15141b" />
      <path d="M11.4 61.2 Q14.6 59.6 18 59.1" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path d="M92.6 55.6 L98 57 L97 58.4 L92.4 57.2 Z" fill="#ff3b36" />
      <path d="M89 62.4 L94.6 61.6 L92.8 69 L89 69 Z" fill="#23222c" />
      {/* Fälgarna är nästan helt täckta, som på en racerbil */}
      {[23.3, 78.9].map((x) => (
        <g key={x}>
          <Wheel x={x} spokes={10} rim="#565d6b" />
          <circle cx={x} cy="66" r="4.4" fill="#343843" stroke="#1fd6c1" strokeWidth="0.7" />
          <circle cx={x} cy="66" r="1.2" fill="#c5ccd6" />
        </g>
      ))}
    </>
  )
}
