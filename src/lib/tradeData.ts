// Static trade data — sourced from WTO, IMF, Tax Foundation, EU Council (May 2026)

export type TabId = 'globe' | 'compare' | 'timeline' | 'data'

export interface TariffValues {
  usCN: number
  cnUS: number
  euUS: number
  inCN: number
  ruEU: number
  brUS: number
}

export interface Scenario extends TariffValues {
  label: string
  headline: string
  description: string
}

export const SCENARIOS: Record<string, Scenario> = {
  baseline: {
    usCN: 8, cnUS: 6, euUS: 5, inCN: 12, ruEU: 8, brUS: 5,
    label: 'Baseline 2020',
    description: 'Pre-COVID multilateral trade era — WTO frameworks intact, global trade at $22T',
    headline: '<b>FT:</b> Global trade at record levels as multilateral agreements reduce tariff barriers worldwide.',
  },
  may2026: {
    usCN: 30, cnUS: 10, euUS: 15, inCN: 35, ruEU: 95, brUS: 18,
    label: 'May 2026 Current',
    description: 'After US-China 90-day truce (May 2025) and US-EU Turnberry deal (Jul 2025). Russian energy effectively embargoed.',
    headline: '<b>Reuters (May 2026):</b> EU 20th sanctions package freezes remaining Russia trade — WTO projects global growth at 0.5% for 2026.',
  },
  peak2025: {
    usCN: 100, cnUS: 100, euUS: 22, inCN: 35, ruEU: 80, brUS: 18,
    label: 'US–China Peak 2025',
    description: 'April 2025 "Liberation Day" escalation — US imposed 145% tariffs, China retaliated at 125% before the truce.',
    headline: '<b>Bloomberg:</b> Record tariff levels trigger emergency WTO session — global trade at 15-year low.',
  },
  brexit: {
    usCN: 25, cnUS: 20, euUS: 38, inCN: 18, ruEU: 75, brUS: 12,
    label: 'Brexit Impact',
    description: 'Post-Brexit friction between UK/EU reshapes European supply chains — new border costs add 30% overhead.',
    headline: '<b>BBC:</b> UK–EU trade disruption reshapes European supply chains as new border frictions add 30% cost.',
  },
  opec: {
    usCN: 30, cnUS: 28, euUS: 15, inCN: 22, ruEU: 95, brUS: 8,
    label: 'OPEC Oil Crisis',
    description: 'OPEC+ cuts trigger energy tariff cascade — Russia–EU pipeline routes at near-total blockade.',
    headline: '<b>Bloomberg:</b> OPEC cuts trigger energy tariff cascade — Russia–EU pipeline routes face 95% effective blockade.',
  },
  india: {
    usCN: 65, cnUS: 55, euUS: 18, inCN: 45, ruEU: 70, brUS: 22,
    label: 'India Surge',
    description: 'India emerges as global manufacturing hub — Apple shifts 25% of iPhone production, exports grow 5.5% YoY.',
    headline: '<b>WSJ:</b> India surpasses China as top smartphone exporter to US — $1.2T supply chain reshaping underway in Asia.',
  },
}

export const DEFAULT_SCENARIO = 'may2026'

export interface TradeRoute {
  id: string
  flags: string[]
  name: string
  commodity: string
  commodityKeys: string[]
}

export const TRADE_ROUTES: TradeRoute[] = [
  { id: 'useu', flags: ['🇺🇸', '🇪🇺'], name: 'US → European Union', commodity: 'Semiconductors, Machinery', commodityKeys: ['semi'] },
  { id: 'cneu', flags: ['🇨🇳', '🇪🇺'], name: 'China → EU', commodity: 'Electronics, Textiles', commodityKeys: ['semi', 'text'] },
  { id: 'reroute', flags: ['🇺🇸', '🇮🇳', '🇨🇳'], name: 'US → India → China', commodity: 'Rerouted intermediary', commodityKeys: ['semi', 'text'] },
  { id: 'breu', flags: ['🇧🇷', '🇪🇺'], name: 'Brazil → EU', commodity: 'Agriculture, Steel', commodityKeys: ['food'] },
  { id: 'ineu', flags: ['🇮🇳', '🇺🇸'], name: 'India → US', commodity: 'Textiles, Pharma', commodityKeys: ['text'] },
  { id: 'rueu', flags: ['🇷🇺', '🇪🇺'], name: 'Russia → EU', commodity: 'Energy, Raw Materials', commodityKeys: ['oil'] },
]

export interface TimelineEvent {
  date: string
  title: string
  description: string
  type: 'escalation' | 'truce' | 'sanction' | 'deal' | 'milestone'
  impact: string
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: 'Jan 2018',
    title: 'US Section 301 Tariffs Begin',
    description: 'Trump administration imposes first Section 301 tariffs on $34B of Chinese goods at 25%.',
    type: 'escalation',
    impact: 'US–China tariff baseline set',
  },
  {
    date: 'Jan 2020',
    title: 'US–China Phase 1 Deal',
    description: 'Phase 1 trade agreement signed — China commits to $200B in additional US purchases. Most tariffs remain.',
    type: 'deal',
    impact: 'Partial de-escalation',
  },
  {
    date: 'Feb 2022',
    title: 'Russia Invades Ukraine — Sanctions Begin',
    description: 'EU, US, and allies impose sweeping sanctions on Russia. Energy imports begin decline. Russia–EU trade disrupted.',
    type: 'sanction',
    impact: 'Russia–EU trade drops 60%',
  },
  {
    date: 'Jan 2025',
    title: 'Trump Returns — Tariff Escalation',
    description: 'New Trump administration announces sweeping tariff agenda. Markets brace for global trade war.',
    type: 'escalation',
    impact: 'Markets price in 15% GDP drag',
  },
  {
    date: 'Feb 2025',
    title: '10% Universal Tariff on China',
    description: 'US imposes 10% "fentanyl" tariffs on all Chinese goods under IEEPA, plus tariffs on Canada and Mexico.',
    type: 'escalation',
    impact: 'Global supply chain scramble begins',
  },
  {
    date: 'Mar 2025',
    title: '25% Steel & Aluminum Tariffs',
    description: 'Universal 25% tariffs on all steel and aluminum imports — affects EU, Canada, Brazil, Japan.',
    type: 'escalation',
    impact: 'EU announces $84B retaliation list',
  },
  {
    date: 'Apr 9, 2025',
    title: '"Liberation Day" — 145% China Tariffs',
    description: 'US imposes 145% tariffs on Chinese goods. China retaliates at 125% on US goods. Global trade halts.',
    type: 'escalation',
    impact: 'WTO warns of "systemic collapse"',
  },
  {
    date: 'May 12, 2025',
    title: 'US–China 90-Day Truce',
    description: 'Geneva summit produces 90-day truce. US reduces China tariffs to 30%; China reduces US tariffs to 10%.',
    type: 'truce',
    impact: 'Markets rally 8% — supply chains begin restoring',
  },
  {
    date: 'Jul 2025',
    title: 'US–EU Turnberry Deal',
    description: 'US and EU sign wide-ranging trade framework — US tariffs on most EU goods capped at 15%, including autos.',
    type: 'deal',
    impact: 'Transatlantic trade stabilises',
  },
  {
    date: 'Aug 2025',
    title: 'US 50% Tariff on India',
    description: 'US imposes 50% tariff on Indian goods over India\'s continued purchase of Russian oil. India-US tensions rise.',
    type: 'escalation',
    impact: '0.2–1% India GDP at risk',
  },
  {
    date: 'Nov 2025',
    title: 'EU 19th Russia Sanctions Package',
    description: 'EU adopts sweeping 19th package targeting Russian oil, gas, and dual-use goods. Russian oil imports drop to <3% of EU supply.',
    type: 'sanction',
    impact: 'Russian oil below 3% of EU imports',
  },
  {
    date: 'Dec 2025',
    title: 'EU Agrees Russian Gas Ban',
    description: 'EU Council and Parliament agree stepwise ban on Russian LNG and pipeline gas — full ban by end of 2027.',
    type: 'sanction',
    impact: '€15B/yr Russian gas revenue lost',
  },
  {
    date: 'Jan 2026',
    title: 'EU Formally Adopts Gas Ban Regulation',
    description: 'Regulation formally adopted by EU Council — binding timeline set. Short-term contracts face ban from April 2026.',
    type: 'milestone',
    impact: 'Russia–EU energy link legally severed',
  },
  {
    date: 'Feb 2026',
    title: 'US Supreme Court Strikes IEEPA Tariffs',
    description: 'US Supreme Court rules IEEPA-based tariffs unconstitutional — "fentanyl" and reciprocal tariffs eliminated. Section 301 tariffs remain.',
    type: 'milestone',
    impact: 'US tariff effective rate drops ~14pts',
  },
  {
    date: 'Apr 2026',
    title: 'Russian LNG Ban Takes Effect',
    description: 'EU ban on Russian LNG imports from short-term contracts takes effect. Long-term contracts still flow until 2027.',
    type: 'sanction',
    impact: 'Russian energy revenue falls further',
  },
  {
    date: 'May 2026',
    title: 'EU 20th Russia Sanctions Package',
    description: 'EU adopts its 20th sanctions package against Russia — targeting remaining trade loopholes, shadow fleet, and critical materials.',
    type: 'sanction',
    impact: 'Russia–EU trade near complete halt',
  },
]

export interface CountryData {
  flag: string
  country: string
  tradeVol: string
  tariffAvg: string
  gdpImpact: string
  trend: 'up' | 'down' | 'stable'
  note: string
}

export const COUNTRY_DATA: CountryData[] = [
  { flag: '🇺🇸', country: 'United States', tradeVol: '$6.1T', tariffAvg: '22.4%', gdpImpact: '−1.6%', trend: 'down', note: 'Post-IEEPA ruling; Section 301 tariffs remain on China' },
  { flag: '🇨🇳', country: 'China', tradeVol: '$5.9T', tariffAvg: '18.2%', gdpImpact: '−2.1%', trend: 'down', note: 'After May 2025 truce; export diversification to ASEAN' },
  { flag: '🇪🇺', country: 'European Union', tradeVol: '$5.2T', tariffAvg: '15.0%', gdpImpact: '−0.8%', trend: 'stable', note: 'Turnberry deal caps US tariffs at 15%; Russia sanctions ongoing' },
  { flag: '🇮🇳', country: 'India', tradeVol: '$1.8T', tariffAvg: '12.5%', gdpImpact: '+0.4%', trend: 'up', note: 'Fastest-growing trade economy; Apple moved 25% iPhone production here' },
  { flag: '🇧🇷', country: 'Brazil', tradeVol: '$0.7T', tariffAvg: '8.2%', gdpImpact: '+0.2%', trend: 'up', note: 'Agriculture exports to China surging as US-China gap grows' },
  { flag: '🇷🇺', country: 'Russia', tradeVol: '$0.4T', tariffAvg: '78.5%', gdpImpact: '−4.2%', trend: 'down', note: '20th EU sanctions package; energy exports near-blocked to Europe' },
  { flag: '🇻🇳', country: 'Vietnam', tradeVol: '$0.9T', tariffAvg: '14.0%', gdpImpact: '+1.8%', trend: 'up', note: 'Major supply chain beneficiary; now handles most US-bound Apple devices' },
  { flag: '🇯🇵', country: 'Japan', tradeVol: '$1.1T', tariffAvg: '11.5%', gdpImpact: '−0.5%', trend: 'stable', note: 'Steel tariff impact softened by bilateral negotiations' },
]

export const COMMODITY_INFO: Record<string, { icon: string; label: string; description: string; keyRoutes: string[] }> = {
  semi: {
    icon: '💾',
    label: 'Semiconductors',
    description: 'Global chip trade worth $620B/yr — Taiwan TSMC, Samsung, and Intel are central. US-China chip war most acute.',
    keyRoutes: ['US → EU', 'US → Japan', 'Taiwan → China (restricted)'],
  },
  oil: {
    icon: '🛢️',
    label: 'Oil & Gas',
    description: 'Russia–EU energy link nearly severed. Saudi Arabia, Norway, and US LNG filling European gap. Oil market rebalancing.',
    keyRoutes: ['US LNG → EU', 'Saudi → EU', 'Russia → India (rerouted)'],
  },
  food: {
    icon: '🌾',
    label: 'Agriculture',
    description: 'Brazil surging as China\'s top soy/meat supplier. EU retaliatory tariffs on US beef and bourbon.',
    keyRoutes: ['Brazil → China', 'Brazil → EU', 'US → EU (tariffed)'],
  },
  text: {
    icon: '👕',
    label: 'Textiles',
    description: 'Bangladesh, Vietnam, and India absorbing China textile production as US tariffs make Chinese garments uncompetitive.',
    keyRoutes: ['India → US', 'Vietnam → US', 'Bangladesh → EU'],
  },
}

export const GLOBAL_STATS = {
  baselineVol: 22,
  baselineTariff: 12,
  lastUpdated: 'May 2026',
  sources: ['WTO Global Trade Outlook March 2026', 'EU Council Sanctions (20th Package)', 'Tax Foundation Tariff Tracker 2026', 'McKinsey Geopolitics & Trade 2026'],
}

// ── HISTORICAL TIME-SERIES ──────────────────────────────────────────────────
// Each key = "YYYY-MM", value = effective tariff state FROM that month until next key.
// Sourced: Tax Foundation, EU Council, WTO, Reuters, Bloomberg.

export type SnapshotTag = 'pre-tariff' | 'escalation' | 'peak' | 'truce' | 'deal' | 'sanction' | 'relief'

export interface HistoricalSnapshot {
  tariffs: TariffValues
  label: string
  tag: SnapshotTag
  headline: string
}

export const HISTORY_START_YEAR  = 2020
export const HISTORY_START_MONTH = 1     // January
export const HISTORY_END_YEAR    = 2026
export const HISTORY_END_MONTH   = 5     // May
// Index 0 = Jan 2020, index HISTORY_TOTAL_MONTHS = May 2026
export const HISTORY_TOTAL_MONTHS =
  (HISTORY_END_YEAR - HISTORY_START_YEAR) * 12 +
  (HISTORY_END_MONTH - HISTORY_START_MONTH) // 76

// Sorted chronological snapshots — state is valid from this month until the next entry
export const HISTORICAL_SNAPSHOTS: Record<string, HistoricalSnapshot> = {
  '2020-01': {
    tariffs: { usCN: 7, cnUS: 6, euUS: 5, inCN: 12, ruEU: 8, brUS: 5 },
    label: 'Phase 1 Trade Deal Era', tag: 'pre-tariff',
    headline: '<b>FT (Jan 2020):</b> US–China Phase 1 deal signed — China commits to $200B extra US purchases. Global trade at $22T.',
  },
  '2022-03': {
    tariffs: { usCN: 7, cnUS: 6, euUS: 5, inCN: 12, ruEU: 22, brUS: 5 },
    label: 'Russia Sanctions Begin', tag: 'sanction',
    headline: '<b>Reuters (Mar 2022):</b> Russia invades Ukraine — EU, US impose sweeping sanctions. Russia–EU energy trade starts collapsing.',
  },
  '2022-06': {
    tariffs: { usCN: 7, cnUS: 6, euUS: 5, inCN: 12, ruEU: 50, brUS: 5 },
    label: 'EU Energy Sanctions Deepen', tag: 'sanction',
    headline: '<b>Bloomberg (Jun 2022):</b> EU 6th sanctions package — Russian oil embargo begins phasing in. Gas prices surge 300%.',
  },
  '2023-01': {
    tariffs: { usCN: 7, cnUS: 6, euUS: 5, inCN: 12, ruEU: 62, brUS: 5 },
    label: 'Russia–EU Trade Embargo', tag: 'sanction',
    headline: '<b>FT (Jan 2023):</b> Russia–EU trade at historic lows. EU pivots to US LNG, Norwegian gas, and renewables.',
  },
  '2025-01': {
    tariffs: { usCN: 18, cnUS: 15, euUS: 7, inCN: 16, ruEU: 68, brUS: 7 },
    label: 'Trump Returns — Tariff Push', tag: 'escalation',
    headline: '<b>WSJ (Jan 2025):</b> Trump inauguration triggers tariff alert — markets price in broad import taxes. Supply chains scramble.',
  },
  '2025-02': {
    tariffs: { usCN: 28, cnUS: 22, euUS: 8, inCN: 18, ruEU: 70, brUS: 8 },
    label: 'IEEPA Fentanyl Tariffs', tag: 'escalation',
    headline: '<b>Reuters (Feb 2025):</b> US imposes 10% IEEPA "fentanyl" tariffs on all Chinese goods. Canada and Mexico also hit. Markets slide.',
  },
  '2025-03': {
    tariffs: { usCN: 38, cnUS: 30, euUS: 14, inCN: 22, ruEU: 72, brUS: 12 },
    label: 'Steel & Aluminum 25%', tag: 'escalation',
    headline: '<b>Bloomberg (Mar 2025):</b> 25% tariffs on all steel and aluminum imports hit EU, Canada, Brazil. EU announces $84B retaliation list.',
  },
  '2025-04': {
    tariffs: { usCN: 100, cnUS: 100, euUS: 22, inCN: 35, ruEU: 75, brUS: 18 },
    label: 'Liberation Day — Peak Tariffs', tag: 'peak',
    headline: '<b>Bloomberg (Apr 2025):</b> "Liberation Day" — US imposes 145% tariffs on China. China retaliates at 125%. WTO warns of systemic collapse.',
  },
  '2025-05': {
    tariffs: { usCN: 30, cnUS: 10, euUS: 22, inCN: 35, ruEU: 78, brUS: 18 },
    label: 'US–China 90-Day Truce', tag: 'truce',
    headline: '<b>Reuters (May 2025):</b> Geneva summit — US reduces China tariffs to 30%; China reduces US tariffs to 10%. Markets rally 8%.',
  },
  '2025-07': {
    tariffs: { usCN: 30, cnUS: 10, euUS: 15, inCN: 35, ruEU: 80, brUS: 18 },
    label: 'US–EU Turnberry Deal', tag: 'deal',
    headline: '<b>FT (Jul 2025):</b> US–EU Turnberry deal caps tariffs at 15% on most goods including autos. Transatlantic trade stabilises.',
  },
  '2025-08': {
    tariffs: { usCN: 30, cnUS: 10, euUS: 15, inCN: 50, ruEU: 83, brUS: 18 },
    label: 'US 50% Tariff on India', tag: 'escalation',
    headline: '<b>WSJ (Aug 2025):</b> US imposes 50% tariff on India over Russian oil purchases. India GDP at 0.2–1% risk. India–US talks begin.',
  },
  '2025-11': {
    tariffs: { usCN: 30, cnUS: 10, euUS: 15, inCN: 43, ruEU: 90, brUS: 18 },
    label: 'EU 19th Russia Sanctions', tag: 'sanction',
    headline: '<b>Reuters (Nov 2025):</b> EU adopts 19th sanctions package — Russian oil now below 3% of EU imports. Shadow fleet targeted.',
  },
  '2025-12': {
    tariffs: { usCN: 30, cnUS: 10, euUS: 15, inCN: 40, ruEU: 92, brUS: 18 },
    label: 'EU Russian Gas Ban Agreed', tag: 'sanction',
    headline: '<b>Bloomberg (Dec 2025):</b> EU agrees stepwise ban on Russian gas imports — full prohibition by end of 2027. €15B/yr in Russian revenue lost.',
  },
  '2026-01': {
    tariffs: { usCN: 30, cnUS: 10, euUS: 15, inCN: 38, ruEU: 93, brUS: 18 },
    label: 'Gas Ban Formally Adopted', tag: 'sanction',
    headline: '<b>EU Council (Jan 2026):</b> Russian gas ban regulation formally adopted. Short-term LNG contracts face ban from April 2026.',
  },
  '2026-02': {
    tariffs: { usCN: 20, cnUS: 10, euUS: 15, inCN: 36, ruEU: 93, brUS: 18 },
    label: 'IEEPA Tariffs Struck Down', tag: 'relief',
    headline: '<b>WSJ (Feb 2026):</b> US Supreme Court strikes down IEEPA tariffs — "fentanyl" and reciprocal tariffs eliminated. Section 301 rates remain.',
  },
  '2026-04': {
    tariffs: { usCN: 20, cnUS: 10, euUS: 15, inCN: 35, ruEU: 95, brUS: 18 },
    label: 'Russian LNG Ban Effective', tag: 'sanction',
    headline: '<b>Reuters (Apr 2026):</b> EU ban on Russian LNG from short-term contracts takes effect. Russia energy revenues collapse further.',
  },
  '2026-05': {
    tariffs: { usCN: 20, cnUS: 10, euUS: 15, inCN: 35, ruEU: 95, brUS: 18 },
    label: 'EU 20th Sanctions Package', tag: 'sanction',
    headline: '<b>Reuters (May 2026):</b> EU 20th sanctions package targets remaining Russia loopholes — shadow fleet, critical minerals, dual-use goods.',
  },
}

// Convert month-index (0 = Jan 2020) to "YYYY-MM" key
export function monthIdxToKey(idx: number): string {
  const total0 = HISTORY_START_MONTH - 1 + idx // 0-based months since Jan 2020
  const year = HISTORY_START_YEAR + Math.floor(total0 / 12)
  const month = (total0 % 12) + 1
  return `${year}-${String(month).padStart(2, '0')}`
}

// "YYYY-MM" key back to month index
export function keyToMonthIdx(key: string): number {
  const [y, m] = key.split('-').map(Number)
  return (y - HISTORY_START_YEAR) * 12 + (m - HISTORY_START_MONTH)
}

// Human-readable "January 2020" label
export function monthIdxToLabel(idx: number): string {
  const key = monthIdxToKey(idx)
  const [y, m] = key.split('-').map(Number)
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[m - 1]} ${y}`
}

// Snap to the latest snapshot entry whose key ≤ target key
export function getSnapshotForIdx(idx: number): HistoricalSnapshot {
  const target = monthIdxToKey(idx)
  const keys = Object.keys(HISTORICAL_SNAPSHOTS).sort()
  let result = keys[0]
  for (const k of keys) {
    if (k <= target) result = k
    else break
  }
  return HISTORICAL_SNAPSHOTS[result]
}
