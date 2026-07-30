import React from 'react';
import {
  Smartphone,
  FileText,
  GitFork,
  Database,
  Terminal,
  ShieldCheck,
  Cpu,
  Bot,
  Zap,
} from 'lucide-react';

export type NavTab =
  | 'MOBILE_APP'
  | 'PRD_SPECS'
  | 'ARCH_DIAGRAMS'
  | 'DB_SCHEMA'
  | 'API_CONSOLE'
  | 'ADMIN_PORTAL'
  | 'SECURITY_DEVOPS'
  | 'GEMINI_COPILOT';

interface HeaderNavProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  availableBalance: number;
  onQuickFund: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  setActiveTab,
  availableBalance,
  onQuickFund,
}) => {
  const tabs: { id: NavTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'MOBILE_APP', label: 'App Simulator', icon: <Smartphone className="w-4 h-4" />, badge: 'Live' },
    { id: 'PRD_SPECS', label: 'PRD Specs', icon: <FileText className="w-4 h-4" /> },
    { id: 'ARCH_DIAGRAMS', label: 'Architecture & Mermaid', icon: <GitFork className="w-4 h-4" /> },
    { id: 'DB_SCHEMA', label: 'PostgreSQL DB', icon: <Database className="w-4 h-4" /> },
    { id: 'API_CONSOLE', label: 'Swagger API', icon: <Terminal className="w-4 h-4" /> },
    { id: 'ADMIN_PORTAL', label: 'Admin Portal', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'SECURITY_DEVOPS', label: 'Security & DevOps', icon: <Cpu className="w-4 h-4" /> },
    { id: 'GEMINI_COPILOT', label: 'Gemini AI Assistant', icon: <Bot className="w-4 h-4" />, badge: 'AI' },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('MOBILE_APP')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-md shadow-emerald-500/20">
              <Zap className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent">
                  PayFlow<span className="text-emerald-400">X</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  v2.4
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Nigerian Enterprise Financial Engine
              </p>
            </div>
          </div>

          {/* Balance Widget & Top Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3 bg-slate-800/80 px-3.5 py-1.5 rounded-lg border border-slate-700/60 text-xs">
              <span className="text-slate-400">Live Balance:</span>
              <span className="font-mono font-bold text-emerald-400 text-sm">
                ₦{availableBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
              </span>
              <button
                onClick={onQuickFund}
                className="ml-2 px-2 py-1 text-[11px] font-medium bg-emerald-500 text-slate-950 rounded hover:bg-emerald-400 transition-colors"
              >
                + Fund
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-1.5"></span>
                Cloud Run Active
              </span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-800 text-xs font-medium">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${
                      tab.badge === 'AI'
                        ? 'bg-purple-500/30 text-purple-300 border border-purple-500/40'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
