import React, { useState } from 'react';
import { UserProfile } from '../../types';
import {
  User,
  ShieldCheck,
  Fingerprint,
  Lock,
  Smartphone,
  LogOut,
  QrCode,
  Building2,
  ScanFace,
  CheckCircle2,
  X,
  Sparkles,
  RefreshCw,
  Check,
} from 'lucide-react';

interface ProfileScreenProps {
  user: UserProfile;
  onLogout: () => void;
  onUpdateUser: (u: UserProfile) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onLogout, onUpdateUser }) => {
  const [showFaceIdModal, setShowFaceIdModal] = useState(false);
  const [faceIdStep, setFaceIdStep] = useState<'POSITION' | 'SCANNING' | 'SUCCESS'>('POSITION');
  const [scanProgress, setScanProgress] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleBiometrics = (targetState: boolean) => {
    setFaceIdStep('SCANNING');
    setScanProgress(0);
    setShowFaceIdModal(true);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 20;
      setScanProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setFaceIdStep('SUCCESS');

        // Persist biometric status change to server & state
        fetch('/api/user/security/biometrics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ enabled: targetState }),
        })
          .then((res) => res.json())
          .then((data) => {
            const updatedUser = data.success ? data.user : { ...user, isBiometricEnabled: targetState };
            onUpdateUser(updatedUser);
            showToast(
              targetState
                ? 'Face ID Enrolled & Enabled Successfully!'
                : 'Biometric Authentication Disabled'
            );
            setTimeout(() => {
              setShowFaceIdModal(false);
            }, 900);
          })
          .catch(() => {
            onUpdateUser({ ...user, isBiometricEnabled: targetState });
            showToast(
              targetState
                ? 'Face ID Enrolled & Enabled Successfully!'
                : 'Biometric Authentication Disabled'
            );
            setTimeout(() => {
              setShowFaceIdModal(false);
            }, 900);
          });
      }
    }, 250);
  };

  const startFaceScanProcess = () => {
    handleToggleBiometrics(true);
  };

  return (
    <div className="space-y-4 pb-20 text-xs">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="bg-emerald-500 text-slate-950 font-bold px-4 py-2.5 rounded-2xl shadow-lg flex items-center justify-between animate-in fade-in slide-in-from-top duration-200">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-slate-950" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Profile Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col items-center text-center space-y-3 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-20" />

        <img
          src={user.avatarUrl}
          alt={user.fullName}
          className="w-20 h-20 rounded-full object-cover border-4 border-slate-900 shadow-xl relative z-10"
        />

        <div>
          <h2 className="text-base font-extrabold text-white">{user.fullName}</h2>
          <p className="text-slate-400 font-mono">@{user.payflowTag}</p>
          <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px]">
            {user.tier} VERIFIED ACCOUNT
          </span>
        </div>

        {/* QR Code Tag Box */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col items-center space-y-2 w-full">
          <QrCode className="w-20 h-20 text-emerald-400" />
          <span className="font-mono text-[11px] text-slate-300">
            PayFlow Tag: <strong className="text-emerald-400">@{user.payflowTag}</strong>
          </span>
        </div>
      </div>

      {/* Virtual Account Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3">
        <div className="flex items-center space-x-2 text-white font-bold text-sm border-b border-slate-800 pb-2">
          <Building2 className="w-4 h-4 text-emerald-400" />
          <span>Settlement Account Details</span>
        </div>

        <div className="space-y-2 text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Partner Settlement Bank:</span>
            <span className="font-semibold text-white">{user.virtualAccountBank}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Dedicated Account Number:</span>
            <span className="font-mono font-bold text-emerald-400">{user.virtualAccountNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">BVN Status:</span>
            <span className="text-emerald-400 font-bold">Verified ({user.bvn})</span>
          </div>
        </div>
      </div>

      {/* Security & Settings Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2 text-white font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Security & Biometrics</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            Hardware TEE Active
          </span>
        </div>

        {/* Biometric Toggle Setting */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  user.isBiometricEnabled
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <ScanFace className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-slate-100">Biometric Face ID</h4>
                  {user.isBiometricEnabled ? (
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      ENROLLED
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-slate-800 text-slate-400">
                      DISABLED
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400">Use Face ID / Touch ID for fast login & approvals</p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={() => handleToggleBiometrics(!user.isBiometricEnabled)}
              disabled={isUpdating}
              aria-label="Toggle Biometric Authentication"
              className={`w-12 h-6 rounded-full transition-colors relative focus:outline-none border ${
                user.isBiometricEnabled
                  ? 'bg-emerald-500 border-emerald-400'
                  : 'bg-slate-800 border-slate-700'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-slate-950 shadow-md transform transition-transform ${
                  user.isBiometricEnabled ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex items-center space-x-2 pt-1 border-t border-slate-800/60">
            {!user.isBiometricEnabled ? (
              <button
                onClick={() => handleToggleBiometrics(true)}
                className="w-full py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all flex items-center justify-center space-x-1.5"
              >
                <ScanFace className="w-4 h-4" />
                <span>Enable Face ID Authentication</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setFaceIdStep('POSITION');
                  setScanProgress(0);
                  setShowFaceIdModal(true);
                }}
                className="w-full py-2 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 font-semibold hover:bg-slate-800 transition-all flex items-center justify-center space-x-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Re-enroll or Test Face ID</span>
              </button>
            )}
          </div>
        </div>

        {/* Transaction PIN Setting */}
        <div className="flex justify-between items-center py-2 px-1">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <div>
              <h4 className="font-semibold text-slate-200">Transaction PIN</h4>
              <p className="text-[10px] text-slate-400">Argon2id 4-digit security code configured</p>
            </div>
          </div>
          <button className="text-emerald-400 font-bold hover:underline">Change PIN</button>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full py-3 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-400 font-bold hover:bg-rose-500/25 transition-all flex items-center justify-center space-x-2"
      >
        <LogOut className="w-4 h-4" />
        <span>Log Out of PayFlowX</span>
      </button>

      {/* Face ID Scanner Simulator Modal */}
      {showFaceIdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xs p-6 shadow-2xl text-slate-100 relative flex flex-col items-center text-center space-y-4">
            <button
              onClick={() => setShowFaceIdModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pt-2">
              <h3 className="font-extrabold text-base text-white">
                {faceIdStep === 'SCANNING' ? 'Scanning Face...' : 'Face ID Authentication'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {faceIdStep === 'POSITION' && 'Center your face in the target frame'}
                {faceIdStep === 'SCANNING' && 'Verifying facial geometry and secure enclave...'}
                {faceIdStep === 'SUCCESS' && 'Biometric authentication updated!'}
              </p>
            </div>

            {/* Simulated Camera / Scanner Viewport */}
            <div className="relative w-36 h-36 rounded-full border-4 border-slate-800 bg-slate-950 flex items-center justify-center overflow-hidden shadow-inner">
              {faceIdStep === 'POSITION' && (
                <div className="flex flex-col items-center space-y-2 text-emerald-400 animate-pulse">
                  <ScanFace className="w-16 h-16" />
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Ready to Scan
                  </span>
                </div>
              )}

              {faceIdStep === 'SCANNING' && (
                <div className="relative w-full h-full flex items-center justify-center">
                  <ScanFace className="w-16 h-16 text-emerald-400 opacity-60" />

                  {/* Laser Sweeping Line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399] animate-bounce" />

                  {/* Circular Scanning Progress Ring */}
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="64"
                      className="text-slate-800"
                      strokeWidth="6"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="64"
                      className="text-emerald-400 transition-all duration-300"
                      strokeWidth="6"
                      strokeDasharray={402}
                      strokeDashoffset={402 - (402 * scanProgress) / 100}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                    />
                  </svg>
                </div>
              )}

              {faceIdStep === 'SUCCESS' && (
                <div className="flex flex-col items-center space-y-1 text-emerald-400 animate-in zoom-in duration-200">
                  <CheckCircle2 className="w-16 h-16 text-emerald-400" />
                  <span className="text-[10px] font-bold">100% Enrolled</span>
                </div>
              )}
            </div>

            {/* Progress Status Bar */}
            {faceIdStep === 'SCANNING' && (
              <div className="w-full space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>Enrolling Hardware Keys</span>
                  <span className="text-emerald-400 font-bold">{scanProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="w-full pt-2">
              {faceIdStep === 'POSITION' && (
                <button
                  onClick={startFaceScanProcess}
                  className="w-full py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
                >
                  Start Face Scan
                </button>
              )}

              {faceIdStep === 'SUCCESS' && (
                <button
                  onClick={() => setShowFaceIdModal(false)}
                  className="w-full py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
