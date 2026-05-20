'use client'

import React, { createContext, useContext, useReducer, useCallback } from 'react'
import type { TariffValues, TabId } from '@/lib/tradeData'
import { SCENARIOS, DEFAULT_SCENARIO, getSnapshotForIdx } from '@/lib/tradeData'

export interface TradeState extends TariffValues {
  scenario: string
  commodity: string
  activeTab: TabId
  headline: string
  simRunning: boolean
  historyIdx: number | null  // null = live mode, number = historical month index
}

type TradeAction =
  | { type: 'SET_TARIFF'; key: keyof TariffValues; value: number }
  | { type: 'LOAD_SCENARIO'; key: string }
  | { type: 'RANDOMIZE' }
  | { type: 'SET_COMMODITY'; commodity: string }
  | { type: 'SET_TAB'; tab: TabId }
  | { type: 'SET_SIM_RUNNING'; running: boolean }
  | { type: 'SET_HISTORY_IDX'; idx: number | null }

const defaultScenario = SCENARIOS[DEFAULT_SCENARIO]

const initialState: TradeState = {
  usCN: defaultScenario.usCN,
  cnUS: defaultScenario.cnUS,
  euUS: defaultScenario.euUS,
  inCN: defaultScenario.inCN,
  ruEU: defaultScenario.ruEU,
  brUS: defaultScenario.brUS,
  scenario: DEFAULT_SCENARIO,
  commodity: 'semi',
  activeTab: 'globe',
  headline: defaultScenario.headline,
  simRunning: false,
  historyIdx: null,
}

function reducer(state: TradeState, action: TradeAction): TradeState {
  switch (action.type) {
    case 'SET_TARIFF':
      return { ...state, [action.key]: action.value, scenario: 'custom', headline: '', historyIdx: null }

    case 'LOAD_SCENARIO': {
      const s = SCENARIOS[action.key]
      if (!s) return state
      return {
        ...state,
        usCN: s.usCN, cnUS: s.cnUS, euUS: s.euUS,
        inCN: s.inCN, ruEU: s.ruEU, brUS: s.brUS,
        scenario: action.key,
        headline: s.headline,
        historyIdx: null,
      }
    }

    case 'RANDOMIZE':
      return {
        ...state,
        usCN: Math.round(Math.random() * 90),
        cnUS: Math.round(Math.random() * 90),
        euUS: Math.round(Math.random() * 60),
        inCN: Math.round(Math.random() * 70),
        ruEU: Math.round(Math.random() * 100),
        brUS: Math.round(Math.random() * 50),
        scenario: 'custom',
        headline: '',
        historyIdx: null,
      }

    case 'SET_COMMODITY':
      return { ...state, commodity: action.commodity }

    case 'SET_TAB':
      return { ...state, activeTab: action.tab }

    case 'SET_SIM_RUNNING':
      return { ...state, simRunning: action.running }

    case 'SET_HISTORY_IDX': {
      if (action.idx === null) {
        // Return to the live scenario
        const s = SCENARIOS[state.scenario] ?? SCENARIOS[DEFAULT_SCENARIO]
        return {
          ...state,
          historyIdx: null,
          usCN: s.usCN, cnUS: s.cnUS, euUS: s.euUS,
          inCN: s.inCN, ruEU: s.ruEU, brUS: s.brUS,
          headline: s.headline,
        }
      }
      const snap = getSnapshotForIdx(action.idx)
      return {
        ...state,
        historyIdx: action.idx,
        usCN: snap.tariffs.usCN, cnUS: snap.tariffs.cnUS, euUS: snap.tariffs.euUS,
        inCN: snap.tariffs.inCN, ruEU: snap.tariffs.ruEU, brUS: snap.tariffs.brUS,
        headline: snap.headline,
        scenario: 'history',
      }
    }

    default:
      return state
  }
}

interface TradeContextValue {
  state: TradeState
  setTariff: (key: keyof TariffValues, value: number) => void
  loadScenario: (key: string) => void
  randomize: () => void
  setCommodity: (commodity: string) => void
  setTab: (tab: TabId) => void
  runSimulation: () => void
  reset: () => void
  setHistoryIdx: (idx: number | null) => void
}

const TradeContext = createContext<TradeContextValue | null>(null)

export function TradeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const setTariff = useCallback((key: keyof TariffValues, value: number) => {
    dispatch({ type: 'SET_TARIFF', key, value })
  }, [])

  const loadScenario = useCallback((key: string) => {
    dispatch({ type: 'LOAD_SCENARIO', key })
  }, [])

  const randomize = useCallback(() => {
    dispatch({ type: 'RANDOMIZE' })
  }, [])

  const setCommodity = useCallback((commodity: string) => {
    dispatch({ type: 'SET_COMMODITY', commodity })
  }, [])

  const setTab = useCallback((tab: TabId) => {
    dispatch({ type: 'SET_TAB', tab })
  }, [])

  const reset = useCallback(() => {
    dispatch({ type: 'LOAD_SCENARIO', key: DEFAULT_SCENARIO })
  }, [])

  const runSimulation = useCallback(() => {
    dispatch({ type: 'SET_SIM_RUNNING', running: true })
    setTimeout(() => {
      dispatch({ type: 'SET_SIM_RUNNING', running: false })
    }, 900)
  }, [])

  const setHistoryIdx = useCallback((idx: number | null) => {
    dispatch({ type: 'SET_HISTORY_IDX', idx })
  }, [])

  return (
    <TradeContext.Provider value={{ state, setTariff, loadScenario, randomize, setCommodity, setTab, runSimulation, reset, setHistoryIdx }}>
      {children}
    </TradeContext.Provider>
  )
}

export function useTrade() {
  const ctx = useContext(TradeContext)
  if (!ctx) throw new Error('useTrade must be used within TradeProvider')
  return ctx
}
