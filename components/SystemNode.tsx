
import React from 'react';
import { MeshComponent, NodeStatus } from '../types';

interface SystemNodeProps {
  node: MeshComponent;
}

const SystemNode: React.FC<SystemNodeProps> = ({ node }) => {
  const getStatusColor = (status: NodeStatus) => {
    switch (status) {
      case NodeStatus.ACTIVE: return 'bg-emerald-500';
      case NodeStatus.PROCESSING: return 'bg-blue-500 animate-pulse';
      case NodeStatus.IDLE: return 'bg-slate-500';
      case NodeStatus.ERROR: return 'bg-red-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 backdrop-blur-sm transition-all hover:border-blue-500/50">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-1">{node.acronym}</h3>
          <p className="text-sm font-semibold text-slate-200">{node.name}</p>
        </div>
        <div className={`h-2 w-2 rounded-full ${getStatusColor(node.status)} shadow-[0_0_8px_rgba(0,0,0,0.5)]`} />
      </div>
      
      <p className="text-xs text-slate-400 mb-4 h-8 overflow-hidden line-clamp-2">
        {node.description}
      </p>

      <div className="grid grid-cols-3 gap-2">
        <div className="text-center">
          <div className="text-[10px] text-slate-500 uppercase">Latency</div>
          <div className="text-xs font-mono text-slate-300">{node.metrics.latency}ms</div>
        </div>
        <div className="text-center border-x border-slate-800">
          <div className="text-[10px] text-slate-500 uppercase">Ops/s</div>
          <div className="text-xs font-mono text-slate-300">{node.metrics.throughput}</div>
        </div>
        <div className="text-center">
          <div className="text-[10px] text-slate-500 uppercase">Integrity</div>
          <div className="text-xs font-mono text-slate-300">{node.metrics.integrity}%</div>
        </div>
      </div>
    </div>
  );
};

export default SystemNode;
