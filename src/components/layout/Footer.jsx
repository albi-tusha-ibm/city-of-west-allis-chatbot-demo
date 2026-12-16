import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, ShieldCheck, Sparkles, Building, Heart } from 'lucide-react';
import { cityInfo, departments } from '../../data/cityData';

export default function Footer({ setActivePage, onOpenChat }) {
  return (
    <footer className="bg-stallis-navy text-slate-300 pt-12 pb-8 border-t-4 border-stallis-gold">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Column 1: City Hall & Contact */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-stallis-gold text-stallis-navy font-bold flex items-center justify-center font-serif text-lg">
                WA
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-serif">City of West Allis</h3>
                <p className="text-xs text-stallis-gold font-medium">State of Wisconsin</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Serving our community of 60,000 residents with excellence, transparent government, vibrant business corridors, and safe neighborhoods.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-stallis-gold mt-0.5 flex-shrink-0" />
                <span>{cityInfo.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-stallis-gold flex-shrink-0" />
                <span>General: {cityInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-stallis-gold flex-shrink-0" />
                <span>{cityInfo.hours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Resident Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Resident Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setActivePage('payments')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Pay Water & Sewer Utility Bill
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('permits')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Building & Fence Permits Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('waste')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Garbage, Recycling & Dump Schedule
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('parking')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Overnight Street Parking Permits
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('fixit')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Report Pothole / Streetlight (Fix-It 311)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('records')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Voting, Elections & Polling Places
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: City Government & Key Depts */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Government & Depts
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setActivePage('government')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Mayor Dan Devine's Office
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('government')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Common Council (5 Districts)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('departments')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Department of Public Works (DPW)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('departments')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  Building Inspection & Code
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('departments')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  West Allis Police Department
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('departments')}
                  className="hover:text-stallis-gold transition-colors text-left"
                >
                  West Allis Public Library
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: AI Navigator & Tech Stack */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-wxo-cyan">
              <Sparkles className="w-5 h-5 text-wxo-blue animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                IBM watsonx Orchestrate
              </span>
            </div>
            <p className="text-xs text-slate-400">
              This municipal demonstration uses IBM watsonx Orchestrate (WXO) to provide direct answers and instant navigation for West Allis constituents.
            </p>
            <button
              onClick={() => onOpenChat("Show me all the municipal services you can help with")}
              className="w-full py-2 bg-wxo-blue hover:bg-blue-600 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-wxo"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch WXO Navigator</span>
            </button>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            © {new Date().getFullYear()} City of West Allis, Wisconsin. All Rights Reserved. • ADA Compliant & Equal Opportunity Municipal Employer.
          </p>
          <div className="flex items-center space-x-4">
            <span className="text-slate-400">That's Why It's Stallis</span>
            <span>•</span>
            <span className="text-wxo-cyan font-mono">Powered by IBM watsonx</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
