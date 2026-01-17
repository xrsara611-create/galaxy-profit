
import React from 'react';
import { PLANS } from '../constants';
import { Plan } from '../types';

interface PlansViewProps {
  onSelectPlan: (plan: Plan) => void;
}

const PlansView: React.FC<PlansViewProps> = ({ onSelectPlan }) => {
  return (
    <div className="space-y-6 page-transition">
      <div className="text-center pt-2">
        <h2 className="font-bold text-2xl text-white">Investment Plans</h2>
        <p className="text-sm text-gray-500 mt-1">Select a package to start earning</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {PLANS.map((plan) => (
          <div key={plan.id} className="glass-card rounded-3xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{plan.name}</h3>
                <div className="text-2xl font-black text-cyan-400 mt-1">Rs {plan.price}</div>
              </div>
              <div className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-cyan-500/20">
                {plan.durationDays} Days
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Daily Profit</span>
                <span className="font-bold text-white">Rs {plan.dailyProfit}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Daily Ad</span>
                <span className="font-bold text-white">{plan.dailyAds}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-white/5 pt-3">
                <span className="text-gray-500">Total Profit</span>
                <span className="font-bold text-green-400">Rs {plan.totalProfit}</span>
              </div>
            </div>

            <button 
              onClick={() => onSelectPlan(plan)}
              className="w-full bg-gradient-to-r from-cyan-500 to-green-400 text-black py-4 rounded-2xl font-black transition-all btn-active border border-white/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] text-sm uppercase tracking-widest"
            >
              Invest Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlansView;
