import React from 'react';
import {
  FileText,
  Calendar,
  CreditCard,
  Truck,
  Car,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Clock,
  Phone,
  DollarSign,
  AlertCircle,
  Shield,
  ArrowRight
} from 'lucide-react';

export default function WxoMessageCard({ cardType, data, onNavigate }) {
  if (!data) return null;

  switch (cardType) {
    case 'waste-schedule':
      return (
        <div className="mt-3 bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-bold text-wxo-cyan flex items-center space-x-1.5">
              <Truck className="w-4 h-4 text-wxo-blue" />
              <span>DPW Waste & Drop-Off Site Info</span>
            </span>
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
              6300 W. McGeoch Ave
            </span>
          </div>
          
          <div className="space-y-1.5 text-slate-300">
            <p><strong className="text-white">🕒 Drop-Off Hours:</strong> Tue - Fri: 7:30 AM - 3:00 PM | Sat: 8:00 AM - 3:30 PM</p>
            <p><strong className="text-white">🛋️ Curbside Bulk Items:</strong> Up to 3 large items (mattress, sofa) collected FREE on regular garbage day.</p>
            <p><strong className="text-white">❄️ Freon Appliances:</strong> $20 sticker required before pickup.</p>
          </div>

          <div className="pt-2 flex items-center space-x-2">
            <button
              onClick={() => onNavigate('waste', 'lookup')}
              className="w-full py-1.5 bg-wxo-blue hover:bg-blue-600 text-white rounded-lg font-bold flex items-center justify-center space-x-1.5 transition-colors"
            >
              <span>View Route Schedule & Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );

    case 'permit-details':
      return (
        <div className="mt-3 bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-bold text-amber-400 flex items-center space-x-1.5">
              <FileText className="w-4 h-4" />
              <span>{data.name}</span>
            </span>
            <span className="bg-amber-950 text-amber-300 border border-amber-800 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
              {data.fee}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-800/80 p-2 rounded-lg">
            <div>
              <span className="text-slate-400 block font-semibold">Timeline:</span>
              <span className="text-white font-medium">{data.timeline}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Category:</span>
              <span className="text-white font-medium">{data.category}</span>
            </div>
          </div>

          <p className="text-slate-300 text-[11px]">
            <strong className="text-slate-100">Required Documents:</strong> {data.documentsNeeded}
          </p>

          <button
            onClick={() => onNavigate('permits', data.id)}
            className="w-full py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Start Online Permit Application</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'parking-card':
      return (
        <div className="mt-3 bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-bold text-indigo-400 flex items-center space-x-1.5">
              <Car className="w-4 h-4" />
              <span>Overnight Parking & Permits</span>
            </span>
            <span className="bg-indigo-950 text-indigo-300 border border-indigo-800 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
              2 AM - 6 AM
            </span>
          </div>

          <div className="space-y-1.5 text-slate-300 text-[11px]">
            <p className="text-emerald-400 font-semibold">✨ 3 Free Temporary Night Passes per vehicle/month</p>
            <p>• Monthly Permit: $20.00 | Quarterly: $50.00 | Annual: $180.00</p>
            <p>• Alternate side parking enforced nightly across all city streets.</p>
          </div>

          <button
            onClick={() => onNavigate('parking', 'overnight-form')}
            className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Request Free Pass or Buy Permit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'payment-hub':
      return (
        <div className="mt-3 bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-bold text-emerald-400 flex items-center space-x-1.5">
              <CreditCard className="w-4 h-4" />
              <span>Municipal Payment Options</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">24/7 Secure</span>
          </div>

          <div className="space-y-1 text-[11px] text-slate-300">
            <p>• 💧 Water & Sewer Utility: (414) 302-8245</p>
            <p>• 🏠 Property Taxes: (414) 302-8250</p>
            <p>• 🚗 Parking Tickets & Citations: Court Cashier</p>
          </div>

          <button
            onClick={() => onNavigate('payments', 'water-payment')}
            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Open Online Payment Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'fixit-311':
      return (
        <div className="mt-3 bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <span className="font-bold text-rose-400 flex items-center space-x-1.5">
              <Shield className="w-4 h-4" />
              <span>Fix-It Stallis (311 Citizen Dispatch)</span>
            </span>
            <span className="bg-rose-950 text-rose-300 border border-rose-800 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
              24-48h SLA
            </span>
          </div>

          <p className="text-slate-300 text-[11px]">
            Directly dispatches pothole repairs, streetlight outages, and missed trash collections to Public Works maintenance crews.
          </p>

          <button
            onClick={() => onNavigate('fixit', 'report-form')}
            className="w-full py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Create 311 Citizen Work Order</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'council-districts':
      return (
        <div className="mt-3 bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 space-y-2">
          <div className="border-b border-slate-700 pb-2">
            <span className="font-bold text-wxo-cyan text-xs">Common Council Districts & Alderpersons</span>
          </div>
          <div className="space-y-1.5 text-[11px]">
            {data.slice(0, 3).map(dist => (
              <div key={dist.district} className="bg-slate-800/80 p-2 rounded">
                <span className="text-stallis-gold font-bold block">{dist.name}</span>
                <span className="text-slate-300">{dist.alderpersons.map(a => a.name).join(' & ')}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => onNavigate('government', 'council-districts')}
            className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-semibold text-xs transition-colors"
          >
            View All 5 Districts & Meeting Agendas
          </button>
        </div>
      );

    default:
      return null;
  }
}
