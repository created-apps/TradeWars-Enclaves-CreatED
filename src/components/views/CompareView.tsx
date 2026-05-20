'use client'

import { useState, useMemo } from 'react'
import { SCENARIOS } from '@/lib/tradeData'
import { compute, getColor } from '@/lib/compute'

const SCENARIO_KEYS = ['baseline', 'may2026', 'peak2025', 'brexit', 'opec', 'india']

const BARS = [
  { key: 'usCN', label: '🇺🇸 US on China' },
  { key: 'cnUS', label: '🇨🇳 China on US' },
  { key: 'euUS', label: '🇪🇺 EU on US' },
  { key: 'inCN', label: '🇮🇳 India on China' },
  { key: 'ruEU', label: '🇷🇺 Russia on EU' },
  { key: 'brUS', label: '🇧🇷 Brazil on US' },
]

function ScenarioCard({ scenarioKey, side }: { scenarioKey: string; side: 'A' | 'B' }) {
  const s = SCENARIOS[scenarioKey]
  const stats = useMemo(() => compute(s), [s])
  const tariffColor = stats.avg > 35 ? '#e63946' : stats.avg > 20 ? '#f4a261' : '#57cc99'

  return (
    <div className="compare-card">
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-.4px', marginBottom: 4 }}>{s.label}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', lineHeight: 1.5 }}>{s.description}</div>
      </div>
      <div className="compare-stats">
        <div className="compare-stat">
          <div className="compare-stat-val" style={{ color: '#00b4d8' }}>${stats.vol}T</div>
          <div className="compare-stat-lbl">Trade Volume</div>
        </div>
        <div className="compare-stat">
          <div className="compare-stat-val" style={{ color: tariffColor }}>{stats.avg}%</div>
          <div className="compare-stat-lbl">Avg Tariff</div>
        </div>
        <div className="compare-stat">
          <div className="compare-stat-val" style={{ color: '#57cc99' }}>{stats.rerouted}</div>
          <div className="compare-stat-lbl">Routes Rerouted</div>
        </div>
        <div className="compare-stat">
          <div className="compare-stat-val" style={{ color: '#e63946' }}>{stats.gdp > 0 ? '+' : ''}{stats.gdp}%</div>
          <div className="compare-stat-lbl">GDP Impact</div>
        </div>
      </div>
    </div>
  )
}

export default function CompareView() {
  const [scenA, setScenA] = useState('baseline')
  const [scenB, setScenB] = useState('may2026')

  const sA = SCENARIOS[scenA]
  const sB = SCENARIOS[scenB]

  return (
    <div className="full-view">
      <div className="view-title">Scenario Comparison</div>
      <div className="view-subtitle">Compare tariff rates and trade impacts between any two scenarios</div>

      <div className="compare-grid">
        <div>
          <select className="compare-select" value={scenA} onChange={e => setScenA(e.target.value)}>
            {SCENARIO_KEYS.map(k => (
              <option key={k} value={k}>{SCENARIOS[k].label}</option>
            ))}
          </select>
          <ScenarioCard scenarioKey={scenA} side="A" />
        </div>
        <div>
          <select className="compare-select" value={scenB} onChange={e => setScenB(e.target.value)}>
            {SCENARIO_KEYS.map(k => (
              <option key={k} value={k}>{SCENARIOS[k].label}</option>
            ))}
          </select>
          <ScenarioCard scenarioKey={scenB} side="B" />
        </div>
      </div>

      <div className="compare-bar-section">
        <div className="compare-bar-title">Tariff Rate Comparison — {sA.label} vs {sB.label}</div>
        {BARS.map(({ key, label }) => {
          const valA = sA[key as keyof typeof sA] as number
          const valB = sB[key as keyof typeof sB] as number
          return (
            <div key={key} className="bar-row">
              <div className="bar-label">{label}</div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="bar-track" style={{ flex: 1 }}>
                    <div
                      className="bar-fill"
                      style={{ width: `${valA}%`, background: getColor(valA) }}
                    />
                  </div>
                  <div className="bar-val" style={{ color: getColor(valA) }}>{valA}%</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="bar-track" style={{ flex: 1 }}>
                    <div
                      className="bar-fill"
                      style={{ width: `${valB}%`, background: getColor(valB), opacity: 0.65 }}
                    />
                  </div>
                  <div className="bar-val" style={{ color: getColor(valB), opacity: 0.7 }}>{valB}%</div>
                </div>
              </div>
            </div>
          )
        })}
        <div style={{ marginTop: 16, display: 'flex', gap: 20, fontSize: 10, color: 'rgba(255,255,255,.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 16, height: 3, background: '#00b4d8', borderRadius: 2 }} />
            {sA.label}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 16, height: 3, background: '#00b4d8', borderRadius: 2, opacity: 0.5 }} />
            {sB.label}
          </div>
        </div>
      </div>

      <div style={{ background: 'rgba(255,255,255,.027)', border: '1px solid rgba(255,255,255,.07)', borderRadius: 14, padding: '18px 22px' }}>
        <div style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '.09em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 12 }}>
          Scenario Headlines
        </div>
        <div style={{ marginBottom: 12, padding: '10px 14px', background: 'rgba(244,162,97,.06)', border: '1px solid rgba(244,162,97,.15)', borderRadius: 8 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: '#f4a261', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 5 }}>{sA.label}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: sA.headline }} />
        </div>
        <div style={{ padding: '10px 14px', background: 'rgba(0,180,216,.06)', border: '1px solid rgba(0,180,216,.15)', borderRadius: 8 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: '#00b4d8', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 5 }}>{sB.label}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: sB.headline }} />
        </div>
      </div>
    </div>
  )
}
