'use client'

import { TIMELINE_EVENTS } from '@/lib/tradeData'
import type { TimelineEvent } from '@/lib/tradeData'

const TYPE_COLORS: Record<TimelineEvent['type'], { dot: string; badge: string; badgeBg: string }> = {
  escalation: { dot: '#e63946', badge: '#e63946', badgeBg: 'rgba(230,57,70,.12)' },
  truce:       { dot: '#57cc99', badge: '#57cc99', badgeBg: 'rgba(87,204,153,.12)' },
  sanction:    { dot: '#f4a261', badge: '#f4a261', badgeBg: 'rgba(244,162,97,.12)' },
  deal:        { dot: '#00b4d8', badge: '#00b4d8', badgeBg: 'rgba(0,180,216,.12)' },
  milestone:   { dot: '#c77dff', badge: '#c77dff', badgeBg: 'rgba(199,125,255,.12)' },
}

const TYPE_LABELS: Record<TimelineEvent['type'], string> = {
  escalation: 'ESCALATION',
  truce: 'TRUCE',
  sanction: 'SANCTION',
  deal: 'DEAL',
  milestone: 'MILESTONE',
}

export default function TimelineView() {
  return (
    <div className="full-view">
      <div className="view-title">Trade War Timeline</div>
      <div className="view-subtitle">Key events shaping global trade policy — 2018 to May 2026</div>

      <div className="timeline-wrap">
        {TIMELINE_EVENTS.map((ev, i) => {
          const c = TYPE_COLORS[ev.type]
          return (
            <div key={i} className="timeline-item">
              <div className="tl-date">
                <div className="tl-date-text">{ev.date}</div>
              </div>
              <div className="tl-dot">
                <div
                  className="tl-dot-circle"
                  style={{ background: c.dot, boxShadow: `0 0 8px ${c.dot}66` }}
                />
              </div>
              <div className="tl-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                  <div className="tl-title">{ev.title}</div>
                  <div
                    className="badge"
                    style={{ color: c.badge, background: c.badgeBg }}
                  >
                    {TYPE_LABELS[ev.type]}
                  </div>
                </div>
                <div className="tl-desc">{ev.description}</div>
                <div
                  className="tl-impact"
                  style={{ color: c.badge, background: c.badgeBg }}
                >
                  → {ev.impact}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ maxWidth: 720, margin: '28px auto 0', background: 'rgba(255,255,255,.027)', border: '1px solid rgba(255,255,255,.07)', borderRadius: 12, padding: '16px 22px' }}>
        <div style={{ fontSize: '9.5px', fontWeight: 600, letterSpacing: '.09em', textTransform: 'uppercase', color: 'rgba(255,255,255,.3)', marginBottom: 12 }}>
          Legend
        </div>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          {Object.entries(TYPE_COLORS).map(([type, c]) => (
            <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: c.dot }} />
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,.45)' }}>{TYPE_LABELS[type as TimelineEvent['type']]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
