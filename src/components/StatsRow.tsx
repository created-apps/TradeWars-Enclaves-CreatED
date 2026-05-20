'use client'

import { useMemo, useRef, useEffect, useState } from 'react'
import { useTrade } from '@/context/TradeContext'
import { compute } from '@/lib/compute'

function AnimatedVal({ value, color }: { value: string; color: string }) {
  const [key, setKey] = useState(0)
  const prev = useRef(value)

  useEffect(() => {
    if (prev.current !== value) {
      setKey(k => k + 1)
      prev.current = value
    }
  }, [value])

  return (
    <div key={key} className="sc-val pulse" style={{ color }}>
      {value}
    </div>
  )
}

export default function StatsRow() {
  const { state } = useTrade()
  const stats = useMemo(() => compute(state), [state])

  const tariffColor = stats.avg > 35 ? '#e63946' : stats.avg > 20 ? '#f4a261' : '#57cc99'
  const gdpColor = stats.gdp < -1.5 ? '#e63946' : '#f4a261'

  return (
    <div className="stat-row">
      <div className="stat-card">
        <div className="sc-lbl">Trade Volume</div>
        <AnimatedVal value={`$${stats.vol}T`} color="#00b4d8" />
        <div className="sc-delta" style={{ color: '#e63946' }}>↓ {stats.deltaVol}%</div>
      </div>
      <div className="stat-card">
        <div className="sc-lbl">Avg Tariff</div>
        <AnimatedVal value={`${stats.avg}%`} color={tariffColor} />
        <div className="sc-delta" style={{ color: '#f4a261' }}>↑ +{stats.deltaTariff}pts</div>
      </div>
      <div className="stat-card">
        <div className="sc-lbl">Rerouted</div>
        <AnimatedVal value={String(stats.rerouted)} color="#57cc99" />
        <div className="sc-delta" style={{ color: '#57cc99' }}>routes shifted</div>
      </div>
      <div className="stat-card">
        <div className="sc-lbl">GDP Impact</div>
        <AnimatedVal value={`${stats.gdp > 0 ? '+' : ''}${stats.gdp}%`} color={gdpColor} />
        <div className="sc-delta" style={{ color: gdpColor }}>est. drag</div>
      </div>
    </div>
  )
}
