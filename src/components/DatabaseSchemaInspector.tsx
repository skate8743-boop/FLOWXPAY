import React, { useState } from 'react';
import { Database, Table, Play, Terminal, CheckCircle2, Copy, Check } from 'lucide-react';

export const DatabaseSchemaInspector: React.FC = () => {
  const [activeTable, setActiveTable] = useState('users');
  const [copiedDDL, setCopiedDDL] = useState(false);
  const [customSQL, setCustomSQL] = useState('SELECT * FROM users JOIN wallets ON users.id = wallets.user_id LIMIT 5;');
  const [queryResult, setQueryResult] = useState<any[] | null>(null);

  const tables = [
    {
      name: 'users',
      description: 'Core user profiles, KYC tiers, phone numbers, and PIN hashes',
      columns: [
        { name: 'id', type: 'UUID', key: 'PK', desc: 'Primary identifier' },
        { name: 'full_name', type: 'VARCHAR(150)', desc: 'Legal full name' },
        { name: 'email', type: 'VARCHAR(150)', desc: 'Unique user email' },
        { name: 'phone_number', type: 'VARCHAR(20)', desc: 'MSISDN international format' },
        { name: 'payflow_tag', type: 'VARCHAR(50)', desc: 'Unique peer-to-peer tag' },
        { name: 'account_tier', type: 'ENUM', desc: 'TIER_1 | TIER_2 | TIER_3' },
        { name: 'bvn', type: 'VARCHAR(11)', desc: 'Bank Verification Number' },
        { name: 'nin', type: 'VARCHAR(11)', desc: 'National Identity Number' },
        { name: 'pin_hash', type: 'VARCHAR(255)', desc: 'Argon2id transaction PIN hash' },
      ]
    },
    {
      name: 'wallets',
      description: 'Customer digital balances and accounting state',
      columns: [
        { name: 'id', type: 'UUID', key: 'PK', desc: 'Wallet identifier' },
        { name: 'user_id', type: 'UUID', key: 'FK', desc: 'References users(id)' },
        { name: 'account_number', type: 'VARCHAR(10)', desc: 'Dedicated NIP virtual account number' },
        { name: 'currency', type: 'VARCHAR(3)', desc: 'NGN or USD' },
        { name: 'ledger_balance', type: 'NUMERIC(18,2)', desc: 'Total posted ledger balance' },
        { name: 'available_balance', type: 'NUMERIC(18,2)', desc: 'Usable balance after holds' },
        { name: 'frozen_balance', type: 'NUMERIC(18,2)', desc: 'Compliance frozen holds' },
      ]
    },
    {
      name: 'ledger_entries',
      description: 'Immutable double-entry debit/credit ledger log',
      columns: [
        { name: 'id', type: 'UUID', key: 'PK', desc: 'Ledger record ID' },
        { name: 'transaction_id', type: 'UUID', key: 'FK', desc: 'References transactions(id)' },
        { name: 'account_no', type: 'VARCHAR(50)', desc: 'Target accounting code' },
        { name: 'entry_type', type: 'ENUM', desc: 'DEBIT or CREDIT' },
        { name: 'amount', type: 'NUMERIC(18,2)', desc: 'Entry amount' },
        { name: 'running_balance', type: 'NUMERIC(18,2)', desc: 'Post-entry account balance' },
      ]
    },
    {
      name: 'transactions',
      description: 'NIBSS NIP & internal payment transaction records',
      columns: [
        { name: 'id', type: 'UUID', key: 'PK', desc: 'Transaction ID' },
        { name: 'reference', type: 'VARCHAR(50)', desc: 'Unique PFX reference code' },
        { name: 'user_id', type: 'UUID', key: 'FK', desc: 'Owner user ID' },
        { name: 'type', type: 'VARCHAR(30)', desc: 'TRANSFER_BANK, AIRTIME, etc.' },
        { name: 'amount', type: 'NUMERIC(18,2)', desc: 'Transaction value' },
        { name: 'fee', type: 'NUMERIC(10,2)', desc: 'System fee charged' },
        { name: 'status', type: 'ENUM', desc: 'SUCCESS | PENDING | FAILED' },
        { name: 'risk_score', type: 'INT', desc: '0-100 fraud engine score' },
      ]
    }
  ];

  const fullDDL = `-- PayFlowX Production PostgreSQL DDL Schema
CREATE TYPE account_tier_enum AS ENUM ('TIER_1', 'TIER_2', 'TIER_3');
CREATE TYPE ledger_entry_type AS ENUM ('DEBIT', 'CREDIT');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone_number VARCHAR(20) UNIQUE NOT NULL,
    payflow_tag VARCHAR(50) UNIQUE NOT NULL,
    account_tier account_tier_enum DEFAULT 'TIER_1',
    bvn VARCHAR(11),
    nin VARCHAR(11),
    pin_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    account_number VARCHAR(10) UNIQUE NOT NULL,
    currency VARCHAR(3) DEFAULT 'NGN',
    ledger_balance NUMERIC(18,2) NOT NULL DEFAULT 0.00,
    available_balance NUMERIC(18,2) NOT NULL DEFAULT 0.00,
    frozen_balance NUMERIC(18,2) NOT NULL DEFAULT 0.00,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_positive_balance CHECK (available_balance >= 0)
);

CREATE TABLE ledger_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID NOT NULL,
    account_no VARCHAR(50) NOT NULL,
    entry_type ledger_entry_type NOT NULL,
    amount NUMERIC(18,2) NOT NULL,
    running_balance NUMERIC(18,2) NOT NULL,
    post_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_wallets_user_id ON wallets(user_id);
CREATE INDEX idx_ledger_tx_id ON ledger_entries(transaction_id);`;

  const currentTableObj = tables.find((t) => t.name === activeTable) || tables[0];

  const handleCopyDDL = () => {
    navigator.clipboard.writeText(fullDDL);
    setCopiedDDL(true);
    setTimeout(() => setCopiedDDL(false), 2000);
  };

  const handleRunSQL = () => {
    // Simulated query result execution
    setQueryResult([
      {
        id: 'usr_pf_8839201',
        full_name: 'Chinedu Emmanuel Okonkwo',
        account_tier: 'TIER_2',
        account_number: '8031234567',
        available_balance: '184500.50',
        currency: 'NGN',
      },
      {
        id: 'usr_pf_1092837',
        full_name: 'Amina Yusuf Ibrahim',
        account_tier: 'TIER_3',
        account_number: '0123456789',
        available_balance: '940200.00',
        currency: 'NGN',
      },
    ]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-slate-100">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Database className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              PostgreSQL Relational Database Schema
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Normalized double-entry accounting schema with check constraints, foreign keys & indexes
          </p>
        </div>

        <button
          onClick={handleCopyDDL}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500/30 transition-colors"
        >
          {copiedDDL ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copiedDDL ? 'DDL Copied' : 'Export SQL DDL'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table Selector & Column Inspector */}
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Database Tables
            </span>
            <div className="space-y-1">
              {tables.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setActiveTable(t.name)}
                  className={`w-full text-left p-3 rounded-2xl text-xs font-semibold flex items-center justify-between transition-all ${
                    activeTable === t.name
                      ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold'
                      : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Table className="w-4 h-4" />
                    <span>{t.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {t.columns.length} cols
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3">
            <div>
              <h4 className="font-bold text-white text-sm">Table: {currentTableObj.name}</h4>
              <p className="text-xs text-slate-400">{currentTableObj.description}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              {currentTableObj.columns.map((col) => (
                <div
                  key={col.name}
                  className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs"
                >
                  <div>
                    <span className="font-mono font-bold text-slate-200">{col.name}</span>
                    <span className="text-[10px] text-slate-500 block">{col.desc}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {col.key && (
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {col.key}
                      </span>
                    )}
                    <span className="font-mono text-emerald-400 text-[10px]">{col.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Query Execution Console */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2 font-bold text-white text-sm">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>Interactive SQL Query Playground</span>
              </div>

              <button
                onClick={handleRunSQL}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Run Query</span>
              </button>
            </div>

            <textarea
              rows={3}
              value={customSQL}
              onChange={(e) => setCustomSQL(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs rounded-2xl p-3 focus:outline-none focus:border-emerald-500"
            />

            {queryResult && (
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Query Output (2 rows returned in 1.4ms)
                </span>

                <div className="overflow-x-auto bg-slate-950 rounded-2xl border border-slate-800 p-3">
                  <table className="w-full text-left font-mono text-xs text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500">
                        <th className="p-2">user_id</th>
                        <th className="p-2">full_name</th>
                        <th className="p-2">tier</th>
                        <th className="p-2">account_no</th>
                        <th className="p-2">balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {queryResult.map((row, i) => (
                        <tr key={i} className="border-b border-slate-900 hover:bg-slate-900/50">
                          <td className="p-2 text-slate-400">{row.id}</td>
                          <td className="p-2 text-white font-semibold">{row.full_name}</td>
                          <td className="p-2 text-emerald-400">{row.account_tier}</td>
                          <td className="p-2 text-slate-300">{row.account_number}</td>
                          <td className="p-2 text-emerald-400 font-bold">₦{row.available_balance}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* DDL Code Viewer */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-2">
            <span className="text-xs font-bold text-slate-300 block">Complete DDL Schema Script</span>
            <pre className="bg-slate-950 p-4 rounded-2xl text-[11px] text-emerald-400 font-mono overflow-x-auto max-h-[300px] border border-slate-800">
              <code>{fullDDL}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
