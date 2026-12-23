/**
 * Ljudeffekter skapade direkt i koden (Web Audio API) – inga ljudfiler behövs.
 * OBS iPhone: om telefonen står på ljudlöst (knappen på sidan) hörs inget.
 */

let ctx: AudioContext | null = null
let enabled = true

export function setSoundEnabled(on: boolean) {
  enabled = on
}

function audio(): AudioContext | null {
  if (!enabled) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', volume = 0.15, slideTo?: number) {
  const a = audio()
  if (!a) return
  const t0 = a.currentTime + start
  const osc = a.createOscillator()
  const gain = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(gain).connect(a.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.05)
}

let noise: AudioBuffer | null = null

/** En sekund "brus" som varje handklapp klipps ut från. */
function noiseBuffer(a: AudioContext): AudioBuffer {
  if (noise) return noise
  noise = a.createBuffer(1, a.sampleRate, a.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  return noise
}

/** En handklapp = en kort smäll av filtrerat brus. */
function clap(a: AudioContext, when: number, volume: number) {
  const src = a.createBufferSource()
  src.buffer = noiseBuffer(a)
  const filter = a.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 900 + Math.random() * 1800
  filter.Q.value = 0.8 + Math.random()
  const gain = a.createGain()
  const decay = 0.03 + Math.random() * 0.05
  gain.gain.setValueAtTime(0.0001, when)
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.0001, when + decay)
  src.connect(filter).connect(gain).connect(a.destination)
  src.start(when, Math.random() * 0.9, decay + 0.02)
}

/** Applåder: massor av handklappar från en "publik" som tystnar efter en stund. */
function applause(seconds = 1.8, people = 14) {
  const a = audio()
  if (!a) return
  const t0 = a.currentTime + 0.05
  for (let p = 0; p < people; p++) {
    // Varje person klappar i sin egen takt (ca 4–7 klapp per sekund).
    const interval = 0.14 + Math.random() * 0.1
    const stop = seconds * (0.6 + Math.random() * 0.4)
    for (let t = Math.random() * interval; t < stop; t += interval * (0.85 + Math.random() * 0.3)) {
      const fade = 1 - t / seconds
      clap(a, t0 + t, 0.12 * fade * (0.5 + Math.random() * 0.5))
    }
  }
}

export const sounds = {
  tap: () => tone(700, 0, 0.05, 'sine', 0.05),
  /** Rätt svar: "pling" + applåder. `big` = extra lång jubel (flera rätt i rad). */
  correct: (big = false) => {
    tone(1047, 0, 0.12)
    tone(1319, 0.1, 0.22)
    if (big) tone(1568, 0.22, 0.3)
    applause(big ? 2.8 : 1.8, big ? 24 : 14)
  },
  wrong: () => tone(260, 0, 0.3, 'triangle', 0.2, 160),
  fanfare: () => {
    ;[523, 659, 784].forEach((f, i) => tone(f, i * 0.12, 0.15, 'triangle', 0.18))
    ;[523, 659, 784, 1047].forEach((f) => tone(f, 0.4, 0.7, 'triangle', 0.08))
  },
  sticker: () => {
    tone(1568, 0, 0.08)
    tone(2093, 0.08, 0.18)
  },
  /**
   * Ett helt album klart! Egen, längre fanfar som bara spelas då: trumvirvel, en segermelodi
   * och ett stort ackord, och sedan en lång applåd från en stor publik.
   */
  albumComplete: () => {
    for (let i = 0; i < 12; i++) tone(180 + i * 4, i * 0.06, 0.05, 'square', 0.04)
    const melody: [number, number, number][] = [
      [523, 0.8, 0.14],
      [523, 0.95, 0.14],
      [523, 1.1, 0.14],
      [659, 1.25, 0.45],
      [587, 1.75, 0.14],
      [659, 1.9, 0.14],
      [784, 2.05, 0.7],
    ]
    for (const [f, t, d] of melody) tone(f, t, d, 'triangle', 0.2)
    ;[523, 659, 784, 1047, 1319].forEach((f) => tone(f, 2.8, 1.6, 'triangle', 0.07))
    setTimeout(() => applause(4.5, 34), 2600)
  },
  /** Ett hemligt bonuskort: ett magiskt "pling-pling" uppåt och lite applåder. */
  bonus: () => {
    ;[784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => tone(f, i * 0.08, 0.25, 'sine', 0.09))
    tone(2637, 0.55, 0.5, 'triangle', 0.06)
    applause(2, 16)
  },
  /** Startpaketet rivs upp: ett "swoosh" uppåt. */
  packOpen: () => {
    tone(300, 0, 0.35, 'sawtooth', 0.05, 1600)
    tone(1200, 0.3, 0.25, 'sine', 0.08, 2400)
  },
  /** Ett nytt kort vänds fram: glittrigt arpeggio. */
  cardReveal: () => {
    ;[1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.2, 'sine', 0.1))
    applause(1.6, 12)
  },
  /** En superbil: motorn varvar upp genom tre växlar. */
  engine: () => {
    const a = audio()
    if (!a) return
    // [start, längd, från, till] i sekunder och hertz – varje rad är en växel.
    const gears: [number, number, number, number][] = [
      [0, 0.55, 55, 170],
      [0.6, 0.6, 95, 230],
      [1.25, 1.1, 130, 300],
    ]
    const filter = a.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1100
    filter.connect(a.destination)
    for (const [start, dur, from, to] of gears) {
      // Två lätt ostämda toner och en oktav under ger ett morrande i stället för ett pip.
      for (const [detune, type, volume] of [[1, 'sawtooth', 0.14], [1.015, 'sawtooth', 0.1], [0.5, 'square', 0.08]] as const) {
        const t0 = a.currentTime + start
        const osc = a.createOscillator()
        const gain = a.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(from * detune, t0)
        osc.frequency.exponentialRampToValueAtTime(to * detune, t0 + dur)
        gain.gain.setValueAtTime(0.0001, t0)
        gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.06)
        gain.gain.setValueAtTime(volume, t0 + dur * 0.8)
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
        osc.connect(gain).connect(filter)
        osc.start(t0)
        osc.stop(t0 + dur + 0.05)
      }
    }
  },
}
