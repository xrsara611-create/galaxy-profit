
import React from 'react';
import { WithdrawalRequest } from '../types';

interface AdminPanelProps {
  withdrawals: WithdrawalRequest[];
  setWithdrawals: (reqs: WithdrawalRequest[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ withdrawals, setWithdrawals }) => {
  const updateStatus = (id: string, status: 'Approved' | 'Rejected') => {
    setWithdrawals(
      withdrawals.map(w => w.id === id ? { ...w, status } : w)
    );
  };

  const pendingCount = withdrawals.filter(w => w.status === 'Pending').length;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-orbitron text-xl font-bold">CONTROL CENTER</h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Withdrawal Management</p>
        </div>
        <div className="bg-cyan-500/20 px-3 py-1 rounded-lg border border-cyan-400/20 flex flex-col items-center">
          <span className="text-[8px] text-cyan-400 uppercase font-bold">Queue</span>
          <span className="font-orbitron text-lg font-bold">{pendingCount}</span>
        </div>
      </div>

      <div className="space-y-3">
        {withdrawals.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-gray-600 italic border border-dashed border-white/10">
            The galaxy is quiet. No requests found.
          </div>
        ) : (
          withdrawals.map((req) => (
            <div key={req.id} className="glass-card rounded-2xl p-4 border border-white/10 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm">{req.userName}</h3>
                  <p className="text-[10px] text-gray-500">{req.method} • {req.accountNumber}</p>
                </div>
                <div className="text-right">
                  <div className="font-orbitron font-bold text-cyan-400">{req.amount} PKR</div>
                  <div className="text-[10px] text-gray-500">{req.timestamp}</div>
                </div>
              </div>

              {req.status === 'Pending' ? (
                <div className="flex gap-2">
                  <button 
                    onClick={() => updateStatus(req.id, 'Approved')}
                    className="flex-1 bg-green-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-green-500 transition-colors"
                  >
                    APPROVE
                  </button>
                  <button 
                    onClick={() => updateStatus(req.id, 'Rejected')}
                    className="flex-1 bg-red-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-red-500 transition-colors"
                  >
                    REJECT
                  </button>
                </div>
              ) : (
                <div className={`text-center py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                  req.status === 'Approved' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}>
                  {req.status}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Admin Stats Mock */}
      <div className="grid grid-cols-2 gap-3 opacity-50">
        <div className="glass-card rounded-2xl p-4 border border-white/5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Payouts</p>
          <div className="font-orbitron text-sm font-bold">120,450 PKR</div>
        </div>
        <div className="glass-card rounded-2xl p-4 border border-white/5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Explorers</p>
          <div className="font-orbitron text-sm font-bold">1,242</div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
