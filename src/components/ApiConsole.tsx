import React, { useState } from 'react';
import { Terminal, Send, CheckCircle2, Play, Copy, Check } from 'lucide-react';

export const ApiConsole: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/transfers/process');
  const [requestMethod, setRequestMethod] = useState<'GET' | 'POST'>('POST');
  const [requestBody, setRequestBody] = useState(
    JSON.stringify(
      {
        recipientAccount: '0123456789',
        recipientName: 'Amina Yusuf Ibrahim',
        bankCode: '058',
        bankName: 'GTBank',
        amount: 5000,
        narration: 'Interbank settlement testing',
        pin: '1234',
      },
      null,
      2
    )
  );
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseBody, setResponseBody] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const endpoints = [
    { path: '/api/health', method: 'GET', desc: 'Cluster Health & NIBSS Gateway Status' },
    { path: '/api/transfers/banks', method: 'GET', desc: 'List CBN Licensed Settlement Banks' },
    { path: '/api/transfers/name-enquiry', method: 'POST', desc: 'NIBSS Instant Name Enquiry' },
    { path: '/api/transfers/process', method: 'POST', desc: 'Execute Double-Entry Interbank Transfer' },
    { path: '/api/bills/pay', method: 'POST', desc: 'Purchase Utility Airtime / Data / Electricity' },
    { path: '/api/kyc/bvn-verify', method: 'POST', desc: 'NIMC Instant BVN Verification' },
    { path: '/api/admin/stats', method: 'GET', desc: 'Enterprise GTV & Settlement Analytics' },
  ];

  const handleSelectEndpoint = (ep: any) => {
    setSelectedEndpoint(ep.path);
    setRequestMethod(ep.method as any);

    if (ep.path === '/api/transfers/name-enquiry') {
      setRequestBody(JSON.stringify({ accountNumber: '0123456789', bankCode: '058' }, null, 2));
    } else if (ep.path === '/api/transfers/process') {
      setRequestBody(
        JSON.stringify(
          {
            recipientAccount: '0123456789',
            recipientName: 'Amina Yusuf Ibrahim',
            bankCode: '058',
            bankName: 'GTBank',
            amount: 5000,
            narration: 'Interbank settlement testing',
            pin: '1234',
          },
          null,
          2
        )
      );
    } else if (ep.path === '/api/kyc/bvn-verify') {
      setRequestBody(JSON.stringify({ bvn: '22345678901' }, null, 2));
    } else if (ep.path === '/api/bills/pay') {
      setRequestBody(
        JSON.stringify(
          { billerId: 'bil_mtn_air', recipientNumber: '08031234567', amount: 1000, pin: '1234' },
          null,
          2
        )
      );
    } else {
      setRequestBody('');
    }
  };

  const handleExecuteRequest = async () => {
    setIsLoading(true);
    setResponseStatus(null);
    setResponseBody('');

    try {
      const options: RequestInit = {
        method: requestMethod,
        headers: { 'Content-Type': 'application/json' },
      };

      if (requestMethod === 'POST' && requestBody) {
        options.body = requestBody;
      }

      const res = await fetch(selectedEndpoint, options);
      const data = await res.json();
      setResponseStatus(res.status);
      setResponseBody(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setResponseStatus(500);
      setResponseBody(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-slate-100">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Terminal className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              Swagger / OpenAPI Interactive Console
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Test live Express REST endpoints for Transfers, KYC Verification, Bills & Ledger
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
          OpenAPI v3.0 Specification
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Endpoint Navigation Sidebar */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
            REST Endpoints
          </span>
          <div className="space-y-1.5">
            {endpoints.map((ep) => {
              const isActive = selectedEndpoint === ep.path;
              return (
                <button
                  key={ep.path}
                  onClick={() => handleSelectEndpoint(ep)}
                  className={`w-full text-left p-3 rounded-2xl text-xs flex flex-col space-y-1 transition-all ${
                    isActive
                      ? 'bg-emerald-500/15 border border-emerald-500/40 text-white'
                      : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-bold">
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] uppercase ${
                        ep.method === 'GET'
                          ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {ep.method}
                    </span>
                    <span className="text-slate-300 text-[11px] truncate">{ep.path}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-sans">{ep.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Request / Response Workbench */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 font-mono text-xs font-bold">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {requestMethod}
                </span>
                <span className="text-white text-sm">{selectedEndpoint}</span>
              </div>

              <button
                onClick={handleExecuteRequest}
                disabled={isLoading}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors disabled:opacity-50"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>{isLoading ? 'Sending Request...' : 'Send Request'}</span>
              </button>
            </div>

            {requestMethod === 'POST' && (
              <div className="space-y-1">
                <label className="text-slate-400 font-mono text-xs font-semibold">JSON Request Body</label>
                <textarea
                  rows={6}
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 rounded-2xl p-3 focus:outline-none focus:border-emerald-500"
                />
              </div>
            )}

            {/* Response Area */}
            {responseStatus !== null && (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Response Payload</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded ${
                      responseStatus === 200
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400'
                    }`}
                  >
                    HTTP {responseStatus} OK
                  </span>
                </div>

                <pre className="bg-slate-950 p-4 rounded-2xl font-mono text-xs text-slate-200 overflow-x-auto max-h-[300px] border border-slate-800">
                  <code>{responseBody}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
