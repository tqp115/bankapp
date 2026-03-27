import { cards } from "../data/mockData";
import { Lock, Unlock, Eye, EyeOff, Plus, ChevronRight } from "lucide-react";
import { useState } from "react";

export function Cards() {
  const [showCardNumbers, setShowCardNumbers] = useState<{ [key: string]: boolean }>({});

  const toggleCardNumber = (cardId: string) => {
    setShowCardNumbers(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Add Card Button */}
      <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-3xl font-bold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
        <Plus className="w-6 h-6" />
        Add New Card
      </button>

      {/* Cards List */}
      <div className="space-y-4">
        {cards.map((card) => (
          <div key={card.id} className="space-y-3">
            {/* Card Visual */}
            <div className={`relative rounded-3xl p-6 text-white shadow-xl ${
              card.type === 'debit' 
                ? 'bg-gradient-to-br from-slate-700 to-slate-900' 
                : card.isActive 
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600'
                  : 'bg-gradient-to-br from-gray-400 to-gray-600'
            }`}>
              {/* Card Type Badge */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-bold uppercase tracking-wider">
                  {card.type === 'debit' ? 'Debit Card' : 'Credit Card'}
                </span>
                <button
                  onClick={() => toggleCardNumber(card.id)}
                  className="p-2 hover:bg-white/20 rounded-xl transition-colors active:scale-90"
                >
                  {showCardNumbers[card.id] ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Card Number */}
              <div className="mb-8">
                <div className="text-2xl font-bold tracking-wider">
                  {showCardNumbers[card.id] 
                    ? `4532 8765 4321 ${card.last4}`
                    : `•••• •••• •••• ${card.last4}`
                  }
                </div>
              </div>

              {/* Card Details */}
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs opacity-75 mb-1">Card Holder</div>
                  <div className="font-bold">{card.cardHolder}</div>
                </div>
                <div>
                  <div className="text-xs opacity-75 mb-1">Expires</div>
                  <div className="font-bold">{card.expiryDate}</div>
                </div>
              </div>

              {/* Card Chip */}
              <div className="absolute top-6 right-6 w-12 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded opacity-75"></div>
            </div>

            {/* Card Info */}
            <div className="bg-white rounded-3xl p-5 shadow-md">
              {/* Credit Card Limit */}
              {card.type === 'credit' && card.limit && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Credit Used</span>
                    <span className="text-sm font-bold text-gray-900">
                      ${card.spent?.toFixed(2)} / ${card.limit.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all"
                      style={{ width: `${((card.spent || 0) / card.limit) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Card Status */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {card.isActive ? (
                    <>
                      <div className="w-10 h-10 bg-green-100 rounded-2xl flex items-center justify-center">
                        <Unlock className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Active</p>
                        <p className="text-xs text-gray-500">Card is unlocked</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center">
                        <Lock className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-500">Locked</p>
                        <p className="text-xs text-gray-400">Card is inactive</p>
                      </div>
                    </>
                  )}
                </div>
                <button className={`px-5 py-2 rounded-2xl font-semibold transition-all active:scale-95 ${
                  card.isActive
                    ? 'bg-red-100 text-red-600'
                    : 'bg-green-100 text-green-600'
                }`}>
                  {card.isActive ? 'Lock' : 'Unlock'}
                </button>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 bg-gray-100 rounded-2xl font-semibold text-gray-700 text-sm active:scale-95 transition-transform">
                  <span>Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-gray-100 rounded-2xl font-semibold text-gray-700 text-sm active:scale-95 transition-transform">
                  <span>Manage PIN</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Card Benefits */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-6 border-2 border-blue-200">
        <h3 className="font-bold text-gray-900 mb-4">Card Benefits</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💰</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Cashback Rewards</p>
              <p className="text-xs text-gray-600">Earn up to 5% cashback</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-2xl">🛡️</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Fraud Protection</p>
              <p className="text-xs text-gray-600">24/7 monitoring</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="text-2xl">✈️</div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">Travel Benefits</p>
              <p className="text-xs text-gray-600">No foreign fees</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}