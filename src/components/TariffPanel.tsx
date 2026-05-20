'use client'

import { useCallback } from 'react'
import { useTrade } from '@/context/TradeContext'
import { getColor } from '@/lib/compute'
import type { TariffValues } from '@/lib/tradeData'
import { SCENARIOS } from '@/lib/tradeData'

interface SliderConfig {
  key: keyof TariffValues
  flag: string
  name: string
}

const SLIDERS: SliderConfig[] = [
  { key: 'usCN', flag: '🇺🇸', name: 'US on China' },
  { key: 'cnUS', flag: '🇨🇳', name: 'China on US' },
  { key: 'euUS', flag: '🇪🇺', name: 'EU on US' },
  { key: 'inCN', flag: '🇮🇳', name: 'India on China' },
  { key: 'ruEU', flag: '🇷🇺', name: 'Russia on EU' },
  { key: 'brUS', flag: '🇧🇷', name: 'Brazil on US' },
]

function sliderBackground(val: number): string {
  const c = getColor(val)
  const p = val + '%'
  return `linear-gradient(to right,${c} 0%,${c} ${p},rgba(255,255,255,.09) ${p})`
}

function thumbStyle(val: number, id: string) {
  const c = getColor(val)
  if (typeof document === 'undefined') return
  let el = document.getElementById('thumb-style-' + id) as HTMLStyleElement | null
  if (!el) {
    el = document.createElement('style')
    el.id = 'thumb-style-' + id
    document.head.appendChild(el)
  }
  el.textContent = `#slider-${id}::-webkit-slider-thumb{background:${c};box-shadow:0 0 8px ${c}99;}`
}

export default function TariffPanel() {
  const { state, setTariff } = useTrade()

  const handleChange = useCallback((key: keyof TariffValues, val: number) => {
    setTariff(key, val)
  }, [setTariff])

  const isHistory = state.historyIdx !== null
  const scenarioLabel = isHistory
    ? 'Historical'
    : state.scenario === 'custom'
      ? 'Custom'
      : SCENARIOS[state.scenario]?.label ?? 'Custom'

  return (
    <div className="panel-section">
      <div className="section-head">
        <span className="section-title">Tariff Controls</span>
        <span className="section-sub" style={isHistory ? { color: '#00b4d8' } : undefined}>
          {isHistory ? '⏱ ' : ''}{scenarioLabel}
        </span>
      </div>
      {SLIDERS.map(({ key, flag, name }) => {
        const val = state[key]
        const color = getColor(val)
        if (typeof window !== 'undefined') thumbStyle(val, key)
        return (
          <div key={key} className="slider-row">
            <div className="s-flag">{flag}</div>
            <div className="s-name">{name}</div>
            <input
              type="range"
              id={`slider-${key}`}
              className="s-track"
              min={0}
              max={100}
              value={val}
              style={{ background: sliderBackground(val) }}
              onChange={e => handleChange(key, Number(e.target.value))}
            />
            <div className="s-val" style={{ color }}>{val}%</div>
          </div>
        )
      })}
    </div>
  )
}
