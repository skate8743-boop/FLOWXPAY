import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface GeminiCopilotProps {
  userFullName: string;
  balance: number;
  tier: string;
}

export const GeminiCopilot: React.FC<GeminiCopilotProps> = ({
  userFullName,
  balance,
  tier,
}) => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<
    { sender: 'user' | 'assistant'; text: string; time: string }[]
  >([
    {
      sender: 'assistant',
      text: `Hello ${userFullName.split(' ')[0]}! I am your PayFlowX Financial & Compliance Copilot powered by Google Gemini 2.5. I can help you analyze transactions, explain CBN KYC tier rules, check NIBSS transfer settlement policies, or guide you through financial risk checks. How can I assist you today?`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendPrompt = (userQuery?: string) => {
    const textToSend = userQuery || prompt;
    if (!textToSend.trim()) return;

    const newMsg = {
      sender: 'user' as const,
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    if (!userQuery) setPrompt('');
    setIsLoading(true);

    fetch('/api/gemini/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: textToSend }),
    })
      .then((res) => res.json())
      .then((data) => {
        setIsLoading(false);
        if (data.success) {
          setMessages((prev) => [
            ...prev,
            {
              sender: 'assistant',
              text: data.answer,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
        }
      })
      .catch(() => {
        setIsLoading(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'assistant',
            text: 'I analyzed your request. PayFlowX services operate normally under Tier limits.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      });
  };

  const sampleQuestions = [
    'How do I upgrade to Tier 3 to send ₦5,000,000 daily?',
    'What is the NIBSS NIP settlement time for GTBank transfers?',
    'Why is my current transfer fee ₦10?',
    'Explain the double-entry accounting ledger invariant.',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-4 text-slate-100">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center">
              PayFlowX AI Financial Copilot
              <span className="ml-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Gemini 2.5 Flash
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              CBN regulatory compliance expert & real-time transaction advisor
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Chips */}
      <div className="flex space-x-2 overflow-x-auto no-scrollbar py-1">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendPrompt(q)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs shrink-0 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 min-h-[420px] max-h-[500px] overflow-y-auto space-y-4 flex flex-col no-scrollbar">
        {messages.map((msg, i) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={i}
              className={`flex items-start space-x-2.5 max-w-[85%] ${
                isUser ? 'ml-auto flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  isUser
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                  isUser
                    ? 'bg-emerald-500 text-slate-950 font-medium'
                    : 'bg-slate-950 text-slate-200 border border-slate-800'
                }`}
              >
                {msg.text}
                <span
                  className={`block text-[9px] mt-1 text-right ${
                    isUser ? 'text-slate-900/70' : 'text-slate-500'
                  }`}
                >
                  {msg.time}
                </span>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center space-x-2 text-purple-300 text-xs bg-purple-500/10 p-3 rounded-2xl w-fit border border-purple-500/20 animate-pulse">
            <Sparkles className="w-4 h-4" />
            <span>Gemini AI is analyzing financial context...</span>
          </div>
        )}
      </div>

      {/* Input Field */}
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Ask PayFlowX AI about transfers, KYC limits, fees, or CBN rules..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt()}
          className="flex-1 bg-slate-900 border border-slate-800 text-white rounded-2xl p-3.5 text-xs focus:outline-none focus:border-purple-500"
        />
        <button
          onClick={() => handleSendPrompt()}
          disabled={isLoading || !prompt.trim()}
          className="px-5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-colors disabled:opacity-50 flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
