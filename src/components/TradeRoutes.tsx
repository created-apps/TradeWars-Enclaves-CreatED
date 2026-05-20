'use client'

import { useMemo } from 'react'
import { useTrade } from '@/context/TradeContext'
import { computeRoutes } from '@/lib/compute'
import { TRADE_ROUTES } from '@/lib/tradeData'

export default function TradeRoutes() {
  const { state } = useTrade()
  const routes = useMemo(() => computeRoutes(state), [state])

  return (
    <div className="panel-section">
      <div className="section-head">
        <span className="section-title">Active Trade Routes</span>
        <span className="section-sub">6 monitored</span>
      </div>
      {TRADE_ROUTES.map(route => {
        const r = routes[route.id]
        return (
          <div key={route.id} className="route-item">
            <div className="route-flags">
              {route.flags.map((f, i) => (
                <span key={i}>
                  {i > 0 && <span className="route-arr">→</span>}
                  {f}
                </span>
              ))}
            </div>
            <div className="route-info">
              <div className="route-name">{route.name}</div>
              <div className="route-comm">{route.commodity}</div>
            </div>
            <div
              className="route-status"
              style={{ color: r.color, background: r.bg }}
            >
              {r.label}
            </div>
            <div className="route-vol">
              <div
                className="route-vol-fill"
                style={{ width: `${r.vol}%`, background: r.color }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
