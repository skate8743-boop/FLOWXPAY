import React, { useState } from 'react';
import { BillerOption, Transaction } from '../../types';
import { INITIAL_BILLERS } from '../../data/mockData';
import { Phone, Wifi, Zap, Tv, Gamepad2, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { PinPadModal } from './PinPadModal';

interface BillsScreenProps {
  availableBalance: number;
  onBillSuccess: (tx: Transaction) => void;
}

export const BillsScreen: React.FC<BillsScreenProps> = ({ availableBalance, onBillSuccess }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'AIRTIME' | 'DATA' | 'ELECTRICITY' | 'CABLE_TV' | 'BETTING'
  >('AIRTIME');

  const [selectedBiller, setSelectedBiller] = useState<BillerOption>(
    INITIAL_BILLERS.find((b) => b.category === 'AIRTIME') || INITIAL_BILLERS[0]
  );

  const [recipientNumber, setRecipientNumber] = useState('08031234567');
  const [amount, setAmount] = useState('1000');
  const [showPinModal, setShowPinModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const categories = [
    { id: 'AIRTIME', label: 'Airtime', icon: <Phone className="w-4 h-4" /> },
    { id: 'DATA', label: 'Data', icon: <Wifi className="w-4 h-4" /> },
    { id: 'ELECTRICITY', label: 'Electricity', icon: <Zap className="w-4 h-4" /> },
    { id: 'CABLE_TV', label: 'Cable TV', icon: <Tv className="w-4 h-4" /> },
    { id: 'BETTING', label: 'Betting', icon: <Gamepad2 className="w-4 h-4" /> },
  ];

  const categoryBillers = INITIAL_BILLERS.filter((b) => b.category === selectedCategory);

  const handleCategorySelect = (cat: any) => {
    setSelectedCategory(cat);
    const firstBiller = INITIAL_BILLERS.find((b) => b.category === cat) || INITIAL_BILLERS[0];
    setSelectedBiller(firstBiller);
    if (firstBiller.amount) {
      setAmount(firstBiller.amount.toString());
    } else {
      setAmount('1000');
    }
  };

  const handleInitiatePayment = () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      setErrorMsg('Please enter a valid bill amount.');
      return;
    }
    if (numAmount > availableBalance) {
      setErrorMsg('Insufficient balance.');
      return;
    }
    if (!recipientNumber || recipientNumber.length < 8) {
      setErrorMsg('Please enter a valid phone, meter, or smartcard number.');
      return;
    }

    setErrorMsg('');
    setShowPinModal(true);
  };

  const handleExecuteBillWithPin = (pin: string) => {
    setShowPinModal(false);

    fetch('/api/bills/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        billerId: selectedBiller.id,
        recipientNumber,
        amount: Number(amount),
        pin,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          onBillSuccess(data.transaction);
        } else {
          setErrorMsg(data.message || 'Bill payment failed.');
        }
      })
      .catch(() => {
        setErrorMsg('Network error processing bill payment.');
      });
  };

  return (
    <div className="space-y-4 pb-20">
      <div className="pt-1">
        <h2 className="text-lg font-extrabold text-white">Bill Payments & Utility</h2>
        <p className="text-xs text-slate-400">Zero service fee airtime, data & power meter top-ups</p>
      </div>

      {/* Category Tabs */}
      <div className="flex space-x-1.5 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                isActive
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Biller Provider Options Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-4 shadow-lg text-xs">
        <div className="space-y-1">
          <label className="text-slate-400 font-medium">Select Provider / Plan</label>
          <div className="grid grid-cols-1 gap-2">
            {categoryBillers.map((biller) => {
              const isSelected = selectedBiller.id === biller.id;
              return (
                <div
                  key={biller.id}
                  onClick={() => {
                    setSelectedBiller(biller);
                    if (biller.amount) setAmount(biller.amount.toString());
                  }}
                  className={`p-3 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-white'
                      : 'bg-slate-800/80 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <h4 className="font-bold">{biller.name}</h4>
                    {biller.discountPercent && (
                      <span className="text-[10px] text-emerald-400 font-semibold">
                        {biller.discountPercent}% Cashback Applied
                      </span>
                    )}
                  </div>
                  {biller.amount ? (
                    <span className="font-mono font-bold text-emerald-400">
                      ₦{biller.amount.toLocaleString()}
                    </span>
                  ) : (
                    <CheckCircle
                      className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-600'}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recipient Input */}
        <div className="space-y-1">
          <label className="text-slate-400 font-medium">
            {selectedCategory === 'AIRTIME' || selectedCategory === 'DATA'
              ? 'Phone Number'
              : selectedCategory === 'ELECTRICITY'
              ? 'Meter Number'
              : selectedCategory === 'CABLE_TV'
              ? 'Smartcard / IUC Number'
              : 'User ID / Account ID'}
          </label>
          <input
            type="text"
            value={recipientNumber}
            onChange={(e) => setRecipientNumber(e.target.value)}
            placeholder="e.g. 08031234567 or 4509182736"
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 font-mono font-bold text-sm tracking-wider focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Amount Input */}
        <div className="space-y-1">
          <label className="text-slate-400 font-medium">Amount (₦)</label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-slate-400 font-bold">₦</span>
            <input
              type="number"
              value={amount}
              disabled={!!selectedBiller.amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-8 font-mono font-bold text-base focus:outline-none focus:border-emerald-500 disabled:opacity-60"
            />
          </div>
        </div>

        {errorMsg && (
          <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          onClick={handleInitiatePayment}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold text-sm hover:from-emerald-400 hover:to-teal-300 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 active:scale-[0.99]"
        >
          <span>Pay ₦{Number(amount || 0).toLocaleString()} Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {showPinModal && (
        <PinPadModal
          title="Confirm Bill Purchase"
          subtitle={`${selectedBiller.name} (₦${Number(amount).toLocaleString()})`}
          onSuccess={handleExecuteBillWithPin}
          onCancel={() => setShowPinModal(false)}
        />
      )}
    </div>
  );
};
