import { Fragment, useState } from 'react'
import {
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Info,
  Layers,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  calculateAdstockCurve,
  formatCurrency,
  formatRoi,
} from '../lib/mmmMath'
import type {
  AttributionModel,
  ChannelMetrics,
  WeeklyPipelinePoint,
} from '../types/mmm'

interface AttributionComparatorProps {
  channels: ChannelMetrics[]
  weeklySeries: WeeklyPipelinePoint[]
}

const MODEL_OPTIONS: Array<{ id: AttributionModel; label: string; recommended?: boolean }> = [
  { id: 'firstTouch', label: 'First-Touch' },
  { id: 'linear', label: 'Linear' },
  { id: 'mmm', label: 'MMM', recommended: true },
]

export function AttributionComparator({
  channels,
  weeklySeries,
}: AttributionComparatorProps) {
  const [selectedModel, setSelectedModel] = useState<AttributionModel>('mmm')
  const [expandedChannelId, setExpandedChannelId] = useState<string | null>('paid_search')

  const totalSpend = channels.reduce((s, c) => s + c.currentSpend, 0)
  const totalMmmPipeline = channels.reduce((s, c) => s + c.mmmIncrementalRevenue, 0)
  const totalPlatformSelfReported = channels.reduce(
    (s, c) => s + c.platformSelfReportedRevenue,
    0
  )
  const inflationFactor = totalMmmPipeline > 0 ? totalPlatformSelfReported / totalMmmPipeline : 0

  // Estimated wasted spend: portion of spend in channels where mROI < 1.2x
  const estimatedWastedSpend = channels.reduce((sum, ch) => {
    if (ch.marginalRoi < 1.2) {
      return sum + Math.round(ch.currentSpend * 0.35)
    }
    return sum
  }, 0)

  const sortedChannels = [...channels].sort((a, b) => {
    if (selectedModel === 'firstTouch') return b.firstTouchRoi - a.firstTouchRoi
    if (selectedModel === 'linear') return b.linearRoi - a.linearRoi
    return b.mmmRoi - a.mmmRoi
  })

  const maxChannelRev = Math.max(
    ...channels.map((c) => Math.max(c.firstTouchRevenue, c.linearRevenue, c.mmmIncrementalRevenue)),
    1
  )

  const groupedChartData = channels.map((ch) => ({
    name: ch.shortName,
    'First-Touch': ch.firstTouchRevenue,
    Linear: ch.linearRevenue,
    'MMM Incremental': ch.mmmIncrementalRevenue,
  }))

  const toggleRow = (id: string) => {
    setExpandedChannelId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Attribution Reality Check
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Compare rule-based click attribution against privacy-first Media Mix Modeling (MMM) to uncover the Platform Self-Attribution Trap.
          </p>
        </div>
      </div>

      {/* 4-Column Executive KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Card 1: Total Quarterly Spend */}
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Total Quarterly Spend
            </span>
            <Layers className="w-4 h-4 text-[var(--text-muted)]" strokeWidth={1.75} />
          </div>
          <p className="text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] mt-3">
            {formatCurrency(totalSpend)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]">
              5 Active B2B Channels
            </span>
          </div>
        </div>

        {/* Card 2: Actual CRM Pipeline (MMM) */}
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Actual CRM Pipeline (MMM)
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-500" strokeWidth={1.75} />
          </div>
          <p className="text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] mt-3">
            {formatCurrency(totalMmmPipeline)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              {formatRoi(totalMmmPipeline / totalSpend)} Blended Incremental ROI
            </span>
          </div>
        </div>

        {/* Card 3: Platform Self-Reported Pipeline (Rose Left Accent) */}
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-l-4 border-l-rose-500 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Platform Self-Reported
            </span>
            <span
              title="Ad platforms grade their own homework using overlapping last-click and view-through windows, double-counting the same CRM deals."
              className="inline-flex items-center text-rose-500 cursor-help"
            >
              <Info className="w-4 h-4" strokeWidth={1.75} />
            </span>
          </div>
          <p className="text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] mt-3">
            {formatCurrency(totalPlatformSelfReported)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
              {inflationFactor.toFixed(1)}x Inflated vs. CRM
            </span>
          </div>
        </div>

        {/* Card 4: Estimated Wasted Spend */}
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Estimated Wasted Spend
            </span>
            <ShieldAlert className="w-4 h-4 text-amber-500" strokeWidth={1.75} />
          </div>
          <p className="text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] mt-3">
            {formatCurrency(estimatedWastedSpend)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
              {Math.round((estimatedWastedSpend / totalSpend) * 100)}% in Saturated Channels
            </span>
          </div>
        </div>
      </div>

      {/* Model Switcher & Comparison Table */}
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden">
        <div className="p-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Channel Attribution Comparison
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Click any channel row to inspect its Demand Role and 6-week Geometric Adstock carryover.
            </p>
          </div>

          {/* Segmented Pill Control */}
          <div
            role="tablist"
            aria-label="Attribution model selector"
            className="inline-flex p-1 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] self-start sm:self-auto"
          >
            {MODEL_OPTIONS.map((opt) => {
              const active = selectedModel === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedModel(opt.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    active
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm border border-[var(--border-subtle)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                  {opt.recommended && (
                    <span className="ml-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      (Recommended)
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--bg-surface-elevated)] border-b border-[var(--border-subtle)]">
                <th className="py-3 px-5 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                  Channel
                </th>
                <th className="py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] text-right">
                  Current Spend
                </th>
                <th
                  className={`py-3 px-4 text-xs font-medium uppercase tracking-wider text-right ${
                    selectedModel === 'firstTouch'
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  First-Touch ROI
                </th>
                <th
                  className={`py-3 px-4 text-xs font-medium uppercase tracking-wider text-right ${
                    selectedModel === 'linear'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  Linear ROI
                </th>
                <th
                  className={`py-3 px-4 text-xs font-medium uppercase tracking-wider text-right ${
                    selectedModel === 'mmm'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  MMM ROI
                </th>
                <th className="py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] text-right">
                  Marginal ROI
                </th>
                <th className="py-3 px-4 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] hidden xl:table-cell">
                  Attributed Revenue
                </th>
                <th className="py-3 px-5 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] text-right">
                  Attribution Gap
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {sortedChannels.map((ch) => {
                const isExpanded = expandedChannelId === ch.id
                const isOverCredited = ch.attributionGapPct > 0
                const adstockCurve = calculateAdstockCurve(ch.adstockDecay, 6)

                return (
                  <Fragment key={ch.id}>
                    <tr
                      onClick={() => toggleRow(ch.id)}
                      className="cursor-pointer hover:bg-[var(--bg-surface-elevated)]/60 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-2.5">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.75} />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.75} />
                          )}
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: ch.color }}
                          />
                          <span className="text-sm font-medium text-[var(--text-primary)]">
                            {ch.name}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-sm font-medium tabular-nums text-[var(--text-primary)] text-right">
                        {formatCurrency(ch.currentSpend)}
                      </td>

                      <td
                        className={`py-3.5 px-4 text-sm font-medium tabular-nums text-right ${
                          selectedModel === 'firstTouch'
                            ? 'text-violet-600 dark:text-violet-400 font-semibold'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {formatRoi(ch.firstTouchRoi)}
                      </td>

                      <td
                        className={`py-3.5 px-4 text-sm font-medium tabular-nums text-right ${
                          selectedModel === 'linear'
                            ? 'text-amber-600 dark:text-amber-400 font-semibold'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {formatRoi(ch.linearRoi)}
                      </td>

                      <td
                        className={`py-3.5 px-4 text-sm font-medium tabular-nums text-right ${
                          selectedModel === 'mmm'
                            ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {formatRoi(ch.mmmRoi)}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <span
                          className={`inline-flex text-xs font-semibold tabular-nums px-2 py-0.5 rounded-full ${
                            ch.marginalRoi >= 1.5
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : ch.marginalRoi >= 1.0
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                              : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {formatRoi(ch.marginalRoi)}
                        </span>
                      </td>

                      {/* Inline 6px comparison micro-bars */}
                      <td className="py-3.5 px-4 hidden xl:table-cell w-48">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] w-8 text-[var(--text-muted)]">Lin</span>
                            <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-amber-500"
                                style={{ width: `${(ch.linearRevenue / maxChannelRev) * 100}%` }}
                              />
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] w-8 text-[var(--text-muted)]">MMM</span>
                            <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-emerald-500"
                                style={{
                                  width: `${(ch.mmmIncrementalRevenue / maxChannelRev) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-5 text-right">
                        <span
                          className={`inline-flex items-center text-xs font-semibold tabular-nums px-2.5 py-0.5 rounded-full border ${
                            isOverCredited
                              ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                          }`}
                        >
                          {isOverCredited
                            ? `Over-credited +${ch.attributionGapPct}%`
                            : `Under-credited ${ch.attributionGapPct}%`}
                        </span>
                      </td>
                    </tr>

                    {/* Expandable Row Drawer */}
                    {isExpanded && (
                      <tr className="bg-[var(--bg-surface-elevated)]/70">
                        <td colSpan={8} className="px-6 py-4">
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                            <div className="lg:col-span-6 space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                                    ch.demandRole === 'Demand Capture'
                                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                                      : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
                                  }`}
                                >
                                  {ch.demandRole === 'Demand Capture' ? (
                                    <AlertTriangle className="w-3 h-3" strokeWidth={1.75} />
                                  ) : (
                                    <Sparkles className="w-3 h-3" strokeWidth={1.75} />
                                  )}
                                  {ch.demandRole}
                                </span>
                                <span className="text-xs font-mono text-[var(--text-secondary)]">
                                  Adstock λ = {ch.adstockDecay.toFixed(2)} · Saturation ={' '}
                                  {Math.round(ch.saturationPct)}%
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                {ch.description}
                              </p>
                            </div>

                            {/* 6-Week Adstock Carryover Visual */}
                            <div className="lg:col-span-6">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                                  6-Week Adstock Carryover Decay
                                </span>
                                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                                  A_t = X_t + λ · A_(t-1)
                                </span>
                              </div>
                              <div className="grid grid-cols-6 gap-2">
                                {adstockCurve.map((pt) => (
                                  <div
                                    key={pt.week}
                                    className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2 flex flex-col items-center"
                                  >
                                    <div className="w-full h-10 flex items-end justify-center">
                                      <div
                                        className="w-4 rounded-t bg-indigo-500/80 transition-all"
                                        style={{ height: `${Math.max(8, pt.weightPct)}%` }}
                                      />
                                    </div>
                                    <span className="text-[10px] font-mono tabular-nums font-semibold text-[var(--text-primary)] mt-1">
                                      {pt.weightPct}%
                                    </span>
                                    <span className="text-[10px] text-[var(--text-muted)]">
                                      {pt.week}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dual Enterprise Recharts Visualizations */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Chart 1: Grouped Bar Chart */}
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Attributed Pipeline by Model
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              First-Touch vs. Linear vs. MMM Incremental Pipeline ($ USD)
            </p>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={groupedChartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border-subtle)"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => formatCurrency(v, true)}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: 'var(--bg-surface-elevated)', opacity: 0.5 }}
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: '0.5rem',
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [formatCurrency(value), '']}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Bar dataKey="First-Touch" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Linear" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="MMM Incremental" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: 12-Week Pipeline Decomposition */}
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              12-Week Pipeline Decomposition
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Organic Baseline stacked underneath Paid Incremental Pipeline
            </p>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklySeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border-subtle)"
                />
                <XAxis
                  dataKey="week"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => formatCurrency(v, true)}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    borderRadius: '0.5rem',
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [formatCurrency(value), '']}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                <Area
                  type="monotone"
                  dataKey="baselinePipeline"
                  name="Organic Baseline"
                  stackId="1"
                  stroke="#64748B"
                  fill="#64748B"
                  fillOpacity={0.35}
                />
                <Area
                  type="monotone"
                  dataKey="paidSearch"
                  name="Paid Search"
                  stackId="1"
                  stroke="#F43F5E"
                  fill="#F43F5E"
                  fillOpacity={0.45}
                />
                <Area
                  type="monotone"
                  dataKey="linkedinAds"
                  name="LinkedIn Ads"
                  stackId="1"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.45}
                />
                <Area
                  type="monotone"
                  dataKey="contentSeo"
                  name="Content & SEO"
                  stackId="1"
                  stroke="#4F46E5"
                  fill="#4F46E5"
                  fillOpacity={0.45}
                />
                <Area
                  type="monotone"
                  dataKey="fieldEvents"
                  name="Field Events"
                  stackId="1"
                  stroke="#8B5CF6"
                  fill="#8B5CF6"
                  fillOpacity={0.45}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

