import type { TariffValues } from './tradeData'
import { GLOBAL_STATS } from './tradeData'

export interface ComputedStats {
  avg: number
  vol: number
  gdp: number
  rerouted: number
  deltaVol: number
  deltaTariff: number
}

export function compute(st: TariffValues): ComputedStats {
  const avg = (st.usCN + st.cnUS + st.euUS + st.inCN + st.ruEU + st.brUS) / 6
  const vol = GLOBAL_STATS.baselineVol - (avg / 100) * 8
  const gdp = -(avg / 100) * 2.8
  const rerouted = Math.round((st.usCN + st.cnUS) / 14)
  const deltaVol = ((GLOBAL_STATS.baselineVol - vol) / GLOBAL_STATS.baselineVol) * 100
  const deltaTariff = avg - GLOBAL_STATS.baselineTariff

  return {
    avg: Math.round(avg * 10) / 10,
    vol: Math.round(vol * 10) / 10,
    gdp: Math.round(gdp * 100) / 100,
    rerouted,
    deltaVol: Math.round(deltaVol * 10) / 10,
    deltaTariff: Math.round(deltaTariff * 10) / 10,
  }
}

export function getColor(v: number): string {
  if (v < 20) return '#57cc99'
  if (v < 40) return '#00b4d8'
  if (v < 60) return '#f4a261'
  return '#e63946'
}

export function getTariffColor(v: number): string {
  if (v < 20) return '#57cc99'
  if (v < 40) return '#00b4d8'
  if (v < 60) return '#f4a261'
  return '#e63946'
}

export interface RouteStatus {
  label: 'ACTIVE' | 'STRESSED' | 'BLOCKED' | 'REROUTING' | 'INACTIVE' | 'LIMITED'
  color: string
  bg: string
  vol: number
}

export function computeRoutes(st: TariffValues): Record<string, RouteStatus> {
  const useuOk = st.euUS < 55 && st.usCN < 65
  const cneuOk = st.usCN < 30 && st.cnUS < 30
  const rer = st.usCN > 45 || st.cnUS > 45

  return {
    useu: {
      label: useuOk ? 'ACTIVE' : 'STRESSED',
      color: useuOk ? '#57cc99' : '#f4a261',
      bg: useuOk ? 'rgba(87,204,153,.11)' : 'rgba(244,162,97,.11)',
      vol: Math.max(5, 90 - st.euUS * 0.8),
    },
    cneu: {
      label: cneuOk ? 'ACTIVE' : 'BLOCKED',
      color: cneuOk ? '#57cc99' : '#e63946',
      bg: cneuOk ? 'rgba(87,204,153,.11)' : 'rgba(230,57,70,.11)',
      vol: Math.max(3, 80 - st.usCN * 0.6),
    },
    reroute: {
      label: rer ? 'REROUTING' : 'INACTIVE',
      color: rer ? '#f4a261' : '#555',
      bg: rer ? 'rgba(244,162,97,.11)' : 'rgba(60,60,60,.1)',
      vol: rer ? Math.min(90, (st.usCN + st.cnUS) / 2.5) : 8,
    },
    breu: {
      label: st.brUS > 60 ? 'STRESSED' : 'ACTIVE',
      color: st.brUS > 60 ? '#f4a261' : '#57cc99',
      bg: st.brUS > 60 ? 'rgba(244,162,97,.11)' : 'rgba(87,204,153,.11)',
      vol: Math.max(10, 75 - st.brUS * 0.5),
    },
    ineu: {
      label: 'ACTIVE',
      color: '#57cc99',
      bg: 'rgba(87,204,153,.11)',
      vol: Math.max(8, 70 - st.inCN * 0.3),
    },
    rueu: {
      label: st.ruEU > 60 ? 'BLOCKED' : 'LIMITED',
      color: st.ruEU > 60 ? '#e63946' : '#f4a261',
      bg: st.ruEU > 60 ? 'rgba(230,57,70,.11)' : 'rgba(244,162,97,.11)',
      vol: st.ruEU > 60 ? Math.max(2, 100 - st.ruEU) : 55,
    },
  }
}

export function selectHeadline(st: TariffValues, scenarioHeadline?: string): string {
  if (scenarioHeadline) return scenarioHeadline
  const avg = (st.usCN + st.cnUS + st.euUS + st.inCN + st.ruEU + st.brUS) / 6
  const rer = st.usCN > 45 || st.cnUS > 45
  if (avg > 50) return '<b>Bloomberg:</b> Record tariff levels trigger emergency WTO session — global trade at 15-year low.'
  if (rer) return '<b>WSJ:</b> India emerges as global supply chain hub as US–China trade war forces $800B rerouting.'
  if (avg > 28) return '<b>Reuters:</b> Supply chains accelerating shift toward Southeast Asia as tariff tensions rise.'
  return '<b>FT:</b> Trade flows stabilising as bilateral agreements reduce tariff barriers between major economies.'
}
