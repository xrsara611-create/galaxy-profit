
import React, { useState } from 'react';

interface SignUpProps {
  onGoToLogin: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onGoToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobile: ''
  });
  const [loading, setLoading] = useState(false);

  const isPasswordValid = formData.password.length >= 8;
  const isConfirmValid = formData.password === formData.confirmPassword && formData.confirmPassword.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPasswordValid || !isConfirmValid) return;
    setLoading(true);
    
    // Simulate account creation
    setTimeout(() => {
      setLoading(false);
      onGoToLogin(); // Redirect to login as requested
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-black flex flex-col items-center justify-center p-8 relative overflow-y-auto animate-in fade-in slide-in-from-right duration-500">
      <div className="z-10 w-full text-center py-10">
        <h1 className="font-orbitron text-3xl font-bold mb-2 tracking-tighter">JOIN THE GALAXY</h1>
        <p className="text-gray-400 text-sm mb-8">Start your journey to profit today.</p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400/50 transition-all placeholder:text-gray-600"
              required
            />
          </div>

          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400/50 transition-all placeholder:text-gray-600"
              required
            />
          </div>

          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none transition-all placeholder:text-gray-600 ${
                formData.password.length === 0 ? 'border-white/10' : 
                isPasswordValid ? 'border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]' : 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              }`}
              required
            />
            <p className={`text-[10px] mt-1 ml-2 font-bold ${isPasswordValid ? 'text-green-400' : 'text-red-400'}`}>
              8 Character
            </p>
          </div>

          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none transition-all placeholder:text-gray-600 ${
                formData.confirmPassword.length === 0 ? 'border-white/10' : 
                isConfirmValid ? 'border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]' : 'border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              }`}
              required
            />
          </div>

          <div>
            <label className="text-[10px] text-gray-500 font-bold uppercase ml-2 mb-1 block">Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              placeholder="+92 300 0000000"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-cyan-400/50 transition-all placeholder:text-gray-600"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !isPasswordValid || !isConfirmValid}
            className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-cyan-500/20 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 font-orbitron text-sm tracking-widest mt-4"
          >
            {loading ? 'CREATING...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-sm">
          <span className="text-gray-500">Already have an account? </span>
          <button 
            onClick={onGoToLogin}
            className="text-cyan-400 font-bold ml-1 hover:underline active:scale-95 transition-transform inline-block"
          >
            Sign In
          </button>
        </div>
      </div>

      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-cyan-600/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-purple-600/10 blur-[100px] rounded-full"></div>
    </div>
  );
};

export default SignUp;
