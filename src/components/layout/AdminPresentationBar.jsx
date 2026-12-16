import React, { useState } from 'react';
import { Presentation, Sparkles, CheckCircle2, ChevronRight, BarChart3, Code2, PlayCircle, Eye, RefreshCw, X } from 'lucide-react';
import { adminScenarios } from '../../data/adminPresentationScenarios';

export default function AdminPresentationBar({
  onSelectScenario,
  onOpenComparison,
  onOpenTechSpecs,
  activeScenarioId
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-wxo-carbon to-municipal-950 text-white border-b-2 border-wxo-blue shadow-lg sticky top-0 z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 py-2 sm:py-2.5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          
          {/* Header & Title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-wxo-blue/20 text-wxo-cyan border border-wxo-blue/40 shadow-inner">
              <Presentation className="w-4 h-4 animate-pulse-subtle" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-stallis-gold text-stallis-navy text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wide">
                  ADMIN BRIEFING DEMO
                </span>
                <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
                  City of West Allis • Executive Demonstration Suite
                </span>
              </div>
              <p className="text-[11px] text-slate-300 hidden sm:block">
                Presented to City Administrator: Resolving Website Navigation Friction with IBM watsonx Orchestrate (WXO)
              </p>
            </div>
          </div>

          {/* Quick Scenario Selector Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
            <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider mr-1 hidden xl:inline">
              Live Scenarios:
            </span>
            {adminScenarios.map((sc, index) => {
              const isActive = activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => onSelectScenario(sc)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-all flex items-center space-x-1.5 border ${
                    isActive
                      ? 'bg-wxo-blue text-white border-wxo-cyan shadow-wxo'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700 hover:border-slate-500'
                  }`}
                  title={sc.persona}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${isActive ? 'bg-white text-wxo-blue' : 'bg-slate-700 text-slate-300'}`}>
                    {index + 1}
                  </span>
                  <span className="truncate max-w-[130px] sm:max-w-none">
                    {sc.id === 'scenario-permit' ? 'Permit Hunt (7-Clicks)' :
                     sc.id === 'scenario-trash' ? 'Garbage & Drop-Off' :
                     sc.id === 'scenario-parking' ? 'Overnight Parking' : '311 Pothole Report'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action Modals: Comparison Matrix & Architecture */}
          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <button
              onClick={onOpenComparison}
              className="px-2.5 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 rounded text-xs font-medium transition-colors flex items-center space-x-1.5"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Before vs. After UX</span>
            </button>
            <button
              onClick={onOpenTechSpecs}
              className="px-2.5 py-1.5 bg-wxo-blue/20 hover:bg-wxo-blue/30 text-wxo-cyan border border-wxo-blue/40 rounded text-xs font-medium transition-colors flex items-center space-x-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>WXO Agent Specs</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
