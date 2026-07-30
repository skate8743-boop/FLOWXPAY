import React, { useEffect, useState } from 'react';
import { HeaderNav, NavTab } from './components/HeaderNav';
import { MobileAppSimulator } from './components/MobileAppSimulator';
import { PRDExplorer } from './components/PRDExplorer';
import { MermaidViewer } from './components/MermaidViewer';
import { DatabaseSchemaInspector } from './components/DatabaseSchemaInspector';
import { ApiConsole } from './components/ApiConsole';
import { AdminPortal } from './components/AdminPortal';
import { SecurityAuditDashboard } from './components/SecurityAuditDashboard';
import { DevOpsDashboard } from './components/DevOpsDashboard';
import { GeminiCopilot } from './components/GeminiCopilot';
import { QuickFundModal } from './components/QuickFundModal';
import {
  INITIAL_USER,
  INITIAL_WALLET,
  INITIAL_TRANSACTIONS,
  INITIAL_CARDS,
  INITIAL_KYC_RECORD,
} from './data/mockData';
import { UserProfile, Wallet, Transaction, VirtualCard, KYCRecord } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('MOBILE_APP');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [wallet, setWallet] = useState<Wallet>(INITIAL_WALLET);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [cards, setCards] = useState<VirtualCard[]>(INITIAL_CARDS);
  const [kyc, setKyc] = useState<KYCRecord>(INITIAL_KYC_RECORD);
  const [showQuickFundModal, setShowQuickFundModal] = useState(false);

  // Synchronize state from Express server on boot
  useEffect(() => {
    fetch('/api/wallet/data')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUser(data.user);
          setWallet(data.wallet);
          setTransactions(data.transactions);
          setCards(data.cards);
          setKyc(data.kyc);
        }
      })
      .catch((err) => {
        console.warn('Backend loading offline, using default mock state:', err);
      });
  }, []);

  const handleTransferSuccess = (newTx: Transaction) => {
    setTransactions((prev) => [newTx, ...prev]);
    const numAmount = newTx.amount + newTx.fee;
    setWallet((prev) => ({
      ...prev,
      ledgerBalance: prev.ledgerBalance - numAmount,
      availableBalance: prev.availableBalance - numAmount,
    }));
    setUser((prev) => ({
      ...prev,
      dailySpent: prev.dailySpent + newTx.amount,
      monthlySpent: prev.monthlySpent + newTx.amount,
    }));
  };

  const handleBillSuccess = (newTx: Transaction) => {
    setTransactions((prev) => [newTx, ...prev]);
    setWallet((prev) => ({
      ...prev,
      ledgerBalance: prev.ledgerBalance - newTx.amount,
      availableBalance: prev.availableBalance - newTx.amount,
    }));
  };

  const handleToggleFreezeCard = (cardId: string) => {
    fetch('/api/cards/toggle-freeze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cardId }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCards(data.cards);
        }
      })
      .catch(() => {
        setCards((prev) =>
          prev.map((c) => (c.id === cardId ? { ...c, isFrozen: !c.isFrozen } : c))
        );
      });
  };

  const handleFundSuccess = (amount: number, source: string) => {
    setWallet((prev) => ({
      ...prev,
      ledgerBalance: prev.ledgerBalance + amount,
      availableBalance: prev.availableBalance + amount,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      <HeaderNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        availableBalance={wallet.availableBalance}
        onQuickFund={() => setShowQuickFundModal(true)}
      />

      <main className="flex-1 pb-12">
        {activeTab === 'MOBILE_APP' && (
          <MobileAppSimulator
            user={user}
            wallet={wallet}
            transactions={transactions}
            cards={cards}
            kyc={kyc}
            onUpdateUser={setUser}
            onTransferSuccess={handleTransferSuccess}
            onBillSuccess={handleBillSuccess}
            onToggleFreezeCard={handleToggleFreezeCard}
            onQuickFund={() => setShowQuickFundModal(true)}
          />
        )}

        {activeTab === 'PRD_SPECS' && <PRDExplorer />}

        {activeTab === 'ARCH_DIAGRAMS' && <MermaidViewer />}

        {activeTab === 'DB_SCHEMA' && <DatabaseSchemaInspector />}

        {activeTab === 'API_CONSOLE' && <ApiConsole />}

        {activeTab === 'ADMIN_PORTAL' && <AdminPortal />}

        {activeTab === 'SECURITY_DEVOPS' && (
          <div className="space-y-8">
            <SecurityAuditDashboard />
            <DevOpsDashboard />
          </div>
        )}

        {activeTab === 'GEMINI_COPILOT' && (
          <GeminiCopilot
            userFullName={user.fullName}
            balance={wallet.availableBalance}
            tier={user.tier}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © 2026 <strong>PayFlowX Technologies Ltd</strong> • Licensed Nigerian Payment Solution Provider (PSP)
          </span>
          <div className="flex space-x-4 text-[11px] text-slate-400">
            <span>CBN Compliant</span>
            <span>NDPR Data Protection</span>
            <span>PCI-DSS Level 1</span>
          </div>
        </div>
      </footer>

      {showQuickFundModal && (
        <QuickFundModal
          onFundSuccess={handleFundSuccess}
          onClose={() => setShowQuickFundModal(false)}
        />
      )}
    </div>
  );
}
