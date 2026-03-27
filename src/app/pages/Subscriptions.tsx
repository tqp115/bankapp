import { Calendar, TrendingUp, DollarSign, AlertCircle, ChevronRight, Repeat } from "lucide-react";
import { useState } from "react";
import { SubscriptionCard } from "../components/SubscriptionCard";
import { useSubscriptions } from "../context/SubscriptionContext";

export function Subscriptions() {
  const [selectedSubscription, setSelectedSubscription] = useState<string | null>(null);
  const { subscriptions } = useSubscriptions();

  // Calculate totals - only active subscriptions
  const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active');
  const totalMonthlySpend = activeSubscriptions.reduce((sum, sub) => {
    if (sub.billingFrequency === 'monthly') return sum + sub.amount;
    if (sub.billingFrequency === 'yearly') return sum + (sub.amount / 12);
    if (sub.billingFrequency === 'weekly') return sum + (sub.amount * 4);
    return sum;
  }, 0);

  const totalYearlySpend = totalMonthlySpend * 12;

  // Category breakdown
  const categoryData = activeSubscriptions.reduce((acc, sub) => {
    const existing = acc.find(item => item.name === sub.category);
    const monthlyAmount = sub.billingFrequency === 'monthly' ? sub.amount : 
                         sub.billingFrequency === 'yearly' ? sub.amount / 12 :
                         sub.amount * 4;
    
    if (existing) {
      existing.value += monthlyAmount;
      existing.count += 1;
    } else {
      acc.push({ name: sub.category, value: monthlyAmount, count: 1 });
    }
    return acc;
  }, [] as { name: string; value: number; count: number }[]);

  // Upcoming bills (next 7 days)
  const today = new Date('2026-03-26');
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  const upcomingBills = activeSubscriptions
    .filter(sub => {
      const billDate = new Date(sub.nextBillingDate);
      return billDate >= today && billDate <= nextWeek;
    })
    .sort((a, b) => new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime());

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Repeat className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold mb-1">{activeSubscriptions.length}</p>
          <p className="text-sm text-blue-100">Active</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold mb-1">${totalMonthlySpend.toFixed(0)}</p>
          <p className="text-sm text-purple-100">Per Month</p>
        </div>
      </div>

      {/* Upcoming Bills Alert */}
      {upcomingBills.length > 0 && (
        <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-orange-900 mb-1">Upcoming Bills</h3>
              <p className="text-sm text-orange-700">{upcomingBills.length} payments due this week</p>
            </div>
          </div>
          <div className="space-y-2">
            {upcomingBills.map(sub => (
              <div key={sub.id} className="flex items-center justify-between bg-white rounded-2xl p-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${sub.color} rounded-xl flex items-center justify-center text-white font-bold`}>
                    {sub.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{sub.name}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(sub.nextBillingDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                <p className="font-bold text-gray-900">${sub.amount.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Breakdown */}
      <div className="bg-white rounded-3xl p-5 shadow-md">
        <h3 className="font-bold text-gray-900 mb-4">By Category</h3>
        <div className="space-y-3">
          {categoryData.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">{cat.name}</span>
                  <span className="text-xs text-gray-500">({cat.count})</span>
                </div>
                <span className="font-bold text-gray-900">${cat.value.toFixed(2)}/mo</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                  style={{ width: `${(cat.value / totalMonthlySpend) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="bg-white rounded-3xl p-5 shadow-md">
        <h3 className="font-bold text-gray-900 mb-4">Insights</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">Most Expensive</p>
              <p className="text-sm text-gray-600">
                {activeSubscriptions.sort((a, b) => b.amount - a.amount)[0]?.name} at 
                ${activeSubscriptions.sort((a, b) => b.amount - a.amount)[0]?.amount.toFixed(2)}/month
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">Yearly Cost</p>
              <p className="text-sm text-gray-600">
                You'll spend ${totalYearlySpend.toFixed(2)} this year
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* All Subscriptions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3 px-1">All Subscriptions</h2>
        <div className="space-y-3">
          {subscriptions.filter(sub => sub.status === 'active').map(subscription => (
            <SubscriptionCard
              key={subscription.id}
              subscription={subscription}
              isSelected={selectedSubscription === subscription.id}
              onSelect={() => setSelectedSubscription(subscription.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}