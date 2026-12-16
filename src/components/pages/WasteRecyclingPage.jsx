import React, { useState } from 'react';
import {
  Truck,
  Recycle,
  Trash2,
  Calendar,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Phone,
  HelpCircle,
  ExternalLink,
  Search,
  ArrowRight
} from 'lucide-react';
import { wasteScheduleData } from '../../data/cityData';

export default function WasteRecyclingPage({ onOpenChat }) {
  const [streetQuery, setStreetQuery] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  const handleStreetLookup = (e) => {
    e.preventDefault();
    if (!streetQuery.trim()) return;

    const lower = streetQuery.toLowerCase();
    if (lower.includes('greenfield') || lower.includes('76th') || lower.includes('national')) {
      setLookupResult({
        street: streetQuery,
        day: 'Wednesday',
        recycleCycle: 'Week A (Blue Cart)',
        nextDate: 'Wednesday (Set carts out by 6:00 AM)',
        notes: 'Yard waste drop-off open Tue-Sat at 6300 W. McGeoch Ave'
      });
    } else if (lower.includes('lincoln') || lower.includes('84th') || lower.includes('cleveland')) {
      setLookupResult({
        street: streetQuery,
        day: 'Thursday',
        recycleCycle: 'Week B (Blue Cart)',
        nextDate: 'Thursday (Set carts out by 6:00 AM)',
        notes: 'Bulk items (max 3) collected on your regular Thursday pickup.'
      });
    } else {
      setLookupResult({
        street: streetQuery,
        day: 'Tuesday',
        recycleCycle: 'Week B (Blue Cart)',
        nextDate: 'Tuesday (Set carts out by 6:00 AM)',
        notes: 'Garbage (Green Cart) is collected every week.'
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Department of Public Works (DPW)
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-stallis-navy mt-1">
              Garbage, Recycling & Drop-Off Site
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Curbside collection routes, Week A/B recycling schedules, bulk item pickups, and Municipal Drop-Off Center guidelines.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("When is my garbage and recycling pickup day?")}
            className="px-4 py-2.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-xl text-xs font-bold shadow-wxo flex items-center space-x-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Ask WXO Collection Route</span>
          </button>
        </div>
      </div>

      {/* Address / Street Route Lookup Tool */}
      <div id="lookup" className="bg-gradient-to-br from-slate-900 via-municipal-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-wxo-cyan border border-blue-500/40 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
              Curbside Pickup Schedule Lookup
            </h2>
            <p className="text-xs text-slate-300">
              Enter your West Allis street name or address to view your collection day & recycling cycle.
            </p>
          </div>
        </div>

        <form onSubmit={handleStreetLookup} className="flex flex-col sm:flex-row gap-2 max-w-2xl">
          <div className="relative flex-1">
            <input
              type="text"
              value={streetQuery}
              onChange={(e) => setStreetQuery(e.target.value)}
              placeholder="e.g. 7525 W. Greenfield Ave or 84th Street"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-wxo-blue"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-wxo-blue hover:bg-blue-600 text-white font-bold rounded-xl text-xs transition-colors shadow-md flex items-center justify-center space-x-2"
          >
            <span>Find My Schedule</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {lookupResult && (
          <div className="bg-slate-950/90 border-2 border-wxo-blue/70 rounded-xl p-5 space-y-3 animate-fade-in text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-sm text-wxo-cyan">
                📍 Schedule for: {lookupResult.street}
              </span>
              <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono font-bold px-2 py-0.5 rounded">
                Collection Day: {lookupResult.day}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-200">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <strong className="text-emerald-400 block mb-1">🗑️ Green Cart (Garbage):</strong>
                <span>Collected EVERY WEEK on {lookupResult.day}. Place at curb by 6:00 AM.</span>
              </div>
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <strong className="text-blue-400 block mb-1">♻️ Blue Cart (Recycling):</strong>
                <span>Collected EVERY OTHER WEEK ({lookupResult.recycleCycle}).</span>
              </div>
            </div>
            <p className="text-slate-400">{lookupResult.notes}</p>
          </div>
        )}
      </div>

      {/* Grid: Municipal Drop-Off Site vs. Curbside Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Municipal Drop-Off Site (City Dump) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-serif">
                  Municipal Drop-Off Site (City Dump)
                </h3>
                <p className="text-xs text-slate-500">6300 W. McGeoch Ave, West Allis, WI</p>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
              Residents Only
            </span>
          </div>

          <div className="space-y-2 text-xs text-slate-700">
            <p className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span><strong>Hours:</strong> {wasteScheduleData.dropOffSite.hours}</span>
            </p>
            <p className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span><strong>ID Required:</strong> Valid WI Driver's License or utility bill showing West Allis residency.</span>
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1.5">
                ✅ Free Items Accepted for Drop-Off:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                {wasteScheduleData.dropOffSite.acceptedFree.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1.5">
                💵 Special Fees Apply:
              </h4>
              <ul className="space-y-1 text-xs text-slate-600">
                {wasteScheduleData.dropOffSite.feesApply.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Curbside Bulk Items & Cart Replacement */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-serif flex items-center space-x-2">
              <Recycle className="w-5 h-5 text-blue-600" />
              <span>Curbside Bulk Item Rules</span>
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              <p>
                <strong>🛋️ 3 Large Items Free:</strong> You may place up to 3 non-appliance bulky items (sofa, mattress, dresser, table) at your curb on your regular weekly garbage day.
              </p>
              <p>
                <strong>❄️ Appliances With Freon:</strong> Fridges, freezers, and A/C units require a $20 pre-paid sticker from City Hall or online.
              </p>
              <p>
                <strong>🛞 Broken Cart Replacement:</strong> DPW repairs damaged wheels or split cart lids for FREE. Call (414) 302-8888.
              </p>
            </div>

            <button
              onClick={() => onOpenChat("How do I schedule a special bulk pickup or buy a Freon appliance sticker?")}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-stallis-navy font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-wxo-blue" />
              <span>Ask AI Bulk Disposal Guide</span>
            </button>
          </div>

          <div className="bg-stallis-navy text-white rounded-2xl p-6 shadow-sm space-y-3">
            <span className="text-xs font-bold text-stallis-gold uppercase tracking-wider block">
              DPW Dispatch Hotline
            </span>
            <p className="text-xs text-slate-300">
              For missed collections or snow emergency plowing questions, call DPW Dispatch at <strong>(414) 302-8888</strong>.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
