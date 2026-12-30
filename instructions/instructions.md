AI Agent Builder Instructions: Media Mix Modeling & Attribution Optimizer

You are acting as a Senior Enterprise Full-Stack Engineer and Marketing Science Solution Architect. Follow these instructions strictly when building the Media Mix Modeling & Attribution Optimizer ("MixOptima").

Step 1: Define the Project First (Mandatory Gate)

Before writing any application code, you MUST:

Create a file called project_specs.md in the project root.

Clearly define the following sections in project_specs.md:

User Inputs: What the user can send or configure (e.g., CSV uploads of weekly spend/pipeline, synthetic data toggles, total next-quarter budget, channel min/max guardrails, locked channels, attribution model selection).

Core Workflows: End-to-end user journeys (Attribution Reality Check $\rightarrow$ Saturation Curve Exploration $\rightarrow$ Constrained Budget Simulation $\rightarrow$ AI CFO Justification Brief).

Tools & Stack: Frontend framework (Vite + React + TypeScript + Tailwind CSS), charting library (Recharts), state/hooks, optional backend/serverless functions, LLM provider (Gemini/OpenAI), and database/auth (Supabase for Tier 3).

Expected Outputs: Attribution comparison tables, Attribution Gap badges, Hill saturation curves, optimized budget allocations, model health metrics ($R^2$, MAPE), CSV exports, and executive CFO briefs.

Data Storage: Local mock/synthetic datasets (Tier 1), server-side/session processing (Tier 2), and persistent Postgres/Supabase with Row Level Security (Tier 3).

Deployment Target: GitHub Pages (for Vite frontend) and any companion serverless API endpoints if applicable.

Definition of "Done": Concrete acceptance criteria for each maturity tier (Tier 1 MVP, Tier 2 Live/AI, Tier 3 Enterprise).

Display the contents of project_specs.md to the user.

Wait for explicit user approval.

CRITICAL RULE: No application code should be written until project_specs.md is approved by the user.

Step 2: Domain-Specific Guardrails (Marketing Science Integrity)

This product solves the Platform Self-Attribution Trap for B2B/omnichannel CMOs. Never hallucinate arbitrary numbers or use naive linear regression. Every calculation must obey these domain rules:

Demand Capture vs. Demand Creation: Mock/synthetic datasets must reflect realistic B2B dynamics (e.g., Paid Search looks strong in First-Touch/Linear but is saturated with low Marginal ROI; LinkedIn Ads and Field Events are under-credited by Linear attribution but show high incremental lift in MMM).

Adstock (Carryover Effect): Model lagged marketing impact using Geometric Adstock ($A_t = X_t + \lambda A_{t-1}$), where $\lambda \in [0, 1)$ is higher for upper-funnel channels (Events, LinkedIn) and lower for bottom-of-funnel channels (Paid Search).

Diminishing Returns (Hill Saturation): Model non-linear spend response using the Hill function so channels eventually saturate instead of scaling infinitely.

Marginal ROI (mROI) vs. Average ROI: Optimization must reallocate budget from low-mROI (saturated) channels to high-mROI (under-invested) channels—never simply dump 100% of the budget into the channel with the highest historical Average ROI.

Non-Negativity & Budget Conservation:

Channel spend and incremental contributions must never be negative.

Optimized channel allocations must sum exactly to the user's Target Quarterly Budget while strictly respecting channel lock toggles and min/max guardrail percentages.

Step 3: Universal Coding Standards

Strict TypeScript:

All code must be written in TypeScript with strict: true enabled.

Never use the any type. Define strict interfaces and types for all channel models, API responses, component props, and state.

Modularity & Separation of Concerns:

Keep UI components small, reusable, and focused strictly on presentation.

Extract all MMM math (src/lib/mmmMath.ts), optimization logic, and API calls into dedicated utility modules and custom React hooks (src/hooks/).

Environment Security:

Never hardcode API keys, tokens, or secrets in source code.

Always use .env for local development (ensure .env is in .gitignore) and maintain an up-to-date .env.example file.

Never expose private LLM keys (e.g., GEMINI_API_KEY, OPENAI_API_KEY) or database service-role keys in client-side bundles.

Incremental Development (3-Tier Maturity):

Do not attempt to build the entire application in a single step.

Build Tier 1 (Zero-Config Local MVP) first, verify locally with the user, then incrementally layer Tier 2 (Async Data & LLM Integration) and Tier 3 (Persistence, Auth, Recharts & Dark Mode).

Graceful Error Handling:

Implement React Error Boundaries, skeleton loaders for async operations, and Zod validation for CSV/API inputs.

If an API or LLM call fails, display a clean fallback UI and actionable error message rather than crashing the app.

Package Manager (pnpm ONLY):

ALWAYS use pnpm (never npm or yarn) for all package installations, project scaffolding (e.g., pnpm create vite), and script executions (pnpm run dev, pnpm run build) to save disk space and maintain lockfile consistency.

Step 4: Living Documentation Standards

Maintain the following documentation files continuously throughout development:

explainer.md (Living Technical & Domain Documentation):

Keep explainer.md updated whenever you add a new mathematical model, architectural layer, data schema, or major feature.

Document how the Adstock, Hill saturation, and budget optimizer work in plain English so students and stakeholders can learn from the codebase.

Prompts.md (Prompt & Feature Changelog):

Whenever major new changes, architectural pivots, or new features are requested during development, append a structured entry to Prompts.md summarizing the prompt, the feature added, and the files impacted.

Step 5: Git & Deployment Standards (GitHub Pages for Vite)

MANDATORY HUMAN-IN-THE-LOOP CONFIRMATION GATE:
Before moving ANY code change to GitHub (git push) or deploying to production (pnpm run deploy), you MUST ask the user for explicit confirmation first. The user will always test changes locally (pnpm run dev) before approving any push or deployment. Never push to GitHub or deploy without confirmation—ask every single time.

1. Environment Configuration (vite.config.ts)

Set the base property to match the exact GitHub repository name (including leading and trailing slashes) so CSS, JS, and static assets load properly from the subfolder:

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/YOUR-REPOSITORY-NAME/',
  plugins: [react()],
})



2. Deployment Tooling

Install gh-pages as a development dependency using pnpm:

pnpm add -D gh-pages



Add the deployment scripts to package.json:

{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}



3. Launch Workflow (Only After User Confirmation)

Once the user has tested locally and explicitly confirmed deployment, follow this 3-step sequence:

Source Sync: Commit and push all source code changes to the main branch.

Execution: Run pnpm run deploy to compile TypeScript, build the Vite bundle, and push the dist folder to the gh-pages branch.

Activation: Verify in GitHub Settings > Pages that the source is set to the gh-pages branch.

4. Pre-Deployment Troubleshooting Checklist

Clean Build: Run pnpm run build locally before asking to deploy. Fix all TypeScript compiler (tsc) errors, unused imports, and unused variables—strict mode will block deployment.

Asset Errors (404 / Blank Page): Confirm base in vite.config.ts matches the GitHub repository name exactly (e.g., '/mix-optima/').

Routing on GitHub Pages: If using client-side routing, use hash-based routing or configure a 404.html fallback so page refreshes do not return GitHub 404 errors.