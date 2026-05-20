'use client'

import { useTrade } from '@/context/TradeContext'
import { COMMODITY_INFO } from '@/lib/tradeData'

export default function Commodities() {
  const { state, setCommodity } = useTrade()

  return (
    <div className="panel-section">
      <div className="section-head">
        <span className="section-title">Commodity Focus</span>
      </div>
      <div className="com-grid">
        {Object.entries(COMMODITY_INFO).map(([key, info]) => (
          <div
            key={key}
            className={`com-chip${state.commodity === key ? ' active' : ''}`}
            onClick={() => setCommodity(key)}
            title={info.description}
          >
            {info.icon} {info.label}
          </div>
        ))}
      </div>
    </div>
  )
}
