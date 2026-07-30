import React, { useState } from 'react';
import { UserProfile, Wallet, Transaction, VirtualCard, KYCRecord } from '../types';
import { HomeScreen } from './mobile/HomeScreen';
import { TransferScreen } from './mobile/TransferScreen';
import { BillsScreen } from './mobile/BillsScreen';
import { KYCScreen } from './mobile/KYCScreen';
import { CardsScreen } from './mobile/CardsScreen';
import { ProfileScreen } from './mobile/ProfileScreen';
import { ReceiptModal } from './mobile/ReceiptModal';
import { Home, Send, Zap, CreditCard, ShieldCheck, User, Wifi, Battery, Signal } from 'lucide-react';

interface MobileAppSimulatorProps {
  user: UserProfile;
  wallet: Wallet;
  transactions: Transaction[];
  cards: VirtualCard[];
  kyc: KYCRecord;
  onUpdateUser: (u: UserProfile) => void;
  onTransferSuccess: (tx: Transaction) => void;
  onBillSuccess: (tx: Transaction) => void;
  onToggleFreezeCard: (cardId: string) => void;
  onQuickFund: () => void;
}

export const MobileAppSimulator: React.FC<MobileAppSimulatorProps> = ({
  user,
  wallet,
  transactions,
  cards,
  kyc,
  onUpdateUser,
  onTransferSuccess,
  onBillSuccess,
  onToggleFreezeCard,
  onQuickFund,
}) => {
  const [activeTab, setActiveTab] = useState<'home' | 'transfer' | 'bills' | 'kyc' | 'cards' | 'profile'>(
    'home'
  );
  const [selectedReceiptTx, setSelectedReceiptTx] = useState<Transaction | null>(null);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] p-2 sm:p-6 bg-slate-950">
      {/* Device Frame */}
      <div className="w-full max-w-sm sm:max-w-md bg-slate-950 border-[6px] border-slate-800 rounded-[48px] shadow-2xl overflow-hidden relative flex flex-col min-h-[760px] max-h-[840px] text-slate-100">
        {/* Notch / Dynamic Island */}
        <div className="w-full bg-slate-950 px-6 pt-3 pb-1 flex items-center justify-between text-[11px] font-mono font-semibold text-slate-400 z-20 shrink-0">
          <span>09:41</span>
          <div className="w-20 h-4 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="flex items-center space-x-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Scrollable Screen Body */}
        <div className="flex-1 overflow-y-auto px-4 pt-2 no-scrollbar bg-slate-950">
          {activeTab === 'home' && (
            <HomeScreen
              user={user}
              wallet={wallet}
              transactions={transactions}
              onNavigateTab={(t) => setActiveTab(t as any)}
              onSelectTransaction={(tx) => setSelectedReceiptTx(tx)}
              onQuickFund={onQuickFund}
            />
          )}

          {activeTab === 'transfer' && (
            <TransferScreen
              user={user}
              availableBalance={wallet.availableBalance}
              onTransferSuccess={(tx) => {
                onTransferSuccess(tx);
                setSelectedReceiptTx(tx);
              }}
            />
          )}

          {activeTab === 'bills' && (
            <BillsScreen
              availableBalance={wallet.availableBalance}
              onBillSuccess={(tx) => {
                onBillSuccess(tx);
                setSelectedReceiptTx(tx);
              }}
            />
          )}

          {activeTab === 'kyc' && (
            <KYCScreen user={user} kyc={kyc} onUpdateUser={onUpdateUser} />
          )}

          {activeTab === 'cards' && (
            <CardsScreen cards={cards} onToggleFreeze={onToggleFreezeCard} />
          )}

          {activeTab === 'profile' && (
            <ProfileScreen
              user={user}
              onLogout={() => setActiveTab('home')}
              onUpdateUser={onUpdateUser}
            />
          )}
        </div>

        {/* Bottom App Navigation Bar */}
        <div className="bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-4 py-2.5 flex justify-around items-center z-20 shrink-0">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center space-y-1 text-[10px] font-semibold transition-colors ${
              activeTab === 'home' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>

          <button
            onClick={() => setActiveTab('transfer')}
            className={`flex flex-col items-center space-y-1 text-[10px] font-semibold transition-colors ${
              activeTab === 'transfer' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Send className="w-5 h-5" />
            <span>Send</span>
          </button>

          <button
            onClick={() => setActiveTab('bills')}
            className={`flex flex-col items-center space-y-1 text-[10px] font-semibold transition-colors ${
              activeTab === 'bills' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Zap className="w-5 h-5" />
            <span>Bills</span>
          </button>

          <button
            onClick={() => setActiveTab('cards')}
            className={`flex flex-col items-center space-y-1 text-[10px] font-semibold transition-colors ${
              activeTab === 'cards' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span>Cards</span>
          </button>

          <button
            onClick={() => setActiveTab('kyc')}
            className={`flex flex-col items-center space-y-1 text-[10px] font-semibold transition-colors ${
              activeTab === 'kyc' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span>KYC</span>
          </button>
        </div>
      </div>

      {/* Transaction Receipt Modal */}
      {selectedReceiptTx && (
        <ReceiptModal
          transaction={selectedReceiptTx}
          onClose={() => setSelectedReceiptTx(null)}
        />
      )}
    </div>
  );
};
