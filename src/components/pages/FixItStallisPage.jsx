import React, { useState } from 'react';
import {
  ShieldAlert,
  MapPin,
  Camera,
  Send,
  CheckCircle2,
  Clock,
  Sparkles,
  Phone,
  AlertCircle,
  ArrowRight
} from 'lucide-react';

export default function FixItStallisPage({ onOpenChat }) {
  const [issueType, setIssueType] = useState('pothole');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [ticketResult, setTicketResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setTicketResult({
        ticketId: `WA-311-${Math.floor(1000 + Math.random() * 9000)}`,
        category: issueType === 'pothole' ? 'Street Pothole / Pavement Repair' :
                  issueType === 'streetlight' ? 'Streetlight Outage' :
                  issueType === 'missed-trash' ? 'Missed Curbside Garbage/Recycle' : 'City Tree / Forestry Hazard',
        location: location,
        eta: '24 - 48 Business Hours',
        department: 'Department of Public Works (DPW)'
      });
    }, 700);
  };

  return (
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              City of West Allis 311 Citizen Dispatch
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              Fix-It Stallis • Report a Problem
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Directly report potholes, burned-out streetlights, missed collections, graffiti, or damaged city trees.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("I need to report a deep pothole on 84th & Greenfield Avenue")}
            className="px-4 py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 self-start md:self-auto shadow-sm"
          >
            <span>Ask City Assistant</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Report Form */}
          <div id="report-form" className="lg:col-span-7 bg-white border border-gray-200 p-6 space-y-6 hover:border-[#113b4c] transition-colors">
            <div className="flex items-center space-x-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded bg-[#eef8f4] text-[#21a179] flex items-center justify-center flex-shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#113b4c] font-serif">
                  Submit Non-Emergency Municipal Service Request
                </h2>
                <p className="text-xs text-slate-500">Automated dispatch to Public Works crews</p>
              </div>
            </div>

            {!ticketResult ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Category of Issue
                  </label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full bg-[#f7f9fa] border border-gray-300 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#113b4c] focus:bg-white"
                  >
                    <option value="pothole">Pothole / Street Pavement Damage</option>
                    <option value="streetlight">Streetlight Outage / Flickering Pole</option>
                    <option value="missed-trash">Missed Curbside Garbage or Recycling</option>
                    <option value="tree">Downed Tree Branch / City Forestry Issue</option>
                    <option value="graffiti">Graffiti Removal on Public Property</option>
                    <option value="code">Property Maintenance / Tall Grass Violation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Exact Street Address or Intersection
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. 7214 W. Greenfield Ave or S. 84th St & Lincoln Ave"
                    className="w-full bg-[#f7f9fa] border border-gray-300 rounded px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#113b4c] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Additional Details / Description
                  </label>
                  <textarea
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the severity, lane direction, or nearest landmark..."
                    className="w-full bg-[#f7f9fa] border border-gray-300 rounded p-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#113b4c] focus:bg-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !location.trim()}
                  className="w-full py-2.5 bg-[#e86a33] hover:bg-[#c8531f] disabled:opacity-40 text-white font-bold rounded text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Dispatching Work Order...' : 'Submit 311 Service Ticket'}</span>
                </button>
              </form>
            ) : (
              <div className="bg-emerald-50 border border-[#21a179] p-6 text-center space-y-4 animate-fade-in text-xs">
                <CheckCircle2 className="w-12 h-12 text-[#21a179] mx-auto" />
                <div>
                  <h3 className="text-lg font-bold text-emerald-950 font-serif">
                    Work Order Dispatched to Public Works!
                  </h3>
                  <p className="text-[#21a179] font-mono font-bold mt-1 text-sm">
                    Ticket #{ticketResult.ticketId}
                  </p>
                </div>
                <div className="bg-white p-3 rounded border border-emerald-200 text-slate-700 space-y-1 text-left">
                  <p><strong>Category:</strong> {ticketResult.category}</p>
                  <p><strong>Location:</strong> {ticketResult.location}</p>
                  <p><strong>Assigned To:</strong> {ticketResult.department}</p>
                  <p><strong>Estimated Resolution:</strong> {ticketResult.eta}</p>
                </div>
                <p className="text-slate-500">
                  You can track this work order or ask for live updates through our AI Assistant.
                </p>
                <button
                  onClick={() => { setTicketResult(null); setLocation(''); setDescription(''); }}
                  className="px-4 py-2 bg-[#113b4c] text-white font-bold rounded text-xs"
                >
                  Submit Another Report
                </button>
              </div>
            )}
          </div>

          {/* 311 Service Standards & Hotline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-200 p-6 space-y-4 text-xs text-slate-600">
              <h3 className="text-base font-bold text-[#113b4c] font-serif">
                Municipal Service Resolution Targets
              </h3>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span>Pothole Cold Patch:</span>
                  <strong className="text-slate-900 font-mono">24 - 48 Hours</strong>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span>Streetlight Bulb Outage:</span>
                  <strong className="text-slate-900 font-mono">2 - 3 Business Days</strong>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span>Missed Garbage Return:</span>
                  <strong className="text-slate-900 font-mono">Next Business Morning</strong>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span>Graffiti Abatement:</span>
                  <strong className="text-slate-900 font-mono">48 Hours</strong>
                </div>
              </div>
            </div>

            <div className="bg-[#113b4c] text-white p-6 space-y-2">
              <span className="text-xs font-bold text-[#e86a33] uppercase tracking-widest block">
                Urgent Hazard or Emergency?
              </span>
              <p className="text-xs text-slate-200 leading-relaxed">
                For active water main breaks, fallen live power lines, or traffic signal outages, call DPW Dispatch immediately at <strong>(414) 302-8888</strong> or dial <strong>911</strong>.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
