import React, { useState } from 'react';
import { Share2 } from 'lucide-react';
import { CommerceKnowledgeGraph, GraphNode } from '../types';

interface KnowledgeGraphProps {
  graph: CommerceKnowledgeGraph | null;
  isLoading: boolean;
}

export const KnowledgeGraphView: React.FC<KnowledgeGraphProps> = ({ graph, isLoading }) => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  if (isLoading || !graph) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
        <Share2 className="w-8 h-8 mx-auto mb-3 animate-spin text-indigo-400" />
        <p className="text-sm">Building multi-entity commerce knowledge graph...</p>
      </div>
    );
  }

  const filteredNodes = selectedType === 'all' 
    ? graph.nodes 
    : graph.nodes.filter(n => n.type.toLowerCase() === selectedType.toLowerCase());

  const getNodeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'user': return 'bg-pink-500/20 text-pink-300 border-pink-500/40';
      case 'intent': return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'product': return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
      case 'merchant': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'category': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'attribute': return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'strategy': return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default: return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Share2 className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">Commerce Knowledge Graph Explorer</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Heterogeneous graph topology linking query intent, categories, candidates, merchants, and specs into an explainable semantic subgraph.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Filter Entity:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-slate-800 text-xs font-semibold text-slate-200 rounded-xl px-3 py-2 border border-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="all">All ({graph.nodes.length} nodes)</option>
              <option value="product">Products</option>
              <option value="merchant">Merchants</option>
              <option value="attribute">Attributes</option>
              <option value="intent">Intent</option>
              <option value="category">Categories</option>
            </select>
          </div>
        </div>
      </div>

      {/* Graph Visual Explorer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node Cluster Panel */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 min-h-[400px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Graph Entity Nodes ({filteredNodes.length})
            </h3>
            <div className="text-[11px] text-slate-500">{graph.edges.length} Active Semantic Edges</div>
          </div>

          <div className="flex flex-wrap gap-2.5 max-h-[480px] overflow-y-auto p-1">
            {filteredNodes.map((node) => (
              <button
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all text-left flex items-center gap-2 cursor-pointer ${getNodeColor(node.type)} ${
                  selectedNode?.id === node.id ? 'ring-2 ring-indigo-400 shadow-lg' : 'hover:scale-[1.02]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-current"></span>
                <span className="truncate max-w-[200px]">{node.name}</span>
                <span className="text-[9px] uppercase opacity-70 px-1 py-0.5 rounded bg-black/20 font-bold">
                  {node.type}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Node Inspector & Relationships */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
            Entity Inspector
          </h3>

          {selectedNode ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold mb-2 border ${getNodeColor(selectedNode.type)}`}>
                  {selectedNode.type}
                </span>
                <h4 className="text-sm font-bold text-white mb-2">{selectedNode.name}</h4>
                <div className="text-xs text-slate-400 font-mono">ID: {selectedNode.id}</div>
                {selectedNode.metadata && Object.keys(selectedNode.metadata).length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-1 text-[11px]">
                    {Object.entries(selectedNode.metadata).map(([k, v]) => (
                      <div key={k} className="flex justify-between text-slate-400">
                        <span className="capitalize">{k}:</span>
                        <span className="text-slate-200 font-medium truncate max-w-[140px]">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Connected Relationships */}
              <div>
                <h5 className="text-xs font-semibold text-slate-300 mb-2">Connected Semantic Edges:</h5>
                <div className="space-y-1.5 max-h-56 overflow-y-auto">
                  {graph.edges
                    .filter(e => e.source === selectedNode.id || e.target === selectedNode.id)
                    .map((edge, eIdx) => (
                      <div key={eIdx} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-xs">
                        <div className="text-[10px] text-indigo-400 font-mono font-bold uppercase">
                          {edge.relationship}
                        </div>
                        <div className="text-slate-300 truncate text-[11px] mt-0.5">
                          {edge.source === selectedNode.id ? `➔ ${edge.target}` : `⬅ ${edge.source}`}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
              Click on any entity node on the left to inspect its graph connectivity, attributes, and relationships.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
