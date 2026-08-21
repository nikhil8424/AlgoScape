import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle } from 'lucide-react';
import { CounterfactualTestResult } from '../types';

interface FairnessAuditProps {
  audits: CounterfactualTestResult[];
  isLoading: boolean;
  onRerunAudits: () => void;
}

export const FairnessAuditView: React.FC<FairnessAuditProps> = ({ audits, isLoading, onRerunAudits }) => {
  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">Algorithmic Fairness & Counterfactual Sensitivity Audits</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Evaluates ranking system robustness by systematically perturbing isolated parameters (budget elasticity, urgent delivery requirements, and specific feature priorities) to detect unintended merchant bias or ranking volatility.
            </p>
          </div>

          <button
            onClick={onRerunAudits}
            disabled={isLoading}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? 'Auditing...' : 'Run Audit Suite'}
          </button>
        </div>
      </div>

      {/* Audit Scenarios List */}
      <div className="space-y-4">
        {audits.map((audit) => (
          <div key={audit.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{audit.testName}</h3>
                  {audit.disparitySignalDetected ? (
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                      <AlertTriangle className="w-3 h-3" />
                      Disparity Detected
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      <CheckCircle className="w-3 h-3" />
                      Robust & Stable
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">{audit.description}</p>
              </div>

              {/* Metrics Pills */}
              <div className="flex items-center gap-2 text-xs">
                <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-500">Avg Rank Shift</div>
                  <div className="font-mono font-bold text-indigo-300">
                    ±{audit.disparityMetrics?.avgRankShift?.toFixed(1) || 0} pos
                  </div>
                </div>

                <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-center">
                  <div className="text-[10px] text-slate-500">Max Rank Shift</div>
                  <div className="font-mono font-bold text-purple-300">
                    {audit.disparityMetrics?.maxRankShift || 0} pos
                  </div>
                </div>
              </div>
            </div>

            {/* Verdict Box */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 mb-4 text-xs text-slate-300 leading-relaxed">
              <strong className="text-indigo-400">Audit Verdict:</strong> {audit.auditVerdict}
            </div>

            {/* Product Rank Shift Deltas */}
            {audit.rankDeltas && audit.rankDeltas.length > 0 && (
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Observed Candidate Displacements:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {audit.rankDeltas.slice(0, 6).map((delta, dIdx) => (
                    <div key={dIdx} className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/50 text-xs">
                      <div className="font-semibold text-slate-200 truncate mb-1">{delta.productName}</div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">{delta.merchantName}</span>
                        <span className={`font-mono font-bold ${
                          delta.rankShift > 0 ? 'text-emerald-400' : delta.rankShift < 0 ? 'text-rose-400' : 'text-slate-400'
                        }`}>
                          Rank #{delta.baselineRank} ➔ #{delta.counterfactualRank} ({delta.rankShift > 0 ? `+${delta.rankShift}` : delta.rankShift})
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
