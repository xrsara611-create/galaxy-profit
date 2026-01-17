
import React, { useState } from 'react';
import { User } from '../types';

interface ReferralsProps {
  user: User;
}

const Referrals: React.FC<ReferralsProps> = ({ user }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center pt-4">
        <div className="w-24 h-24 bg-gradient-to-b from-cyan-400 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(112,0,255,0.2)]">
          🛰️
        </div>
        <h2 className="font-orbitron text-xl font-bold">EXPAND YOUR NETWORK</h2>
        <p className="text-gray-400 text-sm mt-2 max-w-[250px] mx-auto">Build a galactic empire by inviting friends and earn 50 PKR for every new explorer.</p>
      </div>

      <div className="glass-card rounded-3xl p-6 border border-white/10 text-center relative overflow-hidden">
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Your Space Identification Code</p>
        <div className="font-orbitron text-2xl font-black text-white tracking-widest mb-6 bg-white/5 py-3 rounded-xl border border-dashed border-white/20 select-all">
          {user.referralCode}
        </div>
        
        <button 
          onClick={copyCode}
          className={`w-full py-3 rounded-xl font-bold transition-all ${copied ? 'bg-green-500 text-white' : 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'}`}
        >
          {copied ? 'COPIED TO SHIP' : 'COPY RECRUITMENT LINK'}
        </button>

        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-purple-600/10 blur-3xl rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-4 border border-white/5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Recruits</p>
          <div className="font-orbitron text-xl font-black text-cyan-400">{user.referrals}</div>
        </div>
        <div className="glass-card rounded-2xl p-4 border border-white/5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Bonus</p>
          <div className="font-orbitron text-xl font-black text-purple-400">{user.referrals * 50} <span className="text-[10px]">PKR</span></div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-orbitron text-xs font-bold tracking-widest text-gray-500 text-center">HOW IT WORKS</h3>
        <div className="flex gap-4 justify-between">
          {[
            { step: '1', icon: '📝', text: 'Share your code' },
            { step: '2', icon: '👤', text: 'Friend signs up' },
            { step: '3', icon: '💰', text: 'Receive reward' },
          ].map((item, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 text-center">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl">{item.icon}</div>
              <p className="text-[10px] font-bold text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Referrals;
