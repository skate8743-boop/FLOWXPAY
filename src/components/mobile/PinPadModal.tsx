import React, { useState } from 'react';
import { Lock, X, Delete } from 'lucide-react';

interface PinPadModalProps {
  title?: string;
  subtitle?: string;
  onSuccess: (pin: string) => void;
  onCancel: () => void;
}

export const PinPadModal: React.FC<PinPadModalProps> = ({
  title = 'Enter Transaction PIN',
  subtitle = 'Default test PIN: 1234',
  onSuccess,
  onCancel,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleKeyPress = (digit: string) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      setError('');
      if (newPin.length === 4) {
        setTimeout(() => {
          onSuccess(newPin);
        }, 150);
      }
    }
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xs p-6 shadow-2xl text-slate-100 flex flex-col items-center relative animate-in fade-in zoom-in duration-150">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 p-1 rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-3 border border-emerald-500/30">
          <Lock className="w-6 h-6" />
        </div>

        <h3 className="text-base font-bold text-center text-white">{title}</h3>
        <p className="text-xs text-slate-400 text-center mt-1 mb-4">{subtitle}</p>

        {/* PIN Indicators */}
        <div className="flex space-x-4 mb-6">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className={`w-4 h-4 rounded-full border transition-all ${
                index < pin.length
                  ? 'bg-emerald-400 border-emerald-400 scale-110 shadow-lg shadow-emerald-400/50'
                  : 'border-slate-700 bg-slate-800'
              }`}
            />
          ))}
        </div>

        {error && <p className="text-xs text-red-400 font-semibold mb-3">{error}</p>}

        {/* Number Keypad */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              onClick={() => handleKeyPress(digit)}
              className="py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 font-bold text-lg text-white transition-colors border border-slate-700/50 active:scale-95"
            >
              {digit}
            </button>
          ))}
          <div />
          <button
            onClick={() => handleKeyPress('0')}
            className="py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 font-bold text-lg text-white transition-colors border border-slate-700/50 active:scale-95"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            className="py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors border border-slate-700/50 active:scale-95"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
