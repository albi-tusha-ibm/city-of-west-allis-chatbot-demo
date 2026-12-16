import React, { useState } from 'react';
import {
  Car,
  AlertCircle,
  Clock,
  CheckCircle2,
  Sparkles,
  Phone,
  HelpCircle,
  FileText,
  DollarSign,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { parkingRules } from '../../data/cityData';

export default function ParkingPage({ onOpenChat }) {
  const [licensePlate, setLicensePlate] = useState('');
  const [passDate, setPassDate] = useState(new Date().toISOString().split('T')[0]);
  const [passSuccess, setPassSuccess] = useState(false);

  const handleRequestPass = (e) => {
    e.preventDefault();
    if (!licensePlate.trim()) return;
    setPassSuccess(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
              Police Department & Treasury Division
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-stallis-navy mt-1">
              Parking Services, Overnight Permits & Citations
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Apply for overnight street parking permits, request free temporary guest passes, and learn snow emergency rules.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("What are the overnight parking and alternate side rules in West Allis?")}
            className="px-4 py-2.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-xl text-xs font-bold shadow-wxo flex items-center space-x-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Ask WXO Parking Rules</span>
          </button>
        </div>
      </div>

      {/* Free Overnight Guest Permission Form */}
      <div id="overnight-form" className="bg-gradient-to-br from-slate-900 via-municipal-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center justify-center flex-shrink-0">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
              Request Free Overnight Parking Permission (2 AM - 6 AM)
            </h2>
            <p className="text-xs text-slate-300">
              Each vehicle is permitted up to <strong>3 FREE temporary night permissions</strong> per calendar month.
            </p>
          </div>
        </div>

        {!passSuccess ? (
          <form onSubmit={handleRequestPass} className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">License Plate</label>
              <input
                type="text"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value)}
                placeholder="e.g. ABC-1234"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-100 uppercase font-mono focus:outline-none focus:border-wxo-blue"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Night of Permission</label>
              <input
                type="date"
                value={passDate}
                onChange={(e) => setPassDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-wxo-blue"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={!licensePlate.trim()}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition-colors shadow-md flex items-center justify-center space-x-1.5"
              >
                <span>Issue Free Pass</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-emerald-950/80 border-2 border-emerald-500 rounded-xl p-5 text-xs text-emerald-200 space-y-2 animate-fade-in">
            <span className="font-bold text-sm text-emerald-300 block">
              ✅ Free Temporary Overnight Permission Granted!
            </span>
            <p>
              Vehicle <strong>{licensePlate.toUpperCase()}</strong> has been logged with West Allis Police Dispatch for the night of <strong>{passDate}</strong>.
            </p>
            <p className="text-slate-300">
              ⚠️ Remember to park on the correct side of the street according to the nightly alternate-side parking rules.
            </p>
            <button
              onClick={() => { setPassSuccess(false); setLicensePlate(''); }}
              className="mt-2 text-xs text-white underline font-semibold"
            >
              Request for another vehicle
            </button>
          </div>
        )}
      </div>

      {/* Rules & Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Paid Permits */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 font-serif flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-indigo-600" />
            <span>Overnight Permit Rates</span>
          </h3>

          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span>Monthly Street Permit:</span>
              <strong className="text-slate-900 font-mono">$20.00 / month</strong>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span>Quarterly Street Permit:</span>
              <strong className="text-slate-900 font-mono">$50.00 / quarter</strong>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Annual Street Permit:</span>
              <strong className="text-slate-900 font-mono">$180.00 / year</strong>
            </div>
          </div>

          <button
            onClick={() => onOpenChat("How do I purchase a quarterly overnight parking permit online?")}
            className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1"
          >
            <span>Buy Overnight Permit Online</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Alternate Side Parking */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 font-serif flex items-center space-x-2">
            <Clock className="w-5 h-5 text-stallis-navy" />
            <span>Alternate Side Parking</span>
          </h3>

          <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <p>
              <strong>Even Dates:</strong> On even-numbered calendar days (before midnight), park on the <strong>EVEN-addressed side</strong> of the street.
            </p>
            <p>
              <strong>Odd Dates:</strong> On odd-numbered calendar days, park on the <strong>ODD-addressed side</strong>.
            </p>
            <p className="text-amber-800 font-semibold">
              Failure to alternate sides results in a $25.00 citation.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("What side of the street do I park on tonight in West Allis?")}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg text-xs transition-colors"
          >
            Check Tonight's Side with AI
          </button>
        </div>

        {/* Winter Snow Emergency */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-rose-900 font-serif flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            <span>Snow Emergency Rules</span>
          </h3>

          <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <p>
              Declared when snow accumulation reaches <strong>3+ inches</strong>.
            </p>
            <p>
              <strong>NO parking</strong> permitted on designated Emergency Snow Routes.
            </p>
            <p className="text-rose-700 font-semibold">
              Plow-obstructing vehicles face a $50 fine plus $125 towing fee.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("Is there a snow emergency in effect right now in West Allis?")}
            className="w-full py-2 bg-rose-50 hover:bg-rose-100 text-rose-900 font-bold rounded-lg text-xs transition-colors"
          >
            Check Snow Emergency Status
          </button>
        </div>

      </div>

    </div>
  );
}
