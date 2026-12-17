import React from 'react';
import {
  FileText,
  Calendar,
  CreditCard,
  Truck,
  Car,
  MapPin,
  ArrowRight
} from 'lucide-react';

export default function WxoMessageCard({ cardType, data, onNavigate }) {
  if (!data) return null;

  switch (cardType) {
    case 'waste-schedule':
      return (
        <div className="mt-2.5 bg-white border border-gray-200 rounded p-3 text-xs text-slate-800 space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
            <span className="font-bold text-westallis-teal flex items-center space-x-1.5">
              <Truck className="w-3.5 h-3.5 text-westallis-teal" />
              <span>Garbage, Recycling & Drop-Off Site</span>
            </span>
            <span className="bg-slate-100 text-slate-700 text-[10px] px-1.5 py-0.5 rounded font-semibold">
              6300 W. McGeoch Ave
            </span>
          </div>
          
          <div className="space-y-1 text-slate-600 text-[11px]">
            <p><strong>🕒 Drop-Off Hours:</strong> Tue - Fri: 7:30 AM - 3:00 PM | Sat: 8:00 AM - 3:30 PM</p>
            <p><strong>🛋️ Bulk Items:</strong> Up to 3 large non-appliance items collected FREE on regular garbage day.</p>
            <p><strong>❄️ Freon Appliances:</strong> $20 sticker required before pickup.</p>
          </div>

          <button
            onClick={() => onNavigate('waste', 'lookup')}
            className="w-full py-2 bg-[#0f62fe] hover:bg-[#0043ce] text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs transition-colors"
          >
            <span>View Full Route Schedule & Rules</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'permit-details':
      return (
        <div className="mt-2.5 bg-white border border-gray-200 rounded p-3 text-xs text-slate-800 space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <FileText className="w-3.5 h-3.5 text-westallis-orange" />
              <span>{data.name}</span>
            </span>
            <span className="bg-westallis-lightorange text-westallis-darkorange font-bold text-[10px] px-1.5 py-0.5 rounded">
              {data.fee}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] bg-gray-50 p-2 rounded">
            <div>
              <span className="text-gray-500 block">Timeline:</span>
              <span className="text-slate-800 font-semibold">{data.timeline}</span>
            </div>
            <div>
              <span className="text-gray-500 block">Category:</span>
              <span className="text-slate-800 font-semibold">{data.category}</span>
            </div>
          </div>

          <p className="text-slate-600 text-[11px]">
            <strong>Required Documents:</strong> {data.documentsNeeded}
          </p>

          <button
            onClick={() => onNavigate('permits', data.id)}
            className="w-full py-2 bg-[#21a179] hover:bg-[#1a8261] text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs transition-colors"
          >
            <span>Apply Online via OpenGov</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'parking-card':
      return (
        <div className="mt-2.5 bg-white border border-gray-200 rounded p-3 text-xs text-slate-800 space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <Car className="w-3.5 h-3.5 text-westallis-teal" />
              <span>Overnight Street Parking</span>
            </span>
            <span className="bg-slate-100 text-slate-700 font-semibold text-[10px] px-1.5 py-0.5 rounded">
              2 AM - 6 AM
            </span>
          </div>

          <div className="space-y-1 text-slate-600 text-[11px]">
            <p className="text-[#21a179] font-semibold">✓ 3 Free Temporary Night Passes per vehicle/month</p>
            <p>• Monthly Permit: $20.00 | Quarterly: $50.00 | Annual: $180.00</p>
            <p>• Alternate side parking enforced nightly on all city streets.</p>
          </div>

          <button
            onClick={() => onNavigate('parking', 'overnight-form')}
            className="w-full py-2 bg-[#0f62fe] hover:bg-[#0043ce] text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs transition-colors"
          >
            <span>Request Free Pass or Buy Permit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    case 'payment-hub':
      return (
        <div className="mt-2.5 bg-white border border-gray-200 rounded p-3 text-xs text-slate-800 space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
              <span>Online Payment Options</span>
            </span>
            <span className="text-[10px] text-gray-500">24/7 Secure</span>
          </div>

          <div className="space-y-1 text-[11px] text-slate-600">
            <p>• Water & Sewer Utility Bill: (414) 302-8245</p>
            <p>• Property Tax Installments: (414) 302-8250</p>
            <p>• Parking Tickets & Citations: Court Cashier</p>
          </div>

          <button
            onClick={() => onNavigate('payments', 'water-payment')}
            className="w-full py-2 bg-[#0f62fe] hover:bg-[#0043ce] text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 shadow-xs transition-colors"
          >
            <span>Open Online Payment Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      );

    default:
      return null;
  }
}
