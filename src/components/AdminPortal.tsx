import React, { useEffect, useState } from 'react';
import { ShieldCheck, Users, Activity, AlertTriangle, Search, Lock, Unlock, CheckCircle2, FileText, ArrowUpRight, Filter } from 'lucide-react';
import { SystemAuditLog, Transaction } from '../types';

export const AdminPortal: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [auditLogs, setAuditLogs] = useState<SystemAuditLog[]>([]);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'AUDIT_LOGS' | 'USERS' | 'DISPUTES'>('OVERVIEW');
  const [userStatus, setUserStatus] = useState<'ACTIVE' | 'FROZEN'>('ACTIVE');

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStats(data.stats);
          setAuditLogs(data.auditLogs);
        }
      })
      .catch((err) => console.error('Error fetching admin stats:', err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-slate-100">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              PayFlowX Enterprise Admin & Compliance Portal
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            CBN regulatory monitoring, settlement GTV metrics, double-entry audit trails & fraud controls
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            System Operational • 99.999% SLA
          </span>
        </div>
      </div>

      {/* Primary KPI Cards */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Gross Transaction Value (GTV)
            </span>
            <h3 className="text-2xl font-extrabold text-white font-mono">
              ₦{(stats.gtv || 1254000).toLocaleString()}
            </h3>
            <span className="text-[10px] text-emerald-400 font-bold">+18.4% vs last week</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Total Cleared Transactions
            </span>
            <h3 className="text-2xl font-extrabold text-white font-mono">
              {(stats.totalTransactions || 4).toLocaleString()}
            </h3>
            <span className="text-[10px] text-emerald-400 font-bold">100% NIP Clearing Success</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Active Registered Users
            </span>
            <h3 className="text-2xl font-extrabold text-white font-mono">
              {(stats.activeUsers || 14820).toLocaleString()}
            </h3>
            <span className="text-[10px] text-emerald-400 font-bold">Tier 1: 40% • Tier 2: 45% • Tier 3: 15%</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-1">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Fraud Prevention Rate
            </span>
            <h3 className="text-2xl font-extrabold text-emerald-400 font-mono">
              {stats.fraudBlockRate || '0.002%'}
            </h3>
            <span className="text-[10px] text-slate-400">Avg Settlement Latency: 42ms</span>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('OVERVIEW')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'OVERVIEW'
              ? 'bg-emerald-500 text-slate-950 font-bold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Compliance Overview
        </button>

        <button
          onClick={() => setActiveTab('AUDIT_LOGS')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'AUDIT_LOGS'
              ? 'bg-emerald-500 text-slate-950 font-bold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          System Audit Logs ({auditLogs.length})
        </button>

        <button
          onClick={() => setActiveTab('USERS')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'USERS'
              ? 'bg-emerald-500 text-slate-950 font-bold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          User & Wallet Controls
        </button>
      </div>

      {/* Audit Logs Table */}
      {activeTab === 'AUDIT_LOGS' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <h3 className="font-bold text-white text-sm">Immutable Audit Log Trail</h3>
            <span className="text-slate-400 font-mono">SHA-256 Ledger Hashing Active</span>
          </div>

          <div className="overflow-x-auto bg-slate-950 rounded-2xl border border-slate-800 p-3">
            <table className="w-full text-left font-mono text-xs text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500">
                  <th className="p-2">Timestamp</th>
                  <th className="p-2">Actor Email</th>
                  <th className="p-2">Action</th>
                  <th className="p-2">Entity</th>
                  <th className="p-2">Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} className="border-b border-slate-900 hover:bg-slate-900/50">
                    <td className="p-2 text-slate-400 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="p-2 text-white font-semibold">{log.actorEmail}</td>
                    <td className="p-2 text-emerald-400 font-bold">{log.action}</td>
                    <td className="p-2 text-slate-300">{log.targetEntity}</td>
                    <td className="p-2 text-slate-400 max-w-md truncate">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User Controls Panel */}
      {(activeTab === 'OVERVIEW' || activeTab === 'USERS') && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <div>
              <h3 className="font-bold text-white text-sm">Active User Management</h3>
              <p className="text-slate-400">Freeze accounts, override transfer limits & audit double-entry ledger</p>
            </div>

            <button
              onClick={() => setUserStatus((prev) => (prev === 'ACTIVE' ? 'FROZEN' : 'ACTIVE'))}
              className={`px-4 py-2 rounded-xl font-bold flex items-center space-x-2 transition-all ${
                userStatus === 'ACTIVE'
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30'
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {userStatus === 'ACTIVE' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              <span>{userStatus === 'ACTIVE' ? 'Freeze User Account' : 'Unfreeze Account'}</span>
            </button>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                CO
              </div>
              <div>
                <h4 className="font-bold text-white">Chinedu Emmanuel Okonkwo</h4>
                <p className="text-slate-400 text-[11px]">chinedu.o@payflowx.com • Moniepoint 8031234567</p>
              </div>
            </div>

            <div className="text-right">
              <span className="font-mono font-bold text-emerald-400 block text-sm">₦184,500.50</span>
              <span className="text-[10px] text-slate-400">Status: {userStatus}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
