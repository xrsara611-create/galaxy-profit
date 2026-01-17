
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onGoToSignUp: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const isPasswordValid = password.length >= 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid) return;
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const isMockAdmin = email.toLowerCase().includes('admin');
      const mockUser: User = {
        id: 'u_' + Math.random().toString(36).substr(2, 9),
        name: isMockAdmin ? 'Galaxy Admin' : 'Cosmic Earner',
        email: email,
        balance: 0, // Reset starting balance to 0 PKR
        totalAdsWatched: 0,
        dailyEarnings: 0,
        referralCode: 'GALAXY-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
        referrals: 0,
        isAdmin: isMockAdmin
      };
      onLogin(mockUser);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="h-screen max-w-md mx-auto bg-black flex flex-col items-center justify-center p-8 relative overflow-hidden transition-all duration-500">
      <div className="absolute inset-0 z-0 opacity-30">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="absolute bg-white rounded-full animate-pulse" 
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2}px`,
              height: `${Math.random() * 2}px`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="z-10 w-full text-center">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-400 to-purple-600 mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(0,242,255,0.4)] mb-8 transform hover:rotate-12 transition-transform duration-500">
          <span className="font-orbitron font-black text-4xl text-white">GP</span>
        </div>
        
        <h1 className="font-orbitron text-3xl font-bold mb-2 tracking-tighter bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">GALAXY PROFIT</h1>
        <p className="text-gray-500 text-sm mb-12 uppercase tracking-[0.2em] font-light">Earn Beyond Limits</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-left">
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block tracking-widest">Gmail Address</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400/50 transition-all placeholder:text-gray-700"
              required
            />
          </div>
          <div className="text-left">
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block tracking-widest">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none transition-all placeholder:text-gray-700 ${
                password.length === 0 ? 'border-white/10' : 
                isPasswordValid ? 'border-green-500/30' : 'border-red-500/30'
              }`}
              required
            />
            <p className={`text-[10px] mt-1.5 ml-2 font-bold uppercase tracking-wider ${isPasswordValid ? 'text-green-500/70' : 'text-red-500/70'}`}>
              {isPasswordValid ? 'Password Secure' : 'Minimum 8 Characters Required'}
            </p>
          </div>
          
          <button
            type="submit"
            disabled={loading || !isPasswordValid}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:translate-y-[-2px] active:scale-95 disabled:opacity-50 font-orbitron text-xs tracking-[0.3em] uppercase"
          >
            {loading ? 'CONNECTING...' : 'Login'}
          </button>
        </form>

        <div className="mt-8 text-xs">
          <span className="text-gray-600">NEW TO THE GALAXY?</span>
          <button 
            onClick={onGoToSignUp}
            className="text-cyan-400 font-bold ml-2 hover:text-white transition-colors"
          >
            SIGN UP
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
