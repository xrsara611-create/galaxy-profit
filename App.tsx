
import React, { useState, useEffect } from 'react';
import { User, WithdrawalRequest, Plan, InvestmentRecord } from './types';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import AdminPanel from './pages/AdminPanel';
import Withdraw from './pages/Withdraw';
import AdsView from './pages/AdsView';
import Referrals from './pages/Referrals';
import PlansView from './pages/PlansView';
import InvestmentView from './pages/InvestmentView';
import PlanHistory from './pages/PlanHistory';
import WithdrawHistory from './pages/WithdrawHistory';
import Profile from './pages/Profile';
import { Layout } from './components/Layout';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [view, setView] = useState<'dashboard' | 'ads' | 'withdraw' | 'referrals' | 'plans' | 'admin' | 'investment' | 'planHistory' | 'withdrawHistory' | 'profile'>('dashboard');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [investments, setInvestments] = useState<InvestmentRecord[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('gp_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (userData: User) => {
    const freshUser = { ...userData, balance: 0, dailyEarnings: 0 };
    setUser(freshUser);
    localStorage.setItem('gp_user', JSON.stringify(freshUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gp_user');
    setAuthView('login');
  };

  const updateBalance = (amount: number) => {
    if (!user) return;
    const updatedUser = { 
      ...user, 
      balance: user.balance + amount,
      dailyEarnings: user.dailyEarnings + (amount > 0 ? amount : 0),
      totalAdsWatched: user.totalAdsWatched + (amount > 0 && view === 'ads' ? 1 : 0)
    };
    setUser(updatedUser);
    localStorage.setItem('gp_user', JSON.stringify(updatedUser));
  };

  const openInvestment = (plan: Plan) => {
    setSelectedPlan(plan);
    setView('investment');
  };

  const addInvestment = (record: InvestmentRecord) => {
    setInvestments(prev => [record, ...prev]);
    showNotification("Successfull");
    setView('planHistory');
  };

  const addWithdrawal = (req: WithdrawalRequest) => {
    setWithdrawals(prev => [req, ...prev]);
    showNotification("Successfull");
    setView('withdrawHistory');
  };

  if (!user) {
    return authView === 'login' 
      ? <Login onLogin={handleLogin} onGoToSignUp={() => setAuthView('signup')} /> 
      : <SignUp onGoToLogin={() => setAuthView('login')} />;
  }

  return (
    <Layout 
      currentView={view} 
      setView={setView} 
      onLogout={handleLogout} 
      isAdmin={user.isAdmin}
      balance={user.balance}
      notification={notification}
    >
      {view === 'dashboard' && <Dashboard user={user} setView={setView} />}
      {view === 'ads' && <AdsView user={user} onReward={updateBalance} />}
      {view === 'withdraw' && <Withdraw user={user} addWithdrawal={addWithdrawal} history={withdrawals} updateBalance={updateBalance} />}
      {view === 'withdrawHistory' && <WithdrawHistory history={withdrawals} />}
      {view === 'referrals' && <Referrals user={user} />}
      {view === 'plans' && <PlansView onSelectPlan={openInvestment} />}
      {view === 'investment' && selectedPlan && <InvestmentView plan={selectedPlan} onBack={() => setView('plans')} onInvest={addInvestment} />}
      {view === 'planHistory' && <PlanHistory history={investments} />}
      {view === 'profile' && <Profile user={user} />}
      {view === 'admin' && user.isAdmin && <AdminPanel withdrawals={withdrawals} setWithdrawals={setWithdrawals} />}
    </Layout>
  );
};

export default App;
