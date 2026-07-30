import React, { useState } from 'react';
import { PlusCircle, X, CheckCircle2 } from 'lucide-react';

interface QuickFundModalProps {
  onFundSuccess: (amount: number, source: string) => void;
  onClose: () => void;
}

export const QuickFundModal: React.FC<QuickFundModalProps> = ({ onFundSuccess, onClose }) => {
  const [amount, setAmount] = useState('50000');
  const [source, setSource] = useState('Moniepoint Virtual Transfer');
  const [isLoading, setIsLoading] = useState(false);

  const handleFund = () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) return;

    setIsLoading(true);
    fetch('/api/wallet/fund', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: numAmount, source }),
    })
      .then((res) => res.json())
      .then((data) => {
        setIsLoading(false);
        if (data.success) {
          onFundSuccess(numAmount, source);
          onClose();
        }
      })
      .catch(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm p-6 shadow-2xl text-slate-100 relative animate-in fade-in zoom-in duration-150 space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-200">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2">
          <PlusCircle className="w-6 h-6 text-emerald-400" />
          <h3 className="font-bold text-lg text-white">Add Money to Wallet</h3>
        </div>

        <p className="text-xs text-slate-400">
          Simulate an inward NIBSS Instant Deposit via your dedicated Moniepoint virtual account.
        </p>

        <div className="space-y-2 text-xs">
          <label className="text-slate-300 font-semibold">Select Top-Up Preset</label>
          <div className="grid grid-cols-3 gap-2">
            {['20000', '50000', '100000'].map((val) => (
              <button
                key={val}
                onClick={() => setAmount(val)}
                className={`py-2 rounded-xl font-mono font-bold border transition-all ${
                  amount === val
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                ₦{Number(val).toLocaleString()}
              </button>
            ))}
          </div>

          <div className="space-y-1 pt-2">
            <label className="text-slate-400 font-medium">Custom Amount (₦)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white font-mono font-bold rounded-xl p-3 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          onClick={handleFund}
          disabled={isLoading}
          className="w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
        >
          {isLoading ? 'Processing Inward Credit...' : `Credit ₦${Number(amount || 0).toLocaleString()}`}
        </button>
      </div>
    </div>
  );
};
