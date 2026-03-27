import { transactions, subscriptions } from "../data/mockData";
import { ArrowUpRight, ArrowDownRight, Search, Repeat } from "lucide-react";
import { useState } from "react";

export function Transactions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "credit" | "debit">("all");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || transaction.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const totalCredit = transactions
    .filter(t => t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalDebit = transactions
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-5 text-white shadow-lg">
          <p className="text-sm text-green-100 mb-1">Income</p>
          <p className="text-2xl font-bold">
            +${totalCredit.toFixed(0)}
          </p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-5 text-white shadow-lg">
          <p className="text-sm text-red-100 mb-1">Expenses</p>
          <p className="text-2xl font-bold">
            -${totalDebit.toFixed(0)}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 bg-white"
          />
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setFilterType("all")}
            className={`flex-1 py-3 rounded-2xl font-semibold transition-all ${
              filterType === "all"
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border-2 border-gray-200"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterType("credit")}
            className={`flex-1 py-3 rounded-2xl font-semibold transition-all ${
              filterType === "credit"
                ? "bg-green-600 text-white shadow-md"
                : "bg-white text-gray-700 border-2 border-gray-200"
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setFilterType("debit")}
            className={`flex-1 py-3 rounded-2xl font-semibold transition-all ${
              filterType === "debit"
                ? "bg-red-600 text-white shadow-md"
                : "bg-white text-gray-700 border-2 border-gray-200"
            }`}
          >
            Expenses
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-md">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction, index) => {
            // Find if this transaction is linked to a subscription
            const linkedSubscription = transaction.subscriptionId 
              ? subscriptions.find(sub => sub.id === transaction.subscriptionId)
              : null;

            return (
              <div 
                key={transaction.id} 
                className={`p-4 active:bg-gray-50 transition-colors ${
                  index !== filteredTransactions.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="flex items-center gap-4">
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
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900 truncate">{transaction.description}</p>
                      {transaction.isRecurring && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 flex-shrink-0">
                          <Repeat className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="truncate">{transaction.category}</span>
                      {linkedSubscription && (
                        <>
                          <span>•</span>
                          <span className="text-blue-600 font-medium truncate">
                            {linkedSubscription.billingFrequency}
                          </span>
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
                      {new Date(transaction.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center text-gray-500">
            No transactions found
          </div>
        )}
      </div>
    </div>
  );
}