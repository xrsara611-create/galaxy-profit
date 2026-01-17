
import React from 'react';
import { WithdrawalRequest } from '../types';

interface WithdrawHistoryProps {
  history: WithdrawalRequest[];
}

const WithdrawHistory: React.FC<WithdrawHistoryProps> = ({ history }) => {
  return (
    <div className="space-y-6 page-transition">
      <div className="text-center pt-2">
        <h2 className="font-orbitron text-xl font-bold text-white">WITHDRAW HISTORY</h2>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Withdrawal Transaction Records</p>
      </div>

      <div className="space-y-3">
        {history.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-gray-600 italic border border-dashed border-white/10">
            No withdrawal records found.
          </div>
        ) : (
          history.map((req) => (
            <div key={req.id} className="glass-card rounded-2xl p-4 border border-white/10 flex justify-between items-center">
              <div>
                <div className="font-bold text-sm text-white">{req.method} Transfer</div>
                <div className="text-[10px] text-gray-500">{req.timestamp}</div>
                <p className="text-[9px] text-gray-500 mt-1 font-mono">{req.accountNumber}</p>
              </div>
              <div className="text-right">
                <div className="font-orbitron font-bold text-white text-sm">-{req.amount} PKR</div>
                <div className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full inline-block mt-2 ${
                  req.status === 'Approved' ? 'bg-green-500/20 text-green-400' : 
                  req.status === 'Rejected' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {req.status}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default WithdrawHistory;
