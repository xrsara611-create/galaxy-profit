
import React from 'react';
import { InvestmentRecord } from '../types';

interface PlanHistoryProps {
  history: InvestmentRecord[];
}

const PlanHistory: React.FC<PlanHistoryProps> = ({ history }) => {
  return (
    <div className="space-y-6 page-transition">
      <div className="text-center pt-2">
        <h2 className="font-orbitron text-xl font-bold text-white">PLAN HISTORY</h2>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Active & Pending Investments</p>
      </div>

      <div className="space-y-3">
        {history.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-gray-600 italic border border-dashed border-white/10">
            No active or pending plans found.
          </div>
        ) : (
          history.map((record) => (
            <div key={record.id} className="glass-card rounded-2xl p-4 border border-white/10 flex justify-between items-center group">
              <div>
                <h3 className="font-bold text-sm text-white">{record.planName}</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">{record.timestamp}</p>
                <p className="text-[9px] text-cyan-400/70 font-mono mt-1">TRX: {record.trxId}</p>
              </div>
              <div className="text-right">
                <div className="font-bold text-sm text-white">Rs {record.amount}</div>
                <div className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full inline-block mt-2 ${
                  record.status === 'Approved' ? 'bg-green-500/20 text-green-400' : 
                  record.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {record.status}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PlanHistory;
