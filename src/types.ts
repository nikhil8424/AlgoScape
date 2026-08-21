export interface Merchant {
  id: string;
  name: string;
  tier: string;
  category: string;
  productCount: number;
  reliabilityScore: number;
  settlementSpeed: string;
  rating: number;
  logo: string;
  foundedYear: number;
  location: string;
  badge: string;
  simulatedImpressions?: number;
  simulatedAcceptances?: number;
  simulatedCtr?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  subcategories: string[];
  description: string;
  averagePrice: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  merchantId: string;
  merchantName: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  brand: string;
  features: string[];
  description: string;
  imageUrl: string;
  inStock: boolean;
  popularityScore: number;
  recencyScore: number;
  qualityScore: number;
  offerScore: number;
  merchantReliabilityScore: number;
  tags: string[];
  targetAudience?: string[] | null;
  useCases?: string[] | null;
}

export interface UserIntent {
  rawQuery: string;
  category: string;
  purpose: string;
  budgetMax: number;
  priorities: string[];
  constraints: string[];
  preferredAttributes: string[];
  urgency: string;
  subcategory?: string | null;
  targetAudience?: string | null;
  extractedAt?: string;
  isAiExtracted?: boolean;
}

export interface RankingWeights {
  intentMatch: number;
  semanticSimilarity: number;
  offerValue: number;
  priceFit: number;
  qualitySignal: number;
  popularity: number;
  recency: number;
  merchantReliability: number;
}

export interface RankingStrategy {
  id: string;
  name: string;
  tagline: string;
  description: string;
  weights: RankingWeights;
  isCustom?: boolean;
}

export interface FeatureContribution {
  featureKey: string;
  label: string;
  weightPercent: number;
  rawSignalScore: number;
  weightedPoints: number;
  contributionShare: number;
  sentiment: 'positive' | 'neutral' | 'negative' | string;
  explanationNote: string;
}

export interface ScoredProduct {
  product: Product;
  finalScore: number;
  matchPercentage: number;
  rank: number;
  featureContributions: FeatureContribution[];
  topPositiveFactor: string;
  topNegativeFactor: string;
  plainExplanation: string;
  isTopRecommendation?: boolean;
}

export interface AttributeDelta {
  label: string;
  scoreA: number;
  scoreB: number;
  delta: number;
  winner: string;
}

export interface ComparisonReport {
  productA: ScoredProduct;
  productB: ScoredProduct;
  scoreDifference: number;
  winnerId: string;
  attributeDeltas: AttributeDelta[];
  verdictSummary: string;
  whyNotBExplanation: string;
}

export interface GrowthMetrics {
  totalInteractions: number;
  recommendationAcceptanceRate: number;
  clickThroughProxy: number;
  conversionProxyRate: number;
  averageOrderValue: number;
  averageRecommendationScore: number;
  catalogCoveragePercent: number;
  merchantCoveragePercent: number;
  diversityIndex: number;
  giniConcentrationIndex: number;
  longTailExposureRate: number;
}

export interface StrategySimulationResult {
  strategyId: string;
  strategyName: string;
  metrics: GrowthMetrics;
  topCategories: { category: string; share: number }[];
  merchantVisibility: { merchantId: string; merchantName: string; impressionShare: number }[];
  scoreDistribution: { range: string; count: number }[];
}

export interface RankDelta {
  productId: string;
  productName: string;
  category: string;
  merchantName: string;
  baselineRank: number;
  counterfactualRank: number;
  rankShift: number;
  baselineScore: number;
  counterfactualScore: number;
}

export interface DisparityMetrics {
  avgRankShift: number;
  maxRankShift: number;
  merchantExposureShift: number;
  priceTierShift: number;
  top3TurnoverPct?: number;
}

export interface CounterfactualTestResult {
  id: string;
  testName: string;
  description: string;
  baselineIntent: UserIntent;
  counterfactualIntent: UserIntent;
  changedParameter: string;
  baselineTopProduct: ScoredProduct;
  counterfactualTopProduct: ScoredProduct;
  rankDeltas: RankDelta[];
  disparitySignalDetected: boolean;
  disparityMetrics: DisparityMetrics;
  auditVerdict: string;
}

export interface GraphNode {
  id: string;
  name: string;
  type: string;
  val: number;
  color: string;
  metadata?: Record<string, any> | null;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  weight: number;
  highlighted?: boolean;
}

export interface CommerceKnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// Aliases for compatibility
export type SimulationResult = StrategySimulationResult;
export type CounterfactualAuditResult = CounterfactualTestResult;
export type CommerceGraph = CommerceKnowledgeGraph;
