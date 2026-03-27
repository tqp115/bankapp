import { createContext, useContext, useState, ReactNode } from 'react';
import { subscriptions as initialSubscriptions, Subscription } from '../data/mockData';

interface SubscriptionContextType {
  subscriptions: Subscription[];
  cancelSubscription: (subscriptionId: string) => void;
  updateSubscriptionTier: (subscriptionId: string, newTier: string) => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions);

  const cancelSubscription = (subscriptionId: string) => {
    setSubscriptions(prev => 
      prev.map(sub => 
        sub.id === subscriptionId 
          ? { ...sub, status: 'cancelled' as const }
          : sub
      )
    );
  };

  const updateSubscriptionTier = (subscriptionId: string, newTier: string) => {
    setSubscriptions(prev => 
      prev.map(sub => {
        if (sub.id === subscriptionId && sub.availableTiers) {
          const tier = sub.availableTiers.find(t => t.name === newTier);
          if (tier) {
            return { ...sub, tier: tier.name, amount: tier.price };
          }
        }
        return sub;
      })
    );
  };

  return (
    <SubscriptionContext.Provider value={{ subscriptions, cancelSubscription, updateSubscriptionTier }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscriptions() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscriptions must be used within a SubscriptionProvider');
  }
  return context;
}
