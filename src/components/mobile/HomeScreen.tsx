import React, { useState } from 'react';
import { UserProfile, Wallet, Transaction } from '../../types';
import {
  Eye,
  EyeOff,
  Send,
  PlusCircle,
  Zap,
  CreditCard,
  Copy,
  Check,
  ShieldAlert,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronRight,
  QrCode,
  Sparkles,
} from 'lucide-react';

interface HomeScreenProps {
  user: UserProfile;
  wallet: Wallet;
  transactions: Transaction[];
  onNavigateTab: (tab: string) => void;
  onSelectTransaction: (tx: Transaction) => void;
  onQuickFund: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  wallet,
  transactions,
  onNavigateTab,
  onSelectTransaction,
  onQuickFund,
}) => {
  const [showBalance, setShowBalance] = useState(true);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(user.virtualAccountNumber);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const dailySpentPercent = Math.min(
    100,
    Math.round((user.dailySpent / user.dailyTransferLimit) * 100)
  );

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1 px-1">
        <div className="flex items-center space-x-3">
          <img
            src={user.avatarUrl}
            alt={user.fullName}
            className="w-10 h-10 rounded-full object-cover border-2 border-emerald-400/80 shadow-md"
          />
          <div>
            <div className="flex items-center space-x-1.5">
              <h2 className="font-bold text-sm text-slate-100">Hi, {user.fullName.split(' ')[0]} 👋</h2>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {user.tier}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">@{user.payflowTag}</p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('profile')}
          className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60"
        >
          <QrCode className="w-5 h-5 text-emerald-400" />
        </button>
      </div>

      {/* Main Wallet Balance Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-850 to-emerald-950/40 border border-emerald-500/30 p-5 shadow-xl">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
          <span className="font-medium tracking-wide">Available Balance</span>
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-1 text-slate-400 hover:text-emerald-400 transition-colors"
          >
            {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-baseline space-x-2 my-1">
          <span className="text-3xl font-extrabold text-white tracking-tight font-mono">
            {showBalance
              ? `₦${wallet.availableBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}`
              : '••••••••••'}
          </span>
        </div>

        {/* Dedicated Virtual Account Banner */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs bg-slate-950/40 p-2.5 rounded-2xl">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
              Virtual Account ({user.virtualAccountBank})
            </span>
            <span className="font-mono font-bold text-slate-200 text-sm">
              {user.virtualAccountNumber}
            </span>
          </div>

          <button
            onClick={handleCopyAccount}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition-colors"
          >
            {copiedAccount ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="grid grid-cols-4 gap-2 text-center pt-1">
        <button
          onClick={() => onNavigateTab('transfer')}
          className="flex flex-col items-center p-3 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-800 transition-all group"
        >
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-1.5 group-hover:scale-110 transition-transform">
            <Send className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold text-slate-200">Send</span>
        </button>

        <button
          onClick={onQuickFund}
          className="flex flex-col items-center p-3 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-800 transition-all group"
        >
          <div className="w-11 h-11 rounded-2xl bg-teal-500/15 text-teal-400 flex items-center justify-center mb-1.5 group-hover:scale-110 transition-transform">
            <PlusCircle className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold text-slate-200">Add Money</span>
        </button>

        <button
          onClick={() => onNavigateTab('bills')}
          className="flex flex-col items-center p-3 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-800 transition-all group"
        >
          <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-1.5 group-hover:scale-110 transition-transform">
            <Zap className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold text-slate-200">Pay Bills</span>
        </button>

        <button
          onClick={() => onNavigateTab('cards')}
          className="flex flex-col items-center p-3 rounded-2xl bg-slate-850 hover:bg-slate-800 border border-slate-800 transition-all group"
        >
          <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center mb-1.5 group-hover:scale-110 transition-transform">
            <CreditCard className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold text-slate-200">Cards</span>
        </button>
      </div>

      {/* Daily Transfer Limit Meter */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs space-y-2">
        <div className="flex justify-between items-center text-slate-300 font-medium">
          <div className="flex items-center space-x-1.5">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            <span>Daily Limit ({user.tier})</span>
          </div>
          <button
            onClick={() => onNavigateTab('kyc')}
            className="text-emerald-400 hover:underline font-bold flex items-center text-[11px]"
          >
            Upgrade Tier <ChevronRight className="w-3 h-3 ml-0.5" />
          </button>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <div
            className="bg-emerald-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${dailySpentPercent}%` }}
          />
        </div>

        <div className="flex justify-between text-[11px] text-slate-400">
          <span>Spent: ₦{user.dailySpent.toLocaleString()}</span>
          <span>Max: ₦{user.dailyTransferLimit.toLocaleString()}</span>
        </div>
      </div>

      {/* Cashback Promo Banner */}
      <div className="bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-slate-900 border border-purple-500/30 p-3.5 rounded-2xl flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-purple-300" />
          </div>
          <div>
            <h4 className="font-bold text-slate-100">2% Instant Airtime Cashback</h4>
            <p className="text-[11px] text-slate-400">Save on MTN, Airtel & Glo data top-ups</p>
          </div>
        </div>

        <button
          onClick={() => onNavigateTab('bills')}
          className="px-2.5 py-1 rounded-lg bg-purple-500 text-white font-bold text-[11px] shrink-0"
        >
          Buy Now
        </button>
      </div>

      {/* Recent Transactions Section */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs px-1">
          <h3 className="font-bold text-slate-200">Recent Transactions</h3>
          <span className="text-[11px] text-slate-400 font-mono">{transactions.length} Total</span>
        </div>

        <div className="space-y-2">
          {transactions.slice(0, 5).map((tx) => {
            const isDebit = tx.type !== 'WALLET_FUNDING';
            return (
              <div
                key={tx.id}
                onClick={() => onSelectTransaction(tx)}
                className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800/80 flex items-center justify-between cursor-pointer transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                      isDebit
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                    }`}
                  >
                    {isDebit ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
                  </div>

                  <div>
                    <h4 className="font-bold text-xs text-slate-100 max-w-[170px] truncate">
                      {tx.recipientName || tx.senderName}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {new Date(tx.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{' '}
                      • {tx.recipientBank || tx.type}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`font-mono font-bold text-xs block ${
                      isDebit ? 'text-slate-100' : 'text-emerald-400'
                    }`}
                  >
                    {isDebit ? '-' : '+'}₦{tx.amount.toLocaleString()}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-400 uppercase font-semibold">
                    {tx.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
