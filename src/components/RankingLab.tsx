import React from 'react';
import { Sliders, RotateCcw, Zap } from 'lucide-react';
import { RankingWeights, ScoredProduct, UserIntent } from '../types';

interface RankingLabProps {
  weights: RankingWeights;
  onChangeWeights: (weights: RankingWeights) => void;
  onResetWeights: () => void;
  rankedProducts: ScoredProduct[];
  intent: UserIntent | null;
}

const SIGNAL_CONFIG: { key: keyof RankingWeights; label: string; description: string; color: string }[] = [
  {
    key: 'intentMatch',
    label: 'Intent & Goal Match',
    description: 'Category match, purpose alignment, and core intent keywords',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    key: 'semanticSimilarity',
    label: 'Semantic & Attribute Similarity',
    description: 'Feature specs, priority keywords, and preferred attributes',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    key: 'offerValue',
    label: 'Offer & Deal Value',
    description: 'Discount depth, active merchant promotions, and deal incentives',
    color: 'from-amber-500 to-orange-500'
  },
  {
    key: 'priceFit',
    label: 'Price & Budget Fit',
    description: 'Closeness to user budget sweet-spot and affordability',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    key: 'qualitySignal',
    label: 'Quality & Rating Score',
    description: 'Verified ratings, low return rate, and customer sentiment',
    color: 'from-purple-500 to-pink-500'
  },
  {
    key: 'popularity',
    label: 'Popularity & Sales Velocity',
    description: 'Historical clicks, conversion velocity, and demand volume',
    color: 'from-yellow-500 to-amber-600'
  },
  {
    key: 'recency',
    label: 'Catalog Freshness & Recency',
    description: 'New catalog edition, latest releases, and product freshness',
    color: 'from-rose-500 to-red-500'
  },
  {
    key: 'merchantReliability',
    label: 'Merchant Trust & SLA',
    description: 'Merchant fulfillment reliability, delivery speed, and dispute rate',
    color: 'from-violet-500 to-indigo-600'
  }
];

export const RankingLab: React.FC<RankingLabProps> = ({
  weights,
  onChangeWeights,
  onResetWeights,
  rankedProducts,
}) => {
  const handleSliderChange = (key: keyof RankingWeights, value: number) => {
    const updated = { ...weights, [key]: value };
    onChangeWeights(updated);
  };

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sliders className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">Interactive Ranking Formula Lab</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Tune multi-objective ranking weights in real-time. The Python 3.10 deterministic scoring engine re-calculates all products dynamically.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-xs text-slate-400">Total Weight: </span>
              <span className="text-xs font-mono font-bold text-emerald-400">
                {totalWeight.toFixed(0)}%
              </span>
            </div>
            <button
              onClick={onResetWeights}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of 8 Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SIGNAL_CONFIG.map(({ key, label, description }) => {
          const value = weights[key] ?? 0;
          return (
            <div key={key} className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-200">{label}</span>
                <span className="font-mono text-xs font-extrabold text-indigo-400 px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/40">
                  {Math.round(value)}%
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">{description}</p>
              <input
                type="range"
                min="0"
                max="60"
                step="1"
                value={value}
                onChange={(e) => handleSliderChange(key, parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          );
        })}
      </div>

      {/* Live Ranking Leaderboard Preview */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Real-time Top 5 Leaderboard under Custom Weights</span>
        </h3>

        <div className="space-y-2">
          {rankedProducts.slice(0, 5).map((sp) => (
            <div
              key={sp.product.id}
              className="flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-800/60 rounded-xl hover:border-indigo-500/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-lg bg-indigo-950 text-indigo-300 font-bold text-xs border border-indigo-800/50">
                  #{sp.rank}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{sp.product.name}</h4>
                  <div className="text-[10px] text-slate-400">
                    {sp.product.merchantName} • ₹{sp.product.price.toLocaleString()} • {sp.product.category}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] text-slate-400">Top Driver</div>
                  <div className="text-xs font-medium text-emerald-400">
                    {sp.topPositiveFactor || 'Intent Match'}
                  </div>
                </div>
                <div className="px-3 py-1 bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-mono font-bold">
                  {sp.finalScore} pts
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
