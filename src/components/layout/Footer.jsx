import React from 'react';

export default function Footer({ setActivePage, onOpenChat, onToggleDemo }) {
  return (
    <footer className="bg-white text-slate-700 border-t border-gray-200 pt-10 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-gray-200 items-start">
          
          {/* Logo & App Download */}
          <div className="md:col-span-5 space-y-4">
            <img
              src="https://cmsv2-assets.apptegy.net/uploads/25303/logo/28116/City_of_West_Allis_Logo.png"
              alt="City of West Allis"
              className="h-16 w-auto object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />

            <div>
              <h3 className="text-sm font-bold text-westallis-teal uppercase tracking-wider mb-2">
                Download Our App
              </h3>
              <div className="flex items-center space-x-3">
                <a
                  href="https://aptg.co/5JqXTB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition-opacity"
                  title="Download on Apple App Store"
                >
                  <div className="bg-black text-white px-3 py-1.5 rounded flex items-center space-x-1.5 text-[11px] font-semibold">
                    <span>App Store</span>
                  </div>
                </a>

                <a
                  href="https://aptg.co/sQm_Sj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition-opacity"
                  title="Download on Google Play"
                >
                  <div className="bg-black text-white px-3 py-1.5 rounded flex items-center space-x-1.5 text-[11px] font-semibold">
                    <span>Google Play</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://www.facebook.com/westalliswigov/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#3B5998] text-white flex items-center justify-center font-bold text-xs hover:opacity-90"
                aria-label="Visit us on Facebook"
              >
                f
              </a>
              <a
                href="https://www.youtube.com/user/westalliscitychannel"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#FF0000] text-white flex items-center justify-center font-bold text-xs hover:opacity-90"
                aria-label="Visit us on Youtube"
              >
                ▶
              </a>
              <a
                href="https://www.instagram.com/cityofwestallis/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#E5017B] text-white flex items-center justify-center font-bold text-xs hover:opacity-90"
                aria-label="Visit us on Instagram"
              >
                ig
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <h3 className="text-sm font-bold text-westallis-teal uppercase tracking-wider mb-2">
              Resident Quick Links
            </h3>
            <p><button onClick={() => setActivePage('payments')} className="hover:text-westallis-orange">Pay Water Utility Bill</button></p>
            <p><button onClick={() => setActivePage('permits')} className="hover:text-westallis-orange">Apply for Permits / Licenses</button></p>
            <p><button onClick={() => setActivePage('waste')} className="hover:text-westallis-orange">City Dump & Drop-Off Site</button></p>
            <p><button onClick={() => setActivePage('parking')} className="hover:text-westallis-orange">Overnight Parking Permits</button></p>
            <p><button onClick={() => setActivePage('fixit')} className="hover:text-westallis-orange">Report a Problem / Ask a Question</button></p>
            <p><button onClick={() => setActivePage('government')} className="hover:text-westallis-orange">Common Council Directory</button></p>
          </div>

          {/* Find Us */}
          <div className="md:col-span-4 space-y-2 text-xs text-slate-700">
            <h3 className="text-sm font-bold text-westallis-teal uppercase tracking-wider mb-2">
              Find Us
            </h3>
            <p className="font-semibold text-slate-900">City of West Allis</p>
            <p>7525 W. Greenfield Ave.</p>
            <p>West Allis, WI 53214</p>
            <p className="pt-1">
              Number: <a href="tel:414-302-2489" className="text-westallis-teal font-semibold hover:underline">414-302-2489</a>
            </p>
            <p className="pt-1">
              <button
                onClick={() => setActivePage('fixit')}
                className="text-westallis-teal font-semibold hover:text-westallis-orange underline text-left"
              >
                Contact us using our Let Us Help portal
              </button>
            </p>
          </div>

        </div>

        {/* Bottom Apptegy Copyright & Secret Demo Trigger */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>
            Copyright © {new Date().getFullYear()} City of West Allis. All rights reserved. Powered By <a href="https://www.apptegy.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-800">Apptegy</a>
          </p>
          <div className="flex items-center space-x-3 text-[11px] text-slate-400">
            <span>Municipal Demonstration Prototype</span>
            <span>•</span>
            <button
              onClick={onToggleDemo}
              className="hover:text-westallis-teal underline"
              title="Toggle Executive Presentation Bar (Alt+D)"
            >
              Presenter Mode
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
