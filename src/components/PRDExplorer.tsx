import React, { useState } from 'react';
import { PRD_SECTIONS } from '../data/mockData';
import { FileText, Search, CheckCircle2, ChevronRight, Layers, DollarSign, Users, Shield } from 'lucide-react';

export const PRDExplorer: React.FC = () => {
  const [activeSectionId, setActiveSectionId] = useState(PRD_SECTIONS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const activeSection = PRD_SECTIONS.find((s) => s.id === activeSectionId) || PRD_SECTIONS[0];

  const filteredSections = PRD_SECTIONS.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-slate-100">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <FileText className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              Product Requirements Document (PRD)
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise Banking Specification • PayFlowX High-Frequency Payment Engine
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search PRD specifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-xs text-white rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <div className="space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 block mb-2">
            Table of Contents
          </span>
          {filteredSections.map((section) => {
            const isActive = activeSectionId === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                className={`w-full text-left p-3 rounded-2xl text-xs font-semibold flex items-center justify-between transition-all ${
                  isActive
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold'
                    : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
              >
                <span className="truncate">{section.title}</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* PRD Main Content Viewer */}
        <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">
              PayFlowX PRD Specification v2.4
            </span>
            <h2 className="text-xl font-bold text-white">{activeSection.title}</h2>
          </div>

          <div className="text-xs leading-relaxed text-slate-300 space-y-4 whitespace-pre-line border-t border-slate-800 pt-4">
            <p>{activeSection.content}</p>
          </div>

          {activeSection.subsections && activeSection.subsections.length > 0 && (
            <div className="space-y-4 pt-2">
              {activeSection.subsections.map((sub, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2"
                >
                  <h3 className="font-bold text-slate-100 text-sm flex items-center text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    {sub.title}
                  </h3>
                  <div className="text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-line">
                    {sub.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
