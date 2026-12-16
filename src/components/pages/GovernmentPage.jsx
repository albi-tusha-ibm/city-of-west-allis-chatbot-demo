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
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              City of West Allis Leadership
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-stallis-navy mt-1">
              Mayor & Common Council
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Meet your elected municipal representatives, view legislative meeting agendas, and contact city leadership.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("Who is my alderperson on the Common Council in West Allis?")}
            className="px-4 py-2.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-xl text-xs font-bold shadow-wxo flex items-center space-x-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Find My Alderperson with AI</span>
          </button>
        </div>
      </div>

      {/* Mayor & City Administrator Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Mayor Dan Devine */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
            <div className="w-12 h-12 rounded-xl bg-stallis-navy text-stallis-gold font-bold flex items-center justify-center font-serif text-lg">
              DD
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-stallis-navy text-stallis-gold px-1.5 py-0.5 rounded">
                Executive Branch
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-serif">Mayor Dan Devine</h3>
              <p className="text-xs text-slate-500">Term: 2008 - Present (5th Term)</p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {cityInfo.mayor.bio}
          </p>

          <div className="space-y-1.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <p className="flex items-center space-x-2">
              <Phone className="w-3.5 h-3.5 text-stallis-navy" />
              <span>{cityInfo.mayor.phone}</span>
            </p>
            <p className="flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 text-stallis-navy" />
              <span>{cityInfo.mayor.email}</span>
            </p>
          </div>

          <button
            onClick={() => onOpenChat("I would like to send a message to Mayor Dan Devine")}
            className="w-full py-2 bg-stallis-navy hover:bg-stallis-blue text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
          >
            <span>Contact Mayor's Office</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Office of the City Administrator */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-stallis-navy font-bold flex items-center justify-center font-serif text-lg">
              CA
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded">
                Administrative Operations
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-serif">Office of the City Administrator</h3>
              <p className="text-xs text-slate-500">{cityInfo.administrator.office}</p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {cityInfo.administrator.responsibilities}
          </p>

          <div className="space-y-1.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <p className="flex items-center space-x-2">
              <Phone className="w-3.5 h-3.5 text-stallis-navy" />
              <span>{cityInfo.administrator.phone}</span>
            </p>
            <p className="flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 text-stallis-navy" />
              <span>{cityInfo.administrator.email}</span>
            </p>
          </div>

          <button
            onClick={() => onOpenChat("What are the key responsibilities of the City Administrator in West Allis?")}
            className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-stallis-navy rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-wxo-blue" />
            <span>Ask AI About City Administration</span>
          </button>
        </div>

      </div>

      {/* Common Council Aldermanic Districts */}
      <div id="council-districts" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-serif text-stallis-navy">
              Common Council Districts & Alderpersons (5 Districts • 10 Members)
            </h2>
            <p className="text-xs text-slate-500">
              Select a district to see its geographic boundaries and elected alderpersons.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="flex items-center space-x-1 text-slate-600">
              <Calendar className="w-4 h-4 text-stallis-navy" />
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
                className={`w-full p-3.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                  selectedDistrict === d.district
                    ? 'bg-stallis-navy text-white border-stallis-navy shadow-md'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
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
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            {(() => {
              const activeDist = commonCouncilDistricts.find(d => d.district === selectedDistrict);
              if (!activeDist) return null;
              return (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-stallis-gold bg-stallis-navy px-2 py-0.5 rounded">
                      Aldermanic District {activeDist.district}
                    </span>
                    <h3 className="text-xl font-bold font-serif text-slate-900 mt-2">
                      {activeDist.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      <strong>Boundaries:</strong> {activeDist.boundaries}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeDist.alderpersons.map((ald, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          Alderperson (Seat {idx + 1})
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 font-serif">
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
                          className="w-full mt-2 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center justify-center space-x-1"
                        >
                          <Sparkles className="w-3 h-3 text-wxo-blue" />
                          <span>Contact {ald.name}</span>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-900 text-white rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div>
                      <strong className="text-stallis-gold block">Watch Meetings Live on YouTube</strong>
                      <span className="text-slate-300">Council meetings air live on the 1st & 3rd Tuesday of every month.</span>
                    </div>
                    <a
                      href="https://www.youtube.com/user/westalliscitychannel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg flex items-center space-x-1 flex-shrink-0"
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
  );
}
