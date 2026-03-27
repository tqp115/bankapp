import { useState } from "react";
import { Send, User, Check } from "lucide-react";
import { recentBeneficiaries } from "../data/mockData";

export function Transfer() {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [note, setNote] = useState("");
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<string | null>(null);
  const [transferSuccess, setTransferSuccess] = useState(false);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || (!recipient && !selectedBeneficiary)) return;
    
    // Simulate transfer
    setTransferSuccess(true);
    setTimeout(() => {
      setAmount("");
      setRecipient("");
      setAccountNumber("");
      setNote("");
      setSelectedBeneficiary(null);
      setTransferSuccess(false);
    }, 3000);
  };

  const handleBeneficiarySelect = (beneficiary: typeof recentBeneficiaries[0]) => {
    setSelectedBeneficiary(beneficiary.id);
    setRecipient(beneficiary.name);
    setAccountNumber(beneficiary.account);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Transfer Money</h1>
        <p className="text-gray-600 mt-1">Send money to friends, family, or businesses</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            {transferSuccess ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">Transfer Successful!</h3>
                <p className="text-gray-600">
                  ${parseFloat(amount).toFixed(2)} has been sent to {recipient}
                </p>
              </div>
            ) : (
              <form onSubmit={handleTransfer} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl">
                      $
                    </span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      required
                      className="w-full pl-10 pr-4 py-4 text-2xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => {
                      setRecipient(e.target.value);
                      setSelectedBeneficiary(null);
                    }}
                    placeholder="Enter recipient name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Enter account number"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note (Optional)
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add a note to this transfer"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Money
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Recent Beneficiaries */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Beneficiaries</h3>
            <div className="space-y-3">
              {recentBeneficiaries.map((beneficiary) => (
                <button
                  key={beneficiary.id}
                  onClick={() => handleBeneficiarySelect(beneficiary)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                    selectedBeneficiary === beneficiary.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-medium text-gray-900">{beneficiary.name}</div>
                    <div className="text-sm text-gray-500">{beneficiary.account}</div>
                  </div>
                  {selectedBeneficiary === beneficiary.id && (
                    <Check className="w-5 h-5 text-blue-600" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Transfer Limits */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 mt-6">
            <h3 className="font-semibold text-blue-900 mb-2">Transfer Limits</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex justify-between">
                <span>Daily Limit:</span>
                <span className="font-semibold">$10,000</span>
              </div>
              <div className="flex justify-between">
                <span>Per Transaction:</span>
                <span className="font-semibold">$5,000</span>
              </div>
              <div className="flex justify-between">
                <span>Used Today:</span>
                <span className="font-semibold">$0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
