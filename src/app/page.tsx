'use client'

import { useEffect } from 'react'
import { TradeProvider, useTrade } from '@/context/TradeContext'
import { SCENARIOS } from '@/lib/tradeData'
import Nav from '@/components/Nav'
import PanelSide from '@/components/PanelSide'
import GlobeView from '@/components/views/GlobeView'
import CompareView from '@/components/views/CompareView'
import TimelineView from '@/components/views/TimelineView'
import DataView from '@/components/views/DataView'

function AppContent() {
  const { state, loadScenario, setTab } = useTrade()

  // Parse URL params on mount for shareable URLs
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const scenario = params.get('scenario')
    if (scenario && SCENARIOS[scenario]) {
      loadScenario(scenario)
    }
    const tab = params.get('tab')
    if (tab === 'compare' || tab === 'timeline' || tab === 'data' || tab === 'globe') {
      setTab(tab)
    }
  }, [loadScenario, setTab])

  const isGlobe = state.activeTab === 'globe'

  return (
    <div className={`app ${isGlobe ? 'app-globe' : 'app-full'}`}>
      <Nav />
      {isGlobe ? (
        <>
          <GlobeView />
          <PanelSide />
        </>
      ) : state.activeTab === 'compare' ? (
        <CompareView />
      ) : state.activeTab === 'timeline' ? (
        <TimelineView />
      ) : (
        <DataView />
      )}
    </div>
  )
}

export default function Home() {
  return (
    <TradeProvider>
      <AppContent />
    </TradeProvider>
  )
}
