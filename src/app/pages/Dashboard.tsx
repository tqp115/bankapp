import { ArrowUpRight, ArrowDownRight, Eye, EyeOff, Repeat, ChevronRight } from "lucide-react";
import { accountBalance, transactions } from "../data/mockData";
import { useState } from "react";
import { Link } from "react-router";
import { useSubscriptions } from "../context/SubscriptionContext";

export function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const { subscriptions } = useSubscriptions();
  
  const recentTransactions = transactions.slice(0, 5);
  
  // Calculate total monthly subscriptions
  const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active');
  const totalMonthlySubscriptions = activeSubscriptions.reduce((sum, sub) => {
    if (sub.billingFrequency === 'monthly') return sum + sub.amount;
    if (sub.billingFrequency === 'yearly') return sum + (sub.amount / 12);
    if (sub.billingFrequency === 'weekly') return sum + (sub.amount * 4);
    return sum;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="bg-white rounded-3xl p-6 shadow-md -mt-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-600">Total Balance</span>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            {showBalance ? <Eye className="w-5 h-5 text-gray-600" /> : <EyeOff className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
        <div className="text-4xl font-bold text-gray-900 mb-6">
          {showBalance ? `$${accountBalance.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-2xl p-4">
            <div className="text-sm text-gray-600 mb-1">Checking</div>
            <div className="text-xl font-bold text-gray-900">
              {showBalance ? `$${accountBalance.checking.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
            </div>
          </div>
          <div className="bg-purple-50 rounded-2xl p-4">
            <div className="text-sm text-gray-600 mb-1">Savings</div>
            <div className="text-xl font-bold text-gray-900">
              {showBalance ? `$${accountBalance.savings.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Alert */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-5 text-white shadow-lg">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-sm text-purple-100 mb-1">Monthly Subscriptions</p>
            <p className="text-3xl font-bold">${totalMonthlySubscriptions.toFixed(2)}</p>
          </div>
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
            <Repeat className="w-6 h-6" />
          </div>
        </div>
        <Link 
          to="/subscriptions"
          className="flex items-center justify-between bg-white/20 backdrop-blur rounded-xl px-4 py-3 mt-3 active:scale-95 transition-transform"
        >
          <span className="text-sm font-medium">Manage Subscriptions</span>
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <Link to="/transactions" className="text-blue-600 text-sm font-medium">
            See All
          </Link>
        </div>
        <div className="bg-white rounded-3xl overflow-hidden shadow-md">
          {recentTransactions.map((transaction, index) => (
            <div 
              key={transaction.id} 
              className={`flex items-center gap-4 p-4 active:bg-gray-50 transition-colors ${
                index !== recentTransactions.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center relative flex-shrink-0 ${
                transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {transaction.type === 'credit' ? (
                  <ArrowDownRight className="w-6 h-6 text-green-600" />
                ) : (
                  <ArrowUpRight className="w-6 h-6 text-red-600" />
                )}
                {transaction.isRecurring && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <Repeat className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{transaction.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>{transaction.category}</span>
                  {transaction.isRecurring && (
                    <>
                      <span>•</span>
                      <span className="text-blue-600">Recurring</span>
                    </>
                  )}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={`font-bold ${
                  transaction.type === 'credit' ? 'text-green-600' : 'text-gray-900'
                }`}>
                  {transaction.type === 'credit' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}