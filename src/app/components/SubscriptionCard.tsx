import { Subscription } from "../data/mockData";
import { Calendar, ChevronRight, Repeat } from "lucide-react";
import { useState } from "react";
import { SubscriptionManageModal } from "./SubscriptionManageModal";

interface SubscriptionCardProps {
  subscription: Subscription;
  isSelected: boolean;
  onSelect: () => void;
}

export function SubscriptionCard({ subscription, isSelected, onSelect }: SubscriptionCardProps) {
  const [showManageModal, setShowManageModal] = useState(false);

  const getFrequencyLabel = (frequency: string) => {
    switch (frequency) {
      case 'monthly': return '/month';
      case 'yearly': return '/year';
      case 'weekly': return '/week';
      default: return '';
    }
  };

  const formatNextBilling = (date: string) => {
    const billDate = new Date(date);
    const today = new Date('2026-03-26');
    const diffTime = billDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `In ${diffDays} days`;
    return billDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <>
      <div
        onClick={() => setShowManageModal(true)}
        className={`bg-white rounded-3xl p-5 shadow-md active:scale-[0.98] transition-transform cursor-pointer ${
          subscription.status === 'paused' ? 'opacity-60' : ''
        }`}
      >
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className={`w-14 h-14 ${subscription.color} rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}>
            {subscription.name.charAt(0)}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 truncate">{subscription.name}</h3>
                <p className="text-sm text-gray-500">{subscription.category}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" />
            </div>

            {/* Status Badge */}
            {subscription.status === 'paused' && (
              <div className="mb-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Paused
                </span>
              </div>
            )}

            {/* Price and Billing */}
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-bold text-gray-900">
                ${subscription.amount.toFixed(2)}
              </span>
              <span className="text-sm text-gray-500">
                {getFrequencyLabel(subscription.billingFrequency)}
              </span>
            </div>

            {/* Tier */}
            {subscription.tier && (
              <div className="mb-2">
                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-lg font-medium">
                  {subscription.tier}
                </span>
              </div>
            )}

            {/* Next Billing */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Next billing: {formatNextBilling(subscription.nextBillingDate)}</span>
            </div>
          </div>
        </div>
      </div>

      {showManageModal && (
        <SubscriptionManageModal
          subscription={subscription}
          onClose={() => setShowManageModal(false)}
        />
      )}
    </>
  );
}