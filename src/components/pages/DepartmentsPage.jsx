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
    <div className="font-sans text-slate-800">
      
      {/* Page Title Banner (Apptegy Municipal Style) */}
      <section className="bg-[#f7f9fa] border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#21a179] uppercase tracking-widest block">
              Municipal Services Directory
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif text-[#113b4c] mt-1">
              City of West Allis Departments ({departments.length})
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Direct contact information, operating hours, leadership, and public services for all municipal divisions.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by department or service..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-gray-300 rounded text-xs text-slate-900 focus:outline-none focus:border-[#113b4c]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDepts.map((dept) => (
            <div
              key={dept.id}
              id={dept.id}
              className="bg-white border border-gray-200 p-6 space-y-4 flex flex-col justify-between hover:border-[#113b4c] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 border-b border-gray-100 pb-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#113b4c] font-serif">
                      {dept.name}
                    </h2>
                    <p className="text-xs text-[#21a179] font-bold">
                      Head: {dept.head}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-slate-700 px-2 py-0.5 rounded flex-shrink-0">
                    {dept.shortName}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {dept.description}
                </p>

                {/* Contact Info Table */}
                <div className="bg-[#f7f9fa] border border-gray-100 p-3 space-y-1.5 text-xs text-slate-700">
                  <p className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-[#113b4c] flex-shrink-0" />
                    <span><strong>Location:</strong> {dept.location}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-[#113b4c] flex-shrink-0" />
                    <span><strong>Phone:</strong> {dept.phone}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-[#113b4c] flex-shrink-0" />
                    <span><strong>Email:</strong> {dept.email}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Clock className="w-3.5 h-3.5 text-[#113b4c] flex-shrink-0" />
                    <span><strong>Hours:</strong> {dept.hours}</span>
                  </p>
                </div>

                {/* Services List */}
                <div>
                  <h3 className="text-xs font-bold text-[#113b4c] uppercase tracking-wider mb-2">
                    Key Department Services:
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                    {dept.services.map((srv, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#21a179] mt-0.5 flex-shrink-0" />
                        <span className="truncate">{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <button
                  onClick={() => onOpenChat(`Tell me how to contact ${dept.name} or what services they provide`)}
                  className="text-[#113b4c] hover:underline font-bold"
                >
                  <span>Ask Assistant About Department</span>
                </button>

                <button
                  onClick={() => onOpenChat(`Help me reach ${dept.name} regarding a service inquiry`)}
                  className="px-3 py-1.5 bg-[#113b4c] hover:bg-[#1c4f64] text-white rounded font-bold text-xs uppercase tracking-wider transition-colors flex items-center space-x-1"
                >
                  <span>Contact Department</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
