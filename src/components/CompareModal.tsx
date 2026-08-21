import React from 'react';
import { X, Trophy, Scale, CheckCircle2 } from 'lucide-react';
import { ComparisonReport } from '../types';

interface CompareModalProps {
  report: ComparisonReport | null;
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ report, onClose }) => {
  if (!report) return null;

  const { productA, productB, scoreDifference, verdictSummary, whyNotBExplanation, attributeDeltas } = report;

  const isAWinner = productA.finalScore >= productB.finalScore;
  const winner = isAWinner ? productA : productB;
  const runnerUp = isAWinner ? productB : productA;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Pairwise Explainability & Attribution</h2>
            <p className="text-xs text-slate-400">Mathematical breakdown: Why Rank #{winner.rank} beat Rank #{runnerUp.rank}</p>
          </div>
        </div>

        {/* Executive Winner Summary Card */}
        <div className="bg-gradient-to-r from-indigo-950/70 via-purple-950/50 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-500/30">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Advantage Winner</div>
                <div className="text-lg font-bold text-white">{winner.product.name}</div>
                <div className="text-xs text-slate-300">{winner.product.merchantName} • ₹{winner.product.price.toLocaleString()}</div>
              </div>
            </div>

            <div className="text-right sm:border-l sm:border-slate-800 sm:pl-6">
              <div className="text-2xl font-black text-emerald-400">+{Math.abs(scoreDifference)} pts</div>
              <div className="text-[11px] text-slate-400">Overall Score Advantage</div>
            </div>
          </div>

          {verdictSummary && (
            <p className="mt-4 text-xs text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
              {verdictSummary}
            </p>
          )}

          {whyNotBExplanation && (
            <p className="mt-2 text-xs text-amber-300/90 bg-amber-950/20 p-3 rounded-xl border border-amber-800/30 leading-relaxed">
              <strong>Attribution:</strong> {whyNotBExplanation}
            </p>
          )}
        </div>

        {/* 8-Dimension Signal Delta Breakdown Table */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Multi-Objective Signal Attribution Deltas:</h4>
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 text-[11px] font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Signal Dimension</th>
                  <th className="py-3 px-4">{productA.product.name.substring(0, 24)}...</th>
                  <th className="py-3 px-4">{productB.product.name.substring(0, 24)}...</th>
                  <th className="py-3 px-4 text-center">Advantage</th>
                  <th className="py-3 px-4 text-right">Spread Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {attributeDeltas && attributeDeltas.map((delta, idx) => {
                  const isPos = delta.delta > 0;
                  const isNeg = delta.delta < 0;
                  return (
                    <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3 px-4 font-medium text-slate-200">
                        {delta.label}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300">
                        {delta.scoreA.toFixed(1)}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300">
                        {delta.scoreB.toFixed(1)}
                      </td>
                      <td className="py-3 px-4 font-mono text-center text-slate-300">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          delta.winner === 'A' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800/40' :
                          delta.winner === 'B' ? 'bg-purple-950 text-purple-300 border border-purple-800/40' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          Winner {delta.winner}
                        </span>
                      </td>
                      <td className={`py-3 px-4 font-mono font-bold text-right ${
                        isPos ? 'text-emerald-400' : isNeg ? 'text-rose-400' : 'text-slate-500'
                      }`}>
                        {isPos ? `+${delta.delta.toFixed(1)}` : delta.delta.toFixed(1)} pts
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
