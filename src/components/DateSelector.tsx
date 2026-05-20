'use client'

import { useMemo, useCallback } from 'react'
import { useTrade } from '@/context/TradeContext'
import {
  HISTORY_TOTAL_MONTHS,
  getSnapshotForIdx,
  monthIdxToKey,
  monthIdxToLabel,
  HISTORICAL_SNAPSHOTS,
  keyToMonthIdx,
  type SnapshotTag,
} from '@/lib/tradeData'

const TAG_META: Record<SnapshotTag, { color: string; bg: string; icon: string }> = {
  'pre-tariff':  { color: '#57cc99', bg: 'rgba(87,204,153,.14)',   icon: '🟢' },
  escalation:    { color: '#f4a261', bg: 'rgba(244,162,97,.14)',   icon: '⚠️' },
  peak:          { color: '#e63946', bg: 'rgba(230,57,70,.14)',    icon: '🔴' },
  truce:         { color: '#57cc99', bg: 'rgba(87,204,153,.14)',   icon: '🤝' },
  deal:          { color: '#00b4d8', bg: 'rgba(0,180,216,.14)',    icon: '📋' },
  sanction:      { color: '#f4a261', bg: 'rgba(244,162,97,.14)',   icon: '🚫' },
  relief:        { color: '#00b4d8', bg: 'rgba(0,180,216,.14)',    icon: '✅' },
}

// Pre-compute positions of key events for tick marks
const KEY_TICKS = Object.keys(HISTORICAL_SNAPSHOTS).map(k => ({
  pct: (keyToMonthIdx(k) / HISTORY_TOTAL_MONTHS) * 100,
  tag: HISTORICAL_SNAPSHOTS[k].tag,
}))

export default function DateSelector() {
  const { state, setHistoryIdx } = useTrade()
  const { historyIdx } = state

  const isActive = historyIdx !== null
  const idx = historyIdx ?? HISTORY_TOTAL_MONTHS

  const snap = useMemo(() => getSnapshotForIdx(idx), [idx])
  const meta = TAG_META[snap.tag]

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setHistoryIdx(Number(e.target.value))
  }, [setHistoryIdx])

  const stepMonth = useCallback((delta: number) => {
    const next = Math.max(0, Math.min(HISTORY_TOTAL_MONTHS, idx + delta))
    setHistoryIdx(next)
  }, [idx, setHistoryIdx])

  const exitHistory = useCallback(() => {
    setHistoryIdx(null)
  }, [setHistoryIdx])

  const pct = (idx / HISTORY_TOTAL_MONTHS) * 100

  return (
    <div className={`date-sel${isActive ? ' date-sel--active' : ''}`}>
      {/* Top row: controls */}
      <div className="date-sel-row">
        <span className="date-sel-heading">
          <span className="date-sel-icon">⏱</span>
          HISTORY
        </span>

        <button className="date-nav-btn" onClick={() => stepMonth(-1)} title="Previous month">◄</button>

        <span className="date-display" style={{ color: isActive ? meta.color : 'rgba(255,255,255,.55)' }}>
          {monthIdxToLabel(idx)}
        </span>

        <button className="date-nav-btn" onClick={() => stepMonth(1)} title="Next month">►</button>

        {/* Slider track with key-event ticks */}
        <div className="date-slider-wrap">
          {/* Tick marks */}
          {KEY_TICKS.map((t, i) => (
            <div
              key={i}
              className="date-tick"
              style={{
                left: `${t.pct}%`,
                background: TAG_META[t.tag].color,
              }}
            />
          ))}
          <input
            type="range"
            className="date-range"
            min={0}
            max={HISTORY_TOTAL_MONTHS}
            value={idx}
            style={{
              background: `linear-gradient(to right, ${meta.color} 0%, ${meta.color} ${pct}%, rgba(255,255,255,.09) ${pct}%)`,
            }}
            onChange={handleSlider}
          />
        </div>

        <span className="date-end-label">May 2026</span>

        {isActive ? (
          <button className="date-live-btn" onClick={exitHistory}>
            ● Live
          </button>
        ) : (
          <span className="date-live-indicator">● Live</span>
        )}
      </div>

      {/* Era label row — always visible, changes as you scrub */}
      <div className="date-era-row">
        <span
          className="date-era-tag"
          style={{ color: meta.color, background: meta.bg }}
        >
          {meta.icon} {snap.tag.replace('-', ' ').toUpperCase()}
        </span>
        <span className="date-era-label">{snap.label}</span>
        {!isActive && (
          <span className="date-drag-hint">← drag to travel in time</span>
        )}
      </div>
    </div>
  )
}
