export type AttributionModel = 'firstTouch' | 'linear' | 'mmm'

export type DemandRole = 'Demand Capture' | 'Demand Creation'

export type NavTab = 'attribution' | 'saturation' | 'simulator' | 'about'

export interface ChannelConfig {
  id: string
  name: string
  shortName: string
  color: string
  demandRole: DemandRole
  description: string
  currentSpend: number
  firstTouchRevenue: number
  linearRevenue: number
  platformSelfReportedRevenue: number
  adstockDecay: number // lambda in [0, 1)
  hillAlpha: number // steepness
  hillGamma: number // half-saturation spend point
  maxPotentialPipeline: number
}

export interface ChannelMetrics extends ChannelConfig {
  mmmIncrementalRevenue: number
  firstTouchRoi: number
  linearRoi: number
  mmmRoi: number
  marginalRoi: number
  attributionGapPct: number // (Linear - MMM) / MMM * 100
  saturationPct: number // 0 to 100
}

export interface WeeklyPipelinePoint {
  week: string
  baselinePipeline: number
  paidSearch: number
  linkedinAds: number
  programmaticDisplay: number
  contentSeo: number
  fieldEvents: number
}

export interface ModelHealth {
  rSquared: number
  mape: number
  baselineSharePct: number
  datasetName: string
  dateRange: string
}

export interface OptimizationInput {
  channels: ChannelConfig[]
  totalBudget: number
  guardrailPct: number // e.g. 30 for ±30%
  lockedChannelIds: Record<string, boolean>
  currentAllocations: Record<string, number>
}

export interface OptimizationResult {
  allocations: Record<string, number>
  totalProjectedPipeline: number
  baselineProjectedPipeline: number
  pipelineLiftUsd: number
  pipelineLiftPct: number
  blendedRoiBefore: number
  blendedRoiAfter: number
  channelShifts: Array<{
    channelId: string
    channelName: string
    beforeSpend: number
    afterSpend: number
    deltaUsd: number
    beforeMroi: number
    afterMroi: number
  }>
}

