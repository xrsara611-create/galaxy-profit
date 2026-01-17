
import { Plan, Task } from './types';

export const MIN_WITHDRAWAL = 500;
export const CURRENCY = "PKR";

export const PLANS: Plan[] = [
  { 
    id: 'p1', 
    name: 'Plan 1', 
    price: 500, 
    dailyProfit: 50, 
    dailyAds: 1, 
    durationDays: 30, 
    totalProfit: 1500 
  },
  { 
    id: 'p2', 
    name: 'Plan 2', 
    price: 1000, 
    dailyProfit: 100, 
    dailyAds: 1, 
    durationDays: 30, 
    totalProfit: 3000 
  },
  { 
    id: 'p3', 
    name: 'Plan 3', 
    price: 2000, 
    dailyProfit: 200, 
    dailyAds: 1, 
    durationDays: 30, 
    totalProfit: 6000 
  },
  { 
    id: 'p4', 
    name: 'Plan 4', 
    price: 5000, 
    dailyProfit: 500, 
    dailyAds: 1, 
    durationDays: 30, 
    totalProfit: 15000 
  }
];

// Fix: Added missing DAILY_TASKS export to resolve Module '"../constants"' has no exported member 'DAILY_TASKS'
export const DAILY_TASKS: Task[] = [
  { 
    id: 't1', 
    title: 'Daily Check-in', 
    description: 'Log in daily to maintain your earning streak and claim 10 PKR.', 
    reward: 10 
  },
  { 
    id: 't2', 
    title: 'Ad Specialist', 
    description: 'Complete 5 ad views to unlock additional credit bonuses.', 
    reward: 25 
  },
  { 
    id: 't3', 
    title: 'Network Expansion', 
    description: 'Successfully invite 2 new explorers to the Galaxy network.', 
    reward: 100 
  }
];
