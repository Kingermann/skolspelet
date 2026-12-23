import type { ReactNode } from 'react'
import { Header } from './Header'

/** Raden överst i en spelrunda: ✕ (frågar först, så att ingen råkar avsluta) och rundans val som chips. */
export function RoundHeader({ onQuit, children }: { onQuit: () => void; children: ReactNode }) {
  return (
    <Header
      onBack={() => {
        if (window.confirm('Vill du avsluta rundan?')) onQuit()
      }}
      backIcon="✕"
      backLabel="Avsluta rundan"
    >
      {children}
    </Header>
  )
}
