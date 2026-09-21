import React from 'react';
import { Layers, LogOut } from 'lucide-react';

export default function Navbar({ currentUser, onLogout }) {
  const getRoleBadge = (role) => {
    let label = 'SOLAR PROSUMER';
    if (role === 'GRID_OPERATOR') label = 'GRID OPERATOR';
    if (role === 'CONSUMER') label = 'CONSUMER';

    return (
      <span className="flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wide bg-neutral-900 text-neutral-300 border border-neutral-800">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00D2E5]"></span>
        <span>{label}</span>
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-800 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
            <Layers className="w-4 h-4 text-[#00D2E5]" />
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-semibold text-base tracking-tight text-white">
              Aurora
            </span>
            <span className="text-neutral-600">/</span>
            <span className="text-xs text-neutral-400 font-normal">
              Decentralized Microgrid Exchange
            </span>
          </div>
        </div>

        {/* User Status & Disconnect */}
        <div className="flex items-center space-x-3">
          
          <div className="hidden sm:flex items-center space-x-2 bg-neutral-900/60 border border-neutral-800 rounded-lg px-2.5 py-1 text-xs">
            <span className="font-medium text-white">{currentUser.name}</span>
            {getRoleBadge(currentUser.role)}
            <span className="text-neutral-500 font-mono text-[10px]">({currentUser.gridNodeId})</span>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center space-x-1.5 px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 rounded-lg text-xs transition"
            title="Disconnect active session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Disconnect Session</span>
          </button>

        </div>

      </div>
    </header>
  );
}
