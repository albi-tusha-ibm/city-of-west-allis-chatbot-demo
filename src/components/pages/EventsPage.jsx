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
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              Community Programs & Tourism
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              Events, Farmers Market & Activities
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Explore open-air markets, cultural festivals, Common Council hearings, and family programs across West Allis.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("What are the West Allis Farmers Market hours and location?")}
            className="px-4 py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 self-start md:self-auto shadow-sm"
          >
            <span>Ask City Assistant</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        {/* Farmers Market Spotlight Banner */}
        <div id="farmers-market" className="bg-[#113b4c] text-white p-6 sm:p-8 border-t-4 border-[#e86a33] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 bg-[#e86a33] text-white px-2.5 py-0.5 rounded font-bold text-xs uppercase tracking-wider">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Wisconsin's Oldest Open-Air Market</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-serif">
              West Allis Farmers Market (6501 W. National Ave)
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Founded in 1919, the market features over 50 regional growers offering farm-fresh produce, Wisconsin meats, artisan cheeses, bakery goods, and fresh-cut flowers.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#11ebd5]">
              <span>🕒 Tuesdays & Thursdays: 12:00 PM - 6:00 PM</span>
              <span>•</span>
              <span>🕒 Saturdays: 1:00 PM - 6:00 PM</span>
            </div>
          </div>

          <button
            onClick={() => onOpenChat("Tell me more about the West Allis Farmers Market schedule and vendors")}
            className="px-5 py-3 bg-[#e86a33] hover:bg-[#c8531f] text-white font-bold rounded text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center space-x-2 flex-shrink-0"
          >
            <span>Farmers Market Guide</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Events Grid */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold font-serif text-[#113b4c] border-b border-gray-200 pb-3">
            Upcoming Community Calendar
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white border border-gray-200 p-5 flex flex-col justify-between space-y-4 hover:border-[#113b4c] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="bg-gray-100 text-slate-800 px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">
                      {evt.category}
                    </span>
                    <span className="text-slate-500 font-mono text-[11px]">{evt.date}</span>
                  </div>

                  <h4 className="text-base font-bold text-[#113b4c] font-serif leading-snug">
                    {evt.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="bg-[#f7f9fa] p-2.5 rounded text-xs text-slate-700 space-y-1">
                    <p className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{evt.time}</span>
                    </p>
                    <p className="flex items-center space-x-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#113b4c] flex-shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => onOpenChat(`Tell me how to attend or participate in ${evt.title}`)}
                    className="text-[#113b4c] hover:underline font-bold"
                  >
                    <span>Event Details & Registration</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
