import React, { useState } from 'react';
import { Layers, Store, Search, Tag, Star, DollarSign, Package, ShieldCheck, MapPin } from 'lucide-react';
import { Product, Merchant, Category } from '../types';

interface CatalogViewProps {
  products: Product[];
  merchants: Merchant[];
  categories: Category[];
}

export const CatalogView: React.FC<CatalogViewProps> = ({ products, merchants, categories }) => {
  const [selectedTab, setSelectedTab] = useState<'products' | 'merchants' | 'categories'>('products');
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
                          p.merchantName.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          p.brand.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Tab Switcher & Filter */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedTab('products')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTab === 'products'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Products ({products.length})
            </button>
            <button
              onClick={() => setSelectedTab('merchants')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTab === 'merchants'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Merchants ({merchants.length})
            </button>
            <button
              onClick={() => setSelectedTab('categories')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTab === 'categories'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Categories ({categories.length})
            </button>
          </div>

          {selectedTab === 'products' && (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search catalog or merchant..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none w-full sm:w-56"
              />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Content depending on Tab */}
      {selectedTab === 'products' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map(p => (
            <div key={p.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                  <span className="font-semibold text-indigo-400">{p.category}</span>
                  <span className="truncate max-w-[120px]">{p.merchantName}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 line-clamp-2 mb-2">{p.name}</h4>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-sm font-extrabold text-white">₹{p.price.toLocaleString()}</span>
                  <div className="flex items-center gap-1 text-[11px] text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{p.rating} ({p.reviewCount})</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800 flex justify-between">
                <span>Brand: <strong className="text-slate-300">{p.brand}</strong></span>
                <span>Trust SLA: <strong className="text-emerald-400">{p.merchantReliabilityScore}%</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTab === 'merchants' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {merchants.map(m => (
            <div key={m.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {m.tier}
                </span>
                <span className="text-xs text-slate-400">{m.badge}</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">{m.name}</h4>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-3">
                <MapPin className="w-3 h-3 text-slate-500" />
                <span>{m.location}</span>
                <span>• Est. {m.foundedYear}</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Reliability Score:</span>
                  <span className="font-mono text-emerald-400 font-bold">{m.reliabilityScore}/100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Settlement Speed:</span>
                  <span className="font-mono text-slate-300">{m.settlementSpeed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Products:</span>
                  <span className="font-mono text-slate-300">{m.productCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTab === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(c => (
            <div key={c.id} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5">
              <h4 className="text-sm font-bold text-white mb-1">{c.name}</h4>
              <p className="text-xs text-slate-400 mb-3">{c.description}</p>
              <div className="text-xs text-slate-400 mb-3">
                Average Price: <strong className="text-emerald-400 font-mono">₹{c.averagePrice?.toLocaleString()}</strong>
              </div>
              <div className="flex flex-wrap gap-1">
                {c.subcategories.map((sub, sIdx) => (
                  <span key={sIdx} className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800 text-[10px]">
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
