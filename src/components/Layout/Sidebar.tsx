import {
  Activity,
  BarChart3,
  BookOpen,
  SlidersHorizontal,
  TrendingUp,
  X,
  Database,
} from 'lucide-react'
import type { ModelHealth, NavTab } from '../../types/mmm'

interface SidebarProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  modelHealth: ModelHealth
  mobileOpen: boolean
  onCloseMobile: () => void
}

const NAV_ITEMS: Array<{
  id: NavTab
  label: string
  description: string
  icon: typeof BarChart3
}> = [
  {
    id: 'attribution',
    label: 'Attribution Comparator',
    description: 'MTA vs. MMM reality check',
    icon: BarChart3,
  },
  {
    id: 'saturation',
    label: 'Saturation Curves',
    description: 'Hill diminishing returns',
    icon: TrendingUp,
  },
  {
    id: 'simulator',
    label: 'Budget Simulator',
    description: 'Constrained mROI optimizer',
    icon: SlidersHorizontal,
  },
  {
    id: 'about',
    label: 'About & Domain Guide',
    description: 'Slides, math & prompts',
    icon: BookOpen,
  },
]

export function Sidebar({
  activeTab,
  onSelectTab,
  modelHealth,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const content = (
    <div className="flex flex-col h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] w-64">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4 text-white" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-tight text-[var(--text-primary)] leading-tight truncate">
              Media Mix Modeling
            </p>
            <p className="text-[11px] font-medium text-[var(--text-secondary)] leading-tight truncate">
              &amp; Attribution Optimizer
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="lg:hidden p-1.5 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <X className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-1.5" aria-label="Primary Navigation">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Analytics Suite
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id)
                onCloseMobile()
              }}
              className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                isActive
                  ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] border border-transparent'
              }`}
            >
              <Icon
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-[var(--text-muted)]'
                }`}
                strokeWidth={1.75}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium leading-tight">{item.label}</p>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                  {item.description}
                </p>
              </div>
            </button>
          )
        })}
      </nav>

      {/* Bottom Model Health Mini-Card */}
      <div className="p-4 border-t border-[var(--border-subtle)]">
        <div className="rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Model Health
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Calibrated
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2.5 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Fit (R²)
              </p>
              <p className="text-sm font-semibold font-mono tabular-nums text-[var(--text-primary)] mt-0.5">
                {modelHealth.rSquared.toFixed(2)}
              </p>
            </div>
            <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2.5 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                MAPE
              </p>
              <p className="text-sm font-semibold font-mono tabular-nums text-[var(--text-primary)] mt-0.5">
                {modelHealth.mape.toFixed(1)}%
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)] pt-0.5">
            <Database className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" strokeWidth={1.75} />
            <span className="truncate">{modelHealth.datasetName}</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-64">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10">{content}</div>
        </div>
      )}
    </>
  )
}

