'use client'

import TariffPanel from './TariffPanel'
import TradeRoutes from './TradeRoutes'
import Commodities from './Commodities'
import ActionButtons from './ActionButtons'

export default function PanelSide() {
  return (
    <div className="panel-side">
      <TariffPanel />
      <TradeRoutes />
      <Commodities />
      <ActionButtons />
    </div>
  )
}
