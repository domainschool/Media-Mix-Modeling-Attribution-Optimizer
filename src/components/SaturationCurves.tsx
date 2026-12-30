import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  calculateHillPipeline,
  calculateMarginalRoi,
  calculateSaturationPct,
  formatCurrency,
  formatRoi,
} from '../lib/mmmMath'
import type { ChannelConfig } from '../types/mmm'

interface SaturationCurvesProps {
  channels: ChannelConfig[]
  proposedAllocations: Record<string, number>
}

interface CurveDataPoint {
  spend: number
  [channelId: string]: number
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    dataKey?: string
    name?: string
    value?: number
    color?: string
  }>
  label?: number
  channelsById: Record<string, ChannelConfig>
}

function SaturationTooltip({ active, payload, label, channelsById }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0 || typeof label !== 'number') {
    return null
  }

  return (
    <div className="bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-lg rounded-lg p-3 min-w-[230px] space-y-2">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Quarterly Spend
        </span>
        <span className="text-xs font-bold tabular-nums text-[var(--text-primary)]">
          {formatCurrency(label)}
        </span>
      </div>
      <div className="space-y-1.5">
        {payload.map((entry) => {
          const chId = String(entry.dataKey ?? '')
          const ch = channelsById[chId]
          if (!ch || typeof entry.value !== 'number') return null
          const mroi = calculateMarginalRoi(ch, label)
          return (
            <div key={chId} className="flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-[var(--text-secondary)] truncate">{ch.shortName}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0 tabular-nums">
                <span className="font-semibold text-[var(--text-primary)]">
                  {formatCurrency(entry.value, true)}
                </span>
                <span
                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                    mroi >= 1.5
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : mroi >= 1.0
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {formatRoi(mroi)} mROI
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function SaturationCurves({
  channels,
  proposedAllocations,
}: SaturationCurvesProps) {
  const [visibleChannels, setVisibleChannels] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(channels.map((c) => [c.id, true]))
  )

  const channelsById = useMemo(
    () => Object.fromEntries(channels.map((c) => [c.id, c])),
    [channels]
  )

  const maxSpend = 1_100_000
  const curveData = useMemo<CurveDataPoint[]>(() => {
    const points: CurveDataPoint[] = []
    for (let spend = 0; spend <= maxSpend; spend += 25_000) {
      const row: CurveDataPoint = { spend }
      for (const ch of channels) {
        row[ch.id] = Math.round(calculateHillPipeline(ch, spend))
      }
      points.push(row)
    }
    return points
  }, [channels])

  const toggleChannel = (id: string) => {
    setVisibleChannels((prev) => {
      const activeCount = Object.values(prev).filter(Boolean).length
      if (prev[id] && activeCount === 1) return prev // keep at least one visible
      return { ...prev, [id]: !prev[id] }
    })
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Saturation &amp; Diminishing Returns
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Hill response curves plotting Spend vs. Predicted Pipeline. Shift spend off flat plateaus onto steeper high-mROI curves.
          </p>
        </div>

        {/* Marker Legend */}
        <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg px-3.5 py-2 self-start sm:self-auto">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block" />
            <span>Current Spend</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full border-2 border-indigo-600 bg-[var(--bg-surface)] inline-block" />
            <span>Proposed / Optimized</span>
          </div>
        </div>
      </div>

      {/* Main Hill Curve Card */}
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 lg:p-6 space-y-5">
        {/* Channel Toggle Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Toggle Channels
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {channels.map((ch) => {
              const active = visibleChannels[ch.id]
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => toggleChannel(ch.id)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    active
                      ? 'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                      : 'bg-transparent text-[var(--text-muted)] border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: ch.color }}
                  />
                  {ch.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Recharts Hill Response Curve */}
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={curveData} margin={{ top: 16, right: 20, left: 4, bottom: 8 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="var(--border-subtle)"
              />
              <XAxis
                dataKey="spend"
                type="number"
                domain={[0, maxSpend]}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatCurrency(v, true)}
                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatCurrency(v, true)}
                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              />
              <Tooltip
                content={<SaturationTooltip channelsById={channelsById} />}
              />

              {channels.map((ch) => {
                if (!visibleChannels[ch.id]) return null
                return (
                  <Line
                    key={ch.id}
                    type="monotone"
                    dataKey={ch.id}
                    name={ch.name}
                    stroke={ch.color}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 5, strokeWidth: 2, stroke: 'var(--bg-surface)' }}
                  />
                )
              })}

              {/* Solid Filled Dot for Current Spend */}
              {channels.map((ch) => {
                if (!visibleChannels[ch.id]) return null
                const yCurrent = Math.round(calculateHillPipeline(ch, ch.currentSpend))
                return (
                  <ReferenceDot
                    key={`curr-${ch.id}`}
                    x={ch.currentSpend}
                    y={yCurrent}
                    r={6}
                    fill={ch.color}
                    stroke="var(--bg-surface)"
                    strokeWidth={2}
                  />
                )
              })}

              {/* Hollow Ringed Dot for Proposed / Optimized Spend */}
              {channels.map((ch) => {
                if (!visibleChannels[ch.id]) return null
                const proposed = proposedAllocations[ch.id] ?? ch.currentSpend
                if (proposed === ch.currentSpend) return null
                const yProposed = Math.round(calculateHillPipeline(ch, proposed))
                return (
                  <ReferenceDot
                    key={`opt-${ch.id}`}
                    x={proposed}
                    y={yProposed}
                    r={7}
                    fill="var(--bg-surface)"
                    stroke={ch.color}
                    strokeWidth={3}
                  />
                )
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Channel Saturation Diagnostics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {channels.map((ch) => {
          const proposed = proposedAllocations[ch.id] ?? ch.currentSpend
          const currentMroi = calculateMarginalRoi(ch, ch.currentSpend)
          const proposedMroi = calculateMarginalRoi(ch, proposed)
          const satPct = Math.round(calculateSaturationPct(ch, proposed))

          return (
            <div
              key={ch.id}
              className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: ch.color }}
                  />
                  <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {ch.shortName}
                  </span>
                </div>
                <span className="text-[11px] font-mono tabular-nums text-[var(--text-muted)]">
                  γ {formatCurrency(ch.hillGamma, true)}
                </span>
              </div>

              {/* Saturation Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">Saturation</span>
                  <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                    {satPct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      satPct >= 75
                        ? 'bg-rose-500'
                        : satPct >= 55
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${satPct}%` }}
                  />
                </div>
              </div>

              <div className="pt-1 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs tabular-nums">
                <span className="text-[var(--text-secondary)]">mROI</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {formatRoi(currentMroi)}
                  {proposed !== ch.currentSpend && (
                    <span className="text-indigo-600 dark:text-indigo-400">
                      {' '}
                      → {formatRoi(proposedMroi)}
                    </span>
                  )}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

