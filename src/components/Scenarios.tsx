'use client'

import { useTrade } from '@/context/TradeContext'
import { SCENARIOS, monthIdxToLabel, getSnapshotForIdx } from '@/lib/tradeData'

const SCENARIO_KEYS = ['baseline', 'may2026', 'peak2025', 'brexit', 'opec', 'india']

export default function Scenarios() {
  const { state, loadScenario } = useTrade()
  const isHistory = state.historyIdx !== null

  const historySnap = isHistory ? getSnapshotForIdx(state.historyIdx!) : null
  const historyLabel = isHistory
    ? `${monthIdxToLabel(state.historyIdx!)} — ${historySnap!.label}`
    : null

  return (
    <div className="scenarios">
      <div className="sc-label">Scenario</div>

      {isHistory ? (
        <div
          className="sc-chip active"
          style={{
            background: 'rgba(0,180,216,.14)',
            borderColor: 'rgba(0,180,216,.42)',
            color: '#00b4d8',
            maxWidth: 300,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={historyLabel ?? ''}
        >
          ⏱ {historyLabel}
        </div>
      ) : (
        SCENARIO_KEYS.map(key => (
          <div
            key={key}
            className={`sc-chip${state.scenario === key ? ' active' : ''}`}
            onClick={() => loadScenario(key)}
            title={SCENARIOS[key].description}
          >
            {SCENARIOS[key].label}
          </div>
        ))
      )}
    </div>
  )
}
