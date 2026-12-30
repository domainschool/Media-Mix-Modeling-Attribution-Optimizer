export interface PromptEntry {
  id: string
  tier: 'Tier 1: MVP' | 'Tier 2: Live & AI' | 'Tier 3: Enterprise'
  title: string
  prompt: string
}

export const VIBE_CODING_PROMPTS: PromptEntry[] = [
  {
    id: '1.1',
    tier: 'Tier 1: MVP',
    title: 'Prompt 1.1: Zero-Config Scaffold & Local Synthetic Dataset',
    prompt: `Create a modern, enterprise-grade SaaS web application called "Media Mix Modeling & Attribution Optimizer" using Vite, React, TypeScript, and Tailwind CSS. Do not configure any external APIs or databases yet.

1. App Shell & Navigation:
   - Build a clean left sidebar with 3 views: "Attribution Comparator", "Saturation Curves", and "Budget Simulator".
   - Add a top header bar showing the active workspace ("Q4 Enterprise B2B Demo"), a total quarterly budget pill ($2,000,000), and a "Reset to Defaults" button.

2. Local Mock Data (\`src/data/mockMarketingData.ts\`):
   - Create a realistic, hardcoded TypeScript dataset for 5 B2B marketing channels: Paid Search, LinkedIn Ads, Programmatic Display, Content & SEO, and Field Events.
   - Include for each channel:
     - \`currentSpend\` (summing to $2,000,000)
     - \`firstTouchRevenue\`, \`linearRevenue\`, and \`mmmIncrementalRevenue\`
     - \`adstockDecay\` (lambda between 0.1 and 0.75)
     - \`hillAlpha\` (steepness) and \`hillGamma\` (half-saturation spend point)
     - \`maxPotentialPipeline\`
   - Make sure the mock data tells a realistic B2B story: Paid Search looks great on First-Touch/Linear but is heavily saturated (low marginal ROI), while LinkedIn Ads and Field Events are undervalued by Linear attribution but show high incremental lift in MMM.
   - Also include a 12-week summary array of \`baselinePipeline\` vs \`incrementalPipeline\`.

Render the shell with placeholder cards for the 3 tabs so I can immediately click through the navigation.`,
  },
  {
    id: '1.2',
    tier: 'Tier 1: MVP',
    title: 'Prompt 1.2: Attribution Reality Check View (Immediate State Logic)',
    prompt: `Now build the "Attribution Comparator" view using our local mock data from \`src/data/mockMarketingData.ts\`.

1. Top KPI Summary Row:
   - Display 4 metric cards: Total Quarterly Spend, Actual CRM Pipeline, Platform Self-Reported Pipeline (intentionally inflated by ~2.1x to illustrate the self-attribution trap), and Estimated Wasted Spend.

2. Interactive Model Switcher & Comparison Table:
   - Add toggle pills to highlight or sort by: "First-Touch", "Linear", and "Media Mix Model (MMM)".
   - Build a structured comparison table showing all 5 channels with columns: Channel, Current Spend, First-Touch ROI, Linear ROI, MMM Incremental ROI, Marginal ROI (mROI), and an "Attribution Gap" badge (e.g., "Over-credited +42%" in red for Paid Search, "Under-credited -35%" in green for LinkedIn Ads).
   - Use pure Tailwind horizontal progress bars inside the table rows to visually compare attributed revenue across models without installing any charting libraries yet.

3. Interactive Callout Banner:
   - When a user clicks any channel row, display an inline detail drawer showing that channel's Adstock carryover window (in weeks) and whether it acts primarily as "Demand Capture" or "Demand Creation".`,
  },
  {
    id: '1.3',
    tier: 'Tier 1: MVP',
    title: 'Prompt 1.3: Client-Side Budget Simulator & Guardrails',
    prompt: `Now build the "Budget Simulator" view with instant client-side state calculations.

1. Pure TypeScript Math Utility (\`src/lib/mmmMath.ts\`):
   - Implement a Hill saturation function: \`pipeline = maxPotential * (spend^alpha / (spend^alpha + gamma^alpha))\`.
   - Implement a function to calculate Marginal ROI (mROI) at any given spend level using the derivative (or small delta +$1,000) of the Hill curve.
   - Implement a simple client-side greedy/iterative reallocation function (\`optimizeBudget\`) that shifts budget in $10,000 increments from the lowest-mROI channel to the highest-mROI channel while respecting min/max guardrail percentages.

2. Simulator UI:
   - Top control bar: Total Next-Quarter Budget input ($500k to $5M), a global Guardrail slider (e.g., "Max ±30% shift per channel"), and a primary "Auto-Optimize Mix" button.
   - Channel Sliders: One interactive range slider per channel showing Current Spend vs. Proposed Spend, Projected Pipeline, and live mROI badge.
   - Live Impact Panel: Updates instantaneously as sliders move, showing Projected Pipeline Lift ($ and %), Blended ROI change, and a side-by-side "Before vs. After" allocation summary.
   - Add a "Lock Channel" toggle on each slider so a CMO can freeze fixed contracts (like Field Events) during optimization.`,
  },
  {
    id: '2.1',
    tier: 'Tier 2: Live & AI',
    title: 'Prompt 2.1: Server-Side API Routes & Async CSV/Data Stream Ingestion',
    prompt: `Upgrade the app from purely local mock data to a live server-side architecture with API endpoints (\`/api/*\`).

1. Data Ingestion Endpoint (\`POST /api/ingest\`):
   - Create an endpoint that accepts either a CSV file upload (\`weekly_channel_spend.csv\`) or a "Load Live Synthetic Stream" request that simulates an asynchronous third-party ad-platform sync (Google Ads + LinkedIn + Salesforce CRM) with realistic network latency.
   - Validate incoming rows using Zod (checking for non-negative spend, valid dates, and required channel columns) and return structured validation errors if malformed.

2. Server-Side MMM Fitting Endpoint (\`POST /api/mmm/analyze\`):
   - Move the Adstock transformation, Hill saturation modeling, and attribution comparison logic into a server-side module (\`src/lib/server/mmmEngine.ts\`).
   - Return model health diagnostics alongside the channel metrics: \`rSquared\`, \`mape\` (Mean Absolute Percentage Error), and \`baselineSharePercent\`.

3. Frontend Async UX & Loading Skeletons:
   - Add a "Data Source" modal in the header allowing users to upload their own CSV or trigger the async "Sync Ad Platforms" stream.
   - Implement clean animated Tailwind loading skeletons (\`<TableSkeleton />\`, \`<KpiCardSkeleton />\`) that display whenever data is syncing or recalculating, plus toast notifications for success/error states.`,
  },
  {
    id: '2.2',
    tier: 'Tier 2: Live & AI',
    title: 'Prompt 2.2: Asynchronous Server-Side Constrained Optimizer',
    prompt: `Refactor the "Auto-Optimize Mix" feature in the Budget Simulator to run asynchronously on the server.

1. Optimization Endpoint (\`POST /api/mmm/optimize\`):
   - Accept \`{ totalBudget, guardrailPercent, lockedChannels, currentChannelParams }\`.
   - Run a high-precision constrained optimization routine on the server that maximizes total incremental pipeline subject to the exact budget constraint and per-channel min/max bounds.
   - Return the optimized allocation, step-by-step reallocation rationale (e.g., "Shifted $180k from Paid Search to LinkedIn Ads"), and projected incremental lift.

2. Optimistic & Loading States:
   - While \`/api/mmm/optimize\` is running, disable the sliders, display a subtle loading skeleton over the Live Impact Panel, and show a "Solving constrained optimization..." status indicator.
   - Add a "Compare Scenarios" tray that lets the user keep up to 3 optimization runs in state (e.g., Conservative ±15%, Balanced ±30%, Aggressive ±50%) and toggle between them.`,
  },
  {
    id: '2.3',
    tier: 'Tier 2: Live & AI',
    title: 'Prompt 2.3: Deep LLM Integration — AI CFO Justification Brief',
    prompt: `Integrate a live LLM (using the official \`@google/genai\` SDK for Gemini, with an optional fallback toggle for OpenAI) to generate an executive-ready "CFO Budget Reallocation Brief".

1. Secure Environment Variables:
   - Create a \`.env.example\` file defining \`GEMINI_API_KEY=\` (and optional \`OPENAI_API_KEY=\`).
   - Enforce strict server-side usage: NEVER prefix these keys with \`VITE_\` or \`NEXT_PUBLIC_\` and NEVER import the LLM SDK into client components.

2. Streaming Executive Brief Endpoint (\`POST /api/ai/cfo-brief\`):
   - Accept the structured JSON diff from the optimizer: current spend, optimized spend, projected pipeline lift, attribution gap highlights, and model health (R², MAPE).
   - Write a domain-expert system prompt instructing the LLM to act as a VP of Marketing Analytics writing a concise, data-backed memo to a skeptical CFO. It must explain:
     a) Why platform-reported Last-Touch ROI is misleading,
     b) Why shifting budget out of high-Average-ROI / low-Marginal-ROI channels increases net pipeline,
     c) Concrete risk guardrails and expected payback window.
   - Stream the response back to the client.

3. UI Integration:
   - Add a "Generate CFO Brief" button inside the Budget Simulator's Live Impact Panel.
   - Render the output in a slide-over drawer with a pulsing skeleton loader before the first token arrives, clean Markdown formatting, and a "Copy Executive Memo" button.`,
  },
  {
    id: '3.1',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.1: Persistent Database Layer with Supabase & Postgres',
    prompt: `Add a persistent multi-tenant database layer using Supabase (Postgres) so users can save datasets, model runs, and budget scenarios across sessions.

1. Database Schema (\`supabase/migrations/001_initial_schema.sql\`):
   - Create normalized relational tables:
     - \`organizations\` (\`id\`, \`name\`, \`created_at\`)
     - \`marketing_datasets\` (\`id\`, \`org_id\`, \`name\`, \`source_type\`, \`r_squared\`, \`mape\`, \`created_at\`)
     - \`channel_metrics\` (\`id\`, \`dataset_id\`, \`channel_name\`, \`spend\`, \`first_touch_rev\`, \`linear_rev\`, \`mmm_rev\`, \`adstock_lambda\`, \`hill_alpha\`, \`hill_gamma\`)
     - \`budget_scenarios\` (\`id\`, \`dataset_id\`, \`user_id\`, \`name\`, \`total_budget\`, \`guardrail_pct\`, \`allocations_json\`, \`projected_pipeline\`, \`cfo_brief_markdown\`, \`created_at\`)
   - Enable Row Level Security (RLS) on EVERY table so users can only read and write rows belonging to their own \`org_id\`.

2. Supabase Server & Client Helpers:
   - Add \`VITE_SUPABASE_URL\` and \`VITE_SUPABASE_ANON_KEY\` to \`.env.example\`, keeping \`SUPABASE_SERVICE_ROLE_KEY\` strictly server-side.
   - Wire up "Save Scenario" and "Load Saved Scenarios" endpoints so users can persist their simulator runs and AI CFO briefs to Postgres.`,
  },
  {
    id: '3.2',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.2: Authentication & Secure Middleware Route Guards',
    prompt: `Implement enterprise authentication and route protection using Supabase Auth.

1. Auth Pages:
   - Build clean \`/login\` and \`/signup\` pages supporting Email/Password and Magic Link login, with proper form validation and loading states.

2. Route Guards:
   - Protect all dashboard, simulator, and API routes by verifying the active Supabase session.
   - Redirect unauthenticated page requests to \`/login\` and return \`401 Unauthorized\` JSON for unauthenticated API calls.

3. Workspace Header Update:
   - Replace the static demo badge in the top bar with a live User Profile dropdown showing the authenticated user's email, organization name, and a working "Sign Out" button.`,
  },
  {
    id: '3.3',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.3: Enterprise Data Visualizations with Recharts',
    prompt: `Install \`recharts\` and upgrade all visual placeholders across the app into responsive, interactive enterprise charts.

1. Attribution Comparator — Grouped Bar Chart:
   - Build a responsive \`<AttributionComparisonChart />\` comparing First-Touch, Linear, and MMM Incremental Revenue side-by-side for each channel, with custom formatted currency tooltips (\`$1.2M\`).

2. Saturation Curves Tab — Interactive Hill Response Curves:
   - Build a multi-line \`<SaturationCurveChart />\` plotting Spend (X-axis) vs. Predicted Pipeline (Y-axis) for all 5 channels.
   - Render a prominent reference dot on each curve marking the channel's Current Spend and a second hollow dot marking the Optimized Spend so the CMO can visually see channels moving off the flat, saturated region onto steeper high-mROI curves.

3. Baseline vs. Incremental Stacked Area Chart:
   - Add a 12-week \`<PipelineDecompositionChart />\` showing Organic Baseline Pipeline stacked underneath Paid Incremental Pipeline by channel.
   - Ensure every chart is wrapped in \`<ResponsiveContainer width="100%" height={350}>\` and handles empty or loading states gracefully.`,
  },
  {
    id: '3.4',
    tier: 'Tier 3: Enterprise',
    title: 'Prompt 3.4: Unified Dark Mode, Exportable Reports & Final Production Polish',
    prompt: `Apply final enterprise UX polish, unified Dark Mode support, and export capabilities.

1. Unified Dark Mode Toggle:
   - Configure Tailwind CSS class-based dark mode with semantic CSS variables (\`--bg-surface\`, \`--text-primary\`, \`--border-subtle\`, \`--chart-grid\`).
   - Add a Sun/Moon theme toggle in the top header.
   - Ensure ALL Recharts components (axes, gridlines, legends, and custom tooltip containers) dynamically adapt their colors to Dark Mode with high contrast and zero unreadable text.

2. Export & Sharing:
   - Add an "Export Scenario (CSV)" button in the Budget Simulator that downloads the Before/After spend and projected pipeline table.
   - Add a "Print / Save as PDF" stylesheet view for the AI CFO Brief drawer.

3. Production Self-Audit:
   - Review the entire codebase for TypeScript strict-mode errors, verify that no secret keys leak into client bundles, confirm RLS policies cover all Postgres tables, and add a clean global Error Boundary.`,
  },
]

export const RESUME_BULLETS = [
  'Engineered a privacy-first Media Mix Modeling (MMM) & Attribution Optimizer in React, TypeScript, and Recharts, modeling Geometric Adstock carryover and Hill diminishing-returns curves across 5 B2B channels ($2M quarterly spend).',
  'Designed a constrained iterative Marginal ROI (mROI) budget reallocation engine enforcing exact budget conservation, contract lock toggles, and ±10%–50% channel guardrails to unlock +10–15% projected incremental pipeline.',
  'Built an executive Attribution Reality Check comparing First-Touch, Linear, and MMM models side-by-side to expose a 2.1x Platform Self-Attribution Trap and quantify wasted spend in saturated Demand Capture channels.',
]

