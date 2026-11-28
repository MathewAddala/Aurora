import React from 'react';
import { Activity, Sun, Zap, Server, RefreshCw } from 'lucide-react';

export default function MicrogridMap({ gridAggregate, onRefresh, latestTrade, prosumers, trades = [], orderBook = {} }) {
  const isSurplus = (gridAggregate?.netGridBalanceKwh || 0) >= 0;

  // Dynamic calculations for Node 1: Sasank (Seller / Prosumer #2)
  const sasankTrades = trades.filter(t => Number(t.sellerId) === 2);
  const sasankSold = sasankTrades.reduce((sum, t) => sum + (Number(t.energyAmount) || 0), 0);
  const sasankGen = gridAggregate?.totalGenerationKwh != null ? Number(gridAggregate.totalGenerationKwh) : 14.5;
  const sasankLoad = 3.2;
  const sasankNetSurplus = Math.max(0, sasankGen - sasankLoad);
  const sasankRemSurplus = Math.max(0, sasankNetSurplus - sasankSold);

  // Dynamic calculations for Node 2: Vijay (Buyer / Consumer #3)
  const vijayTrades = trades.filter(t => Number(t.buyerId) === 3);
  const vijayReceived = vijayTrades.reduce((sum, t) => sum + (Number(t.energyAmount) || 0), 0);
  const vijayDemand = gridAggregate?.totalConsumptionKwh != null ? Number(gridAggregate.totalConsumptionKwh) : 10.4;
  const vijayRemDeficit = Math.max(0, vijayDemand - vijayReceived);

  return (
    <div className="space-y-5">
      
      {/* Top Telemetry KPI Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Total Photovoltaic Generation */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-neutral-400 tracking-wider uppercase font-mono">
              Microgrid Generation
            </span>
            <div className="p-1.5 rounded-lg bg-neutral-900 text-[#00A3FF]">
              <Sun className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-semibold font-mono text-white tracking-tight">
              {gridAggregate?.totalGenerationKwh || '0.00'}
            </span>
            <span className="text-xs text-neutral-400 font-mono">kWh</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] border-t border-neutral-800/60 pt-2 font-mono text-neutral-500">
            <span>Array Yield: 94.8%</span>
            <span>1000 W/m²</span>
          </div>
        </div>

        {/* Aggregated Consumer Load */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-neutral-400 tracking-wider uppercase font-mono">
              Aggregated Demand
            </span>
            <div className="p-1.5 rounded-lg bg-neutral-900 text-[#00A3FF]">
              <Zap className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-semibold font-mono text-white tracking-tight">
              {gridAggregate?.totalConsumptionKwh || '0.00'}
            </span>
            <span className="text-xs text-neutral-400 font-mono">kWh</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] border-t border-neutral-800/60 pt-2 font-mono text-neutral-500">
            <span>Active Feed</span>
            <span>Residential Pull</span>
          </div>
        </div>

        {/* Net System Balance */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-neutral-400 tracking-wider uppercase font-mono">
              Net Power Balance
            </span>
            <div className="p-1.5 rounded-lg bg-neutral-900 text-[#00A3FF]">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-semibold font-mono text-white tracking-tight">
              {gridAggregate?.netGridBalanceKwh > 0 ? `+${gridAggregate?.netGridBalanceKwh}` : gridAggregate?.netGridBalanceKwh || '0.00'}
            </span>
            <span className="text-xs text-neutral-400 font-mono">kWh</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] border-t border-neutral-800/60 pt-2 font-mono text-neutral-500">
            <span>State: {gridAggregate?.gridStatus || 'STABLE'}</span>
            <span>Self-Sustaining</span>
          </div>
        </div>

        {/* Synchronization Telemetry Nodes */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-neutral-400 tracking-wider uppercase font-mono">
              Active Nodes
            </span>
            <div className="p-1.5 rounded-lg bg-neutral-900 text-[#00A3FF]">
              <Server className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5 flex items-baseline space-x-2">
            <span className="text-2xl font-semibold font-mono text-white tracking-tight">
              {gridAggregate?.activeReportingNodes || 3}
            </span>
            <span className="text-xs text-neutral-400 font-mono">Online</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] border-t border-neutral-800/60 pt-2 font-mono text-neutral-500">
            <span>50.00 Hz Sync</span>
            <span>230.2 V</span>
          </div>
        </div>

      </div>

      {/* Interactive Microgrid Circuit Canvas */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 pb-4 border-b border-neutral-800/60 gap-2">
          <div>
            <div className="flex items-center space-x-2.5">
              <h2 className="text-sm font-semibold text-white tracking-tight">
                Microgrid Bus Distribution &amp; Virtual Power Circuit
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-300 border border-neutral-800">
                IEEE 2030.5
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Real-time peer-to-peer energy dispatch vectors between distributed generation units and active load bus
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onRefresh}
              className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 transition"
              title="Poll Bus Sensors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Visual Schematic Diagram */}
        <div className="relative w-full h-[380px] rounded-xl bg-black border border-neutral-800/80 overflow-hidden flex items-center justify-center">
          
          {/* Animated SVG Bus Traces */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <line x1="22%" y1="30%" x2="50%" y2="50%" stroke="#262626" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="78%" y1="30%" x2="50%" y2="50%" stroke="#262626" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="22%" y1="30%" x2="78%" y2="30%" stroke="#00A3FF" strokeWidth="2" strokeDasharray="6 3" />
          </svg>

          {/* Center: Substation (Mathew) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center">
            <div className="w-20 h-20 rounded-xl bg-[#141414] border border-neutral-700 p-2 flex flex-col items-center justify-center shadow-lg">
              <Server className="w-6 h-6 text-[#00A3FF] mb-1" />
              <span className="text-[10px] font-semibold font-mono text-white">SUBSTATION</span>
              <span className="text-[9px] text-neutral-400 font-mono">11 kV / 415 V</span>
            </div>
            <div className="mt-2 px-2.5 py-0.5 bg-neutral-900 border border-neutral-800 rounded-md text-[9px] font-mono text-neutral-300">
              NODE-SUBSTATION-00 • Mathew
            </div>
          </div>

          {/* Node 1: Sasank (Seller) */}
          <div className="absolute top-[14%] left-[10%] sm:left-[16%] z-20 text-center">
            <div className="w-16 h-16 rounded-xl bg-[#141414] border border-neutral-700 p-2 flex flex-col items-center justify-center shadow-lg">
              <Sun className="w-5 h-5 text-[#00A3FF]" />
              <span className="text-[9px] font-mono text-neutral-300 mt-1">NODE-01</span>
            </div>
            <div className="mt-2 bg-[#141414] p-2.5 rounded-lg text-left border border-neutral-800 min-w-[130px]">
              <p className="text-xs font-semibold text-white">Sasank (Seller)</p>
              <p className="text-[11px] font-mono text-emerald-400 font-medium">+{sasankRemSurplus.toFixed(1)} kWh Rem. Surplus</p>
              <span className="text-[10px] font-mono text-neutral-400 block">Sold: {sasankSold.toFixed(1)} kWh</span>
              <span className="text-[9px] font-mono text-neutral-500 block">Gen: {sasankGen.toFixed(1)} • Load: {sasankLoad.toFixed(1)}</span>
            </div>
          </div>

          {/* Node 2: Vijay (Buyer) */}
          <div className="absolute top-[14%] right-[10%] sm:right-[16%] z-20 text-center">
            <div className="w-16 h-16 rounded-xl bg-[#141414] border border-neutral-700 p-2 flex flex-col items-center justify-center shadow-lg">
              <Zap className="w-5 h-5 text-[#00A3FF]" />
              <span className="text-[9px] font-mono text-neutral-300 mt-1">NODE-02</span>
            </div>
            <div className="mt-2 bg-[#141414] p-2.5 rounded-lg text-left border border-neutral-800 min-w-[130px]">
              <p className="text-xs font-semibold text-white">Vijay (Buyer)</p>
              <p className="text-[11px] font-mono text-amber-400 font-medium">-{vijayRemDeficit.toFixed(1)} kWh Rem. Deficit</p>
              <span className="text-[10px] font-mono text-neutral-400 block">Received: {vijayReceived.toFixed(1)} kWh</span>
              <span className="text-[9px] font-mono text-neutral-500 block">Demand: {vijayDemand.toFixed(1)} kWh</span>
            </div>
          </div>

          {/* Dispatch Tag */}
          <div className="absolute top-[23%] left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full text-[11px] font-mono text-white flex items-center space-x-1.5 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3FF]"></span>
            <span>
              Direct P2P: Sasank ➔ Vijay @ ${latestTrade?.clearingPrice ? Number(latestTrade.clearingPrice).toFixed(4) : '0.1500'}/kWh
            </span>
          </div>

        </div>

        {/* Technical Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-neutral-400 border-t border-neutral-800/60 pt-3">
          <div className="flex items-center space-x-4 font-mono text-[10px]">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00A3FF]"></span>
              <span>Photovoltaic Solar Node</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-neutral-400"></span>
              <span>Consumer Demand Node</span>
            </span>
          </div>

          <span className="text-[10px] font-mono text-neutral-500">
            Node Authentication: SHA-256 Verified
          </span>
        </div>

      </div>

    </div>
  );
}
