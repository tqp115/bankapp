import { Subscription } from "../data/mockData";
import { X, Check, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";
import { useSubscriptions } from "../context/SubscriptionContext";

interface SubscriptionManageModalProps {
  subscription: Subscription;
  onClose: () => void;
}

export function SubscriptionManageModal({ subscription, onClose }: SubscriptionManageModalProps) {
  const [selectedTier, setSelectedTier] = useState(subscription.tier || '');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCancelConfirmation, setShowCancelConfirmation] = useState(false);
  const { cancelSubscription, updateSubscriptionTier } = useSubscriptions();

  const handleUpgrade = (tierName: string) => {
    setSelectedTier(tierName);
  };

  const handleSaveChanges = () => {
    if (selectedTier !== subscription.tier && selectedTier !== '') {
      updateSubscriptionTier(subscription.id, selectedTier);
    }
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleCancelSubscription = () => {
    cancelSubscription(subscription.id);
    setShowCancelConfirmation(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  const currentTierPrice = subscription.amount;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-end justify-center z-50 animate-in fade-in" onClick={onClose}>
      <div 
        className="bg-white rounded-t-3xl w-full max-w-[430px] max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${subscription.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg`}>
                {subscription.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{subscription.name}</h2>
                <p className="text-sm text-gray-500">Manage subscription</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {showCancelConfirmation ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Subscription Canceled</h3>
            </div>
          ) : showSuccess ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Changes Saved!</h3>
              <p className="text-gray-600">Your subscription has been updated</p>
            </div>
          ) : (
            <>
              {/* Current Subscription Info */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-5 mb-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Current Plan</p>
                    <p className="font-bold text-gray-900 text-lg">{subscription.tier || 'Standard'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Billing</p>
                    <p className="font-bold text-gray-900 text-lg">
                      ${subscription.amount.toFixed(2)}/{subscription.billingFrequency === 'monthly' ? 'mo' : 'yr'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Next Billing</p>
                    <p className="font-bold text-gray-900">
                      {new Date(subscription.nextBillingDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Available Tiers */}
              {subscription.availableTiers && subscription.availableTiers.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Change Plan</h3>
                  <div className="space-y-3">
                    {subscription.availableTiers.map((tier) => {
                      const isCurrentTier = tier.name === subscription.tier;
                      const isSelected = tier.name === selectedTier;
                      const priceDiff = tier.price - currentTierPrice;
                      const isUpgrade = priceDiff > 0;
                      const isDowngrade = priceDiff < 0;

                      return (
                        <div
                          key={tier.name}
                          onClick={() => handleUpgrade(tier.name)}
                          className={`relative p-5 rounded-3xl border-2 active:scale-[0.98] transition-all ${
                            isSelected
                              ? 'border-blue-500 bg-blue-50'
                              : isCurrentTier
                              ? 'border-gray-300 bg-gray-50'
                              : 'border-gray-200'
                          }`}
                        >
                          {isCurrentTier && (
                            <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                              Current
                            </div>
                          )}

                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-bold text-gray-900 text-lg mb-1">{tier.name}</h4>
                              <div className="flex items-baseline gap-1">
                                <span className="text-2xl font-bold text-gray-900">
                                  ${tier.price.toFixed(2)}
                                </span>
                                <span className="text-sm text-gray-500">/month</span>
                              </div>
                            </div>

                            {!isCurrentTier && priceDiff !== 0 && (
                              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                                isUpgrade ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                              }`}>
                                {isUpgrade ? (
                                  <TrendingUp className="w-3 h-3" />
                                ) : (
                                  <TrendingDown className="w-3 h-3" />
                                )}
                                <span>
                                  {isUpgrade ? '+' : ''}${Math.abs(priceDiff).toFixed(2)}
                                </span>
                              </div>
                            )}
                          </div>

                          <ul className="space-y-2">
                            {tier.features.map((feature, index) => (
                              <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Current Features */}
              {subscription.features && subscription.features.length > 0 && !subscription.availableTiers && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Plan Features</h3>
                  <div className="bg-gray-50 rounded-3xl p-5">
                    <ul className="space-y-3">
                      {subscription.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                {selectedTier !== subscription.tier && selectedTier !== '' && (
                  <button
                    onClick={handleSaveChanges}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-transform"
                  >
                    Confirm Changes
                  </button>
                )}
                
                {/* Danger Zone */}
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <button 
                    onClick={handleCancelSubscription}
                    className="w-full text-center py-3 bg-red-50 text-red-700 rounded-2xl font-semibold border-2 border-red-200 active:scale-95 transition-transform"
                  >
                    Cancel Subscription
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}