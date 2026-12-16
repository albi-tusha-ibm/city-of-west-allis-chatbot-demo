import React from 'react';
import {
  X,
  BarChart3,
  TrendingUp,
  Clock,
  PhoneCall,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  Zap
} from 'lucide-react';
import { roiMetrics, adminScenarios } from '../../data/adminPresentationScenarios';

export default function WxoComparisonModal({ isOpen, onClose, onLaunchScenario }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up text-slate-100">
        
        {/* Header */}
        <div className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white font-sans">
                  Executive Briefing: Traditional Navigation vs. WXO AI Navigation
                </h3>
                <span className="bg-stallis-gold text-stallis-navy text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                  CITY ADMIN BRIEF
                </span>
              </div>
              <p className="text-xs text-slate-400">
                How IBM watsonx Orchestrate eliminates constituent friction & deflects repetitive phone calls
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 p-6 overflow-y-auto space-y-8 bg-slate-950/90 text-xs">
          
          {/* Top 4 ROI Impact Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {roiMetrics.map((m, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <span className="text-lg sm:text-2xl font-black text-stallis-gold font-serif block">
                  {m.metric}
                </span>
                <span className="text-xs font-bold text-white block">
                  {m.label}
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>

          {/* Side-by-Side Comparison Matrix */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
              Constituent Experience Comparison (Before vs. After)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Existing Traditional Website */}
              <div className="bg-rose-950/20 border border-rose-900/60 rounded-xl p-5 space-y-3">
                <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Existing Website Navigation (Status Quo)</span>
                </div>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start space-x-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>Multi-Click Navigation:</strong> Requires 5 to 9 clicks across complex sub-menus, PDF documents, and external links.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>Static PDF Downloads:</strong> Ordinances, fee schedules, and route maps require downloading 20+ page PDF documents.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>High Administrative Call Burden:</strong> Confused residents default to calling City Hall staff for routine inquiries.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span><strong>No After-Hours Problem Triage:</strong> Inquiries submitted after 5:00 PM sit unaddressed until next business day.</span>
                  </li>
                </ul>
              </div>

              {/* IBM watsonx Orchestrate Solution */}
              <div className="bg-emerald-950/20 border border-emerald-900/60 rounded-xl p-5 space-y-3">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>With IBM watsonx Orchestrate (WXO) Navigator</span>
                </div>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Instant Zero-Click Answers:</strong> Natural language understanding delivers exact fee, timeline, and rules in &lt;3 seconds.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Deep Page Routing:</strong> Bot automatically navigates to specific forms and highlights target sections.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Conversational Intake:</strong> Dispatches 311 work orders and overnight parking passes with real-time confirmation IDs.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>24/7 Multilingual Support:</strong> Provides accurate, reliable answers at night and on weekends.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* Interactive Presentation Scenarios Trigger */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
              Launch Presentation Demo Scenarios
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {adminScenarios.map((sc) => (
                <div
                  key={sc.id}
                  className="bg-slate-900 border border-slate-800 hover:border-wxo-blue/60 p-4 rounded-xl space-y-2 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 text-xs">{sc.title}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{sc.persona}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">"{sc.userQuery}"</p>
                  <button
                    onClick={() => {
                      onClose();
                      onLaunchScenario(sc);
                    }}
                    className="w-full mt-2 py-1.5 bg-wxo-blue hover:bg-blue-600 text-white font-bold rounded-lg text-xs flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <span>Run Scenario in Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-950 border-t border-slate-800 px-6 py-3 flex items-center justify-between text-xs text-slate-400">
          <span>Prepared for City of West Allis Administrator Briefing</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg text-xs"
          >
            Close Briefing
          </button>
        </div>

      </div>
    </div>
  );
}
