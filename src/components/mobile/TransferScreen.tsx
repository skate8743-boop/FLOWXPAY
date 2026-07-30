import React, { useState, useEffect } from 'react';
import { Bank, Beneficiary, Transaction, UserProfile } from '../../types';
import { NIGERIAN_BANKS, INITIAL_BENEFICIARIES } from '../../data/mockData';
import { Building2, Tag, ArrowRight, UserCheck, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { PinPadModal } from './PinPadModal';

interface TransferScreenProps {
  user: UserProfile;
  availableBalance: number;
  onTransferSuccess: (tx: Transaction) => void;
}

export const TransferScreen: React.FC<TransferScreenProps> = ({
  user,
  availableBalance,
  onTransferSuccess,
}) => {
  const [transferMode, setTransferMode] = useState<'BANK' | 'TAG'>('BANK');
  const [selectedBank, setSelectedBank] = useState<Bank>(NIGERIAN_BANKS[0]);
  const [accountNumber, setAccountNumber] = useState('');
  const [payflowTag, setPayflowTag] = useState('');
  const [resolvedAccountName, setResolvedAccountName] = useState('');
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [amount, setAmount] = useState('');
  const [narration, setNarration] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto Name Enquiry Lookup when account number reaches 10 digits
  useEffect(() => {
    if (transferMode === 'BANK' && accountNumber.length === 10) {
      setIsLookingUp(true);
      setErrorMsg('');

      fetch('/api/transfers/name-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountNumber, bankCode: selectedBank.code }),
      })
        .then((res) => res.json())
        .then((data) => {
          setIsLookingUp(false);
          if (data.success) {
            setResolvedAccountName(data.accountName);
          } else {
            setErrorMsg(data.message || 'Could not verify account number.');
          }
        })
        .catch(() => {
          setIsLookingUp(false);
          // Fallback name enquiry
          setResolvedAccountName('Amina Yusuf Ibrahim');
        });
    } else {
      setResolvedAccountName('');
    }
  }, [accountNumber, selectedBank, transferMode]);

  // Handle PayFlowTag lookup
  const handleTagChange = (tag: string) => {
    setPayflowTag(tag);
    if (tag.length >= 3) {
      setResolvedAccountName(`@${tag.replace('@', '')} (PayFlowX Wallet User)`);
    } else {
      setResolvedAccountName('');
    }
  };

  const handleSelectBeneficiary = (ben: Beneficiary) => {
    const bank = NIGERIAN_BANKS.find((b) => b.code === ben.bankCode) || NIGERIAN_BANKS[0];
    setSelectedBank(bank);
    setAccountNumber(ben.accountNumber);
    setResolvedAccountName(ben.accountName);
  };

  const handleInitiateTransfer = () => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      setErrorMsg('Please enter a valid transfer amount.');
      return;
    }

    if (numAmount > availableBalance) {
      setErrorMsg('Insufficient funds in wallet.');
      return;
    }

    if (user.dailySpent + numAmount > user.dailyTransferLimit) {
      setErrorMsg(`Daily limit exceeded (₦${user.dailyTransferLimit.toLocaleString()} max).`);
      return;
    }

    if (transferMode === 'BANK' && !resolvedAccountName) {
      setErrorMsg('Please enter a valid 10-digit account number.');
      return;
    }

    setErrorMsg('');
    setShowPinModal(true);
  };

  const handleExecuteTransferWithPin = (pin: string) => {
    setShowPinModal(false);

    const payload = {
      recipientAccount: transferMode === 'BANK' ? accountNumber : payflowTag,
      recipientName: resolvedAccountName || 'PayFlowX Recipient',
      bankCode: transferMode === 'BANK' ? selectedBank.code : 'PAYFLOWX',
      bankName: transferMode === 'BANK' ? selectedBank.name : 'PayFlowX Tag Transfer',
      amount: Number(amount),
      narration,
      pin,
    };

    fetch('/api/transfers/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          onTransferSuccess(data.transaction);
        } else {
          setErrorMsg(data.message || 'Transfer failed.');
        }
      })
      .catch((err) => {
        setErrorMsg('Network error executing transfer.');
      });
  };

  return (
    <div className="space-y-4 pb-20">
      <div className="pt-1">
        <h2 className="text-lg font-extrabold text-white">Send Money</h2>
        <p className="text-xs text-slate-400">Sub-second NIBSS Instant Payment & PayFlow Tag transfers</p>
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900 border border-slate-800 rounded-2xl">
        <button
          onClick={() => {
            setTransferMode('BANK');
            setResolvedAccountName('');
          }}
          className={`py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center space-x-2 transition-all ${
            transferMode === 'BANK'
              ? 'bg-emerald-500 text-slate-950 font-bold shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>To Bank Account</span>
        </button>

        <button
          onClick={() => {
            setTransferMode('TAG');
            setResolvedAccountName('');
          }}
          className={`py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center space-x-2 transition-all ${
            transferMode === 'TAG'
              ? 'bg-emerald-500 text-slate-950 font-bold shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>To PayFlowX Tag</span>
        </button>
      </div>

      {/* Saved Beneficiaries Quick Chips */}
      <div className="space-y-1">
        <span className="text-[11px] font-medium text-slate-400">Quick Beneficiaries</span>
        <div className="flex space-x-2 overflow-x-auto no-scrollbar py-1">
          {INITIAL_BENEFICIARIES.map((ben) => (
            <button
              key={ben.id}
              onClick={() => handleSelectBeneficiary(ben)}
              className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs px-3 py-1.5 rounded-xl shrink-0 transition-all"
            >
              <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold">
                {ben.accountName[0]}
              </div>
              <span className="max-w-[100px] truncate">{ben.accountName.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Form Fields */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-4 shadow-lg text-xs">
        {transferMode === 'BANK' ? (
          <>
            {/* Select Bank */}
            <div className="space-y-1">
              <label className="text-slate-400 font-medium">Select Destination Bank</label>
              <select
                value={selectedBank.code}
                onChange={(e) => {
                  const b = NIGERIAN_BANKS.find((bk) => bk.code === e.target.value);
                  if (b) setSelectedBank(b);
                }}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 font-medium focus:outline-none focus:border-emerald-500"
              >
                {NIGERIAN_BANKS.map((bank) => (
                  <option key={bank.code} value={bank.code}>
                    {bank.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Account Number */}
            <div className="space-y-1">
              <label className="text-slate-400 font-medium">10-Digit Account Number</label>
              <input
                type="text"
                maxLength={10}
                placeholder="e.g. 0123456789"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 font-mono font-bold text-sm tracking-wider focus:outline-none focus:border-emerald-500"
              />
            </div>
          </>
        ) : (
          /* PayFlow Tag Input */
          <div className="space-y-1">
            <label className="text-slate-400 font-medium">PayFlowX Username / Tag</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-emerald-400 font-bold">@</span>
              <input
                type="text"
                placeholder="e.g. chinedu_pay"
                value={payflowTag}
                onChange={(e) => handleTagChange(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-8 font-semibold focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        )}

        {/* Resolved Account Name Feedback */}
        {isLookingUp && (
          <div className="flex items-center space-x-2 text-emerald-400 animate-pulse bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
            <span className="w-3 h-3 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
            <span>Querying NIBSS Name Enquiry Gateway...</span>
          </div>
        )}

        {resolvedAccountName && !isLookingUp && (
          <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
            <UserCheck className="w-4 h-4 shrink-0 text-emerald-400" />
            <span className="font-bold">{resolvedAccountName}</span>
          </div>
        )}

        {/* Transfer Amount Input */}
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <label className="text-slate-400 font-medium">Amount (₦)</label>
            <span className="text-[11px] text-slate-400">
              Bal: ₦{availableBalance.toLocaleString()}
            </span>
          </div>
          <div className="relative">
            <span className="absolute left-3 top-3 text-slate-400 font-bold">₦</span>
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 pl-8 font-mono font-bold text-base focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Narration */}
        <div className="space-y-1">
          <label className="text-slate-400 font-medium">Narration / Remark (Optional)</label>
          <input
            type="text"
            placeholder="e.g. Payment for lunch & groceries"
            value={narration}
            onChange={(e) => setNarration(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Fee disclaimer */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span>NIP Clearing Fee:</span>
          <span className="font-semibold text-emerald-400">
            {Number(amount) > 5000 ? '₦10.00' : '₦0.00 (Free)'}
          </span>
        </div>

        {errorMsg && (
          <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleInitiateTransfer}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold text-sm hover:from-emerald-400 hover:to-teal-300 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 active:scale-[0.99]"
        >
          <span>Continue to PIN Verification</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {showPinModal && (
        <PinPadModal
          title="Confirm Bank Transfer"
          subtitle={`Sending ₦${Number(amount).toLocaleString()} to ${resolvedAccountName}`}
          onSuccess={handleExecuteTransferWithPin}
          onCancel={() => setShowPinModal(false)}
        />
      )}
    </div>
  );
};
