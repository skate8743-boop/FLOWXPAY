import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { ARCHITECTURE_DIAGRAMS } from '../data/mockData';
import { GitFork, Code2, Play, CheckCircle2 } from 'lucide-react';

export const MermaidViewer: React.FC = () => {
  const [selectedDiagramId, setSelectedDiagramId] = useState(ARCHITECTURE_DIAGRAMS[0].id);
  const containerRef = useRef<HTMLDivElement>(null);
  const [renderError, setRenderError] = useState('');

  const activeDiagram =
    ARCHITECTURE_DIAGRAMS.find((d) => d.id === selectedDiagramId) || ARCHITECTURE_DIAGRAMS[0];

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
      themeVariables: {
        darkMode: true,
        background: '#090d16',
        primaryColor: '#10b981',
        primaryTextColor: '#ffffff',
        lineColor: '#34d399',
      },
    });

    const renderDiagram = async () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
        setRenderError('');
        try {
          const uniqueId = `mermaid_${Date.now()}`;
          const { svg } = await mermaid.render(uniqueId, activeDiagram.mermaidCode);
          if (containerRef.current) {
            containerRef.current.innerHTML = svg;
          }
        } catch (err: any) {
          console.error('Mermaid render error:', err);
          setRenderError('Failed to parse Mermaid code. Showing code fallback.');
        }
      }
    };

    renderDiagram();
  }, [selectedDiagramId, activeDiagram]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6 text-slate-100">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <GitFork className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              System Architecture & Mermaid Sequence Diagrams
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Visual blueprints for Microservices, NIBSS Clearing, Double-Entry Accounting, and KYC State Machine
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
          Mermaid.js v10 Live Engine
        </span>
      </div>

      {/* Selector Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {ARCHITECTURE_DIAGRAMS.map((diag) => {
          const isActive = selectedDiagramId === diag.id;
          return (
            <button
              key={diag.id}
              onClick={() => setSelectedDiagramId(diag.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                isActive
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-white shadow-lg'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                {diag.category}
              </span>
              <h4 className="font-bold text-xs mt-0.5 truncate">{diag.title}</h4>
            </button>
          );
        })}
      </div>

      {/* Main Visualizer Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rendered SVG Stage */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center min-h-[480px] overflow-x-auto">
          <div className="w-full flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-white text-base">{activeDiagram.title}</h3>
              <p className="text-xs text-slate-400">{activeDiagram.description}</p>
            </div>
          </div>

          {renderError && (
            <div className="text-xs text-rose-400 bg-rose-500/10 p-3 rounded-xl mb-4 w-full">
              {renderError}
            </div>
          )}

          <div
            ref={containerRef}
            className="w-full overflow-x-auto flex justify-center items-center py-4"
          />
        </div>

        {/* Raw Mermaid Syntax Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between space-y-3 font-mono text-xs">
          <div>
            <div className="flex items-center space-x-2 text-slate-300 font-bold border-b border-slate-800 pb-2 mb-3">
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>Mermaid Source Definition</span>
            </div>

            <pre className="bg-slate-950 p-3 rounded-xl text-[11px] text-emerald-300 overflow-x-auto max-h-[380px] border border-slate-800">
              <code>{activeDiagram.mermaidCode}</code>
            </pre>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <span className="text-emerald-400 font-bold block">✓ ISO/NIBSS Standard Compliance</span>
            <p>Conforms to Central Bank of Nigeria NIP v3 API specification.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
