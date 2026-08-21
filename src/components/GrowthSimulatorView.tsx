import React, { useState } from 'react';
import { TrendingUp, Play, PieChart, RefreshCw } from 'lucide-react';
import { StrategySimulationResult, RankingStrategy } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface GrowthSimulatorProps {
  simulation: StrategySimulationResult | null;
  isRunning: boolean;
  onRunSimulation: (sampleSize: number) => void;
  currentStrategy: RankingStrategy | null;
}

export const GrowthSimulatorView: React.FC<GrowthSimulatorProps> = ({
  simulation,
  isRunning,
  onRunSimulation,
  currentStrategy
}) => {
  const [sessions, setSessions] = useState<number>(1000);

  return (
    <div className="space-y-6">
      {/* Top Controller */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">Marketplace Growth & Economics Simulator</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Monte Carlo stochastic session engine evaluating Conversion Proxy, AOV, Gini concentration index, and merchant exposure distribution under strategy: <span className="text-indigo-400 font-semibold">{currentStrategy?.name || 'Balanced'}</span>.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={sessions}
              onChange={(e) => setSessions(parseInt(e.target.value))}
              className="bg-slate-800 text-xs font-semibold text-slate-200 rounded-xl px-3 py-2.5 border border-slate-700 focus:outline-none"
            >
              <option value={250}>250 Sessions</option>
              <option value={500}>500 Sessions</option>
              <option value={1000}>1,000 Sessions (Standard)</option>
              <option value={2500}>2,500 Sessions (Deep)</option>
            </select>

            <button
              onClick={() => onRunSimulation(sessions)}
              disabled={isRunning}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-emerald-500/20 disabled:opacity-50 cursor-pointer"
            >
              {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isRunning ? 'Running Monte Carlo...' : 'Run Simulation'}</span>
            </button>
          </div>
        </div>
      </div>

      {simulation && simulation.metrics && (
        <>
          {/* Key Metric Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
              <div className="text-xs text-slate-400 mb-1">Average Order Value (AOV)</div>
              <div className="text-xl font-extrabold text-white">₹{simulation.metrics.averageOrderValue.toLocaleString()}</div>
              <div className="text-[10px] text-emerald-400 mt-1">
                Avg Rec Score: {simulation.metrics.averageRecommendationScore}/100
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
              <div className="text-xs text-slate-400 mb-1">Conversion Proxy Rate</div>
              <div className="text-xl font-extrabold text-indigo-400">
                {simulation.metrics.conversionProxyRate.toFixed(1)}%
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                CTR Proxy: {simulation.metrics.clickThroughProxy.toFixed(1)}% ({simulation.metrics.totalInteractions} sessions)
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
              <div className="text-xs text-slate-400 mb-1">Gini Concentration Index</div>
              <div className={`text-xl font-extrabold ${simulation.metrics.giniConcentrationIndex < 0.65 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {simulation.metrics.giniConcentrationIndex.toFixed(3)}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                {simulation.metrics.giniConcentrationIndex < 0.65 ? 'Healthy Distributed Market' : 'High Top-Merchant Concentration'}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
              <div className="text-xs text-slate-400 mb-1">Catalog Coverage</div>
              <div className="text-xl font-extrabold text-purple-400">
                {simulation.metrics.catalogCoveragePercent.toFixed(1)}%
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                Merchant Coverage: {simulation.metrics.merchantCoveragePercent.toFixed(1)}%
              </div>
            </div>
          </div>

          {/* Merchant Impression Share Chart */}
          {simulation.merchantVisibility && simulation.merchantVisibility.length > 0 && (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-indigo-400" />
                <span>Merchant Impression Share % Across Network</span>
              </h3>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={simulation.merchantVisibility} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="merchantName" stroke="#64748b" tick={{ fontSize: 10 }} interval={0} angle={-25} textAnchor="end" />
                    <YAxis stroke="#64748b" tick={{ fontSize: 10 }} unit="%" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
                      formatter={(value: any) => [`${value}%`, 'Impression Share']}
                    />
                    <Bar dataKey="impressionShare" fill="#6366f1" radius={[4, 4, 0, 0]} name="Impression Share %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
