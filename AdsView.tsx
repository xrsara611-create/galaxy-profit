
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { PLANS } from '../constants';

interface AdsViewProps {
  user: User;
  onReward: (amount: number) => void;
}

const AdsView: React.FC<AdsViewProps> = ({ user, onReward }) => {
  const [activeAd, setActiveAd] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Determine reward based on plan.
  const activePlan = PLANS.find(p => p.id === user.activePlanId);
  const rewardAmount = activePlan ? activePlan.dailyProfit : 0;

  useEffect(() => {
    let timer: number;
    if (activeAd && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (activeAd && timeLeft === 0) {
      setIsFinished(true);
    }
    return () => clearInterval(timer);
  }, [activeAd, timeLeft]);

  const startAd = () => {
    if (!activePlan) {
      alert("Please activate an investment plan first!");
      return;
    }
    setActiveAd(true);
    setTimeLeft(15);
    setIsFinished(false);
  };

  const claimReward = () => {
    onReward(rewardAmount);
    setActiveAd(false);
    setIsFinished(false);
  };

  if (activeAd) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex flex-col p-6 page-transition">
        <div className="flex-1 flex flex-col items-center justify-center space-y-8">
          <div className="text-center">
            <h2 className="text-gray-400 text-xs font-bold tracking-widest uppercase mb-2">Transmission</h2>
            <h1 className="text-2xl font-bold">Watching Ad...</h1>
          </div>

          <div className="w-full aspect-video bg-white/5 rounded-3xl overflow-hidden relative border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.1)]">
            <img src={`https://picsum.photos/seed/${user.id}/400/225`} alt="ad content" className="w-full h-full object-cover opacity-50 grayscale" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-cyan-400/10 border-t-cyan-400 animate-spin"></div>
              <div className="absolute font-orbitron font-bold text-4xl text-cyan-400">
                {timeLeft}
              </div>
            </div>
          </div>
        </div>

        {isFinished ? (
          <button 
            onClick={claimReward}
            className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 py-5 rounded-2xl font-bold text-black shadow-lg animate-bounce uppercase tracking-widest font-orbitron text-sm"
          >
            Claim Rs {rewardAmount}
          </button>
        ) : (
          <div className="w-full bg-white/5 py-5 rounded-2xl font-bold text-gray-500 text-center border border-white/10 uppercase tracking-widest text-sm">
            Please wait...
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 page-transition">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Ad Watch</h2>
        <span className="text-[10px] bg-white/10 px-2 py-1 rounded-lg border border-white/10 text-gray-400 font-bold uppercase tracking-wider">Daily Ad: 1/1</span>
      </div>

      {!activePlan ? (
        <div className="glass-card rounded-3xl p-8 border border-white/10 text-center space-y-4">
          <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto text-yellow-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="font-bold text-lg">No Active Plan</h3>
          <p className="text-sm text-gray-500">You must invest in a plan to start earning from ads.</p>
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-6 border border-white/10 text-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
             </svg>
          </div>
          <h3 className="font-bold text-lg">Daily Profit Ad</h3>
          <p className="text-sm text-gray-500 mt-1 mb-6">Watching this ad will credit <span className="text-cyan-400 font-bold">Rs {rewardAmount}</span> to your balance.</p>
          
          <button 
            onClick={startAd}
            className="w-full bg-cyan-500 text-black py-4 rounded-2xl font-bold btn-active shadow-lg shadow-cyan-500/20 uppercase tracking-widest text-sm"
          >
            Watch Now
          </button>
        </div>
      )}

      <div className="p-8 text-center text-gray-800 text-[10px] uppercase tracking-widest font-bold">
        Secure AD Stream System V2.5
      </div>
    </div>
  );
};

export default AdsView;
