# Project Specifications: Media Mix Modeling & Attribution Optimizer

## 1. Overview
**Media Mix Modeling & Attribution Optimizer** is an enterprise-grade Marketing Science SaaS application designed for B2B and omnichannel CMOs and CFOs. It solves the **Platform Self-Attribution Trap** by comparing rule-based Multi-Touch Attribution (First-Touch, Linear) side-by-side against privacy-first Media Mix Modeling (MMM) with Geometric Adstock, Hill diminishing-returns saturation curves, and constrained Marginal ROI (mROI) budget optimization.

---

## 2. User Inputs
- **Tier 1 (MVP)**:
  - Active attribution model selection (`First-Touch`, `Linear`, `Media Mix Model (MMM)`).
  - Total Next-Quarter Budget (`$500,000` to `$5,000,000`).
  - Global channel guardrail percentage (e.g., `±10%` to `±50%` shift per channel).
  - Per-channel interactive spend sliders and **Lock Channel** toggles (to freeze fixed contracts such as Field Events).
  - Theme preference (Light Mode / Dark Mode).
- **Tier 2 (Live & AI)**:
  - CSV upload (`weekly_channel_spend.csv`) validated via `zod` or asynchronous synthetic ad-platform stream sync.
  - Scenario comparison presets (Conservative, Balanced, Aggressive) and AI CFO Justification Brief generation.
- **Tier 3 (Enterprise)**:
  - Authenticated user sessions, organization workspaces, and saved budget scenarios.

---

## 3. Core Workflows
1. **Attribution Reality Check**: Compare platform self-reported pipeline against actual CRM pipeline and side-by-side channel ROI across First-Touch, Linear, and MMM. Inspect Attribution Gap badges and expand any channel row to view its Demand Capture vs. Demand Creation role and 6-week Adstock carryover curve.
2. **Saturation Curve Exploration**: Explore interactive Hill saturation curves (Spend vs. Predicted Pipeline) for all 5 channels, comparing Current Spend (solid marker) against Optimized Spend (hollow ringed marker) and inspecting exact Marginal ROI (mROI).
3. **Constrained Budget Simulation**: Adjust total quarterly budget, channel guardrails, and channel locks; drag sliders for instant `<16ms` live impact recalculation or click **Auto-Optimize Mix** to reallocate spend from low-mROI saturated channels to high-mROI growth channels. Export the Before/After allocation as CSV.
4. **AI CFO Justification Brief (Tier 2+)**: Generate an executive-ready memo explaining why shifting budget away from high-Average-ROI / low-Marginal-ROI channels increases net incremental pipeline.

---

## 4. Tools & Stack
- **Frontend**: Vite + React 18 + TypeScript (`strict: true`, no `any`) + Tailwind CSS
- **Charting**: Recharts (`ResponsiveContainer`, custom dual-theme tooltips)
- **Icons**: `lucide-react` (`strokeWidth={1.75}`)
- **Validation**: `zod`
- **Package Manager**: `pnpm` exclusively
- **Tier 2/3 Extensions**: Serverless API endpoints, `@google/genai` (server-side only), Supabase Postgres with Row Level Security (RLS)

---

## 5. Expected Outputs
- Executive KPI Summary Row (Total Quarterly Spend, Actual CRM Pipeline, Platform Self-Reported Pipeline with Self-Attribution Trap callout, Estimated Wasted Spend).
- Attribution Comparison Table with Attribution Gap badges, inline micro-bars, and expandable Adstock carryover drawer.
- Interactive Recharts Grouped Bar Chart, 12-Week Baseline vs. Incremental Pipeline Decomposition Chart, and Hill Saturation Curves.
- Constrained Budget Simulator with Before vs. After allocation, projected incremental pipeline lift, blended ROI change, and CSV export.
- Model Health diagnostics (`R²`, `MAPE`, active dataset badge).

---

## 6. Data Storage
- **Tier 1**: Local synthetic TypeScript dataset (`src/data/mockMarketingData.ts`) with 5 B2B channels and 12-week decomposition series.
- **Tier 2**: Client/session-level CSV ingestion and async synthetic data streams.
- **Tier 3**: Persistent Supabase Postgres with Row Level Security (RLS) scoped by `org_id`.

---

## 7. Deployment Target
- **GitHub Pages** for the Vite frontend (`gh-pages -d dist`), deployed only after local testing and explicit user confirmation.

---

## 8. Definition of "Done"
- **Tier 1 (MVP)**:
  - All 3 views (Attribution Comparator, Saturation Curves, Budget Simulator) are fully interactive with zero external API keys required.
  - Strict adherence to `design.md` (Light & Dark mode CSS tokens, Inter + JetBrains Mono, `tabular-nums`, subtle 1px borders, exact component specifications).
  - Marketing science math obeys non-negativity, budget conservation, channel locks, guardrails, Geometric Adstock, Hill saturation, and mROI-driven optimization.
  - `pnpm run build` passes with zero TypeScript or bundler errors.
- **Tier 2 (Live & AI)**:
  - Validated CSV upload, async skeleton loaders, scenario comparison tray, and streaming AI CFO Brief drawer.
- **Tier 3 (Enterprise)**:
  - Supabase persistence with RLS, authentication, and verified production deployment.

