import React, { useState } from 'react';
import {
  Search,
  Globe,
  Phone,
  Building,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  FileText,
  CreditCard,
  Truck,
  Car,
  Home,
  Shield,
  Vote,
  Calendar,
  Layers,
  MapPin,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { cityInfo, departments } from '../../data/cityData';

export default function Header({ activePage, setActivePage, onOpenChat }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavClick = (pageId, anchor = null) => {
    setActivePage(pageId);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onOpenChat(searchQuery);
    setSearchQuery('');
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-[48px] sm:top-[44px] z-30 shadow-sm">
      {/* Top Utility Sub-Header */}
      <div className="bg-slate-100 border-b border-slate-200 text-xs text-slate-600 px-4 py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-stallis-navy" />
              <span>City Hall: {cityInfo.address}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-stallis-navy" />
              <span>Main Phone: {cityInfo.phone}</span>
            </span>
            <span className="text-emerald-700 font-semibold flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>City Hall Open (8 AM - 5 PM)</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onOpenChat("How can I translate this page or get language assistance?")}
              className="hover:text-stallis-navy flex items-center space-x-1"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Translate / Español</span>
            </button>
            <button
              onClick={() => handleNavClick('departments')}
              className="hover:text-stallis-navy font-medium"
            >
              City Directory
            </button>
            <button
              onClick={() => handleNavClick('government')}
              className="hover:text-stallis-navy font-medium"
            >
              Common Council
            </button>
          </div>
        </div>
      </div>

      {/* Main Branding & Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          
          {/* Official City Logo & Seal */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            {/* Municipal Seal Icon */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-stallis-navy text-stallis-gold border-2 border-stallis-gold flex items-center justify-center shadow-md relative overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform">
              <div className="text-center font-serif font-black leading-tight">
                <span className="text-lg sm:text-xl font-bold tracking-tighter text-white">WA</span>
                <span className="block text-[8px] uppercase tracking-widest text-stallis-gold">1906</span>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-black text-stallis-navy tracking-tight font-serif leading-none">
                  City of West Allis
                </h1>
                <span className="text-xs font-bold text-stallis-gold hidden sm:inline uppercase tracking-widest bg-stallis-navy px-1.5 py-0.5 rounded">
                  WISCONSIN
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium tracking-wide mt-0.5">
                Official Municipal Portal & Digital City Hall
              </p>
            </div>
          </div>

          {/* Search Bar + Watsonx Chat Launch Button */}
          <div className="hidden lg:flex items-center space-x-3 flex-1 max-w-lg mx-4">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search municipal services, permits, garbage day..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-24 py-2 bg-slate-50 hover:bg-white focus:bg-white border border-slate-300 focus:border-stallis-blue rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-stallis-blue/20 transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <button
                type="submit"
                className="absolute right-1.5 top-1 px-3 py-1.5 bg-stallis-navy hover:bg-stallis-blue text-white rounded-md text-xs font-semibold transition-colors flex items-center space-x-1"
              >
                <span>Search</span>
              </button>
            </form>
          </div>

          {/* Right Action: Watsonx AI Navigator Button & Mobile Menu Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onOpenChat("What can I help you find on the City of West Allis website today?")}
              className="px-3.5 py-2 sm:px-4 sm:py-2.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-lg text-xs sm:text-sm font-bold shadow-wxo flex items-center space-x-2 transition-all transform hover:-translate-y-0.5 border border-wxo-cyan/40"
              title="Launch IBM watsonx Orchestrate AI Navigator"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="hidden xs:inline">Ask City AI Navigator</span>
              <span className="xs:hidden">WXO AI</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-stallis-navy rounded-lg lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Main Desktop Navigation Menu */}
        <nav className="hidden lg:flex items-center space-x-1 mt-3 pt-2 border-t border-slate-100">
          
          <button
            onClick={() => handleNavClick('home')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${
              activePage === 'home' ? 'text-stallis-navy bg-slate-100' : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
            }`}
          >
            Home
          </button>

          {/* Residents Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('residents')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-1.5 rounded-md text-sm font-bold flex items-center space-x-1 transition-colors ${
                ['payments', 'permits', 'waste', 'parking', 'fixit'].includes(activePage)
                  ? 'text-stallis-navy bg-slate-100'
                  : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
              }`}
            >
              <span>Residents</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {activeDropdown === 'residents' && (
              <div className="absolute left-0 mt-1 w-80 bg-white border border-slate-200 rounded-xl shadow-xl p-3 grid gap-1.5 z-50 animate-slide-up">
                <button
                  onClick={() => handleNavClick('payments')}
                  className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 text-left transition-colors"
                >
                  <CreditCard className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-bold text-slate-900 block">Online Payments</span>
                    <span className="text-xs text-slate-500">Pay water bills, property taxes & citations</span>
                  </div>
                </button>

                <button
                  onClick={() => handleNavClick('permits')}
                  className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 text-left transition-colors"
                >
                  <FileText className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-bold text-slate-900 block">Permits & Licenses</span>
                    <span className="text-xs text-slate-500">Building, fence, electrical, pet licenses</span>
                  </div>
                </button>

                <button
                  onClick={() => handleNavClick('waste')}
                  className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 text-left transition-colors"
                >
                  <Truck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-bold text-slate-900 block">Garbage & Recycling</span>
                    <span className="text-xs text-slate-500">Pickup schedules, drop-off site (dump) hours</span>
                  </div>
                </button>

                <button
                  onClick={() => handleNavClick('parking')}
                  className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 text-left transition-colors"
                >
                  <Car className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-bold text-slate-900 block">Parking Rules & Permits</span>
                    <span className="text-xs text-slate-500">Overnight street permits, snow emergencies</span>
                  </div>
                </button>

                <button
                  onClick={() => handleNavClick('fixit')}
                  className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 text-left transition-colors"
                >
                  <Shield className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-bold text-slate-900 block">Fix-It Stallis (311)</span>
                    <span className="text-xs text-slate-500">Report potholes, streetlights & code issues</span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Businesses Navigation */}
          <button
            onClick={() => handleNavClick('permits', 'business')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${
              activePage === 'businesses' ? 'text-stallis-navy bg-slate-100' : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
            }`}
          >
            Businesses
          </button>

          {/* Visitors & Events */}
          <button
            onClick={() => handleNavClick('events')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${
              activePage === 'events' ? 'text-stallis-navy bg-slate-100' : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
            }`}
          >
            Visitors & Events
          </button>

          {/* Government / Council / Mayor */}
          <button
            onClick={() => handleNavClick('government')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${
              activePage === 'government' ? 'text-stallis-navy bg-slate-100' : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
            }`}
          >
            Government & Council
          </button>

          {/* Departments Directory */}
          <button
            onClick={() => handleNavClick('departments')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${
              activePage === 'departments' ? 'text-stallis-navy bg-slate-100' : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
            }`}
          >
            Departments ({departments.length})
          </button>

          {/* Public Records & Elections */}
          <button
            onClick={() => handleNavClick('records')}
            className={`px-3 py-1.5 rounded-md text-sm font-bold transition-colors ${
              activePage === 'records' ? 'text-stallis-navy bg-slate-100' : 'text-slate-700 hover:text-stallis-navy hover:bg-slate-50'
            }`}
          >
            Records & Elections
          </button>

        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-xl animate-fade-in max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              placeholder="Search or ask city question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-16 py-2 bg-slate-100 border border-slate-300 rounded-lg text-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <button
              type="submit"
              className="absolute right-1 top-1 px-3 py-1 bg-stallis-navy text-white text-xs font-semibold rounded"
            >
              Go
            </button>
          </form>

          <div className="grid grid-cols-1 gap-1 text-sm font-semibold text-slate-800">
            <button onClick={() => handleNavClick('home')} className="p-2 text-left rounded hover:bg-slate-100">Home</button>
            <button onClick={() => handleNavClick('payments')} className="p-2 text-left rounded hover:bg-slate-100 text-emerald-800">💧 Online Payments (Water & Taxes)</button>
            <button onClick={() => handleNavClick('permits')} className="p-2 text-left rounded hover:bg-slate-100 text-amber-800">🔨 Permits & Licenses</button>
            <button onClick={() => handleNavClick('waste')} className="p-2 text-left rounded hover:bg-slate-100 text-blue-800">♻️ Garbage, Recycling & Drop-Off Site</button>
            <button onClick={() => handleNavClick('parking')} className="p-2 text-left rounded hover:bg-slate-100 text-indigo-800">🚗 Overnight Parking & Citations</button>
            <button onClick={() => handleNavClick('fixit')} className="p-2 text-left rounded hover:bg-slate-100 text-rose-800">🛡️ Report a Problem (Fix-It Stallis 311)</button>
            <button onClick={() => handleNavClick('government')} className="p-2 text-left rounded hover:bg-slate-100">🏛️ Mayor & Common Council</button>
            <button onClick={() => handleNavClick('departments')} className="p-2 text-left rounded hover:bg-slate-100">📂 All 14 Departments</button>
            <button onClick={() => handleNavClick('records')} className="p-2 text-left rounded hover:bg-slate-100">🗳️ Voting, Elections & FOIA</button>
            <button onClick={() => handleNavClick('events')} className="p-2 text-left rounded hover:bg-slate-100">📅 Farmers Market & Events</button>
          </div>
        </div>
      )}
    </header>
  );
}
