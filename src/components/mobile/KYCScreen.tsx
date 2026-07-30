import React, { useState } from 'react';
import { UserProfile, KYCRecord } from '../../types';
import { ShieldCheck, CheckCircle2, AlertCircle, Camera, Award, Lock, ArrowUpRight } from 'lucide-react';

interface KYCScreenProps {
  user: UserProfile;
  kyc: KYCRecord;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

export const KYCScreen: React.FC<KYCScreenProps> = ({ user, kyc, onUpdateUser }) => {
  const [bvnInput, setBvnInput] = useState(user.bvn || '');
  const [ninInput, setNinInput] = useState(user.nin || '');
  const [isVerifyingBVN, setIsVerifyingBVN] = useState(false);
  const [isVerifyingNIN, setIsVerifyingNIN] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleVerifyBVN = () => {
    if (bvnInput.length !== 11) {
      setError('BVN must be exactly 11 digits.');
      return;
    }

    setIsVerifyingBVN(true);
    setError('');
    setMessage('');

    fetch('/api/kyc/bvn-verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bvn: bvnInput }),
    })
      .then((res) => res.json())
      .then((data) => {
        setIsVerifyingBVN(false);
        if (data.success) {
          setMessage(data.message);
          onUpdateUser(data.user);
        } else {
          setError(data.message || 'BVN verification failed.');
        }
      })
      .catch(() => {
        setIsVerifyingBVN(false);
        setError('Network error verifying BVN.');
      });
  };

  const handleVerifyNIN = () => {
    if (ninInput.length !== 11) {
      setError('NIN must be exactly 11 digits.');
      return;
    }

    setIsVerifyingNIN(true);
    setError('');
    setMessage('');

    fetch('/api/kyc/nin-verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nin: ninInput }),
    })
      .then((res) => res.json())
      .then((data) => {
        setIsVerifyingNIN(false);
        if (data.success) {
          setMessage(data.message);
          onUpdateUser(data.user);
        } else {
          setError(data.message || 'NIN verification failed.');
        }
      })
      .catch(() => {
        setIsVerifyingNIN(false);
        setError('Network error verifying NIN.');
      });
  };

  return (
    <div className="space-y-4 pb-20 text-xs">
      <div className="pt-1">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h2 className="text-lg font-extrabold text-white">KYC Verification & Tiers</h2>
        </div>
        <p className="text-xs text-slate-400">
          CBN & NFIU regulatory compliance limits upgrade portal
        </p>
      </div>

      {/* Current Tier Status Card */}
      <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900 border border-emerald-500/30 rounded-3xl p-4 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-slate-300 font-medium">Current Status</span>
          <span className="px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs">
            {user.tier} VERIFIED
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 text-slate-200 font-mono">
          <div className="bg-slate-950/50 p-2.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-sans">Daily Transfer Limit</span>
            <span className="font-bold text-sm text-emerald-400">
              ₦{user.dailyTransferLimit.toLocaleString()}
            </span>
          </div>
          <div className="bg-slate-950/50 p-2.5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-sans">Monthly Limit</span>
            <span className="font-bold text-sm text-emerald-400">
              ₦{user.monthlyTransferLimit.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {message && (
        <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 p-3 rounded-2xl border border-emerald-500/30">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 p-3 rounded-2xl border border-rose-500/30">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Tier 2 Upgrade Section (BVN) */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-white text-sm">Tier 2 Upgrade (BVN)</h3>
            <p className="text-[11px] text-slate-400">Unlocks ₦200,000 / day transfer limit</p>
          </div>
          {user.bvnVerified ? (
            <span className="flex items-center text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2 py-1 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Active
            </span>
          ) : (
            <span className="text-amber-400 font-semibold text-xs">Pending</span>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-slate-400 font-medium">Bank Verification Number (11-Digits)</label>
          <div className="flex space-x-2">
            <input
              type="text"
              maxLength={11}
              value={bvnInput}
              disabled={user.bvnVerified}
              onChange={(e) => setBvnInput(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 22345678901"
              className="flex-1 bg-slate-800 border border-slate-700 text-white rounded-xl p-3 font-mono font-bold tracking-wider focus:outline-none focus:border-emerald-500 disabled:opacity-60"
            />
            {!user.bvnVerified && (
              <button
                onClick={handleVerifyBVN}
                disabled={isVerifyingBVN}
                className="px-4 bg-emerald-500 text-slate-950 font-bold rounded-xl hover:bg-emerald-400 transition-colors disabled:opacity-50"
              >
                {isVerifyingBVN ? 'Verifying...' : 'Verify'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tier 3 Upgrade Section (NIN + Liveness Selfie) */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-white text-sm">Tier 3 Upgrade (NIN & Liveness)</h3>
            <p className="text-[11px] text-slate-400">Unlocks ₦5,000,000 / day transfer limit</p>
          </div>
          {user.tier === 'TIER_3' ? (
            <span className="flex items-center text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2 py-1 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Tier 3 Active
            </span>
          ) : (
            <span className="text-slate-400 text-xs">Recommended</span>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-slate-400 font-medium">National Identity Number (NIN)</label>
          <input
            type="text"
            maxLength={11}
            value={ninInput}
            disabled={user.tier === 'TIER_3'}
            onChange={(e) => setNinInput(e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 98765432109"
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-3 font-mono font-bold tracking-wider focus:outline-none focus:border-emerald-500 disabled:opacity-60"
          />
        </div>

        <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Camera className="w-4 h-4 text-emerald-400" />
            <span>Liveness Selfie & Proof of Address</span>
          </div>
          <span className="text-emerald-400 font-bold">Passed (99%)</span>
        </div>

        {user.tier !== 'TIER_3' && (
          <button
            onClick={handleVerifyNIN}
            disabled={isVerifyingNIN}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold hover:from-emerald-400 hover:to-teal-300 transition-all shadow-md"
          >
            {isVerifyingNIN ? 'Verifying NIN & NIMC Database...' : 'Upgrade to Tier 3 (₦5M Limit)'}
          </button>
        )}
      </div>
    </div>
  );
};
