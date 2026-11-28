import React, { useState, useEffect } from 'react';
import { Zap, ShoppingBag, Plus, Wallet, ArrowDownRight, ArrowRight, Layers, Radio } from 'lucide-react';
import { api } from '../services/api';

export default function ConsumerPortal({ currentUser }) {
  const [profile, setProfile] = useState(currentUser);
  const [telemetry, setTelemetry] = useState(null);
  const [availableAsks, setAvailableAsks] = useState([]);
  const [myBids, setMyBids] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  // Buy Bid Form State
  const [bidAmount, setBidAmount] = useState('0.4');
  const [bidPrice, setBidPrice] = useState('1.5000');
  const [bidMsg, setBidMsg] = useState('');

  // Smart Meter Demand Ingestion State
  const [meterDemand, setMeterDemand] = useState('10.4');
  const [meterMsg, setMeterMsg] = useState('');

  const loadConsumerData = async () => {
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
      
      // Available green energy listings in the market
      setAvailableAsks(orderBook?.sellOrders || []);

      // My active buy bids
      const bids = (orderBook?.buyOrders || []).filter(o => Number(o.prosumerId) === Number(currentUser.prosumerId));
      setMyBids(bids);

      // Trades where this consumer is the buyer
      const myTrades = (allTrades || []).filter(t => Number(t.buyerId) === Number(currentUser.prosumerId));
      setPurchases(myTrades);
    } catch (e) {
      console.error('Error loading consumer portal data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConsumerData();
    const interval = setInterval(loadConsumerData, 5000);
    return () => clearInterval(interval);
  }, [currentUser?.prosumerId]);

  const handleCreateBuyBid = async (e) => {
    e.preventDefault();
    setBidMsg('');
    try {
      await api.placeOrder({
        prosumerId: currentUser.prosumerId,
        orderType: 'BUY_DEMAND',
        energyAmount: parseFloat(bidAmount),
        pricePerKwh: parseFloat(bidPrice)
      });
      setBidMsg('Energy purchase bid submitted to the microgrid matching engine.');
      await loadConsumerData();
      setTimeout(() => setBidMsg(''), 4000);
    } catch (err) {
      setBidMsg('Failed to submit bid: ' + (err.message || 'Error'));
    }
  };

  const handleIngestDemand = async (e) => {
    e.preventDefault();
    setMeterMsg('');
    try {
      const saved = await api.ingestReading({
        prosumerId: currentUser.prosumerId,
        energyGenerated: 0.0,
        energyConsumed: parseFloat(meterDemand),
        solarIrradiance: 800.0
      });
      if (saved) {
        setTelemetry(saved);
      }
      setMeterMsg('Smart meter load profile recorded into database.');
      await loadConsumerData();
      setTimeout(() => setMeterMsg(''), 4000);
    } catch (err) {
      setMeterMsg('Failed to record meter load: ' + (err.message || 'Error'));
    }
  };

  // Energy & Financial Mathematics (Accurate Real-Time Accounting)
  const demandKwh = telemetry?.energyConsumed != null ? Number(telemetry.energyConsumed) : 10.40;
  const totalEnergyPurchased = purchases.reduce((sum, t) => sum + (Number(t.energyAmount) || 0), 0);
  const totalSpent = purchases.reduce((sum, t) => sum + (Number(t.totalCost) || 0), 0);
  const activeBidsAmount = myBids.reduce((sum, b) => sum + (Number(b.remainingAmount) || 0), 0);
  // Remaining deficit correctly accounts for both executed purchases and currently active bids
  const remainingDeficit = Math.max(0, demandKwh - totalEnergyPurchased - activeBidsAmount);

  // Authority wallet balance from DB or computed with trade expenses
  const liveWalletBalance = profile?.walletBalance != null
    ? Number(profile.walletBalance)
    : (Number(currentUser.walletBalance || 1500) - totalSpent);

  return (
    <div className="space-y-5">
      
      {/* Consumer Header & Wallet */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-neutral-800/60">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <Zap className="w-6 h-6 text-[#00A3FF]" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-xl font-semibold text-white tracking-tight">{currentUser.name}</h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-300 border border-neutral-800">
                  ENERGY CONSUMER
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Node ID: <span className="text-white">{currentUser.gridNodeId}</span> • Clean Green Power Sourcing
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-neutral-900/70 border border-neutral-800 px-5 py-3.5 rounded-xl">
            <div className="p-2 bg-neutral-800 rounded-lg text-[#00A3FF]">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-neutral-400 block font-mono uppercase tracking-wider">Trading Credit Balance</span>
              <span className="text-2xl font-semibold font-mono text-white tracking-tight">
                ${liveWalletBalance.toFixed(2)}
              </span>
              {totalSpent > 0 && (
                <span className="text-[10px] font-mono text-neutral-400 block">
                  -${totalSpent.toFixed(2)} peer energy purchased
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Live Dynamic Meter & Demand Accounting Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6">
          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Consumer Power Demand</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-white tracking-tight">
                {demandKwh.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 block mt-1">Active Smart Load</span>
          </div>

          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Local Solar Production</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-white tracking-tight">
                0.00
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 block mt-1">Non-Generating Consumer Node</span>
          </div>

          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Peer Clean Energy Sourced</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-emerald-400 tracking-tight">
                +{totalEnergyPurchased.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 block mt-1">
              {purchases.length} Executed Purchase(s)
            </span>
          </div>

          <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl">
            <span className="text-[10px] font-mono uppercase text-neutral-400 block mb-1">Remaining Grid Deficit</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-semibold font-mono text-amber-400 tracking-tight">
                -{remainingDeficit.toFixed(2)}
              </span>
              <span className="text-xs text-neutral-400 font-mono">kWh</span>
            </div>
            <span className="text-[11px] font-mono text-neutral-400 block mt-1">
              {remainingDeficit > 0 ? (activeBidsAmount > 0 ? `${activeBidsAmount.toFixed(1)} kWh bid active in market` : 'Ready to source') : 'Active bids cover demand'}
            </span>
          </div>
        </div>

        {/* Demand Fulfillment Breakdown Strip */}
        <div className="mt-4 pt-3 border-t border-neutral-800/60 flex flex-wrap items-center justify-between text-[11px] font-mono text-neutral-400 gap-2">
          <span>Household Demand: <strong className="text-white font-medium">{demandKwh.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Active Buy Bids: <strong className="text-cyan-400 font-medium">{activeBidsAmount.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Uncovered Deficit: <strong className="text-amber-400 font-medium">{remainingDeficit.toFixed(2)} kWh</strong></span>
          <span>•</span>
          <span>Lifetime Energy Sourced: <strong className="text-emerald-400 font-medium">{totalEnergyPurchased.toFixed(2)} kWh</strong> ({purchases.length} purchases)</span>
        </div>
      </div>

      {/* Main Action Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Left Column: Demand Telemetry & Buy Bid */}
        <div className="space-y-5">
          {/* Card 1: Simulate Smart Meter Demand */}
          <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
            <div className="flex items-center space-x-2 pb-3 mb-4 border-b border-neutral-800/60">
              <Radio className="w-4 h-4 text-[#00A3FF]" />
              <h2 className="text-sm font-semibold text-white tracking-tight">
                Submit Smart Meter Demand Telemetry
              </h2>
            </div>

            {meterMsg && (
              <div className="mb-4 p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono">
                {meterMsg}
              </div>
            )}

            <form onSubmit={handleIngestDemand} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                  Consumer Active Load (kWh)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={meterDemand}
                  onChange={(e) => setMeterDemand(e.target.value)}
                  className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:border-[#00A3FF] focus:outline-none transition"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-medium text-xs tracking-wider uppercase transition flex items-center justify-center space-x-2"
              >
                <span>Record Demand Telemetry</span>
              </button>
            </form>
          </div>

          {/* Card 2: Place Buy Demand Bid */}
          <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
            <div className="flex items-center space-x-2 pb-3 mb-4 border-b border-neutral-800/60">
              <ShoppingBag className="w-4 h-4 text-[#00A3FF]" />
              <h2 className="text-sm font-semibold text-white tracking-tight">
                Place Buy Demand Bid
              </h2>
            </div>

            {bidMsg && (
              <div className="mb-4 p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono">
                {bidMsg}
              </div>
            )}

            <form onSubmit={handleCreateBuyBid} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                  Energy Required (kWh)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  className="w-full bg-[#141414] border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:border-[#00A3FF] focus:outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1 font-mono uppercase text-[10px]">
                  Maximum Purchase Bid Limit ($/kWh)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-neutral-500 text-xs font-mono">$</span>
                  <input
                    type="number"
                    step="0.005"
                    value={bidPrice}
                    onChange={(e) => setBidPrice(e.target.value)}
                    className="w-full bg-[#141414] border border-neutral-800 rounded-lg pl-7 pr-3 py-2 text-white font-mono text-xs focus:border-[#00A3FF] focus:outline-none transition"
                    required
                  />
                </div>
                <p className="text-[10px] text-neutral-500 font-mono mt-1">
                  Suggested Bid: ${availableAsks.length > 0 ? Number(availableAsks[0].pricePerKwh).toFixed(4) : '1.0000'} / kWh
                </p>
              </div>

              <div className="p-3 bg-neutral-900/60 rounded-lg border border-neutral-800/80 flex justify-between items-center font-mono">
                <span className="text-neutral-400">Total Purchase Budget Cap:</span>
                <span className="text-white font-semibold">
                  ${(parseFloat(bidAmount || 0) * parseFloat(bidPrice || 0)).toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#00A3FF] text-white font-medium text-xs tracking-wider uppercase flex items-center justify-center space-x-2 transition mt-2 shadow-[0_0_15px_rgba(0,163,255,0.25)]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Submit Buy Bid to Market</span>
              </button>
            </form>
          </div>
        </div>

        {/* Live Marketplace Feed */}
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-800/60">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-[#00A3FF]" />
              <h2 className="text-sm font-semibold text-white tracking-tight">
                Live Peer Solar Listings (Available Asks)
              </h2>
            </div>
            <span className="text-[10px] font-mono text-neutral-400">
              {availableAsks.length} Offers Online
            </span>
          </div>

          {availableAsks.length === 0 ? (
            <p className="text-neutral-500 font-mono text-xs py-8 text-center">
              No surplus listings currently available in your circuit.
            </p>
          ) : (
            <div className="divide-y divide-neutral-800/60 font-mono text-xs max-h-[260px] overflow-y-auto pr-1">
              {availableAsks.map(ask => (
                <div key={ask.orderId} className="py-2.5 flex items-center justify-between">
                  <div>
                    <span className="text-white font-medium">{Number(ask.remainingAmount).toFixed(1)} kWh Available</span>
                    <span className="text-[10px] text-neutral-500 block">From Prosumer #{ask.prosumerId} • Order #{ask.orderId}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-white font-semibold">${Number(ask.pricePerKwh).toFixed(4)}/kWh</span>
                    <span className="text-[10px] text-[#00A3FF] block">Ask Price</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Completed Energy Purchases */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
        <h3 className="text-sm font-semibold text-white mb-3 pb-2 border-b border-neutral-800/60">
          My Executed Peer Energy Purchases
        </h3>
        {purchases.length === 0 ? (
          <p className="text-neutral-500 font-mono text-xs py-4 text-center">No purchases recorded yet.</p>
        ) : (
          <div className="divide-y divide-neutral-800/60 font-mono text-xs">
            {purchases.map(t => (
              <div key={t.tradeId} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-white font-medium">Purchased {Number(t.energyAmount).toFixed(1)} kWh from Prosumer #{t.sellerId}</span>
                  <span className="text-[10px] text-neutral-500 block">Trade #{t.tradeId} • {new Date(t.matchedAt).toLocaleTimeString()}</span>
                </div>
                <div className="text-right">
                  <span className="text-white font-semibold">-${Number(t.totalCost).toFixed(2)}</span>
                  <span className="text-[10px] text-neutral-400 block font-semibold">{t.tradeStatus}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
