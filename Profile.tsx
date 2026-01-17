
import React from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="space-y-6 page-transition">
      <div className="text-center pt-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 mx-auto mb-4 flex items-center justify-center text-3xl font-bold shadow-lg shadow-cyan-500/20">
          {user.name.charAt(0)}
        </div>
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-gray-500 text-sm mt-1">{user.email}</p>
      </div>

      <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-4">
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <span className="text-gray-400 text-sm font-medium">User ID</span>
          <span className="text-white font-mono text-xs">{user.id}</span>
        </div>
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <span className="text-gray-400 text-sm font-medium">Mobile Number</span>
          <span className="text-white text-sm font-bold">{user.mobile || "Not Linked"}</span>
        </div>
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <span className="text-gray-400 text-sm font-medium">Account Status</span>
          <span className="bg-green-500/10 text-green-400 text-[10px] font-black uppercase px-2 py-1 rounded-lg">Verified Explorer</span>
        </div>
        <div className="flex justify-between items-center pt-2">
          <span className="text-gray-400 text-sm font-medium">Current Balance</span>
          <span className="text-cyan-400 font-bold text-lg">{user.balance} PKR</span>
        </div>
      </div>

      <div className="p-6 text-center">
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Galaxy Profit Security Core v2.5</p>
      </div>
    </div>
  );
};

export default Profile;
