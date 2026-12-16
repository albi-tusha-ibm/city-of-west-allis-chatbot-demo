import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  CreditCard,
  FileText,
  Truck,
  Car,
  AlertCircle,
  Building,
  Calendar,
  Shield,
  ArrowRight,
  ExternalLink,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  ChevronRight,
  Droplet,
  Home,
  HelpCircle,
  Vote,
  ShoppingBag,
  Heart
} from 'lucide-react';
import { cityInfo, upcomingEvents, departments } from '../../data/cityData';

export default function HomePage({ setActivePage, onOpenChat }) {
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (!heroSearch.trim()) return;
    onOpenChat(heroSearch);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Hero Section with Official Apptegy Style & WXO Intelligent Search */}
      <section className="relative bg-gradient-to-br from-stallis-navy via-municipal-900 to-stallis-blue text-white py-12 sm:py-16 px-4 overflow-hidden border-b-4 border-stallis-gold shadow-md">
        {/* Decorative background patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-wxo-blue/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Intelligent WXO Input */}
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-stallis-gold/50 px-3 py-1 rounded-full text-xs font-bold text-stallis-gold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
                <span>OFFICIAL CITY PORTAL • POWERED BY IBM WATSONX ORCHESTRATE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black font-serif tracking-tight leading-tight text-white drop-shadow-sm">
                Welcome to West Allis, <span className="text-stallis-gold">Wisconsin</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl font-light leading-relaxed">
                Connect with municipal services, apply for permits, look up garbage & recycling schedules, pay water bills, and explore our vibrant community.
              </p>

              {/* Intelligent WXO Hero Prompt Box */}
              <div className="pt-2 max-w-2xl">
                <form
                  onSubmit={handleHeroSearch}
                  className="relative flex items-center bg-white rounded-xl shadow-2xl p-1.5 border-2 border-wxo-cyan/60"
                >
                  <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Ask anything (e.g. 'When is garbage day?' or 'Fence permit fee')..."
                    className="w-full px-3 py-2.5 text-slate-900 text-sm sm:text-base placeholder-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-lg font-bold text-xs sm:text-sm flex items-center space-x-1.5 shadow-md transition-all flex-shrink-0"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Ask WXO</span>
                  </button>
                </form>

                {/* Popular WXO Quick Questions */}
                <div className="flex flex-wrap items-center gap-1.5 mt-3 text-xs text-slate-300">
                  <span className="font-semibold text-stallis-gold mr-1">Try asking:</span>
                  {[
                    "Garbage pickup schedule",
                    "Do I need a fence permit?",
                    "Overnight parking rules",
                    "Pay water bill"
                  ].map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => onOpenChat(chip)}
                      className="bg-slate-900/70 hover:bg-slate-800 border border-slate-700/80 px-2.5 py-1 rounded-full text-slate-200 hover:text-white transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Hero Quick Badge */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 p-5 rounded-2xl shadow-xl space-y-4">
                <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
                  <div className="w-10 h-10 rounded-full bg-stallis-gold text-stallis-navy font-bold flex items-center justify-center font-serif text-lg">
                    WA
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">City Administrator Notice</h3>
                    <p className="text-xs text-slate-400">Live Municipal Demonstration</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">City Hall Hours:</span>
                    <span className="text-white font-medium">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-400">Drop-Off Center:</span>
                    <span className="text-emerald-400 font-medium">Open Tue - Sat</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-400">Overnight Parking:</span>
                    <span className="text-amber-400 font-medium">Permit Required</span>
                  </div>
                </div>

                <button
                  onClick={() => onOpenChat("What are all the services available on this portal?")}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-xs font-semibold text-slate-100 flex items-center justify-center space-x-2 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-wxo-cyan" />
                  <span>Start Guided Assistant</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main 8 High-Frequency Action Tiles (Matching live westalliswi.gov) */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 sm:-mt-8 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          
          <button
            onClick={() => setActivePage('payments')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Pay Water Bill
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Utility Online</span>
          </button>

          <button
            onClick={() => setActivePage('permits')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Permits & OpenGov
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Building & Fence</span>
          </button>

          <button
            onClick={() => setActivePage('waste')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Truck className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              City Dump & Trash
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Drop-Off Site</span>
          </button>

          <button
            onClick={() => setActivePage('parking')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Car className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Parking Permits
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Overnight & Fines</span>
          </button>

          <button
            onClick={() => setActivePage('payments')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Home className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Tax Bills
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Installments</span>
          </button>

          <button
            onClick={() => setActivePage('fixit')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Report a Problem
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Fix-It 311</span>
          </button>

          <button
            onClick={() => setActivePage('records')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <Vote className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Voting & Elections
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Polling Places</span>
          </button>

          <button
            onClick={() => setActivePage('events')}
            className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-4 text-center shadow-md hover:shadow-lg transition-all group flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-tight">
              Farmers Market
            </span>
            <span className="text-[10px] text-slate-500 mt-1">Tue, Thu, Sat</span>
          </button>

        </div>
      </section>

      {/* Mayor Dan Devine Welcome Banner (Authentic to westalliswi.gov) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-gradient-to-tr from-stallis-navy to-stallis-blue p-1 shadow-md overflow-hidden relative">
                <img
                  src="https://cmsv2-assets.apptegy.net/uploads/25303/file/3748987/a8aaebae-f222-4c8c-a501-ea5bc075a62f.png"
                  alt="West Allis Mayor Dan Devine"
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `
                      <div class="w-full h-full flex flex-col items-center justify-center text-white bg-stallis-navy p-4 text-center">
                        <span class="text-3xl font-serif font-black text-stallis-gold">WA</span>
                        <span class="text-xs font-bold mt-1">Mayor Dan Devine</span>
                        <span class="text-[10px] text-slate-300">City of West Allis</span>
                      </div>
                    `;
                  }}
                />
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-3 font-serif">Dan Devine</h3>
              <p className="text-xs font-semibold text-stallis-gold bg-stallis-navy px-2 py-0.5 rounded mt-0.5 uppercase tracking-wider">
                Mayor of West Allis
              </p>
            </div>

            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-stallis-blue">
                FROM MAYOR DEVINE • WELCOME!
              </span>

              <h2 className="text-2xl sm:text-3xl font-black font-serif text-stallis-navy">
                "Welcome to West Allis. Friendly, hard-working people built our community."
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed">
                Welcome to West Allis. This is the first of many welcomes you're sure to hear as you explore our city. Friendly, hard-working people built our community and continue to live and work in it, and it's these people who will warmly welcome you to the shops, schools, restaurants, and businesses that make up the city we are all proud to call home.
              </p>

              <p className="text-slate-600 text-sm leading-relaxed">
                We continue to build on our proud history by cultivating a future fueled by growth. As a municipality, we strive to provide our neighbors with efficient, cost-effective services, and as always — a warm welcome.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setActivePage('government')}
                  className="px-4 py-2 bg-stallis-navy hover:bg-stallis-blue text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5"
                >
                  <span>Mayor's Office & Common Council</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onOpenChat("How can I contact Mayor Dan Devine or my alderperson?")}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-wxo-blue" />
                  <span>Ask AI to Contact Mayor</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Community Events & Live Calendar */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-serif text-stallis-navy">
              Upcoming West Allis Events & Meetings
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Community gatherings, Common Council legislative meetings, and Farmers Market schedules.
            </p>
          </div>
          <button
            onClick={() => setActivePage('events')}
            className="text-xs sm:text-sm font-bold text-stallis-blue hover:text-stallis-navy flex items-center space-x-1 self-start sm:self-auto"
          >
            <span>View Full Community Calendar</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.slice(0, 3).map((event) => (
            <div
              key={event.id}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">
                    {event.category}
                  </span>
                  <span className="text-slate-500 flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{event.time}</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 font-serif leading-snug">
                  {event.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 flex items-center space-x-1 truncate max-w-[180px]">
                  <MapPin className="w-3.5 h-3.5 text-stallis-navy flex-shrink-0" />
                  <span className="truncate">{event.location}</span>
                </span>
                <button
                  onClick={() => onOpenChat(`Tell me more details about ${event.title}`)}
                  className="text-wxo-blue hover:text-blue-800 font-bold flex items-center space-x-1"
                >
                  <span>Ask AI</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departments Fast Navigation Directory */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-stallis-gold text-xs font-bold uppercase tracking-wider block">
                MUNICIPAL DIRECTORY
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-serif text-white mt-1">
                Explore City of West Allis Departments ({departments.length})
              </h2>
            </div>
            <button
              onClick={() => setActivePage('departments')}
              className="px-4 py-2 bg-stallis-gold hover:bg-amber-400 text-stallis-navy font-bold rounded-lg text-xs transition-colors flex items-center space-x-1.5"
            >
              <span>View All 14 Departments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {departments.slice(0, 8).map((dept) => (
              <button
                key={dept.id}
                onClick={() => setActivePage('departments', dept.id)}
                className="bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 p-3 rounded-xl text-left transition-colors group"
              >
                <span className="text-xs sm:text-sm font-bold text-white block group-hover:text-stallis-gold transition-colors">
                  {dept.shortName}
                </span>
                <span className="text-[11px] text-slate-400 block mt-1 truncate">
                  {dept.phone}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
