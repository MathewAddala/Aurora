import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Sun, Radio, Activity, Send, Sliders, Database, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function TelemetryView({ telemetryHistory, onIngestReading, currentUser }) {
  const [generated, setGenerated] = useState('14.2');
  const [consumed, setConsumed] = useState('3.8');
  const [irradiance, setIrradiance] = useState('880');

  const handleSubmit = (e) => {
    e.preventDefault();
    onIngestReading({
      prosumerId: currentUser?.prosumerId || 1,
      energyGenerated: parseFloat(generated),
      energyConsumed: parseFloat(consumed),
      solarIrradiance: parseFloat(irradiance)
    });
  };

  const chartData = [...telemetryHistory].reverse().map(item => ({
    time: new Date(item.recordedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    Generation: Number(item.energyGenerated),
    Consumption: Number(item.energyConsumed),
    Surplus: Number(item.netSurplus)
  }));

  return (
    <div className="space-y-6">
      
      {/* Telemetry Chart Panel */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-sky-500/15 gap-3">
          <div>
            <div className="flex items-center space-x-2.5">
              <Radio className="w-5 h-5 text-aurora-cyan animate-pulse" />
              <h2 className="text-base font-bold text-slate-100 tracking-wide">
                High-Frequency Solar Irradiance &amp; Telemetry Feed
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-sky-500/15 text-aurora-cyan border border-sky-400/25">
                TIMESERIES 1-SEC INTERVAL
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Streaming real-time microgrid sensor metrics for node {currentUser?.gridNodeId || 'NODE-ALPHA-SOLAR-01'}
            </p>
          </div>

          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="flex items-center space-x-1.5 text-aurora-cyan">
              <span className="w-2.5 h-2.5 rounded-full bg-aurora-cyan shadow-[0_0_6px_#00F0FF]"></span>
              <span>Photovoltaic (kWh)</span>
            </span>
            <span className="flex items-center space-x-1.5 text-sky-400">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_6px_#38BDF8]"></span>
              <span>Demand (kWh)</span>
            </span>
            <span className="flex items-center space-x-1.5 text-indigo-300">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_6px_#818CF8]"></span>
              <span>Net Surplus</span>
            </span>
          </div>
        </div>

        {/* Chart Viewport */}
        <div className="h-72 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="auroraGenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#00F0FF" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="auroraConGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#0F2152" opacity={0.6} />
              <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 10, fill: '#94A3B8' }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10, fill: '#94A3B8' }} unit=" kWh" />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: '#070F26', 
                  borderColor: 'rgba(56, 189, 248, 0.25)', 
                  borderRadius: '0.75rem', 
                  color: '#F8FAFC',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                  fontFamily: 'JetBrains Mono'
                }}
                itemStyle={{ fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="Generation" stroke="#00F0FF" strokeWidth={2.5} fillOpacity={1} fill="url(#auroraGenGrad)" />
              <Area type="monotone" dataKey="Consumption" stroke="#38BDF8" strokeWidth={2} fillOpacity={1} fill="url(#auroraConGrad)" />
              <Area type="monotone" dataKey="Surplus" stroke="#A5B4FC" strokeWidth={1.5} fill="none" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Detail Grid: Telemetry Ingestion Table & Edge Ingestion Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Telemetry Readings Table */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-sky-500/15">
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-aurora-cyan" />
              <h3 className="text-sm font-bold text-slate-200 tracking-wide">
                Telemetry Log Archive (<span className="font-mono text-xs text-sky-400">telemetry_readings</span>)
              </h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Schema Verified</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-aurora-900/70 text-slate-400 uppercase text-[10px] tracking-wider border-b border-sky-500/15 font-mono">
                <tr>
                  <th className="py-2.5 px-3">Reading ID</th>
                  <th className="py-2.5 px-3">Node ID</th>
                  <th className="py-2.5 px-3">Generation</th>
                  <th className="py-2.5 px-3">Consumption</th>
                  <th className="py-2.5 px-3">Surplus (Net)</th>
                  <th className="py-2.5 px-3">Solar Flux</th>
                  <th className="py-2.5 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-500/10 font-mono">
                {telemetryHistory.slice(0, 7).map((row) => {
                  const surplusNum = Number(row.netSurplus);
                  return (
                    <tr key={row.readingId} className="hover:bg-sky-500/5 transition">
                      <td className="py-2.5 px-3 text-slate-500 font-semibold">#{row.readingId}</td>
                      <td className="py-2.5 px-3 text-slate-200 font-medium">Node-0{row.prosumerId}</td>
                      <td className="py-2.5 px-3 text-aurora-cyan font-bold">{Number(row.energyGenerated).toFixed(2)} kWh</td>
                      <td className="py-2.5 px-3 text-sky-300 font-bold">{Number(row.energyConsumed).toFixed(2)} kWh</td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          surplusNum >= 0 
                            ? 'bg-aurora-cyan/10 text-aurora-cyan border border-aurora-cyan/20' 
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                          {surplusNum > 0 ? `+${surplusNum.toFixed(2)}` : surplusNum.toFixed(2)}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-400">{row.solarIrradiance} W/m²</td>
                      <td className="py-2.5 px-3 text-slate-400 text-[11px]">
                        {new Date(row.recordedAt).toLocaleTimeString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edge IoT Smart Meter Ingestion Form */}
        <div className="glass-panel p-5 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Sliders className="w-4 h-4 text-aurora-cyan" />
              <h3 className="text-sm font-bold text-slate-200 tracking-wide">
                Ingest Smart Meter Telemetry
              </h3>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Push IoT payload directly to the telemetry microservice ingestion pipeline:
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1 font-mono uppercase">
                  Generation Output (kWh)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={generated}
                  onChange={(e) => setGenerated(e.target.value)}
                  className="w-full glass-input rounded-xl px-3 py-2 text-aurora-cyan font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1 font-mono uppercase">
                  Household Load (kWh)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={consumed}
                  onChange={(e) => setConsumed(e.target.value)}
                  className="w-full glass-input rounded-xl px-3 py-2 text-sky-300 font-mono font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1 font-mono uppercase">
                  Solar Radiation Flux (W/m²)
                </label>
                <input
                  type="number"
                  value={irradiance}
                  onChange={(e) => setIrradiance(e.target.value)}
                  className="w-full glass-input rounded-xl px-3 py-2 text-slate-100 font-mono"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-aurora-btn text-aurora-950 font-extrabold text-xs tracking-wider uppercase flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Telemetry</span>
                </button>
              </div>
            </form>
          </div>

          <div className="mt-4 p-3 bg-aurora-950/70 rounded-xl border border-sky-500/15 text-[11px] text-slate-400 font-mono">
            <span className="text-aurora-cyan font-semibold">Surplus Derivation:</span> When Generation exceeds Demand, the Surplus Engine publishes excess power credits to the order book.
          </div>
        </div>

      </div>

    </div>
  );
}
