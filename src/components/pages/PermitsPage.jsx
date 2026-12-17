import React, { useState } from 'react';
import {
  FileText,
  Hammer,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ExternalLink,
  ArrowRight,
  Clock,
  DollarSign,
  Download,
  Shield,
  Layers,
  Search
} from 'lucide-react';
import { permitTypes } from '../../data/cityData';

export default function PermitsPage({ onOpenChat }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchFilter, setSearchFilter] = useState('');
  const [wizardProject, setWizardProject] = useState('fence');
  const [wizardResult, setWizardResult] = useState(null);

  const categories = ['All', 'Building', 'Zoning & Exterior', 'Trade', 'Public Works', 'Clerk & Treasury'];

  const filteredPermits = permitTypes.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category.includes(selectedCategory);
    const matchesSearch = p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          p.requiredFor.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleRunWizard = () => {
    if (wizardProject === 'fence') {
      setWizardResult({
        permitNeeded: true,
        permitName: 'Residential Fence Permit',
        fee: '$45 flat fee',
        timeline: '1 - 2 Business Days',
        rules: 'Max 6 feet tall in rear & side yards; max 3 feet tall in front yard setback. Finished side must face outward toward neighbor or street.',
        documents: 'Plat of survey with fence line drawn, contractor info or homeowner affidavit.'
      });
    } else if (wizardProject === 'deck') {
      setWizardResult({
        permitNeeded: true,
        permitName: 'Residential Deck & Building Permit',
        fee: '$75 base + $0.25/sq ft',
        timeline: '3 - 5 Business Days',
        rules: 'Required for any deck attached to home or over 200 sq ft. Frost footings required at 48 inches depth.',
        documents: 'Scaled framing plan, post size & footing detail, plat of survey showing setbacks.'
      });
    } else if (wizardProject === 'painting') {
      setWizardResult({
        permitNeeded: false,
        permitName: 'Ordinary Maintenance (No Permit Required)',
        fee: 'FREE / $0',
        timeline: 'Immediate',
        rules: 'Cosmetic interior painting, flooring replacement, minor drywall patching under 100 sq ft, and kitchen cabinet replacements (without plumbing/electrical changes) do NOT require a permit.',
        documents: 'None required.'
      });
    } else if (wizardProject === 'water-heater') {
      setWizardResult({
        permitNeeded: true,
        permitName: 'Plumbing Trade Permit',
        fee: '$55 flat fee',
        timeline: '1 Business Day',
        rules: 'Must be installed according to Wisconsin Uniform Dwelling Code (UDC). Licensed Master Plumber or qualified owner-occupant.',
        documents: 'Plumber license number or homeowner plumbing exam certificate.'
      });
    } else if (wizardProject === 'dumpster') {
      setWizardResult({
        permitNeeded: true,
        permitName: 'Public Right-of-Way Dumpster Permit',
        fee: '$30 for up to 14 days',
        timeline: 'Same Day Instant',
        rules: 'Required if dumpster or POD container will sit on the city street or terrace. Dumpster must have reflective barricades.',
        documents: 'Certificate of insurance from dumpster company.'
      });
    }
  };

  return (
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              Department of Building Inspection & Zoning
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              Permits, Licensing & Construction Center
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Apply online via OpenGov, verify building code requirements, and calculate municipal permit fees.
            </p>
          </div>

          <button
            onClick={() => onOpenChat("Do I need a permit to remodel my home in West Allis?")}
            className="px-4 py-2.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 self-start md:self-auto shadow-sm"
          >
            <span>Ask City Assistant</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">

        {/* Interactive "Do I Need A Permit?" Checker (Apptegy Card Style) */}
        <div className="bg-white border-2 border-[#113b4c] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-4">
            <div className="w-10 h-10 rounded bg-[#eef8f4] text-[#21a179] flex items-center justify-center flex-shrink-0">
              <Hammer className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-[#113b4c]">
                Interactive "Do I Need a Permit?" Checker
              </h2>
              <p className="text-xs text-slate-600">
                Select your proposed residential or commercial project to see instant municipal requirements & fees.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#113b4c]">
                What project are you planning at your property?
              </label>
              <select
                value={wizardProject}
                onChange={(e) => { setWizardProject(e.target.value); setWizardResult(null); }}
                className="w-full bg-[#f7f9fa] border border-gray-300 rounded px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#113b4c] focus:bg-white"
              >
                <option value="fence">Erecting or replacing a backyard privacy fence</option>
                <option value="deck">Building a new outdoor wooden deck or patio roof</option>
                <option value="water-heater">Replacing a residential water heater</option>
                <option value="dumpster">Placing a roll-off construction dumpster on the street</option>
                <option value="painting">Interior painting, carpet replacement, or kitchen cabinets</option>
              </select>
              <button
                onClick={handleRunWizard}
                className="px-5 py-2.5 bg-[#e86a33] hover:bg-[#c8531f] text-white font-bold rounded text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center space-x-2"
              >
                <span>Check Permit Requirements & Fees</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-4 bg-[#f7f9fa] border border-gray-200 p-4 text-xs space-y-1.5">
              <div className="font-bold text-[#113b4c] uppercase tracking-wider">
                City Building Inspection
              </div>
              <p className="text-slate-600 leading-relaxed">
                Questions? Call City Hall Room 112 at <strong>(414) 302-8400</strong> or ask our AI assistant for specific zoning setbacks.
              </p>
            </div>
          </div>

          {/* Wizard Result Box */}
          {wizardResult && (
            <div className="mt-4 bg-[#eef8f4] border-2 border-[#21a179] p-5 space-y-2.5 animate-fade-in text-xs">
              <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                <span className="font-bold text-sm text-[#113b4c]">
                  {wizardResult.permitNeeded ? '✅ Permit Required:' : '🎉 No Permit Required:'} {wizardResult.permitName}
                </span>
                <span className="bg-[#21a179] text-white font-mono font-bold px-2 py-0.5 rounded text-[11px]">
                  Fee: {wizardResult.fee}
                </span>
              </div>
              <p><strong className="text-slate-900">Approval Timeline:</strong> {wizardResult.timeline}</p>
              <p><strong className="text-slate-900">Municipal Code Rules:</strong> {wizardResult.rules}</p>
              <p><strong className="text-slate-900">Documents Needed:</strong> {wizardResult.documents}</p>
              {wizardResult.permitNeeded && (
                <div className="pt-2 flex items-center space-x-3">
                  <button
                    onClick={() => onOpenChat(`Help me apply online for a ${wizardResult.permitName}`)}
                    className="px-4 py-2 bg-[#21a179] hover:bg-[#1a8261] text-white font-bold rounded text-xs uppercase tracking-wider transition-colors flex items-center space-x-1.5"
                  >
                    <span>Launch OpenGov Online Application</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#113b4c] text-white shadow-sm'
                      : 'bg-gray-100 hover:bg-gray-200 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Filter permit types..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-[#f7f9fa] border border-gray-300 rounded text-xs focus:outline-none focus:border-[#113b4c] focus:bg-white"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          {/* Permits Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPermits.map((p) => (
              <div
                key={p.id}
                id={p.id}
                className="bg-white border border-gray-200 p-5 hover:border-[#113b4c] transition-colors space-y-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-gray-100 pb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#21a179] bg-[#eef8f4] px-1.5 py-0.5 rounded">
                      {p.category}
                    </span>
                    <h3 className="text-base font-bold text-[#113b4c] font-serif mt-1">
                      {p.name}
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-slate-900 bg-gray-100 px-2 py-1 rounded font-mono flex-shrink-0">
                    {p.fee}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <p><strong className="text-slate-800">When Required:</strong> {p.requiredFor}</p>
                  <p><strong className="text-slate-800">Turnaround:</strong> {p.timeline}</p>
                  <p><strong className="text-slate-800">Documents:</strong> {p.documentsNeeded}</p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => onOpenChat(`What are the exact requirements to apply for a ${p.name}?`)}
                    className="text-[#113b4c] hover:underline font-bold"
                  >
                    <span>View Requirements</span>
                  </button>

                  <button
                    onClick={() => onOpenChat(`Help me submit an OpenGov application for ${p.name}`)}
                    className="px-3 py-1.5 bg-[#21a179] hover:bg-[#1a8261] text-white rounded font-bold text-xs transition-colors flex items-center space-x-1"
                  >
                    <span>Apply Online (OpenGov)</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
