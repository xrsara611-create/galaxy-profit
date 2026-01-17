
import React, { useState } from 'react';
import { User, WithdrawalRequest } from '../types';
import { MIN_WITHDRAWAL, CURRENCY } from '../constants';

interface WithdrawProps {
  user: User;
  addWithdrawal: (req: WithdrawalRequest) => void;
  history: WithdrawalRequest[];
  updateBalance: (amount: number) => void;
}

const Withdraw: React.FC<WithdrawProps> = ({ user, addWithdrawal, history, updateBalance }) => {
  const [method, setMethod] = useState<'JazzCash' | 'EasyPaisa'>('JazzCash');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('');
  const [error, setError] = useState('');

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const amt = parseFloat(amount);

    if (amt < MIN_WITHDRAWAL) {
      setError(`Minimum withdrawal is ${MIN_WITHDRAWAL} ${CURRENCY}`);
      return;
    }
    if (amt > user.balance) {
      setError('Insufficient balance');
      return;
    }
    if (account.length < 10) {
      setError('Invalid account number');
      return;
    }

    const newRequest: WithdrawalRequest = {
      id: 'WR' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      userId: user.id,
      userName: user.name,
      amount: amt,
      method: method,
      accountNumber: account,
      status: 'Pending',
      timestamp: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    addWithdrawal(newRequest);
    updateBalance(-amt);
    setAmount('');
  };

  return (
    <div className="space-y-6 page-transition">
      <div className="text-center">
        <h2 className="font-orbitron text-xl font-bold">WITHDRAW EARNINGS</h2>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-medium">Safe Transfer to Earth Banks</p>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-2xl text-red-400 text-sm text-center font-bold">
          {error}
        </div>
      )}

      <form onSubmit={handleWithdraw} className="space-y-4">
        <div className="flex gap-2">
          <button 
            type="button"
            onClick={() => setMethod('JazzCash')}
            className={`flex-1 py-4 rounded-2xl font-bold transition-all border ${method === 'JazzCash' ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-gray-500 border-white/10'}`}
          >
            JazzCash
          </button>
          <button 
            type="button"
            onClick={() => setMethod('EasyPaisa')}
            className={`flex-1 py-4 rounded-2xl font-bold transition-all border ${method === 'EasyPaisa' ? 'bg-purple-600 text-white border-purple-500' : 'bg-white/5 text-gray-500 border-white/10'}`}
          >
            EasyPaisa
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Account Number</label>
          <input
            type="tel"
            placeholder="e.g. 0300 1234567"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-cyan-400 transition-all font-orbitron"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Amount ({CURRENCY})</label>
          <input
            type="number"
            placeholder={`Min ${MIN_WITHDRAWAL}`}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-cyan-400 transition-all font-orbitron"
            required
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black py-4 rounded-2xl shadow-lg hover:shadow-cyan-500/20 active:scale-95 transition-all font-orbitron text-sm tracking-widest"
        >
          INITIATE TRANSFER
        </button>
      </form>

      <div className="p-4 text-center">
         <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Withdrawal processing takes 12-24 hours</p>
      </div>
    </div>
  );
};

export default Withdraw;
