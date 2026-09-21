import React, { useState } from 'react';
import { X, Zap, Sun, Play, ShieldAlert, CheckCircle2, Cpu, Activity } from 'lucide-react';

export default function DemoSimulationModal({ isOpen, onClose, onTriggerSpike, onTriggerSurplus, onAutomatedTradeDemo }) {
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  const handleAction = async (title, actionFn) => {
    setStatusMsg(`Dispatching: ${title}...`);
    await actionFn();
    setStatusMsg(`State Updated: ${title} executed successfully.`);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-aurora-950/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-lg p-6 rounded-3xl border border-sky-500/30 bg-aurora-900 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-aurora-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-5 pb-3 border-b border-sky-500/15">
          <div className="p-2.5 bg-sky-500/15 text-aurora-cyan rounded-2xl border border-sky-400/20 shadow-aurora-sm">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 tracking-wide">Live Presentation Simulation Controller</h2>
            <p className="text-xs text-slate-400 font-mono">Real-time IoT disturbance and automated market clearing</p>
          </div>
        </div>

        {statusMsg && (
          <div className="mb-4 p-3 rounded-xl bg-sky-500/10 border border-aurora-cyan/30 text-aurora-cyan text-xs font-mono flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-aurora-cyan flex-shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Simulation Scenario Triggers */}
        <div className="space-y-3 text-xs">
          
          {/* 1. Demand Spike */}
          <div className="p-4 bg-aurora-950/80 border border-sky-500/15 rounded-2xl flex items-center justify-between hover:border-sky-400/40 transition">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-sky-500/15 text-sky-400 rounded-xl border border-sky-400/20">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-slate-200">Inject Consumer Demand Spike</h4>
                <p className="text-[11px] text-slate-400 font-mono">Forces commercial node to pull 16.5 kWh instantaneous load</p>
              </div>
            </div>
            <button
              onClick={() => handleAction('Consumer Demand Spike', () => onTriggerSpike(2, 16.5))}
              className="px-3.5 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-400/30 font-bold font-mono text-xs transition"
            >
              Trigger
            </button>
          </div>

          {/* 2. Solar Surge */}
          <div className="p-4 bg-aurora-950/80 border border-sky-500/15 rounded-2xl flex items-center justify-between hover:border-aurora-cyan/40 transition">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-aurora-cyan/15 text-aurora-cyan rounded-xl border border-aurora-cyan/20">
                <Sun className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-slate-200">Inject Solar Surplus Surge</h4>
                <p className="text-[11px] text-slate-400 font-mono">Spikes rooftop generation array output to 22.0 kWh</p>
              </div>
            </div>
            <button
              onClick={() => handleAction('Solar Surplus Surge', () => onTriggerSurplus(1, 22.0))}
              className="px-3.5 py-1.5 rounded-xl bg-aurora-cyan/15 hover:bg-aurora-cyan/25 text-aurora-cyan border border-aurora-cyan/30 font-bold font-mono text-xs transition"
            >
              Trigger
            </button>
          </div>

          {/* 3. Autonomous Double Auction & Blockchain Settlement */}
          <div className="p-4 bg-aurora-950/80 border border-sky-500/15 rounded-2xl flex items-center justify-between hover:border-aurora-cyan/50 transition">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-indigo-500/15 text-indigo-300 rounded-xl border border-indigo-400/20">
                <Play className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-slate-200">Autonomous Clearing &amp; Ledger Mining</h4>
                <p className="text-[11px] text-slate-400 font-mono">Submits order, clears at midpoint, and mines SHA-256 block</p>
              </div>
            </div>
            <button
              onClick={() => handleAction('Autonomous Peer Trade & Block Mine', onAutomatedTradeDemo)}
              className="px-3.5 py-1.5 rounded-xl bg-aurora-btn text-aurora-950 font-extrabold font-mono text-xs"
            >
              Execute
            </button>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-sky-500/15 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-aurora-950/80 hover:bg-aurora-800 text-slate-400 rounded-xl text-xs font-semibold font-mono transition"
          >
            Close Controller
          </button>
        </div>

      </div>
    </div>
  );
}
