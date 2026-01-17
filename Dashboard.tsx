
import React from 'react';
import { User } from '../types';
import { CURRENCY } from '../constants';

interface DashboardProps {
  user: User;
  setView: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setView }) => {
  const stats = [
    { 
      label: 'Total Ads', 
      value: user.totalAdsWatched, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553 2.276A1 1 0 0120 13.17V17a2 2 0 01-2 2h-2M9 5a2 2 0 114 0 2 2 0 01-4 0zM15 7h5m-5 4h5m-5 4h5M5 5a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2H5z" />
        </svg>
      ), 
      color: 'text-cyan-400' 
    },
    { 
      label: 'Today', 
      value: `${CURRENCY} ${user.dailyEarnings}`, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ), 
      color: 'text-green-400' 
    },
    { 
      label: 'Invites', 
      value: user.referrals, 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ), 
      color: 'text-purple-400' 
    },
  ];

  return (
    <div className="space-y-6 page-transition">
      {/* Welcome Hero */}
      <div className="glass-card rounded-3xl p-6 relative overflow-hidden group">
        <div className="relative z-10">
          <p className="text-gray-400 text-sm font-medium">Available Balance</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-cyan-400 font-orbitron text-4xl font-black">{user.balance.toLocaleString()}</span>
            <span className="text-gray-400 text-sm font-bold">{CURRENCY}</span>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button 
              onClick={() => setView('ads')}
              className="flex-1 bg-cyan-500 text-black font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-95 transition-transform"
            >
              Watch & Earn
            </button>
            <button 
              onClick={() => setView('withdraw')}
              className="flex-1 bg-white/10 text-white font-bold py-3 rounded-xl text-sm hover:bg-white/20 active:scale-95 transition-transform border border-white/5"
            >
              Withdraw
            </button>
          </div>
        </div>
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full group-hover:bg-cyan-500/20 transition-all"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-3 text-center border border-white/5">
            <div className={`flex justify-center mb-1 ${stat.color}`}>{stat.icon}</div>
            <div className={`text-[10px] font-bold uppercase tracking-tighter opacity-70 mb-1`}>{stat.label}</div>
            <div className={`text-xs font-orbitron font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="font-orbitron text-[10px] font-bold tracking-widest text-gray-500 px-1">QUICK ACTIONS</h3>
        
        <button 
          onClick={() => setView('plans')}
          className="w-full glass-card hover:bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between group transition-all btn-active"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-sm">Investment Plans</div>
              <div className="text-[10px] text-gray-500">View packages to increase earnings</div>
            </div>
          </div>
          <span className="text-purple-400 group-hover:translate-x-1 transition-transform">→</span>
        </button>

        <button 
          onClick={() => setView('referrals')}
          className="w-full glass-card hover:bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between group transition-all btn-active"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-sm">Invite Friends</div>
              <div className="text-[10px] text-gray-500">Earn commission from referrals</div>
            </div>
          </div>
          <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* Recent Activity Mock */}
      <div className="space-y-3 pb-4">
        <h3 className="font-orbitron text-[10px] font-bold tracking-widest text-gray-500 px-1">TRANSMISSIONS</h3>
        <div className="space-y-2 opacity-50">
          {[
            { msg: 'System Initialized', time: 'Just now', val: '0' },
            { msg: 'Account Secure', time: '1m ago', val: '✓' },
          ].map((act, i) => (
            <div key={i} className="flex justify-between items-center px-1 text-[10px] uppercase font-bold tracking-tight">
              <span className="text-gray-300">{act.msg}</span>
              <div className="flex gap-2">
                <span className="text-gray-500">{act.time}</span>
                <span className="text-cyan-400">{act.val}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
