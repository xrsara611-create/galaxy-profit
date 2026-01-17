
import React, { useState } from 'react';
import { Plan, InvestmentRecord } from '../types';

interface InvestmentViewProps {
  plan: Plan;
  onBack: () => void;
  onInvest: (record: InvestmentRecord) => void;
}

const InvestmentView: React.FC<InvestmentViewProps> = ({ plan, onBack, onInvest }) => {
  const [trxId, setTrxId] = useState('');
  const [holderName, setHolderName] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const isTrxValid = trxId.length === 12;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isTrxValid) return;

    const record: InvestmentRecord = {
      id: 'INV' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      planId: plan.id,
      planName: plan.name,
      amount: plan.price,
      status: 'Pending',
      timestamp: new Date().toLocaleString(),
      trxId: trxId
    };

    onInvest(record);
  };

  return (
    <div className="space-y-6 page-transition">
      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-medium">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Plans
      </button>

      <div className="text-center">
        <h2 className="text-2xl font-bold">Checkout</h2>
        <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">Plan: {plan.name} (Rs {plan.price})</p>
      </div>

      <div className="rounded-3xl p-6 border border-white/10 space-y-8 bg-transparent">
        <div>
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Payment Method</h3>
          <div className="flex gap-4">
            <div className="flex-1 p-3 rounded-2xl flex items-center justify-start gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]"></span>
              <span className="text-sm font-bold">JazzCash / EasyPaisa</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center p-2">
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Account Number</p>
              <p className="text-xl font-bold text-cyan-400">03215624371</p>
            </div>
            <button onClick={() => copyToClipboard('03215624371', 'number')} className="p-2.5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all">
              {copied === 'number' ? '✅' : '📋'}
            </button>
          </div>

          <div className="flex justify-between items-center p-2">
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Holder Name</p>
              <p className="text-xl font-bold text-white">Umar Aslam</p>
            </div>
            <button onClick={() => copyToClipboard('Umar Aslam', 'name')} className="p-2.5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all">
              {copied === 'name' ? '✅' : '📋'}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 pt-6 border-t border-white/5">
          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Your Holder Name</label>
            <input
              type="text"
              placeholder="Enter your account name"
              value={holderName}
              onChange={(e) => setHolderName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400 transition-all"
              required
            />
          </div>
          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Trx Id (12 Digits)</label>
            <input
              type="text"
              placeholder="12 Digit"
              maxLength={12}
              value={trxId}
              onChange={(e) => setTrxId(e.target.value.replace(/\D/g, ''))}
              className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none transition-all font-mono tracking-widest ${
                trxId.length === 0 ? 'border-white/10' : 
                isTrxValid ? 'border-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.2)]' : 'border-red-500/80'
              }`}
              required
            />
            {trxId.length > 0 && !isTrxValid && (
              <p className="text-[9px] text-red-400 font-bold mt-1.5 ml-2 uppercase">Required exactly 12 digits ({trxId.length}/12)</p>
            )}
          </div>

          <button 
            type="submit"
            disabled={!isTrxValid || !holderName}
            className="w-full bg-gradient-to-r from-cyan-500 to-green-500 text-black font-black py-4 rounded-2xl shadow-lg hover:shadow-cyan-500/20 active:scale-95 transition-all uppercase tracking-widest text-sm disabled:opacity-50"
          >
            Submit Transaction
          </button>
        </form>
      </div>
    </div>
  );
};

export default InvestmentView;
