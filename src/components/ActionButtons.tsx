'use client'

import { useTrade } from '@/context/TradeContext'

export default function ActionButtons() {
  const { reset, randomize, runSimulation, state } = useTrade()

  const simLabel = state.simRunning ? '⚙ Simulating...' : '🌍 Run Simulation'
  const simClass = state.simRunning ? 'action-btn shimmer' : 'action-btn primary'

  return (
    <div className="action-btns">
      <button className="action-btn" onClick={reset}>↺ Reset</button>
      <button className="action-btn" onClick={randomize}>🎲 Random</button>
      <button className={simClass} onClick={runSimulation} disabled={state.simRunning}>
        {simLabel}
      </button>
    </div>
  )
}
