import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react'
import { RESUME_BULLETS, VIBE_CODING_PROMPTS } from '../data/aboutSlidesData'

interface SlideMeta {
  id: number
  title: string
  icon: typeof Compass
}

const SLIDES: SlideMeta[] = [
  { id: 1, title: '1. Problem & Core Concept', icon: Compass },
  { id: 2, title: '2. Required Domain Knowledge', icon: Award },
  { id: 3, title: '3. Data Flow & Architecture', icon: Database },
  { id: 4, title: '4. Stakeholders & Personas', icon: Users },
  { id: 5, title: '5. Commercial Valuations', icon: DollarSign },
  { id: 6, title: '6. College & Resume Strategy', icon: Briefcase },
  { id: 7, title: '7. AI Vibe-Coding Prompts', icon: Code2 },
  { id: 8, title: '8. Further Enhancements', icon: Sparkles },
]

export function AboutPage() {
  const [activeSlide, setActiveSlide] = useState<number>(1)
  const [expandedPromptId, setExpandedPromptId] = useState<string>('1.1')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            About &amp; Domain Learning Guide
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Everything you need to understand the business problem, marketing science math, architecture, commercial value, and prompts behind this product.
          </p>
        </div>
        <span className="text-xs font-mono font-semibold tabular-nums px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] self-start sm:self-auto">
          Slide {activeSlide} of {SLIDES.length}
        </span>
      </div>

      {/* Structured Slides Layout: Left Slide Tabs + Right Slide Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Slides Tab Rail */}
        <nav
          aria-label="About page slides"
          className="lg:col-span-3 space-y-2 lg:sticky lg:top-24"
        >
          {SLIDES.map((slide) => {
            const Icon = slide.icon
            const isActive = activeSlide === slide.id
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(slide.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-elevated)]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-[var(--text-muted)]'
                  }`}
                  strokeWidth={1.75}
                />
                <span className="truncate">{slide.title}</span>
              </button>
            )
          })}
        </nav>

        {/* Right Slide Content Card */}
        <div className="lg:col-span-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 lg:p-8 flex flex-col justify-between min-h-[540px]">
          <div className="space-y-6">
            {/* SLIDE 1: Problem & Core Concept */}
            {activeSlide === 1 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    The Business Problem: The Platform Self-Attribution Trap
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Every quarter, B2B CMOs sit down with their CFO to defend a multi-million-dollar marketing budget. Google Ads claims $1.8M in pipeline, LinkedIn claims $1.5M, and Display claims $900K—totaling over <strong className="text-[var(--text-primary)]">$4.2M in platform-reported revenue</strong>—while the actual CRM ledger shows only <strong className="text-[var(--text-primary)]">$2.2M</strong>. Each ad platform grades its own homework using overlapping last-click and view-through windows.
                </p>

                {/* Visual Problem Flow */}
                <div className="rounded-xl bg-[var(--bg-surface-elevated)]/70 border border-[var(--border-subtle)] p-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    The Problem Flow
                  </p>
                  <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                    <div className="flex-1 rounded-lg bg-rose-500/10 border border-rose-500/20 px-4 py-3 text-center">
                      <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                        Cookie Loss &amp; Walled Gardens
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                        GDPR, ATT &amp; 6-month B2B dark funnel
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--text-muted)] self-center shrink-0 rotate-90 md:rotate-0" />
                    <div className="flex-1 rounded-lg bg-amber-500/10 border border-amber-500/20 px-4 py-3 text-center">
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                        Over-Credited Demand Capture
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                        Last-click rewards saturated Paid Search
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[var(--text-muted)] self-center shrink-0 rotate-90 md:rotate-0" />
                    <div className="flex-1 rounded-lg bg-rose-500/10 border border-rose-500/20 px-4 py-3 text-center">
                      <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                        20%–40% Wasted Spend
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                        Demand Creation starves &amp; pipeline stalls
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-4 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    The Solution
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Media Mix Modeling &amp; Attribution Optimizer</strong> puts First-Touch, Linear, and privacy-first Media Mix Modeling (MMM) side-by-side. Using Geometric Adstock, Hill diminishing-returns curves, and Marginal ROI (mROI) optimization, it shows executives exactly where channels are saturated and reallocates next quarter&apos;s budget to maximize net incremental pipeline.
                  </p>
                </div>
              </>
            )}

            {/* SLIDE 2: Required Domain Knowledge */}
            {activeSlide === 2 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    Required Domain Knowledge &amp; Key Concepts
                  </h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  Writing code is easy—avoiding business-logic hallucinations requires mastering these 6 marketing science pillars:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      term: 'Demand Capture vs. Demand Creation',
                      badge: 'Strategy',
                      desc: 'Demand Capture (Branded Search) harvests buyers already ready to talk. Demand Creation (LinkedIn, Events, Content) introduces your brand to new buyers—rarely getting the final click.',
                    },
                    {
                      term: 'Incrementality & Organic Baseline',
                      badge: 'Measurement',
                      desc: 'Separates sales that would happen organically (brand equity, seasonality, outbound) from incremental lift directly caused by paid media.',
                    },
                    {
                      term: 'Geometric Adstock (Carryover)',
                      badge: 'A_t = X_t + λ·A_(t-1)',
                      desc: 'Models lagged marketing memory. Paid Search decays quickly (λ ≈ 0.15), while LinkedIn and Field Events ripple across 4–8 weeks (λ ≈ 0.62–0.75).',
                    },
                    {
                      term: 'Hill Saturation (Diminishing Returns)',
                      badge: 'S(x) = x^α / (x^α + γ^α)',
                      desc: 'Spending 10x more never yields 10x leads. Every channel flattens out at its half-saturation point (γ), preventing naive linear models from dumping 100% into one channel.',
                    },
                    {
                      term: 'Marginal ROI (mROI) vs. Average ROI',
                      badge: 'Optimization',
                      desc: 'Average ROI measures the past. mROI measures the return on the NEXT dollar spent. Optimal allocation shifts budget from low-mROI to high-mROI channels until slopes equalize.',
                    },
                    {
                      term: 'Privacy-First Econometrics (Cookieless)',
                      badge: 'GDPR / CCPA / ATT',
                      desc: 'MMM uses aggregate weekly spend and CRM pipeline time-series—requiring zero third-party cookies, pixels, or personally identifiable information (PII).',
                    },
                  ].map((item) => (
                    <div
                      key={item.term}
                      className="rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                          {item.term}
                        </h3>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* SLIDE 3: Data Flow & Architecture */}
            {activeSlide === 3 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    High-Level Data Flow &amp; 4-Layer Architecture
                  </h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  The product follows a <strong className="text-[var(--text-primary)]">Batch Time-Series Analytics + Constrained Optimization + Executive UI</strong> pattern:
                </p>

                <div className="space-y-3">
                  {[
                    {
                      step: 'Layer 1',
                      title: 'Data Ingestion & Synthetic Ground-Truth Schema',
                      detail:
                        'Ingests weekly aggregate spend (Google Ads, LinkedIn, Display, Content/SEO, Field Events) and CRM pipeline (Salesforce/HubSpot) via weekly_channel_spend.csv + paired touchpoint_journeys.csv for MTA comparison.',
                      color: 'border-l-violet-500',
                    },
                    {
                      step: 'Layer 2',
                      title: 'Feature Engineering & MMM Calibration Engine',
                      detail:
                        'Applies Geometric Adstock (λ) and Hill Saturation (α, γ) transforms per channel, then fits non-negative regularized regression (Ridge positive=True) and reports model health diagnostics (R² = 0.91, MAPE = 6.4%).',
                      color: 'border-l-indigo-500',
                    },
                    {
                      step: 'Layer 3',
                      title: 'Constrained Marginal ROI Optimizer (mmmMath.ts)',
                      detail:
                        'Iteratively reallocates spend in $5,000 increments from the lowest-mROI unlocked channel to the highest-mROI unlocked channel while strictly conserving Total Quarterly Budget, contract locks, and ±guardrails.',
                      color: 'border-l-emerald-500',
                    },
                    {
                      step: 'Layer 4',
                      title: 'Interactive Executive UI & AI CFO Copilot',
                      detail:
                        'React + TypeScript + Tailwind CSS + Recharts surface instant (<16ms) slider feedback, saturation markers, CSV exports, and (in Tier 2+) streaming LLM-authored CFO justification briefs.',
                      color: 'border-l-amber-500',
                    },
                  ].map((layer) => (
                    <div
                      key={layer.step}
                      className={`rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] border-l-4 ${layer.color} p-4`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-semibold uppercase text-[var(--text-muted)]">
                          {layer.step}
                        </span>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                          {layer.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)] mt-1">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* SLIDE 4: Stakeholders & Personas */}
            {activeSlide === 4 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    Stakeholders, Users &amp; Daily Workflows
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      role: 'Chief Marketing Officer (CMO)',
                      goal: 'Defend the $2M+ quarterly budget to the board and prove incremental pipeline impact.',
                      usage:
                        'Uses the Attribution Comparator to expose self-attribution inflation and the Budget Simulator to present a data-backed reallocation plan.',
                    },
                    {
                      role: 'Chief Financial Officer (CFO)',
                      goal: 'Eliminate wasted ad spend and ensure every incremental dollar meets target payback ROI.',
                      usage:
                        'Audits Model Health (R², MAPE), reviews Blended ROI Before vs. After, and exports CSV scenarios for quarterly FP&A forecasting.',
                    },
                    {
                      role: 'VP of Marketing Analytics / Growth',
                      goal: 'Replace broken cookie-based attribution with privacy-safe econometric modeling.',
                      usage:
                        'Explores Hill Saturation Curves to diagnose which channels have hit diminishing returns and calibrates Adstock decay windows.',
                    },
                    {
                      role: 'Paid Media & Demand Gen Leads',
                      goal: 'Execute tactical channel shifts without breaking annual sponsorship or agency contracts.',
                      usage:
                        'Uses Lock Channel toggles (e.g., locking Field Events) and ±30% guardrails to generate realistic, executable channel budgets.',
                    },
                  ].map((p) => (
                    <div
                      key={p.role}
                      className="rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-4 space-y-2"
                    >
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">{p.role}</h3>
                      <p className="text-xs text-[var(--text-secondary)]">
                        <strong className="text-[var(--text-primary)]">Core Goal:</strong> {p.goal}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        <strong className="text-indigo-600 dark:text-indigo-400">How they use it:</strong>{' '}
                        {p.usage}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* SLIDE 5: Commercial Valuations */}
            {activeSlide === 5 && (
              <>
                <div className="flex items-center gap-2.5">
                  <DollarSign className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    Commercial Valuation: Consulting Cost vs. SaaS Market
                  </h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  What would an external consulting firm (e.g., McKinsey, BCG, Deloitte Digital, or a specialized Marketing Science agency) charge an enterprise to design, build, and deploy this exact system?
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Typical Agency Build
                    </p>
                    <p className="text-2xl font-bold tabular-nums text-[var(--text-primary)] mt-1">
                      $180K – $450K
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">4–6 month engagement</p>
                  </div>
                  <div className="rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Enterprise MMM SaaS
                    </p>
                    <p className="text-2xl font-bold tabular-nums text-indigo-600 dark:text-indigo-400 mt-1">
                      $60K – $200K/yr
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">Recast, Measured, Lifesight</p>
                  </div>
                  <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Client ROI Impact
                    </p>
                    <p className="text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
                      10% – 25% Lift
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">On $8M+ annual ad spend</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[var(--bg-surface-elevated)] border-b border-[var(--border-subtle)]">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold text-[var(--text-secondary)]">Consulting Phase</th>
                        <th className="py-2.5 px-4 font-semibold text-[var(--text-secondary)]">Timeline</th>
                        <th className="py-2.5 px-4 font-semibold text-[var(--text-secondary)] text-right">Est. Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {[
                        ['Discovery, Data Audit & ETL Pipelines (Fivetran/CRM)', '4–6 weeks', '$45,000 – $95,000'],
                        ['Econometric MMM Modeling (Adstock, Hill, Validation)', '6–8 weeks', '$60,000 – $150,000'],
                        ['Executive Web App, Optimizer UI & LLM Copilot', '6–8 weeks', '$50,000 – $135,000'],
                        ['Cloud Security, Auth (RLS) & Deployment', '2–4 weeks', '$25,000 – $70,000'],
                      ].map(([phase, time, cost]) => (
                        <tr key={phase}>
                          <td className="py-2.5 px-4 font-medium text-[var(--text-primary)]">{phase}</td>
                          <td className="py-2.5 px-4 text-[var(--text-secondary)] tabular-nums">{time}</td>
                          <td className="py-2.5 px-4 font-semibold text-[var(--text-primary)] tabular-nums text-right">{cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* SLIDE 6: College & Resume Strategy */}
            {activeSlide === 6 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    College Application &amp; Resume Differentiation Strategy
                  </h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  Most student portfolios feature generic to-do lists or basic weather apps. Building a <strong className="text-[var(--text-primary)]">Domain-First Marketing Science Optimizer</strong> signals that you understand how real enterprises allocate capital—not just how to write syntax.
                </p>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Copy-Ready Resume Bullet Points
                  </p>
                  {RESUME_BULLETS.map((bullet, idx) => {
                    const key = `resume-${idx}`
                    return (
                      <div
                        key={key}
                        className="rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-3.5 flex items-start justify-between gap-3"
                      >
                        <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                          • {bullet}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy(key, bullet)}
                          aria-label="Copy resume bullet"
                          className="p-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-indigo-600 shrink-0 transition-colors"
                        >
                          {copiedId === key ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div className="rounded-xl bg-indigo-500/5 border border-indigo-500/20 p-4 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Interview &amp; Essay Talking Point
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    Explain why <strong className="text-[var(--text-primary)]">ordinary linear regression fails</strong> in marketing (it recommends putting 100% of the budget into one channel) and how you solved it using non-linear Hill saturation and Marginal ROI equalization. Admissions officers and hiring managers love hearing how you caught and prevented a real-world business-logic failure.
                  </p>
                </div>
              </>
            )}

            {/* SLIDE 7: AI Vibe-Coding Prompts */}
            {activeSlide === 7 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    AI Vibe-Coding Prompt Runway
                  </h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  Click any prompt block below to review or copy the exact sequential instructions from <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-surface-elevated)]">prompts.md</code> used to build this application across all 3 tiers:
                </p>

                <div className="space-y-2.5">
                  {VIBE_CODING_PROMPTS.map((item) => {
                    const isOpen = expandedPromptId === item.id
                    const isCopied = copiedId === `prompt-${item.id}`
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
                      >
                        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[var(--bg-surface-elevated)]/50">
                          <button
                            type="button"
                            onClick={() => setExpandedPromptId(isOpen ? '' : item.id)}
                            className="flex items-center gap-2.5 text-left min-w-0 flex-1 focus-visible:outline-none"
                          >
                            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                              {item.id}
                            </span>
                            <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                              {item.title}
                            </span>
                            <span className="hidden sm:inline-flex text-[10px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                              {item.tier}
                            </span>
                          </button>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopy(`prompt-${item.id}`, item.prompt)}
                              aria-label={`Copy ${item.title}`}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-indigo-600 transition-colors"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span className="hidden sm:inline">Copy</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => setExpandedPromptId(isOpen ? '' : item.id)}
                              aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                              className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            >
                              {isOpen ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="p-4 bg-[#090D16] text-slate-100 overflow-x-auto border-t border-[var(--border-subtle)]">
                            <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap">
                              {item.prompt}
                            </pre>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </>
            )}

            {/* SLIDE 8: Further Enhancements */}
            {activeSlide === 8 && (
              <>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    Further Enhancements &amp; Enterprise Roadmap
                  </h2>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                  Ready to take this prototype from Tier 1 MVP to a production-grade marketing science platform? Here are the highest-leverage next steps:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: 'Bayesian MMM (Google Meridian / PyMC)',
                      desc: 'Replace point estimates with full posterior credible intervals so CFOs see best-case and worst-case pipeline lift.',
                    },
                    {
                      title: 'Streaming AI CFO Justification Brief',
                      desc: 'Wire up server-side Gemini/OpenAI streaming to auto-generate boardroom-ready PDF memos from optimizer diffs.',
                    },
                    {
                      title: 'Live Ad Platform ETL & CSV Validation',
                      desc: 'Connect Google Ads, LinkedIn Marketing API, and Salesforce CRM via Fivetran/Airbyte with Zod schema validation.',
                    },
                    {
                      title: 'Geo-Lift Incrementality Experiments',
                      desc: 'Calibrate MMM priors using real-world regional holdout tests (e.g., pausing Paid Search in 2 test states).',
                    },
                    {
                      title: 'Multi-Tenant Supabase Persistence & RLS',
                      desc: 'Save historical model runs, compare Conservative vs. Aggressive scenarios, and enforce org-level Row Level Security.',
                    },
                    {
                      title: 'Creative & Campaign-Level Saturation',
                      desc: 'Break down channel curves into sub-campaigns (e.g., Branded vs. Non-Branded Search) for finer budget control.',
                    },
                  ].map((enh) => (
                    <div
                      key={enh.title}
                      className="rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] p-4 space-y-1.5"
                    >
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">{enh.title}</h3>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {enh.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Slide Navigation Footer */}
          <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <button
              type="button"
              disabled={activeSlide === 1}
              onClick={() => setActiveSlide((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
              Previous Slide
            </button>

            <button
              type="button"
              disabled={activeSlide === SLIDES.length}
              onClick={() => setActiveSlide((s) => Math.min(SLIDES.length, s + 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next Slide
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

