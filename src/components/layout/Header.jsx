import React, { useState } from 'react';
import {
  Search,
  Globe,
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  ExternalLink
} from 'lucide-react';

export default function Header({ activePage, setActivePage, onOpenChat }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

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
    setSearchOpen(false);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 font-sans">
      {/* Top White Apptegy Header */}
      <div className="max-w-7xl mx-auto px-4 py-2 sm:py-3 flex items-center justify-between">
        
        {/* Actual City of West Allis Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="cursor-pointer flex items-center"
        >
          <img
            src="https://cmsv2-assets.apptegy.net/uploads/25303/logo/28116/City_of_West_Allis_Logo.png"
            alt="City of West Allis"
            className="h-12 sm:h-16 w-auto object-contain"
            onError={(e) => {
              // Fallback clean text logo if external image is blocked
              e.target.style.display = 'none';
              e.target.parentNode.innerHTML = `
                <div class="flex items-center space-x-2">
                  <div class="w-10 h-10 rounded-full bg-[#113b4c] text-white flex items-center justify-center font-bold text-lg">WA</div>
                  <span class="text-xl font-bold text-[#113b4c] font-serif">City of West Allis</span>
                </div>
              `;
            }}
          />
        </div>

        {/* Right Header Navigation: Explore, Departments, Translate, Search */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-semibold text-westallis-teal">
          
          <button
            onClick={() => handleNavClick('home')}
            className="hover:text-westallis-orange transition-colors"
          >
            Explore
          </button>

          <button
            onClick={() => handleNavClick('departments')}
            className="hover:text-westallis-orange transition-colors"
          >
            Departments
          </button>

          <button
            onClick={() => onOpenChat("How can I translate this website or access language assistance?")}
            className="flex items-center space-x-1 hover:text-westallis-orange transition-colors"
          >
            <Globe className="w-4 h-4 text-westallis-teal" />
            <span>Translate</span>
          </button>

          {/* Search Trigger */}
          <div className="relative">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search site or ask a question..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-3 pr-8 py-1.5 border border-westallis-teal rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-westallis-teal"
                />
                <button
                  type="submit"
                  className="absolute right-2 text-westallis-teal hover:text-westallis-orange"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center space-x-1 hover:text-westallis-orange transition-colors text-slate-700"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Search</span>
              </button>
            )}
          </div>

        </div>

        {/* Mobile menu hamburger button */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={() => onOpenChat("What can I help you find on the City of West Allis website?")}
            className="p-2 text-westallis-teal"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-westallis-teal"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Main Dark Teal Navigation Bar */}
      <nav className="bg-westallis-teal text-white">
        <div className="max-w-7xl mx-auto px-4 hidden md:flex items-center space-x-1">
          
          {/* Residents Submenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('residents')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('home')}
              className={`px-4 py-3 text-sm font-semibold tracking-wide flex items-center space-x-1 hover:bg-westallis-lightteal transition-colors ${
                ['payments', 'permits', 'waste', 'parking', 'fixit'].includes(activePage) ? 'bg-westallis-lightteal' : ''
              }`}
            >
              <span>Residents</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {activeDropdown === 'residents' && (
              <div className="absolute left-0 top-full w-96 bg-white text-slate-800 shadow-xl border border-gray-200 p-4 grid grid-cols-1 gap-2 z-50 animate-fadeIn text-xs">
                <div className="border-b border-gray-100 pb-2 mb-1">
                  <span className="font-bold text-westallis-teal uppercase tracking-wider block mb-1">
                    Online Payments & Services
                  </span>
                  <div className="grid grid-cols-1 gap-1 text-slate-700">
                    <button onClick={() => handleNavClick('permits')} className="text-left hover:text-westallis-orange py-0.5">Apply for Permits / Licenses</button>
                    <button onClick={() => handleNavClick('payments', 'water')} className="text-left hover:text-westallis-orange py-0.5">Pay Water Utility Bill</button>
                    <button onClick={() => handleNavClick('payments', 'parking')} className="text-left hover:text-westallis-orange py-0.5">Pay Parking Ticket or Citation</button>
                    <button onClick={() => handleNavClick('payments', 'tax')} className="text-left hover:text-westallis-orange py-0.5">Property Information & Tax Bills</button>
                    <button onClick={() => handleNavClick('fixit')} className="text-left hover:text-westallis-orange py-0.5">Report a Problem / Fix-It Stallis</button>
                    <button onClick={() => handleNavClick('government')} className="text-left hover:text-westallis-orange py-0.5">Common Council - Contact Your Alderperson</button>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-westallis-teal uppercase tracking-wider block mb-1">
                    Resident Services & Schedules
                  </span>
                  <div className="grid grid-cols-1 gap-1 text-slate-700">
                    <button onClick={() => handleNavClick('waste')} className="text-left hover:text-westallis-orange py-0.5">City Dump and Drop Off Site</button>
                    <button onClick={() => handleNavClick('waste')} className="text-left hover:text-westallis-orange py-0.5">Garbage and Recycling Schedules</button>
                    <button onClick={() => handleNavClick('parking')} className="text-left hover:text-westallis-orange py-0.5">Parking Rules and Parking Permits</button>
                    <button onClick={() => handleNavClick('permits')} className="text-left hover:text-westallis-orange py-0.5">Do I Need a Permit?</button>
                    <button onClick={() => handleNavClick('records')} className="text-left hover:text-westallis-orange py-0.5">Voting and Elections</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Visitors */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('visitors')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('events')}
              className={`px-4 py-3 text-sm font-semibold tracking-wide flex items-center space-x-1 hover:bg-westallis-lightteal transition-colors ${
                activePage === 'events' ? 'bg-westallis-lightteal' : ''
              }`}
            >
              <span>Visitors</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {activeDropdown === 'visitors' && (
              <div className="absolute left-0 top-full w-64 bg-white text-slate-800 shadow-xl border border-gray-200 p-3 grid grid-cols-1 gap-1.5 z-50 text-xs">
                <button onClick={() => handleNavClick('events')} className="text-left hover:text-westallis-orange py-1">Community Events</button>
                <button onClick={() => handleNavClick('events', 'farmers-market')} className="text-left hover:text-westallis-orange py-1">Farmers Market (6501 W National Ave)</button>
                <button onClick={() => handleNavClick('events')} className="text-left hover:text-westallis-orange py-1">Bike West Allis</button>
                <button onClick={() => handleNavClick('events')} className="text-left hover:text-westallis-orange py-1">Downtown West Allis & Visit Stallis</button>
              </div>
            )}
          </div>

          {/* Businesses */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('businesses')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('permits')}
              className={`px-4 py-3 text-sm font-semibold tracking-wide flex items-center space-x-1 hover:bg-westallis-lightteal transition-colors ${
                activePage === 'businesses' ? 'bg-westallis-lightteal' : ''
              }`}
            >
              <span>Businesses</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {activeDropdown === 'businesses' && (
              <div className="absolute left-0 top-full w-64 bg-white text-slate-800 shadow-xl border border-gray-200 p-3 grid grid-cols-1 gap-1.5 z-50 text-xs">
                <button onClick={() => handleNavClick('permits')} className="text-left hover:text-westallis-orange py-1">Opening a New Business</button>
                <button onClick={() => handleNavClick('permits')} className="text-left hover:text-westallis-orange py-1">Opening a Food Business</button>
                <button onClick={() => handleNavClick('permits')} className="text-left hover:text-westallis-orange py-1">Site Selection & Development</button>
                <button onClick={() => handleNavClick('permits')} className="text-left hover:text-westallis-orange py-1">Permits and Licenses - Apply Online</button>
              </div>
            )}
          </div>

          {/* About Us */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('about')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              onClick={() => handleNavClick('government')}
              className={`px-4 py-3 text-sm font-semibold tracking-wide flex items-center space-x-1 hover:bg-westallis-lightteal transition-colors ${
                ['government', 'departments', 'records'].includes(activePage) ? 'bg-westallis-lightteal' : ''
              }`}
            >
              <span>About Us</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {activeDropdown === 'about' && (
              <div className="absolute left-0 top-full w-72 bg-white text-slate-800 shadow-xl border border-gray-200 p-3 grid grid-cols-1 gap-1.5 z-50 text-xs">
                <button onClick={() => handleNavClick('government')} className="text-left hover:text-westallis-orange py-1">Common Council & Alderpersons</button>
                <button onClick={() => handleNavClick('government')} className="text-left hover:text-westallis-orange py-1">Mayor Dan Devine's Office</button>
                <button onClick={() => handleNavClick('departments')} className="text-left hover:text-westallis-orange py-1">City Departments Directory</button>
                <button onClick={() => handleNavClick('records')} className="text-left hover:text-westallis-orange py-1">Municipal Code & Public Records</button>
                <button onClick={() => handleNavClick('fixit')} className="text-left hover:text-westallis-orange py-1">Report a Concern or Ask a Question</button>
              </div>
            )}
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-westallis-darkteal px-4 py-3 space-y-2 text-sm border-t border-westallis-lightteal">
            <button onClick={() => handleNavClick('home')} className="block w-full text-left py-1.5 font-bold">Home / Explore</button>
            <button onClick={() => handleNavClick('payments')} className="block w-full text-left py-1.5">Online Payments (Water, Tax, Tickets)</button>
            <button onClick={() => handleNavClick('permits')} className="block w-full text-left py-1.5">Apply for Permits / Licenses</button>
            <button onClick={() => handleNavClick('waste')} className="block w-full text-left py-1.5">City Dump & Garbage Schedule</button>
            <button onClick={() => handleNavClick('parking')} className="block w-full text-left py-1.5">Parking Rules & Permits</button>
            <button onClick={() => handleNavClick('fixit')} className="block w-full text-left py-1.5">Report a Problem (311)</button>
            <button onClick={() => handleNavClick('government')} className="block w-full text-left py-1.5">Mayor & Common Council</button>
            <button onClick={() => handleNavClick('departments')} className="block w-full text-left py-1.5">City Departments Directory</button>
            <button onClick={() => handleNavClick('records')} className="block w-full text-left py-1.5">Voting & Elections</button>
            <button onClick={() => handleNavClick('events')} className="block w-full text-left py-1.5">Farmers Market & Events</button>
          </div>
        )}
      </nav>
    </header>
  );
}
