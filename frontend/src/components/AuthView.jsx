import React, { useState } from 'react';
import { Lock, Mail, User, ArrowRight, AlertCircle, Eye, EyeOff, Shield } from 'lucide-react';
import { api } from '../services/api';

export default function AuthView({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [emailOrName, setEmailOrName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('PROSUMER');
  const [gridNodeId, setGridNodeId] = useState('NODE-SOLAR-01');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e?.preventDefault();
    if (!emailOrName.trim() || !password.trim()) {
      setError('Please enter your identifier and access key.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const user = await api.login(emailOrName.trim(), password);
      onLoginSuccess(user);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication rejected. Verify identity credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim() || !emailOrName.trim() || !password.trim()) {
      setError('All participant enrollment fields are required.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await api.register({
        name: name.trim(),
        email: emailOrName.trim(),
        password,
        gridNodeId,
        role,
        initialBalance: role === 'GRID_OPERATOR' ? 25000 : role === 'PROSUMER' ? 1000 : 1500,
        solarCapacityKw: role === 'PROSUMER' ? 15.0 : 0.0,
        batteryStorageKwh: role === 'PROSUMER' ? 20.0 : 0.0
      });
      onLoginSuccess(res);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Participant registration rejected.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Precision Ambient Tropical Ocean Cyan Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00AEC3]/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-[420px] relative z-10">
        
        {/* Institutional Brand Header */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-black border border-[#00AEC3]/50 p-2 shadow-[0_0_25px_rgba(0,174,195,0.4)] mb-3">
            <Shield className="w-6 h-6 text-[#00D2E5]" />
          </div>
          <h1 className="text-2xl font-bold tracking-widest text-white uppercase font-mono">
            AURORA
          </h1>
          <p className="text-[11px] text-[#00D2E5] font-mono tracking-wider uppercase mt-1">
            Decentralized Energy Exchange
          </p>
        </div>

        {/* Pure Pitch Black & Tropical Ocean Cyan Terminal Card */}
        <div className="bg-black/95 rounded-2xl border border-[#00AEC3]/30 p-7 shadow-[0_16px_50px_rgba(0,0,0,0.9),0_0_35px_rgba(0,174,195,0.2)]">
          
          {/* Segmented Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-950 border border-[#00AEC3]/20 rounded-xl mb-6 font-mono text-xs">
            <button
              type="button"
              onClick={() => { setIsRegister(false); setError(''); }}
              className={`py-2 rounded-lg font-medium transition-all ${
                !isRegister
                  ? 'bg-[#00AEC3] text-black font-semibold shadow-[0_0_15px_rgba(0,174,195,0.5)]'
                  : 'text-neutral-400 hover:text-[#00D2E5]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsRegister(true); setError(''); }}
              className={`py-2 rounded-lg font-medium transition-all ${
                isRegister
                  ? 'bg-[#00AEC3] text-black font-semibold shadow-[0_0_15px_rgba(0,174,195,0.5)]'
                  : 'text-neutral-400 hover:text-[#00D2E5]'
              }`}
            >
              Register Node
            </button>
          </div>

          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-300 text-[11px] font-mono flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-4 text-xs">
            
            {isRegister && (
              <>
                <div>
                  <label className="block text-neutral-300 mb-1 font-mono uppercase text-[10px] tracking-wider">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#00D2E5]/70 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Participant legal name"
                      className="w-full bg-black border border-[#00AEC3]/30 rounded-lg pl-9 pr-3 py-2 text-white placeholder-neutral-600 font-mono text-xs focus:border-[#00D2E5] focus:shadow-[0_0_15px_rgba(0,210,229,0.3)] focus:outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-300 mb-1 font-mono uppercase text-[10px] tracking-wider">
                    Node Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value);
                      if (e.target.value === 'GRID_OPERATOR') setGridNodeId('NODE-SUBSTATION-00');
                      else if (e.target.value === 'CONSUMER') setGridNodeId('NODE-DEMAND-02');
                      else setGridNodeId('NODE-SOLAR-01');
                    }}
                    className="w-full bg-black border border-[#00AEC3]/30 rounded-lg px-3 py-2 text-[#00D2E5] font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition-all"
                  >
                    <option value="PROSUMER" className="bg-black text-white">Solar Prosumer (Surplus Seller)</option>
                    <option value="CONSUMER" className="bg-black text-white">Consumer (Energy Buyer)</option>
                    <option value="GRID_OPERATOR" className="bg-black text-white">Substation Operator (Grid Administrator)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-300 mb-1 font-mono uppercase text-[10px] tracking-wider">
                    Substation Node Identifier
                  </label>
                  <input
                    type="text"
                    value={gridNodeId}
                    onChange={(e) => setGridNodeId(e.target.value)}
                    placeholder="NODE-SOLAR-01"
                    className="w-full bg-black border border-[#00AEC3]/30 rounded-lg px-3 py-2 text-[#00D2E5] font-mono text-xs focus:border-[#00D2E5] focus:outline-none transition-all"
                    required
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-neutral-300 mb-1 font-mono uppercase text-[10px] tracking-wider">
                {isRegister ? 'Email Address' : 'User Identifier / Email'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#00D2E5]/70 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={emailOrName}
                  onChange={(e) => setEmailOrName(e.target.value)}
                  placeholder="Enter username or email"
                  autoComplete="username"
                  className="w-full bg-black border border-[#00AEC3]/30 rounded-lg pl-9 pr-3 py-2 text-white placeholder-neutral-600 font-mono text-xs focus:border-[#00D2E5] focus:shadow-[0_0_15px_rgba(0,210,229,0.3)] focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-300 mb-1 font-mono uppercase text-[10px] tracking-wider">
                Password / Access Key
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#00D2E5]/70 absolute left-3 top-2.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter access key"
                  autoComplete="current-password"
                  className="w-full bg-black border border-[#00AEC3]/30 rounded-lg pl-9 pr-9 py-2 text-white placeholder-neutral-600 font-mono text-xs focus:border-[#00D2E5] focus:shadow-[0_0_15px_rgba(0,210,229,0.3)] focus:outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-neutral-500 hover:text-[#00D2E5] transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 mt-3 rounded-lg bg-[#00AEC3] hover:bg-[#00D2E5] text-black font-mono font-bold text-xs tracking-wider uppercase flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,174,195,0.45)] hover:shadow-[0_0_30px_rgba(0,210,229,0.7)] transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : isRegister ? 'Enroll Node' : 'Authenticate Session'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>

        {/* Technical Footer */}
        <div className="mt-6 text-center text-[10px] font-mono text-neutral-500 tracking-wider">
          <span>AURORA PEER-TO-PEER PROTOCOL • ENTERPRISE EDITION</span>
        </div>

      </div>
    </div>
  );
}
