export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  category: string;
  date: string;
  merchant?: string;
  isRecurring?: boolean;
  subscriptionId?: string;
}

export interface Subscription {
  id: string;
  name: string;
  category: string;
  amount: number;
  billingFrequency: 'monthly' | 'yearly' | 'weekly';
  nextBillingDate: string;
  status: 'active' | 'paused' | 'cancelled';
  icon?: string;
  color: string;
  tier?: string;
  features?: string[];
  availableTiers?: {
    name: string;
    price: number;
    features: string[];
  }[];
}

export const accountBalance = {
  checking: 12456.78,
  savings: 35890.50,
  total: 48347.28
};

export const transactions: Transaction[] = [
  {
    id: '1',
    type: 'debit',
    amount: -85.50,
    description: 'Whole Foods Market',
    category: 'Groceries',
    date: '2026-03-25',
    merchant: 'Whole Foods',
    isRecurring: false
  },
  {
    id: '2',
    type: 'credit',
    amount: 3200.00,
    description: 'Salary Deposit',
    category: 'Income',
    date: '2026-03-25',
    isRecurring: false
  },
  {
    id: '3',
    type: 'debit',
    amount: -45.00,
    description: 'Uber Ride',
    category: 'Transportation',
    date: '2026-03-24',
    merchant: 'Uber',
    isRecurring: false
  },
  {
    id: '4',
    type: 'debit',
    amount: -120.00,
    description: 'Electric Company',
    category: 'Utilities',
    date: '2026-03-23',
    merchant: 'PG&E',
    isRecurring: false
  },
  {
    id: '5',
    type: 'debit',
    amount: -67.89,
    description: 'Amazon Purchase',
    category: 'Shopping',
    date: '2026-03-22',
    merchant: 'Amazon',
    isRecurring: false
  },
  {
    id: '6',
    type: 'debit',
    amount: -15.99,
    description: 'Netflix Subscription',
    category: 'Entertainment',
    date: '2026-03-21',
    merchant: 'Netflix',
    isRecurring: true,
    subscriptionId: 'sub-1'
  },
  {
    id: '7',
    type: 'debit',
    amount: -52.30,
    description: 'Shell Gas Station',
    category: 'Transportation',
    date: '2026-03-20',
    merchant: 'Shell',
    isRecurring: false
  },
  {
    id: '8',
    type: 'credit',
    amount: 150.00,
    description: 'Refund - Best Buy',
    category: 'Refund',
    date: '2026-03-19',
    merchant: 'Best Buy',
    isRecurring: false
  },
  {
    id: '9',
    type: 'debit',
    amount: -89.99,
    description: 'Target',
    category: 'Shopping',
    date: '2026-03-18',
    merchant: 'Target',
    isRecurring: false
  },
  {
    id: '10',
    type: 'debit',
    amount: -1250.00,
    description: 'Rent Payment',
    category: 'Housing',
    date: '2026-03-15',
    merchant: 'Property Management',
    isRecurring: false
  },
  {
    id: '11',
    type: 'debit',
    amount: -9.99,
    description: 'Spotify Premium',
    category: 'Entertainment',
    date: '2026-03-14',
    merchant: 'Spotify',
    isRecurring: true,
    subscriptionId: 'sub-2'
  },
  {
    id: '12',
    type: 'debit',
    amount: -12.99,
    description: 'Disney+ Subscription',
    category: 'Entertainment',
    date: '2026-03-10',
    merchant: 'Disney+',
    isRecurring: true,
    subscriptionId: 'sub-3'
  },
  {
    id: '13',
    type: 'debit',
    amount: -19.99,
    description: 'Adobe Creative Cloud',
    category: 'Software',
    date: '2026-03-08',
    merchant: 'Adobe',
    isRecurring: true,
    subscriptionId: 'sub-4'
  },
  {
    id: '14',
    type: 'debit',
    amount: -14.99,
    description: 'ChatGPT Plus',
    category: 'Software',
    date: '2026-03-05',
    merchant: 'OpenAI',
    isRecurring: true,
    subscriptionId: 'sub-5'
  },
  {
    id: '15',
    type: 'debit',
    amount: -6.99,
    description: 'iCloud Storage',
    category: 'Software',
    date: '2026-03-03',
    merchant: 'Apple',
    isRecurring: true,
    subscriptionId: 'sub-6'
  }
];

export const subscriptions: Subscription[] = [
  {
    id: 'sub-1',
    name: 'Netflix',
    category: 'Entertainment',
    amount: 15.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-21',
    status: 'active',
    color: 'bg-red-500',
    tier: 'Standard',
    features: ['HD streaming', '2 screens', 'Download on 2 devices'],
    availableTiers: [
      {
        name: 'Basic',
        price: 9.99,
        features: ['SD streaming', '1 screen', 'Download on 1 device']
      },
      {
        name: 'Standard',
        price: 15.99,
        features: ['HD streaming', '2 screens', 'Download on 2 devices']
      },
      {
        name: 'Premium',
        price: 22.99,
        features: ['4K streaming', '4 screens', 'Download on 4 devices']
      }
    ]
  },
  {
    id: 'sub-2',
    name: 'Spotify',
    category: 'Entertainment',
    amount: 9.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-14',
    status: 'active',
    color: 'bg-green-500',
    tier: 'Premium',
    features: ['Ad-free music', 'Offline listening', 'High quality audio']
  },
  {
    id: 'sub-3',
    name: 'Disney+',
    category: 'Entertainment',
    amount: 12.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-10',
    status: 'active',
    color: 'bg-blue-600',
    tier: 'Standard',
    features: ['4K streaming', '4 screens', 'Download content']
  },
  {
    id: 'sub-4',
    name: 'Adobe Creative Cloud',
    category: 'Software',
    amount: 19.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-08',
    status: 'active',
    color: 'bg-red-600',
    tier: 'Photography Plan',
    features: ['Photoshop', 'Lightroom', '20GB cloud storage'],
    availableTiers: [
      {
        name: 'Photography Plan',
        price: 19.99,
        features: ['Photoshop', 'Lightroom', '20GB cloud storage']
      },
      {
        name: 'Single App',
        price: 31.49,
        features: ['One app of choice', '100GB cloud storage']
      },
      {
        name: 'All Apps',
        price: 79.99,
        features: ['All Adobe apps', '100GB cloud storage', 'Premium fonts']
      }
    ]
  },
  {
    id: 'sub-5',
    name: 'ChatGPT Plus',
    category: 'Software',
    amount: 14.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-05',
    status: 'active',
    color: 'bg-emerald-500',
    tier: 'Plus',
    features: ['GPT-4 access', 'Priority access', 'Faster responses']
  },
  {
    id: 'sub-6',
    name: 'iCloud Storage',
    category: 'Software',
    amount: 6.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-03',
    status: 'active',
    color: 'bg-blue-500',
    tier: '200GB',
    features: ['200GB storage', 'Family sharing'],
    availableTiers: [
      {
        name: '50GB',
        price: 0.99,
        features: ['50GB storage', 'Family sharing']
      },
      {
        name: '200GB',
        price: 2.99,
        features: ['200GB storage', 'Family sharing']
      },
      {
        name: '2TB',
        price: 9.99,
        features: ['2TB storage', 'Family sharing', 'Priority support']
      }
    ]
  },
  {
    id: 'sub-7',
    name: 'Amazon Prime',
    category: 'Shopping',
    amount: 14.99,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-04-01',
    status: 'active',
    color: 'bg-orange-500',
    tier: 'Prime',
    features: ['Free shipping', 'Prime Video', 'Prime Music', 'Prime Reading']
  },
  {
    id: 'sub-8',
    name: 'The New York Times',
    category: 'News',
    amount: 17.00,
    billingFrequency: 'monthly',
    nextBillingDate: '2026-03-28',
    status: 'active',
    color: 'bg-gray-800',
    tier: 'Digital',
    features: ['Unlimited articles', 'The Athletic', 'Cooking & Games']
  }
];

export const cards: Card[] = [
  {
    id: '1',
    type: 'debit',
    last4: '4829',
    expiryDate: '08/28',
    cardHolder: 'JOHN DOE',
    isActive: true
  },
  {
    id: '2',
    type: 'credit',
    last4: '7653',
    expiryDate: '12/27',
    cardHolder: 'JOHN DOE',
    isActive: true,
    limit: 5000,
    spent: 1247.30
  },
  {
    id: '3',
    type: 'credit',
    last4: '2891',
    expiryDate: '05/26',
    cardHolder: 'JOHN DOE',
    isActive: false,
    limit: 3000,
    spent: 0
  }
];

export const recentBeneficiaries = [
  { id: '1', name: 'Sarah Johnson', account: '****8901' },
  { id: '2', name: 'Michael Chen', account: '****4567' },
  { id: '3', name: 'Emily Davis', account: '****2345' }
];