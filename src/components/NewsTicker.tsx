'use client'

import { useMemo } from 'react'
import { useTrade } from '@/context/TradeContext'
import { selectHeadline } from '@/lib/compute'
import { SCENARIOS } from '@/lib/tradeData'

export default function NewsTicker() {
  const { state } = useTrade()

  const headline = useMemo(() => {
    const scenarioHeadline = state.scenario !== 'custom' ? SCENARIOS[state.scenario]?.headline : undefined
    return selectHeadline(state, scenarioHeadline)
  }, [state])

  return (
    <div className="ticker">
      <div className="tick-tag">Live News</div>
      <div className="tick-text" dangerouslySetInnerHTML={{ __html: headline }} />
    </div>
  )
}
