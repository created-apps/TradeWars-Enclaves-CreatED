'use client'

import Globe from '@/components/Globe'
import GlobeTooltip from '@/components/GlobeTooltip'
import Scenarios from '@/components/Scenarios'
import DateSelector from '@/components/DateSelector'
import StatsRow from '@/components/StatsRow'
import NewsTicker from '@/components/NewsTicker'
import { useTrade } from '@/context/TradeContext'

export default function GlobeView() {
  const { state } = useTrade()
  const useuOk = state.euUS < 55 && state.usCN < 65
  const cneuOk = state.usCN < 30 && state.cnUS < 30
  const rer = state.usCN > 45 || state.cnUS > 45

  return (
    <div className="globe-side">
      <Scenarios />
      <DateSelector />
      <div style={{ position: 'relative', flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' }}>
        <Globe />
        <div
          className="route-label"
          style={{
            top: '16%', right: '5%',
            background: 'rgba(0,180,216,.11)',
            border: '1px solid rgba(0,180,216,.3)',
            color: '#00b4d8',
            opacity: useuOk ? 1 : 0.45,
          }}
        >
          🇺🇸 → 🇪🇺 {useuOk ? 'active' : 'stressed'}
        </div>
        <div
          className="route-label"
          style={{
            top: '27%', right: '4%',
            background: 'rgba(230,57,70,.11)',
            border: '1px solid rgba(230,57,70,.3)',
            color: '#e63946',
            opacity: !cneuOk ? 1 : 0.35,
          }}
        >
          🇨🇳 → 🇪🇺 {cneuOk ? 'active' : 'blocked'}
        </div>
        <div
          className="route-label"
          style={{
            bottom: '29%', left: '4%',
            background: 'rgba(244,162,97,.11)',
            border: '1px solid rgba(244,162,97,.3)',
            color: '#f4a261',
            opacity: rer ? 1 : 0.18,
          }}
        >
          ⤳ Rerouting via India
        </div>
        <GlobeTooltip />
      </div>
      <StatsRow />
      <NewsTicker />
    </div>
  )
}
