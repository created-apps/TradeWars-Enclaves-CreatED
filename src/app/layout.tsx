import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TradeWars — Tariff Simulator',
  description: 'Interactive global trade war simulator with real-time tariff controls and globe visualization. Data sourced from WTO, EU Council, and IMF (May 2026).',
  keywords: ['trade war', 'tariffs', 'global trade', 'simulator', 'WTO', 'US China trade'],
  openGraph: {
    title: 'TradeWars — Tariff Simulator',
    description: 'Explore global trade dynamics with interactive tariff controls and live globe visualization.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
