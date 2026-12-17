import React from 'react';
import {
  CreditCard,
  FileText,
  Truck,
  Car,
  Home,
  Shield,
  Droplet,
  ExternalLink,
  MapPin,
  Clock,
  ChevronRight,
  Mail,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { cityInfo, upcomingEvents } from '../../data/cityData';

export default function HomePage({ setActivePage, onOpenChat }) {
  return (
    <div className="font-sans text-slate-800 space-y-0">
      
      {/* 1. Hero Photography Banner with Alternating Mint & Orange Shortcuts */}
      <section className="relative w-full bg-slate-900 min-h-[460px] lg:min-h-[520px] flex items-center overflow-hidden">
        {/* Authentic Community Photography */}
        <div className="absolute inset-0">
          <img
            src="https://cmsv2-assets.apptegy.net/uploads/25303/file/5902900/ae4a9dc3-4708-4927-a833-9747ba43ff5b.jpeg"
            alt="West Allis Farmers Market vendor"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 w-full relative z-10 py-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Text Overlay */}
          <div className="text-white max-w-xl space-y-3">
            <span className="inline-block bg-westallis-teal text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded">
              City of West Allis, Wisconsin
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-serif leading-tight drop-shadow-md">
              That's Why It's Stallis.
            </h1>
            <p className="text-sm sm:text-base text-slate-100 font-light drop-shadow">
              Welcome to the official municipal portal for residents, visitors, and businesses.
            </p>
          </div>

          {/* Right Action Shortcuts (Alternating Mint & Orange Tiles - Exact to westalliswi.gov) */}
          <div className="w-full sm:w-80 flex flex-col space-y-2">
            
            <button
              onClick={() => setActivePage('records')}
              className="w-full py-3.5 px-5 bg-[#21a179] hover:bg-[#1a8261] text-white font-bold text-sm tracking-wide text-left flex items-center justify-between shadow transition-colors"
            >
              <span>Property Records</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActivePage('parking')}
              className="w-full py-3.5 px-5 bg-[#e86a33] hover:bg-[#c8531f] text-white font-bold text-sm tracking-wide text-left flex items-center justify-between shadow transition-colors"
            >
              <span>Parking and Permits</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActivePage('waste')}
              className="w-full py-3.5 px-5 bg-[#21a179] hover:bg-[#1a8261] text-white font-bold text-sm tracking-wide text-left flex items-center justify-between shadow transition-colors"
            >
              <span>City Dump</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActivePage('waste')}
              className="w-full py-3.5 px-5 bg-[#e86a33] hover:bg-[#c8531f] text-white font-bold text-sm tracking-wide text-left flex items-center justify-between shadow transition-colors"
            >
              <span>Garbage / Recycling</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActivePage('departments')}
              className="w-full py-3.5 px-5 bg-[#21a179] hover:bg-[#1a8261] text-white font-bold text-sm tracking-wide text-left flex items-center justify-between shadow transition-colors"
            >
              <span>City Jobs</span>
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

        </div>
      </section>

      {/* 2. Horizontal Dark Teal Quick Service Bar (Exact items from westalliswi.gov) */}
      <section className="bg-[#113b4c] text-white py-4 border-t-2 border-[#e86a33]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
            
            <button
              onClick={() => setActivePage('permits')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">online services</span>
            </button>

            <button
              onClick={() => setActivePage('payments', 'tax')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <Home className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">Tax Bills</span>
            </button>

            <button
              onClick={() => setActivePage('payments', 'water')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <Droplet className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">Lead and Water</span>
            </button>

            <button
              onClick={() => setActivePage('payments', 'water')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <CreditCard className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">Pay Water Bill</span>
            </button>

            <button
              onClick={() => setActivePage('payments', 'parking')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <Car className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">Pay a Ticket</span>
            </button>

            <button
              onClick={() => setActivePage('fixit')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">Report / Ask</span>
            </button>

            <button
              onClick={() => onOpenChat("How can I subscribe to City of West Allis notifications and newsletters?")}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#e86a33] flex items-center justify-center transition-colors shadow-xs">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold text-white tracking-wide">Subscribe</span>
            </button>

          </div>
        </div>
      </section>

      {/* 3. Mayor Dan Devine Welcome Section (Exact styling & photo from westalliswi.gov) */}
      <section className="bg-[#f7f9fa] py-12 sm:py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Mayor Photo */}
            <div className="md:col-span-5 flex justify-center">
              <div className="max-w-sm w-full bg-white p-2 border border-gray-200 shadow-sm">
                <img
                  src="https://cmsv2-assets.apptegy.net/uploads/25303/file/3748987/a8aaebae-f222-4c8c-a501-ea5bc075a62f.png"
                  alt="Photo of West Allis Mayor Dan Devine in Kearney and Trecker building"
                  className="w-full h-auto object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            </div>

            {/* Mayor Welcome Text */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
                  from mayor devine
                </span>
                <h2 className="text-3xl sm:text-4xl font-black font-serif text-westallis-teal">
                  welcome!
                </h2>
              </div>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Welcome to West Allis. This is the first of many welcomes you're sure to hear as you explore our city. Friendly, hard-working people built our community and continue to live and work in it, and it's these people who will warmly welcome you to the shops, schools, restaurants, and businesses that make up the city we are all proud to call home.
              </p>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                We continue to build on our proud history by cultivating a future fueled by growth. As a municipality, we strive to provide our neighbors with efficient, cost-effective services, and as always - a warm welcome. I look forward to meeting you in West Allis!
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setActivePage('government')}
                  className="px-5 py-2.5 bg-westallis-teal hover:bg-westallis-lightteal text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center space-x-1"
                >
                  <span>Mayor's Office & Leadership</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Community Events & News */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-westallis-teal">
              Community Events & Public Notices
            </h2>
            <button
              onClick={() => setActivePage('events')}
              className="text-xs font-bold text-westallis-orange hover:underline flex items-center"
            >
              <span>View All Events</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="bg-white border border-gray-200 p-5 flex flex-col justify-between hover:border-westallis-teal transition-colors"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded inline-block">
                    {event.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 font-serif">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 text-xs text-slate-500 space-y-1">
                  <p className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{event.time}</span>
                  </p>
                  <p className="flex items-center space-x-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{event.location}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
