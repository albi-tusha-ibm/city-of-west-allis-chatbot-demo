import React, { useState } from 'react';
import { AlertCircle, X, ArrowRight, Sparkles } from 'lucide-react';

export default function AlertBanner({ onOpenChat }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-stallis-navy text-white text-xs sm:text-sm font-medium border-b border-stallis-gold/40 relative z-30">
      <div className="max-w-7xl mx-auto px-4 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center justify-center p-1 bg-stallis-gold text-stallis-navy rounded-full font-bold text-xs uppercase px-2">
            City Alert
          </span>
          <p className="text-slate-200">
            <strong className="text-white">Winter Parking & Public Works Notice:</strong> Overnight alternate-side parking in effect (2 AM - 6 AM). Municipal Drop-Off Site open Tue-Sat at 6300 W. McGeoch Ave.
          </p>
        </div>
        <div className="flex items-center space-x-3 text-xs">
          <button
            onClick={() => onOpenChat("What are the overnight parking rules in West Allis?")}
            className="flex items-center space-x-1 text-stallis-gold hover:text-white underline font-semibold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask WXO Assistant</span>
            <ArrowRight className="w-3 h-3" />
          </button>
          <button
            onClick={() => setVisible(false)}
            className="text-slate-400 hover:text-white p-1 rounded transition-colors"
            aria-label="Dismiss alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
