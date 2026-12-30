import { useMemo, useState } from 'react'
import { AboutPage } from './components/AboutPage'
import { AttributionComparator } from './components/AttributionComparator'
import { BudgetSimulator } from './components/BudgetSimulator'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Sidebar } from './components/Layout/Sidebar'
import { TopHeader } from './components/Layout/TopHeader'
import { SaturationCurves } from './components/SaturationCurves'
import {
  INITIAL_CHANNELS,
  MODEL_HEALTH,
  WEEKLY_PIPELINE_SERIES,
  WORKSPACE_NAME,
} from './data/mockMarketingData'
import { useTheme } from './hooks/useTheme'
import { computeChannelMetrics, optimizeBudget } from './lib/mmmMath'
import type { NavTab } from './types/mmm'

const DEFAULT_TOTAL_BUDGET = INITIAL_CHANNELS.reduce((s, c) => s + c.currentSpend, 0)
const DEFAULT_GUARDRAIL_PCT = 30

function buildInitialAllocations(): Record<string, number> {
  return Object.fromEntries(INITIAL_CHANNELS.map((c) => [c.id, c.currentSpend]))
}

export function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState<NavTab>('attribution')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const [totalBudget, setTotalBudget] = useState<number>(DEFAULT_TOTAL_BUDGET)
  const [guardrailPct, setGuardrailPct] = useState<number>(DEFAULT_GUARDRAIL_PCT)
  const [allocations, setAllocations] = useState<Record<string, number>>(buildInitialAllocations)
  const [lockedChannelIds, setLockedChannelIds] = useState<Record<string, boolean>>({})

  const channelMetrics = useMemo(() => computeChannelMetrics(INITIAL_CHANNELS), [])

  const handleResetDefaults = () => {
    setTotalBudget(DEFAULT_TOTAL_BUDGET)
    setGuardrailPct(DEFAULT_GUARDRAIL_PCT)
    setAllocations(buildInitialAllocations())
    setLockedChannelIds({})
  }

  const handleChangeChannelSpend = (channelId: string, spend: number) => {
    setAllocations((prev) => ({
      ...prev,
      [channelId]: Math.max(0, spend),
    }))
  }

  const handleToggleLock = (channelId: string) => {
    setLockedChannelIds((prev) => ({
      ...prev,
      [channelId]: !prev[channelId],
    }))
  }

  const handleAutoOptimize = () => {
    const result = optimizeBudget({
      channels: INITIAL_CHANNELS,
      totalBudget,
      guardrailPct,
      lockedChannelIds,
      currentAllocations: allocations,
    })
    setAllocations(result.allocations)
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          modelHealth={MODEL_HEALTH}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="lg:pl-64 flex flex-col min-h-screen">
          <TopHeader
            workspaceName={WORKSPACE_NAME}
            totalBudget={totalBudget}
            theme={theme}
            onToggleTheme={toggleTheme}
            onResetDefaults={handleResetDefaults}
            onOpenMobileNav={() => setMobileNavOpen(true)}
          />

          <main className="flex-1 w-full max-w-7xl mx-auto p-6 lg:p-8 space-y-6">
            {activeTab === 'attribution' && (
              <AttributionComparator
                channels={channelMetrics}
                weeklySeries={WEEKLY_PIPELINE_SERIES}
              />
            )}

            {activeTab === 'saturation' && (
              <SaturationCurves
                channels={INITIAL_CHANNELS}
                proposedAllocations={allocations}
              />
            )}

            {activeTab === 'simulator' && (
              <BudgetSimulator
                channels={INITIAL_CHANNELS}
                totalBudget={totalBudget}
                guardrailPct={guardrailPct}
                allocations={allocations}
                lockedChannelIds={lockedChannelIds}
                onChangeTotalBudget={setTotalBudget}
                onChangeGuardrailPct={setGuardrailPct}
                onChangeChannelSpend={handleChangeChannelSpend}
                onToggleLock={handleToggleLock}
                onAutoOptimize={handleAutoOptimize}
              />
            )}

            {activeTab === 'about' && <AboutPage />}
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}

export default App

