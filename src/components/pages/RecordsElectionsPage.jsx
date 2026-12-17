import React, { useState } from 'react';
import {
  Vote,
  FileText,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Send
} from 'lucide-react';
import { publicRecordsData } from '../../data/cityData';

export default function RecordsElectionsPage({ onOpenChat }) {
  const [foiaSuccess, setFoiaSuccess] = useState(false);
  const [foiaSubject, setFoiaSubject] = useState('');
  const [voterAddress, setVoterAddress] = useState('');
  const [pollingMatch, setPollingMatch] = useState(null);

  const handleFoiaSubmit = (e) => {
    e.preventDefault();
    if (!foiaSubject.trim()) return;
    setFoiaSuccess(true);
  };

  const handlePollSearch = (e) => {
    e.preventDefault();
    if (!voterAddress.trim()) return;
    setPollingMatch(publicRecordsData.elections.pollingPlaces[0]);
  };

  return (
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              City Clerk's Office
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              Public Records (FOIA) & Elections
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Submit Open Records requests under Wis. Stat. §§ 19.31 - 19.39, find your voting polling place, and register to vote.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("Where do I vote in West Allis and what ID do I need?")}
            className="px-4 py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 self-start md:self-auto shadow-sm"
          >
            <span>Ask City Assistant</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Elections & Polling Place Locator */}
          <div id="polling-lookup" className="lg:col-span-6 bg-white border border-gray-200 p-6 space-y-5 hover:border-[#113b4c] transition-colors">
            <div className="flex items-center space-x-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded bg-[#eef8f4] text-[#21a179] flex items-center justify-center flex-shrink-0">
                <Vote className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#113b4c] font-serif">
                  Elections & Voter Polling Locator
                </h2>
                <p className="text-xs text-slate-500">{publicRecordsData.elections.nextElection}</p>
              </div>
            </div>

            <div className="bg-[#f7f9fa] border border-gray-200 p-3.5 text-xs text-slate-800 space-y-1">
              <p><strong>🕒 Polling Hours:</strong> {publicRecordsData.elections.pollingHours}</p>
              <p><strong>🪪 Photo ID Required:</strong> {publicRecordsData.elections.voterId}</p>
            </div>

            <form onSubmit={handlePollSearch} className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Enter Residential Address to Find Polling Place
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={voterAddress}
                  onChange={(e) => setVoterAddress(e.target.value)}
                  placeholder="e.g. 7525 W. Greenfield Ave"
                  className="flex-1 bg-[#f7f9fa] border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#113b4c] focus:bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Find Poll
                </button>
              </div>
            </form>

            {pollingMatch && (
              <div className="bg-[#eef8f4] border border-[#21a179] p-4 text-xs space-y-2 animate-fade-in">
                <span className="font-bold text-[#113b4c] block text-sm">
                  🗳️ Your Designated Polling Location:
                </span>
                <p className="text-[#21a179] font-bold text-sm">{pollingMatch.place}</p>
                <p className="text-slate-600">Assigned District: {pollingMatch.ward}</p>
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-gray-100">
              <h4 className="text-xs font-bold text-[#113b4c] uppercase">City Polling Locations:</h4>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {publicRecordsData.elections.pollingPlaces.map((p, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-[#21a179] mt-0.5 flex-shrink-0" />
                    <span><strong>{p.ward}:</strong> {p.place}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Public Records (FOIA) Submission Form */}
          <div className="lg:col-span-6 bg-white border border-gray-200 p-6 space-y-5 hover:border-[#113b4c] transition-colors">
            <div className="flex items-center space-x-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded bg-[#f7f9fa] text-[#113b4c] flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#113b4c] font-serif">
                  Submit Public Records Request (FOIA)
                </h2>
                <p className="text-xs text-slate-500">Wisconsin Open Records Law Compliance</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {publicRecordsData.foiaRequest.description} Requests are processed within <strong>{publicRecordsData.foiaRequest.turnaround}</strong>. Electronic PDF records are provided 100% free of charge.
            </p>

            {!foiaSuccess ? (
              <form onSubmit={handleFoiaSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    Description of Records Requested
                  </label>
                  <textarea
                    rows="3"
                    value={foiaSubject}
                    onChange={(e) => setFoiaSubject(e.target.value)}
                    placeholder="Specify document titles, dates, permit numbers, or Common Council resolutions..."
                    className="w-full bg-[#f7f9fa] border border-gray-300 rounded p-3 text-xs text-slate-900 focus:outline-none focus:border-[#113b4c] focus:bg-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={!foiaSubject.trim()}
                  className="w-full py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] disabled:opacity-40 text-white font-bold rounded text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Open Records Request to City Clerk</span>
                </button>
              </form>
            ) : (
              <div className="bg-emerald-50 border border-[#21a179] p-5 text-center space-y-2 animate-fade-in text-xs">
                <CheckCircle2 className="w-8 h-8 text-[#21a179] mx-auto" />
                <h3 className="font-bold text-sm text-emerald-900">
                  Public Records Request Submitted!
                </h3>
                <p className="font-mono text-emerald-800">Tracking Reference: #WA-FOIA-2026-4412</p>
                <p className="text-slate-600">The City Clerk's Office will acknowledge your request within statutory guidelines.</p>
                <button
                  onClick={() => { setFoiaSuccess(false); setFoiaSubject(''); }}
                  className="mt-2 text-xs text-[#113b4c] font-bold underline"
                >
                  Submit another request
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
