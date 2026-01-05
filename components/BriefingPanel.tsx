
import React, { useState, useEffect } from 'react';
import { generateAdvocateBriefing } from '../services/gemini';

interface BriefingPanelProps {
  metadataString: string;
}

const BriefingPanel: React.FC<BriefingPanelProps> = ({ metadataString }) => {
  const [briefing, setBriefing] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchBriefing = async () => {
    setLoading(true);
    const result = await generateAdvocateBriefing(metadataString);
    setBriefing(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchBriefing();
  }, [metadataString]);

  return (
    <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full -mr-16 -mt-16" />
      
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-blue-500/20 rounded-lg">
            <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-slate-100">Advocate Briefing</h2>
        </div>
        <button 
          onClick={fetchBriefing}
          disabled={loading}
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors uppercase font-bold"
        >
          {loading ? 'Analyzing...' : 'Refresh Intel'}
        </button>
      </div>

      <div className="prose prose-invert prose-sm max-w-none">
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-slate-800 rounded w-3/4" />
            <div className="h-4 bg-slate-800 rounded w-full" />
            <div className="h-4 bg-slate-800 rounded w-5/6" />
            <div className="h-4 bg-slate-800 rounded w-1/2" />
          </div>
        ) : (
          <div className="text-slate-300 leading-relaxed whitespace-pre-line text-sm">
            {briefing || "Waiting for system telemetry..."}
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between">
        <div className="flex gap-4">
            <div className="text-[10px] text-slate-500">
                MODEL: <span className="text-blue-400">GEMINI-3-FLASH</span>
            </div>
            <div className="text-[10px] text-slate-500">
                SECURITY: <span className="text-emerald-500">L4 ENCRYPTION</span>
            </div>
        </div>
        <div className="text-[10px] text-blue-400/50 italic">
            Authorized access only.
        </div>
      </div>
    </div>
  );
};

export default BriefingPanel;
