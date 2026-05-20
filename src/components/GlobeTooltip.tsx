'use client'

import { useTrade } from '@/context/TradeContext'
import { getColor } from '@/lib/compute'

export default function GlobeTooltip() {
  const { state } = useTrade()

  const euTariff = Math.round((state.euUS + state.usCN * 0.1) / 1.1)
  const euVol = (2.4 - state.euUS * 0.015).toFixed(1)

  return (
    <div className="globe-tooltip">
      <div className="tt-flag">🇪🇺</div>
      <div className="tt-name">European Union</div>
      <div className="tt-row">
        <span className="tt-k">Tariff rate</span>
        <span className="tt-v" style={{ color: getColor(euTariff) }}>{euTariff}%</span>
      </div>
      <div className="tt-row">
        <span className="tt-k">Trade vol.</span>
        <span className="tt-v" style={{ color: '#57cc99' }}>${euVol}T</span>
      </div>
      <div className="tt-row">
        <span className="tt-k">Status</span>
        <span className="tt-v" style={{ color: '#00b4d8' }}>Selected ✦</span>
      </div>
    </div>
  )
}
