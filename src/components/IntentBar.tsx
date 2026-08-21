import React, { useState } from 'react';
import { Search, Sparkles, Tag, DollarSign, Target, AlertCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { UserIntent } from '../types';

interface IntentBarProps {
  intent: UserIntent | null;
  isLoading: boolean;
  onSearch: (query: string) => void;
}

const SAMPLE_QUERIES = [
  "Find affordable wireless headphones for travel under ₹5,000",
  "High performance gaming mechanical keyboard with RGB under ₹8,000",
  "Ergonomic mesh office chair for posture support under ₹12,000",
  "Smart 4K fitness smartwatch with GPS tracking under ₹6,500",
  "Stainless steel thermal insulated travel bottle under ₹1,500"
];

export const IntentBar: React.FC<IntentBarProps> = ({ intent, isLoading, onSearch }) => {
  const [query, setQuery] = useState(intent?.rawQuery || "Find affordable wireless headphones for travel under ₹5,000");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleSelectSample = (sample: string) => {
    setQuery(sample);
    onSearch(sample);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md mb-6">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2 mb-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your natural language shopping intent (e.g., 'wireless ANC headphones for flights under ₹5,000')..."
            className="w-full pl-10 pr-4 py-3 bg-slate-950/80 border border-slate-700/70 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
        >
          {isLoading ? (
            <RefreshCw className="w-4 h-4 animate-spin text-white" />
          ) : (
            <Sparkles className="w-4 h-4 text-amber-300" />
          )}
          <span>{isLoading ? 'Extracting Intent...' : 'Discover & Rank'}</span>
        </button>
      </form>

      {/* Quick Prompts */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
        <span className="text-slate-400 font-medium whitespace-nowrap mr-1">Quick Picks:</span>
        {SAMPLE_QUERIES.map((sample, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSelectSample(sample)}
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/50 transition-all whitespace-nowrap cursor-pointer text-[11px]"
          >
            {sample.length > 40 ? sample.substring(0, 38) + '...' : sample}
          </button>
        ))}
      </div>

      {/* Extracted Intent Preview */}
      {intent && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1 text-slate-400 font-semibold uppercase text-[10px] tracking-wider mr-1">
            <Target className="w-3 h-3 text-indigo-400" />
            <span>Extracted Intent:</span>
          </div>

          <span className="px-2.5 py-1 rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-800/40 font-medium">
            Category: <strong className="text-indigo-200">{intent.category}</strong>
          </span>

          {intent.subcategory && (
            <span className="px-2.5 py-1 rounded-md bg-purple-950/60 text-purple-300 border border-purple-800/40 font-medium">
              Subcategory: <strong className="text-purple-200">{intent.subcategory}</strong>
            </span>
          )}

          {intent.budgetMax > 0 && (
            <span className="px-2.5 py-1 rounded-md bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 font-medium">
              Budget Cap: <strong className="text-emerald-200">₹{intent.budgetMax.toLocaleString()}</strong>
            </span>
          )}

          {intent.purpose && (
            <span className="px-2.5 py-1 rounded-md bg-blue-950/60 text-blue-300 border border-blue-800/40 font-medium">
              Purpose: <strong className="text-blue-200">{intent.purpose}</strong>
            </span>
          )}

          {intent.priorities && intent.priorities.length > 0 && (
            <div className="flex items-center gap-1">
              {intent.priorities.map((p, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/40 text-[11px]">
                  ★ {p}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
