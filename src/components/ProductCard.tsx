import React from 'react';
import { Star, ShieldCheck, Zap, Scale, CheckCircle2, Award } from 'lucide-react';
import { ScoredProduct } from '../types';

interface ProductCardProps {
  scoredProduct: ScoredProduct;
  onCompare: (product: ScoredProduct) => void;
  isSelectedForCompare: boolean;
  onSelectInspect: (product: ScoredProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  scoredProduct,
  onCompare,
  isSelectedForCompare,
  onSelectInspect
}) => {
  const {
    product,
    finalScore = 0,
    matchPercentage = 0,
    rank = 1,
    featureContributions = [],
    topPositiveFactor,
    plainExplanation
  } = scoredProduct;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'from-emerald-500 to-teal-600 text-emerald-100';
    if (score >= 70) return 'from-indigo-500 to-blue-600 text-indigo-100';
    if (score >= 50) return 'from-amber-500 to-orange-600 text-amber-100';
    return 'from-rose-500 to-red-600 text-rose-100';
  };

  const getRankBadge = (rankNum: number) => {
    if (rankNum === 1) return 'bg-amber-400/20 text-amber-300 border-amber-400/40 ring-1 ring-amber-400/30';
    if (rankNum === 2) return 'bg-slate-300/20 text-slate-200 border-slate-300/40';
    if (rankNum === 3) return 'bg-amber-700/20 text-amber-500 border-amber-700/40';
    return 'bg-slate-800 text-slate-400 border-slate-700';
  };

  // Top 4 signal contributions to show in the mini breakdown
  const visibleContributions = featureContributions && featureContributions.length > 0 
    ? featureContributions.slice(0, 4) 
    : [];

  return (
    <div className={`relative bg-slate-900/70 border transition-all duration-200 rounded-2xl p-4 flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/5 group ${
      isSelectedForCompare ? 'border-indigo-500 ring-2 ring-indigo-500/30 bg-slate-900/90' : 'border-slate-800/80'
    }`}>
      {/* Header Info: Rank & Score */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold border ${getRankBadge(rank)}`}>
              #{rank}
            </span>
            <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
              <span>{product.merchantName}</span>
              {product.merchantReliabilityScore >= 90 && (
                <span title="Verified Trusted Merchant">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                </span>
              )}
              {product.discountPercentage >= 35 && (
                <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                  {Math.round(product.discountPercentage)}% Off
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className={`px-2.5 py-1 rounded-xl bg-gradient-to-r ${getScoreColor(finalScore)} font-bold text-xs shadow-sm flex items-center gap-1`}>
              <Zap className="w-3 h-3 fill-current" />
              <span>Score: {finalScore}</span>
            </div>
            <span className="text-[9px] text-slate-500 mt-0.5">{matchPercentage}% Match</span>
          </div>
        </div>

        {/* Product Title */}
        <h3 
          onClick={() => onSelectInspect(scoredProduct)}
          className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-2 cursor-pointer mb-2"
        >
          {product.name}
        </h3>

        {/* Price & Rating Row */}
        <div className="flex items-baseline justify-between mb-3 pb-3 border-b border-slate-800/60">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-extrabold text-white">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-500 text-[10px]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Mini Signal Contribution Breakdown */}
        {visibleContributions.length > 0 && (
          <div className="space-y-1.5 mb-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/50">
            <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider flex justify-between">
              <span>Top Signal Drivers</span>
              <span className="text-indigo-400 font-mono">Weighted Pts</span>
            </div>
            
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[10px]">
              {visibleContributions.map((fc) => (
                <div key={fc.featureKey} className="flex items-center justify-between">
                  <span className="text-slate-400 truncate max-w-[85px]">{fc.label}:</span>
                  <span className="font-mono text-slate-200 font-medium">+{fc.weightedPoints.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Attribution Driver or Plain Explanation Note */}
        {topPositiveFactor && (
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
            <span className="line-clamp-1">Driver: {topPositiveFactor}</span>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60 mt-auto">
        <button
          type="button"
          onClick={() => onSelectInspect(scoredProduct)}
          className="flex-1 py-1.5 px-3 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-xs font-medium text-slate-200 hover:text-white transition-all text-center cursor-pointer"
        >
          Why Recommended
        </button>
        <button
          type="button"
          onClick={() => onCompare(scoredProduct)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
            isSelectedForCompare
              ? 'bg-indigo-600 text-white'
              : 'bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20 border border-indigo-500/20'
          }`}
        >
          <Scale className="w-3 h-3" />
          <span>{isSelectedForCompare ? 'Selected' : 'Compare'}</span>
        </button>
      </div>
    </div>
  );
};
