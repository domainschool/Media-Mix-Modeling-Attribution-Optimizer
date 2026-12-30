Design System & UI Architecture: MixOptima (Media Mix Modeling & Attribution Optimizer)

1. Visual Philosophy & Aesthetic Direction

Aesthetic: Executive FinTech meets Modern Analytics (inspired by Stripe, Linear, Ramp, and Pigment).
Core Principle: A CMO and CFO use this tool to defend multi-million-dollar capital allocation decisions. The UI must feel authoritative, calm, and mathematically precise—never cartoonish or cluttered.

High Signal-to-Noise: Use neutral surfaces and subtle 1px borders so that semantic colors (e.g., Over-credited / Saturated vs. High-mROI Opportunity) immediately draw the executive eye.

Tabular Precision: Every currency figure, ROI multiple, percentage, and model metric ($R^2$, MAPE) MUST use font-variant-numeric: tabular-nums (tabular-nums in Tailwind) so columns align cleanly and numbers do not jitter when dragging budget sliders.

Dual-Theme Native: Designed from day one for both crisp Light Mode (boardroom/PDF friendly) and sleek Dark Mode (analyst/command-center friendly).

2. Color System & Semantic Tokens

Configure these CSS variables in src/index.css and map them in tailwind.config.ts so every component and Recharts chart adapts seamlessly between Light and Dark modes.

Surface & Typography Tokens

Token

Light Mode

Dark Mode

Usage

--bg-canvas

#F8FAFC (Slate 50)

#090D16 (Deep Obsidian)

Main application background

--bg-surface

#FFFFFF

#111827 (Slate 900)

Cards, tables, drawers, modals

--bg-surface-elevated

#F1F5F9 (Slate 100)

#1E293B (Slate 800)

Hover states, table headers, input fills

--border-subtle

#E2E8F0 (Slate 200)

#1F2937 (Slate 800)

Card outlines, dividers, chart gridlines

--text-primary

#0F172A (Slate 900)

#F8FAFC (Slate 50)

Headings, primary KPIs, active labels

--text-secondary

#475569 (Slate 600)

#94A3B8 (Slate 400)

Subtitles, axis labels, helper text

--text-muted

#94A3B8 (Slate 400)

#64748B (Slate 500)

Placeholders, disabled controls

Brand & Marketing Science Data Palette

Use colors strictly for meaning, never for decoration:

Primary Brand / Action: #4F46E5 (Indigo 600) / Hover #4338CA — Primary CTA buttons ("Auto-Optimize Mix", "Generate CFO Brief"), active nav indicators, focus rings.

MMM (Source of Truth / Positive Lift): #10B981 (Emerald 500) — MMM Incremental ROI, positive pipeline lift, under-credited growth channels.

Attribution Warning / Saturated / Over-credited: #F43F5E (Rose 500) — Platform self-attribution inflation, low-mROI saturated channels, negative shifts.

First-Touch Model: #8B5CF6 (Violet 500) — First-Touch bars/series.

Linear Model: #F59E0B (Amber 500) — Linear Attribution bars/series.

Organic Baseline: #64748B (Slate 500) — Baseline pipeline area in decomposition charts.

3. Typography System

Primary UI Font: Inter (or Plus Jakarta Sans for headings) — clean, legible at small dashboard sizes.

Monospace / Data Font: JetBrains Mono (optional for model diagnostics like R² = 0.91, MAPE = 6.4%, or CSV schema previews).

Type Scale

Page Title: text-2xl font-semibold tracking-tight text-[var(--text-primary)]

Section / Card Title: text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]

Hero KPI Value: text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]

Table Header: text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]

Table Cell / Numeric: text-sm font-medium tabular-nums text-[var(--text-primary)]

Micro Badge / Pill: text-xs font-semibold px-2.5 py-0.5 rounded-full

4. Layout & Spatial Architecture

App Shell:

Left Sidebar: Fixed w-64 (256px) on desktop, collapsible drawer on mobile. Contains product logo ("MixOptima"), 3 primary navigation items with crisp lucide-react icons, and a bottom "Model Health" mini-card (R², MAPE, active dataset badge).

Sticky Top Header: h-16 (64px) with backdrop blur (backdrop-blur-md bg-[var(--bg-surface)]/80 border-b). Displays Workspace Name, Active Quarterly Budget Pill ($2,000,000), "Data Source" button, "Reset Defaults" button, and Dark/Light theme toggle.

Main Content Canvas: max-w-7xl mx-auto p-6 lg:p-8 space-y-6.

Grid Rhythm: 8px base spacing unit. Standard card padding is p-5 or p-6, card border-radius is rounded-xl, and grid gaps are gap-5 or gap-6.

5. Signature Component Specifications

A. Executive KPI Summary Row (4-Column Grid)

Structure: 4 equal cards (grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5).

Visual Highlight: The "Platform Self-Reported Pipeline" card should feature a subtle amber/rose left accent border (border-l-4 border-rose-500) and a tooltip badge explaining the Self-Attribution Trap (e.g., 2.1x inflated vs. CRM).

Anatomy: Label (top-left) + Info Icon (top-right) $\rightarrow$ Large tabular-nums metric $\rightarrow$ Bottom delta pill (e.g., +14.2% vs. Current Mix in emerald tint bg-emerald-500/10 text-emerald-600 dark:text-emerald-400).

B. Attribution Comparison Table & Inline Drawer

Model Switcher: Segmented pill control (First-Touch | Linear | MMM (Recommended)) right above the table.

Attribution Gap Badge:

Over-credited (e.g., Paid Search): bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 ("Over-credited +42%")

Under-credited (e.g., LinkedIn Ads): bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 ("Under-credited -35%")

Inline Micro-Bars (Tier 1): Stacked or paired 6px-tall rounded bars inside table cells to compare attributed revenue before Recharts is added.

Expandable Row Drawer: Clicking any channel smoothly expands a subtle inset panel (bg-[var(--bg-surface-elevated)]) showing:

Role Badge: Demand Capture vs. Demand Creation

Adstock Carryover Visual: A 6-week decay bar visualization showing how long the channel's memory lasts.

C. Saturation Curve Visualizer (Recharts)

Chart Styling:

Gridlines: Horizontal dashed lines only (strokeDasharray="3 3" stroke="var(--border-subtle)"). Remove vertical gridlines for cleanliness.

Axes: Minimal, no axis line (axisLine={false} tickLine={false}), formatted currency ticks ($250k, $1.0M).

Key Storytelling Markers:

Render a solid filled dot (r={6}) on each curve for Current Spend.

Render a ringed/hollow dot (r={7} strokeWidth={3}) for Optimized Spend so the CMO visually sees spend moving off the flat plateau onto steeper curves.

Custom Tooltip: Floating glassmorphic card (bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-lg rounded-lg p-3) showing exact Spend, Predicted Pipeline, and Marginal ROI (mROI) at that point.

D. Next-Quarter Budget Simulator (Split-Pane Layout)

Layout: 12-column grid — Left 7 columns for interactive channel sliders & guardrails; Right 5 columns for a sticky Live Impact Panel.

Channel Slider Card:

Header: Channel name, Demand Role tag, Lock/Unlock toggle button (Lock / Unlock icon), and live mROI pill (turns green when > 1.5x, amber when 1.0x–1.5x, rose when < 1.0x).

Slider: Custom-styled range input showing a subtle shaded guardrail range (e.g., ±30%) and live delta (+$180,000 or -$140,000) in tabular-nums.

Sticky Live Impact Panel:

Prominent "Auto-Optimize Mix" primary indigo button with sparkle/sliders icon.

Hero comparison block: Current Projected Pipeline vs. Optimized Pipeline with big emerald lift callout (+$420,000 Incremental Pipeline).

Secondary CTA: "Generate CFO Brief" (outline button with subtle gradient hover).

E. AI CFO Justification Brief (Slide-Over Drawer)

Container: Right-anchored slide-over (max-w-xl w-full h-full shadow-2xl border-l) with dimmed backdrop.

Typography: Clean prose dark:prose-invert prose-sm Markdown rendering with executive memo styling (To: CFO, From: VP Marketing Analytics, Date, Executive Summary, Reallocation Table, Risk Guardrails).

Actions: Sticky footer with "Copy Memo" (with checkmark feedback) and "Export PDF / Print" buttons.

6. Motion, Loading & Feedback States

Instant Feedback (Tier 1): Slider drags must update KPIs and deltas in <16ms with zero layout shift.

Async Skeletons (Tier 2+): Never show blank screens or generic spinning wheels. Use structured animate-pulse Tailwind skeletons (<KpiCardSkeleton />, <TableSkeleton />, <ChartSkeleton />) that match the exact dimensions of the loaded content.

Streaming AI State: Show a 3-line pulsing shimmer before the first LLM token arrives, followed by smooth token-by-token rendering.

Error States: Inline dismissible alert banners with clear recovery actions (e.g., "CSV missing required paid_search_spend column — Download sample template").

7. Iconography & Accessibility Standards

Icon Library: Use lucide-react exclusively (strokeWidth={1.75}, consistent w-4 h-4 or w-5 h-5 sizing).

Contrast: All text and chart labels must meet WCAG AA contrast ($\ge 4.5:1$ for body text, $\ge 3:1$ for large KPIs and chart elements) in both Light and Dark modes.

Keyboard Navigation: All tabs, sliders, lock buttons, and modals must have visible focus rings (focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2).