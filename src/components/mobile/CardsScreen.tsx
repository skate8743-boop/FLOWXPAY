import React, { useState } from 'react';
import { VirtualCard } from '../../types';
import { CreditCard, Lock, Unlock, ShieldCheck, Eye, EyeOff, Plus } from 'lucide-react';

interface CardsScreenProps {
  cards: VirtualCard[];
  onToggleFreeze: (cardId: string) => void;
}

export const CardsScreen: React.FC<CardsScreenProps> = ({ cards, onToggleFreeze }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedCardIndex, setSelectedCardIndex] = useState(0);

  const activeCard = cards[selectedCardIndex] || cards[0];

  return (
    <div className="space-y-4 pb-20 text-xs">
      <div className="pt-1 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-extrabold text-white">Virtual Cards</h2>
          <p className="text-xs text-slate-400">NGN & USD virtual debit cards for global subscriptions</p>
        </div>
        <button className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1 font-semibold text-[11px]">
          <Plus className="w-3.5 h-3.5" />
          <span>New Card</span>
        </button>
      </div>

      {/* Card Switcher Tabs */}
      <div className="flex space-x-2">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            onClick={() => setSelectedCardIndex(idx)}
            className={`flex-1 py-2 rounded-xl font-bold transition-all ${
              selectedCardIndex === idx
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'bg-slate-900 border border-slate-800 text-slate-400'
            }`}
          >
            {card.currency} Virtual Card ({card.type})
          </button>
        ))}
      </div>

      {/* Credit Card Visual Artwork */}
      {activeCard && (
        <div
          className={`relative overflow-hidden rounded-3xl p-6 shadow-2xl transition-all ${
            activeCard.currency === 'USD'
              ? 'bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border border-indigo-500/40'
              : 'bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-950 border border-emerald-500/40'
          }`}
        >
          {activeCard.isFrozen && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-rose-400 font-bold space-y-2">
              <Lock className="w-8 h-8" />
              <span>CARD IS FROZEN</span>
            </div>
          )}

          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block">
                PayFlowX {activeCard.currency} Virtual
              </span>
              <span className="font-extrabold text-white text-base">
                {activeCard.currency === 'USD' ? '$' : '₦'}
                {activeCard.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <span className="font-extrabold tracking-widest text-slate-200 text-sm">
              {activeCard.type}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] text-slate-400 block mb-0.5">Card Number</span>
              <span className="font-mono font-bold text-lg text-white tracking-wider">
                {showDetails ? '5399 4019 8271 8821' : activeCard.cardNumberMasked}
              </span>
            </div>

            <div className="flex justify-between items-center text-slate-300 font-mono text-[11px]">
              <div>
                <span className="text-[9px] text-slate-400 block">CARD HOLDER</span>
                <span className="font-bold">{activeCard.cardHolderName}</span>
              </div>

              <div>
                <span className="text-[9px] text-slate-400 block">EXPIRES</span>
                <span className="font-bold">
                  {activeCard.expiryMonth}/{activeCard.expiryYear}
                </span>
              </div>

              <div>
                <span className="text-[9px] text-slate-400 block">CVV</span>
                <span className="font-bold text-emerald-400">
                  {showDetails ? activeCard.cvv : '•••'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3">
        <div className="flex justify-between items-center">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-1 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 font-semibold flex items-center justify-center space-x-2 mr-2 border border-slate-700"
          >
            {showDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showDetails ? 'Hide Details' : 'Show CVV'}</span>
          </button>

          <button
            onClick={() => onToggleFreeze(activeCard.id)}
            className={`flex-1 py-2.5 rounded-2xl font-bold flex items-center justify-center space-x-2 border transition-all ${
              activeCard.isFrozen
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30'
                : 'bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/25'
            }`}
          >
            {activeCard.isFrozen ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{activeCard.isFrozen ? 'Unfreeze Card' : 'Freeze Card'}</span>
          </button>
        </div>

        <div className="pt-2 border-t border-slate-800 space-y-2 text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Monthly Spending Limit:</span>
            <span className="font-mono font-bold text-emerald-400">
              {activeCard.currency === 'USD' ? '$' : '₦'}
              {activeCard.spendingLimitMonthly.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Billing Address:</span>
            <span className="text-right max-w-[180px] text-slate-200 truncate">
              {activeCard.billingAddress}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
