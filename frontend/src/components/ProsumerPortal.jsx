import React, { useState, useEffect } from 'react';
import { Sun, Radio, Plus, Wallet, ArrowUpRight, Send, Layers } from 'lucide-react';
import { api } from '../services/api';

export default function ProsumerPortal({ currentUser }) {
  const [profile, setProfile] = useState(currentUser);
  const [telemetry, setTelemetry] = useState(null);
  const [orders, setOrders] = useState([]);
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);

  // Meter Reading Input Form state
  const [meterGen, setMeterGen] = useState('20.0');
  const [meterCon, setMeterCon] = useState('4.0');
  const [meterIrradiance, setMeterIrradiance] = useState('890');
  const [meterMsg, setMeterMsg] = useState('');

  // Order Listing Form state
  const [sellAmount, setSellAmount] = useState('6.0');
  const [sellPrice, setSellPrice] = useState('1.0000');
  const [orderMsg, setOrderMsg] = useState('');

  const loadProsumerData = async () => {
    if (!currentUser) return;
    try {
      const [latestReading, orderBook, allTrades, userProfile] = await Promise.all([
        api.getTelemetryLatest(currentUser.prosumerId).catch(() => null),
        api.getOrderBook().catch(() => ({ sellOrders: [], buyOrders: [] })),
        api.getAllTrades().catch(() => []),
        api.getProsumerById(currentUser.prosumerId).catch(() => null)
      ]);

      if (latestReading) {
        setTelemetry(latestReading);
      }
      if (userProfile) {
        setProfile(userProfile);
      }
      
      // Filter orders placed by this prosumer
      const myOrders = (orderBook?.sellOrders || []).filter(o => Number(o.prosumerId) === Number(currentUser.prosumerId));
      setOrders(myOrders);

      // Filter trades where this prosumer is the seller
      const myTrades = (allTrades || []).filter(t => Number(t.sellerId) === Number(currentUser.prosumerId));
      setTrades(myTrades);
    } catch (e) {
      console.error('Error loading prosumer portal data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProsumerData();
    const interval = setInterval(loadProsumerData, 5000);
    return () => clearInterval(interval);
  }, [currentUser?.prosumerId]);

  const handleIngestMeterReading = async (e) => {
    e.preventDefault();
    setMeterMsg('');
    try {
      const saved = await api.ingestReading({
        prosumerId: currentUser.prosumerId,
        energyGenerated: parseFloat(meterGen),
        energyConsumed: parseFloat(meterCon),
        solarIrradiance: parseFloat(meterIrradiance)
      });
      if (saved) {
        setTelemetry(saved);
      }
      setMeterMsg('Smart meter reading ingested and recorded into database.');
      await loadProsumerData();
      setTimeout(() => setMeterMsg(''), 4000);
    } catch (err) {
      setMeterMsg('Failed to record meter reading: ' + (err.message || 'Error'));
    }
  };

  const handleCreateSellListing = async (e) => {
    e.preventDefault();
    setOrderMsg('');
    try {
      await api.placeOrder({
        prosumerId: currentUser.prosumerId,
        orderType: 'SELL_SURPLUS',
        energyAmount: parseFloat(sellAmount),
        pricePerKwh: parseFloat(sellPrice)
      });
      setOrderMsg('Surplus energy listing published to the microgrid order book.');
      await loadProsumerData();
      setTimeout(() => setOrderMsg(''), 4000);
    } catch (err) {
      setOrderMsg('Failed to publish order: ' + (err.message || 'Error'));
    }
  };

  // Energy & Financial Mathematics (Accurate Real-Time Accounting)
  const genKwh = telemetry?.energyGenerated != null ? Number(telemetry.energyGenerated) : (currentUser?.solarCapacityKw || 14.5);
  const conKwh = telemetry?.energyConsumed != null ? Number(telemetry.energyConsumed) : 3.2;
  // Net surplus produced by the solar panel from current smart meter reading
  const netSurplus = telemetry?.netSurplus != null ? Number(telemetry.netSurplus) : Math.max(0, genKwh - conKwh);
  // Total historical lifetime statistics
  const totalEnergySold = trades.reduce((sum, t) => sum + (Number(t.energyAmount) || 0), 0);
  const totalEarnings = trades.reduce((sum, t) => sum + (Number(t.totalCost) || 0), 0);
  // Active surplus currently listed/locked on the market order book
  const activeListedSurplus = orders.reduce((sum, o) => sum + (Number(o.remainingAmount) || 0), 0);
  // Available surplus that can still be listed right now
  const availableToSell = Math.max(0, netSurplus - activeListedSurplus);

  // Authority wallet balance from DB or computed with trade earnings
  const liveWalletBalance = profile?.walletBalance != null
    ? Number(profile.walletBalance)
    : (Number(currentUser.walletBalance || 1000) + totalEarnings);

  return (
    <div className="space-y-5">
      
      {/* Apple Pro Header & Wallet */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-neutral-800/60">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <Sun className="w-6 h-6 text-[#00D2E5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-xl font-semibold text-white tracking-tight">{currentUser.name}</h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-300 border border-neutral-800">
                  SOLAR PROSUMER
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Node ID: <span className="text-white">{currentUser.gridNodeId}</span> • Grid Tie-In Active
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-neutral-900/70 border border-neutral-800 px-5 py-3.5 rounded-xl">
            <div className="p-2 bg-neutral-800 rounded-lg text-[#00D2E5]">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-neutral-400 block font-mono uppercase tracking-wider">Trading Wallet</span>
              <span className="text-2xl font-semibold font-mono text-white tracking-tight">
                ${liveWalletBalance.toFixed(2)}
              </span>
              {totalEarnings > 0 && (
                <span className="text-[10px] font-mono text-emerald-400 block">
                  +${totalEarnings.toFixed(2)} peer sales earned
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Live Dynamic Meter & Energy Accounting Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6">
          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Solar PV Generation</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-white tracking-tight">
                {genKwh.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 block mt-1">Irradiance: {telemetry?.solarIrradiance || 890} W/m²</span>
          </div>

          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Home Consumption</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-white tracking-tight">
                {conKwh.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 block mt-1">Household Self-Load</span>
          </div>

          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Net Green Surplus</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-emerald-400 tracking-tight">
                +{netSurplus.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-400 block mt-1">
              Generation ({genKwh.toFixed(1)}) - Load ({conKwh.toFixed(1)})
            </span>
          </div>

          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Available to List</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-[#00D2E5] tracking-tight">
                +{availableToSell.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-400 block mt-1">
              {activeListedSurplus > 0 ? `${activeListedSurplus.toFixed(1)} kWh listed in market` : 'Ready to trade'}
            </span>
          </div>
        </div>

        {/* Microgrid Balance Breakdown Strip */}
        <div className="mt-4 pt-3 border-t border-neutral-800/60 flex flex-wrap items-center justify-between text-[11px] font-mono text-neutral-400 gap-2">
          <span>Meter Generation: <strong className="text-white font-medium">{genKwh.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Meter Net Surplus: <strong className="text-emerald-400 font-medium">+{netSurplus.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Active on Order Book: <strong className="text-cyan-400 font-medium">{activeListedSurplus.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Available to Sell: <strong className="text-white font-medium">{availableToSell.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Lifetime Energy Sold: <strong className="text-emerald-400 font-medium">{totalEnergySold.toFixed(2)} kWh</strong> ({trades.length} trades)</span>
        </div>
      </div>

      {/* Main Prosumer Action Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Form 1: Transmit IoT Meter Reading */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
          <div className="flex items-center space-x-2 pb-3 mb-4 border-b border-neutral-800/60">
            <Radio className="w-4 h-4 text-[#00D2E5]" />
            <h2 className="text-sm font-semibold text-white tracking-tight">
              Submit IoT Smart Meter Telemetry
            </h2>
          </div>

          {meterMsg && (
            <div className="mb-4 p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono">
              {meterMsg}
            </div>
          )}

          <form onSubmit={handleIngestMeterReading} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                Photovoltaic Generation (kWh)
              </label>
              <input
                type="number"
                step="0.1"
                value={meterGen}
                onChange={(e) => setMeterGen(e.target.value)}
                className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                Household Consumption (kWh)
              </label>
              <input
                type="number"
                step="0.1"
                value={meterCon}
                onChange={(e) => setMeterCon(e.target.value)}
                className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                Ambient Solar Irradiance (W/m²)
              </label>
              <input
                type="number"
                value={meterIrradiance}
                onChange={(e) => setMeterIrradiance(e.target.value)}
                className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#00AEC3] hover:bg-[#00D2E5] text-black font-semibold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition mt-2 shadow-[0_0_16px_rgba(0,174,195,0.4)]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Record Telemetry to Database</span>
            </button>
          </form>
        </div>

        {/* Form 2: Publish Sell Surplus Order */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
          <div className="flex items-center space-x-2 pb-3 mb-4 border-b border-neutral-800/60">
            <Plus className="w-4 h-4 text-[#00D2E5]" />
            <h2 className="text-sm font-semibold text-white tracking-tight">
              Publish Energy Listing (Sell Surplus)
            </h2>
          </div>

          {orderMsg && (
            <div className="mb-4 p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono">
              {orderMsg}
            </div>
          )}

          <form onSubmit={handleCreateSellListing} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                Surplus Quantity to List (kWh)
              </label>
              <input
                type="number"
                step="0.5"
                value={sellAmount}
                onChange={(e) => setSellAmount(e.target.value)}
                className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                Minimum Limit Asking Price ($/kWh)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-neutral-500 text-xs font-mono">$</span>
                <input
                  type="number"
                  step="0.005"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                  className="w-full bg-[#141414] border border-neutral-800 rounded-lg pl-7 pr-3 py-2 text-white font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition"
                  required
                />
              </div>
              <p className="text-[10px] text-neutral-500 font-mono mt-1">
                Suggested Rate: $0.1400 / kWh
              </p>
            </div>

            <div className="p-3 bg-neutral-900/60 rounded-lg border border-neutral-800/80 flex justify-between items-center font-mono">
              <span className="text-neutral-400">Total Anticipated Value:</span>
              <span className="text-white font-semibold">
                ${(parseFloat(sellAmount || 0) * parseFloat(sellPrice || 0)).toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#00AEC3] hover:bg-[#00D2E5] text-black font-semibold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition mt-2 shadow-[0_0_16px_rgba(0,174,195,0.4)]"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Post Listing to Order Book</span>
            </button>
          </form>
        </div>

      </div>

      {/* Prosumer Active Orders & Sales Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Open Sell Orders */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
          <h3 className="text-sm font-semibold text-white mb-3 pb-2 border-b border-neutral-800/60">
            My Active Sell Orders in Market
          </h3>
          {orders.length === 0 ? (
            <p className="text-neutral-500 font-mono text-xs py-4 text-center">No active sell orders listed. Use the form above to list surplus.</p>
          ) : (
            <div className="divide-y divide-neutral-800/60 font-mono text-xs">
              {orders.map(o => (
                <div key={o.orderId} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-white font-medium">{Number(o.remainingAmount).toFixed(1)} kWh Available</span>
                    <span className="text-[10px] text-neutral-500 block">Total: {o.energyAmount} kWh • Order #{o.orderId}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-semibold">${Number(o.pricePerKwh).toFixed(4)}/kWh</span>
                    <span className="text-[10px] text-[#00D2E5] block">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Fulfilled Peer Trades */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
          <h3 className="text-sm font-semibold text-white mb-3 pb-2 border-b border-neutral-800/60">
            My Completed Energy Sales (Cleared Trades)
          </h3>
          {trades.length === 0 ? (
            <p className="text-neutral-500 font-mono text-xs py-4 text-center">No completed sales yet.</p>
          ) : (
            <div className="divide-y divide-neutral-800/60 font-mono text-xs">
              {trades.map(t => (
                <div key={t.tradeId} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-white font-medium">Sold {Number(t.energyAmount).toFixed(1)} kWh to Node-0{t.buyerId}</span>
                    <span className="text-[10px] text-neutral-500 block">Trade #{t.tradeId} • {new Date(t.matchedAt).toLocaleTimeString()}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-semibold">+${Number(t.totalCost).toFixed(2)}</span>
                    <span className="text-[10px] text-neutral-400 block">{t.tradeStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
