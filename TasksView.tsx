
import React from 'react';
import { DAILY_TASKS } from '../constants';

const TasksView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center pt-2">
        <h2 className="font-orbitron text-xl font-bold text-white">DAILY MISSIONS</h2>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Complete goals to earn extra credits</p>
      </div>

      <div className="space-y-3">
        {DAILY_TASKS.map((task) => (
          <div key={task.id} className="glass-card rounded-2xl p-4 border border-white/10 flex gap-4 items-start group hover:border-cyan-400/30 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-600/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
              🎯
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm">{task.title}</h3>
                  <p className="text-[10px] text-gray-500 leading-tight">{task.description}</p>
                </div>
                <div className="text-xs font-orbitron font-black text-cyan-400">+{task.reward} PKR</div>
              </div>
              
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-full w-[40%]" style={{ width: Math.random() * 80 + '%' }}></div>
              </div>
              
              <div className="flex justify-between items-center text-[8px] font-bold text-gray-500 uppercase tracking-widest">
                <span>Progress: Ongoing</span>
                <span>Reward Lock: 24h</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bonus Area */}
      <div className="bg-gradient-to-r from-purple-600/40 to-cyan-500/40 p-6 rounded-3xl border border-white/10 text-center relative overflow-hidden group shadow-xl">
        <div className="relative z-10">
          <h3 className="font-orbitron font-black text-lg mb-1">STREAK BONUS</h3>
          <p className="text-xs text-white/70 mb-4">You are on a 3 day login streak!</p>
          <button className="bg-white text-black px-6 py-2 rounded-xl font-bold text-xs hover:bg-cyan-400 hover:text-white transition-colors">
            CLAIM 20 PKR NOW
          </button>
        </div>
        <div className="absolute -right-5 -bottom-5 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-all"></div>
      </div>
    </div>
  );
};

export default TasksView;
