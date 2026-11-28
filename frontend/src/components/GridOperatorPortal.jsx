import React, { useState, useEffect } from 'react';
import { Server, Activity, ShieldCheck, Play, Layers, RefreshCw } from 'lucide-react';
import { api } from '../services/api';
import MicrogridMap from './MicrogridMap';
import LedgerExplorer from './LedgerExplorer';

export default function GridOperatorPortal({ currentUser }) {
  const [activeTab, setActiveTab] = useState('topology');
  const [gridAggregate, setGridAggregate] = useState(null);
  const [orderBook, setOrderBook] = useState({ sellOrders: [], buyOrders: [] });
  const [trades, setTrades] = useState([]);
  const [ledgerBlocks, setLedgerBlocks] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [prosumers, setProsumers] = useState([]);
  const [isClearing, setIsClearing] = useState(false);
  const [clearMsg, setClearMsg] = useState('');

  const loadOperatorData = async () => {
    try {
      const [agg, book, tradeList, blocks, settlementList, prosumerList] = await Promise.all([
        api.getGridAggregate().catch(() => null),
        api.getOrderBook().catch(() => ({ sellOrders: [], buyOrders: [] })),
        api.getAllTrades().catch(() => []),
        api.getLedgerBlocks().catch(() => []),
        api.getAllSettlements().catch(() => []),
        api.getProsumers().catch(() => [])
      ]);

      if (agg) setGridAggregate(agg);
      setOrderBook(book || { sellOrders: [], buyOrders: [] });
      setTrades(tradeList || []);
      setLedgerBlocks(blocks || []);
      setSettlements(settlementList || []);
      setProsumers(prosumerList || []);
    } catch (e) {
      console.error('Error loading operator data:', e);
    }
  };

  useEffect(() => {
    loadOperatorData();
    const interval = setInterval(loadOperatorData, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleTriggerAuctionClearing = async () => {
    setIsClearing(true);
    setClearMsg('');
    try {
      const matched = await api.triggerMatchingCycle();
      setClearMsg(`Auction cleared: ${matched?.length || 0} peer trade(s) executed and anchored to micro-ledger.`);
      await loadOperatorData();
      setTimeout(() => setClearMsg(''), 4000);
    } catch (err) {
      setClearMsg('Auction clearing failed: ' + (err.message || 'Error'));
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Operator Header & Microgrid Summary */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-neutral-800/60">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <Server className="w-6 h-6 text-[#00A3FF]" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-xl font-semibold text-white tracking-tight">{currentUser.name}</h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-300 border border-neutral-800">
                  GRID OPERATOR &amp; AUDITOR
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Node ID: <span className="text-white">{currentUser.gridNodeId}</span> • Central Substation Supervisory Controller
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleTriggerAuctionClearing}
              disabled={isClearing}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#00A3FF] text-white font-medium text-xs tracking-wider uppercase transition disabled:opacity-50 shadow-[0_0_15px_rgba(0,163,255,0.25)]"
            >
              <Play className={`w-3.5 h-3.5 fill-current ${isClearing ? 'animate-spin' : ''}`} />
              <span>{isClearing ? 'Executing...' : 'Run Auction Clearing'}</span>
            </button>
          </div>
        </div>

        {clearMsg && (
          <div className="mt-4 p-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono">
            {clearMsg}
          </div>
        )}

        {/* Apple Style Segmented Tab Switcher */}
        <div className="flex items-center space-x-1 mt-6 p-1 bg-neutral-950 border border-neutral-800 rounded-xl max-w-fit">
          {[
            { id: 'topology', label: 'Circuit Topology & Dispatch', icon: Activity },
            { id: 'orderbook', label: 'Order Book & Matching', icon: Layers },
            { id: 'ledger', label: 'Cryptographic Micro-Ledger', icon: ShieldCheck },
            { id: 'nodes', label: 'Enrolled Prosumer Nodes', icon: Server }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? 'bg-[#1C1C1E] text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#00A3FF]' : 'text-neutral-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* View 1: Topology */}
      {activeTab === 'topology' && (
        <MicrogridMap
          gridAggregate={gridAggregate}
          prosumers={prosumers}
          onRefresh={loadOperatorData}
          latestTrade={trades?.[0]}
          trades={trades}
          orderBook={orderBook}
        />
      )}

      {/* View 2: Order Book & Matching */}
      {activeTab === 'orderbook' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Asks */}
            <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
              <h3 className="text-xs font-semibold text-neutral-400 mb-3 pb-2 border-b border-neutral-800/60 font-mono uppercase tracking-wider">
                Active Green Sell Orders (Asks)
              </h3>
              <div className="divide-y divide-neutral-800/60 font-mono text-xs">
                {orderBook?.sellOrders?.length === 0 ? (
                  <p className="text-neutral-500 py-6 text-center">No open sell asks in market.</p>
                ) : (
                  orderBook.sellOrders.map(o => (
                    <div key={o.orderId} className="py-2.5 flex items-center justify-between">
                      <div>
                        <span className="text-white font-medium">{Number(o.remainingAmount).toFixed(1)} kWh Available</span>
                        <span className="text-[10px] text-neutral-500 block">Prosumer #{o.prosumerId} • Order #{o.orderId}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-white font-semibold">${Number(o.pricePerKwh).toFixed(4)}/kWh</span>
                        <span className="text-[10px] text-[#00A3FF] block">{o.status}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Bids */}
            <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
              <h3 className="text-xs font-semibold text-neutral-400 mb-3 pb-2 border-b border-neutral-800/60 font-mono uppercase tracking-wider">
                Active Energy Demand Bids
              </h3>
              <div className="divide-y divide-neutral-800/60 font-mono text-xs">
                {orderBook?.buyOrders?.length === 0 ? (
                  <p className="text-neutral-500 py-6 text-center">No open buy bids in market.</p>
                ) : (
                  orderBook.buyOrders.map(o => (
                    <div key={o.orderId} className="py-2.5 flex items-center justify-between">
                      <div>
                        <span className="text-white font-medium">{Number(o.remainingAmount).toFixed(1)} kWh Needed</span>
                        <span className="text-[10px] text-neutral-500 block">Consumer #{o.prosumerId} • Order #{o.orderId}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-white font-semibold">${Number(o.pricePerKwh).toFixed(4)}/kWh</span>
                        <span className="text-[10px] text-[#00A3FF] block">{o.status}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* Matched Trades Log */}
          <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
            <h3 className="text-xs font-semibold text-neutral-400 mb-3 pb-2 border-b border-neutral-800/60 font-mono uppercase tracking-wider">
              Continuous Double Auction Executed Trades Log
            </h3>
            {trades.length === 0 ? (
              <p className="text-neutral-500 font-mono text-xs py-6 text-center">No matched trades recorded yet.</p>
            ) : (
              <div className="divide-y divide-neutral-800/60 font-mono text-xs">
                {trades.map(t => (
                  <div key={t.tradeId} className="py-2.5 flex items-center justify-between">
                    <div>
                      <span className="text-white font-medium">
                        Matched {Number(t.energyAmount).toFixed(1)} kWh: Node-0{t.sellerId} (Seller) ➔ Node-0{t.buyerId} (Buyer)
                      </span>
                      <span className="text-[10px] text-neutral-500 block">
                        Trade #{t.tradeId} • Ask Order #{t.sellOrderId} • Bid Order #{t.buyOrderId} • {new Date(t.matchedAt).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-white font-semibold">
                        Clearing: ${Number(t.clearingPrice).toFixed(4)}/kWh • Total: ${Number(t.totalCost).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-neutral-400 block font-semibold">{t.tradeStatus}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* View 3: Ledger */}
      {activeTab === 'ledger' && (
        <LedgerExplorer
          blocks={ledgerBlocks}
          settlements={settlements}
          onVerify={api.verifyLedger}
        />
      )}

      {/* View 4: Enrolled Nodes */}
      {activeTab === 'nodes' && (
        <div className="bg-[#0C0C0C] border border-neutral-800/80 p-6 rounded-2xl">
          <h3 className="text-sm font-semibold text-white mb-4 pb-2 border-b border-neutral-800/60">
            Registered Substation Participant Nodes (MySQL Database)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-400 uppercase text-[10px]">
                  <th className="py-3 px-4">Node ID</th>
                  <th className="py-3 px-4">Participant Name</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Wallet Balance</th>
                  <th className="py-3 px-4">Solar Installed</th>
                  <th className="py-3 px-4">Battery Storage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {prosumers.map(p => (
                  <tr key={p.prosumerId} className="hover:bg-neutral-900/40">
                    <td className="py-3 px-4 text-white font-medium">{p.gridNodeId}</td>
                    <td className="py-3 px-4 text-neutral-200">{p.name}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-900 text-neutral-300 border border-neutral-800">
                        {p.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-white font-medium">${Number(p.walletBalance).toFixed(2)}</td>
                    <td className="py-3 px-4 text-neutral-400">{p.solarCapacityKw ? `${p.solarCapacityKw} kW` : '—'}</td>
                    <td className="py-3 px-4 text-neutral-400">{p.batteryStorageKwh ? `${p.batteryStorageKwh} kWh` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
