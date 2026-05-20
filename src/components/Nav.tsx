'use client'

import { useTrade } from '@/context/TradeContext'
import type { TabId } from '@/lib/tradeData'

const TABS: { id: TabId; label: string }[] = [
  { id: 'globe', label: 'Globe' },
  { id: 'compare', label: 'Compare' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'data', label: 'Data' },
]

export default function Nav() {
  const { state, setTab, reset } = useTrade()

  const handleShare = () => {
    const params = new URLSearchParams({
      usCN: String(state.usCN),
      cnUS: String(state.cnUS),
      euUS: String(state.euUS),
      inCN: String(state.inCN),
      ruEU: String(state.ruEU),
      brUS: String(state.brUS),
      scenario: state.scenario,
    })
    const url = `${window.location.origin}?${params}`
    navigator.clipboard.writeText(url).catch(() => {})
    window.history.replaceState({}, '', `?${params}`)
  }

  return (
    <nav>
      <div className="logo">
        <div className="logo-icon">🌐</div>
        <div className="logo-text">Trade<em>Wars</em></div>
        <div className="logo-tag">Tariff Simulator</div>
      </div>
      <div className="nav-center">
        {TABS.map(tab => (
          <div
            key={tab.id}
            className={`nav-pill${state.activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <div className="nav-right">
        <div className="nav-btn ghost" onClick={reset}>↺ Reset</div>
        <div className="nav-btn" onClick={handleShare}>Share ↗</div>
      </div>
    </nav>
  )
}
