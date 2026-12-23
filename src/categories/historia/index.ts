import { defineCategory } from '../types'
import { HistoriaPlay } from './HistoriaPlay'
import { HistoriaSetup } from './HistoriaSetup'
import type { HistorySettings } from './settings'

export const historia = defineCategory<HistorySettings>({
  id: 'historia',
  name: 'Historia',
  icon: '🏰',
  color: '#a8324f',
  Setup: HistoriaSetup,
  Play: HistoriaPlay,
})
