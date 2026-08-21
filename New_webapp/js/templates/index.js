/* ============================================
   index.js
   Template registry and categorization.
   Imports every template and exports a single
   TEMPLATES array used by app.js.
   ============================================ */

import {
  KpiCounter,
  DualKpi,
  TargetMilestone
} from './finance-kpi.js';

import {
  BarChart,
  HorizontalBar,
  LineChart,
  AreaChart,
  DonutChart,
  CandlestickChart
} from './finance-charts.js';

import {
  StockTicker,
  CryptoSparkline,
  WaterfallPL
} from './finance-metrics.js';

import {
  FedRateGauge,
  YieldCurveInversion,
  CPIInflationBreakdown,
  USDebtClock,
  LiquidityTank
} from './macro-policy.js';

import {
  UnemploymentPhillips
} from './labor-market.js';

import {
  CrudeOilBarrel,
  MaritimeChokepoint,
  UraniumSqueeze,
  GoldDollarScale,
  SPRGauge,
  CleanEnergyDensity
} from './energy-commodities.js';

import {
  NvidiaRevenueWaterfall,
  AIDatacenterPipeline,
  InferenceCostParadox,
  BitcoinMinerPivot,
  SemiSupplyChain,
  BigTechCapEx
} from './big-tech-ai.js';

import {
  FearGreedGauge,
  MarketBreadth,
  NasdaqLiquidityCurve,
  SectorHeatmap,
  ShortSqueezeIndicator,
  VIXSpike
} from './wall-street.js';

import {
  PEValuationBenchmark,
  EPSBeatMiss,
  FCFDrain,
  MAMap,
  DebtMaturityWall,
  DividendSafety
} from './corporate-finance.js';

import {
  DXYRadar,
  OilInflationTax,
  BRICSG7,
  GoldReserves,
  TariffImpact,
  FIIFlows
} from './global-trade.js';

import {
  DelinquencyCliff,
  MortgageLockIn,
  SavingsDepletion,
  CostOfLiving,
  TradeDownIndex,
  LayoffTracker
} from './consumer-housing.js';

import {
  HeadlineTicker,
  ChapterCountdown,
  CitationCard,
  MythReality,
  PollPrompt,
  SubscribeEndscreen
} from './storytelling.js';

import {
  ComparisonCard,
  MythFact,
  ProsCons,
  RiskReward
} from './comparison.js';

import {
  TitleCard,
  SectionHeader,
  LowerThird,
  BulletList,
  NumberedList,
  QuoteCard,
  TweetCard,
  InsightBanner
} from './typography.js';

import {
  GlobalMarketsGrid,
  EconCalendarDay,
  TopMovers,
  CompanyProfile,
  AnnotatedChart,
  ColdOpenStat,
  PersonQuote,
  AgendaRundown,
  KeyTakeaways,
  DisclaimerCard
} from './daily-staples.js';

import {
  FuturesStrip,
  CommoditiesBoard,
  CryptoBoard,
  BondYieldBoard,
  FXDashboard,
  SectorTreemap,
  EarningsWeek,
  IPORadar,
  ExDividendWeek,
  CentralBankBoard
} from './market-boards.js';

import {
  CommentOfTheDay,
  PollResults,
  PredictionScorecard,
  TermOfTheDay,
  MidwayRecap,
  NextVideoTeaser,
  AnalystRatings,
  PriceTargetLadder,
  InsiderActivity,
  InstitutionalHolders
} from './engagement-deepdive.js';

import {
  DailyEdition,
  ThreeThings,
  EventCountdown,
  OpeningBell,
  ThenVsNow,
  HeadlineStack,
  KnowDontKnow,
  HowItWorks,
  HistoryTimeline,
  AnalogyCard
} from './openers-storytelling.js';

import {
  BuybackCard,
  GuidanceConsensus,
  RatePathTracker,
  GlobalCPI,
  GDPLeaderboard,
  RecessionGauge,
  GeoRiskMeter,
  PolicySectors,
  MilestoneCelebration,
  WeekAhead,
  EndscreenDual,
  SourcesStrip
} from './final-twelve.js';

import {
  StatsGrid,
  Timeline,
  DataTable,
  BreakingNews,
  CtaOutro,
  SubscribeBell,
  SocialFollow
} from './marketing.js';

import {
  CausalityDominoChain,
  TradeRouteDivert,
  ChipletExploded,
  IcebergRisk,
  FedStatementDiff,
  LiquidityPipes,
  FeedbackLoop,
  MemoryBusHighway,
  CourtDocket,
  KShapedDivergence
} from './documentary-batch1.js';

import {
  SpongeSaturation,
  TAccount,
  SeniorityStack,
  MarginCallCascade,
  SettlementChokepoint,
  MonopolyRadar,
  SanctionsCurtain,
  SubseaCable,
  EnergyPipeline,
  TariffLadder
} from './documentary-batch2.js';

import {
  ShadowBank,
  FXSwapLoop,
  CreditMultiplier,
  RunOnBankGauge,
  BlocPolarizer,
  MineralGlobe,
  AidCapitalFlow,
  ReserveCrosshair,
  SECRiskHighlighter,
  DualMandate
} from './documentary-batch3.js';

import {
  ExecutiveOrderSeal,
  AntitrustMarketSharePie,
  HawkDoveScale,
  LobbyingFunnel,
  PatentMoatShield,
  LiquidityTrapDrain,
  CantillonPyramid,
  FlywheelAccelerator,
  MoralHazardNet,
  ShrinkflationScanner
} from './documentary-batch4.js';

import {
  DealStructurePie,
  DSCRGauge,
  RevenueMixTreemap,
  InsiderDumpAlert,
  FCFClock,
  SinglePointFailure,
  UnitEconomicsBreakdown,
  ActivistSiege,
  CapExGap,
  MergerSynergyMatrix
} from './documentary-batch5.js';

import {
  HistoricalParallelSplit,
  CrisisPhaseStepper,
  EventRippleChronometer,
  MarketRegimeMatrix,
  YieldCurveReversion,
  LiquidationCascadeMeter,
  PolicyLagRuler,
  BubbleAnatomyCurve,
  CausalityDominoChain as CausalityDominoChainB6,
  IcebergShadowRisk
} from './documentary-batch6.js';

import {
  ViciousFeedbackLoop,
  WaterfallSeniorityStack,
  MarginCallCascade as MarginCallCascadeB7,
  TradeRouteDivertMap,
  SanctionsIronCurtain,
  TariffEscalationLadder,
  ChipletExplodedView,
  MemoryBusHighway as MemoryBusHighwayB7,
  DatacenterThermalCooling,
  InferenceCostCollapse
} from './documentary-batch7.js';

import {
  KineticStatementSlam,
  ThesisBreakdownCard,
  EditorialDefinitionCard,
  QuoteAttributionSpotlight,
  CrossExaminationContrast,
  RegulatoryFinePrintReveal,
  VerdictStampCard,
  KeywordCloudPulse,
  RhetoricalQuestionHook,
  TwoSidedArgumentSlider,
  ThreeActNarrativeCard,
  NumberHeadlineCombo,
  AuditChecklistInspection,
  HeadlineCascadeFader,
  InsiderWhistleblowerExcerpt,
  CoreTakeawayBanner,
  FactVsMythFlipper,
  StatCounterWithNarrative,
  ExecutiveBioProfile,
  ChapterActTitleCard
} from './kinetic-typography.js';

import {
  OrderBookDepthLadder,
  DarkPoolVolumeSplit,
  GammaSqueezeAccelerator,
  ShortInterestFloatTank,
  YieldCurveMorpher,
  TriPartyRepoClearing,
  RepoHaircutDiscount,
  VixTermStructure,
  CrossAssetCorrelationMatrix,
  LiquidityVacuumDrop,
  PutCallRatioDial,
  BondConvexityCliff,
  EtfCreationRedemption,
  SettlementFailTracker,
  CurrencyPegPressureBand,
  LeakedEmailChain,
  RedactedDeclassification,
  SubpoenaEvidenceTag,
  BoardroomMinutesExcerpt,
  WhistleblowerDepositionQuote
} from './markets-investigative.js';

import {
  DebtToGdpCompounder,
  QuantitativeTighteningClock,
  PetrodollarRecyclingLoop,
  TaylorRuleGauge,
  InflationComponentsBasket,
  SeigniorageMoneyPrinter,
  GreshamsLawDisplacement,
  SovereignDefaultHaircutMeter,
  RealYieldAnchor,
  ForeignExchangeReservePie,
  LiquidityMultiplierFunnel,
  WagePriceSpiralStaircase,
  InterestExpenseBudgetTakeover,
  GoldRepatriationFlight,
  FiscalDominanceScale,
  SingleWordImpactPulse,
  StaggeredKineticStaircase,
  WordStrikeReplacement,
  SpeedReaderRSVP,
  KineticSplitScreenClash
} from './macro-kinetic.js';

import {
  LboDebtEngineeringStack,
  DebtCovenantTripwire,
  SaasMagicNumberCard,
  EbitdaAddBackDissector,
  DividendPayoutDangerZone,
  GoodwillImpairmentWriteDown,
  WorkingCapitalCycle,
  ShareCountDilutionLadder,
  GoldenParachutePayout,
  SpinOffCarveOutTree,
  CorporateBondYieldSpread,
  UnitMarginCostStack,
  BurnRateRunwayCountdown,
  ActivistHedgeFundCampaign,
  EnterpriseValueBridge,
  PremisesToConclusionLogic,
  IfThenConditionalCard,
  TheThreeRulesList,
  FourPillarMatrix,
  CauseAndEffectSplitCard
} from './corporate-logic.js';

import {
  TransistorNanometerShrink,
  HighNaEuvLithography,
  SiliconInterposerBridge,
  AiTokenEnergyCost,
  DataCenterPueEfficiency,
  NuclearSmrDatacenterPower,
  GpuMemoryBandwidthBottleneck,
  WaferYieldLossHeatMap,
  LiquidImmersionVsColdPlate,
  GridFrequencyStabilityMeter,
  BatteryGigafactoryCapacity,
  CloudCapexDepreciationCliff,
  RareEarthRefiningMonopoly,
  QuantumQubitCoherenceTime,
  TelecomSubseaCapacity,
  InvestigativeQuestionPrompt,
  CounterIntuitiveTruth,
  BottomLineSummary,
  MythBustingRedStamp,
  SilentRiskWarning
} from './tech-narrative.js';

import {
  MortgageRateLockIn,
  AffordabilityGapDivergence,
  RentVsOwnSpread,
  CreditScoreMigration,
  StudentLoanResumption,
  CreditCardMinPaymentTrap,
  RegionalBankCreExposure,
  RealWageErosion,
  LayoffSeveranceRunway,
  GigEconomyDualJobTracker,
  SubprimeAutoRepoSpike,
  ConsumerSentimentVsHardData,
  CommercialLeaseCliff,
  UnrealizedLossesTank,
  BnplPhantomDebtStack,
  PlainEnglishTranslator,
  AcronymExpander,
  EtymologyTermDeconstruct,
  AnalogyVisualCard,
  LexiconGlossaryCard
} from './consumer-jargon.js';

import {
  SwiftClearingBypass,
  PetrodollarSettlementSplit,
  ExportControlEntityList,
  StrategicPetroleumReserveDrain,
  CentralBankSwapLines,
  SwfAssetAllocation,
  ShadowTankerFleetTracker,
  ChokepointInsuranceRisk,
  CriticalMineralDefenseStockpile,
  MultipolarTradeCorridor,
  ExecutiveMemoCallout,
  StatWithEditorialContext,
  TimelineMilestoneBullets,
  ManifestoBulletReveal,
  PullQuoteFocus
} from './geopolitics-editorial.js';

export const TEMPLATES = [
  // 👇 DOCUMENTARY BATCH 1 (Tier 1 + Tier 2)
  CausalityDominoChain,
  TradeRouteDivert,
  ChipletExploded,
  IcebergRisk,
  FedStatementDiff,
  LiquidityPipes,
  FeedbackLoop,
  MemoryBusHighway,
  CourtDocket,
  KShapedDivergence,

  // 👇 DOCUMENTARY BATCH 2
  SpongeSaturation,
  TAccount,
  SeniorityStack,
  MarginCallCascade,
  SettlementChokepoint,
  MonopolyRadar,
  SanctionsCurtain,
  SubseaCable,
  EnergyPipeline,
  TariffLadder,

  // 👇 DOCUMENTARY BATCH 3
  ShadowBank,
  FXSwapLoop,
  CreditMultiplier,
  RunOnBankGauge,
  BlocPolarizer,
  MineralGlobe,
  AidCapitalFlow,
  ReserveCrosshair,
  SECRiskHighlighter,
  DualMandate,

  // 👇 DOCUMENTARY BATCH 4
  ExecutiveOrderSeal,
  AntitrustMarketSharePie,
  HawkDoveScale,
  LobbyingFunnel,
  PatentMoatShield,
  LiquidityTrapDrain,
  CantillonPyramid,
  FlywheelAccelerator,
  MoralHazardNet,
  ShrinkflationScanner,

  // 👇 DOCUMENTARY BATCH 5
  DealStructurePie,
  DSCRGauge,
  RevenueMixTreemap,
  InsiderDumpAlert,
  FCFClock,
  SinglePointFailure,
  UnitEconomicsBreakdown,
  ActivistSiege,
  CapExGap,
  MergerSynergyMatrix,

  // 👇 DOCUMENTARY BATCH 6
  HistoricalParallelSplit,
  CrisisPhaseStepper,
  EventRippleChronometer,
  MarketRegimeMatrix,
  YieldCurveReversion,
  LiquidationCascadeMeter,
  PolicyLagRuler,
  BubbleAnatomyCurve,
  CausalityDominoChainB6,
  IcebergShadowRisk,

  // 👇 DOCUMENTARY BATCH 7 (FINAL)
  ViciousFeedbackLoop,
  WaterfallSeniorityStack,
  MarginCallCascadeB7,
  TradeRouteDivertMap,
  SanctionsIronCurtain,
  TariffEscalationLadder,
  ChipletExplodedView,
  MemoryBusHighwayB7,
  DatacenterThermalCooling,
  InferenceCostCollapse,

  // 👇 SUITE E1: KINETIC TYPOGRAPHY
  KineticStatementSlam,
  ThesisBreakdownCard,
  EditorialDefinitionCard,
  QuoteAttributionSpotlight,
  CrossExaminationContrast,
  RegulatoryFinePrintReveal,
  VerdictStampCard,
  KeywordCloudPulse,
  RhetoricalQuestionHook,
  TwoSidedArgumentSlider,
  ThreeActNarrativeCard,
  NumberHeadlineCombo,
  AuditChecklistInspection,
  HeadlineCascadeFader,
  InsiderWhistleblowerExcerpt,
  CoreTakeawayBanner,
  FactVsMythFlipper,
  StatCounterWithNarrative,
  ExecutiveBioProfile,
  ChapterActTitleCard,

  // 👇 SUITE E2: MARKETS & INVESTIGATIVE
  OrderBookDepthLadder,
  DarkPoolVolumeSplit,
  GammaSqueezeAccelerator,
  ShortInterestFloatTank,
  YieldCurveMorpher,
  TriPartyRepoClearing,
  RepoHaircutDiscount,
  VixTermStructure,
  CrossAssetCorrelationMatrix,
  LiquidityVacuumDrop,
  PutCallRatioDial,
  BondConvexityCliff,
  EtfCreationRedemption,
  SettlementFailTracker,
  CurrencyPegPressureBand,
  LeakedEmailChain,
  RedactedDeclassification,
  SubpoenaEvidenceTag,
  BoardroomMinutesExcerpt,
  WhistleblowerDepositionQuote,

  // 👇 SUITE E3: MACRO & KINETIC SLAMS
  DebtToGdpCompounder,
  QuantitativeTighteningClock,
  PetrodollarRecyclingLoop,
  TaylorRuleGauge,
  InflationComponentsBasket,
  SeigniorageMoneyPrinter,
  GreshamsLawDisplacement,
  SovereignDefaultHaircutMeter,
  RealYieldAnchor,
  ForeignExchangeReservePie,
  LiquidityMultiplierFunnel,
  WagePriceSpiralStaircase,
  InterestExpenseBudgetTakeover,
  GoldRepatriationFlight,
  FiscalDominanceScale,
  SingleWordImpactPulse,
  StaggeredKineticStaircase,
  WordStrikeReplacement,
  SpeedReaderRSVP,
  KineticSplitScreenClash,

  // 👇 SUITE E4: CORPORATE & LOGIC
  LboDebtEngineeringStack,
  DebtCovenantTripwire,
  SaasMagicNumberCard,
  EbitdaAddBackDissector,
  DividendPayoutDangerZone,
  GoodwillImpairmentWriteDown,
  WorkingCapitalCycle,
  ShareCountDilutionLadder,
  GoldenParachutePayout,
  SpinOffCarveOutTree,
  CorporateBondYieldSpread,
  UnitMarginCostStack,
  BurnRateRunwayCountdown,
  ActivistHedgeFundCampaign,
  EnterpriseValueBridge,
  PremisesToConclusionLogic,
  IfThenConditionalCard,
  TheThreeRulesList,
  FourPillarMatrix,
  CauseAndEffectSplitCard,

  // 👇 SUITE E5: TECH & NARRATIVE HOOKS
  TransistorNanometerShrink,
  HighNaEuvLithography,
  SiliconInterposerBridge,
  AiTokenEnergyCost,
  DataCenterPueEfficiency,
  NuclearSmrDatacenterPower,
  GpuMemoryBandwidthBottleneck,
  WaferYieldLossHeatMap,
  LiquidImmersionVsColdPlate,
  GridFrequencyStabilityMeter,
  BatteryGigafactoryCapacity,
  CloudCapexDepreciationCliff,
  RareEarthRefiningMonopoly,
  QuantumQubitCoherenceTime,
  TelecomSubseaCapacity,
  InvestigativeQuestionPrompt,
  CounterIntuitiveTruth,
  BottomLineSummary,
  MythBustingRedStamp,
  SilentRiskWarning,

  // 👇 SUITE E6: CONSUMER & JARGON
  MortgageRateLockIn,
  AffordabilityGapDivergence,
  RentVsOwnSpread,
  CreditScoreMigration,
  StudentLoanResumption,
  CreditCardMinPaymentTrap,
  RegionalBankCreExposure,
  RealWageErosion,
  LayoffSeveranceRunway,
  GigEconomyDualJobTracker,
  SubprimeAutoRepoSpike,
  ConsumerSentimentVsHardData,
  CommercialLeaseCliff,
  UnrealizedLossesTank,
  BnplPhantomDebtStack,
  PlainEnglishTranslator,
  AcronymExpander,
  EtymologyTermDeconstruct,
  AnalogyVisualCard,
  LexiconGlossaryCard,

  // 👇 SUITE E7: GEOPOLITICS & EDITORIAL (FINAL)
  SwiftClearingBypass,
  PetrodollarSettlementSplit,
  ExportControlEntityList,
  StrategicPetroleumReserveDrain,
  CentralBankSwapLines,
  SwfAssetAllocation,
  ShadowTankerFleetTracker,
  ChokepointInsuranceRisk,
  CriticalMineralDefenseStockpile,
  MultipolarTradeCorridor,
  ExecutiveMemoCallout,
  StatWithEditorialContext,
  TimelineMilestoneBullets,
  ManifestoBulletReveal,
  PullQuoteFocus,

  // Daily Staples (every-episode workhorses)
  GlobalMarketsGrid,
  EconCalendarDay,
  TopMovers,
  CompanyProfile,
  AnnotatedChart,
  ColdOpenStat,
  PersonQuote,
  AgendaRundown,
  KeyTakeaways,
  DisclaimerCard,

  // Market Boards (state of the world)
  FuturesStrip,
  CommoditiesBoard,
  CryptoBoard,
  BondYieldBoard,
  FXDashboard,
  SectorTreemap,
  EarningsWeek,
  IPORadar,
  ExDividendWeek,
  CentralBankBoard,

  // Engagement & Retention
  CommentOfTheDay,
  PollResults,
  PredictionScorecard,
  TermOfTheDay,
  MidwayRecap,
  NextVideoTeaser,

  // Company Deep-Dive extras
  AnalystRatings,
  PriceTargetLadder,
  InsiderActivity,
  InstitutionalHolders,

  // Openers & Hooks
  DailyEdition,
  ThreeThings,
  EventCountdown,
  OpeningBell,

  // Storytelling
  ThenVsNow,
  HeadlineStack,
  KnowDontKnow,
  HowItWorks,
  HistoryTimeline,
  AnalogyCard,

  // FINAL BATCH — master list complete
  BuybackCard,
  GuidanceConsensus,
  RatePathTracker,
  GlobalCPI,
  GDPLeaderboard,
  RecessionGauge,
  GeoRiskMeter,
  PolicySectors,
  MilestoneCelebration,
  WeekAhead,
  EndscreenDual,
  SourcesStrip,
  // Text / typography
  TitleCard,
  SectionHeader,
  LowerThird,
  BulletList,
  NumberedList,
  QuoteCard,
  TweetCard,
  InsightBanner,

  // Finance KPI
  KpiCounter,
  DualKpi,
  TargetMilestone,

  // Charts
  BarChart,
  HorizontalBar,
  LineChart,
  AreaChart,
  DonutChart,
  CandlestickChart,

  // Finance metrics
  StockTicker,
  CryptoSparkline,
  WaterfallPL,

  // Macro Policy
  FedRateGauge,
  YieldCurveInversion,
  CPIInflationBreakdown,
  USDebtClock,
  LiquidityTank,

  // Labor Market
  UnemploymentPhillips,

  // Energy & Commodities
  CrudeOilBarrel,
  MaritimeChokepoint,
  UraniumSqueeze,
  GoldDollarScale,
  SPRGauge,
  CleanEnergyDensity,

  // Big Tech & AI
  NvidiaRevenueWaterfall,
  AIDatacenterPipeline,
  InferenceCostParadox,
  BitcoinMinerPivot,
  SemiSupplyChain,
  BigTechCapEx,

  // Wall Street
  FearGreedGauge,
  MarketBreadth,
  NasdaqLiquidityCurve,
  SectorHeatmap,
  ShortSqueezeIndicator,
  VIXSpike,

  // Corporate Finance
  PEValuationBenchmark,
  EPSBeatMiss,
  FCFDrain,
  MAMap,
  DebtMaturityWall,
  DividendSafety,

  // Global Trade & Forex
  DXYRadar,
  OilInflationTax,
  BRICSG7,
  GoldReserves,
  TariffImpact,
  FIIFlows,

  // Consumer & Housing
  DelinquencyCliff,
  MortgageLockIn,
  SavingsDepletion,
  CostOfLiving,
  TradeDownIndex,
  LayoffTracker,

  // Storytelling & Retention
  HeadlineTicker,
  ChapterCountdown,
  CitationCard,
  MythReality,
  PollPrompt,
  SubscribeEndscreen,

  // Comparison
  ComparisonCard,
  MythFact,
  ProsCons,
  RiskReward,

  // Marketing / branding
  StatsGrid,
  Timeline,
  DataTable,
  BreakingNews,
  CtaOutro,
  SubscribeBell,
  SocialFollow
];

export const CATEGORIES = [
  { id: 'Daily Staples',        name: 'Daily Staples' },
  { id: 'Market Boards',        name: 'Market Boards' },
  { id: 'Openers & Hooks',      name: 'Openers & Hooks' },
  { id: 'Engagement',           name: 'Engagement' },
  { id: 'Company Deep-Dive',    name: 'Company Deep-Dive' },
  { id: 'Text',                 name: 'Text' },
  { id: 'Finance KPI',          name: 'Finance KPI' },
  { id: 'Charts',               name: 'Charts' },
  { id: 'Finance Metrics',      name: 'Finance Metrics' },
  { id: 'Macro Policy',         name: 'Macro Policy' },
  { id: 'Labor Market',         name: 'Labor Market' },
  { id: 'Energy & Commodities', name: 'Energy & Commodities' },
  { id: 'Big Tech & AI',        name: 'Big Tech & AI' },
  { id: 'Wall Street',          name: 'Wall Street' },
  { id: 'Corporate Finance',    name: 'Corporate Finance' },
  { id: 'Global Trade',         name: 'Global Trade' },
  { id: 'Consumer & Housing',   name: 'Consumer & Housing' },
  { id: 'Storytelling',         name: 'Storytelling' },
  { id: 'Comparison',           name: 'Comparison' },
  { id: 'Business',             name: 'Business' },
  { id: 'Marketing',            name: 'Marketing' },
  { id: 'Closers',              name: 'Closers' },
  { id: 'Financial Plumbing',   name: 'Financial Plumbing' },
  { id: 'Geopolitics & Supply Chains', name: 'Geopolitics & Supply Chains' },
  { id: 'Regulatory & Law',     name: 'Regulatory & Law' },
  { id: 'Hardware & Silicon',   name: 'Hardware & Silicon' },
  { id: 'Economic Concepts',    name: 'Economic Concepts' },
  { id: 'Corporate Intelligence', name: 'Corporate Intelligence' },
  { id: 'Crisis Anatomy',       name: 'Crisis Anatomy' },
  { id: 'Kinetic Typography',   name: 'Kinetic Typography' },
  { id: 'Markets & Derivatives', name: 'Markets & Derivatives' },
  { id: 'Investigative',        name: 'Investigative' },
  { id: 'Macro & Sovereign Debt', name: 'Macro & Sovereign Debt' },
  { id: 'Kinetic Slams',        name: 'Kinetic Slams' },
  { id: 'Logic Frameworks',     name: 'Logic Frameworks' },
  { id: 'Tech & Semiconductors', name: 'Tech & Semiconductors' },
  { id: 'Narrative Hooks',      name: 'Narrative Hooks' },
  { id: 'Jargon Translators',   name: 'Jargon Translators' },
  { id: 'Geopolitics & Sovereign Flows', name: 'Geopolitics & Sovereign Flows' },
  { id: 'Editorial Callouts',   name: 'Editorial Callouts' }
];

export function getTemplate(id) {
  return TEMPLATES.find(t => t.id === id) || TEMPLATES[0];
}
