import {
  ArrowRight,
  Download,
  Lock,
  Sliders,
  Sparkles,
  Unlock,
} from 'lucide-react'
import {
  calculateHillPipeline,
  calculateMarginalRoi,
  formatCurrency,
  formatRoi,
  getChannelBounds,
} from '../lib/mmmMath'
import type { ChannelConfig } from '../types/mmm'

interface BudgetSimulatorProps {
  channels: ChannelConfig[]
  totalBudget: number
  guardrailPct: number
  allocations: Record<string, number>
  lockedChannelIds: Record<string, boolean>
  onChangeTotalBudget: (budget: number) => void
  onChangeGuardrailPct: (pct: number) => void
  onChangeChannelSpend: (channelId: string, spend: number) => void
  onToggleLock: (channelId: string) => void
  onAutoOptimize: () => void
}

export function BudgetSimulator({
  channels,
  totalBudget,
  guardrailPct,
  allocations,
  lockedChannelIds,
  onChangeTotalBudget,
  onChangeGuardrailPct,
  onChangeChannelSpend,
  onToggleLock,
  onAutoOptimize,
}: BudgetSimulatorProps) {
  const currentTotalSpend = channels.reduce((sum, ch) => sum + ch.currentSpend, 0)
  const allocatedTotal = channels.reduce(
    (sum, ch) => sum + (allocations[ch.id] ?? ch.currentSpend),
    0
  )
  const unallocatedDiff = totalBudget - allocatedTotal

  const currentProjectedPipeline = channels.reduce(
    (sum, ch) => sum + calculateHillPipeline(ch, ch.currentSpend),
    0
  )
  const proposedProjectedPipeline = channels.reduce(
    (sum, ch) => sum + calculateHillPipeline(ch, allocations[ch.id] ?? ch.currentSpend),
    0
  )

  const pipelineLiftUsd = proposedProjectedPipeline - currentProjectedPipeline
  const pipelineLiftPct =
    currentProjectedPipeline > 0 ? (pipelineLiftUsd / currentProjectedPipeline) * 100 : 0

  const blendedRoiBefore = currentTotalSpend > 0 ? currentProjectedPipeline / currentTotalSpend : 0
  const blendedRoiAfter = allocatedTotal > 0 ? proposedProjectedPipeline / allocatedTotal : 0

  const handleExportCsv = () => {
    const headers = [
      'Channel',
      'Demand Role',
      'Current Spend ($)',
      'Proposed Spend ($)',
      'Spend Delta ($)',
      'Projected Pipeline ($)',
      'Marginal ROI (x)',
      'Locked',
    ]
    const rows = channels.map((ch) => {
      const proposed = allocations[ch.id] ?? ch.currentSpend
      const delta = proposed - ch.currentSpend
      const projected = Math.round(calculateHillPipeline(ch, proposed))
      const mroi = calculateMarginalRoi(ch, proposed).toFixed(2)
      return [
        `"${ch.name}"`,
        `"${ch.demandRole}"`,
        ch.currentSpend,
        proposed,
        delta,
        projected,
        mroi,
        lockedChannelIds[ch.id] ? 'Yes' : 'No',
      ].join(',')
    })

    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'mmm-budget-simulation.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Next-Quarter Budget Simulator
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Reallocate spend from low-mROI saturated channels into high-mROI growth channels while enforcing real-world guardrails and contract locks.
        </p>
      </div>

      {/* Top Control Bar */}
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Next-Quarter Budget */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="total-budget-slider"
              className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              Total Next-Quarter Budget
            </label>
            <span className="text-base font-bold tabular-nums text-[var(--text-primary)]">
              {formatCurrency(totalBudget)}
            </span>
          </div>
          <div className="relative flex items-center h-6">
            <div className="w-full h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full"
                style={{ width: `${((totalBudget - 500_000) / (5_000_000 - 500_000)) * 100}%` }}
              />
            </div>
            <input
              id="total-budget-slider"
              type="range"
              min={500_000}
              max={5_000_000}
              step={50_000}
              value={totalBudget}
              onChange={(e) => onChangeTotalBudget(Number(e.target.value))}
              className="mmm-slider absolute inset-0"
            />
          </div>
          <div className="flex justify-between text-[11px] tabular-nums text-[var(--text-muted)]">
            <span>$500k</span>
            <span>$2.0M (Current)</span>
            <span>$5.0M</span>
          </div>
        </div>

        {/* Global Guardrail Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="guardrail-slider"
              className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              Channel Guardrail Constraint
            </label>
            <span className="text-base font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
              Max ±{guardrailPct}% shift
            </span>
          </div>
          <div className="relative flex items-center h-6">
            <div className="w-full h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full"
                style={{ width: `${((guardrailPct - 10) / (50 - 10)) * 100}%` }}
              />
            </div>
            <input
              id="guardrail-slider"
              type="range"
              min={10}
              max={50}
              step={5}
              value={guardrailPct}
              onChange={(e) => onChangeGuardrailPct(Number(e.target.value))}
              className="mmm-slider absolute inset-0"
            />
          </div>
          <div className="flex justify-between text-[11px] tabular-nums text-[var(--text-muted)]">
            <span>±10% (Conservative)</span>
            <span>±30% (Balanced)</span>
            <span>±50% (Aggressive)</span>
          </div>
        </div>
      </div>

      {/* 12-Column Split-Pane Layout: Left 7 Cols Sliders, Right 5 Cols Sticky Impact Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Columns: Channel Slider Cards */}
        <div className="lg:col-span-7 space-y-4">
          {channels.map((ch) => {
            const proposed = allocations[ch.id] ?? ch.currentSpend
            const isLocked = Boolean(lockedChannelIds[ch.id])
            const bounds = getChannelBounds(ch.currentSpend, guardrailPct, isLocked)
            const sliderMax = Math.max(1_200_000, Math.round(ch.currentSpend * 1.6))
            const delta = proposed - ch.currentSpend
            const projectedPipeline = calculateHillPipeline(ch, proposed)
            const mroi = calculateMarginalRoi(ch, proposed)

            const guardrailLeftPct = (bounds.min / sliderMax) * 100
            const guardrailWidthPct = Math.max(0, ((bounds.max - bounds.min) / sliderMax) * 100)

            return (
              <div
                key={ch.id}
                className={`rounded-xl bg-[var(--bg-surface)] border p-5 space-y-4 transition-colors ${
                  isLocked
                    ? 'border-indigo-500/30 bg-[var(--bg-surface-elevated)]/40'
                    : 'border-[var(--border-subtle)]'
                }`}
              >
                {/* Header: Name, Demand Role, Lock Button, Live mROI Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: ch.color }}
                    />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {ch.name}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {ch.demandRole}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-semibold tabular-nums px-2.5 py-0.5 rounded-full ${
                        mroi >= 1.5
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : mroi >= 1.0
                          ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                          : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {formatRoi(mroi)} mROI
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleLock(ch.id)}
                      aria-label={isLocked ? `Unlock ${ch.name}` : `Lock ${ch.name}`}
                      title={
                        isLocked
                          ? 'Channel locked (excluded from Auto-Optimize)'
                          : 'Lock channel to freeze fixed contracts'
                      }
                      className={`p-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        isLocked
                          ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30'
                          : 'bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="w-3.5 h-3.5" strokeWidth={1.75} />
                      ) : (
                        <Unlock className="w-3.5 h-3.5" strokeWidth={1.75} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Slider with Shaded Guardrail Range */}
                <div className="space-y-2">
                  <div className="relative flex items-center h-6">
                    <div className="w-full h-2 rounded-full bg-[var(--bg-surface-elevated)] relative overflow-hidden">
                      {/* Shaded Guardrail Band */}
                      {!isLocked && (
                        <div
                          className="absolute inset-y-0 bg-indigo-500/20 border-x border-indigo-500/40"
                          style={{
                            left: `${guardrailLeftPct}%`,
                            width: `${guardrailWidthPct}%`,
                          }}
                        />
                      )}
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={sliderMax}
                      step={5_000}
                      disabled={isLocked}
                      value={proposed}
                      onChange={(e) => onChangeChannelSpend(ch.id, Number(e.target.value))}
                      aria-label={`${ch.name} proposed spend`}
                      className="mmm-slider absolute inset-0"
                    />
                  </div>

                  {/* Numeric Readouts */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--text-secondary)]">
                        Current: {formatCurrency(ch.currentSpend)}
                      </span>
                      <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
                      <span className="font-semibold text-[var(--text-primary)]">
                        {formatCurrency(proposed)}
                      </span>
                      {delta !== 0 && (
                        <span
                          className={`font-semibold ${
                            delta > 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          ({delta > 0 ? '+' : ''}
                          {formatCurrency(delta)})
                        </span>
                      )}
                    </div>

                    <span className="text-[var(--text-secondary)]">
                      Proj. Pipeline:{' '}
                      <strong className="text-[var(--text-primary)]">
                        {formatCurrency(projectedPipeline)}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right 5 Columns: Sticky Live Impact Panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Live Impact Summary
              </h2>
              {Math.abs(unallocatedDiff) >= 1000 && (
                <span className="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  {unallocatedDiff > 0
                    ? `${formatCurrency(unallocatedDiff, true)} unallocated`
                    : `${formatCurrency(Math.abs(unallocatedDiff), true)} over budget`}
                </span>
              )}
            </div>

            {/* Primary CTA: Auto-Optimize Mix */}
            <button
              type="button"
              onClick={onAutoOptimize}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              <Sparkles className="w-4 h-4" strokeWidth={1.75} />
              Auto-Optimize Mix
            </button>

            {/* Hero Comparison Block */}
            <div className="rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Current Projected Pipeline</span>
                <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                  {formatCurrency(currentProjectedPipeline)}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Proposed Pipeline
                </span>
                <span className="text-2xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
                  {formatCurrency(proposedProjectedPipeline)}
                </span>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="text-xs text-[var(--text-secondary)]">Incremental Lift</span>
                <span
                  className={`text-sm font-bold tabular-nums px-2.5 py-0.5 rounded-full ${
                    pipelineLiftUsd >= 0
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {pipelineLiftUsd >= 0 ? '+' : ''}
                  {formatCurrency(pipelineLiftUsd)} ({pipelineLiftPct >= 0 ? '+' : ''}
                  {pipelineLiftPct.toFixed(1)}%)
                </span>
              </div>
            </div>

            {/* Blended ROI Comparison */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-3">
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Blended ROI (Before)
                </p>
                <p className="text-lg font-bold tabular-nums text-[var(--text-primary)] mt-0.5">
                  {formatRoi(blendedRoiBefore)}
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-3">
                <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                  Blended ROI (After)
                </p>
                <p
                  className={`text-lg font-bold tabular-nums mt-0.5 ${
                    blendedRoiAfter >= blendedRoiBefore
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {formatRoi(blendedRoiAfter)}
                </p>
              </div>
            </div>

            {/* Before vs. After Allocation Summary */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Sliders className="w-3.5 h-3.5" strokeWidth={1.75} />
                Before vs. After Mix
              </div>
              <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg overflow-hidden">
                {channels.map((ch) => {
                  const proposed = allocations[ch.id] ?? ch.currentSpend
                  const delta = proposed - ch.currentSpend
                  return (
                    <div
                      key={ch.id}
                      className="px-3 py-2 flex items-center justify-between text-xs bg-[var(--bg-surface)]"
                    >
                      <span className="font-medium text-[var(--text-primary)] truncate">
                        {ch.shortName}
                      </span>
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className="text-[var(--text-muted)]">
                          {formatCurrency(ch.currentSpend, true)}
                        </span>
                        <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
                        <span className="font-semibold text-[var(--text-primary)]">
                          {formatCurrency(proposed, true)}
                        </span>
                        <span
                          className={`w-14 text-right font-semibold ${
                            delta > 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : delta < 0
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {delta === 0
                            ? '—'
                            : `${delta > 0 ? '+' : ''}${formatCurrency(delta, true)}`}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Secondary Action: Export CSV */}
            <button
              type="button"
              onClick={handleExportCsv}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Download className="w-4 h-4" strokeWidth={1.75} />
              Export Scenario (CSV)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

