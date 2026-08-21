import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { IntentBar } from './components/IntentBar';
import { ProductCard } from './components/ProductCard';
import { CompareModal } from './components/CompareModal';
import { RankingLab } from './components/RankingLab';
import { GrowthSimulatorView } from './components/GrowthSimulatorView';
import { FairnessAuditView } from './components/FairnessAuditView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { CatalogView } from './components/CatalogView';
import { 
  Product, 
  Merchant, 
  Category, 
  UserIntent, 
  RankingStrategy, 
  RankingWeights, 
  ScoredProduct, 
  ComparisonReport, 
  SimulationResult, 
  CounterfactualAuditResult, 
  CommerceGraph 
} from './types';
import { RefreshCw, Sparkles, Scale, Info, CheckCircle2 } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('discovery');
  
  // Data state
  const [products, setProducts] = useState<Product[]>([]);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [strategies, setStrategies] = useState<RankingStrategy[]>([]);
  const [currentStrategy, setCurrentStrategy] = useState<RankingStrategy | null>(null);
  
  // Active intent and ranking
  const [intent, setIntent] = useState<UserIntent | null>(null);
  const [weights, setWeights] = useState<RankingWeights | null>(null);
  const [rankedProducts, setRankedProducts] = useState<ScoredProduct[]>([]);
  
  // Modals & inspectors
  const [selectedForCompare, setSelectedForCompare] = useState<ScoredProduct[]>([]);
  const [compareReport, setCompareReport] = useState<ComparisonReport | null>(null);
  const [isComparing, setIsComparing] = useState<boolean>(false);
  
  // Simulation, Fairness & Graph
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [audits, setAudits] = useState<CounterfactualAuditResult[]>([]);
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [graph, setGraph] = useState<CommerceGraph | null>(null);
  const [isGraphLoading, setIsGraphLoading] = useState<boolean>(false);
  
  // General loading states
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRanking, setIsRanking] = useState<boolean>(false);

  // Initial Data Bootstrap
  useEffect(() => {
    async function bootstrap() {
      try {
        setIsLoading(true);
        const [catRes, stratRes] = await Promise.all([
          fetch('/api/catalog').then(r => r.json()),
          fetch('/api/strategies').then(r => r.json())
        ]);

        if (catRes.products) setProducts(catRes.products);
        if (catRes.merchants) setMerchants(catRes.merchants);
        if (catRes.categories) setCategories(catRes.categories);

        if (stratRes.strategies && stratRes.strategies.length > 0) {
          setStrategies(stratRes.strategies);
          const initialStrategy = stratRes.strategies[0];
          setCurrentStrategy(initialStrategy);
          setWeights(initialStrategy.weights);

          // Initial discovery query
          await executeSearch("Find affordable wireless headphones for travel under ₹5,000", initialStrategy.weights);
        }
      } catch (err) {
        console.error('Failed to load initial data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    bootstrap();
  }, []);

  // Execute Search & Ranking Flow
  const executeSearch = async (queryText: string, currentWeights?: RankingWeights) => {
    try {
      setIsRanking(true);
      const activeW = currentWeights || weights;
      
      // 1. Extract intent
      const intentRes = await fetch('/api/intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText })
      }).then(r => r.json());

      const extractedIntent = intentRes.intent;
      setIntent(extractedIntent);

      // 2. Rank products
      if (activeW) {
        const rankRes = await fetch('/api/rank', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ intent: extractedIntent, weights: activeW })
        }).then(r => r.json());

        if (rankRes.ranked) {
          setRankedProducts(rankRes.ranked);
        }

        // 3. Trigger initial background fetch of graph & fairness
        fetchGraph(extractedIntent, activeW);
        fetchFairnessAudits(extractedIntent, activeW);
        fetchGrowthSimulation(activeW);
      }
    } catch (err) {
      console.error('Search flow failed:', err);
    } finally {
      setIsRanking(false);
    }
  };

  // Handle Strategy Change
  const handleSelectStrategy = async (strategy: RankingStrategy) => {
    setCurrentStrategy(strategy);
    setWeights(strategy.weights);
    if (intent) {
      try {
        setIsRanking(true);
        const rankRes = await fetch('/api/rank', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ intent, weights: strategy.weights })
        }).then(r => r.json());

        if (rankRes.ranked) {
          setRankedProducts(rankRes.ranked);
        }
        fetchGraph(intent, strategy.weights);
        fetchFairnessAudits(intent, strategy.weights);
        fetchGrowthSimulation(strategy.weights, strategy.id, strategy.name);
      } catch (err) {
        console.error('Failed to re-rank with new strategy:', err);
      } finally {
        setIsRanking(false);
      }
    }
  };

  // Handle Dynamic Weight Tweaks from Lab
  const handleChangeWeights = async (newWeights: RankingWeights) => {
    setWeights(newWeights);
    if (intent) {
      try {
        const rankRes = await fetch('/api/rank', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ intent, weights: newWeights })
        }).then(r => r.json());

        if (rankRes.ranked) {
          setRankedProducts(rankRes.ranked);
        }
      } catch (err) {
        console.error('Failed to rank on slider change:', err);
      }
    }
  };

  // Reset Weights
  const handleResetWeights = () => {
    if (currentStrategy) {
      handleChangeWeights(currentStrategy.weights);
    }
  };

  // Pairwise Comparison Trigger
  const handleToggleCompare = async (sp: ScoredProduct) => {
    let nextSelected: ScoredProduct[];
    if (selectedForCompare.find(p => p.product.id === sp.product.id)) {
      nextSelected = selectedForCompare.filter(p => p.product.id !== sp.product.id);
    } else {
      if (selectedForCompare.length >= 2) {
        nextSelected = [selectedForCompare[1], sp];
      } else {
        nextSelected = [...selectedForCompare, sp];
      }
    }
    setSelectedForCompare(nextSelected);

    if (nextSelected.length === 2 && intent && weights) {
      try {
        setIsComparing(true);
        const compRes = await fetch('/api/compare', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent,
            weights,
            productAId: nextSelected[0].product.id,
            productBId: nextSelected[1].product.id
          })
        }).then(r => r.json());

        if (compRes.report) {
          setCompareReport(compRes.report);
        }
      } catch (err) {
        console.error('Failed to compare products:', err);
      } finally {
        setIsComparing(false);
      }
    }
  };

  // Inspect Why Recommended (Opens comparison vs runner-up or highest rival)
  const handleInspectWhyRecommended = async (sp: ScoredProduct) => {
    if (!intent || !weights) return;
    const rival = rankedProducts.find(p => p.product.id !== sp.product.id) || rankedProducts[0];
    try {
      setIsComparing(true);
      const compRes = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          intent,
          weights,
          productAId: sp.product.id,
          productBId: rival.product.id
        })
      }).then(r => r.json());

      if (compRes.report) {
        setCompareReport(compRes.report);
      }
    } catch (err) {
      console.error('Failed to inspect recommendation:', err);
    } finally {
      setIsComparing(false);
    }
  };

  // Growth Simulation Trigger
  const fetchGrowthSimulation = async (activeWeights?: RankingWeights, stratId?: string, stratName?: string, sampleSize: number = 1000) => {
    try {
      setIsSimulating(true);
      const w = activeWeights || weights;
      const res = await fetch('/api/growth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          strategyId: stratId || currentStrategy?.id || 'balanced',
          strategyName: stratName || currentStrategy?.name || 'Balanced',
          weights: w,
          sampleSize
        })
      }).then(r => r.json());

      if (res.simulation) {
        setSimulation(res.simulation);
      }
    } catch (err) {
      console.error('Failed to run growth sim:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  // Fairness Audits Trigger
  const fetchFairnessAudits = async (activeIntent?: UserIntent, activeWeights?: RankingWeights) => {
    try {
      setIsAuditing(true);
      const i = activeIntent || intent;
      const w = activeWeights || weights;
      const res = await fetch('/api/fairness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: i, weights: w })
      }).then(r => r.json());

      if (res.audits) {
        setAudits(res.audits);
      }
    } catch (err) {
      console.error('Failed to run fairness audits:', err);
    } finally {
      setIsAuditing(false);
    }
  };

  // Knowledge Graph Trigger
  const fetchGraph = async (activeIntent?: UserIntent, activeWeights?: RankingWeights) => {
    try {
      setIsGraphLoading(true);
      const i = activeIntent || intent;
      const w = activeWeights || weights;
      const res = await fetch('/api/graph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: i, weights: w })
      }).then(r => r.json());

      if (res.graph) {
        setGraph(res.graph);
      }
    } catch (err) {
      console.error('Failed to fetch knowledge graph:', err);
    } finally {
      setIsGraphLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-300">
        <RefreshCw className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
        <h2 className="text-base font-bold text-white">Bootstrapping AlgoScape Engine...</h2>
        <p className="text-xs text-slate-500 mt-1">Connecting to Python 3.10 recommendation runtime</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Top Bar & Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        strategies={strategies}
        currentStrategy={currentStrategy}
        onSelectStrategy={handleSelectStrategy}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Compare Floating Banner if 2 items selected */}
        {selectedForCompare.length === 2 && !compareReport && (
          <div className="fixed bottom-6 right-6 z-40 bg-indigo-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
            <Scale className="w-5 h-5" />
            <span className="text-xs font-bold">2 Products Selected for Attribution</span>
            <button
              onClick={() => handleToggleCompare(selectedForCompare[0])}
              className="bg-white text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold hover:bg-slate-100 cursor-pointer"
            >
              Analyze Now
            </button>
          </div>
        )}

        {/* Tab Content Views */}
        {activeTab === 'discovery' && (
          <div>
            <IntentBar
              intent={intent}
              isLoading={isRanking}
              onSearch={(q) => executeSearch(q)}
            />

            {/* Results Grid Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  Ranked Recommendations ({rankedProducts.length} Evaluated Candidates)
                </h2>
              </div>
              <span className="text-xs text-slate-400">
                Strategy: <strong className="text-indigo-300">{currentStrategy?.name}</strong>
              </span>
            </div>

            {/* Scored Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rankedProducts.map((sp) => (
                <ProductCard
                  key={sp.product.id}
                  scoredProduct={sp}
                  onCompare={handleToggleCompare}
                  isSelectedForCompare={selectedForCompare.some(p => p.product.id === sp.product.id)}
                  onSelectInspect={handleInspectWhyRecommended}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ranking_lab' && weights && (
          <RankingLab
            weights={weights}
            onChangeWeights={handleChangeWeights}
            onResetWeights={handleResetWeights}
            rankedProducts={rankedProducts}
            intent={intent}
          />
        )}

        {activeTab === 'growth' && (
          <GrowthSimulatorView
            simulation={simulation}
            isRunning={isSimulating}
            onRunSimulation={(size) => fetchGrowthSimulation(undefined, undefined, undefined, size)}
            currentStrategy={currentStrategy}
          />
        )}

        {activeTab === 'fairness' && (
          <FairnessAuditView
            audits={audits}
            isLoading={isAuditing}
            onRerunAudits={() => fetchFairnessAudits()}
          />
        )}

        {activeTab === 'graph' && (
          <KnowledgeGraphView
            graph={graph}
            isLoading={isGraphLoading}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            products={products}
            merchants={merchants}
            categories={categories}
          />
        )}
      </main>

      {/* Deep Attribution Comparison Modal */}
      {compareReport && (
        <CompareModal
          report={compareReport}
          onClose={() => {
            setCompareReport(null);
            setSelectedForCompare([]);
          }}
        />
      )}
    </div>
  );
};

export default App;
