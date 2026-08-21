import React from 'react';
import { 
  Sparkles, 
  Sliders, 
  TrendingUp, 
  ShieldCheck, 
  Share2, 
  Layers, 
  Store, 
  Search,
  Cpu
} from 'lucide-react';
import { RankingStrategy } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  strategies: RankingStrategy[];
  currentStrategy: RankingStrategy | null;
  onSelectStrategy: (strat: RankingStrategy) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  strategies,
  currentStrategy,
  onSelectStrategy,
}) => {
  const tabs = [
    { id: 'discovery', label: 'AI Discovery & Ranking', icon: Sparkles },
    { id: 'ranking_lab', label: 'Ranking Lab & Scorer', icon: Sliders },
    { id: 'growth', label: 'Marketplace Growth Sim', icon: TrendingUp },
    { id: 'fairness', label: 'Fairness & Counterfactuals', icon: ShieldCheck },
    { id: 'graph', label: 'Commerce Graph', icon: Share2 },
    { id: 'catalog', label: 'Catalog & Merchants', icon: Layers },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-1 ring-white/20">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white tracking-tight">AlgoScape</span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Python 3.10 Engine
                </span>
              </div>
              <p className="text-xs text-slate-400 font-normal hidden sm:block">
                Explainable AI Discovery, Deterministic Ranking & Growth Lab
              </p>
            </div>
          </div>

          {/* Active Strategy Selector */}
          <div className="flex items-center gap-3">
            {strategies.length > 0 && currentStrategy && (
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1">
                <span className="text-xs text-slate-400 font-medium px-2 hidden md:inline">Strategy:</span>
                <select
                  value={currentStrategy.id}
                  onChange={(e) => {
                    const found = strategies.find(s => s.id === e.target.value);
                    if (found) onSelectStrategy(found);
                  }}
                  className="bg-slate-800/80 text-xs font-semibold text-indigo-300 rounded px-2.5 py-1.5 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                >
                  {strategies.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 overflow-x-auto py-2 scrollbar-none border-t border-slate-900/60">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm shadow-indigo-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
