
import React, { useState } from 'react';
import { CURRENCY } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  setView: (view: any) => void;
  onLogout: () => void;
  isAdmin: boolean;
  balance: number;
  notification: string | null;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, onLogout, isAdmin, balance, notification }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { 
      id: 'dashboard', 
      label: 'Home',
      icon: (active: boolean) => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={active ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      )
    },
    { 
      id: 'ads', 
      label: 'Ad Watch',
      icon: (active: boolean) => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={active ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
      )
    },
    { 
      id: 'plans', 
      label: 'Plans',
      icon: (active: boolean) => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={active ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    { 
      id: 'referrals', 
      label: 'Invite',
      icon: (active: boolean) => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={active ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    { 
      id: 'withdraw', 
      label: 'Cash',
      icon: (active: boolean) => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={active ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
  ];

  const drawerItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'planHistory', label: 'Plan History', icon: '📜' },
    { id: 'withdrawHistory', label: 'Withdraw History', icon: '💸' },
    { id: 'referrals', label: 'Referral', icon: '👥' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-black shadow-2xl border-x border-white/5">
      {/* Top Notification Bar */}
      {notification && (
        <div className="absolute top-0 left-0 right-0 z-[100] bg-green-500 text-white font-bold text-center py-2 animate-in slide-in-from-top duration-300">
          {notification}
        </div>
      )}

      {/* Side Drawer Overlay */}
      {drawerOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Side Drawer */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-[#0a0a0a] z-[70] transform transition-transform duration-300 border-r border-white/10 ${drawerOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center font-orbitron font-black text-white text-xs">GP</div>
            <span className="font-orbitron font-bold text-lg">MENU</span>
          </div>

          <nav className="flex-1 space-y-2">
            {drawerItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setView(item.id as any); setDrawerOpen(false); }}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${currentView === item.id ? 'bg-white/10 text-cyan-400' : 'text-gray-400 hover:bg-white/5'}`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <button 
            onClick={() => { onLogout(); setDrawerOpen(false); }}
            className="w-full mt-auto flex items-center gap-4 px-4 py-4 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all font-bold text-sm mb-4"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>

      <header className="p-5 flex items-center justify-between glass-card border-b border-white/5 z-20">
        <div className="flex items-center gap-2.5" onClick={() => setView('dashboard')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center font-orbitron font-black text-xs text-white shadow-lg shadow-cyan-500/20">GP</div>
          <span className="font-orbitron font-bold text-sm tracking-tight bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">GALAXY PROFIT</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/5 px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
            <span className="text-cyan-400 text-[10px] font-black">{CURRENCY}</span>
            <span className="font-bold text-xs">{balance.toLocaleString()}</span>
          </div>
          <button onClick={() => setDrawerOpen(true)} className="text-white hover:text-cyan-400 transition-colors btn-active p-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-28 p-5 scroll-smooth relative">
        <div className="page-transition">
          {children}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-card border-t border-white/5 px-4 py-4 flex justify-between items-center z-30 pb-6">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as any)}
            className={`flex flex-col items-center gap-1.5 transition-all btn-active ${
              currentView === item.id || (item.id === 'plans' && currentView === 'investment') ? 'text-cyan-400 scale-110' : 'text-gray-500'
            }`}
          >
            {item.icon(currentView === item.id || (item.id === 'plans' && currentView === 'investment'))}
            <span className="text-[9px] font-bold uppercase tracking-[0.1em]">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="absolute top-[-15%] right-[-15%] w-80 h-80 bg-purple-600/5 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-[-15%] left-[-15%] w-80 h-80 bg-cyan-600/5 blur-[120px] rounded-full -z-10"></div>
    </div>
  );
};
