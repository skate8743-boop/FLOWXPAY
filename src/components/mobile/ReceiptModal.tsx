import React from 'react';
import { Transaction } from '../../types';
import { CheckCircle2, Download, Share2, X, ShieldCheck } from 'lucide-react';

interface ReceiptModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ transaction, onClose }) => {
  if (!transaction) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl text-slate-100 animate-in fade-in zoom-in duration-200">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-slate-950 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-900/80 hover:text-slate-950 p-1 rounded-full bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center text-center text-white">
            <div className="w-12 h-12 rounded-full bg-white text-emerald-600 flex items-center justify-center shadow-lg mb-2">
              <CheckCircle2 className="w-8 h-8 fill-emerald-600 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-100">
              Transaction Successful
            </span>
            <h3 className="text-2xl font-extrabold mt-1">
              ₦{transaction.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </h3>
            <p className="text-xs text-emerald-100 mt-0.5">{transaction.type.replace(/_/g, ' ')}</p>
          </div>
        </div>

        {/* Transaction Details Table */}
        <div className="p-6 space-y-3 text-xs">
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Recipient Name</span>
            <span className="font-semibold text-white text-right">{transaction.recipientName}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Recipient Details</span>
            <span className="font-mono text-emerald-400 text-right">
              {transaction.recipientAccount} ({transaction.recipientBank})
            </span>
          </div>

          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Sender</span>
            <span className="font-semibold text-slate-200 text-right">{transaction.senderName}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Transaction Fee</span>
            <span className="font-semibold text-slate-200 text-right">₦{transaction.fee.toFixed(2)}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Reference No.</span>
            <span className="font-mono text-slate-300 text-right">{transaction.reference}</span>
          </div>

          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Date & Time</span>
            <span className="text-slate-300 text-right">
              {new Date(transaction.createdAt).toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between pt-1">
            <span className="text-slate-400">Narration</span>
            <span className="text-slate-300 text-right max-w-[180px] truncate">{transaction.narration}</span>
          </div>

          <div className="pt-3 flex items-center justify-center space-x-1 text-[11px] text-emerald-400/80 font-medium bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20">
            <ShieldCheck className="w-4 h-4" />
            <span>NIBSS Instant Payment Cleared</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
};
