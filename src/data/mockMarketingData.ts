import type { ChannelConfig, ModelHealth, WeeklyPipelinePoint } from '../types/mmm'

export const WORKSPACE_NAME = 'Q4 Enterprise B2B Demo'

export const INITIAL_CHANNELS: ChannelConfig[] = [
  {
    id: 'paid_search',
    name: 'Paid Search',
    shortName: 'Search',
    color: '#F43F5E',
    demandRole: 'Demand Capture',
    description:
      'High-intent branded and non-branded search. Strong historical Average ROI, but heavily saturated at current spend with low Marginal ROI.',
    currentSpend: 680_000,
    firstTouchRevenue: 2_950_000,
    linearRevenue: 2_650_000,
    platformSelfReportedRevenue: 4_120_000,
    adstockDecay: 0.15,
    hillAlpha: 2.1,
    hillGamma: 320_000,
    maxPotentialPipeline: 2_250_000,
  },
  {
    id: 'linkedin_ads',
    name: 'LinkedIn Ads',
    shortName: 'LinkedIn',
    color: '#10B981',
    demandRole: 'Demand Creation',
    description:
      'Executive thought leadership and ABM campaigns. Consistently under-credited by click-based Linear models, yet delivers the highest Marginal ROI.',
    currentSpend: 420_000,
    firstTouchRevenue: 920_000,
    linearRevenue: 830_000,
    platformSelfReportedRevenue: 2_680_000,
    adstockDecay: 0.62,
    hillAlpha: 1.65,
    hillGamma: 520_000,
    maxPotentialPipeline: 3_100_000,
  },
  {
    id: 'programmatic_display',
    name: 'Programmatic Display',
    shortName: 'Display',
    color: '#F59E0B',
    demandRole: 'Demand Creation',
    description:
      'Retargeting and account-based display impressions. View-through self-reporting inflates platform credit while incremental lift is approaching saturation.',
    currentSpend: 360_000,
    firstTouchRevenue: 860_000,
    linearRevenue: 810_000,
    platformSelfReportedRevenue: 1_940_000,
    adstockDecay: 0.38,
    hillAlpha: 1.9,
    hillGamma: 240_000,
    maxPotentialPipeline: 980_000,
  },
  {
    id: 'content_seo',
    name: 'Content & SEO',
    shortName: 'Content/SEO',
    color: '#4F46E5',
    demandRole: 'Demand Creation',
    description:
      'Technical guides, benchmarks, and organic search syndication. Long 6-week Adstock carryover builds compounding pipeline that last-click models miss.',
    currentSpend: 280_000,
    firstTouchRevenue: 610_000,
    linearRevenue: 560_000,
    platformSelfReportedRevenue: 1_180_000,
    adstockDecay: 0.72,
    hillAlpha: 1.5,
    hillGamma: 380_000,
    maxPotentialPipeline: 1_950_000,
  },
  {
    id: 'field_events',
    name: 'Field Events',
    shortName: 'Events',
    color: '#8B5CF6',
    demandRole: 'Demand Creation',
    description:
      'Executive dinners, trade shows, and regional summits. Offline touchpoints are largely invisible to cookies, causing severe under-crediting in MTA.',
    currentSpend: 260_000,
    firstTouchRevenue: 410_000,
    linearRevenue: 450_000,
    platformSelfReportedRevenue: 1_120_000,
    adstockDecay: 0.75,
    hillAlpha: 1.55,
    hillGamma: 350_000,
    maxPotentialPipeline: 1_780_000,
  },
]

export const MODEL_HEALTH: ModelHealth = {
  rSquared: 0.91,
  mape: 6.4,
  baselineSharePct: 34.2,
  datasetName: 'Q4 B2B Synthetic (104 Wks)',
  dateRange: 'Oct 2024 – Sep 2026',
}

export const WEEKLY_PIPELINE_SERIES: WeeklyPipelinePoint[] = [
  { week: 'W1', baselinePipeline: 210_000, paidSearch: 145_000, linkedinAds: 95_000, programmaticDisplay: 52_000, contentSeo: 58_000, fieldEvents: 48_000 },
  { week: 'W2', baselinePipeline: 218_000, paidSearch: 152_000, linkedinAds: 102_000, programmaticDisplay: 55_000, contentSeo: 60_000, fieldEvents: 52_000 },
  { week: 'W3', baselinePipeline: 215_000, paidSearch: 148_000, linkedinAds: 108_000, programmaticDisplay: 54_000, contentSeo: 63_000, fieldEvents: 55_000 },
  { week: 'W4', baselinePipeline: 225_000, paidSearch: 155_000, linkedinAds: 112_000, programmaticDisplay: 57_000, contentSeo: 65_000, fieldEvents: 60_000 },
  { week: 'W5', baselinePipeline: 230_000, paidSearch: 158_000, linkedinAds: 115_000, programmaticDisplay: 56_000, contentSeo: 66_000, fieldEvents: 62_000 },
  { week: 'W6', baselinePipeline: 222_000, paidSearch: 150_000, linkedinAds: 109_000, programmaticDisplay: 53_000, contentSeo: 64_000, fieldEvents: 58_000 },
  { week: 'W7', baselinePipeline: 235_000, paidSearch: 160_000, linkedinAds: 118_000, programmaticDisplay: 58_000, contentSeo: 68_000, fieldEvents: 64_000 },
  { week: 'W8', baselinePipeline: 242_000, paidSearch: 164_000, linkedinAds: 121_000, programmaticDisplay: 59_000, contentSeo: 70_000, fieldEvents: 66_000 },
  { week: 'W9', baselinePipeline: 238_000, paidSearch: 159_000, linkedinAds: 116_000, programmaticDisplay: 57_000, contentSeo: 67_000, fieldEvents: 61_000 },
  { week: 'W10', baselinePipeline: 248_000, paidSearch: 162_000, linkedinAds: 124_000, programmaticDisplay: 60_000, contentSeo: 72_000, fieldEvents: 69_000 },
  { week: 'W11', baselinePipeline: 255_000, paidSearch: 168_000, linkedinAds: 129_000, programmaticDisplay: 62_000, contentSeo: 74_000, fieldEvents: 71_000 },
  { week: 'W12', baselinePipeline: 262_000, paidSearch: 171_000, linkedinAds: 132_000, programmaticDisplay: 63_000, contentSeo: 76_000, fieldEvents: 73_000 },
]

