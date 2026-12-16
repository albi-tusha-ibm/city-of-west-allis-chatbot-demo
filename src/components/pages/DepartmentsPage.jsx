import React, { useState } from 'react';
import {
  Building2,
  Search,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Shield,
  Truck,
  Droplets,
  Flame,
  HeartPulse,
  CreditCard,
  Home,
  Compass,
  BookOpen,
  Scale
} from 'lucide-react';
import { departments, cityInfo } from '../../data/cityData';

export default function DepartmentsPage({ onOpenChat }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDepts = departments.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              Municipal Services Directory
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-stallis-navy mt-1">
              City of West Allis Departments ({departments.length})
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Direct contact information, operating hours, leadership, and public services for all municipal divisions.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by department or service..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-stallis-blue"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDepts.map((dept) => (
          <div
            key={dept.id}
            id={dept.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 font-serif">
                    {dept.name}
                  </h2>
                  <p className="text-xs text-stallis-blue font-semibold">
                    Head: {dept.head}
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded flex-shrink-0">
                  {dept.shortName}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {dept.description}
              </p>

              {/* Contact Info Table */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1.5 text-xs text-slate-700">
                <p className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-stallis-navy flex-shrink-0" />
                  <span><strong>Location:</strong> {dept.location}</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Phone className="w-3.5 h-3.5 text-stallis-navy flex-shrink-0" />
                  <span><strong>Phone:</strong> {dept.phone}</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-stallis-navy flex-shrink-0" />
                  <span><strong>Email:</strong> {dept.email}</span>
                </p>
                <p className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-stallis-navy flex-shrink-0" />
                  <span><strong>Hours:</strong> {dept.hours}</span>
                </p>
              </div>

              {/* Services List */}
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Key Department Services:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                  {dept.services.map((srv, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="truncate">{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button
                onClick={() => onOpenChat(`Tell me how to contact ${dept.name} or what services they provide`)}
                className="text-wxo-blue hover:text-blue-800 font-bold flex items-center space-x-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI About Department</span>
              </button>

              <button
                onClick={() => onOpenChat(`Help me reach ${dept.name} regarding a service inquiry`)}
                className="px-3 py-1.5 bg-stallis-navy hover:bg-stallis-blue text-white rounded-lg font-bold transition-colors flex items-center space-x-1"
              >
                <span>Department Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
