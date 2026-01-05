
import React, { useState } from 'react';
import { SYSTEM_COMPONENTS, MOCK_CASES } from './constants';
import { NodeStatus } from './types';
import SystemNode from './components/SystemNode';
import MeshVisualization from './components/MeshVisualization';
import BriefingPanel from './components/BriefingPanel';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'verification' | 'logs'>('overview');

  const metadataSummary = `
    COMPONENTS:
    - ALICE: ${SYSTEM_COMPONENTS.find(c => c.id === 'alice')?.description}
    - LUMOS: ${SYSTEM_COMPONENTS.find(c => c.id === 'lumos')?.description}
    - ECHO: ${SYSTEM_COMPONENTS.find(c => c.id === 'echo')?.description}
    - NEXUS: ${SYSTEM_COMPONENTS.find(c => c.id === 'nexus')?.description}
    SYSTEM STATUS: All units reporting nominal operation. Verifier mesh operational at 99.9% integrity.
  `;

  return (
    <div className="min-h-screen mesh-gradient flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-100">VERIFIER MESH</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-bold opacity-80">Child Safety Command Center</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 bg-slate-950/50 p-1 rounded-lg border border-slate-800">
            {['overview', 'verification', 'logs'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-mono">NODE: US-WEST-1</span>
             </div>
             <button className="bg-blue-600/10 border border-blue-500/50 text-blue-400 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition-all">
               DEPLOY MESH
             </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] mx-auto w-full p-6 grid grid-cols-12 gap-6">
        {/* Left Column: System Status */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SYSTEM_COMPONENTS.map(node => (
              <SystemNode key={node.id} node={node} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                <MeshVisualization />
            </div>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 flex flex-col justify-center items-center text-center">
                <div className="relative mb-4">
                    <svg className="w-24 h-24 transform -rotate-90">
                        <circle cx="48" cy="48" r="40" stroke="#1e293b" strokeWidth="8" fill="none" />
                        <circle cx="48" cy="48" r="40" stroke="#3b82f6" strokeWidth="8" strokeDasharray="251" strokeDashoffset="25" fill="none" className="transition-all duration-1000" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold text-white">
                        90%
                    </div>
                </div>
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide">Ethics Manifold</h3>
                <p className="text-[10px] text-slate-500 mt-1">Consensus reached across 24 nodes</p>
            </div>
          </div>

          <div className="bg-slate-900/30 border border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 bg-slate-800/20 flex justify-between items-center">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">Live Verification Queue</h2>
              <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-bold">3 ACTIVE CASES</span>
            </div>
            <div className="divide-y divide-slate-800">
              {MOCK_CASES.map(item => (
                <div key={item.id} className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={`w-1 h-10 rounded-full ${
                      item.riskLevel === 'CRITICAL' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' :
                      item.riskLevel === 'HIGH' ? 'bg-orange-500' : 'bg-emerald-500'
                    }`} />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-400">{item.id}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                           item.riskLevel === 'CRITICAL' ? 'bg-red-500/10 text-red-500' :
                           item.riskLevel === 'HIGH' ? 'bg-orange-500/10 text-orange-500' : 'bg-emerald-500/10 text-emerald-500'
                        }`}>{item.riskLevel}</span>
                      </div>
                      <div className="text-sm text-slate-100 font-medium">Source: {item.source}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                     <div className="hidden md:flex gap-4 text-[10px] font-mono uppercase">
                        <div className="text-slate-500">Ethics: <span className="text-slate-300">{Math.round(item.manifolds.ethics * 100)}%</span></div>
                        <div className="text-slate-500">Causal: <span className="text-slate-300">{Math.round(item.manifolds.causality * 100)}%</span></div>
                     </div>
                     <button className="opacity-0 group-hover:opacity-100 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold rounded transition-all">
                        REVIEW CASE
                     </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Briefing & Actions */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <BriefingPanel metadataString={metadataSummary} />

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-4">Quick Deploy (Acceleration)</h3>
            <div className="space-y-3">
              <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                 DOWNLOAD MESH BUNDLE (.tar.gz)
              </button>
              <button className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 px-4 rounded-xl text-sm transition-all border border-slate-700 flex items-center justify-center gap-2">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                 GENERATE ADVOCATE DEMO
              </button>
            </div>
            <p className="mt-4 text-[10px] text-slate-500 text-center uppercase tracking-tighter">1 Download = 1 Child Case Processed</p>
          </div>

          <div className="bg-blue-900/20 border border-blue-500/20 rounded-xl p-6">
             <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <h4 className="text-xs font-bold text-blue-300 uppercase">Mesh Integrity Note</h4>
             </div>
             <p className="text-xs text-blue-100/70 leading-relaxed italic">
                "The Verifier operates on a principle of temporal consistency. Each case processed strengthens the ethics manifold for future generations."
             </p>
          </div>
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="bg-slate-950 border-t border-slate-800 px-6 py-2 flex justify-between items-center text-[10px] text-slate-500 font-mono">
        <div className="flex gap-4">
          <span>UPTIME: 1,422 HOURS</span>
          <span>LATENCY: 4MS AVG</span>
          <span>NODES: 124 ONLINE</span>
        </div>
        <div className="flex gap-4">
          <span className="text-blue-500">SYSTEM: STABLE</span>
          <span>V3.1.2-STABLE</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
