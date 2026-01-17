
export interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  totalAdsWatched: number;
  dailyEarnings: number;
  referralCode: string;
  referrals: number;
  isAdmin: boolean;
  activePlanId?: string; 
  mobile?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  dailyProfit: number;
  dailyAds: number;
  durationDays: number;
  totalProfit: number;
}

export interface InvestmentRecord {
  id: string;
  planId: string;
  planName: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Expired';
  timestamp: string;
  trxId: string;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  method: 'JazzCash' | 'EasyPaisa';
  accountNumber: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  timestamp: string;
}

export interface Ad {
  id: string;
  title: string;
  reward: number;
  duration: number;
  thumbnail: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
}
