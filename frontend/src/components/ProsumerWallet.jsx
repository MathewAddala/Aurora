import React, { useState } from 'react';
import { User, Wallet, Shield, Sun, Battery, Key, Plus, Check, Server, ShieldCheck } from 'lucide-react';

export default function ProsumerWallet({ currentUser, prosumers, onRegisterProsumer }) {
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: 'password123',
    gridNodeId: 'NODE-DELTA-04',
    role: 'PROSUMER',
    initialBalance: 500,
    solarCapacityKw: 10.0,
    batteryStorageKwh: 12.0
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    await onRegisterProsumer(formData);
    setShowRegisterModal(false);
  };

  const token = localStorage.getItem('aurora_token') || 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbGljZUBlY29ncmlkLmlvIiwicm9sZSI6IlBST1NVTUVSIn0';

  return (
    <div className="space-y-6">
      
      {/* Current Prosumer Summary Card */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-sky-500/15">
          
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-aurora-700 via-sky-600 to-aurora-cyan p-[1px] shadow-aurora-sm">
              <div className="w-full h-full bg-aurora-950 rounded-[15px] flex items-center justify-center font-extrabold text-2xl text-aurora-cyan font-mono">
                {currentUser?.name?.charAt(0) || 'P'}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h2 className="text-xl font-bold text-slate-100 tracking-wide">{currentUser?.name}</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-sky-500/15 text-aurora-cyan border border-sky-400/25">
                  {currentUser?.role}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-1">
                {currentUser?.email} • Node: <span className="text-sky-300 font-semibold">{currentUser?.gridNodeId}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-aurora-950/80 border border-sky-500/20 p-4 rounded-2xl shadow-aurora-sm">
            <div className="p-3 bg-sky-500/15 rounded-xl text-aurora-cyan border border-sky-400/20">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-mono uppercase tracking-wider">Trading Credit Balance</span>
              <span className="text-2xl font-bold font-mono text-cyan-gradient">
                ${Number(currentUser?.walletBalance || 0).toFixed(2)}
              </span>
            </div>
          </div>

        </div>

        {/* Distributed Energy Resource Specs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="glass-card p-4 rounded-2xl flex items-center space-x-3.5">
            <div className="p-2.5 bg-aurora-cyan/10 rounded-xl text-aurora-cyan border border-aurora-cyan/20">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-mono uppercase">Rooftop Solar Array</span>
              <span className="text-sm font-bold font-mono text-slate-200">{currentUser?.solarCapacityKw || 5.0} kW Peak PV</span>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl flex items-center space-x-3.5">
            <div className="p-2.5 bg-sky-500/10 rounded-xl text-sky-400 border border-sky-400/20">
              <Battery className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-mono uppercase">Lithium Energy Storage</span>
              <span className="text-sm font-bold font-mono text-slate-200">{currentUser?.batteryStorageKwh || 10.0} kWh BESS</span>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl flex items-center space-x-3.5">
            <div className="p-2.5 bg-indigo-500/10 rounded-xl text-indigo-300 border border-indigo-400/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-mono uppercase">Security Layer</span>
              <span className="text-sm font-bold font-mono text-aurora-cyan">JWT Gateway Guarded</span>
            </div>
          </div>
        </div>
      </div>

      {/* Prosumer Table (Prompt Requirement) */}
      <div className="glass-panel p-5 rounded-3xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-sky-500/15">
          <div>
            <h3 className="text-sm font-bold text-slate-200 tracking-wide flex items-center space-x-2">
              <User className="w-4 h-4 text-aurora-cyan" />
              <span>Prosumer Table (Registered Microgrid Participants)</span>
            </h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Database Table: <code className="text-aurora-cyan">prosumers</code> (prosumer_id, name, email, password, grid_node_id)
            </p>
          </div>

          <button
            onClick={() => setShowRegisterModal(true)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-aurora-btn text-aurora-950 font-bold text-xs tracking-wider uppercase transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Enroll Node</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 font-mono">
            <thead className="bg-aurora-900/70 text-slate-400 uppercase text-[10px] tracking-wider border-b border-sky-500/15">
              <tr>
                <th className="py-2.5 px-3">Node ID (PK)</th>
                <th className="py-2.5 px-3">Participant</th>
                <th className="py-2.5 px-3">Email Address</th>
                <th className="py-2.5 px-3">Password Hash</th>
                <th className="py-2.5 px-3">Grid Node ID</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Wallet Credit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-500/10">
              {prosumers.map((p) => (
                <tr key={p.prosumerId} className="hover:bg-sky-500/5 transition">
                  <td className="py-2.5 px-3 text-slate-500 font-bold">#{p.prosumerId}</td>
                  <td className="py-2.5 px-3 font-semibold text-slate-200">{p.name}</td>
                  <td className="py-2.5 px-3 text-aurora-cyan">{p.email}</td>
                  <td className="py-2.5 px-3 text-slate-500 text-[10px]">
                    $2a$10$e8w.b8G... (BCrypt)
                  </td>
                  <td className="py-2.5 px-3 text-sky-300 font-semibold">{p.gridNodeId}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.role === 'GRID_OPERATOR' 
                        ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-400/25' 
                        : 'bg-sky-500/15 text-aurora-cyan border border-sky-400/25'
                    }`}>
                      {p.role}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-aurora-cyan font-bold text-sm">
                    ${Number(p.walletBalance || 0).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* JWT Security Inspector */}
      <div className="glass-panel p-5 rounded-3xl">
        <div className="flex items-center space-x-2 mb-2">
          <Key className="w-4 h-4 text-aurora-cyan" />
          <h4 className="text-xs font-bold text-slate-200 tracking-wide">Active JWT Authentication Signature</h4>
        </div>
        <p className="text-[11px] text-slate-400 font-mono mb-3">
          Authenticated cryptographic bearer signature evaluated by the Spring Cloud Gateway Reactive Filter:
        </p>
        <div className="bg-aurora-950/90 p-3.5 rounded-2xl border border-sky-500/20 font-mono text-[10px] text-sky-300 break-all">
          {token}
        </div>
      </div>

      {/* Enroll Prosumer Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-aurora-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md p-6 rounded-3xl border border-sky-500/30 bg-aurora-900 shadow-2xl">
            <h3 className="text-base font-bold text-slate-100 mb-4 tracking-wide">Enroll Prosumer Node</h3>
            <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">Entity Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Elena Vance"
                  className="w-full glass-input rounded-xl px-3 py-2 text-slate-100 font-medium"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="elena@auroragrid.io"
                  className="w-full glass-input rounded-xl px-3 py-2 text-slate-100 font-mono"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">Grid Node ID</label>
                <input
                  type="text"
                  value={formData.gridNodeId}
                  onChange={(e) => setFormData({ ...formData, gridNodeId: e.target.value })}
                  className="w-full glass-input rounded-xl px-3 py-2 text-aurora-cyan font-mono"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">Solar Peak (kW)</label>
                  <input
                    type="number"
                    value={formData.solarCapacityKw}
                    onChange={(e) => setFormData({ ...formData, solarCapacityKw: parseFloat(e.target.value) })}
                    className="w-full glass-input rounded-xl px-3 py-2 text-slate-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-mono uppercase text-[10px]">Initial Credit ($)</label>
                  <input
                    type="number"
                    value={formData.initialBalance}
                    onChange={(e) => setFormData({ ...formData, initialBalance: parseFloat(e.target.value) })}
                    className="w-full glass-input rounded-xl px-3 py-2 text-aurora-cyan font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2 bg-aurora-950/80 hover:bg-aurora-800 rounded-xl text-slate-400 font-semibold font-mono"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-aurora-btn text-aurora-950 font-extrabold font-mono"
                >
                  Confirm Enrollment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
