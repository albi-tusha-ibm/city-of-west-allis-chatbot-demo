import React, { useState } from 'react';
import {
  Building2,
  Users,
  Vote,
  Mail,
  Phone,
  Calendar,
  Sparkles,
  MapPin,
  ExternalLink,
  ArrowRight,
  BookOpen,
  Video
} from 'lucide-react';
import { cityInfo, commonCouncilDistricts } from '../../data/cityData';

export default function GovernmentPage({ onOpenChat }) {
  const [selectedDistrict, setSelectedDistrict] = useState(1);

  return (
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              City of West Allis Leadership
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              Mayor & Common Council
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Meet your elected municipal representatives, view legislative meeting agendas, and contact city leadership.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("Who is my alderperson on the Common Council in West Allis?")}
            className="px-4 py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 self-start md:self-auto shadow-sm"
          >
            <span>Ask City Assistant</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        {/* Mayor & City Administrator Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Mayor Dan Devine */}
          <div className="bg-white border border-gray-200 p-6 space-y-4 hover:border-[#113b4c] transition-colors">
            <div className="flex items-center space-x-3 border-b border-gray-100 pb-4">
              <div className="w-12 h-12 bg-[#113b4c] text-white font-bold flex items-center justify-center font-serif text-lg">
                DD
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#eef8f4] text-[#21a179] px-1.5 py-0.5 rounded">
                  Executive Branch
                </span>
                <h3 className="text-lg font-bold text-[#113b4c] font-serif">Mayor Dan Devine</h3>
                <p className="text-xs text-slate-500">Term: 2008 - Present (5th Term)</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {cityInfo.mayor.bio}
            </p>

            <div className="space-y-1.5 text-xs text-slate-700 bg-[#f7f9fa] p-3 border border-gray-100">
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#113b4c]" />
                <span>{cityInfo.mayor.phone}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#113b4c]" />
                <span>{cityInfo.mayor.email}</span>
              </p>
            </div>

            <button
              onClick={() => onOpenChat("I would like to send a message to Mayor Dan Devine")}
              className="w-full py-2 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
            >
              <span>Contact Mayor's Office</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Office of the City Administrator */}
          <div className="bg-white border border-gray-200 p-6 space-y-4 hover:border-[#113b4c] transition-colors">
            <div className="flex items-center space-x-3 border-b border-gray-100 pb-4">
              <div className="w-12 h-12 bg-gray-100 text-[#113b4c] font-bold flex items-center justify-center font-serif text-lg">
                CA
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-slate-700 px-1.5 py-0.5 rounded">
                  Administrative Operations
                </span>
                <h3 className="text-lg font-bold text-[#113b4c] font-serif">Office of the City Administrator</h3>
                <p className="text-xs text-slate-500">{cityInfo.administrator.office}</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {cityInfo.administrator.responsibilities}
            </p>

            <div className="space-y-1.5 text-xs text-slate-700 bg-[#f7f9fa] p-3 border border-gray-100">
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#113b4c]" />
                <span>{cityInfo.administrator.phone}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#113b4c]" />
                <span>{cityInfo.administrator.email}</span>
              </p>
            </div>

            <button
              onClick={() => onOpenChat("What are the key responsibilities of the City Administrator in West Allis?")}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-[#113b4c] rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
            >
              <span>City Administration Info</span>
            </button>
          </div>

        </div>

        {/* Common Council Aldermanic Districts */}
        <div id="council-districts" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black font-serif text-[#113b4c]">
                Common Council Districts & Alderpersons (5 Districts • 10 Members)
              </h2>
              <p className="text-xs text-slate-500">
                Select a district to see its geographic boundaries and elected alderpersons.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="flex items-center space-x-1 text-slate-600">
                <Calendar className="w-4 h-4 text-[#113b4c]" />
                <span>Meets 1st & 3rd Tuesday at 7:00 PM</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* District Selector Tabs */}
            <div className="md:col-span-4 space-y-2">
              {commonCouncilDistricts.map((d) => (
                <button
                  key={d.district}
                  onClick={() => setSelectedDistrict(d.district)}
                  className={`w-full p-3.5 text-left border transition-all flex items-center justify-between ${
                    selectedDistrict === d.district
                      ? 'bg-[#113b4c] text-white border-[#113b4c] shadow-sm'
                      : 'bg-white hover:bg-gray-50 text-slate-800 border-gray-200'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">{d.name}</span>
                    <span className="text-[11px] opacity-80">{d.boundaries}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-2 flex-shrink-0" />
                </button>
              ))}
            </div>

            {/* District Detail View */}
            <div className="md:col-span-8 bg-white border border-gray-200 p-6 space-y-6">
              {(() => {
                const activeDist = commonCouncilDistricts.find(d => d.district === selectedDistrict);
                if (!activeDist) return null;
                return (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-white bg-[#113b4c] px-2 py-0.5 rounded">
                        Aldermanic District {activeDist.district}
                      </span>
                      <h3 className="text-xl font-bold font-serif text-[#113b4c] mt-2">
                        {activeDist.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        <strong>Boundaries:</strong> {activeDist.boundaries}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeDist.alderpersons.map((ald, idx) => (
                        <div key={idx} className="bg-[#f7f9fa] border border-gray-200 p-4 space-y-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                            Alderperson (Seat {idx + 1})
                          </span>
                          <h4 className="text-sm font-bold text-[#113b4c] font-serif">
                            {ald.name}
                          </h4>
                          <div className="text-xs text-slate-600 space-y-1 pt-1">
                            <p className="flex items-center space-x-1.5">
                              <Mail className="w-3.5 h-3.5 text-slate-400" />
                              <span>{ald.email}</span>
                            </p>
                            <p className="flex items-center space-x-1.5">
                              <Phone className="w-3.5 h-3.5 text-slate-400" />
                              <span>{ald.phone}</span>
                            </p>
                          </div>
                          <button
                            onClick={() => onOpenChat(`I want to contact Alderperson ${ald.name} regarding a neighborhood issue`)}
                            className="w-full mt-2 py-1.5 bg-white hover:bg-gray-100 border border-gray-300 text-slate-800 text-xs font-bold transition-colors flex items-center justify-center space-x-1"
                          >
                            <span>Contact {ald.name}</span>
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#113b4c] text-white p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                      <div>
                        <strong className="text-[#e86a33] block">Watch Meetings Live on YouTube</strong>
                        <span className="text-slate-200">Council meetings air live on the 1st & 3rd Tuesday of every month.</span>
                      </div>
                      <a
                        href="https://www.youtube.com/user/westalliscitychannel"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded flex items-center space-x-1 flex-shrink-0"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>YouTube Channel</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })()}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
