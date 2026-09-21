import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthView from './components/AuthView';
import ProsumerPortal from './components/ProsumerPortal';
import ConsumerPortal from './components/ConsumerPortal';
import GridOperatorPortal from './components/GridOperatorPortal';
import { api } from './services/api';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = api.getCurrentUser();
    if (savedUser) {
      setCurrentUser(savedUser);
    }
    setLoading(false);
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    api.logout();
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-neutral-400 font-mono text-xs">
        Initializing Aurora Protocol...
      </div>
    );
  }

  // If not logged in, display the Role Authentication View
  if (!currentUser) {
    return <AuthView onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-black text-neutral-100 flex flex-col font-[-apple-system,BlinkMacSystemFont,sans-serif]">
      
      {/* Top Navigation */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Role-Specific Portal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-black">
        {currentUser.role === 'GRID_OPERATOR' && (
          <GridOperatorPortal currentUser={currentUser} onLogout={handleLogout} />
        )}

        {currentUser.role === 'CONSUMER' && (
          <ConsumerPortal currentUser={currentUser} />
        )}

        {currentUser.role === 'PROSUMER' && (
          <ProsumerPortal currentUser={currentUser} />
        )}
      </main>

      {/* Apple Minimalist Footer */}
      <footer className="border-t border-neutral-900 py-4 bg-black text-center text-[11px] text-neutral-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Aurora P2P Microgrid Protocol • {currentUser.name} ({currentUser.role})</span>
          <span className="text-neutral-600">
            Node: {currentUser.gridNodeId} • IEEE 2030.5 Compliant
          </span>
        </div>
      </footer>

    </div>
  );
}
