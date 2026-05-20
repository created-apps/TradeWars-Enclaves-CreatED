'use client'

import { COUNTRY_DATA, COMMODITY_INFO, GLOBAL_STATS } from '@/lib/tradeData'

function TrendArrow({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  if (trend === 'up') return <span style={{ color: '#57cc99' }}>↑</span>
  if (trend === 'down') return <span style={{ color: '#e63946' }}>↓</span>
  return <span style={{ color: '#f4a261' }}>→</span>
}

export default function DataView() {
  return (
    <div className="full-view">
      <div className="view-title">Trade Data — May 2026</div>
      <div className="view-subtitle">Real-time sourced data from WTO, EU Council, IMF, and Tax Foundation</div>

      {/* Country Table */}
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Country / Region</th>
              <th>Trade Volume</th>
              <th>Avg Tariff Rate</th>
              <th>GDP Impact</th>
              <th>Trend</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {COUNTRY_DATA.map(row => (
              <tr key={row.country}>
                <td>
                  <div className="td-country">
                    <span className="td-flag">{row.flag}</span>
                    <span className="td-name">{row.country}</span>
                  </div>
                </td>
                <td><span className="td-mono" style={{ color: '#00b4d8' }}>{row.tradeVol}</span></td>
                <td>
                  <span
                    className="td-mono badge"
                    style={{
                      color: parseFloat(row.tariffAvg) > 30 ? '#e63946' : parseFloat(row.tariffAvg) > 15 ? '#f4a261' : '#57cc99',
                      background: parseFloat(row.tariffAvg) > 30 ? 'rgba(230,57,70,.1)' : parseFloat(row.tariffAvg) > 15 ? 'rgba(244,162,97,.1)' : 'rgba(87,204,153,.1)',
                    }}
                  >
                    {row.tariffAvg}
                  </span>
                </td>
                <td>
                  <span
                    className="td-mono"
                    style={{ color: row.gdpImpact.startsWith('+') ? '#57cc99' : '#e63946' }}
                  >
                    {row.gdpImpact}
                  </span>
                </td>
                <td><TrendArrow trend={row.trend} /></td>
                <td><div className="td-note">{row.note}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Commodity Intelligence */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '.09em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 14 }}>
          Commodity Intelligence
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {Object.entries(COMMODITY_INFO).map(([key, info]) => (
            <div key={key} style={{ background: 'rgba(255,255,255,.027)', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, padding: '16px 18px' }}>
              <div style={{ fontSize: 20, marginBottom: 8 }}>{info.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{info.label}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', lineHeight: 1.6, marginBottom: 10 }}>{info.description}</div>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.07em', textTransform: 'uppercase', color: 'rgba(255,255,255,.2)', marginBottom: 6 }}>
                Key Routes
              </div>
              {info.keyRoutes.map((route, i) => (
                <div key={i} style={{ fontSize: 10, color: '#00b4d8', marginBottom: 3, fontFamily: 'JetBrains Mono, monospace' }}>→ {route}</div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Global Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 28 }}>
        {[
          { label: 'WTO 2026 Trade Growth Forecast', value: '0.5%', color: '#e63946', note: 'Down from 2.4% in 2025' },
          { label: 'Global Trade Volume', value: '~$25T', color: '#00b4d8', note: 'Est. merchandise trade 2026' },
          { label: 'Apple iPhone Production in India', value: '25%', color: '#57cc99', note: 'Up from <5% in 2023' },
          { label: 'Russian Oil in EU Imports', value: '<3%', color: '#f4a261', note: 'Down from 27% in 2021' },
        ].map(s => (
          <div key={s.label} style={{ background: 'rgba(255,255,255,.027)', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, padding: '16px 18px' }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', color: s.color, marginBottom: 4 }}>{s.value}</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,.5)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,.28)' }}>{s.note}</div>
          </div>
        ))}
      </div>

      {/* Sources */}
      <div className="data-sources">
        <div className="sources-title">Data Sources — Last updated {GLOBAL_STATS.lastUpdated}</div>
        {GLOBAL_STATS.sources.map((src, i) => (
          <div key={i} className="source-item">· {src}</div>
        ))}
        <div className="source-item">· UNCTAD Global Trade Update January 2026</div>
        <div className="source-item">· EU Council Press Releases (19th & 20th Sanctions Packages)</div>
        <div className="source-item">· McKinsey Global Institute — Geopolitics and the Geometry of Global Trade 2026</div>
      </div>
    </div>
  )
}
