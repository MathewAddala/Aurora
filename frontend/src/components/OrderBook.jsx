import React, { useState } from 'react';
import { Layers, CheckCircle2, Play, Plus, ShieldCheck, DollarSign, TrendingUp, Cpu } from 'lucide-react';

export default function OrderBook({ orderBook, trades, onPlaceOrder, onTriggerMatch, currentUser }) {
  const [orderType, setOrderType] = useState('SELL_SURPLUS');
  const [amount, setAmount] = useState('8.5');
  const [price, setPrice] = useState('0.145');
  const [isMatching, setIsMatching] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder({
      prosumerId: currentUser?.prosumerId || 1,
      orderType,
      energyAmount: parseFloat(amount),
      pricePerKwh: parseFloat(price)
    });
  };

  const handleMatchClick = async () => {
    setIsMatching(true);
    await onTriggerMatch();
    setTimeout(() => setIsMatching(false), 600);
  };

  const lowestAsk = orderBook?.sellOrders?.[0]?.pricePerKwh != null ? Number(orderBook.sellOrders[0].pricePerKwh) : null;
  const highestBid = orderBook?.buyOrders?.[0]?.pricePerKwh != null ? Number(orderBook.buyOrders[0].pricePerKwh) : null;
  const spread = (lowestAsk != null && highestBid != null) ? (lowestAsk - highestBid).toFixed(4) : '0.0000';

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Double Auction Clearing Engine */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <span className="px-2.5 py-0.5 text-[10px] font-bold font-mono tracking-widest uppercase bg-sky-500/15 text-aurora-cyan border border-sky-400/25 rounded-md">
              CONTINUOUS DOUBLE AUCTION
            </span>
            <span className="text-xs text-slate-400 font-mono">Microgrid Green Energy Spot Market</span>
          </div>
          <p className="text-sm font-semibold text-slate-200 mt-1">
            Automated Uniform Midpoint Clearing Engine with Instant Trade Settlement
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right font-mono">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Bid-Ask Spread</div>
            <div className={`text-sm font-bold ${spread <= 0 ? 'text-aurora-cyan' : 'text-sky-400'}`}>
              {spread <= 0 ? `${spread} $/kWh (Crossed)` : `+${spread} $/kWh`}
            </div>
          </div>

          <button
            onClick={handleMatchClick}
            disabled={isMatching}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-aurora-btn text-aurora-950 font-extrabold text-xs tracking-wider uppercase transition disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isMatching ? 'animate-spin' : ''}`} />
            <span>{isMatching ? 'Clearing...' : 'Execute Auction Match'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Submit Order + Order Depth (Asks & Bids) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Submit Energy Order / Listing */}
        <div className="glass-panel p-5 rounded-3xl">
          <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-sky-500/15">
            <Plus className="w-4 h-4 text-aurora-cyan" />
            <h3 className="text-sm font-bold text-slate-200 tracking-wide">
              Create Market Order
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Toggle Order Type */}
            <div className="grid grid-cols-2 gap-2 bg-aurora-950/80 p-1 rounded-xl border border-sky-500/15">
              <button
                type="button"
                onClick={() => { setOrderType('SELL_SURPLUS'); setPrice('0.14'); }}
                className={`py-2 rounded-lg text-xs font-bold transition font-mono ${
                  orderType === 'SELL_SURPLUS'
                    ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-aurora-950 shadow-aurora-sm font-extrabold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Sell Surplus (Ask)
              </button>
              <button
                type="button"
                onClick={() => { setOrderType('BUY_DEMAND'); setPrice('0.16'); }}
                className={`py-2 rounded-lg text-xs font-bold transition font-mono ${
                  orderType === 'BUY_DEMAND'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-slate-100 shadow-aurora-sm font-extrabold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Buy Demand (Bid)
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1 font-mono uppercase">
                Energy Quantity (kWh)
              </label>
              <input
                type="number"
                step="0.5"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full glass-input rounded-xl px-3 py-2 text-xs text-slate-100 font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-400 mb-1 font-mono uppercase">
                Limit Price ($/kWh)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-slate-500 text-xs font-mono">$</span>
                <input
                  type="number"
                  step="0.005"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full glass-input rounded-xl pl-7 pr-3 py-2 text-xs text-aurora-cyan font-mono font-bold"
                  required
                />
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">
                Equilibrium Benchmark: ~ $0.1500 / kWh
              </p>
            </div>

            <div className="p-3 bg-aurora-950/80 rounded-xl border border-sky-500/15 text-xs flex justify-between items-center font-mono">
              <span className="text-slate-400">Order Nominal Value:</span>
              <span className="font-bold text-aurora-cyan">
                ${(parseFloat(amount || 0) * parseFloat(price || 0)).toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 font-bold text-xs rounded-xl transition tracking-wider uppercase flex items-center justify-center space-x-2 ${
                orderType === 'SELL_SURPLUS'
                  ? 'bg-aurora-btn text-aurora-950 font-extrabold'
                  : 'bg-gradient-to-r from-blue-600 to-sky-500 text-white font-extrabold shadow-aurora-sm'
              }`}
            >
              <span>{orderType === 'SELL_SURPLUS' ? 'Publish Surplus Listing' : 'Dispatch Demand Bid'}</span>
            </button>
          </form>
        </div>

        {/* Live Order Book Depth (Asks & Bids) */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-sky-500/15">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-aurora-cyan" />
              <h3 className="text-sm font-bold text-slate-200 tracking-wide">
                L2 Microgrid Order Book Depth
              </h3>
            </div>
            <span className="text-[11px] font-mono text-aurora-cyan">Double-Auction Active</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Sell Orders (Asks - Luminous Cyan) */}
            <div className="bg-aurora-950/60 p-3.5 rounded-2xl border border-sky-500/15">
              <div className="text-xs font-bold text-aurora-cyan flex items-center justify-between pb-2 border-b border-sky-500/15 font-mono">
                <span>SELL ORDERS (ASKS)</span>
                <span className="text-[10px] text-slate-500">Price Ascending</span>
              </div>
              <div className="divide-y divide-sky-500/10 mt-2 font-mono text-xs">
                {orderBook?.sellOrders?.length === 0 ? (
                  <p className="py-4 text-center text-slate-500 text-xs font-mono">No active asks</p>
                ) : (
                  orderBook?.sellOrders?.map((o) => (
                    <div key={o.orderId} className="py-2 flex items-center justify-between hover:bg-sky-500/5 px-1.5 rounded-lg transition">
                      <div>
                        <span className="font-semibold text-slate-200">{Number(o.remainingAmount).toFixed(1)} kWh</span>
                        <span className="text-[10px] text-slate-500 ml-2">Node-0{o.prosumerId}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-aurora-cyan">${Number(o.pricePerKwh).toFixed(4)}</span>
                        <span className="text-[9px] text-slate-500 block">/kWh</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Buy Orders (Bids - Electric Sky Blue) */}
            <div className="bg-aurora-950/60 p-3.5 rounded-2xl border border-sky-500/15">
              <div className="text-xs font-bold text-sky-400 flex items-center justify-between pb-2 border-b border-sky-500/15 font-mono">
                <span>BUY ORDERS (BIDS)</span>
                <span className="text-[10px] text-slate-500">Price Descending</span>
              </div>
              <div className="divide-y divide-sky-500/10 mt-2 font-mono text-xs">
                {orderBook?.buyOrders?.length === 0 ? (
                  <p className="py-4 text-center text-slate-500 text-xs font-mono">No active bids</p>
                ) : (
                  orderBook?.buyOrders?.map((o) => (
                    <div key={o.orderId} className="py-2 flex items-center justify-between hover:bg-sky-500/5 px-1.5 rounded-lg transition">
                      <div>
                        <span className="font-semibold text-slate-200">{Number(o.remainingAmount).toFixed(1)} kWh</span>
                        <span className="text-[10px] text-slate-500 ml-2">Node-0{o.prosumerId}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-sky-400">${Number(o.pricePerKwh).toFixed(4)}</span>
                        <span className="text-[9px] text-slate-500 block">/kWh</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Executed Trades Table (Matching Table) */}
      <div className="glass-panel p-5 rounded-3xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-sky-500/15">
          <div>
            <h3 className="text-sm font-bold text-slate-200 tracking-wide flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-aurora-cyan" />
              <span>Matching Table (Executed Peer Trades)</span>
            </h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Database Table: <code className="text-aurora-cyan">trades</code> (trade_id, seller_id, buyer_id, energy_amount, clearing_price, trade_status)
            </p>
          </div>
          <span className="text-xs font-mono bg-sky-500/15 text-aurora-cyan px-2.5 py-1 rounded-lg border border-sky-400/25">
            {trades.length} Executed Matches
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 font-mono">
            <thead className="bg-aurora-900/70 text-slate-400 uppercase text-[10px] tracking-wider border-b border-sky-500/15">
              <tr>
                <th className="py-2.5 px-3">Trade ID (PK)</th>
                <th className="py-2.5 px-3">Seller ID</th>
                <th className="py-2.5 px-3">Buyer ID</th>
                <th className="py-2.5 px-3">Cleared Volume</th>
                <th className="py-2.5 px-3">Clearing Price</th>
                <th className="py-2.5 px-3">Total Value</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Matched At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-500/10">
              {trades.map((t) => (
                <tr key={t.tradeId} className="hover:bg-sky-500/5 transition">
                  <td className="py-2.5 px-3 text-slate-500 font-bold">#{t.tradeId}</td>
                  <td className="py-2.5 px-3 text-aurora-cyan font-semibold">Node-0{t.sellerId}</td>
                  <td className="py-2.5 px-3 text-sky-400 font-semibold">Node-0{t.buyerId}</td>
                  <td className="py-2.5 px-3 text-slate-100 font-bold">{Number(t.energyAmount).toFixed(2)} kWh</td>
                  <td className="py-2.5 px-3 text-aurora-cyan font-bold">${Number(t.clearingPrice).toFixed(4)}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-200">
                    ${Number(t.totalCost || (t.energyAmount * t.clearingPrice)).toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/15 text-aurora-cyan border border-sky-400/30 flex items-center space-x-1 w-fit">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{t.tradeStatus}</span>
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-400 text-[11px]">
                    {new Date(t.matchedAt).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
