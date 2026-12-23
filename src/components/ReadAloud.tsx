import { useEffect, useState } from 'react'
import { hasLocalVoice, speak, stopSpeaking } from '../game/speech'

/**
 * 🔊 som läser upp en svensk text. Visas bara om enheten har en egen svensk röst –
 * texten skickas aldrig till en server (se speech.ts). Tystnar när man går vidare.
 */
export function ReadAloud({ text }: { text: string }) {
  const [available, setAvailable] = useState(() => hasLocalVoice('sv-SE'))

  // Rösterna kan dyka upp en stund efter att sidan har laddats.
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const update = () => setAvailable(hasLocalVoice('sv-SE'))
    window.speechSynthesis.addEventListener?.('voiceschanged', update)
    update()
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', update)
      stopSpeaking()
    }
  }, [])

  if (!available) return null
  return (
    <button className="speak-btn speak-btn-small read-aloud" onClick={() => speak(text, 'sv-SE')} aria-label="Läs upp">
      🔊
    </button>
  )
}
