import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ShoppingBag,
  Music,
  Users,
  Building,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { upcomingEvents } from '../../data/cityData';

export default function EventsPage({ onOpenChat }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">
              Community Programs & Tourism
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-stallis-navy mt-1">
              Events, Farmers Market & Activities
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Explore open-air markets, cultural festivals, Common Council hearings, and family programs across West Allis.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("What are the West Allis Farmers Market hours and location?")}
            className="px-4 py-2.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-xl text-xs font-bold shadow-wxo flex items-center space-x-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Ask WXO Community Calendar</span>
          </button>
        </div>
      </div>

      {/* Farmers Market Spotlight Banner */}
      <div id="farmers-market" className="bg-gradient-to-r from-stallis-navy via-stallis-blue to-municipal-900 text-white rounded-2xl p-6 sm:p-8 border-2 border-stallis-gold shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-stallis-gold text-stallis-navy px-2.5 py-0.5 rounded font-black text-xs uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Wisconsin's Oldest Open-Air Market</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-serif">
            West Allis Farmers Market (6501 W. National Ave)
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Founded in 1919, the market features over 50 regional growers offering farm-fresh produce, Wisconsin meats, artisan cheeses, bakery goods, and fresh-cut flowers.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-stallis-gold">
            <span>🕒 Tuesdays & Thursdays: 12:00 PM - 6:00 PM</span>
            <span>•</span>
            <span>🕒 Saturdays: 1:00 PM - 6:00 PM</span>
          </div>
        </div>

        <button
          onClick={() => onOpenChat("Tell me more about the West Allis Farmers Market schedule and vendors")}
          className="px-5 py-3 bg-stallis-gold hover:bg-amber-400 text-stallis-navy font-bold rounded-xl text-xs transition-colors shadow-md flex items-center space-x-2 flex-shrink-0"
        >
          <span>Farmers Market Guide</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Events Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold font-serif text-slate-900">
          Upcoming Community Calendar
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">
                    {evt.category}
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">{evt.date}</span>
                </div>

                <h4 className="text-base font-bold text-slate-900 font-serif leading-snug">
                  {evt.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {evt.description}
                </p>

                <div className="bg-slate-50 p-2.5 rounded-lg text-xs text-slate-700 space-y-1">
                  <p className="flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{evt.time}</span>
                  </p>
                  <p className="flex items-center space-x-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-stallis-navy flex-shrink-0" />
                    <span className="truncate">{evt.location}</span>
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  onClick={() => onOpenChat(`Tell me how to attend or participate in ${evt.title}`)}
                  className="text-wxo-blue hover:text-blue-800 font-bold flex items-center space-x-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
